import {productFor,option,type Config} from "../data/product.ts"
export function total(c:Config){
 const p=productFor(c.product)
 return Object.keys(p.options).reduce((sum,key)=>sum+option(c,key)[1],p.base)
}
