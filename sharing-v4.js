
'use strict';
const $=id=>document.getElementById(id);
const url='https://freemediabuzz-debug.github.io/CINEVAULT/';
const destination='https://learnify69.github.io/FTG-BOX/';
const title='Avengers: Doomsday (2026) • CineVault';
const testing=location.pathname.endsWith('/android-test.html');
const key=testing?'cv.android.check.2':'cinevault.doomsday.v3';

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
 hint:['For Instagram or TikTok, choose the app in the share menu if shown, or paste the link in a chat.','শেয়ার মেনুতে Instagram বা TikTok থাকলে বেছে নিন। না থাকলে চ্যাটে লিংক পেস্ট করুন।'],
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
  Instagram:'https://www.instagram.com/direct/new/',
  TikTok:'https://www.tiktok.com/messages'
};
const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const messengerURL=url+'trailer.html';
const linkFor=app=>app==='Messenger'?messengerURL:url;
const direct=app=>app==='Instagram'||app==='TikTok';
let opened=false,handedOff=false;
const shareData={text:url};
function canShareLink(){
  try{return mobile && typeof navigator.share==='function' &&
    (!navigator.canShare || navigator.canShare(shareData))}
  catch{return false}
}
const retry=document.createElement('button');
retry.type='button';
$('fallback').append(retry);
retry.onclick=()=>shareChat(attempt);
async function shareChat(app){
  const id=++copyId;
  try{
    await navigator.share(shareData);
    if(id!==copyId||attempt!==app)return;
    copyBlocked=false;
    opened=handedOff=true;
    persistAttempt();
    render();
  }catch(error){
    if(id!==copyId||attempt!==app)return;
    if(error.name==='AbortError')return;
    await copyURL();
  }
}
function read(){
  try{
    const n=Number(localStorage.getItem(key));
    count=Number.isInteger(n)&&n>=0&&n<=5?n:0;
    bn=testing||localStorage.getItem(key+'.lang')==='bn';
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
  const dm=direct(attempt);
  retry.hidden=!dm||!canShareLink();
  retry.textContent=t('Open share menu','শেয়ার মেনু খুলুন');
  if(dm&&handedOff){
    $('instruction').textContent=t('Confirm only if you sent the link. If it was missing, copy it below and paste in chat.','লিংক পাঠিয়ে থাকলেই নিশ্চিত করুন। চ্যাটে লিংক না এলে নিচ থেকে কপি করে পেস্ট করুন।');
  }
  if(dm&&!opened&&copied&&!mobile){
    $('instruction').textContent=t('Link copied. Open '+attempt+' below, select a chat and paste.', 'লিংক কপি হয়েছে। নিচে '+attempt+' খুলে চ্যাট বেছে পেস্ট করুন।');
  }
  if(copyBlocked&&chat){
    $('instruction').textContent=t('Press and hold the link, choose Copy, then paste it in '+attempt+'.','লিংক চেপে ধরে Copy চাপুন। তারপর '+attempt+' চ্যাটে পেস্ট করুন।');
  }
  $('options').hidden=!!attempt;
  $('hint').hidden=!!attempt;
  $('pending').hidden=!attempt;
  $('confirm').hidden=done;
  $('confirm').disabled=!opened;
  $('fallback').hidden=!chat;
  if(chat){
    const field=$('linkField');
    field.value=linkFor(attempt);
    field.setAttribute('aria-label','CineVault URL');
    $('copyLink').textContent=copied?t('Copy again','আবার কপি করুন'):t('Copy link','লিংক কপি করুন');
    $('messages').href=chats[attempt];
    $('messages').textContent=attempt==='Instagram'?t('New Instagram message ↗','Instagram মেসেজ লিখুন ↗'):dm?t('TikTok messages ↗','TikTok মেসেজ ↗'):t('Open Messenger ↗','Messenger খুলুন ↗');
    $('posterFile').hidden=attempt!=='Messenger';
    $('posterFile').textContent=t('Save poster ↓','পোস্টার সেভ করুন ↓');
    $('guide').hidden=false;
    $('guide').textContent=
      attempt==='Messenger'?t('No preview? Save the poster and attach it in the chat.','প্রিভিউ না দেখালে পোস্টার সেভ করে চ্যাটে ছবি হিসেবে দিন।'):
      attempt==='TikTok'?t('In TikTok, choose Inbox → Chat, select a friend and paste the link.','TikTok-এ Inbox → Chat থেকে বন্ধু বেছে লিংক পেস্ট করুন।'):
      t('In Instagram, go to Messages → New message, select a friend and paste the link.','Instagram-এ Messages → New message থেকে বন্ধু বেছে লিংক পেস্ট করুন।');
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
$('facebook').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url);
$('whatsapp').href='https://wa.me/?text='+encodeURIComponent(url+'?preview=2');
$('linkField').value=url;
$('linkField').onclick=e=>{if(e.target.readOnly)e.target.select()};
for(const [app,link] of Object.entries(chats)){
  $(app.toLowerCase()).href=link;
}
if(mobile){
  $('messenger').href='fb-messenger://share?link='+encodeURIComponent(messengerURL);
  $('messenger').target='_self';
}
let copyBlocked=false;
const pendingKey=key+'.pending5';
function persistAttempt(){
  try{sessionStorage.setItem(pendingKey,JSON.stringify({attempt,count,opened}))}catch{}
}
// Try a synchronous copy on the original tap so the app can open immediately.
function copySelection(){
  const field=$('linkField');
  try{
    field.focus({preventScroll:true});
    field.select();
    field.setSelectionRange(0,field.value.length);
    const ok=document.execCommand('copy');
    if(ok)field.blur();
    return ok;
  }catch{return false}
}
async function copyURL(){
  const id=++copyId;
  try{
    await navigator.clipboard.writeText(linkFor(attempt));
    if(id!==copyId)return;
    copied=true;
  }catch{
    if(id!==copyId)return;
    copied=copySelection();
  }
  copyBlocked=!copied;
  render();
  if(copyBlocked)$('linkField').select();
}
$('copyLink').onclick=async()=>{
  const current=attempt;
  await copyURL();
  if(current===attempt&&direct(current)&&copied){
    opened=true;
    persistAttempt();
    render();
  }
};
$('messages').onclick=()=>{
  opened=true;
  persistAttempt();
  $('confirm').disabled=false;
};
for(const app of ['Facebook','WhatsApp',...Object.keys(chats)]){
  $(app.toLowerCase()).onclick=e=>{
    if(attempt){e.preventDefault();return}
    ++copyId;
    handedOff=copied=copyBlocked=false;
    attempt=app;
    opened=true;
    if(direct(app)){
      if(mobile){
        e.preventDefault();
        opened=false;
        persistAttempt();
        render();
        if(canShareLink())shareChat(app);
        else $('copyLink').onclick();
        return;
      }
      render();
      copied=copySelection();
      if(!copied){
        e.preventDefault();
        opened=false;
      }
    }
    persistAttempt();
    render();
    if(app==='Messenger'||(direct(app)&&!copied))copyURL();
  };
}
function clearAttempt(){++copyId;handedOff=copied=copyBlocked=opened=false;attempt='';persistAttempt();render()}
$('cancel').onclick=()=>{clearAttempt();$('facebook').focus()};
$('confirm').onclick=()=>{
  if(testing||!attempt||count>=5||!opened)return;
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
