import React from "react"
import type {Config} from "../data/product"
import {normalize} from "../lib/rules.ts"
import {sku} from "../lib/sku.ts"
export type Line={c:Config,qty:number}
export function load():Line[]{
 try{
 const rows:Line[]=JSON.parse(localStorage.getItem("arc-cart")||"[]")
 return rows.filter(r=>Number.isSafeInteger(r.qty)&&r.qty>0).map(r=>({...r,c:normalize(r.c)}))
 }catch{return []}
}
export function change(lines:Line[],c:Config,delta:number){
 const found=lines.find(l=>sku(l.c)===sku(c))
 if(!found)return delta>0?[...lines,{c,qty:delta}]:lines
 return lines.map(l=>l===found?{c,qty:l.qty+delta}:l).filter(l=>l.qty>0)
}
export const Cart=React.createContext<{lines:Line[],update:(c:Config,d:number)=>void}>({lines:[],update:()=>{}})
