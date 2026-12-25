import {build,ids,productFor,type Config,type Values,type Id} from "../data/product.ts"
export function normalize(input:Partial<Config>):Config{
 const id=ids.includes(input.product as Id)?input.product!:"keyboard"
 const c=build(id)
 // Old cart entries stored keyboard selections directly.
 const values=input.values??(input as Values)
 for(const [key,choices] of Object.entries(productFor(id).options)){
  const index=values[key]
  if(Number.isInteger(index)&&choices[index]) c.values[key]=index
 }
 if(id==="keyboard"&&!c.values.layout)c.values.dial=0
 return c
}
export const custom=(c:Config)=>c.values.finish>=3||c.values.caps===2
export const delivery=(c:Config)=>custom(c)?"Made to order · Ships in 2–3 weeks":"In stock · Ships in 1–2 days"
