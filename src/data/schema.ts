import {z} from "zod"
import {catalog} from "./product"
import {read} from "../lib/url-sync"
const choices=z.array(z.tuple([z.string(),z.number().int(),z.string()]).rest(z.string())).nonempty()
z.record(z.object({name:z.string(),base:z.number().positive(),options:z.record(choices)})).parse(catalog)
export function initial(){
 const params=new URLSearchParams(location.protocol==="file:"?location.hash.slice(1):location.search)
 for(const key of Array.from(params.keys())){
   if(!z.string().max(16).safeParse(params.get(key)).success)params.delete(key)
 }
 return read(params.toString())
}
