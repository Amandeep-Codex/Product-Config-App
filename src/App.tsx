import React,{useEffect,useState,useRef} from "react"
import {ShoppingBag,Share2,Maximize2,Check,X,ChevronDown,SlidersHorizontal,Moon,Briefcase,Headphones,Palette,Mouse,Monitor,PlugZap,HardDrive,Keyboard} from "lucide-react"
import {groups,option,ids,productFor,build,type Config,type Id} from "./data/product"
import {initial} from "./data/schema"
import {normalize,delivery,custom} from "./lib/rules"
import {serialize} from "./lib/url-sync"
import {total} from "./lib/pricing"
import {sku} from "./lib/sku"
import {Cart,load,change} from "./store/cart"
import {Drawer} from "./components/cart/Drawer"
import Preview from "./components/configurator/Preview"
const categories={keyboard:Keyboard,mouse:Mouse,monitor:Monitor,charger:PlugZap,drive:HardDrive}
const icons=[Headphones,Moon,Briefcase]
export default function App(){
 const [c,set]=useState(initial),[lines,save]=useState(load),[view,show]=useState(0)
 const [modal,open]=useState(""),[copied,copy]=useState(false)
 const [mode,setMode]=useState(()=>{
   try{return localStorage.getItem("keystack-theme")==="black"?"black":"white"}catch{return "white"}
 })
 useEffect(()=>{try{localStorage.setItem("keystack-theme",mode)}catch{}},[mode])
 const dialog=useRef<HTMLDialogElement>(null)
 const update=(config:Config,d:number)=>save(old=>change(old,config,d))
 const pick=(f:string,i:number)=>set(normalize({...c,values:{...c.values,[f]:i}}))
 const saved=useRef<Partial<Record<Id,Config>>>({})
 function select(id:Id){
   if(id===c.product)return
   saved.current[c.product]=c
   set(saved.current[id]??build(id))
   show(0)
 }
 const p=productFor(c.product)
 const {labels,base,options}=p
 const fields=Object.keys(options)
 const toggles=fields.filter(f=>options[f][0][2]==="N")
 const views=["Perspective",["monitor","charger"].includes(c.product)?"Front view":"Top view","Detail"]
 const theme={"--tint":p.tint,"--finish":option(c,"finish")[3]} as React.CSSProperties
 useEffect(()=>{history.replaceState(null,"",location.protocol==="file:"?"#"+serialize(c):"?"+serialize(c)+location.hash);copy(false)},[c])
 useEffect(()=>{try{localStorage.setItem("arc-cart",JSON.stringify(lines))}catch{}},[lines])
 useEffect(()=>{if(modal)dialog.current?.showModal();else dialog.current?.close()},[modal])
 async function share(){
 try{await navigator.clipboard.writeText(location.href);copy(true);setTimeout(()=>copy(false),2200)}
 catch{window.prompt("Copy your build link",location.href)}
 }
 const price=total(c)
 return <Cart.Provider value={{lines,update}}>
 <div className="shop" data-theme={mode} style={theme}><header><nav className="row"><div className="logo"><i/>Keystack</div>
 <div className="actions">
 <label className="theme-picker" title="Choose theme"><Palette/>
 <select aria-label="Theme" value={mode} onChange={e=>setMode(e.target.value)}>
 <option value="black">Black</option><option value="white">White</option>
 </select><ChevronDown/></label>
 <button aria-label={copied?"Copied!":"Share build"} onClick={share}><Share2/><span>{copied?"Copied!":"Share build"}</span></button>
 <button className="bag" onClick={()=>open("cart")}><ShoppingBag/>Cart <b>{lines.reduce((n,l)=>n+l.qty,0)}</b></button></div></nav></header>
 <div className="categories" role="group" aria-label="Products">
 {ids.map(id=>{const Icon=categories[id];return <button key={id} aria-pressed={c.product===id} onClick={()=>select(id)}><Icon/>{productFor(id).category}</button>})}
 </div>
 <main>
 <section className="gallery">
 <div className="stage"><span className="stamp">{p.prefix} / {option(c,fields[0])[0]}</span>
 <button className="zoom" aria-label="Expand preview" onClick={()=>open("zoom")}><Maximize2/></button>
 <Preview c={c} view={view}/>
 <div className="caption">{views[view]}</div></div>
 <div className="thumbs">{views.map((s,i)=><button key={s} aria-label={s} aria-pressed={view===i} onClick={()=>show(i)}><Preview c={c} view={i}/></button>)}</div>
 </section>
 <section className="panel">
 <div className="eyebrow">{p.description}</div>
 <div className="row"><h1>{p.name}</h1><strong className="price" key={price}>${price}</strong></div>
 <p className="stock"><i style={{background:custom(c)?"#c58220":"#29945e"}}/>{delivery(c)}</p>
 <div className="popular"><h3>Popular builds</h3><div className="choices">
 {Object.entries(p.builds).map(([name,indices],i)=>{const preset=build(c.product,indices);const Icon=icons[i];return <button key={name} aria-pressed={sku(c)===sku(preset)} onClick={()=>set(preset)}><Icon/>{name}</button>})}</div></div>
 {fields.filter(f=>!toggles.includes(f)).map(f=><div className="group" key={f}>
 <h3>{labels[f]} <span>{option(c,f)[0]}</span></h3>
 <div className={f==="finish"?"swatches":"choices"}>{options[f].map(([name,extra],i)=>
 <button key={name} title={name+(extra?" +$"+extra:"")} aria-label={name+(extra?" +$"+extra:"")} aria-pressed={c.values[f]===i} onClick={()=>pick(f,i)}>
 {f==="finish"?<i style={{background:groups.finish[i][3]}}>{i===c.values.finish&&<Check style={{color:i===2?"black":"white"}}/>}</i>:<>{name}{extra>0&&<small>+${extra}</small>}</>}
 </button>)}</div>
 {f==="switches"&&<p>{["Smooth travel with no bump","A distinct bump on each press","Dampened for quiet typing"][c.values.switches]} · {["Coral","Blue","Green"][c.values.switches]} indicator</p>}
 </div>)}
 <div className="group"><h3>Accessories</h3>
 {toggles.map(f=>{
 const disabled=f==="dial"&&!c.values.layout
 return <button key={f} className="toggle" disabled={disabled} title={disabled?"Requires a 75% or full-size layout":""} aria-pressed={!!c.values[f]} onClick={()=>pick(f,1-c.values[f])}>
 <span>{options[f][1][0]}{disabled&&<small>No dial space on the 65% layout</small>}</span> +${options[f][1][1]}<i/></button>
 })}</div>
 <details><summary className="row"><SlidersHorizontal/>Price breakdown <ChevronDown/></summary>
 <div className="row">Base {p.name}<span>${base}</span></div>
 {fields.map(f=><div className="row" key={f}>{labels[f]} · {option(c,f)[0]}<span>+${option(c,f)[1]}</span></div>)}</details>
 <p className="sku">SKU {sku(c)}</p>
 <footer className="row"><div aria-live="polite">Total <strong key={price}>${price}</strong></div>
 <button className="primary" onClick={()=>{update(c,1);open("cart")}}><ShoppingBag/>Add to cart</button></footer>
 </section></main>
 <dialog ref={dialog} className={modal} aria-label={modal==="cart"?"Shopping cart":p.name+" preview"} onCancel={()=>open("")} onClick={e=>{if(e.target===dialog.current)open("")}}>
 {modal==="cart"?<Drawer close={()=>open("")} clear={()=>save([])}/>:modal==="zoom"?<div className="stage"><button className="zoom" onClick={()=>open("")} aria-label="Close preview"><X/></button><Preview c={c} view={view}/></div>:null}
 </dialog></div></Cart.Provider>
}
