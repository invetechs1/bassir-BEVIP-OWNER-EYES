# أدوات فيديوهات الشرح (صوت + صورة)

تُنتج فيديو شرح لكل دور (مالك / ممثل مالك / استشاري / مقاول) بتسجيل شاشة حقيقي للنظام
مع تعليق صوتي عربي ونصّ على الشاشة.

## الملفات
- `narration.json` — نصّ التعليق لكل مشهد في كل دور (مطابق للشرح على الشاشة).
- `lib.js` — أدوات التسجيل والشرح (Playwright) — محمولة بين البيئات.
- `gen_audio_offline.py` — يولّد صوتًا عربيًا نقيًا بلا مفتاح API (Coqui XTTS-v2، وبديل MMS-TTS).
- `gen_all_audio.sh` — يثبّت الاعتماديات ويولّد صوت كل الأدوار.
- `build-voiced.js` — يعيد تسجيل الفيديو بتوقيت مطابق للصوت ويدمج الصوت.

## لماذا خطوتان؟
توليد الصوت يحتاج شبكة إلى `huggingface.co` + `download.pytorch.org` (بيئة **tts-voice**)،
وبناء الفيديو يحتاج متصفح Playwright. لذا:

### 1) توليد الصوت — في بيئة tts-voice
```bash
bash tools/video/gen_all_audio.sh          # ENGINE=mms لبديل أخفّ
git add tools/video/audio && git commit -m "audio clips" && git push
```
لصوت مخصّص (استنساخ عيّنة): `SPEAKER_WAV=/path/to/sample.wav` قبل الأمر (XTTS).

### 2) بناء الفيديوهات — في بيئة بها متصفح
```bash
for R in owner owner_rep consultant contractor; do ROLE=$R node tools/video/build-voiced.js; done
```
المخرجات: `docs/videos/Bassir-Guide-<role>-voiced.mp4`.

> `tools/video/audio/` و`tools/video/.tmp/` مؤقتة ولا تُحفظ في الفرع النهائي.
