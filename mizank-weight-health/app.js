(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const form = $("bmiForm"), error = $("formError");
  const categories = [
    {max:18.5,name:"نقص الوزن",color:"#3987a4",description:"مؤشرك أقل من النطاق المرجعي المعتاد للبالغين.",advice:"إذا كان انخفاض الوزن غير مقصود أو ترافق مع أعراض، فتحدث مع مختص. احرص على تغذية متوازنة وتجنب التغييرات السريعة."},
    {max:25,name:"الوزن الطبيعي",color:"#218064",description:"مؤشرك ضمن النطاق المرجعي المعتاد للبالغين.",advice:"حافظ على عادات متوازنة: غذاء متنوع، ونشاط بدني منتظم، ونوم كافٍ. لا تجعل الرقم وحده مقياساً لصحتك."},
    {max:30,name:"زيادة الوزن",color:"#b47a20",description:"مؤشرك أعلى من النطاق المرجعي المعتاد للبالغين.",advice:"ابدأ بعادات قابلة للاستمرار مثل الحركة اليومية والوجبات المتوازنة. يمكن لمختص مساعدتك في تقييم عوامل الصحة الأخرى."},
    {max:Infinity,name:"السمنة",color:"#b64e4e",description:"مؤشرك يقع ضمن فئة السمنة وفق تصنيف BMI للبالغين.",advice:"ناقش النتيجة مع مختص صحي لتقييم عوامل أخرى ووضع خطة آمنة تناسب احتياجاتك."}
  ];
  const parse = value => Number(String(value).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/٫/g,".").replace(/٬/g,""));
  const fmt = value => new Intl.NumberFormat("ar",{minimumFractionDigits:1,maximumFractionDigits:1}).format(value);
  function calculate(heightCm,weightKg,age){const h=heightCm/100,bmi=weightKg/(h*h);return {bmi,min:18.5*h*h,max:24.9*h*h,category:categories.find(c=>bmi<c.max),age};}
  function render(r,weight){
    $("emptyState").hidden=true;$("resultContent").hidden=false;
    $("bmiValue").textContent=fmt(r.bmi);
    const pill=$("statusPill");pill.textContent=r.category.name;pill.style.color=r.category.color;pill.style.background=r.category.color+"18";
    $("resultDescription").textContent=r.category.description;
    $("healthyRange").textContent=`${fmt(r.min)} – ${fmt(r.max)} كجم`;
    $("adviceText").textContent=r.category.advice;
    $("scaleMarker").style.left=`${Math.max(1,Math.min(99,(Math.min(r.bmi,40)-10)/30*100))}%`;
    const diff=$("differenceBox");
    if(weight<r.min)diff.innerHTML=`وزنك أقل من الحد الأدنى للنطاق الصحي بحوالي <strong>${fmt(r.min-weight)} كجم</strong>.`;
    else if(weight>r.max)diff.innerHTML=`وزنك أعلى من الحد الأعلى للنطاق الصحي بحوالي <strong>${fmt(weight-r.max)} كجم</strong>.`;
    else diff.innerHTML="وزنك الحالي يقع <strong>داخل النطاق الصحي التقديري</strong> لطولك.";
    document.querySelector(".age-warning")?.remove();
    if(r.age<20){const note=document.createElement("p");note.className="age-warning";note.textContent="تنبيه: لأن العمر أقل من 20 سنة، لا ينطبق تصنيف البالغين. يجب تقييم BMI باستخدام مخططات النمو الخاصة بالعمر والجنس.";note.style.cssText="margin:12px 0 0;padding:11px;border-radius:10px;background:#fff4e5;color:#8b6125;font-size:11px;line-height:1.8";diff.after(note);pill.textContent="يتطلب مخطط نمو";$("resultDescription").textContent="القيمة الحسابية معروضة، لكن تصنيف البالغين لا يصلح لمن هم دون 20 عاماً.";}
  }
  form.addEventListener("submit",e=>{e.preventDefault();error.textContent="";const h=parse($("height").value),w=parse($("weight").value),a=parse($("age").value);if(![h,w,a].every(Number.isFinite)){error.textContent="يرجى إدخال جميع البيانات بصورة صحيحة.";return;}if(h<100||h>250){error.textContent="يرجى إدخال طول بين 100 و250 سم.";return;}if(w<20||w>350){error.textContent="يرجى إدخال وزن بين 20 و350 كجم.";return;}if(!Number.isInteger(a)||a<2||a>120){error.textContent="يرجى إدخال عمر صحيح بين 2 و120 سنة.";return;}render(calculate(h,w,a),w);$("resultCard").scrollIntoView({behavior:"smooth",block:"nearest"});});
  $("resetBtn").addEventListener("click",()=>{form.reset();error.textContent="";$("resultContent").hidden=true;$("emptyState").hidden=false;document.querySelector(".age-warning")?.remove();$("height").focus();});
  const toast=$("toast");function notify(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2300);}
  $("shareBtn").addEventListener("click",async()=>{try{if(navigator.share)await navigator.share({title:document.title,text:"جرّب حاسبة الوزن الصحي من ميزانك",url:location.href});else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href);notify("تم نسخ رابط الموقع");}else notify("انسخ الرابط من شريط العنوان لمشاركته");}catch(e){if(e.name!=="AbortError")notify("تعذرت المشاركة؛ انسخ الرابط من شريط العنوان");}});
  $("year").textContent=new Date().getFullYear();
  window.MizankBMI=Object.freeze({calculate});
})();
