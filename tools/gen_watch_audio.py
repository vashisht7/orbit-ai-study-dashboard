"""Generates compact, natural neural voiceover MP3s for all Orbit Watch scenes
using Microsoft Edge Neural TTS (en-US-AndrewNeural / fallback en-US-GuyNeural)
and compresses them for fast streaming on GitHub Pages + iPhone PWA.

Output: watch-audio/ch-{id}-s{idx}.mp3  (e.g., watch-audio/ch-01-s0.mp3)
"""
import asyncio, json, os, subprocess, sys
import edge_tts

VOICE = "en-US-AndrewNeural"
FALLBACK_VOICE = "en-US-GuyNeural"
OUT_DIR = "watch-audio"
CONCURRENCY = 8

def load_episodes():
    code = """
const fs = require('fs'), vm = require('vm');
const ctx = { window: {} };
for (let i = 1; i <= 8; i++) {
  vm.runInNewContext(fs.readFileSync('watch-data/batch-' + i + '.js', 'utf8'), ctx);
}
process.stdout.write(JSON.stringify(ctx.window.WATCH_EPISODES));
"""
    raw = subprocess.check_output(["node", "-e", code])
    return json.loads(raw)

async def synth_one(sem, ep_id, idx, text):
    os.makedirs(OUT_DIR, exist_ok=True)
    final_path = os.path.join(OUT_DIR, f"ch-{ep_id}-s{idx}.mp3")
    if os.path.exists(final_path) and os.path.getsize(final_path) > 1500:
        return "cached"
    tmp_path = final_path + ".raw.mp3"
    async with sem:
        for attempt in range(3):
            v = VOICE if attempt < 2 else FALLBACK_VOICE
            try:
                comm = edge_tts.Communicate(text, voice=v, rate="-2%")
                await comm.save(tmp_path)
                # Compress to clean 32kbps mono 24kHz MP3 (crisp voice, tiny size)
                subprocess.run(
                    ["ffmpeg", "-y", "-loglevel", "error", "-i", tmp_path,
                     "-ac", "1", "-ar", "24000", "-b:a", "32k", final_path],
                    check=True
                )
                os.remove(tmp_path)
                return "ok"
            except Exception as e:
                if os.path.exists(tmp_path):
                    os.remove(tmp_path)
                if attempt == 2:
                    print(f"FAIL ch-{ep_id}-s{idx}: {e}", file=sys.stderr)
                    return "fail"
                await asyncio.sleep(1.2 * (attempt + 1))

async def main():
    eps = load_episodes()
    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = []
    for ep in eps:
        for idx, sc in enumerate(ep.get("scenes", [])):
            text = (sc.get("narration") or sc.get("caption") or "").strip()
            if text:
                tasks.append(synth_one(sem, ep["id"], idx, text))
    results = await asyncio.gather(*tasks)
    ok = results.count("ok")
    cached = results.count("cached")
    fail = results.count("fail")
    print(f"Done: {ok} generated, {cached} cached, {fail} failed (total {len(tasks)})")
    if fail > 0:
        sys.exit(1)

if __name__ == "__main__":
    asyncio.run(main())
