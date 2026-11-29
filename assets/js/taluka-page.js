(async()=>{
const params=new URLSearchParams(location.search),slug=params.get('id');
const [t,v]=await Promise.all([AppData.get('talukas'),AppData.get('villages')]);
const list=document.getElementById('talukaList'),detail=document.getElementById('talukaDetail');
list.innerHTML=t.talukas.map(x=>'<a class="taluka" href="taluka.html?id='+x.slug+'">'+x.name_mr+' <span>↗</span></a>').join('');
function show(x){
 detail.hidden=false;
 document.getElementById('talukaName').textContent=x.name_mr;
 const all=v.items.filter(y=>y.taluka_slug===x.slug);
 const count=all.length;
 document.getElementById('talukaMeta').textContent='तालुका LGD कोड: '+(x.lgd_code||x.census_code||'नोंद प्रलंबित')+' • उपलब्ध गावांची संख्या: '+count;
 const input=document.getElementById('villageSearch');
 const render=()=>{
  const q=input.value.trim().toLocaleLowerCase('mr');
  const rows=all.filter(y=>y.name_mr.toLocaleLowerCase('mr').includes(q)||y.name_en.toLocaleLowerCase('en').includes(q)||String(y.lgd_code).includes(q));
  document.getElementById('villageList').innerHTML=rows.length?rows.map(y=>'<a class="taluka" href="village.html?id='+encodeURIComponent(y.id)+'">'+y.name_mr+' <small style="color:#64748b">('+y.name_en+')</small><span>↗</span></a>').join(''):'<div class="taluka" style="grid-column:1/-1">या शोधासाठी गाव सापडले नाही.</div>';
 };
 input.oninput=render;
 document.getElementById('clearVillage').onclick=()=>{input.value='';render();};
 render();
 document.getElementById('villageNote').textContent=count?'गावांची माहिती MAH LGD अधिकृत निर्देशिकेतून संकलित. एकूण '+count+' नोंदी.':'या तालुक्याची गावयादी अद्याप आयात केलेली नाही.';
}
if(slug){const x=t.talukas.find(z=>z.slug===slug);if(x)show(x);}
})().catch(err=>{console.error(err);const n=document.getElementById('villageList');if(n)n.textContent='गावांची माहिती लोड करताना त्रुटी आली. कृपया पेज रिफ्रेश करा.';});