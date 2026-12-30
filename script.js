
const C={passive:"Passive",diode:"Diodes and protection",switch:"Switching and isolation",power:"Power and signal",display:"Displays and indicators",sensor:"Sensors",radio:"Antennas",output:"Outputs and movement",input:"Inputs",supply:"Power supply",timing:"Timing and storage",long:"Long-range radio and GPS"};
// number, name, category, job, what to check, ESP32 use, video time
// Component pictures and schematic drawings share an 80x56 canvas, indexed by component number
const L=(d,c="#9aa3a8",w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const R=(x,y,w,h,f,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const O=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const T=(x,y,t,c="#fff",s=8)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-family="system-ui,sans-serif">${t}</text>`;
const to92=m=>L("M30 34V54M40 34V54M50 34V54")+`<path d="M24 36V20a16 14 0 0 1 32 0V36z" fill="#222"/>`+T(40,28,m);
const to220=m=>L("M30 36V54M40 36V54M50 36V54")+R(24,3,32,16,"#aab2b7")+O(40,10,4,"#e9ecee")+R(24,17,32,22,"#222")+T(40,31,m);
const axial=(body,band,m="")=>L("M4 28H24M56 28H76")+R(24,19,32,18,body,4)+R(47,19,4,18,band,0)+(m?T(36,31,m):"");
const dip=(n,m)=>{let s="";for(let i=0;i<n;i++){const x=20+i*(40/(n-1));s+=L(`M${x} 10V46`,"#9aa3a8",3)}return s+R(14,17,52,22,"#222")+O(20,33,2,"#777")+T(42,31,m)};
const PIC={
1:L("M34 34V54M46 34V46")+`<path d="M28 32V18a12 12 0 0 1 24 0V32z" fill="#e23b3b"/>`+R(26,31,28,5,"#c22c2c",1),
2:L("M4 28H76")+R(20,19,40,18,"#d9bd8b",7)+R(27,19,4,18,"#7a4a21",0)+R(34,19,4,18,"#111",0)+R(41,19,4,18,"#d9342b",0)+R(51,19,4,18,"#c9a227",0),
3:L("M30 40V54M40 40V54M50 40V54")+R(22,20,36,24,"#2b62a8",4)+O(40,22,13,"#c9ced2")+L("M40 22L40 11","#333",3),
4:L("M17 32V54M27 32V54")+O(22,24,13,"#d98a2b")+T(22,27,"104")+L("M52 44V54M62 44V50")+R(46,6,22,40,"#1f2d5a",4)+R(61,6,5,40,"#cfd6df",0)+T(63.5,28,"−","#111",10),
5:L("M4 28H18M62 28H76")+R(18,17,44,22,"#4a5258",3)+[24,31,38,45,52].map(x=>L(`M${x} 14L${x+4} 42`,"#c46a2b",4)).join(""),
6:L("M4 28H76")+R(25,18,30,20,"#3b3f42",5),
7:axial("#222","#d5d9dc"),
8:axial("#222","#d5d9dc","SS34"),
9:axial("#d8632b","#111"),
10:L("M10 28H24M56 28H70")+R(24,17,32,22,"#222")+R(14,24,12,8,"#aab2b7",0)+R(54,24,12,8,"#aab2b7",0)+T(40,31,"TVS"),
11:to92("NPN"),12:to92("PNP"),13:to220("N-FET"),14:to220("P-FET"),
15:dip(3,"817"),16:to220("3V3"),
17:R(12,8,56,40,"#1f7a4d",3)+[18,28,38,48,58].map(x=>O(x+2,13,2.5,"#e3c15a")+O(x+2,43,2.5,"#e3c15a")).join("")+R(30,22,20,12,"#222")+T(16,30,"LV")+T(64,30,"HV"),
18:dip(4,"LM358"),
19:R(22,3,36,50,"#222",3)+L("M33 11H47M49 13V26M49 30V43M33 45H47M31 30V43M31 13V26M33 28H47","#ff4b3e",4),
20:R(5,8,70,40,"#1f7a4d",3)+R(11,15,58,26,"#2b4fd8")+T(40,26,"Temp: 28 C","#fff",8)+T(40,37,"Wi-Fi: OK","#fff",8)
};
const S=d=>L(d,"currentColor",1.8);
const F=d=>`<path d="${d}" fill="currentColor"/>`;
const t=(x,y,s,z=9)=>T(x,y,s,"currentColor",z);
const box=(a,b,m,g)=>S("M18 12H62V44H18zM4 28H18M62 28H76"+(g?"M40 44V54":""))+t(40,31,m)+t(10,24,a,7)+t(70,24,b,7)+(g?t(50,54,"GND",7):"");
const diode=bar=>S("M4 28H30M50 28H76M30 17V39L50 28z")+S(bar);
const bjt=out=>`<circle cx="42" cy="28" r="20" fill="none" stroke="currentColor" stroke-width="1.5"/>`+S("M6 28H34M34 16V40M34 22L50 12V3M34 34L50 44V53")+F(out?"M49 43.4L40.2 42L44.1 35.8z":"M36 35.3L44.8 36.7L40.9 42.9z")+t(12,24,"B")+t(58,9,"C")+t(58,53,"E");
const fet=n=>S("M6 40H28V14M34 10V20M34 23V33M34 36V46M34 15H52V3M34 41H52V53M34 28H52V41")+F(n?"M35 28L43 24V32z":"M47 28L39 24V32z")+t(10,36,"G")+t(60,9,"D")+t(60,53,"S");
const SYM={
1:diode("M50 17V39")+S("M42 15L50 5M52 19L60 9")+F("M52 2.5L50.8 8.5L46.8 5.3zM62 6.5L60.8 12.5L56.8 9.3z"),
2:S("M4 28H18L22 18L30 38L38 18L46 38L54 18L58 28H76"),
3:S("M4 36H18L22 26L30 46L38 26L46 46L54 26L58 36H76M40 4V20")+F("M40 27L35.5 17H44.5z"),
4:S("M2 28H14M14 14V42M22 14V42M22 28H34")+S("M46 28H56M56 14V42M70 14Q60 28 70 42M65 28H78")+t(50,19,"+",11)+t(18,54,"ceramic",7)+t(63,54,"electrolytic",7),
5:S("M4 30H16a6 6 0 0 1 12 0a6 6 0 0 1 12 0a6 6 0 0 1 12 0a6 6 0 0 1 12 0H76"),
6:S("M4 28H22M58 28H76M22 20H58V36H22z")+t(40,31,"FB"),
7:diode("M50 17V39"),
8:diode("M50 17V39M50 17H56V22M50 39H44V34"),
9:diode("M56 14L50 17V39L44 42"),
10:S("M4 28H20M60 28H76M20 18V38L40 28zM60 18V38L40 28zM45 15L40 18V38L35 41"),
11:bjt(true),12:bjt(false),13:fet(true),14:fet(false),
15:S("M12 4H68V52H12zM2 14H24V22M2 42H24V34M18 22H30L24 34zM18 34H30M50 18V38M50 24L62 14H78M50 32L62 42H78M32 25H42M32 33H42")+F("M45 25L40 22.5V27.5zM45 33L40 30.5V35.5zM61 41L53.5 39L57.5 34.5z"),
16:box("IN","OUT","LDO",true),
17:box("3V3","5V","⇄"),
18:S("M22 6V50L60 28zM4 16H22M4 40H22M60 28H76")+t(29,19,"+",11)+t(29,43,"−",11),
19:S("M20 4H60V52H20zM33 12H47V28H33zM33 28V44H47V28M8 14H20M8 28H20M8 42H20M60 28H72"),
20:S("M14 8H66V48H14zM4 16H14M4 24H14M4 32H14M4 40H14")+t(40,31,"LCD",11)
};

const mod=(w,inner,pins)=>Array.from({length:pins},(_,i)=>L(`M${40-(pins-1)*6+i*12} 40V54`)).join("")+R(40-w/2,6,w,36,"#1f5f8a",3)+inner;
Object.assign(PIC,{
21:mod(34,R(29,11,22,26,"#f4f4f4")+[16,21,26,31].map(y=>L(`M32 ${y}H48`,"#888")).join(""),3),
22:L("M4 28H46","#222",5)+R(44,21,32,14,"#c9ced2",7),
23:mod(36,R(33,15,14,14,"#c9ced2")+O(37,19,1.5,"#333")+T(40,38,"BME280","#fff",6),4),
24:L("M32 36V54M48 36V54")+O(40,24,17,"#e8d9b0")+L("M31 16H49V21H31V27H49V32H31","#b8402f"),
25:mod(56,O(40,24,15,"#eef0ee")+L("M26 24H54M40 10V38M30 14Q40 24 30 34M50 14Q40 24 50 34","#b9c0bc",1),3),
26:mod(68,[22,58].map(x=>O(x,23,13,"#c9ced2")+O(x,23,8,"#333")).join(""),4),
27:mod(40,R(32,14,16,16,"#222")+T(40,39,"MPU6050","#fff",6),5),
28:L("M34 4V14M40 4V14M46 4V14")+`<path d="M30 12H50V46L40 54L30 46z" fill="#222"/>`+T(40,30,"SOIL","#fff",7),
29:mod(44,O(40,23,16,"#c9ced2")+O(40,23,11,"#8a9096")+L("M32 19H48M31 23H49M32 27H48","#c9ced2",1),4),
30:R(14,4,52,48,"#1d2a24",3)+L("M22 26V10H30V20H38V10H46V20H54V10H60","#e3c15a",2.5)+R(22,28,38,20,"#9aa3a8"),
31:R(12,8,56,40,"#1f7a4d",3)+R(24,16,32,12,"#e9e4d4")+R(24,16,6,12,"#c9a227",0)+L("M27 28V44","#e3c15a",3),
32:R(30,3,9,36,"#222",4)+L("M34 38Q34 52 50 46T68 38","#555",3)+O(68,38,5,"#c9a227")});
const ant=S("M40 52V8M26 8L40 26L54 8");
Object.assign(SYM,{
21:box("3V3","DATA","DHT22",true),22:box("3V3","DQ","DS18B20",true),23:box("SDA","SCL","BME280",true),
24:S("M4 36H22M58 36H76M22 29H58V43H22zM20 6L32 22M34 4L46 20")+F("M34 25L27.5 20.5L31.5 17.5zM48 23L41.5 18.5L45.5 15.5z"),
25:box("5V","OUT","PIR",true),26:box("TRIG","ECHO","SR04",true),27:box("SDA","SCL","IMU",true),
28:box("3V3","AOUT","SOIL",true),29:box("5V","AOUT","MQ-2",true),30:ant,31:ant,32:ant});

const motor=m=>S("M4 28H24M56 28H76")+`<circle cx="40" cy="28" r="16" fill="none" stroke="currentColor" stroke-width="1.8"/>`+t(40,32,m,12);
Object.assign(PIC,{
33:mod(56,R(19,11,28,26,"#2b62a8")+T(33,27,"RELAY","#fff",7)+O(60,16,3,"#e3c15a")+O(60,30,3,"#e3c15a"),3),
34:L("M34 38V54M46 38V54")+O(40,24,19,"#222")+O(40,24,4,"#666"),
35:R(16,14,44,28,"#aab2b7",6)+R(60,25,14,6,"#777",1)+L("M16 21H6","#d9342b")+L("M16 35H6","#222"),
36:mod(52,R(28,12,24,24,"#222")+T(40,27,"DRV","#fff",7),6),
37:R(18,18,40,30,"#2b62a8",3)+R(12,22,52,5,"#2b62a8",1)+O(46,16,7,"#eee")+L("M46 16L66 6","#eee",5),
38:O(40,28,23,"#aab2b7")+O(40,19,7,"#777")+O(40,19,3,"#c9a227")+R(30,45,20,10,"#2b62a8"),
39:R(4,18,72,20,"#222")+[["#ff4b3e",14],["#46d36b",31],["#4b8bff",48],["#ffd23f",65]].map(([c,x])=>R(x-6,22,12,12,"#eee")+O(x,28,4,c)).join(""),
40:mod(60,R(15,10,50,28,"#0b0d10")+T(40,23,"28.0 C","#7fd8ff")+T(40,33,"ESP32","#7fd8ff"),4)});
Object.assign(SYM,{
33:S("M4 18H18V22M4 40H18V36M10 22H26V36H10zM44 28H52M68 28H76M52 28L67 17")+O(52,28,2,"currentColor")+O(68,28,2,"currentColor")+L("M26 29H56","currentColor",.8),
34:S("M20 32H60M22 32a18 18 0 0 1 36 0M32 32V52M48 32V52"),
35:motor("M"),36:box("IN","OUT","DRIVER",true),37:box("5V","PWM","SERVO",true),38:motor("M")+t(40,52,"stepper",8),
39:box("DIN","DOUT","WS2812",true),40:box("SDA","SCL","OLED",true)});

const board=(n,w=52,pins=4)=>mod(w,R(29,13,22,18,"#222")+T(40,25,n,"#fff",6),pins);
Object.assign(PIC,{
41:L("M28 36V54M52 36V54")+R(22,18,36,22,"#333",3)+O(40,26,10,"#d9342b"),
42:mod(36,R(28,12,24,24,"#aab2b7")+O(40,24,8,"#333"),5),
43:R(18,2,44,52,"#222",3)+[10,22,34,46].map(y=>[28,40,52].map(x=>O(x,y,4,"#eee")).join("")).join(""),
44:mod(46,O(40,24,15,"#222")+O(40,22,8,"#555"),5),
45:R(14,12,34,32,"#3b3f42",5)+T(31,31,"USB")+R(48,22,8,12,"#aab2b7",0)+L("M56 28Q68 28 72 48","#333",3),
46:R(10,12,50,32,"#c9ced2",5)+T(35,31,"LiPo 3.7V","#222",8)+L("M60 22H74","#d9342b")+L("M60 34H74","#222"),
47:board("BUCK",60),
48:O(40,24,15,"#e8b417")+L("M32 36V54M48 36V54")+T(40,27,"PTC","#222",8),
49:L("M28 40V54M40 40V54M52 40V54")+R(20,26,40,16,"#222")+R(28,12,12,16,"#aab2b7"),
50:L("M32 38V54M48 38V54")+R(22,14,36,26,"#c9ced2",12)+T(40,30,"40 MHz","#222",8),
51:board("DS3231",60),
52:R(14,8,52,40,"#1f5f8a",3)+R(26,14,30,26,"#aab2b7")+T(41,30,"microSD","#222",7),
53:board("LoRa",48,6)+L("M62 30V4","#222",3),
54:R(8,14,36,30,"#1f5f8a",3)+T(26,32,"GPS","#fff")+R(52,16,22,22,"#e9e4d4")+O(63,27,4,"#c9ced2")+L("M44 40Q58 50 62 38","#555")});
const blk=(a,b,m)=>box(a,b,m,true);
Object.assign(SYM,{
41:S("M6 36H28M52 36H74M26 26H54M40 26V12")+O(30,36,2.5,"currentColor")+O(50,36,2.5,"currentColor"),
42:blk("A","B","ENC"),43:blk("ROW","COL","KEYS"),44:blk("X","Y","STICK"),45:blk("IN","5V","USB"),
46:S("M8 28H28M28 14V42M36 21V35M44 14V42M52 21V35M52 28H72")+t(18,20,"+",11),
47:blk("IN","OUT","BUCK"),
48:S("M4 28H76M22 20H58V36H22z"),
49:S("M6 34H26M54 34H74M28 34L52 18")+O(28,34,2.5,"currentColor")+O(52,34,2.5,"currentColor"),
50:S("M8 28H28M28 16V40M34 18H46V38H34zM52 16V40M52 28H72"),
51:blk("SDA","SCL","RTC"),52:blk("MOSI","MISO","SD"),53:blk("SPI","ANT","LoRa"),54:blk("TX","RX","GPS")});
// The label can come from the database, so escape it before it goes into HTML.
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
const svg=(body="",label,cls)=>`<svg class="${cls}" viewBox="0 0 80 56" role="img" aria-label="${esc(label)}">${body}</svg>`;
let cat="all",key=0,dir=1;const open=new Set;
const $=i=>document.getElementById(i);
const cols=[["#",0],["Picture"],["Symbol"],["Component",1],["Category",2],["What it does",3]];
function el(t,text,cls){const e=document.createElement(t);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e}
function chips(){$("chips").replaceChildren(...["all",...Object.keys(C)].map(k=>{
 const n=k=="all"?COMPONENTS.length:COMPONENTS.filter(d=>d.category==k).length;
 const b=el("button",(k=="all"?"All":C[k])+" ("+n+")","chip");b.type="button";b.setAttribute("aria-pressed",cat==k);
 b.onclick=()=>{cat=k;chips();render()};return b}))}
function head(){$("head").replaceChildren(...cols.map(([label,i])=>{
 if(i===undefined)return el("th",label);
 const th=el("th",null,i==3?"job":i==2?"cat":""),b=el("button",label+(key==i?(dir>0?" ↑":" ↓"):""));
 th.setAttribute("aria-sort",key==i?(dir>0?"ascending":"descending"):"none");
 b.onclick=()=>{dir=key==i?-dir:1;key=i;head();render()};th.append(b);return th}))}
function render(){
 const q=$("q").value.trim().toLowerCase();
 const list=COMPONENTS.filter(d=>(cat=="all"||d.category==cat)&&[d.name,C[d.category],d.job,d.check,d.esp32Use].join(" ").toLowerCase().includes(q))
 .sort((a,b)=>{
  const v=d=>key==2?C[d.category]:key==1?d.name:key==3?d.job:d.id;
  const comparison=key==0?a.id-b.id:v(a).localeCompare(v(b));
  return dir*comparison||a.id-b.id;
 });
 $("count").textContent=list.length?"Showing "+list.length+" of "+COMPONENTS.length:"No match. Try another word or choose All.";
 $("rows").replaceChildren(...list.flatMap(d=>{
  const tr=el("tr"),b=el("button",d.name,"name"),td=el("td");b.setAttribute("aria-expanded",open.has(d.id));
  b.onclick=()=>{open.has(d.id)?open.delete(d.id):open.add(d.id);render();document.querySelector('[data-n="'+d.id+'"]').focus()};
  b.dataset.n=d.id;td.append(b);if(d.id>20)td.append(el("div","added","count"));
  const tag=el("span",C[d.category],"tag");tag.style.color="var(--"+d.category+")";const tc=el("td",null,"cat");tc.append(tag);
  const pc=el("td"),sc=el("td");pc.innerHTML=svg(PIC[d.id],"Drawing of "+d.name,"pic");sc.innerHTML=svg(SYM[d.id],"Schematic symbol of "+d.name,"sym");
  tr.append(el("td",d.id,"n"),pc,sc,td,tc,el("td",d.job,"job"));
  if(!open.has(d.id))return[tr];
  const x=el("tr",null,"detail"),c=el("td"),dl=el("dl");c.colSpan=6;
  const big=el("div",null,"big");big.innerHTML=svg(PIC[d.id],"Drawing of "+d.name,"pic")+svg(SYM[d.id],"Schematic symbol of "+d.name,"sym");c.append(big);
  [["What it does",d.job],["What to check",d.check],["ESP32 / IoT use",d.esp32Use]].forEach(([k,v])=>dl.append(el("dt",k),el("dd",v)));
  c.append(dl);x.append(c);return[tr,x]}))}
$("q").oninput=render;chips();head();render();
