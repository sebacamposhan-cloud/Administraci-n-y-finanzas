// Genera un único documento local sin bibliotecas, servicios ni compilador externo.
import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const sources=['ledger','concepts','transfer','material','formulas','bank','engine','course','app']
const js=sources.map(s=>read(s+'.js').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n;\n')
const html=read('index.html')
 .replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace('<script type="module" src="./app.js"></script>',()=>'<script type="module">'+js+'</script>')
writeFileSync('Obra.html',html)
