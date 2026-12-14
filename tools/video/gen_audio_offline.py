#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
يولّد تعليقًا صوتيًا عربيًا نقيًا لكل مشهد من narration.json (بلا مفتاح API).
المحرّك الافتراضي: Coqui XTTS-v2 (طبيعي وواضح). بديل: MMS-TTS العربي.
يعمل في بيئة تسمح بـ huggingface.co و download.pytorch.org (مثل بيئة tts-voice).

تشغيل:  ROLE=owner python3 tools/video/gen_audio_offline.py
بيئة اختيارية:
  ENGINE=xtts|mms        (الافتراضي xtts)
  SPEAKER_WAV=/path.wav  (عيّنة صوت لاستنساخها — لصوت «زمام» لاحقًا، XTTS فقط)
  XTTS_SPEAKER="Badr Odhiambo"  (متحدّث مدمج واضح إن لم تُعطَ عيّنة)
المخرجات: tools/video/audio/<role>/a##.wav + durations.json
"""
import os, sys, json, subprocess, wave, contextlib

HERE = os.path.dirname(os.path.abspath(__file__))
ROLE = os.environ.get("ROLE")
ENGINE = os.environ.get("ENGINE", "xtts").lower()
NAR = json.load(open(os.path.join(HERE, "narration.json"), encoding="utf-8"))
if ROLE not in NAR:
    print("set ROLE to one of:", ", ".join(NAR.keys())); sys.exit(1)
scenes = [s for s in NAR[ROLE] if s.get("text")]
OUT = os.path.join(HERE, "audio", ROLE)
os.makedirs(OUT, exist_ok=True)

def wav_dur(p):
    try:
        with contextlib.closing(wave.open(p, "r")) as w:
            return round(w.getnframes() / float(w.getframerate()), 3)
    except Exception:
        out = subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","default=nw=1:nk=1",p])
        return round(float(out.decode().strip()), 3)

def run_xtts():
    import torch
    from TTS.api import TTS
    dev = "cuda" if torch.cuda.is_available() else "cpu"
    tts = TTS("tts_models/multilingual/multi-dataset/xtts_v2").to(dev)
    spk_wav = os.environ.get("SPEAKER_WAV")
    spk = os.environ.get("XTTS_SPEAKER", "Badr Odhiambo")
    durs = []
    for i, s in enumerate(scenes):
        f = os.path.join(OUT, "a%02d.wav" % i)
        kw = dict(text=s["text"], language="ar", file_path=f)
        if spk_wav: kw["speaker_wav"] = spk_wav
        else: kw["speaker"] = spk
        tts.tts_to_file(**kw)
        d = wav_dur(f); durs.append({"i": i, "dur": d, "file": f})
        print("clip %d  %.2fs  %s" % (i, d, s["text"][:40]))
    return durs

def run_mms():
    import torch, scipy.io.wavfile as wavf
    from transformers import VitsModel, AutoTokenizer
    model = VitsModel.from_pretrained("facebook/mms-tts-ara")
    tok = AutoTokenizer.from_pretrained("facebook/mms-tts-ara")
    durs = []
    for i, s in enumerate(scenes):
        f = os.path.join(OUT, "a%02d.wav" % i)
        inputs = tok(s["text"], return_tensors="pt")
        with torch.no_grad():
            wav = model(**inputs).waveform[0].cpu().numpy()
        wavf.write(f, model.config.sampling_rate, wav)
        d = wav_dur(f); durs.append({"i": i, "dur": d, "file": f})
        print("clip %d  %.2fs  %s" % (i, d, s["text"][:40]))
    return durs

durs = None
if ENGINE == "mms":
    durs = run_mms()
else:
    try:
        durs = run_xtts()
    except Exception as e:
        print("XTTS failed (%s) -> falling back to MMS" % e)
        durs = run_mms()

json.dump(durs, open(os.path.join(OUT, "durations.json"), "w"), ensure_ascii=False, indent=1)
print("OK %d clips -> %s" % (len(durs), OUT))
