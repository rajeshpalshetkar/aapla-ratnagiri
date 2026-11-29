(function(){
const TALUKAS={
"4266":{id:9,slug:"mandangad",en:"Mandangad",mr:"मंडणगड"},
"4267":{id:3,slug:"dapoli",en:"Dapoli",mr:"दापोली"},
"4268":{id:4,slug:"khed",en:"Khed",mr:"खेड"},
"4269":{id:2,slug:"chiplun",en:"Chiplun",mr:"चिपळूण"},
"4270":{id:5,slug:"guhagar",en:"Guhagar",mr:"गुहागर"},
"4271":{id:1,slug:"ratnagiri",en:"Ratnagiri",mr:"रत्नागिरी"},
"4272":{id:6,slug:"sangameshwar",en:"Sangameshwar",mr:"संगमेश्वर"},
"4273":{id:7,slug:"lanja",en:"Lanja",mr:"लांजा"},
"4274":{id:8,slug:"rajapur",en:"Rajapur",mr:"राजापूर"}
};
const $=id=>document.getElementById(id);
let output=null;
let source=null;
function arrOf(x){if(Array.isArray(x))return x; if(x&&Array.isArray(x.data))return x.data; if(x&&Array.isArray(x.Table))return x.Table; if(x&&Array.isArray(x.villages))return x.villages; return null;}
function field(o,names){for(const n of names){if(o[n]!==undefined&&o[n]!==null&&String(o[n]).trim()!=="")return String(o[n]).trim();}return "";}
$("sourceFile").addEventListener("change",async e=>{
 output=null;$("downloadBtn").disabled=true;$("processBtn").disabled=true;
 const file=e.target.files[0];if(!file){source=null;return;}
 try{source=JSON.parse(await file.text());const rows=arrOf(source);if(!rows)throw Error("JSON मध्ये नोंदींची array सापडली नाही. data / Table / villages array तपासा.");$("status").className="status";$("status").textContent="फाईल वाचली. एकूण नोंदी: "+rows.length+". आता प्रक्रिया करा.";$("processBtn").disabled=false;}
 catch(err){$("status").className="status err";$("status").textContent="फाईल वाचताना त्रुटी: "+err.message;}
});
$("processBtn").addEventListener("click",()=>{
 const rows=arrOf(source)||[];const seen=new Set(),items=[],issues=[];
 let districtRows=0,duplicates=0;
 rows.forEach((r,i)=>{
 const district=field(r,["districtcode","districtCode","district_lgd_code","DistrictCode"]);
 if(district!=="492")return;districtRows++;
 const talukaCode=field(r,["subdistrictcode","subDistrictCode","talukacode","talukaCode","taluka_lgd_code"]);
 const villageCode=field(r,["villagecode","villageCode","lgd_code","village_lgd_code"]);
 const en=field(r,["villagenameenglish","villageNameEnglish","village_name_en","name_en"]);
 const mr=field(r,["villagelocalname","villageLocalName","village_name_mr","name_mr"]);
 const t=TALUKAS[talukaCode];
 if(!t||!villageCode||!en){issues.push({row:i+1,reason:!t?"अज्ञात तालुका कोड "+talukaCode:!villageCode?"गाव LGD कोड नाही":"इंग्रजी गावाचे नाव नाही",name:en||mr});return;}
 if(seen.has(villageCode)){duplicates++;issues.push({row:i+1,reason:"डुप्लिकेट गाव LGD कोड "+villageCode,name:en});return;}
 seen.add(villageCode);
 items.push({id:villageCode,name_mr:mr||en,name_en:en,taluka_id:t.id,taluka_slug:t.slug,taluka_name_mr:t.mr,taluka_name_en:t.en,taluka_lgd_code:talukaCode,lgd_code:villageCode,source_url:"https://mahavillages.mahabhumi.gov.in/all_list.php",source_name:"MAH LGD",last_verified:new Date().toISOString().slice(0,10)});
 });
 items.sort((a,b)=>a.taluka_id-b.taluka_id||a.name_mr.localeCompare(b.name_mr,"mr"));
 output={district:"Ratnagiri",district_lgd_code:"492",source_name:"Maharashtra Common Village Master (MAH LGD)",source_url:"https://mahavillages.mahabhumi.gov.in/all_list.php",data_status:issues.length?"imported_with_exceptions_pending_review":"imported_pending_manual_verification",imported_on:new Date().toISOString(),source_record_count:rows.length,district_record_count:districtRows,imported_count:items.length,excluded_count:issues.length,duplicate_count:duplicates,items,import_issues:issues};
 $("status").className=issues.length?"status":"status ok";
 $("status").textContent="प्रक्रिया पूर्ण.\nमूळ फाईलमधील नोंदी: "+rows.length+"\nजिल्हा 492 नोंदी: "+districtRows+"\nआयात केलेली गावं: "+items.length+"\nवगळलेल्या/तपासणीच्या नोंदी: "+issues.length+"\nडुप्लिकेट: "+duplicates+"\n\nसूचना: डाउनलोड करण्यापूर्वी अहवाल तपासा. ही यादी अद्याप मानवी पडताळणीशिवाय अंतिम समजू नये.";
 $("downloadBtn").disabled=!items.length;
});
$("downloadBtn").addEventListener("click",()=>{
 if(!output)return;const blob=new Blob([JSON.stringify(output,null,2)],{type:"application/json;charset=utf-8"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="villages.json";a.click();URL.revokeObjectURL(a.href);
});
})();