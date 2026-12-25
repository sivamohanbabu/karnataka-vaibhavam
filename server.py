#!/usr/bin/env python3
"""
Karnataka Vaibhavam — Local Edge-TTS Kannada Neural Voice & Portal Server
Voices:
    - kn-IN-SapnaNeural (Female — Default)
    - kn-IN-GaganNeural (Male)
"""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import mimetypes
import os
import re
import time
from pathlib import Path
from typing import Any
from urllib.parse import quote

import edge_tts
from aiohttp import web

try:
    from google import genai
    from google.genai import types as genai_types
    HAS_GENAI = True
except Exception:
    genai = None  # type: ignore[assignment]
    genai_types = None  # type: ignore[assignment]
    HAS_GENAI = False

BASE_DIR = Path(__file__).resolve().parent
CACHE_DIR = BASE_DIR / "assets" / "audio" / "cache"
AUDIO_DIR = BASE_DIR / "assets" / "audio"

GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY") or ""
GCP_PROJECT = os.environ.get("GOOGLE_CLOUD_PROJECT", "gen-lang-client-0193095011")
GCP_LOCATION = os.environ.get("GOOGLE_CLOUD_LOCATION", "global")
PRIMARY_AI_MODEL = os.environ.get("KANNADA_EXPERT_MODEL", "gemini-3.5-flash")
FALLBACK_AI_MODEL = "gemini-3.5-flash-lite"

_GENAI_CLIENTS: dict[str, Any] = {}
ASSISTANT_CACHE: dict[str, dict[str, Any]] = {}

KANNADA_VOICES = [
    {"id": "kn-IN-SapnaNeural", "label": "ಸಪ್ನಾ (Sapna — Female)", "gender": "Female", "locale": "kn-IN", "default": True},
    {"id": "kn-IN-GaganNeural", "label": "ಗಗನ್ (Gagan — Male)", "gender": "Male", "locale": "kn-IN", "default": False},
]
ALLOWED_VOICES = {v["id"] for v in KANNADA_VOICES}
DEFAULT_VOICE = "kn-IN-SapnaNeural"

RATE_RE = re.compile(r"^[+-]\d{1,2}%$")
PITCH_RE = re.compile(r"^[+-]\d{1,2}Hz$")

ABBR = [
    (r"\bKA\b", "ಕರ್ನಾಟಕ"),
    (r"\bUNESCO\b", "ಯುನೆಸ್ಕೋ"),
    (r"\bLMS\b", "ಎಲ್ ಎಂ ಎಸ್"),
    (r"\bTTS\b", "ಟಿಟಿಎಸ್"),
    (r"\bSOV\b", "ಕರ್ತೃ ಕರ್ಮ ಕ್ರಿಯೆ"),
    (r"\bGI\b", "ಭೌಗೋಳಿಕ ಸೂಚ್ಯಂಕ"),
    (r"\bCE\b", "ಕ್ರಿಸ್ತ ಶಕ"),
    (r"\s*&\s*", " ಮತ್ತು "),
    (r"%", " ಶೇಕಡಾ "),
    (r"\s*[—–]\s*", ", "),
]

HTML_RE = re.compile(r"<[^>]+>")
URL_RE = re.compile(r"https?://\S+")
MD_RE = re.compile(r"[`*_~#>|\[\]]+")
EMOJI_RE = re.compile("[\U0001F300-\U0001FAFF\U00002600-\U000027BF]+", flags=re.UNICODE)
LATIN_PAREN_RE = re.compile(r"\(([A-Za-z0-9\s.,'’\"/_\-+=:;!?āīūēōṛṣṇṭḍḷṁḥśṅ]+)\)")
TTS_SEM = asyncio.Semaphore(4)

UI_LANG_NAMES = {
    "en": "English", "kn": "Kannada", "hi": "Hindi", "te": "Telugu", "ta": "Tamil",
    "ml": "Malayalam", "mr": "Marathi", "bn": "Bengali", "gu": "Gujarati",
    "pa": "Punjabi", "or": "Odia", "ur": "Urdu",
}

SYSTEM_PROMPT = """You are a Senior Indian Kannada Language Expert, Linguist, and Multilingual Translator specializing in ALL 4 regional dialects of Karnataka (Old Mysuru/Bengaluru, Uttara Karnataka, Karavali, and Malnad/Kodagu) plus Standard Polite Kannada, Spoken Kannada, Formal/Literary Kannada, and English + all Indian languages.
Return STRICT JSON ONLY:
{
  "detected_lang": "string",
  "kannada": "string (primary natural Kannada answer)",
  "english_meaning": "string",
  "roman": "string",
  "polite": "string (polite Kannada with ನೀವು)",
  "spoken": "string (natural everyday Kannada)",
  "formal": "string (formal literary Kannada)",
  "dialects": {
    "mysuru": "string (Old Mysuru/Bengaluru Kannada)",
    "uttara": "string (Uttara Karnataka dialect)",
    "karavali": "string (Karavali/Coastal Kannada)",
    "malnad": "string (Malnad/Kodagu Kannada)"
  },
  "word_breakdown": [{"source": "word", "kannada": "ಕನ್ನಡ ಅರ್ಥ"}],
  "note": "string (1-2 sentences in user's UI language)",
  "edge_tts_text": "string (pure Kannada only, zero markdown/emojis)"
}"""


def normalize_voice(v: str | None) -> str:
    return v if v and v in ALLOWED_VOICES else DEFAULT_VOICE


def normalize_rate(r: str | None) -> str:
    val = (r or "+0%").strip()
    if RATE_RE.match(val):
        n = max(-50, min(50, int(val[:-1])))
        return f"{n:+d}%"
    return "+0%"


def normalize_pitch(p: str | None) -> str:
    val = (p or "+0Hz").strip()
    if PITCH_RE.match(val):
        n = max(-30, min(30, int(val[:-2])))
        return f"{n:+d}Hz"
    return "+0Hz"


def sanitize_kn(text: str, strip_latin: bool = True) -> str:
    s = HTML_RE.sub(" ", str(text or ""))
    s = URL_RE.sub(" ", s)
    s = EMOJI_RE.sub(" ", s)
    if strip_latin and re.search(r"[\u0C80-\u0CFF]", s):
        s = LATIN_PAREN_RE.sub(" ", s)
    for pat, rep in ABBR:
        s = re.sub(pat, rep, s)
    s = MD_RE.sub(" ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s[:2000]


async def synth_cache(clean_text: str, voice: str, rate: str, pitch: str) -> dict[str, Any]:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    key = hashlib.sha1(f"{voice}|{rate}|{pitch}|{clean_text}".encode("utf-8")).hexdigest()[:16]
    mp3 = CACHE_DIR / f"kn_{key}.mp3"
    if mp3.exists() and mp3.stat().st_size > 256:
        return {"key": key, "mp3": mp3, "url": f"assets/audio/cache/kn_{key}.mp3", "cached": True, "bytes": mp3.stat().st_size}
    async with TTS_SEM:
        comm = edge_tts.Communicate(text=clean_text, voice=voice, rate=rate, pitch=pitch, max_retries=2)
        buf = bytearray()
        async for ev in comm.stream():
            if ev.get("type") == "audio" and ev.get("data"):
                buf.extend(ev["data"])
        if not buf:
            raise RuntimeError("Empty Edge-TTS audio stream")
        tmp = mp3.with_suffix(".tmp.mp3")
        tmp.write_bytes(bytes(buf))
        tmp.replace(mp3)
        return {"key": key, "mp3": mp3, "url": f"assets/audio/cache/kn_{key}.mp3", "cached": False, "bytes": len(buf)}


def _get_client(loc: str):
    if not HAS_GENAI or genai is None:
        return None
    if GEMINI_API_KEY:
        return _GENAI_CLIENTS.setdefault("apikey", genai.Client(api_key=GEMINI_API_KEY))
    return _GENAI_CLIENTS.setdefault(loc, genai.Client(vertexai=True, project=GCP_PROJECT, location=loc))


def _call_gemini_sync(prompt: str, model: str, loc: str) -> dict[str, Any]:
    client = _get_client(loc)
    if client is None or genai_types is None:
        raise RuntimeError("google-genai unavailable")
    resp = client.models.generate_content(
        model=model,
        contents=prompt,
        config=genai_types.GenerateContentConfig(
            system_instruction=SYSTEM_PROMPT,
            response_mime_type="application/json",
            temperature=0.35,
            max_output_tokens=1024,
        ),
    )
    raw = (resp.text or "").strip()
    start, end = raw.find("{"), raw.rfind("}")
    if start != -1 and end != -1:
        raw = raw[start : end + 1]
    return json.loads(raw)


@web.middleware
async def sec_mw(request: web.Request, handler):
    if any(request.path.startswith(p) for p in ("/.git", "/.venv", "/__pycache__")) or request.path == "/server.py":
        raise web.HTTPForbidden()
    if request.method == "OPTIONS":
        resp = web.Response(status=204)
    else:
        resp = await handler(request)
    if request.path.startswith("/api/"):
        resp.headers["Access-Control-Allow-Origin"] = "*"
        resp.headers["Access-Control-Allow-Headers"] = "Content-Type"
        resp.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    return resp


async def handle_health(_req: web.Request) -> web.Response:
    bundled = len(list(AUDIO_DIR.glob("kn_*.mp3"))) if AUDIO_DIR.exists() else 0
    cached = len(list(CACHE_DIR.glob("kn_*.mp3"))) if CACHE_DIR.exists() else 0
    return web.json_response({
        "ok": True,
        "service": "Karnataka Vaibhavam Edge-TTS & Kannada Expert Server",
        "edge_tts_available": True,
        "ai_model_available": HAS_GENAI and bool(GCP_PROJECT or GEMINI_API_KEY),
        "ai_model": PRIMARY_AI_MODEL,
        "voices": KANNADA_VOICES,
        "default_voice": DEFAULT_VOICE,
        "bundled_audio_count": bundled,
        "cached_audio_count": cached,
    })


async def handle_tts(request: web.Request) -> web.Response:
    body = await request.json()
    clean = sanitize_kn(str(body.get("text", "")))
    if not clean:
        return web.json_response({"ok": False, "error": "Missing text"}, status=400)
    voice = normalize_voice(body.get("voice"))
    rate = normalize_rate(body.get("rate"))
    pitch = normalize_pitch(body.get("pitch"))
    res = await synth_cache(clean, voice, rate, pitch)
    return web.json_response({
        "ok": True,
        "audio_url": res["url"],
        "download_url": f"/api/tts/stream?text={quote(clean)}&voice={quote(voice)}&rate={quote(rate)}&download=1",
        "cached": res["cached"],
        "bytes": res["bytes"],
        "voice": voice,
        "clean_text": clean,
    })


async def handle_tts_stream(request: web.Request) -> web.Response:
    clean = sanitize_kn(request.query.get("text", ""))
    if not clean:
        return web.Response(status=400, text="Missing text")
    voice = normalize_voice(request.query.get("voice"))
    rate = normalize_rate(request.query.get("rate"))
    pitch = normalize_pitch(request.query.get("pitch"))
    res = await synth_cache(clean, voice, rate, pitch)
    headers = {"Content-Type": "audio/mpeg"}
    if request.query.get("download") == "1":
        headers["Content-Disposition"] = f'attachment; filename="karnataka-vaibhavam-{res["key"]}.mp3"'
    return web.FileResponse(res["mp3"], headers=headers)


async def handle_assistant(request: web.Request) -> web.Response:
    body = await request.json()
    text = str(body.get("text", "")).strip()
    if not text:
        return web.json_response({"ok": False, "error": "Missing text"}, status=400)
    ui_lang = UI_LANG_NAMES.get(str(body.get("ui_lang", "en")).lower(), "English")
    register = str(body.get("register", "polite"))
    ck = hashlib.sha1(f"{ui_lang}|{register}|{text.lower()}".encode()).hexdigest()[:16]
    if ck in ASSISTANT_CACHE:
        return web.json_response({**ASSISTANT_CACHE[ck], "cached": True})
    prompt = f"User UI language for `note`: {ui_lang}\nRegister: {register}\nInput: {text}"
    attempts = [(PRIMARY_AI_MODEL, "apikey")] if GEMINI_API_KEY else [(PRIMARY_AI_MODEL, "global"), (PRIMARY_AI_MODEL, "asia-south1"), (FALLBACK_AI_MODEL, "asia-south1")]
    last_err = ""
    for m, loc in attempts:
        try:
            data = await asyncio.to_thread(_call_gemini_sync, prompt, m, loc)
            data["edge_tts_text"] = sanitize_kn(str(data.get("edge_tts_text") or data.get("kannada") or ""))
            payload = {"ok": True, "model": m, "data": data, "cached": False}
            ASSISTANT_CACHE[ck] = payload
            return web.json_response(payload)
        except Exception as exc:
            last_err = str(exc)
    return web.json_response({"ok": False, "error": last_err}, status=502)


async def handle_index(_req: web.Request) -> web.FileResponse:
    return web.FileResponse(BASE_DIR / "index.html")


def create_app() -> web.Application:
    mimetypes.add_type("audio/mpeg", ".mp3")
    mimetypes.add_type("image/svg+xml", ".svg")
    mimetypes.add_type("application/javascript", ".js")
    app = web.Application(middlewares=[sec_mw])
    app.router.add_get("/", handle_index)
    app.router.add_get("/api/health", handle_health)
    app.router.add_post("/api/tts", handle_tts)
    app.router.add_get("/api/tts/stream", handle_tts_stream)
    app.router.add_post("/api/assistant", handle_assistant)
    app.router.add_static("/", path=BASE_DIR, show_index=False, follow_symlinks=False)
    return app


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("--host", default="0.0.0.0")
    p.add_argument("--port", type=int, default=8081)
    args = p.parse_args()
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    print(f"Karnataka Vaibhavam Server starting on http://{args.host}:{args.port}")
    web.run_app(create_app(), host=args.host, port=args.port, print=lambda m: print(m, flush=True))
