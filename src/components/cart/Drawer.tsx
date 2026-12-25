import React,{useContext,useState,useRef,useEffect} from "react"
import {X,Minus,Plus,Trash2} from "lucide-react"
import {Cart} from "../../store/cart"
import {productFor,option} from "../../data/product"
import {sku} from "../../lib/sku"
import {total} from "../../lib/pricing"
import Preview from "../configurator/Preview"
export function Drawer({close,clear}:{close:()=>void,clear:()=>void}){
 const {lines,update}=useContext(Cart)
 const [step,setStep]=useState<"cart"|"checkout"|"done">("cart")
 const heading=useRef<HTMLHeadingElement>(null)
 useEffect(()=>{heading.current?.focus()},[step])
 const reviewing=step==="checkout"
 const subtotal=lines.reduce((sum,line)=>sum+total(line.c)*line.qty,0)
 return <aside><div className="row"><h2 ref={heading} tabIndex={-1}>{reviewing?"Checkout":step==="done"?"Demo order complete":"Your cart"}</h2><button aria-label="Close cart" onClick={close}><X/></button></div>
 {step==="done"?<p>Your demo order is complete. No payment was taken and nothing will be shipped.</p>:!lines.length?<p>Your cart is empty.</p>:reviewing?<p>Review your items before placing a demo order. No payment or shipping is involved.</p>:null}
 {lines.map(({c,qty})=><article key={sku(c)}>
 <div className="mini"><Preview c={c}/></div>
 <div><div className="row"><strong>{productFor(c.product).name}</strong><span>${total(c)} each</span></div>
 <small>{sku(c)}</small><ul>{Object.keys(productFor(c.product).options).map(f=><li key={f}>{productFor(c.product).labels[f]} · {option(c,f)[0]}</li>)}</ul>
 {reviewing?<strong>{qty} × ${total(c)} = ${qty*total(c)}</strong>:<div className="row"><div className="actions"><button aria-label="Decrease" onClick={()=>update(c,-1)}><Minus/></button>{qty}<button aria-label="Increase" onClick={()=>update(c,1)}><Plus/></button></div>
 <button aria-label="Remove build" onClick={()=>update(c,-qty)}><Trash2/></button></div>}</div>
 </article>)}
 <div className="cart-actions">
 {lines.length>0&&<>
 <h3 className="row">{reviewing?"Demo total":"Subtotal"} <span>${subtotal}</span></h3>
 {reviewing?<button className="primary" onClick={()=>{clear();setStep("done")}}>Place demo order</button>
 :<button className="primary" onClick={()=>setStep("checkout")}>Checkout</button>}
 </>}
 {reviewing?<button className="secondary" onClick={()=>setStep("cart")}>Back to cart</button>
 :<button className="secondary" onClick={close}>Continue shopping</button>}
 </div></aside>
}
