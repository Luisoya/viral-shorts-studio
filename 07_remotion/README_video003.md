# Vídeo 003 en Remotion

```bash
cd 07_remotion
npm install
python3 scripts/make_audio_003.py      # audio provisional (necesita numpy y scipy)
npm test                               # comprueba los 6 valores derivados
npx remotion studio                    # vista previa
scripts/render.sh Video003 out/video_003.mp4    # variantes: Video003B, Video003C
```

La mezcla final se normaliza a −14 LUFS con `ffmpeg loudnorm` en dos pasadas (ver `video_003_spec.md` §9).
Todos los textos y datos salen de `specs/video_003.json`; los valores derivados se calculan en `src/video003/derive.ts`.
