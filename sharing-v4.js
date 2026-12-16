
'use strict';
const $=id=>document.getElementById(id);
const url='https://freemediabuzz-debug.github.io/CINEVAULT/';
const destination='https://learnify69.github.io/FTG-BOX/';
const title='Avengers: Doomsday (2026) • CineVault';
const key='cinevault.doomsday.v3';

const words={
 featured:['Marvel Studios','মার্ভেল স্টুডিওস'],
 date:['Dec 18, 2026 · US','১৮ ডিসেম্বর ২০২৬ · যুক্তরাষ্ট্র'],
 genre:['Action / Sci-Fi','অ্যাকশন / সাই-ফাই'],
 synopsis:['Three universes collide. Can the Avengers and the Fantastic Four find common ground before Doctor Doom makes his move?','তিনটি মহাবিশ্ব মুখোমুখি। ডক্টর ডুমের পরবর্তী চালের আগে কি অ্যাভেঞ্জার্স আর ফ্যান্টাস্টিক ফোর একজোট হতে পারবে?'],
 trailer:['Official trailer','অফিসিয়াল ট্রেলার'],
 detailsLink:['About the film ↓','সিনেমা সম্পর্কে ↓'],
 about:['About the film','সিনেমা সম্পর্কে'],
 story:['The Russo brothers return to the Avengers after Infinity War and Endgame. This time the heroes have to work with people from worlds they barely know. The trailer raises a question that matters as much as who can stop Doom. Who can they trust?','ইনফিনিটি ওয়ার ও এন্ডগেমের পর আবার অ্যাভেঞ্জার্সের পরিচালনায় ফিরেছেন রুশো ভাইয়েরা। এবার নায়কদের পাশে লড়তে হবে অন্য জগতের অপরিচিত মানুষদের। ডুমকে কে থামাবে, তার পাশাপাশি ট্রেলারটি আরেকটি প্রশ্ন তোলে। এই লড়াইয়ে কাকে বিশ্বাস করা যায়?'],
 directors:['Directors','পরিচালক'],writers:['Writers','চিত্রনাট্য'],cast:['Selected cast','অভিনয়ে'],
 hint:['For Instagram and TikTok, paste the copied link into a chat. Facebook lets you add your own caption.','Instagram ও TikTok চ্যাটে কপি করা লিংক পেস্ট করুন। Facebook-এ নিজের ক্যাপশন যোগ করতে পারবেন।'],
 confirm:['✓ I shared it','✓ শেয়ার করেছি'],cancel:['Go back','ফিরে যান'],
 faq:['How does the counter work?','শেয়ার কীভাবে গণনা হয়?'],
 answer:['Choose any of the five apps. Send this page to interested people, then return and confirm each share once. Opening an app alone never counts. The count stays in this browser. We cannot verify delivery or see recipients.','পাঁচটি অ্যাপের যেকোনোটি বেছে নিন। আগ্রহী কাউকে পেজটি পাঠিয়ে এখানে ফিরে প্রতিবার একবার নিশ্চিত করুন। শুধু অ্যাপ খুললে কাউন্ট বাড়বে না। অগ্রগতি এই ব্রাউজারে সেভ হয়। কে পেয়েছেন বা মেসেজ পৌঁছেছে কি না আমরা দেখতে পাই না।'],
  notice:['FTG Box is an external site with ads and possible pop-ups. Full movie availability is unverified.','FTG Box একটি বাইরের সাইট। সেখানে বিজ্ঞাপন ও পপ-আপ থাকতে পারে। পুরো সিনেমা পাওয়া যাবে কি না যাচাই করা যায়নি।'],
  footer:['CineVault • Independent fan page','CineVault • স্বাধীন ফ্যান পেজ'],
  official:['Official movie info ↗','সিনেমার অফিসিয়াল তথ্য ↗']
};
let count=0,bn=false,attempt='',temporary=false,copied=false,copyId=0;
const chats={
  Messenger:'https://www.facebook.com/messages/new/',
  Instagram:'https://www.instagram.com/direct/inbox/',
  TikTok:'https://www.tiktok.com/messages'
};
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const caption='Who would you pick to face Doctor Doom? Choose one Avenger and one member of the Fantastic Four. 👀 #AvengersDoomsday';
let draft=caption;
const messengerURL=url+'trailer.html';
const facebookURL=url+'team.html';
const linkFor=app=>app==='Messenger'?messengerURL:url;
function inbox(app){
  const web=chats[app];
  if(!/Android/i.test(navigator.userAgent))return web;
  const pkg=app==='Instagram'?'com.instagram.android':'com.zhiliaoapp.musically';
  return web.replace('https:', 'intent:')+'#Intent;scheme=https;package='+pkg+';S.browser_fallback_url='+encodeURIComponent(web)+';end';
}
const direct=app=>app==='Instagram'||app==='TikTok';
let opened=false;
function read(){
  try{
    const n=Number(localStorage.getItem(key));
    count=Number.isInteger(n)&&n>=0&&n<=5?n:0;
    bn=localStorage.getItem(key+'.lang')==='bn';
  }catch{temporary=true}
}
function save(k,value){
  try{localStorage.setItem(k,String(value))}catch{temporary=true}
}
const t=(en,bd)=>bn?bd:en;
const num=n=>String(n).replace(/\d/g,x=>bn?'০১২৩৪৫৬৭৮৯'[x]:x);
function render(){
  document.documentElement.lang=bn?'bn':'en';
  $('language').textContent=t('বাংলা','English');
  $('language').lang=t('bn','en');
  for(const [id,pair] of Object.entries(words))$(id).textContent=pair[+bn];
  const done=count===5;
  $('heading').textContent=done?t('Link unlocked','লিংক আনলক হয়েছে'):t('Share to unlock','শেয়ার করে আনলক করুন');
  $('count').textContent=num(count)+' / '+num(5);
  $('lock').setAttribute('d',done?'M7 10V7a5 5 0 0 1 10 0M9 16l2 2 4-4':'M7 10V7a5 5 0 0 1 10 0v3M12 15v2');
  [...$('steps').children].forEach((el,i)=>el.classList.toggle('done',i<count));

  const chat=Object.hasOwn(chats,attempt);
  $('instruction').textContent=chat?
    (copied?t('Link copied. Paste it in a '+attempt+' chat and send.', 'লিংক কপি হয়েছে। '+attempt+' চ্যাটে পেস্ট করে পাঠান।'):
    t('Copy the link and send it in a '+attempt+' chat.', 'লিংক কপি করে '+attempt+' চ্যাটে পাঠান।'))+
    (done?'':t(' Then confirm here.',' তারপর এখানে নিশ্চিত করুন।')):
    attempt?t('Did you share on '+attempt+'? Confirm only after sending.',attempt+'-এ পাঠিয়েছেন? পাঠানোর পর নিশ্চিত করুন।'):
    done?t('Five shares confirmed. You can open FTG Box or share again.','৫টি শেয়ার নিশ্চিত করেছেন। এখন FTG Box খুলতে বা আবার শেয়ার করতে পারেন।'):
    t('Choose an app, send the link, then return to confirm. '+(5-count)+' left.','অ্যাপ বেছে লিংক পাঠান। ফিরে এসে নিশ্চিত করুন। আর '+num(5-count)+'টি বাকি।');
  const fb=attempt==='Facebook', dm=direct(attempt);
  if(fb)$('instruction').textContent=copied?t('Caption copied. In Create post, press and hold the empty text area above the link, then tap Paste.','ক্যাপশন কপি হয়েছে। Create post-এ লিংকের ওপরের খালি জায়গায় চেপে ধরে Paste চাপুন।'):t('Edit the caption if you like. Copy it and paste it above the link in Facebook.','চাইলে ক্যাপশন সম্পাদনা করুন। কপি করে Facebook পোস্টে লিংকের ওপরে পেস্ট করুন।');
  if(dm&&!opened&&copied){
    $('instruction').textContent=t('Link copied. Tap the '+attempt+' inbox button below and paste it in a chat.','লিংক কপি হয়েছে। নিচের '+attempt+' ইনবক্স বাটন চাপুন ও চ্যাটে পেস্ট করুন।');
  }
  if(copyBlocked&&(chat||fb)){
    $('instruction').textContent=fb?t('Automatic copy failed. Select the caption, copy it, then open Facebook and paste it.','কপি করা যায়নি। ক্যাপশন সিলেক্ট করে কপি করুন। তারপর Facebook খুলে পেস্ট করুন।'):t('Copy the selected link, then open '+attempt+' and paste it into a chat.','লিংকটি কপি করুন। তারপর '+attempt+' খুলে চ্যাটে পেস্ট করুন।');
  }
  $('options').hidden=!!attempt;
  $('hint').hidden=!!attempt;
  $('pending').hidden=!attempt;
  $('confirm').hidden=done;
  $('confirm').disabled=!opened;
  $('fallback').hidden=!chat&&!fb;
  if(chat||fb){
    const field=$('linkField');
    field.readOnly=!fb;
    const value=fb?draft:linkFor(attempt);
    if(field.value!==value)field.value=value;
    field.rows=fb?4:2;
    field.setAttribute('aria-label',fb?t('Facebook caption','Facebook ক্যাপশন'):'CineVault URL');
    field.hidden=false;
    $('copyLink').textContent=copied?t('Copy again','আবার কপি করুন'):fb?t('Copy caption','ক্যাপশন কপি করুন'):t('Copy link','লিংক কপি করুন');
    $('messages').href=fb?$('facebook').href:dm&&!opened?inbox(attempt):chats[attempt];
    $('messages').textContent=dm?t(attempt+' inbox ↗',attempt+' ইনবক্স ↗'):t('Open '+attempt+' ↗',attempt+' খুলুন ↗');
    $('posterFile').hidden=attempt!=='Messenger';
    $('posterFile').textContent=t('Save poster ↓','পোস্টার সেভ করুন ↓');
    $('guide').hidden=false;
    $('guide').textContent=fb?t('Facebook controls the post text. The question is also in the link preview title.','পোস্টের লেখা Facebook নিয়ন্ত্রণ করে। লিংকের প্রিভিউ শিরোনামেও প্রশ্নটি আছে।'):
      attempt==='Messenger'?t('No preview? Save the poster and attach it in the chat.','প্রিভিউ না দেখালে পোস্টার সেভ করে চ্যাটে ছবি হিসেবে দিন।'):
      attempt==='TikTok'?t('If the app opens on Home, tap Inbox → New message.','হোম খুললে Inbox → New message চাপুন।'):
      t('If the app opens on Home, tap Messages → New message.','হোম খুললে Messages → New message চাপুন।');
  }
  $('locked').hidden=done;
  $('unlocked').hidden=!done;
  $('unlocked').replaceChildren();
  if(done){
    const a=document.createElement('a');
    a.href=destination;a.target='_blank';a.rel='noopener noreferrer';a.className='action';a.id='destination';
    a.textContent='Unlock Movie';a.setAttribute('aria-describedby','notice');
    $('unlocked').append(a);
  }
  $('warning').textContent=(temporary?t('Storage unavailable. Progress lasts for this visit only.','স্টোরেজ বন্ধ থাকায় অগ্রগতি সাময়িক।'):'');
  $('warning').hidden=!$('warning').textContent;
}
$('language').onclick=()=>{bn=!bn;save(key+'.lang',bn?'bn':'en');render()};
$('facebook').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(facebookURL);
$('whatsapp').href='https://wa.me/?text='+encodeURIComponent(url+'?preview=2');
$('linkField').value=url;
$('linkField').onclick=e=>{if(e.target.readOnly)e.target.select()};
$('linkField').oninput=e=>{
  if(attempt==='Facebook'){
    draft=e.target.value;copied=copyBlocked=false;++copyId;
    $('messages').textContent=t('Copy & open Facebook ↗','কপি করে Facebook খুলুন ↗');
    $('copyLink').textContent=t('Copy caption','ক্যাপশন কপি করুন');
    $('instruction').textContent=t('Copy your edited caption before opening Facebook.','Facebook খোলার আগে সম্পাদিত ক্যাপশন কপি করুন।');
  }
};
for(const [app,link] of Object.entries(chats)){
  const a=$(app.toLowerCase());
  a.href=direct(app)?inbox(app):link;
  if(direct(app)&&mobile)a.target='_self';
}
if(mobile){
  $('messenger').href='fb-messenger://share?link='+encodeURIComponent(messengerURL);
  $('messenger').target='_self';
}
let copyBlocked=false;
const pendingKey=key+'.pending';
function persistAttempt(){
  try{sessionStorage.setItem(pendingKey,JSON.stringify({attempt,count,opened}))}catch{}
}
// Keep the app launch in the original tap. If copying needs to be async,
// leave the inbox link visible for a second tap instead of losing focus.
function copyBeforeLaunch(event){
  if(copyBlocked)return;
  const field=$('linkField');
  if(!field.value.trim())return;
  ++copyId;
  try{
    field.focus({preventScroll:true});
    field.select();
    field.setSelectionRange(0,field.value.length);
    if(document.execCommand('copy')){
      copied=true;
      field.blur();
      render();
      return;
    }
  }catch{}
  event.preventDefault();
  opened=false;
  copied=false;
  persistAttempt();
  render();
  copyURL();
}
async function copyURL(){
  const id=++copyId;
  try{
    await navigator.clipboard.writeText(attempt==='Facebook'?draft:linkFor(attempt));
    if(id===copyId){copyBlocked=false;persistAttempt();copied=true;render()}
  }catch{
    if(id===copyId){copyBlocked=true;copied=false;render();$('linkField').select()}
  }
}
$('copyLink').onclick=copyURL;
$('messages').onclick=e=>{
  opened=true;
  if(!copied&&!copyBlocked)copyBeforeLaunch(e);
  persistAttempt();
  if(direct(attempt))setTimeout(render,0);
  else render();
};
for(const app of ['Facebook','WhatsApp',...Object.keys(chats)]){
  $(app.toLowerCase()).onclick=e=>{
    if(attempt){e.preventDefault();return}
    const dm=direct(app),fb=app==='Facebook';
    if(fb)e.preventDefault();
    ++copyId;
    copied=copyBlocked=false;
    opened=!fb;
    attempt=app;
    persistAttempt();
    render();
    if(dm)copyBeforeLaunch(e);
    else if(app==='Messenger'||fb)copyURL();
  };
}
function clearAttempt(){++copyId;copied=copyBlocked=opened=false;attempt='';persistAttempt();render()}
$('cancel').onclick=()=>{clearAttempt();$('facebook').focus()};
$('confirm').onclick=()=>{
  if(!attempt||count>=5||!opened)return;
  count++;save(key,count);clearAttempt();
  $(count===5?'destination':'facebook').focus();
};
window.addEventListener('storage',e=>{
  if(e.key===key||e.key===null){read();clearAttempt()}
});
read();
try{
  const prior=JSON.parse(sessionStorage.getItem(pendingKey));
  if(count<5&&prior?.count===count&&['Facebook','WhatsApp',...Object.keys(chats)].includes(prior.attempt)){attempt=prior.attempt;opened=prior.opened!==false;}
}catch{}
render();
