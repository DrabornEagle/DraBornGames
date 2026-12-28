import fs from 'node:fs'
import { Resvg } from '@resvg/resvg-js'
const png = new Resvg(fs.readFileSync('public/crest.svg')).render().asPng()
for (const path of ['public/icon.png', 'android/res/drawable/icon.png']) fs.writeFileSync(path, png)
