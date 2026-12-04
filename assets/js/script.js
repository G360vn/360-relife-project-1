
const IMG={"bacho": "assets/images/image-16.jpg", "cd0": "assets/images/image-17.jpg", "cd1": "assets/images/image-18.jpg", "cd2": "assets/images/image-19.jpg", "end": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Vas037763_Nguyen_Hue_Street_in_Saigon%2C_Tet%2C_1975.jpg", "g0": "assets/images/image-21.jpg", "g1": "assets/images/image-22.jpg", "g10": "assets/images/image-23.jpg", "g2": "assets/images/image-24.jpg", "g3": "assets/images/image-25.jpg", "g4": "assets/images/image-26.jpg", "g5": "assets/images/image-27.jpg", "g6": "assets/images/image-28.jpg", "g7": "assets/images/image-29.jpg", "g8": "assets/images/image-30.jpg", "g9": "assets/images/image-31.jpg", "hd0": "assets/images/image-32.jpg", "hd1": "assets/images/image-33.jpg", "hd2": "assets/images/image-34.jpg", "hd3": "assets/images/image-35.jpg", "hero": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Vas037763_Nguyen_Hue_Street_in_Saigon%2C_Tet%2C_1975.jpg", "intro": "assets/images/image-37.jpg", "join": "assets/images/image-38.jpg", "linh": "https://upload.wikimedia.org/wikipedia/commons/0/07/Ho_Chi_Minh_-_1946_Portrait.jpg", "map": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Vietnam_map.svg", "my": "assets/images/image-41.jpg", "phap": "assets/images/image-42.jpg", "t0": "assets/images/image-43.jpg", "t1": "assets/images/image-44.jpg", "t2": "assets/images/image-45.jpg", "t3": "assets/images/image-46.jpg"};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const press=(list,b)=>list.forEach(x=>x.setAttribute('aria-pressed',x===b));
$('#menu').onclick=()=>$('nav').classList.toggle('open');
$$('nav a').forEach(a=>a.onclick=()=>$('nav').classList.remove('open'));
addEventListener('scroll',()=>{let c='top';$$('section[id]').forEach(s=>{if(s.getBoundingClientRect().top<160)c=s.id});$$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+c))},{passive:true});

const T={p:[['19/12/1946','Toàn quốc kháng chiến bùng nổ','Chủ tịch Hồ Chí Minh ra “Lời kêu gọi toàn quốc kháng chiến”. Quân và dân Hà Nội cùng cả nước đứng lên chống thực dân Pháp trở lại xâm lược.'],['Thu – Đông 1947','Chiến dịch Việt Bắc','Đánh bại cuộc tiến công của Pháp lên căn cứ địa kháng chiến.'],['Thu – Đông 1950','Chiến dịch Biên giới','Khai thông biên giới Việt – Trung, giành quyền chủ động trên chiến trường chính.'],['7/5/1954','Chiến thắng Điện Biên Phủ','Sau 56 ngày đêm, tập đoàn cứ điểm của Pháp bị tiêu diệt.'],['21/7/1954','Hiệp định Genève','Đất nước tạm chia cắt tại vĩ tuyến 17.']],
m:[['17/1/1960','Đồng khởi Bến Tre','Mở đầu cao trào đấu tranh ở miền Nam.'],['Tết Mậu Thân 1968','Tổng tiến công và nổi dậy','Giáng đòn mạnh vào ý chí chiến tranh của Mỹ.'],['Tháng 12/1972','Điện Biên Phủ trên không','Đánh bại cuộc tập kích bằng B-52 vào Hà Nội, Hải Phòng.'],['27/1/1973','Hiệp định Paris','Mỹ cam kết chấm dứt chiến tranh và rút quân.'],['30/4/1975','Giải phóng miền Nam','Chiến dịch Hồ Chí Minh toàn thắng, đất nước thống nhất.']]};
const drawT=f=>$('#tl').innerHTML=T[f].map((e,i)=>`<li class="rise" style="animation-delay:${i*.1}s"><span class="n">${i+1}</span><div class="card"><time>${e[0]}</time><h3>${e[1]}</h3><p>${e[2]}</p></div></li>`).join('');
$$('#tlTabs button').forEach(b=>b.onclick=()=>{press($$('#tlTabs button'),b);drawT(b.dataset.f)});drawT('p');

const R=[['Miền Bắc',['Hà Nội: mở đầu toàn quốc kháng chiến (1946).','Việt Bắc: căn cứ địa cách mạng.','Điện Biên Phủ: chiến thắng ngày 7/5/1954.','Hà Nội: “Điện Biên Phủ trên không” (1972).']],['Miền Trung',['Sông Bến Hải, vĩ tuyến 17: giới tuyến quân sự tạm thời.','Huế: chiến sự ác liệt Tết Mậu Thân 1968.','Quảng Trị: 81 ngày đêm bảo vệ Thành cổ (1972).','Đà Nẵng: giải phóng ngày 29/3/1975.']],['Miền Nam',['Bến Tre: phong trào Đồng khởi (1960).','Ấp Bắc: chiến thắng tháng 1/1963.','Củ Chi: hệ thống địa đạo nổi tiếng.','Sài Gòn: giải phóng ngày 30/4/1975.']]];
const drawR=i=>$('#info').innerHTML=`<h3>${R[i][0]}</h3><ul>${R[i][1].map(x=>`<li>${x}</li>`).join('')}</ul>`;
$$('.pin').forEach(b=>b.onclick=()=>{press($$('.pin'),b);drawR(+b.dataset.r)});drawR(0);

const G=[['cd0','Điện Biên Phủ, 1954','Tư liệu'],['cd1','Đường Trường Sơn','Tư liệu'],['cd2','Dinh Độc Lập, 1975','Tư liệu'],['bacho','Chủ tịch Hồ Chí Minh','Tư liệu'],['hd0','Gom phế liệu','ReLife'],['hd1','Nhận phế liệu trong hẻm','ReLife'],['hd2','Quyên góp chai lon','ReLife'],['hd3','Chung tay thu gom chai nhựa','ReLife'],['g0','Núi rừng chiến khu','Minh họa'],['g1','Quân và dân','Minh họa'],['g10','Cờ trên chiến hào','Minh họa'],['g2','Gặp gỡ ngày hòa bình','Minh họa'],['g3','Những gương mặt tuổi trẻ','Minh họa'],['g4','Kéo pháo','Minh họa'],['g5','Đoàn người ra trận','Minh họa'],['g6','Con đường hành quân','Minh họa'],['g7','Xe tăng tiến công','Minh họa'],['g8','Ngày hội chiến thắng','Minh họa'],['g9','Niềm vui toàn thắng','Minh họa']];
let shown=G,cur=0;
const drawG=f=>{shown=G.filter(g=>f==='Tất cả'||g[2]===f);$('#gal').innerHTML=shown.map((g,i)=>`<button data-i="${i}"><img src="${IMG[g[0]]}" alt=""><span>${g[1]}</span></button>`).join('')};
$('#gTabs').innerHTML=['Tất cả','Tư liệu','ReLife','Minh họa'].map((n,i)=>`<button aria-pressed="${!i}">${n}</button>`).join('');
$$('#gTabs button').forEach(b=>b.onclick=()=>{press($$('#gTabs button'),b);drawG(b.textContent)});drawG('Tất cả');
const show=i=>{cur=(i+shown.length)%shown.length;$('#lbImg').src=IMG[shown[cur][0]];$('#lbImg').alt=$('#lbCap').textContent=shown[cur][1]};
$('#gal').onclick=e=>{const b=e.target.closest('button');if(b){show(+b.dataset.i);$('#lb').showModal()}};
$('#prev').onclick=()=>show(cur-1);$('#next').onclick=()=>show(cur+1);$('#close').onclick=()=>$('#lb').close();
$('#lb').onkeydown=e=>{if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)};

const Q=[['Chiến thắng Điện Biên Phủ diễn ra vào năm nào?',['1945','1954','1968','1975'],1],['Lời kêu gọi toàn quốc kháng chiến được phát đi ngày nào?',['2/9/1945','19/12/1946','7/5/1954','30/4/1975'],1],['Hiệp định Genève tạm chia đất nước tại vĩ tuyến nào?',['Vĩ tuyến 13','Vĩ tuyến 16','Vĩ tuyến 17','Vĩ tuyến 20'],2],['Hiệp định Paris được ký năm nào?',['1968','1972','1973','1975'],2],['Chiến dịch giải phóng Sài Gòn mang tên gì?',['Chiến dịch Tây Nguyên','Chiến dịch Hồ Chí Minh','Chiến dịch Biên giới','Chiến dịch Việt Bắc'],1]];
let n=0,score=0;
function quiz(){const el=$('#quiz');if(n===Q.length){el.innerHTML=`<h3>Bạn đúng ${score}/${Q.length} câu</h3><p>${score===Q.length?'Xuất sắc!':'Xem lại dòng thời gian rồi thử lần nữa nhé.'}</p><button class="btn">Chơi lại</button>`;el.querySelector('button').onclick=()=>{n=score=0;quiz()};return}
const [q,o,a]=Q[n];el.innerHTML=`<b>Câu hỏi ${n+1}/${Q.length}</b><h3>${q}</h3>${o.map(x=>`<button class="opt">${x}</button>`).join('')}<p><button class="btn" id="nx" hidden>Tiếp theo →</button></p>`;
const bs=[...el.querySelectorAll('.opt')];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.disabled=true);bs[a].classList.add('ok');bs[a].textContent+=' ✓';if(i===a)score++;else{b.classList.add('no');b.textContent+=' ✕'}$('#nx').hidden=false});$('#nx').onclick=()=>{n++;quiz()}}
quiz();
const M=[['Hiệp định Paris','1973'],['Chiến thắng Điện Biên Phủ','1954'],['Giải phóng miền Nam','1975'],['Toàn quốc kháng chiến','1946']];
$('#match').innerHTML=M.map((m,i)=>`<label>${m[0]}<select id="m${i}"><option value="">Năm</option><option>1946</option><option>1954</option><option>1973</option><option>1975</option></select></label>`).join('');
$('#check').onclick=()=>{const k=M.filter((m,i)=>$('#m'+i).value===m[1]).length;$('#res').textContent=k===4?'Chính xác cả 4 mốc!':`Đúng ${k}/4. Hãy thử lại.`};
$('#form').onsubmit=e=>{e.preventDefault();$('#sent').textContent='Thông tin hợp lệ. Đây là bản dùng thử nên đăng ký chưa được gửi đi.';};

$('#marq').innerHTML=[0,1].map(()=>['cd0','g1','cd2','g4','cd1','g10','hd1','g7','hd2','g9'].map(n=>`<img src="${IMG[n]}" alt="">`).join('')).join('');
// nền động trên canvas
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let still=calm;
const rnd=(a,b)=>a+Math.random()*(b-a);
const layers=$$('section[data-fx]').map(s=>{const c=document.createElement('canvas');c.className='fx';c.setAttribute('aria-hidden','true');s.prepend(c);
const L={s,c,x:c.getContext('2d'),fx:s.dataset.fx.split(' '),on:false};
const n=k=>Array.from({length:k},()=>({u:Math.random(),v:Math.random(),r:rnd(.5,1),p:rnd(0,7)}));
L.embers=n(55);L.petals=n(22);L.leaves=n(26);L.birds=n(7);return L});
const size=()=>layers.forEach(L=>{L.w=L.c.width=L.s.clientWidth;L.h=L.c.height=L.s.clientHeight});
new ResizeObserver(size).observe(document.body);size();
const io=new IntersectionObserver(es=>es.forEach(e=>layers.find(L=>L.s===e.target).on=e.isIntersecting));layers.forEach(L=>io.observe(L.s));
const mod=(a,b)=>((a%b)+b)%b;
const draw={
embers(L,t){const x=L.x;L.embers.forEach(p=>{const y=mod(p.v*L.h-t*30*p.r,L.h),X=p.u*L.w+Math.sin(t+p.p)*18;x.globalAlpha=.35+.5*Math.abs(Math.sin(t*2+p.p));x.fillStyle=p.p>3?'#ffd27a':'#ff6a2a';x.shadowColor='#ff5a1a';x.shadowBlur=10;x.beginPath();x.arc(X,y,p.r*2.2,0,7);x.fill()});x.shadowBlur=0},
fall(L,t,list,cols,speed){const x=L.x;list.forEach((p,i)=>{const y=mod(p.v*L.h+t*speed*p.r,L.h),X=p.u*L.w+Math.sin(t*.8+p.p)*40;x.save();x.translate(X,y);x.rotate(t*p.r+p.p);x.scale(1,.35+.65*Math.abs(Math.sin(t+p.p)));x.globalAlpha=.55;x.fillStyle=cols[i%cols.length];x.beginPath();x.moveTo(-9*p.r,0);x.quadraticCurveTo(0,-9*p.r,11*p.r,0);x.quadraticCurveTo(0,9*p.r,-9*p.r,0);x.fill();x.restore()})},
petals(L,t){draw.fall(L,t,L.petals,['#b3201a','#d9534a','#c99a45'],34)},
leaves(L,t){draw.fall(L,t,L.leaves,['#7fb35a','#f1c675','#4f8a4a'],42)},
birds(L,t){const x=L.x;x.strokeStyle='#ffe3ad';x.lineWidth=2;x.globalAlpha=.75;L.birds.forEach(p=>{const X=mod(p.u*L.w+t*38*p.r,L.w+80)-40,y=40+p.v*Math.min(L.h*.35,220)+Math.sin(t+p.p)*10,f=Math.sin(t*6+p.p)*7*p.r,s=14*p.r;x.beginPath();x.moveTo(X-s,y-f);x.quadraticCurveTo(X-s/3,y-4,X,y+2);x.quadraticCurveTo(X+s/3,y-4,X+s,y-f);x.stroke()})},
drum(L,t){const x=L.x,R=Math.min(L.w*.42,380);x.save();x.translate(L.w*.88,Math.min(L.h*.3,420));x.strokeStyle=x.fillStyle='#f1c675';x.globalAlpha=.13;x.lineWidth=1.5;
[.18,.34,.5,.54,.72,.76,.96,1].forEach(k=>{x.beginPath();x.arc(0,0,R*k,0,7);x.stroke()});
x.save();x.rotate(t*.06);x.beginPath();for(let i=0;i<28;i++){const a=i*Math.PI/14,r=R*(i%2?.08:.33);x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();for(let i=0;i<72;i++){x.rotate(Math.PI/36);x.strokeRect(R*.55,-3,R*.15,6)}x.restore();
x.rotate(-t*.045);for(let i=0;i<18;i++){x.rotate(Math.PI/9);x.beginPath();x.moveTo(R*.78,0);x.lineTo(R*.94,-R*.07);x.lineTo(R*.86,0);x.lineTo(R*.94,R*.025);x.fill()}x.restore()}};
let clock=3,last=0;
function frame(now){const dt=Math.min((now-last)/1000,.05)||0;last=now;if(!still)clock+=dt;
layers.forEach(L=>{if(!L.on)return;L.x.clearRect(0,0,L.w,L.h);L.fx.forEach(f=>{L.x.globalAlpha=1;draw[f](L,clock)})});requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const setStill=v=>{still=v;document.documentElement.classList.toggle('still',v);$('#motion').textContent=v?'Bật chuyển động':'Tắt chuyển động';$('#motion').setAttribute('aria-pressed',v)};
$('#motion').onclick=()=>setStill(!still);setStill(calm);
// đếm số khi cuộn tới
const count=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;count.unobserve(e.target);if(still)return;const el=e.target,end=+el.dataset.n,t0=performance.now();const step=t=>{const k=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*k).toLocaleString('vi-VN');if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.6});
$$('[data-n]').forEach(e=>count.observe(e));
