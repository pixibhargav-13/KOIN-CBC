// Animated "member journey" graphic shown at the start of the video.
const QRCode = require("../node_modules/qrcode");
const qr = (() => {
  const q = QRCode.create("https://koin.example/members/riya-shah", { errorCorrectionLevel: "M" }), n = q.modules.size;
  let d = ""; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.modules.data[y * n + x]) d += `M${x} ${y}h1v1h-1z`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#071B3D"/></svg>`;
})();

const steps = [
  ["Visit a chapter", "Come as a guest, twice", `<div class="cal"><b>THU</b><span>7:30 AM</span><i>Guest</i></div>`],
  ["Join", "One seat per profession", `<div class="form"><u></u><u></u><u></u><em>Seat open</em></div>`],
  ["Get your QR card", "Made by KOIN on joining", `<div class="flip"><div class="front"><b>KOIN</b><span>Riya Shah</span><i>KOIN-PIN-0001</i></div><div class="back">${qr}</div></div>`],
  ["Check in weekly", "One scan at the door", `<div class="phone">${qr}<s></s><div class="ok">&#10003;</div></div>`],
  ["Pass referrals", "Work you would vouch for", `<div class="ref"><b>RS</b><p></p><b class="g">KM</b><i>Hot referral</i></div>`],
  ["Close business", "Thanked in rupees", `<div class="money"><b id="amt">&#8377;0</b><i>Thank you, Amit</i></div>`],
];

module.exports = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{height:100vh;background:#071B3D;color:#fff;font-family:"Segoe UI",system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:54px;overflow:hidden}
.k{font-size:16px;letter-spacing:.28em;text-transform:uppercase;color:#E9C566;font-weight:600;margin-bottom:12px;text-align:center}
h1{font-family:"Segoe UI Black","Segoe UI",sans-serif;font-weight:900;font-size:52px;letter-spacing:-1px;text-align:center}
.hd{opacity:0;transform:translateY(18px);transition:all .7s cubic-bezier(.2,.7,.2,1)}.go .hd{opacity:1;transform:none}
.row{position:relative;display:flex;gap:24px}
.line{position:absolute;left:105px;right:105px;top:19px;height:3px;background:rgba(255,255,255,.14);border-radius:3px}
.line b{display:block;height:100%;width:0;background:#E9C566;border-radius:3px;transition:width .9s cubic-bezier(.4,0,.2,1)}
.coin{position:absolute;top:1px;left:86px;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F6EBCB,#E9C566 55%,#C99A2E);box-shadow:0 0 0 5px rgba(233,197,102,.22),0 0 26px rgba(233,197,102,.6);transition:left .9s cubic-bezier(.4,0,.2,1);z-index:3;opacity:0;display:flex;align-items:center;justify-content:center;color:#071B3D;font-weight:900;font-size:15px}
.go .coin{opacity:1}
.st{width:210px;display:flex;flex-direction:column;align-items:center;gap:16px;opacity:.28;transition:opacity .5s}
.st.on{opacity:1}
.dot{width:40px;height:40px;border-radius:50%;background:#12356E;border:2px solid rgba(255,255,255,.25);z-index:2;transition:all .4s}
.st.on .dot{border-color:#E9C566}
.box{width:210px;height:176px;border-radius:18px;background:#12356E;border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;transform:translateY(16px) scale(.94);transition:transform .6s cubic-bezier(.2,.7,.2,1),border-color .4s,box-shadow .4s}
.st.on .box{transform:none}.st.now .box{border-color:#E9C566;box-shadow:0 14px 40px rgba(0,0,0,.35)}
.t{font-size:20px;font-weight:700;text-align:center}.s{font-size:14.5px;color:#C6D1E3;text-align:center;margin-top:-10px}
/* 1 visit */
.cal{width:104px;border-radius:14px;background:#fff;color:#071B3D;text-align:center;overflow:hidden;padding-bottom:10px;transform:scale(.6);opacity:0;transition:all .5s .15s}
.on .cal{transform:none;opacity:1}.cal b{display:block;background:#E9C566;font-size:14px;letter-spacing:.14em;padding:6px 0}.cal span{display:block;font-size:22px;font-weight:800;margin:10px 0 6px}.cal i{font-style:normal;font-size:12px;font-weight:700;background:#E6F0FB;color:#0B2A5B;border-radius:99px;padding:3px 10px}
/* 2 join */
.form{width:132px;display:flex;flex-direction:column;gap:11px}.form u{height:13px;border-radius:7px;background:rgba(255,255,255,.16);position:relative;width:0;transition:width .45s}
.on .form u{width:100%}.on .form u:nth-child(2){transition-delay:.25s}.on .form u:nth-child(3){transition-delay:.5s;width:70%}
.form em{font-style:normal;align-self:flex-start;font-size:13px;font-weight:700;background:#1F7A4D;border-radius:99px;padding:4px 12px;opacity:0;transform:scale(.6);transition:all .4s .9s}.on .form em{opacity:1;transform:none}
/* 3 card */
.flip{width:156px;height:98px;position:relative;transform-style:preserve-3d;transition:transform .9s .9s;transform:rotateY(0)}.box{perspective:700px}
.on .flip{transform:rotateY(180deg)}
.flip>div{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden}
.front{background:#071B3D;border:1px solid rgba(233,197,102,.5);padding:12px;display:flex;flex-direction:column;justify-content:space-between}
.front b{font-family:"Segoe UI Black";font-size:15px}.front span{font-size:14px;font-weight:700}.front i{font-style:normal;font-size:10px;letter-spacing:.12em;color:#C6D1E3}
.back{background:#fff;transform:rotateY(180deg);display:flex;align-items:center;justify-content:center}.back svg{height:84px;width:84px}
/* 4 phone */
.phone{width:92px;height:148px;border-radius:16px;border:4px solid #071B3D;background:#0d1830;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.phone svg{width:62px;height:62px;border-radius:5px}.phone s{position:absolute;left:10px;right:10px;height:2px;background:#E9C566;box-shadow:0 0 10px 2px #E9C566;top:40px;opacity:0}
.on .phone s{opacity:1;animation:sw 0.7s ease-in-out 2 alternate}@keyframes sw{to{top:104px}}
.ok{position:absolute;inset:0;background:#1F7A4D;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900;opacity:0;transition:opacity .3s 1.5s}.on .ok{opacity:1}
/* 5 referral */
.ref{display:grid;grid-template-columns:44px 56px 44px;align-items:center;row-gap:14px;justify-items:center}
.ref b{width:44px;height:44px;border-radius:50%;background:#fff;color:#0B2A5B;display:flex;align-items:center;justify-content:center;font-size:15px}.ref b.g{background:#F6EBCB}
.ref p{width:56px;height:3px;background:rgba(255,255,255,.2);position:relative}.ref p:after{content:"";position:absolute;top:-5px;left:-6px;width:13px;height:13px;border-radius:50%;background:#E9C566;opacity:0}
.on .ref p:after{opacity:1;animation:pass .8s ease-in-out .2s 2 both}@keyframes pass{to{left:50px}}
.ref i{grid-column:1/4;font-style:normal;font-size:13px;font-weight:700;background:#F6EBCB;color:#7a5a12;border-radius:99px;padding:4px 12px;opacity:0;transition:opacity .4s 1s}.on .ref i{opacity:1}
/* 6 money */
.money{text-align:center}.money b{display:block;font-size:30px;font-weight:800;font-variant-numeric:tabular-nums;color:#E9C566}.money i{display:inline-block;margin-top:10px;font-style:normal;font-size:13px;font-weight:700;background:#1F7A4D;border-radius:99px;padding:4px 12px;opacity:0;transition:opacity .4s 1.1s}.on .money i{opacity:1}
</style></head><body>
<div class="hd"><div class="k">The member journey</div><h1>From first visit to closed business</h1></div>
<div class="row"><div class="line"><b id="fill"></b></div><div class="coin" id="coin">K</div>
${steps.map((s) => `<div class="st"><div class="dot"></div><div class="box">${s[2]}</div><div class="t">${s[0]}</div><div class="s">${s[1]}</div></div>`).join("")}
</div>
<script>
window.step=function(i){var st=document.querySelectorAll('.st');st.forEach(function(e,j){e.classList.toggle('now',j===i);if(j<=i)e.classList.add('on')});
document.getElementById('coin').style.left=(86+i*234)+'px';document.getElementById('fill').style.width=(i/5*100)+'%';
if(i===5){var a=document.getElementById('amt'),t0=performance.now();(function f(n){var p=Math.min(1,(n-t0)/1000),v=Math.round(185000*(1-Math.pow(1-p,3)));a.textContent='\\u20B9'+v.toLocaleString('en-IN');if(p<1)requestAnimationFrame(f)})(t0)}};
</script></body></html>`;
