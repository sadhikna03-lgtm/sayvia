// Pre-record the voice of every built-in card in all languages, so they speak on any phone with no phone settings.
// Usage:  GOOGLE_TTS_KEY=<key> node pregen.js        (or TTS_FREE=1 node pregen.js for a quick unofficial test)
// Output: public/voices/<lang>/<card id>.mp3  and  public/voices/index.json   (safe to re-run: existing files are kept)
const fs=require('fs'),path=require('path'),http=require('http'),https=require('https');
const out=process.argv[2]||path.join(__dirname,'public','voices');
const html=fs.readFileSync(path.join(__dirname,'public','index.html'),'utf8');
const seed=/const SEED=`([\s\S]*?)`;/.exec(html)[1].split('\n').map(l=>l.split('|'));
const LANGS=['en','hi','ta','te','ml','mr','kn'],CODE={hi:'hi-IN',ta:'ta-IN',te:'te-IN',ml:'ml-IN',mr:'mr-IN',kn:'kn-IN'};
const key=process.env.GOOGLE_TTS_KEY,free=process.env.TTS_FREE==='1';
if(!key&&!free){console.log('Set GOOGLE_TTS_KEY (or TTS_FREE=1 for a quick test) first.');process.exit(1)}
const req=(method,urlStr,body)=>new Promise((ok,no)=>{const u=new URL(urlStr),lib=u.protocol==='http:'?http:https,hd={'User-Agent':'Mozilla/5.0'};if(body){hd['Content-Type']='application/json';hd['Content-Length']=Buffer.byteLength(body)}
 const r=lib.request({method,hostname:u.hostname,port:u.port||(u.protocol==='http:'?80:443),path:u.pathname+u.search,headers:hd,timeout:15000},res=>{const c=[];res.on('data',d=>c.push(d));res.on('end',()=>res.statusCode>=300?no(new Error('HTTP '+res.statusCode)):ok(Buffer.concat(c)))});
 r.on('timeout',()=>r.destroy(new Error('timeout')));r.on('error',no);if(body)r.write(body);r.end()});
async function speak(lang,text){
 if(key){const ep=(process.env.TTS_ENDPOINT||'https://texttospeech.googleapis.com/v1/text:synthesize')+'?key='+encodeURIComponent(key);
  const j=JSON.parse((await req('POST',ep,JSON.stringify({input:{text},voice:{languageCode:CODE[lang]},audioConfig:{audioEncoding:'MP3'}}))).toString());return Buffer.from(j.audioContent||'','base64')}
 return req('GET',(process.env.TTS_FREE_URL||'https://translate.google.com/translate_tts')+'?ie=UTF-8&client=tw-ob&tl='+lang+'&q='+encodeURIComponent(text.slice(0,200)))}
(async()=>{const index={};let made=0,kept=0,failed=0;
 for(const lang of LANGS.slice(1)){const dir=path.join(out,lang);fs.mkdirSync(dir,{recursive:true});index[lang]=[];
  for(const row of seed){const id=row[0],text=row[4+LANGS.indexOf(lang)],f=path.join(dir,id+'.mp3');if(!id||!text)continue;
   if(fs.existsSync(f)&&fs.statSync(f).size>0){index[lang].push(id);kept++;continue}
   try{const b=await speak(lang,text);if(!b.length)throw new Error('empty');fs.writeFileSync(f,b);index[lang].push(id);made++;await new Promise(r=>setTimeout(r,free?300:60))}
   catch(e){failed++;console.log('  failed',lang,id,e.message)}}
  console.log(lang+': '+index[lang].length+' of '+seed.length+' ready')}
 fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(index));console.log('Done. New: '+made+', kept: '+kept+', failed: '+failed+'. Index: '+path.join(out,'index.json'))})();