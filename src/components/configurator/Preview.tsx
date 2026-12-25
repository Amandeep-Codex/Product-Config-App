import React,{useId} from "react"
import {option,type Config} from "../../data/product"
import Keyboard from "./Keyboard"

export default function Preview({c,view=0}:{c:Config,view?:number}){
 const uid=useId().replace(/:/g,"")
 if(c.product==="keyboard")return <Keyboard c={c.values} view={view}/>
 const v=c.values, color=option(c,"finish")[3],ink=v.finish===2||v.finish===3?"#313334":"#fff"
 const metal="url(#"+uid+"metal)",shell="url(#"+uid+"shell)",sky="url(#"+uid+"sky)"
 const width=300+v.screen*36
 return <div className={"device "+c.product+" view"+view}>
 <svg viewBox="0 0 420 340" aria-hidden="true" textAnchor="middle" fontFamily="Arial" fontWeight="600" fill={ink}>
 <defs>
 <linearGradient id={uid+"metal"} x2="1" y2=".15">
 {["#7c868d","#eceeee","#adb4b8","#f7f7f7","#777e87"].map((s,i)=><stop key={i} offset={i/4} stopColor={s}/>)}
 </linearGradient>
 <linearGradient id={uid+"shell"} x2=".85" y2="1">
 <stop stopColor="white" stopOpacity=".46"/><stop offset=".26" stopColor="white" stopOpacity=".08"/><stop offset=".62" stopOpacity=".03"/><stop offset="1" stopOpacity=".36"/>
 </linearGradient>
 <linearGradient id={uid+"sky"} x2=".85" y2="1">
 <stop stopColor="#152667"/><stop offset=".4" stopColor="#716ffc"/><stop offset=".78" stopColor="#faabaf"/><stop offset="1" stopColor="#ffdbad"/>
 </linearGradient>
 </defs>
 {c.product==="mouse"&&<g transform={`translate(210 170) scale(${.84+.075*v.size}) translate(-210 -170)`}>
 <rect x="118" y="22" width="184" height="304" rx="89" fill="#24252a"/>
 {[color,shell].map(fill=><rect key={fill} x="118" y="15" width="184" height="302" rx="89" fill={fill}/>)}
 <path d="M210 15v119M119 151Q210 115 301 151" stroke="#17171ba8" strokeWidth="3" fill="none"/>
 <rect x="194" y="47" width="32" height="83" rx="16" fill="#202126"/>
 <rect x="199" y="52" width="22" height="59" rx="11" fill={metal}/>
 {Array.from({length:12},(_,i)=><path key={i} d={`M200 ${58+i*4}h20`} stroke="#24262a" strokeOpacity=".62"/>)}
 {!!v.buttons&&[122,162].map(y=><rect key={y} x="114" y={y} width="9" height="33" rx="4" fill="#383940" stroke="#fff5"/>)}
 <rect x="195" y="162" width="30" height="5" rx="2.5" fill={["#86f4cd","#ffa161","#98adff"][v.sensor]}/>
 <text x="210" y="247" fontSize="15" letterSpacing="2">GLIDE</text>
 <text x="210" y="263" fontSize="9" opacity=".7">{option(c,"sensor")[0]}</text>
 </g>}
 {c.product==="monitor"&&<g>
 <rect x="137" y="291" width="146" height="13" rx="6" fill={color}/>
 <rect x="137" y="288" width="146" height="12" rx="6" fill={shell}/>
 <rect x="189" y="180" width="42" height="114" rx="4" fill={color}/>
 {v.stand===1&&<rect x="195" y="215" width="30" height="52" fill={metal}/>}
 <g transform={`translate(210 ${v.stand?135:166}) scale(${width/360}) translate(-180 -105)`}>
 <rect width="360" height="217" rx="10" fill={color}/>
 <rect width="360" height="217" rx="10" fill={shell}/>
 <rect x="4" y="4" width="352" height="201" rx="6" fill="#12141d"/>
 <rect x="8" y="8" width="344" height="193" fill={sky}/>
 <circle cx="249" cy="77" r="32" fill="#ffdbb5"/>
 <path d="M8 131L78 67 130 120 172 99 248 149 352 94V201H8Z" fill="#423c97"/>
 <path d="M8 150L86 113 210 161 287 119 352 145V201H8Z" fill="#302b76"/>
 <path d="M8 171Q87 140 177 178Q268 139 352 151V201H8Z" fill="#141b50"/>
 <text x="180" y="186" fontSize="11" fill="#fff" letterSpacing="3">{option(c,"resolution")[0]}</text>
 <circle cx="345" cy="211" r="2" fill="#81fac7"/>
 </g></g>}
 {c.product==="charger"&&<g transform={`translate(210 170) scale(${.82+.09*v.power}) translate(-210 -170)`}>
 {!!v.cable&&<g stroke="#303136" strokeWidth="10" fill="none">
 {[0,13,26].map(i=><ellipse key={i} cx="302" cy="220" rx={98-i} ry={90-i}/>)}
 <path d="M302 310H134"/><rect x="103" y="305" width="33" height="10" rx="3"/></g>}
 {[122,186].map(y=><rect key={y} x="34" y={y} width="99" height="20" rx="5" fill={metal}/>)}
 <rect x="103" y="68" width="216" height="195" rx="33" fill={color}/>
 <rect x="103" y="68" width="216" height="195" rx="33" fill={shell}/>
 <rect x="229" y="70" width="101" height="192" rx="30" fill={color} stroke="#ffffff66"/>
 <rect x="229" y="70" width="101" height="192" rx="30" fill={shell}/>
 <text x="166" y="166" fontSize="25">{option(c,"power")[0]}</text><text x="166" y="185" fontSize="11" letterSpacing="3">GaN</text>
 {Array.from({length:v.ports+1},(_,i)=><g key={i} transform={`translate(255 ${158+(i-v.ports/2)*44})`}><rect width="49" height="17" rx="8" stroke={metal} strokeWidth="3" fill="#12141e"/><rect x="8" y="7" width="33" height="4" rx="2" fill="#ff8050"/></g>)}
 </g>}
 {c.product==="drive"&&<g>
 {!!v.bumper&&<rect x="94" y="11" width="232" height="318" rx="38" fill="#232428"/>}
 <rect x="105" y="30" width="210" height="290" rx="27" fill="#36373a"/>
 {[color,shell].map(fill=><rect key={fill} x="105" y="20" width="210" height="290" rx="27" fill={fill}/>)}
 {Array.from({length:21},(_,i)=><rect key={i} x="106" y={122+i*7} width="208" height="4" rx="2" fill="#0003" stroke="#fff2"/>)}
 <text x="131" y="69" fontSize="23" textAnchor="start">Vault</text>
 <text x="131" y="92" fontSize="12" textAnchor="start">{option(c,"type")[0]} / {option(c,"capacity")[0]}</text>
 <circle cx="284" cy="62" r="4" fill="#72ffbe"/>
 <rect x="191" y="310" width="38" height="8" rx="4" fill="#111"/>
 </g>}
 </svg></div>
}
