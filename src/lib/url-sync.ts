import {productFor,ids,option,type Config} from "../data/product.ts"
import {normalize} from "./rules.ts"
export function read(query:string){
 const params=new URLSearchParams(query)
 const product=ids.find(id=>id===params.get("product"))??"keyboard"
 const values=Object.fromEntries(Object.entries(productFor(product).options).map(([k,choices])=>[k,choices.findIndex(o=>o[2]===params.get(k))]))
 return normalize({product,values})
}
export function serialize(c:Config){
 const params=new URLSearchParams({product:c.product})
 for(const k of Object.keys(productFor(c.product).options))params.set(k,option(c,k)[2])
 return params.toString()
}
