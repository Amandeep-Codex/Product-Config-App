export const groups = {
  layout: [["65%",0,"65"],["75%",20,"75"],["Full size",50,"100"]],
  finish: [["Forest",0,"FR","#294e44"],["Graphite",0,"GR","#343638"],["Cloud",10,"CL","#eeeae0"],["Lavender",15,"LV","#aaa0c4"],["Clay",15,"CY","#b7654d"]],
  caps: [["Ivory",0,"IV","#ede9dd"],["Charcoal",15,"CH","#45474a"],["Match case",25,"MC"]],
  switches: [["Linear",0,"LN"],["Tactile",10,"TC"],["Silent",25,"SL"]],
  rest: [["None",0,"N"],["Walnut wrist rest",39,"W"]],
  dial: [["None",0,"N"],["Aluminum dial",19,"D"]]
} as const
type Choice=readonly [label:string,price:number,code:string,color?:string]
type Options=Readonly<Record<string,readonly Choice[]>>
interface Product{
 name:string
 category:string
 description:string
 base:number
 prefix:string
 options:Options
 labels:Record<string,string>
 builds:Record<string,number[]>
 tint:string
}
const extra=(name:string,price:number,code:string):Choice[]=>[["None",0,"N"],[name,price,code]]
const {finish}=groups
export const catalog={
 keyboard:{name:"Arc Keyboard",category:"Keyboards",description:"Custom mechanical keyboard",base:129,prefix:"ARC",tint:"#649cff",
 options:groups,labels:{layout:"Layout",finish:"Case color",caps:"Keycaps",switches:"Switch type",rest:"Wrist rest",dial:"Dial"},
 builds:{Studio:[1,0,0,0,0,1],Stealth:[0,1,1,2,0,0],Workday:[2,2,0,1,1,1]}},
 mouse:{name:"Glide Mouse",category:"Mice",description:"Wireless precision mouse",base:59,prefix:"GLD",tint:"#879cff",
 options:{size:[["Small",0,"S"],["Medium",0,"M"],["Large",5,"L"]],finish,
 sensor:[["12K DPI",0,"12"],["24K DPI",15,"24"],["32K DPI",25,"32"]],buttons:extra("Side buttons",10,"B")},
 labels:{size:"Grip size",finish:"Shell color",sensor:"Optical sensor",buttons:"Side buttons"},
 builds:{Everyday:[1,3,0,1],Gaming:[2,1,2,1],Travel:[0,2,0,0]}},
 monitor:{name:"Vista Monitor",category:"Monitors",description:"IPS desktop display",base:199,prefix:"VST",tint:"#42baff",
 options:{screen:[["24″",0,"24"],["27″",70,"27"],["32″",160,"32"]],finish,
 resolution:[["1080p",0,"FHD"],["1440p",80,"QHD"],["4K",180,"UHD"]],stand:extra("Adjustable stand",45,"A")},
 labels:{screen:"Screen size",finish:"Frame color",resolution:"Resolution",stand:"Stand upgrade"},
 builds:{Studio:[1,1,1,1],Compact:[0,2,0,0],Cinema:[2,0,2,1]}},
 charger:{name:"Volt Charger",category:"Chargers",description:"USB-C GaN charging adapter",base:29,prefix:"VLT",tint:"#56c9ef",
 options:{power:[["35 W",0,"35"],["65 W",20,"65"],["100 W",45,"100"]],finish,
 ports:[["1 USB-C",0,"1"],["2 USB-C",10,"2"],["3 USB-C",15,"3"]],cable:extra("2 m braided cable",14,"C")},
 labels:{power:"Total output",finish:"Body color",ports:"Ports",cable:"Cable"},
 builds:{Daily:[1,2,1,0],Travel:[0,4,0,1],Desk:[2,1,2,1]}},
 drive:{name:"Vault Drive",category:"Storage",description:"Portable external drive",base:69,prefix:"VLTDR",tint:"#6082ef",
 options:{capacity:[["1 TB",0,"1"],["2 TB",50,"2"],["4 TB",150,"4"]],finish,
 type:[["HDD",0,"HD"],["SATA SSD",60,"SA"],["NVMe SSD",120,"NV"]],bumper:extra("Protective bumper",19,"B")},
 labels:{capacity:"Capacity",finish:"Enclosure color",type:"Drive technology",bumper:"Protection"},
 builds:{Backup:[1,4,0,0],Creator:[2,1,2,1],Travel:[0,0,1,1]}}
} satisfies Record<string,Product>
export type Id=keyof typeof catalog
export const ids=Object.keys(catalog) as Id[]
export type Values=Record<string,number>
export type Config={product:Id,values:Values}
export const productFor=(id:Id):Product=>catalog[id]
export function build(product:Id,indices=Object.values(productFor(product).builds)[0]):Config{
 const values=Object.fromEntries(Object.keys(catalog[product].options).map((key,i)=>[key,indices[i]]))
 return {product,values}
}
export const option=(c:Config,key:string)=>productFor(c.product).options[key][c.values[key]]
