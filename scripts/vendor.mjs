// Copies the self-hosted runtime files from node_modules into assets/vendor.
import { cpSync, mkdirSync } from 'node:fs';
const out = 'assets/vendor';
mkdirSync(out, { recursive: true });
const copy = (from, to) => cpSync(from, `${out}/${to}`);
copy('node_modules/gsap/dist/gsap.min.js', 'gsap.min.js');
copy('node_modules/gsap/dist/ScrollTrigger.min.js', 'ScrollTrigger.min.js');
copy('node_modules/@phosphor-icons/web/src/light/style.css', 'phosphor/style.css');
copy('node_modules/@phosphor-icons/web/src/light/Phosphor-Light.woff2', 'phosphor/Phosphor-Light.woff2');
copy('node_modules/@phosphor-icons/web/src/light/Phosphor-Light.woff', 'phosphor/Phosphor-Light.woff');
copy('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'inter/inter-latin-wght-normal.woff2');
