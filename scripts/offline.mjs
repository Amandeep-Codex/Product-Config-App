import {build} from 'vite'
import {writeFileSync} from 'node:fs'
const result=await build({build:{write:false}})
const assets=result.output
const html=assets.find(a=>a.fileName==='index.html').source
const js=assets.find(a=>a.type==='chunk'&&a.isEntry).code
const css=assets.find(a=>a.fileName.endsWith('.css')).source
const page=html.replace(/<script[^>]*><\/script>/,'')
 .replace(/<link rel="stylesheet"[^>]*>/,()=>'<style>'+css+'</style>')
 .replace('</body>',()=>'<script type="module">'+js.replaceAll('</script','<\\/script')+'</script></body>')
writeFileSync('preview.html',page)
