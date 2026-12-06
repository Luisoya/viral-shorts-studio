import {continueRender, delayRender, staticFile} from 'remotion';

const faces: [string, string, string][] = [
  ['Inter Tight', 'video_003/fonts/inter-tight-latin-500-normal.woff2', '500'],
  ['Inter Tight', 'video_003/fonts/inter-tight-latin-700-normal.woff2', '700'],
  ['Inter Tight', 'video_003/fonts/inter-tight-latin-900-normal.woff2', '900'],
  ['JetBrains Mono', 'video_003/fonts/jetbrains-mono-latin-700-normal.woff2', '700'],
  ['DSEG7 Classic', 'video_003/fonts/DSEG7Classic-Bold.woff2', '700'],
];

let loaded = false;
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const handle = delayRender('fonts');
  Promise.all(
    faces.map(([family, file, weight]) => {
      const f = new FontFace(family, `url(${staticFile(file)}) format('woff2')`, {weight});
      document.fonts.add(f);
      return f.load();
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
};
