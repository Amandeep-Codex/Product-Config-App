import React from "react"
import {groups,type Values} from "../../data/product"
type Key=[string,number,number,number,boolean]
function keys(layout:number,dial:number){
 const full=layout===2, compact=!layout
 const result:Key[]=[]
 function row(y:number,letters:string,start=0){
   let x=start
   for(const token of letters.split(" ")){
     const [label,width]=token.split(":")
     const w=Number(width)||1
     result.push([label,x,y,w,label.length>1&&!label.startsWith("F")||"↑←↓→".includes(label)])
     x+=w
   }
 }
 if(!compact)row(-1.18,"Esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 Del End "+(dial?"Dial":"Home"))
 row(0,(compact?"Esc":"~")+" 1 2 3 4 5 6 7 8 9 0 - = Backspace:2 Ins")
 row(1,"Tab:1.5 Q W E R T Y U I O P [ ] |:1.5 PgUp")
 row(2,"Caps:1.75 A S D F G H J K L ; ' Enter:2.25 PgDn")
 row(3,"Shift:2.25 Z X C V B N M , . / Shift:1.75 ↑ End")
 row(4,"Ctrl:1.25 Win:1.25 Alt:1.25 _:6.25 Alt Fn Ctrl ← ↓ →")
 if(full)["Num ÷ × −","7 8 9 +","4 5 6 =","1 2 3 Ent","0:2 . Del"].forEach((s,i)=>row(i,s,16.25))
 return result
}
export default function Keyboard({c,view=0}:{c:Values,view?:number}){
 const color=groups.finish[c.finish][3], dark=c.finish<2
 const w=(c.layout===2?20.25:16)*48+36, offset=c.layout?57:0,h=276+offset
 const face=[groups.caps[0][3],groups.caps[1][3],color][c.caps]
 return <div className={'board view'+view}>
 <svg viewBox={[-12,-12,w+24,h+58+(c.rest?100:0)].join(" ")} xmlns="http://www.w3.org/2000/svg">
 {c.rest===1&&<g><rect y={h+46} width={w} height="90" rx="10" fill="#63371e"/><rect y={h+38} width={w} height="90" rx="10" fill="#a46c46"/>
 {Array.from({length:35},(_,i)=><path key={i} d={`M4 ${h+42+i*2.35} q200 ${Math.sin(i)*10} ${w/2} 0 t${w/2-8} 0`} fill="none" stroke="#58250d" opacity=".25"/> )}</g>}
 <rect width={w} height={h+23} rx="19" fill={color}/>
 <rect width={w} height={h+23} rx="19" fill="black" opacity=".48"/>
 <rect width={w} height={h} rx="18" fill={color} stroke="#ffffff55" strokeWidth="3"/>
 <rect x="13" y="13" width={w-26} height={h-26} fill="#151915" rx="9"/>
 {c.layout===2&&<rect x="790" y="14" width="202" height="56" fill={color}/>}
 {keys(c.layout,c.dial).map(([label,x,y,size,mod],i)=>{
 const width=size*48-2,accent=label==="Esc",fill=accent?"#ff743b":mod?color:face
 const light=accent||(mod?dark:c.caps===1||c.caps===2&&dark)
 return <g key={i} transform={`translate(${19+x*48} ${18+y*48+offset})`}>
 {label==="Dial"?<g fill="#c3bca9"><circle cx="23" cy="23" r="22"/><circle cx="23" cy="16" r="21" fill="#ebe6da" stroke="white"/><path d="M23 -3v9" stroke="#444" strokeWidth="2"/></g>:<>
 <rect width={width} height="47" rx="6" fill={fill}/>
 <rect width={width} height="47" rx="6" fill="black" opacity=".31"/>
 <rect y="-6" width={width} height="46" rx="6" fill={fill}/>
 <rect y="-6" width={width} height="46" rx="6" fill="black" opacity=".14"/>
 <rect x="3" y="-7" width={width-6} height="39" rx="6" stroke="#ffffff60" strokeWidth="1.4" fill={fill}/>
 <text x={width/2} y="17" fontSize={label.length>1?10:14} fontWeight="600" textAnchor="middle" fill={light?"#fffaf0":"#333731"}>{label==="_"?"":label}</text>
 </>}
 </g>
 })}
 <circle cx={w-26} cy={h+11} r="3" fill={["#fd8964","#90cdff","#b6faa6"][c.switches]}/>
 </svg></div>
}
