#!/usr/bin/env bash
# يولّد الصوت العربي لكل الأدوار (يُشغَّل في بيئة تسمح بـ huggingface + pytorch مثل بيئة tts-voice).
# ثم يُرفع الصوت إلى الفرع، ويُبنى الفيديو في بيئة بها متصفح (Playwright).
set -e
cd "$(dirname "$0")/../.."
echo "== installing TTS deps =="
if [ "${ENGINE:-xtts}" = "mms" ]; then
  pip install --quiet transformers torch scipy
else
  pip install --quiet TTS || { echo "Coqui TTS install failed; using MMS"; export ENGINE=mms; pip install --quiet transformers torch scipy; }
fi
export COQUI_TOS_AGREED=1   # يوافق على ترخيص XTTS تلقائيًا
for R in owner owner_rep consultant contractor; do
  echo "== audio: $R =="
  ROLE=$R ENGINE=${ENGINE:-xtts} python3 tools/video/gen_audio_offline.py
done
echo "== done. audio under tools/video/audio/<role>/ =="
