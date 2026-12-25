import assert from 'node:assert/strict'
import test from 'node:test'
import {ids,catalog,build} from '../src/data/product.ts'
import {read,serialize} from '../src/lib/url-sync.ts'
import {normalize,delivery} from '../src/lib/rules.ts'
import {total} from '../src/lib/pricing.ts'
import {sku} from '../src/lib/sku.ts'
import {change} from '../src/store/cart.ts'
test('810 builds round trip with unique identifiers and correct prices',()=>{
 const skus=new Set()
 for(const product of ids){
  const p=catalog[product],fields=Object.keys(p.options)
  function visit(i,values,cost){
   if(i===fields.length){
    if(product==="keyboard"&&!values.layout&&values.dial)return
    const c={product,values}
    assert.deepEqual(read(serialize(c)),c)
    assert.equal(total(c),cost)
    skus.add(sku(c))
    return
   }
   const f=fields[i]
   p.options[f].forEach((o,n)=>visit(i+1,{...values,[f]:n},cost+o[1]))
  }
  visit(0,{},p.base)
  for(const indices of Object.values(p.builds)){
   const preset=build(product,indices)
   assert.deepEqual(normalize(preset),preset)
   assert.ok(skus.has(sku(preset)))
  }
 }
 assert.equal(skus.size,810)
})
test('old keyboard carts, invalid inputs, dependencies and shipping',()=>{
 const keyboard=build('keyboard')
 assert.deepEqual(normalize(keyboard.values),keyboard)
 assert.deepEqual(read('?product=invalid&layout=bad&caps=oops'),keyboard)
 assert.equal(read('?layout=65&dial=D').values.dial,0)
 assert.equal(total(read('?layout=65&dial=D')),129)
 assert.match(delivery(read('?product=drive&finish=CY')),/weeks/)
})
test('mixed cart preserves builds and changes only the selected quantity',()=>{
 const cart=ids.reduce((lines,id)=>change(lines,build(id),1),[])
 assert.equal(cart.length,5)
 const doubled=change(cart,build('monitor'),1)
 assert.deepEqual(doubled.map(l=>l.qty),[1,1,2,1,1])
 assert.deepEqual(change(doubled,build('monitor'),-2).map(l=>l.c.product),ids.filter(id=>id!=='monitor'))
})
