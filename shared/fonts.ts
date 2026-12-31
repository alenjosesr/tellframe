import {continueRender, delayRender} from 'remotion';
import archivo800 from './assets/fonts/archivo-latin-800-normal.woff2';
import inter400 from './assets/fonts/inter-latin-400-normal.woff2';
import inter600 from './assets/fonts/inter-latin-600-normal.woff2';
import mono400 from './assets/fonts/jetbrains-mono-latin-400-normal.woff2';
import mono700 from './assets/fonts/jetbrains-mono-latin-700-normal.woff2';

const faces: [string, string, string][] = [
  ['Archivo', '800', archivo800],
  ['Inter', '400', inter400],
  ['Inter', '600', inter600],
  ['JetBrains Mono', '400', mono400],
  ['JetBrains Mono', '700', mono700],
];

const handle = delayRender('Loading fonts');
Promise.all(
  faces.map(async ([family, weight, url]) => {
    const face = new FontFace(family, `url(${url})`, {weight});
    document.fonts.add(await face.load());
  }),
).then(() => continueRender(handle));
