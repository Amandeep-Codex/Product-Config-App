import {writeFileSync,readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {createRequire} from 'node:module'
import {build as bundle} from 'esbuild'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {catalog,build,option} from '../src/data/product.ts'
import {normalize,delivery} from '../src/lib/rules.ts'
import {read,serialize} from '../src/lib/url-sync.ts'
import {total} from '../src/lib/pricing.ts'
import {sku} from '../src/lib/sku.ts'
import {change} from '../src/store/cart.ts'
import {isDeepStrictEqual as equal} from 'node:util'
const rows=[['Case','Area','Product','Inputs or steps','Expected','Actual','Result','SKU','Expected USD','Actual USD','URL parameters']]
const seen=new Set()
function check(area,name,steps,expected,actual,c,cost){
 const id=c?sku(c):''
 const price=c?total(c):''
 const ok=equal(expected,actual)&&price===(cost??'')
 rows.push([rows.length,area,name,steps,expected,actual,ok?'PASS':'FAIL',id,cost??'',price,c?serialize(c):''])
 if(!ok)process.exitCode=1
}
for(const command of ['test','build','offline']){
 execFileSync('npm',['run',command],{stdio:'inherit'})
 check('Project','Store','npm run '+command,'Exit 0','Exit 0')
}
for(const [product,p] of Object.entries(catalog)){
 const keys=Object.keys(p.options)
 function visit(i,values,cost){
  if(i<keys.length){
   const k=keys[i]
   p.options[k].forEach((o,n)=>visit(i+1,{...values,[k]:n},cost+o[1]))
   return
  }
  if(product==='keyboard'&&!values.layout&&values.dial)return
  const c={product,values}
  const actual=[seen.has(sku(c))?'Duplicate SKU':'Unique SKU',equal(read(serialize(c)),c)?'URL restored':'URL mismatch',total(c)===cost?'Price matches':'Price mismatch']
  check('Configuration',p.name,keys.map(k=>p.labels[k]+' = '+option(c,k)[0]).join(' | '),'Unique SKU, URL restored, Price matches',actual.join(', '),c,cost)
  seen.add(sku(c))
 }
 visit(0,{},p.base)
 for(const [name,indices] of Object.entries(p.builds)){
  const c=build(product,indices)
  check('Preset',p.name,name,'Valid catalog build',equal(normalize(c),c)&&seen.has(sku(c))?'Valid catalog build':'Invalid preset',c,p.base+keys.reduce((n,k,i)=>n+p.options[k][indices[i]][1],0))
 }
}
check('Catalog','Store','Count distinct valid SKUs',810,seen.size)
check('Migration','Keyboard','Load old keyboard cart values',sku(build('keyboard')),sku(normalize(build('keyboard').values)))
check('Validation','Keyboard','?product=invalid&layout=bad&caps=oops',sku(build('keyboard')),sku(read('?product=invalid&layout=bad&caps=oops')))
check('Compatibility','Keyboard','?layout=65&dial=D','Dial off, $129', (read('?layout=65&dial=D').values.dial?'Dial on':'Dial off')+', $'+total(read('?layout=65&dial=D')))
check('Shipping','Vault Drive','?product=drive&finish=CY','Made to order · Ships in 2–3 weeks',delivery(read('?product=drive&finish=CY')))
const cart=Object.keys(catalog).reduce((l,id)=>change(l,build(id),1),[])
check('Cart','Store','Add each default build once',5,cart.length)
const more=change(cart,build('monitor'),1)
check('Cart','Store','Increase monitor quantity','1,1,2,1,1',more.map(l=>l.qty).join(','))
check('Cart','Store','Remove both monitors','keyboard,mouse,charger,drive',change(more,build('monitor'),-2).map(l=>l.c.product).join(','))
const result=await bundle({entryPoints:['src/App.tsx'],bundle:true,platform:'node',external:['react'],write:false})
const mod={exports:{}}
new Function('require','module',result.outputFiles[0].text)(createRequire(import.meta.url),mod)
Object.defineProperty(globalThis,'localStorage',{value:{getItem:()=>null}})
for(const [id,p] of Object.entries(catalog)){
 globalThis.location={search:'?product='+id}
 const html=renderToStaticMarkup(React.createElement(mod.exports.default))
 check('Server render',p.name,'Render default page with ?product='+id,'Name present and no NaN',html.includes(p.name)&&!html.includes('NaN')?'Name present and no NaN':'Unexpected markup')
}
for(const saved of [null,"blue","blank","black","white"]){
 globalThis.localStorage.getItem=key=>key==="keystack-theme"?saved:null
 const html=renderToStaticMarkup(React.createElement(mod.exports.default))
 const choices=[...html.matchAll(/<option[^>]*>([^<]+)<\/option>/g)].map(m=>m[1]).join(", ")
 check("Theme","Store","Saved preference: "+(saved??"none"),"Black, White | "+(saved==="black"?"black":"white"),choices+" | "+html.match(/data-theme="([^"]+)"/)?.[1])
}
const page=readFileSync('preview.html','utf8')
check('Offline file','Store','Inspect preview.html for inline JS and CSS without external asset tags',true,page.includes('<style>')&&page.includes('<script type="module">')&&!page.includes('src="/assets/'))
const escape=value=>'"'+String(value).replaceAll('"','""')+'"'
writeFileSync('test-cases.csv','\uFEFF'+rows.map(r=>r.map(escape).join(',')).join('\r\n')+'\r\n')
console.log(rows.length-1,'cases;',rows.filter(r=>r[6]==='FAIL').length,'failures')
