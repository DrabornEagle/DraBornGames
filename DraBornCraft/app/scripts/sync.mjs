// Oyunu paketler ve uygulamanın içine kopyalar (assets/game.html + assets/version.json)
import fs from 'node:fs';
import { build } from '../../game/build.mjs';

const at = p => new URL(p, import.meta.url);
await build();
fs.copyFileSync(at('../../game/dist/index.html'), at('../assets/game.html'));
fs.copyFileSync(at('../../version.json'), at('../assets/version.json'));
console.log('oyun uygulamaya kopyalandı');
