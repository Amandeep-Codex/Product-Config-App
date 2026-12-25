import {productFor,option,type Config} from "../data/product.ts"
export function sku(c:Config){
 const p=productFor(c.product)
 return [p.prefix,...Object.keys(p.options).map(k=>option(c,k)[2])].join("-")
}
