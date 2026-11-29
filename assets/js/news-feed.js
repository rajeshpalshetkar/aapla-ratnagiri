(()=>{'use strict';
const feeds=[
 {name:'Google News – रत्नागिरी जिल्हा',url:'https://news.google.com/rss/search?q=रत्नागिरी+जिल्हा&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Ratnagiri English',url:'https://news.google.com/rss/search?q=Ratnagiri+Maharashtra&hl=en-IN&gl=IN&ceid=IN:en'},
 {name:'ABP माझा – रत्नागिरी',url:'https://marathi.abplive.com/news/ratnagiri/feed'},
 {name:'रत्नागिरीकर',url:'https://ratnagirikar.com/category/ratnagiri/feed/'},
 {name:'गुहागर न्यूज',url:'https://guhagarnews.com/feed/'},
 {name:'कोकण Today',url:'https://konkantoday.com/feed/'},
 {name:'Ratnagiri Live',url:'https://ratnagirilive.in/feed/'},
 {name:'Digi Kokan',url:'https://digikokan.com/feed/'},
 {name:'Kokan Katta News – संगमेश्वर',url:'https://kokankattanews.com/category/kokan/रत्नागिरी/संगमेश्वर/feed/'},
 {name:'Google News – चिपळूण',url:'https://news.google.com/rss/search?q=चिपळूण+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – दापोली',url:'https://news.google.com/rss/search?q=दापोली+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – खेड',url:'https://news.google.com/rss/search?q=खेड+रत्नागिरी+तालुका&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – गुहागर',url:'https://news.google.com/rss/search?q=गुहागर+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – संगमेश्वर देवरुख',url:'https://news.google.com/rss/search?q=संगमेश्वर+देवरुख+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – लांजा',url:'https://news.google.com/rss/search?q=लांजा+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – राजापूर',url:'https://news.google.com/rss/search?q=राजापूर+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – मंडणगड',url:'https://news.google.com/rss/search?q=मंडणगड+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Ratnagiri Times',url:'https://news.google.com/rss/search?q=site%3Aratnagiritimes.in+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Jagar',url:'https://news.google.com/rss/search?q=site%3Ajagar.in+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Navarashtra Ratnagiri',url:'https://news.google.com/rss/search?q=site%3Anavarashtra.com%2Fmaharashtra%2Fratnagiri&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Loksatta Ratnagiri',url:'https://news.google.com/rss/search?q=site%3Aloksatta.com+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Maharashtra Times Ratnagiri',url:'https://news.google.com/rss/search?q=site%3Amaharashtratimes.com+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Sakal Ratnagiri',url:'https://news.google.com/rss/search?q=site%3Aesakal.com+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'},
 {name:'Google News – Lokmat Ratnagiri',url:'https://news.google.com/rss/search?q=site%3Alokmat.com+रत्नागिरी&hl=mr-IN&gl=IN&ceid=IN:mr'}
];
const proxy='https://api.rss2json.com/v1/api.json?rss_url=';
const districtTerms=['रत्नागिरी','ratnagiri','चिपळूण','चिपळुन','दापोली','खेड','गुहागर','संगमेश्वर','लांजा','राजापूर','राजापुर','मंडणगड','मंडणगड','देवरुख','देवरूख','पावस','गणपतीपुळे','गणपतीपुळे','चिपळूण'];
let all=[],area='';
const $=id=>document.getElementById(id);
const clean=s=>String(s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#8217;/g,"'").replace(/&#8211;/g,'–').replace(/\s+/g,' ').trim();
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function isDistrict(item){const t=(item.title+' '+item.description+' '+item.content).toLowerCase();return districtTerms.some(k=>t.includes(k.toLowerCase()));}
function dateOf(x){const d=new Date(x);return isNaN(d)?0:d.getTime();}
async function loadFeed(feed){try{const url=proxy+encodeURIComponent(feed.url);const r=await fetch(url,{cache:'no-store'});if(!r.ok)throw Error('feed');const j=await r.json();if(j.status!=='ok')throw Error('rss');return (j.items||[]).map(x=>({title:clean(x.title),description:clean(x.description||x.content).slice(0,280),link:x.link,source:(x.author||j.feed?.title||feed.name).replace(/<[^>]*>/g,''),feed:feed.name,date:x.pubDate||'',timestamp:dateOf(x.pubDate)})).filter(x=>x.title&&x.link);}catch(e){console.warn('News feed unavailable:',feed.name,e);return [];}}
function render(){const q=$('newsSearch').value.trim().toLowerCase(),src=$('newsSource').value;let rows=all.filter(x=>(!area||(x.title+' '+x.description).includes(area))&&(!src||x.feed===src)&&(!q||(x.title+' '+x.description+' '+x.source).toLowerCase().includes(q)));$('newsCount').textContent=rows.length+' बातम्या दिसत आहेत';$('newsList').innerHTML=rows.length?rows.map(x=>'<article class="news-card"><div class="news-meta"><span class="news-source">'+esc(x.feed)+'</span><span>'+esc(x.date?new Date(x.date).toLocaleString('mr-IN',{dateStyle:'medium',timeStyle:'short'}):'तारीख उपलब्ध नाही')+'</span></div><h2>'+esc(x.title)+'</h2><p>'+esc(x.description)+'</p><a class="news-link" href="'+esc(x.link)+'" target="_blank" rel="noopener noreferrer">मूळ बातमी वाचा ↗</a></article>').join(''):'<div class="news-empty">या निवडीसाठी बातम्या सापडल्या नाहीत. दुसरा तालुका किंवा शोध शब्द वापरा.</div>';}
async function load(){$('newsList').innerHTML='<div class="news-empty">ताज्या बातम्या संकलित होत आहेत...</div>';$('newsUpdated').textContent='स्रोत तपासत आहोत...';$('refreshNews').disabled=true;const results=await Promise.all(feeds.map(loadFeed));const seen=new Set();all=results.flat().filter(x=>{if(!isDistrict(x))return false;const key=x.title.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'').slice(0,70);if(seen.has(key))return false;seen.add(key);return true;}).sort((a,b)=>b.timestamp-a.timestamp);finish();}
function finish(){const opts=[...new Set(all.map(x=>x.feed))];$('newsSource').innerHTML='<option value="">सर्व स्रोत</option>'+opts.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');$('newsUpdated').textContent=all.length?'शेवटचे अपडेट: '+new Date().toLocaleString('mr-IN')+' • ही यादी फक्त सध्याच्या भेटीसाठी लोड केली आहे':'सध्या बाह्य स्रोतांकडून बातम्या मिळाल्या नाहीत. थोड्या वेळाने रिफ्रेश करा.';render();$('refreshNews').disabled=false;}
$('newsSearch').addEventListener('input',render);$('newsSource').addEventListener('change',render);$('refreshNews').addEventListener('click',()=>load());$('districtChips').addEventListener('click',e=>{const b=e.target.closest('button[data-area]');if(!b)return;area=b.dataset.area;$('districtChips').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));render();});load();
})();