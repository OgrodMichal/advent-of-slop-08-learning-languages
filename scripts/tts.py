"""Generate public/audio/<slug>.mp3 for every phrase with a local VOICEVOX engine.

    docker run --rm -p 127.0.0.1:50021:50021 voicevox/voicevox_engine:cpu-latest
    python3 scripts/tts.py            # needs ffmpeg

Each phrase gets a voice, a mood and a delivery that suit the line: see LINES.
"""
import json, re, subprocess, sys, urllib.parse, urllib.request
from pathlib import Path

ENGINE = "http://127.0.0.1:50021"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "audio"

# VOICEVOX style ids
RYUSEI, RYUSEI_HOT, RYUSEI_GRUMPY = 13, 81, 82          # 青山龍星
KOTARO, KOTARO_YAY, KOTARO_SCARED, KOTARO_ANGRY = 12, 32, 33, 34  # 白上虎太郎
METAN, METAN_SWEET, METAN_TSUN, METAN_SEXY, METAN_WHISPER = 2, 0, 6, 4, 36  # 四国めたん
ZUNDA, ZUNDA_SWEET = 3, 1                                 # ずんだもん

ZUNDA_TEARY = 76
RYUSEI_WHISPER, KOTARO_CRY = 86, 35


def line(style, text=None, tone=1.0, speed=0.9, pitch=0.0):
    """style: VOICEVOX style id. text: what to say, when the card's kana needs a drawn-out vowel, a pause or a reading
    fixed. No stutters: repeating the first syllable sounds like a glitch. tone: intonation, above 1 is more worked up and below 1 is flat. pitch: shift, 0.05 is a lot."""
    return {"style": style, "text": text, "tone": tone, "speed": speed, "pitch": pitch}


# The acting for each line: voice, mood, and how it is delivered.
LINES = {
    # calm menace
    "omae wa mou shindeiru": line(RYUSEI, "お前はもう…死んでいる。", tone=0.8, speed=0.8, pitch=-0.04),
    "keikaku doori": line(RYUSEI, "計画通り…", tone=1.2, speed=0.8, pitch=-0.03),
    "daga kotowaru": line(RYUSEI, "だが、断る。", tone=1.1, speed=0.82, pitch=-0.02),
    "ryouiki tenkai": line(RYUSEI, "領域、展開。", tone=1.0, speed=0.8, pitch=-0.02),
    "naruhodo": line(RYUSEI, "なるほど…", tone=1.3, speed=0.8),
    # bored
    "yare yare daze": line(RYUSEI_GRUMPY, "やれやれだぜ…", tone=0.8, speed=0.82, pitch=-0.03),
    "mendokusee": line(RYUSEI_GRUMPY, "めんどくせぇ…", tone=0.8, speed=0.8, pitch=-0.02),
    "tatakae": line(RYUSEI_WHISPER, "たたかえ…", tone=0.9, speed=0.75, pitch=-0.03),
    # shouting
    "muda muda muda": line(RYUSEI_HOT, "無駄無駄無駄ァ！", tone=1.6, speed=1.25, pitch=0.02),
    "toki yo tomare": line(RYUSEI_HOT, "ときよ止まれ！", tone=1.6, speed=0.95, pitch=0.02),
    "kono Dio da": line(RYUSEI_HOT, "この、ディオだ！", tone=1.6, speed=0.95, pitch=0.02),
    "nigerundayo": line(RYUSEI_HOT, "逃げるんだよォ！", tone=1.7, speed=1.15, pitch=0.04),
    "shinzou wo sasageyo": line(RYUSEI_HOT, "心臓を、捧げよ！", tone=1.7, speed=0.9, pitch=0.03),
    "bankai": line(RYUSEI_HOT, "ばん、かい！", tone=1.6, speed=0.85, pitch=0.02),
    "yamero": line(RYUSEI_HOT, "やめろォ！", tone=1.8, speed=1.0, pitch=0.05),
    "yurusanai": line(RYUSEI_HOT, "許さない…！", tone=1.6, speed=0.85, pitch=-0.01),
    "kisama": line(RYUSEI_HOT, "きさまァ！", tone=1.6, speed=0.9),
    # shock
    "masaka": line(RYUSEI, "まさか…！？", tone=1.9, speed=0.95, pitch=0.06),
    "nani?!": line(KOTARO_SCARED, "なにィ！？", tone=1.9, speed=1.0, pitch=0.06),
    "uso": line(METAN_WHISPER, "うそ…", tone=1.4, speed=0.75),
    "yabai": line(METAN, "やばい！", tone=1.7, speed=1.05, pitch=0.03),
    "chotto matte": line(METAN, "ちょっと待って！", tone=1.7, speed=1.1, pitch=0.03),
    # boyish
    "dattebayo": line(KOTARO_YAY, "だってばよ！", tone=1.7, speed=0.95, pitch=0.02),
    "kaizoku ou ni ore wa naru": line(KOTARO_YAY, "海賊王に、おれはなる！", tone=1.8, speed=0.9, pitch=0.02),
    "nigecha dame da": line(KOTARO_SCARED, "逃げちゃダメだ…", tone=1.3, speed=1.0),
    "shinjitsu wa itsumo hitotsu": line(KOTARO, "真実は、いつもひとつ！", tone=1.5, speed=0.9),
    # tsundere and contempt
    "baka": line(METAN_TSUN, "ばかっ！", tone=1.8, speed=1.0, pitch=0.03),
    "urusai urusai urusai": line(METAN_TSUN, "うるさい、うるさい、うるさい！", tone=1.7, speed=1.15, pitch=0.03),
    "dame": line(METAN_TSUN, "だめっ！", tone=1.7, speed=1.0, pitch=0.02),
    "kimochi warui": line(METAN_TSUN, "気持ち悪い…", tone=0.7, speed=0.75, pitch=-0.03),
    "nani sore": line(METAN_TSUN, "なにそれ…", tone=1.2, speed=0.85, pitch=-0.02),
    "o kawaii koto": line(METAN_SEXY, "おかわいいこと…", tone=1.2, speed=0.78),
    # sweet and teasing
    "ara ara": line(METAN_SEXY, "あら、あら…", tone=1.4, speed=0.75),
    "yamete kudasai": line(METAN_SWEET, "やめてください…", tone=1.5, speed=0.85, pitch=0.03),
    "senpai": line(METAN_SWEET, "せんぱーい！", tone=1.6, speed=0.9, pitch=0.02),
    "watashi, ki ni narimasu": line(METAN_SWEET, "わたし、気になります！", tone=1.7, speed=0.95, pitch=0.03),
    "ganbatte": line(METAN_SWEET, "がんばって！", tone=1.6, speed=0.95, pitch=0.02),
    "daijoubu": line(METAN, "だいじょうぶ？", tone=1.3, speed=0.85),
    "tsuki ni kawatte oshioki yo": line(METAN, "月に代わって、おしおきよ！", tone=1.6, speed=0.95, pitch=0.02),
    # cute
    "waku waku": line(ZUNDA_SWEET, "わくわく！", tone=1.8, speed=0.95, pitch=0.03),
    "padoru padoru": line(ZUNDA, "パドル、パドル！", tone=1.7, speed=1.05, pitch=0.02),
    "onii-chan": line(ZUNDA_SWEET, "おにいちゃーん！", tone=1.6, speed=0.9, pitch=0.02),
    "sugoi": line(ZUNDA, "すごーい！", tone=1.8, speed=0.9, pitch=0.03),
    "kawaii": line(ZUNDA_SWEET, "かわいいー！", tone=1.7, speed=0.9, pitch=0.03),
    "itadakimasu": line(ZUNDA, "いただきまーす！", tone=1.6, speed=0.95),
    "yatta": line(ZUNDA, "やったー！", tone=1.8, speed=0.95, pitch=0.03),
}


def slug(romaji: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", romaji.lower()).strip("-")


def post(path: str, params: dict, body: bytes | None = None) -> bytes:
    req = urllib.request.Request(
        f"{ENGINE}{path}?{urllib.parse.urlencode(params)}", data=body or b"", method="POST",
        headers={"Content-Type": "application/json"},
    )
    return urllib.request.urlopen(req, timeout=120).read()


def main() -> None:
    source = (ROOT / "src" / "phrases.ts").read_text(encoding="utf-8")
    phrases = re.findall(r'kana: "(.*?)", romaji: "(.*?)"', source)
    missing = [r for _, r in phrases if r not in LINES]
    if missing:
        sys.exit(f"No voice chosen for: {missing}")
    OUT.mkdir(parents=True, exist_ok=True)
    for kana, romaji in phrases:
        acting = LINES[romaji]
        speaker = acting["style"]
        query = json.loads(post("/audio_query", {"text": acting["text"] or kana, "speaker": speaker}))
        # Room before and after so the first and last sounds are not clipped.
        query.update(
            speedScale=acting["speed"], intonationScale=acting["tone"], pitchScale=acting["pitch"],
            prePhonemeLength=0.15, postPhonemeLength=0.3, outputSamplingRate=48000,
        )
        wav = post("/synthesis", {"speaker": speaker}, json.dumps(query).encode())
        target = OUT / f"{slug(romaji)}.mp3"
        subprocess.run(
            [
                "ffmpeg", "-y", "-loglevel", "error", "-i", "pipe:0",
                # Same loudness for every voice, soft edges, and a tail of silence so the ending is not cut off.
                "-af", "loudnorm=I=-16:TP=-1.5:LRA=11,afade=t=in:d=0.04,apad=pad_dur=0.15,areverse,afade=t=in:d=0.12,areverse",
                "-ar", "48000", "-ac", "1", "-b:a", "128k", str(target),
            ],
            input=wav, check=True,
        )
        print(f"{romaji:32} {speaker:3}  {query['kana']}")


if __name__ == "__main__":
    main()
