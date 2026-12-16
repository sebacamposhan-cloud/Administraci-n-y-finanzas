// Genera un único documento local con Three.js integrado y sin servicios externos.
import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const sources=['ledger','concepts','transfer','material','formulas','bank','engine','course','simulation','model','site-ui','app']
const three=Buffer.from(read('vendor/three.module.min.js')).toString('base64')
const js='/* '+read('vendor/THREE-LICENSE.txt')+' */\nimport * as THREE from "data:text/javascript;base64,'+three+'";\n'+sources.map(s=>read(s+'.js').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n;\n')
const html=read('template.html')
 .replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace('<script type="module" src="./app.js"></script>',()=>'<script type="module">'+js+'</script>')
writeFileSync('Obra.html',html)
writeFileSync('index.html',html)
