// Genera un único documento local y sin servicios externos.
import {readFileSync,writeFileSync} from 'node:fs'
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const sources=['ledger','glossary','concepts','transfer','material','formulas','theory','decisions','short-lessons','bank','paths','engine','course','feedback','simulation','site-ui','app']
const js=sources.map(s=>read(s+'.js').replace(/^import .*$/gm,'').replace(/^export /gm,'')).join('\n;\n')
const html=read('template.html')
 .replace('<link rel="stylesheet" href="./style.css">',()=>'<style>'+read('style.css')+'</style>')
 .replace('<script type="module" src="./app.js"></script>',()=>'<script type="module">'+js+'</script>')
writeFileSync('Obra.html',html)
writeFileSync('index.html',html)
