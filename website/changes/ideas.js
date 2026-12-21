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
{key:"real-shops",ti:"Mở sản phẩm của shop thật",len:7000,
 now:"Case study là con số và link sang bài viết.",tx:"Bấm vào case study để thấy shop đó bán gì, rồi thử chính mẫu đó bằng ảnh của mình.",nd:"Cần: shop đồng ý cho dùng sản phẩm. Hình là ví dụ.",
 cur:[[1300,"card",1],[3300,"up",1]],
 draw(t){const o=t>=1400,p=t>=3500;
  return hd("See what successful shops sell")+mid(`<div class="bx col" data-t="card" style="width:200px;padding:18px;${o?"border-color:var(--blue)":""}"><b style="font:800 22px Dosis">Love &amp; Faith</b><span class="big">$3.8M</span><span class="mu">revenue in the first year</span></div><span class="big" style="opacity:${o?1:.2}">→</span><div class="rw" style="gap:18px;flex-wrap:nowrap;opacity:${prog(t,1400,1800)}">${frameArt(p?`<img src="scenes/dog.jpg" alt="" style="width:100%;opacity:${prog(t,3600,4100)}">`:'<span class="mu" style="text-align:center">Your<br>photo</span>',200)}<div class="col" style="width:120px"><b>Photo print</b><span class="mu">Photo upload</span><span class="bt" data-t="up">${p?"Looks great":"Try a photo"}</span></div></div>`,16)}}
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
