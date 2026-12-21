/* Ideas, grouped by page. Each one is a 640x360 animated scene: draw(t) returns the HTML of the frame at t ms,
   cur lists cursor stops [arrive ms, selector, click?]. Uses the helpers in index.html (prog, ease, typeIn, mugSvg, feeShopify). */
const op=(t,a,d=300)=>`opacity:${prog(t,a,a+d).toFixed(2)};transform:translateY(${((1-prog(t,a,a+d))*8).toFixed(1)}px)`;
const at=(t,...a)=>a.filter(x=>t>=x).length;                       // how many marks have passed
const money=n=>"$"+Math.round(n).toLocaleString("en-US");
const caretAt=(t,a,b)=>t>=a&&t<b?'<span class="caret"></span>':"";
const hd=(h,s)=>`<div class="ihd"><b>${h}</b>${s?`<span>${s}</span>`:""}</div>`;
const mid=(x,g=26)=>`<div class="imid" style="gap:${g}px">${x}</div>`;
const chipRow=(a,on,k="c")=>`<div class="rw">${a.map((x,i)=>`<span class="c${i===on?" on":""}" data-t="${k}${i}">${x}</span>`).join("")}</div>`;
const mug=(n,f,c,z=190)=>`<div class="mg" style="width:${z}px;height:${z}px"><svg viewBox="0 0 900 900">${n?mugSvg(n,f,c):""}</svg></div>`;
const tote=(inner,z=200)=>`<svg viewBox="0 0 200 200" style="width:${z}px;height:${z}px"><path d="M66 62V34a34 26 0 0 1 68 0v28" fill="none" stroke="#c9b48f" stroke-width="9"/><path d="M34 58h132l10 134H24z" fill="#efe3cb" stroke="#d9c7a3" stroke-width="2"/>${inner||""}</svg>`;
const toteTxt=(s,y=132,f="Dancing Script",c="#1350DE")=>`<text x="100" y="${y}" text-anchor="middle" font-family="${f}" font-weight="700" font-size="${Math.min(40,190/Math.max(s.length,1))}" fill="${c}">${s}</text>`;
const frameArt=(inner,z=190)=>`<div style="width:${z*.8}px;height:${z}px;border:9px solid #8a6a48;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 14px 26px -16px rgba(0,0,0,.6);flex:none">${inner}</div>`;

/* small product drawings for the season scene */
const art={
 calendar:`<rect x="14" y="8" width="92" height="84" rx="6" fill="#fff" stroke="#d5dcec" stroke-width="2"/><path d="M14 14a6 6 0 0 1 6-6h80a6 6 0 0 1 6 6v12H14z" fill="#c2372b"/><text x="60" y="22" text-anchor="middle" font-family="Dosis" font-weight="700" font-size="13" fill="#fff">February</text>${Array.from({length:28},(_,i)=>i===13?"":`<circle cx="${25+i%7*11.6}" cy="${37+Math.floor(i/7)*15}" r="2.6" fill="#b8c2da"/>`).join("")}<path d="M94.6 60c-10-7-9-15-4-15 2 0 4 2 4 4 0-2 2-4 4-4 5 0 6 8-4 15z" fill="#c2372b"/>`,
 map:`<rect x="14" y="4" width="92" height="92" rx="4" fill="#f4efe4" stroke="#8a6a48" stroke-width="5"/><path d="M17 30l86 14M17 66l86-16M42 7l10 86M80 7L70 93M17 84l40-30 46-30" stroke="#fff" stroke-width="5" fill="none"/><path d="M60 66c-18-13-16-27-7-27 4 0 7 3 7 7 0-4 3-7 7-7 9 0 11 14-7 27z" fill="#c2372b"/>`,
 song:`<rect x="22" y="4" width="76" height="92" rx="8" fill="#16203a"/><rect x="30" y="12" width="60" height="46" rx="4" fill="#ffdf8f"/><path d="M60 48c-15-11-13-23-6-23 4 0 6 3 6 6 0-3 2-6 6-6 7 0 9 12-6 23z" fill="#c2372b"/><rect x="30" y="66" width="60" height="3" rx="1.5" fill="#5d6782"/><rect x="30" y="66" width="24" height="3" rx="1.5" fill="#fff"/><path d="M55 76l12 7-12 7z" fill="#fff"/>`,
 moon:`<rect x="18" y="4" width="84" height="92" rx="4" fill="#16203a"/><circle cx="60" cy="42" r="23" fill="#f4efe4"/><circle cx="70" cy="37" r="20" fill="#16203a"/><text x="60" y="84" text-anchor="middle" font-family="Dancing Script" font-weight="700" font-size="15" fill="#fff">Mom &amp; Leo</text>`,
 star:`<rect x="18" y="4" width="84" height="92" rx="4" fill="#0d1f5c"/><circle cx="60" cy="42" r="29" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M42 50l12-20 14 8 12-10M54 30l4 28 14 2" stroke="#9fb4ff" fill="none"/>${[[42,50],[54,30],[68,38],[80,28],[58,58],[72,60]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="#fff"/>`).join("")}<text x="60" y="87" text-anchor="middle" font-family="Dancing Script" font-weight="700" font-size="14" fill="#fff">Best Dad</text>`,
 scrabble:[..."LOVE"].map((c,i)=>`<rect x="${10+i*26}" y="37" width="23" height="25" rx="3" fill="#f0d9a8" stroke="#c9a968"/><text x="${21.5+i*26}" y="56" text-anchor="middle" font-family="Lato" font-weight="900" font-size="16" fill="#16203a">${c}</text>`).join("")+[..."MM"].map((c,i)=>`<rect x="36" y="${10+i*54}" width="23" height="25" rx="3" fill="#f0d9a8" stroke="#c9a968"/><text x="47.5" y="${29+i*54}" text-anchor="middle" font-family="Lato" font-weight="900" font-size="16" fill="#16203a">${c}</text>`).join(""),
 route:`<rect x="14" y="4" width="92" height="92" rx="4" fill="#fff" stroke="#8a6a48" stroke-width="5"/><path d="M28 78c10-26 24 4 32-20s-14-30 8-34 14 20 24 6" fill="none" stroke="#1350DE" stroke-width="4" stroke-linecap="round"/><circle cx="28" cy="78" r="5" fill="#13915a"/><circle cx="92" cy="30" r="5" fill="#c2372b"/>`};
/* Real figures: teeinblue.com/pages/product-personalization-statistics-2026 (8.4M+ order items, Jul 2025 - Jun 2026) */
const SEASONS=[
 ["Valentine's Day","Sales compared with the same type at Christmas (100%)",[["calendar","Special-date calendar","143.7%"],["map","Where-we-met map","115.4%"],["song","Our-song print","79.9%"]]],
 ["Mother's Day","Sales compared with the same type at Christmas (100%)",[["moon","Moon phase print","86.3%"]]],
 ["Father's Day","Sales compared with the same type at Christmas (100%)",[["song","Song print","79.9%"],["star","Star map print","78.8%"]]],
 ["Christmas","Share of the year sold in November and December",[["scrabble","Scrabble print","47%"],["route","Route map print","43%"]]]];

const IDEAS={
home:[
{key:"own-product",ti:"Thử trên sản phẩm của chính bạn",pick:1,len:7600,
 now:"Demo chỉ có sản phẩm mẫu của Teeinblue.",tx:"Seller tải ảnh sản phẩm của mình lên, đặt ô tên vào, gõ thử và thấy ngay sản phẩm đó cá nhân hoá được.",nd:"Cần: công cụ đặt chữ lên ảnh, chạy trên trình duyệt.",
 cur:[[1100,"drop",1],[2700,"box",1],[3500,"field",1],[6000,"go",1]],
 draw(t){const up=t>=1200,n=typeIn("Luna",t,3600,4500),box=t>=2100&&t<3500;
  return hd("Try it on your own product",up?"Place the name, then type.":"Any product photo works.")+mid(`<div data-t="drop" style="width:220px;height:220px;border-radius:14px;display:grid;place-items:center;position:relative;${up?"background:#fff;border:1px solid var(--line)":"border:2px dashed #9db4f2;background:#fff"}">${up?`<div style="${op(t,1300)}">${tote(n?toteTxt(n):"")}</div>`:`<div class="mu" style="text-align:center"><b style="color:var(--blue)">Upload</b><br>your product photo</div>`}
   <span data-t="box" style="position:absolute;left:64px;top:${box?56+64*ease(prog(t,2300,2700)):120}px;width:92px;height:42px;border:2px dashed var(--blue);border-radius:6px;color:var(--blue);font-weight:700;display:grid;place-items:center;opacity:${box?1:0}">Name</span></div>
   <div class="col" style="width:230px;gap:12px;opacity:${prog(t,1800,2100)}"><b>Name</b><div class="bx" data-t="field" style="${t>=3500?"border-color:var(--blue)":""};min-height:46px">${n||'<span class="mu">Type a name</span>'}${caretAt(t,3500,4700)}</div><span class="bt" data-t="go" style="opacity:${prog(t,4800,5100)}">Sell this product</span></div>`)}},
{key:"who-you-sell-to",ti:"Bạn bán cho ai?",len:7800,
 now:"Mọi khách thấy cùng một danh sách sản phẩm.",tx:"Chọn nhóm khách, trang hiện sản phẩm nên bán, kiểu cá nhân hoá hợp và mẫu design miễn phí.",nd:"Cần: số liệu từ report 2025-2026, mẫu trong design library.",
 cur:[[500,"c0",0],[2400,"c1",1],[4800,"c2",1],[6600,"use",1]],
 draw(t){const i=at(t,2400,4800),s=[0,2400,4800][i];const P=[["Dog name mug","Text + clipart"],["Couple tote","Two names + date"],["Family print","Names + family title"]][i];
  const art=[mug("Milo",undefined,undefined,180),tote(toteTxt("Anna & Ben",124,"Dancing Script","#c2372b")+toteTxt("Est. 2019",152,"Lato","#16203a"),180),frameArt('<b style="font:800 21px Dosis">The Smiths</b><span style="font-size:13px;margin-top:8px;text-align:center">Tom · Mia<br>Leo · Zoe</span>',180)][i];
  return hd("Who do you sell to?")+`<div class="itop">${chipRow(["Pet lovers","Couples","Family"],i)}</div>`+mid(`<div style="${op(t,s)};width:180px;display:grid;place-items:center">${art}</div><div class="col" style="${op(t,s+150)};width:220px;gap:10px"><b style="font:800 24px Dosis">${P[0]}</b><span class="mu">${P[1]}</span><span class="bt" data-t="use">Use this free template</span></div>`).replace("imid","imid low")}},
{key:"next-season",ti:"Mùa bán tiếp theo",len:8200,
 now:"Theo mùa chỉ có một dòng thông báo trên cùng.",tx:"Đếm ngược tới dịp quà gần nhất, kèm việc cần làm và mẫu cho dịp đó. Hết dịp thì tự đổi sang dịp sau.",nd:"Cần: lịch dịp lễ và bộ mẫu theo dịp.",
 draw(t){const nx=t>=6000,d=nx?84:Math.round(55*(1-prog(t,900,5200)));const J=nx?["Pick 3 designs","Publish","Last orders"]:["Pick 3 designs","Publish by mid January","Last orders in early February"];const dn=nx?0:at(t,1700,3300,4900);
  return hd("Your next selling season")+mid(`<div class="col" style="align-items:center;width:210px"><span class="big" style="font-size:86px">${d}</span><span>days to</span><b style="font:800 22px Dosis">${nx?"Mother's Day":"Valentine's Day"}</b></div><div class="col" style="width:290px;gap:10px;${op(t,nx?6000:200)}">${J.map((x,i)=>`<div class="bx rw" style="${i<dn?"border-color:#bfe8d4;background:#f2fbf6":""}">${i<dn?'<span class="tick"></span>':'<span class="todo"></span>'}<b>${x}</b></div>`).join("")}</div>`)}},
{key:"trending-by-season",ti:"Sản phẩm bán chạy theo mùa, từ data Teeinblue",pick:1,len:9600,
 now:"Data theo mùa nằm trong report, phải để lại email mới tải được bản đầy đủ. Trang chủ không nhắc tới.",tx:"Trang chủ tự hiện dịp sắp tới, ví dụ Valentine, và loại sản phẩm bán mạnh dịp đó kèm số thật. Bấm dịp khác để xem tiếp.",nd:"Số thật từ report 2025-2026, tính theo kiểu cá nhân hoá. Muốn xếp hạng theo từng sản phẩm thì cần team data xuất thêm.",
 cur:[[4200,"c1",1],[5900,"c2",1],[7600,"c3",1]],
 draw(t){const i=at(t,4200,5900,7600),s=[0,4200,5900,7600][i],S=SEASONS[i];
  return hd("What sells this season")+`<div class="itop">${chipRow(SEASONS.map(x=>x[0]),i)}</div><div class="imid" style="top:100px;bottom:62px;gap:14px">${S[2].map((p,k)=>{const a=s+200+k*350,v=parseFloat(p[2]),n=v*ease(prog(t,a,a+800));return `<div class="bx col" style="width:186px;align-items:center;gap:2px;padding:10px 8px;${op(t,a)}"><svg viewBox="0 0 120 100" style="width:114px;height:95px">${art[p[0]]}</svg><span class="big" style="font-size:36px">${n.toFixed(p[2].includes(".")?1:0)}%</span><b style="font-size:15px">${p[1]}</b></div>`}).join("")}</div><div style="position:absolute;left:0;right:0;bottom:14px;text-align:center;line-height:1.35"><b>${S[1]}</b><div class="mu" style="font-size:13px">Teeinblue orders, Jul 2025 to Jun 2026</div></div>`}}
],
shopify:[],
etsy:[],
boundless:[
{key:"onboarding",ti:"Từ lúc đăng ký tới lúc bán",len:7000,
 now:"Phần onboarding 1-1 chỉ có một câu.",tx:"Dòng thời gian hai hàng: việc của bạn và việc của Account Manager, theo đúng thứ tự.",nd:"Cần: quy trình và thời gian thật.",
 draw(t){const S=[["Sign up",0],["Kickoff call",1],["Send products",0],["Set it up",1],["Check together",1],["Go live",0]],k=at(t,500,1400,2300,3200,4100,5000);
  return hd("From sign-up to your first sale")+`<div style="position:absolute;left:24px;top:112px;font-weight:700">You</div><div style="position:absolute;left:24px;top:232px;font-weight:700;color:var(--blue)">Teeinblue</div><div style="position:absolute;left:40px;right:40px;top:190px;height:5px;border-radius:3px;background:#d9e2f8"><i style="display:block;height:100%;border-radius:3px;background:var(--blue);width:${100*prog(t,300,5200)}%"></i></div>${S.map((s,i)=>`<div style="position:absolute;left:${28+i*98}px;width:94px;top:${s[1]?262:134}px;text-align:center;padding:8px 2px;border-radius:9px;font-weight:700;font-size:14px;line-height:1.15;height:48px;display:grid;place-items:center;${s[1]?"background:var(--blue);color:#fff":"background:#fff;border:1.5px solid var(--ink)"};opacity:${i<k?1:.18}">${s[0]}</div>`).join("")}`}}
],
features:[],
integrations:[],
pricing:[]
};
