// Dựng sẵn chuỗi đèn bay của /bvda (D-179) thành video dự phòng: public/videos/bvda-den-bay-{ngang,doc}.mp4.
// Cách chạy (cần dev server `PORT=5199 node server/index.js`, Playwright, ffmpeg):
//   node scripts/record-bvda-lamps.js ngang 1280 720 1.5   → 1920×1080
//   node scripts/record-bvda-lamps.js doc 360 800 2        → 720×1600
//   ffmpeg -framerate 30 -i <thư mục khung>/f%04d.png -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart -an public/videos/bvda-den-bay-<tên>.mp4
// Dừng mọi animation CSS rồi chạy từng khung 1/30 giây (document.getAnimations) nên không phụ thuộc tốc độ máy.
const {chromium}=require('playwright');const fs=require('fs');
const [,, name, w, h, dsf]=process.argv;
(async()=>{const dir=`${require('os').tmpdir()}/bvda-frames-${name}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch();const c=await b.newContext({viewport:{width:+w,height:+h},deviceScaleFactor:+dsf});const p=await c.newPage();
await p.goto('http://localhost:5199/bvda?xem=1');
await p.addStyleTag({content:'.bvda-letter{visibility:hidden!important}'});
await p.waitForSelector('.bvda-sl',{state:'attached'});await p.waitForTimeout(300);
const n=await p.evaluate(()=>{const as=document.getAnimations();as.forEach(a=>a.pause());return as.length});console.log('animations',n);
const FPS=30,N=Math.round(8.2*FPS);
for(let i=0;i<N;i++){await p.evaluate((t)=>{document.getAnimations().forEach(a=>{a.pause();a.currentTime=t})},i*1000/FPS);
await p.screenshot({path:`${dir}/f${String(i).padStart(4,'0')}.png`});}
console.log('frames',N,'→',dir);await b.close()})()
