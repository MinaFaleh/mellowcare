/* ---------- CHANGE THESE WHEN YOU NEED TO ---------- */
const WHATSAPP = "201080011966";

/* One block for each box.
   slug  = the page name and the photo name: fresh-clean-box.html and images/fresh-clean-box.jpg
   n = name, p = price, d = description, ar = description in Arabic
   items = what is inside. by = brand and size, t = one line about it, ar = the same line in Arabic,
           at = where it is in the photo (left, top, how wide), used for the close-up
   use = how to use it, skin = who it suits (English, then Arabic) */
const products = [
  {slug:"fresh-clean-box", n:"Fresh & Clean Box", p:799,
   d:"Your daily essentials for a fresh & clean feeling.",
   ar:"أساسياتك اليومية لإحساس بالنظافة والانتعاش.",
   items:[
    {n:"Vanilla Shower Gel", by:"Soul & More, 500 ml", t:"A body wash with a warm vanilla scent.", ar:"شاور جل برائحة الفانيليا الدافئة.", at:[.475,.42,.44]},
    {n:"Exfoliating Glove", by:"Soap & Glory", t:"Wear it in the shower to scrub away dry skin.", ar:"البسها أثناء الاستحمام لإزالة الجلد الجاف.", at:[.205,.46,.40]},
    {n:"Face Cleanser", by:"KOLAGRA, 200 ml", t:"A daily face wash with vitamin B3 for oily and combination skin.", ar:"غسول يومي للوجه بفيتامين B3 للبشرة الدهنية والمختلطة.", at:[.645,.45,.42]},
    {n:"Cherry Deodorant", by:"Telofill, 60 ml", t:"An antiperspirant roll-on with a cherry scent.", ar:"رول أون مضاد للتعرق برائحة الكرز.", at:[.835,.47,.33]}],
   use:[["Wash your face with the face cleanser, then rinse.","In the shower, put the vanilla shower gel on the wet glove and scrub your body gently.","Dry your skin, then roll on the deodorant."],
        ["اغسل وجهك بغسول الوجه ثم اشطفه.","أثناء الاستحمام، ضع شاور جل الفانيليا على الليفة المبللة وافرك جسمك بلطف.","جفف بشرتك، ثم ضع مزيل العرق."]],
   skin:["The face cleanser is made for oily and combination skin. The shower gel and the deodorant are scented.","غسول الوجه مخصص للبشرة الدهنية والمختلطة. الشاور جل ومزيل العرق لهما رائحة."]},

  {slug:"complete-care-box", n:"The Complete Care Box", p:1560,
   d:"Your complete daily care routine for clean, soft, hydrated and refreshed skin.",
   ar:"روتين عناية يومي متكامل لبشرة نظيفة وناعمة ومرطبة ومنتعشة.",
   items:[
    {n:"Vaseline Aloe Soothe Body Lotion", by:"Vaseline Intensive Care", t:"A light body lotion with aloe for dry skin.", ar:"لوشن خفيف للجسم بالألوفيرا للبشرة الجافة.", at:[.245,.42,.46]},
    {n:"KOLAGRA B3 Oily Skin Cleanser", by:"KOLAGRA, 200 ml", t:"A daily face wash with vitamin B3 for oily and combination skin.", ar:"غسول يومي للوجه بفيتامين B3 للبشرة الدهنية والمختلطة.", at:[.47,.50,.42]},
    {n:"Beesline Roll-On Deodorant", by:"Beesline", t:"A roll-on deodorant with no fragrance.", ar:"مزيل عرق رول أون بدون عطر.", at:[.645,.54,.34]},
    {n:"Telofill Body Wash & Shower", by:"Telofill", t:"A body wash for every day.", ar:"غسول للجسم للاستخدام اليومي.", at:[.80,.45,.40]}],
   use:[["Wash your face with the KOLAGRA cleanser, then rinse.","Shower with the Telofill body wash.","Smooth the Vaseline lotion on clean skin.","Roll on the Beesline deodorant."],
        ["اغسل وجهك بغسول KOLAGRA ثم اشطفه.","استحم بغسول الجسم Telofill.","وزّع لوشن Vaseline على بشرة نظيفة.","ضع مزيل العرق Beesline."]],
   skin:["The body lotion is made for dry skin, and the face cleanser for oily and combination skin. The deodorant has no fragrance.","لوشن الجسم مخصص للبشرة الجافة، وغسول الوجه للبشرة الدهنية والمختلطة. مزيل العرق بدون عطر."]},

  {slug:"soft-smooth-box", n:"Soft & Smooth Box", p:865,
   d:"Your everyday essentials for soft, smooth skin and a refreshing cherry scent.",
   ar:"أساسياتك اليومية لبشرة ناعمة وملساء ورائحة كرز منعشة.",
   items:[
    {n:"EVA Gold Spell Hand Cream", by:"EVA Skin Care Senses", t:"A scented hand cream that softens dry hands.", ar:"كريم يدين معطر ينعّم اليدين الجافتين.", at:[.235,.55,.42]},
    {n:"SHAAN Urea 10 Cream", by:"SHAAN, 200 g", t:"A body cream with 10% urea and ceramides for dry, rough skin.", ar:"كريم للجسم بيوريا 10% وسيراميد للبشرة الجافة والخشنة.", at:[.44,.42,.46]},
    {n:"MOOD Cherry Burst Body Splash", by:"MOOD", t:"A light cherry scent to spray after your shower.", ar:"رائحة كرز خفيفة ترشها بعد الاستحمام.", at:[.735,.42,.48]}],
   use:[["Smooth the SHAAN cream on clean, dry skin, most of all on rough areas. Do not use it on broken skin.","Use the EVA hand cream whenever your hands feel dry.","Spray the MOOD body splash to finish."],
        ["وزّع كريم SHAAN على بشرة نظيفة وجافة، خاصة على المناطق الخشنة. لا تستخدمه على جلد مجروح.","استخدم كريم اليدين EVA كلما شعرت بجفاف يديك.","رش بودي سبلاش MOOD في النهاية."]],
   skin:["The urea cream is made for dry, rough skin on the body. The hand cream and the body splash are scented.","كريم اليوريا مخصص لبشرة الجسم الجافة والخشنة. كريم اليدين والبودي سبلاش لهما رائحة."]},

  {slug:"coconut-comfort-box", n:"Coconut Comfort Box", p:937,
   d:"Your daily essentials for soft, hydrated skin and a sweet coconut scent.",
   ar:"أساسياتك اليومية لبشرة ناعمة ومرطبة ورائحة جوز هند حلوة.",
   items:[
    {n:"SHAAN Fragrance-Free Body Milk", by:"SHAAN, 300 ml", t:"A body lotion with ceramides, hyaluronic acid and shea butter for dry skin.", ar:"لوشن للجسم بالسيراميد وحمض الهيالورونيك وزبدة الشيا للبشرة الجافة.", at:[.30,.46,.44]},
    {n:"Coconut & Vanilla Body Mist", by:"Soul & More Coco, 150 ml", t:"A sweet mist that smells of coconut and vanilla.", ar:"بودي ميست حلو برائحة جوز الهند والفانيليا.", at:[.51,.50,.36]},
    {n:"Telofill Hand Cream", by:"Telofill, 50 g", t:"A hand cream with ceramides and panthenol for dry hands.", ar:"كريم يدين بالسيراميد والبانثينول لليدين الجافتين.", at:[.72,.50,.34]}],
   use:[["After your shower, smooth the SHAAN body milk on clean, dry skin.","Spray the coconut and vanilla body mist.","Use the Telofill hand cream whenever your hands feel dry."],
        ["بعد الاستحمام، وزّع بودي ميلك SHAAN على بشرة نظيفة وجافة.","رش البودي ميست برائحة جوز الهند والفانيليا.","استخدم كريم اليدين Telofill كلما شعرت بجفاف يديك."]],
   skin:["The body milk is made for dry to very dry skin and has no fragrance. The body mist is scented.","البودي ميلك مخصص للبشرة الجافة إلى شديدة الجفاف وبدون عطر. البودي ميست له رائحة."]}
];
/* --------------------------------------------------- */

const GOV = [["Cairo","القاهرة"],["Giza","الجيزة"],["Alexandria","الإسكندرية"],["Aswan","أسوان"],["Assiut","أسيوط"],["Beheira","البحيرة"],["Beni Suef","بني سويف"],["Dakahlia","الدقهلية"],["Damietta","دمياط"],["Fayoum","الفيوم"],["Gharbia","الغربية"],["Ismailia","الإسماعيلية"],["Kafr El Sheikh","كفر الشيخ"],["Luxor","الأقصر"],["Matrouh","مطروح"],["Minya","المنيا"],["Monufia","المنوفية"],["New Valley","الوادي الجديد"],["North Sinai","شمال سيناء"],["Port Said","بورسعيد"],["Qalyubia","القليوبية"],["Qena","قنا"],["Red Sea","البحر الأحمر"],["Sharqia","الشرقية"],["Sohag","سوهاج"],["South Sinai","جنوب سيناء"],["Suez","السويس"]];

/* Arabic for the fixed text. The English is in the pages themselves. */
const AR = {
 ann:"نوصّل إلى أي مكان في مصر",skip:"انتقل إلى المحتوى",menu:"القائمة",search:"بحث",close:"إغلاق",
 nHome:"الرئيسية",nShop:"المنتجات",nAbout:"من نحن",nHow:"طريقة الطلب",nFaq:"أسئلة",
 tagline:"له ولها",sub:"جرعتك اليومية من العناية بنفسك. منتجات للبشرة والشعر والجسم، اخترناها لك بعناية.",shopNow:"تسوّق الآن",products:"منتجاتنا",hint:"اضغط على البوكس لترى ما بداخله.",
 aboutH:"لروتينك اليومي",aboutP:"بدأت <bdi>Mellow Care</bdi> بفكرة بسيطة: العناية بالنفس يجب أن تكون سهلة وشخصية. نختار منتجات للبشرة والشعر والجسم تناسبه وتناسبها، ليستمتع الجميع بلحظة هدوء كل يوم.",
 howH:"طريقة الطلب",s1h:"اختر",s1p:"أضف البوكسات التي تعجبك إلى السلة.",s2h:"أرسل على واتساب",s2p:"اكتب بياناتك في صفحة إتمام الطلب. نجهّز لك الرسالة، وأنت تضغط إرسال.",s3h:"استلم طلبك",s3p:"نؤكد طلبك ونوصّله إلى أي مكان في مصر.",
 faqH:"أسئلة",q1:"أين توصّلون؟",a1:"إلى أي مكان في مصر.",q2:"كم تكلفة التوصيل؟",a2:"التوصيل غير محسوب في إجمالي السلة. نخبرك بالتكلفة على واتساب عند تأكيد الطلب.",q3:"كيف أدفع؟",a3:"لا يوجد دفع على الموقع. نتفق معك على طريقة الدفع على واتساب عند تأكيد الطلب.",q4:"هل يمكنني الطلب من إنستجرام؟",a4:"نعم. أضف البوكسات إلى السلة، واكتب بياناتك في صفحة إتمام الطلب، واضغط «نسخ رسالة الطلب»، ثم الصقها في محادثتنا على إنستجرام.",q5:"أي بوكس يناسب بشرتي؟",a5:"افتح صفحة أي بوكس لترى كل المنتجات بداخله ونوع البشرة المناسب لها. إذا كانت بشرتك حساسة أو لديك حساسية من أي مكوّن، راسلنا قبل الطلب.",askP:"لديك سؤال آخر؟",askB:"اسألنا على واتساب",
 fp:"عناية يومية للبشرة والجسم، له ولها.",fBoxes:"البوكسات",fHelp:"مساعدة",fTalk:"تواصل معنا",wa:"واتساب",ig:"إنستجرام",
 yourCart:"سلتك",empty:"سلتك فارغة.",seeP:"شاهد منتجاتنا",total:"الإجمالي",noDel:"التوصيل غير محسوب. نخبرك بالتكلفة عند تأكيد الطلب.",checkout:"إتمام الطلب",
 like:"قد يعجبك أيضًا",
 details:"بياناتك",order:"طلبك",fName:"الاسم",fPhone:"رقم الموبايل",fGov:"المحافظة",fAddr:"العنوان",fNote:"ملاحظة لنا (اختياري)",send:"أرسل الطلب على واتساب",sendP:"سيفتح واتساب وطلبك مكتوب. اضغط إرسال هناك لإتمام الطلب.",copy:"نسخ رسالة الطلب",openIg:"افتح محادثة إنستجرام",clear:"أرسلته، أفرغ السلة"};

/* Text that the script writes itself */
const TXT = {
 en:{i:0,cur:"EGP",add:"Add to cart",now:"Buy now",less:"Remove one",plus:"Add one",ask:"Ask about this box",share:"Share this box",copied:"Link copied",cart:"Cart",inCart:(n)=>n+(n===1?" item":" items")+" in your cart",pick:"Choose your governorate",home:"Home",
  inside:"What's inside",whole:"The whole box",how:"How to use it",skin:"Which skin is it for?",safe:"Read the label on each product before you use it. Stop if your skin feels irritated. If you have an allergy or sensitive skin, message us before you order.",dp:"Delivery and payment",
  f1:"We deliver anywhere in Egypt.",f2:"We tell you the delivery cost on WhatsApp when we confirm your order.",f3:"You don't pay on this website. We agree on the payment method on WhatsApp.",
  find:"Search for a box or a product",none:(q)=>"Nothing found for “"+q+"”. Try a word like cream or cherry.",has:"Includes",
  eName:"Write your name.",ePhone:"Write an Egyptian mobile number with 11 digits, like 01012345678.",eGov:"Choose your governorate.",eAddr:"Write your street, building and apartment.",
  dW:"Press Send in WhatsApp to finish",dWp:"If WhatsApp did not open, tap Send order again, or copy the message and send it on Instagram.",dC:"Order message copied",dCp:"Now paste it in our Instagram chat and send it.",dX:"The message could not be copied",dXp:"Use Send order on WhatsApp instead.",
  hi:"Hi Mellow Care, I want to order:",tot:"Total",nodel:"delivery not included",name:"Name",phone:"Phone",gov:"Governorate",addr:"Address",note:"Note",q:"Hi Mellow Care, I have a question.",qBox:(n)=>"Hi Mellow Care, I have a question about "+n+"."},
 ar:{i:1,cur:"جنيه",add:"أضف للسلة",now:"اشترِ الآن",less:"أزل واحدًا",plus:"أضف واحدًا",ask:"اسأل عن هذا البوكس",share:"شارك هذا البوكس",copied:"تم نسخ الرابط",cart:"السلة",inCart:(n)=>"عدد المنتجات في السلة: "+n,pick:"اختر المحافظة",home:"الرئيسية",
  inside:"ماذا بداخله",whole:"البوكس كاملًا",how:"طريقة الاستخدام",skin:"لأي بشرة؟",safe:"اقرأ الملصق على كل منتج قبل استخدامه، وتوقف إذا شعرت بتهيج. إذا كانت لديك حساسية أو بشرة حساسة، راسلنا قبل الطلب.",dp:"التوصيل والدفع",
  f1:"نوصّل إلى أي مكان في مصر.",f2:"نخبرك بتكلفة التوصيل على واتساب عند تأكيد الطلب.",f3:"لا يوجد دفع على الموقع. نتفق على طريقة الدفع على واتساب.",
  find:"ابحث عن بوكس أو منتج",none:(q)=>"لا توجد نتائج عن «"+q+"». جرّب كلمة مثل كريم أو كرز.",has:"يحتوي على",
  eName:"اكتب اسمك.",ePhone:"اكتب رقم موبايل مصري من 11 رقمًا، مثل 01012345678.",eGov:"اختر المحافظة.",eAddr:"اكتب الشارع ورقم المبنى والشقة.",
  dW:"اضغط إرسال في واتساب لإتمام الطلب",dWp:"إذا لم يفتح واتساب، اضغط «أرسل الطلب» مرة أخرى، أو انسخ الرسالة وأرسلها على إنستجرام.",dC:"تم نسخ رسالة الطلب",dCp:"الصقها الآن في محادثتنا على إنستجرام وأرسلها.",dX:"تعذّر نسخ الرسالة",dXp:"استخدم «أرسل الطلب على واتساب» بدلًا من ذلك.",
  hi:"مرحبًا Mellow Care، أريد أن أطلب:",tot:"الإجمالي",nodel:"بدون التوصيل",name:"الاسم",phone:"الموبايل",gov:"المحافظة",addr:"العنوان",note:"ملاحظة",q:"مرحبًا Mellow Care، لدي سؤال.",qBox:(n)=>"مرحبًا Mellow Care، لدي سؤال عن "+n+"."}
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa = (text) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
const read = (store, key) => { try { return JSON.parse(window[store].getItem(key)); } catch (e) { return null; } };
const write = (store, key, v) => { try { window[store].setItem(key, JSON.stringify(v)); } catch (e) {} };
const page = (p) => p.slug + ".html";
const pic = (p) => "images/" + p.slug + ".jpg";
const big = (p) => "images/" + p.slug + "-large.jpg";

let lang = "en", t = TXT.en;
const money = (n) => n.toLocaleString("en-US") + " " + t.cur;
const say = (text) => { $("live").textContent = ""; setTimeout(() => { $("live").textContent = text; }, 60); };
const line = (p) => esc(lang === "ar" && p.ar ? p.ar : p.d || p.t);

/* ---------- Cart: saved in this browser, so a refresh does not lose it ---------- */
const KEY = "mellowcare-cart";
function loadCart() {
  const saved = read("localStorage", KEY) || {}, out = {};
  products.forEach((p) => { const q = saved[p.n]; if (Number.isInteger(q) && q > 0) out[p.n] = Math.min(q, 99); });
  return out;
}
let cart = loadCart();
const sums = () => products.reduce((a, p) => { const q = cart[p.n] || 0; return {n: a.n + q, t: a.t + q * p.p}; }, {n: 0, t: 0});
function change(name, by) {
  const q = Math.max(0, Math.min(99, (cart[name] || 0) + by));
  if (q) cart[name] = q; else delete cart[name];
  write("localStorage", KEY, cart);
  if ($("done")) $("done").hidden = true;
  draw();
  $("cnt").classList.remove("bump"); void $("cnt").offsetWidth; $("cnt").classList.add("bump");
  say(name + ": " + q + ". " + t.inCart(sums().n));
}

/* ---------- Pieces ---------- */
const stepper = (n, q, attr) => '<div class="step"><button type="button" ' + attr + '="-1" data-n="' + esc(n) + '" aria-label="' + t.less + ": " + esc(n) + '">&minus;</button><span>' + q + '</span><button type="button" ' + attr + '="1" data-n="' + esc(n) + '" aria-label="' + t.plus + ": " + esc(n) + '">+</button></div>';
const card = (p, lazy) => '<a class="card" href="' + page(p) + '"><span class="pic"><img src="' + pic(p) + '" width="900" height="900" alt=""' + (lazy ? ' loading="lazy"' : "") + '></span><h3><bdi>' + esc(p.n) + '</bdi></h3><span class="price">' + money(p.p) + "</span></a>";
const row = (p) => '<div class="row"><a class="ri" href="' + page(p) + '" tabindex="-1" aria-hidden="true"><img src="' + pic(p) + '" width="76" height="76" alt=""></a><a class="rn" href="' + page(p) + '"><bdi>' + esc(p.n) + "</bdi></a><div class=\"rb\">" + stepper(p.n, cart[p.n], "data-by") + '<span class="lt">' + money(p.p * cart[p.n]) + "</span></div></div>";
const crop = (at) => "--x:" + at[0] + ";--y:" + at[1] + ";--s:" + (1 / at[2]).toFixed(3);
const fold = (title, body, open) => "<details" + (open ? " open" : "") + "><summary>" + title + '</summary><div class="a">' + body + "</div></details>";
const ICON = {
  van:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h12v10.5H2zM14 9.5h4l4 3.5v3.5h-8z"/><circle cx="6.5" cy="17.5" r="2" fill="#F4F0E7"/><circle cx="17.5" cy="17.5" r="2" fill="#F4F0E7"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 4.5h16V16h-8.5L7 20v-4H4z"/><path d="M8 8.5h8M8 12h5"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4" stroke-linecap="round"/></svg>'
};

/* ---------- Product page ---------- */
const here = products.find((p) => p.slug === document.body.dataset.product);
let qty = 1, look = 0;
function drawProduct() {
  const p = here, thumb = (at) => '<img class="zoom" src="' + pic(p) + '" width="900" height="900" alt="" style="' + (at ? crop(at) : "") + '">';
  $("product").innerHTML =
    '<nav class="crumb" aria-label="' + t.home + '"><a href="index.html">' + t.home + '</a><span aria-hidden="true">/</span><bdi aria-current="page">' + esc(p.n) + "</bdi></nav>" +
    '<div class="pd"><div class="gal"><button class="stage" id="stage" type="button"><img class="zoom" id="big" src="' + big(p) + '" srcset="' + pic(p) + " 900w, " + big(p) + ' 1254w" sizes="(max-width:860px) 100vw, 580px" width="1254" height="1254" fetchpriority="high" alt="' + esc(p.n + ": " + p.items.map((i) => i.n).join(", ")) + '"><span class="cap" id="cap" hidden></span></button>' +
    '<div class="thumbs"><button type="button" data-look="0" aria-label="' + t.whole + '">' + thumb() + "</button>" + p.items.map((i, k) => '<button type="button" data-look="' + (k + 1) + '" aria-label="' + esc(i.n) + '">' + thumb(i.at) + "</button>").join("") + "</div></div>" +
    '<div class="info"><h1><bdi>' + esc(p.n) + '</bdi></h1><span class="price">' + money(p.p) + '</span><p class="desc">' + line(p) + "</p>" +
    '<div class="buy" id="buy"><div id="qty">' + stepper(p.n, qty, "data-q") + '</div><button class="btn" type="button" data-add>' + t.add + '</button></div><button class="btn wide quiet" id="now" type="button">' + t.now + "</button>" +
    '<ul class="facts"><li>' + ICON.van + "<span>" + t.f1 + "</span></li><li>" + ICON.chat + "<span>" + t.f2 + "</span></li><li>" + ICON.card + "<span>" + t.f3 + "</span></li></ul>" +
    "<h2>" + t.inside + '</h2><ul class="inside">' + p.items.map((i, k) => '<li><button type="button" data-look="' + (k + 1) + '" data-up><span class="th">' + thumb(i.at) + "</span><span><strong><bdi>" + esc(i.n) + '</bdi></strong><span class="by"><bdi>' + esc(i.by) + '</bdi></span><span class="tx">' + line(i) + "</span></span></button></li>").join("") + "</ul>" +
    '<div class="folds">' + fold(t.how, '<ol class="use">' + p.use[t.i].map((s) => "<li><span>" + esc(s) + "</span></li>").join("") + "</ol><p>" + t.safe + "</p>") + fold(t.skin, "<p>" + esc(p.skin[t.i]) + "</p>") + "</div>" +
    '<div class="more"><a class="link" target="_blank" rel="noopener" href="' + esc(wa(t.qBox(p.n))) + '">' + t.ask + '</a><button class="link" type="button" id="share">' + t.share + "</button></div></div></div>";
  $("likes").innerHTML = products.filter((x) => x !== p).slice(0, 3).map((x) => card(x, true)).join("");
  $("barP").textContent = money(p.p); $("barB").textContent = t.add;
  zoomTo(look);
  if (watch) { watch.disconnect(); watch.observe($("buy")); }
}
/* 0 is the whole box, 1 and up are the products inside */
function zoomTo(k) {
  const n = here.items.length + 1; look = ((k % n) + n) % n;
  const i = here.items[look - 1];
  $("big").style.cssText = i ? crop(i.at) : "";
  $("stage").classList.toggle("in", !!i);
  $("cap").hidden = !i; $("cap").innerHTML = i ? "<bdi>" + esc(i.n) + "</bdi>" : "";
  document.querySelectorAll(".thumbs [data-look]").forEach((b) => b.setAttribute("aria-pressed", Number(b.dataset.look) === look));
}
const watch = here && "IntersectionObserver" in window ? new IntersectionObserver((e) => { $("buybar").classList.toggle("on", !e[0].isIntersecting); }) : null;
async function share() {
  const url = location.href.split(/[?#]/)[0], b = $("share");
  if (navigator.share) { try { await navigator.share({title: here.n + " | Mellow Care", url}); } catch (e) {} return; }
  if (await copyText(url)) { b.textContent = t.copied; setTimeout(() => { b.textContent = t.share; }, 1800); }
}
if (here) {
  let x0 = null, swiped = false;
  const box = $("product");
  box.addEventListener("touchstart", (e) => { x0 = e.target.closest("#stage") && e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null; swiped = false; }, {passive: true});
  box.addEventListener("touchend", (e) => {
    if (!x0) return;
    const dx = e.changedTouches[0].clientX - x0[0], dy = e.changedTouches[0].clientY - x0[1]; x0 = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = true; zoomTo(look + ((dx < 0) === (lang !== "ar") ? 1 : -1)); }
  });
  /* Tap a product in the photo to see it close, tap again to see the whole box */
  box.addEventListener("click", (e) => {
    const st = e.target.closest("#stage"), lk = e.target.closest("[data-look]"), q = e.target.closest("[data-q]");
    if (st) {
      if (swiped) { swiped = false; return; }
      if (look) return zoomTo(0);
      if (!e.detail) return zoomTo(1);
      const r = st.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const near = here.items.map((i, k) => [Math.hypot(i.at[0] - px, (i.at[1] - py) * .45), k + 1]).sort((a, b) => a[0] - b[0])[0];
      return zoomTo(near[1]);
    }
    if (lk) {
      zoomTo(Number(lk.dataset.look));
      if ("up" in lk.dataset && $("stage").getBoundingClientRect().top < 60) $("stage").scrollIntoView({block: "center"});
    }
    if (q) {
      qty = Math.max(1, Math.min(99, qty + Number(q.dataset.q)));
      const by = q.dataset.q; $("qty").innerHTML = stepper(here.n, qty, "data-q"); $("qty").querySelector('[data-q="' + by + '"]').focus({preventScroll: true});
    }
    if (e.target.closest("#now")) { const need = qty - (cart[here.n] || 0); if (need > 0) change(here.n, need); location.href = "checkout.html"; }
    if (e.target.closest("#share")) share();
  });
}

/* ---------- Drawing ---------- */
/* Updates the cart in place, and keeps the keyboard focus where it was */
function draw() {
  const s = sums(), f = document.activeElement, was = f && f.dataset && f.dataset.by ? {n: f.dataset.n, by: f.dataset.by, box: f.closest("[data-rows]")} : null;
  $("cnt").textContent = s.n; $("cnt").hidden = !s.n;
  $("cartBtn").setAttribute("aria-label", t.cart + ". " + t.inCart(s.n));
  const rows = products.filter((p) => cart[p.n]).map(row).join("");
  document.querySelectorAll("[data-rows]").forEach((el) => { el.innerHTML = rows; });
  document.querySelectorAll("[data-tot]").forEach((el) => { el.textContent = money(s.t); });
  document.querySelectorAll("[data-empty]").forEach((el) => { el.hidden = s.n > 0; });
  document.querySelectorAll("[data-full]").forEach((el) => { el.hidden = !s.n; });
  if (was && was.box) {
    const again = [...was.box.querySelectorAll("[data-by]")].filter((b) => b.dataset.n === was.n);
    (again.find((b) => b.dataset.by === was.by) || was.box.querySelector("[data-by]") || document.querySelector("dialog[open] .x") || document.body).focus({preventScroll: true});
  }
}
/* Search in names, products inside and descriptions, in both languages */
const plain = (s) => s.toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
function find() {
  const q = $("q").value.trim(), words = plain(q).split(/\s+/).filter(Boolean), hit = (s) => words.every((w) => plain(s).includes(w));
  const out = products.map((p) => {
    const inn = words.length ? p.items.filter((i) => hit([i.n, i.by, i.t, i.ar].join(" "))) : [];
    return inn.length || hit([p.n, p.d, p.ar].concat(p.items.map((i) => i.n + " " + i.by)).join(" ")) ? [p, inn] : null;
  }).filter(Boolean);
  $("res").innerHTML = out.map(([p, inn]) => '<a href="' + page(p) + '"><img src="' + pic(p) + '" width="68" height="68" alt=""><span><strong><bdi>' + esc(p.n) + "</bdi></strong>" + (inn.length ? "<small>" + t.has + " <bdi>" + inn.map((i) => esc(i.n)).join(", ") + "</bdi></small>" : "") + '</span><span class="m">' + money(p.p) + "</span></a>").join("") || "<p>" + esc(t.none(q)) + "</p>";
}

/* ---------- Windows. The phone's Back button closes them ---------- */
const WIN = {cart: "cartDlg", menu: "menuDlg", search: "searchDlg"};
let view = "";
function show(next) {
  view = WIN[next] ? next : "";
  Object.keys(WIN).forEach((k) => { const d = $(WIN[k]); if (k !== view && d.open) d.close(); });
  if (view && !$(WIN[view]).open) { $(WIN[view]).showModal(); if (view === "search") { find(); $("q").focus(); } }
}
const hash = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ""; } };
function go(next) {
  try { history.pushState({mc: 1}, "", "#" + next); } catch (e) {}
  show(next);
}
function shut(then) {
  if (!view) return;
  let mine = false;
  try { mine = !!(history.state && history.state.mc) && hash() === view; } catch (e) {}
  if (mine) { history.back(); setTimeout(() => { if (view && hash() !== view) show(""); }, 250); }
  else { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} show(""); }
  if (then) setTimeout(then, 60);
}
addEventListener("popstate", () => show(hash()));
document.querySelectorAll("dialog").forEach((d) => {
  d.addEventListener("cancel", (e) => { e.preventDefault(); shut(); });
  d.addEventListener("click", (e) => { if (e.target === d) shut(); });
});
document.addEventListener("click", (e) => {
  const by = e.target.closest("[data-by]"), to = e.target.closest("[data-go]"), a = e.target.closest("#menuDlg a[href*='#']");
  if (by) return change(by.dataset.n, Number(by.dataset.by));
  if (to) return go(to.dataset.go);
  if (e.target.closest("[data-add]")) { change(here.n, qty); return go("cart"); }
  if (e.target.closest("[data-close]")) return shut();
  /* A menu link to a part of this same page: close the menu first, then move there */
  if (a && a.getAttribute("href")[0] === "#") { e.preventDefault(); const id = a.getAttribute("href").slice(1); shut(() => setTimeout(() => $(id).scrollIntoView(), 80)); }
});
$("q").addEventListener("input", find);
$("sform").addEventListener("submit", (e) => { e.preventDefault(); const a = $("res").querySelector("a"); if (a) location.href = a.href; });

/* ---------- Checkout ---------- */
/* Returns an Egyptian mobile number as 01XXXXXXXXX, or "" if it is not valid.
   Accepts Arabic digits, spaces, dashes and the +20 country code. */
function cleanPhone(v) {
  const s = v.replace(/[\u0660-\u0669]/g, (d) => d.charCodeAt(0) - 0x0660).replace(/[\u06F0-\u06F9]/g, (d) => d.charCodeAt(0) - 0x06F0)
    .replace(/[\s\-().\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/^(\+20|0020|20(?=1))0?/, "0");
  return /^01[0125]\d{8}$/.test(s) ? s : "";
}
const FIELDS = {cn: ["eName", (v) => v], cp: ["ePhone", cleanPhone], cg: ["eGov", (v) => v], ca: ["eAddr", (v) => v]};
function mark(id) {
  const bad = !FIELDS[id][1]($(id).value.trim()), e = $(id + "E");
  e.hidden = !bad; e.textContent = bad ? t[FIELDS[id][0]] : "";
  $(id).setAttribute("aria-invalid", bad);
  return !bad;
}
/* The finished message, or "" when a detail is missing */
function order() {
  const bad = Object.keys(FIELDS).filter((id) => !mark(id));
  if (bad.length) { $("done").hidden = true; $(bad[0]).focus(); return ""; }
  const v = (id) => $(id).value.trim(), g = GOV.find((x) => x[0] === v("cg"));
  const lines = [t.hi].concat(products.filter((p) => cart[p.n]).map((p) => cart[p.n] + " x " + p.n + " = " + money(cart[p.n] * p.p)),
    [t.tot + ": " + money(sums().t) + " (" + t.nodel + ")", "", t.name + ": " + v("cn"), t.phone + ": " + cleanPhone(v("cp")), t.gov + ": " + g[t.i], t.addr + ": " + v("ca")]);
  if (v("co")) lines.push(t.note + ": " + v("co"));
  return lines.join("\n");
}
let doneKey = "";
function finish(key) {
  doneKey = key; $("doneH").textContent = t[key]; $("doneP").textContent = t[key + "p"];
  $("done").hidden = false; $("done").focus({preventScroll: true}); $("done").scrollIntoView({block: "nearest"});
}
/* Only says "copied" when the copy really worked */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  const o = $("tmp"); o.value = text; o.select();
  try { return document.execCommand("copy"); } catch (e) { return false; }
}
const DKEY = "mellowcare-details", IDS = ["cn", "cp", "cg", "ca", "co"], paying = !!$("form");
if (paying) {
  $("send").addEventListener("click", (e) => {
    const text = order();
    if (!text) return e.preventDefault();
    $("send").href = wa(text);
    finish("dW");
  });
  $("send").addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); $("send").click(); } });
  $("form").addEventListener("submit", (e) => { e.preventDefault(); $("send").click(); });
  $("copy").addEventListener("click", async () => { const text = order(); if (text) finish(await copyText(text) ? "dC" : "dX"); });
  $("clear").addEventListener("click", () => { cart = {}; write("localStorage", KEY, cart); $("done").hidden = true; draw(); scrollTo(0, 0); });
  /* The details stay until this tab is closed, in case the page reloads when WhatsApp opens */
  IDS.forEach((id) => $(id).addEventListener("input", () => {
    write("sessionStorage", DKEY, Object.fromEntries(IDS.map((i) => [i, $(i).value])));
    $("done").hidden = true;
    if ($(id).getAttribute("aria-invalid") === "true") mark(id);
  }));
}

/* Show the same cart in two open tabs, and after the Back button */
function fresh() { cart = loadCart(); if (paying) $("done").hidden = true; draw(); }
addEventListener("storage", (e) => { if (e.key === KEY) fresh(); });
addEventListener("pageshow", (e) => { if (e.persisted) { fresh(); show(hash()); } });

/* ---------- Language ---------- */
const fixed = [...document.querySelectorAll("[data-t]")].map((el) => [el, el.dataset.t, el.innerHTML]);
const named = [...document.querySelectorAll("[data-l]")].map((el) => [el, el.dataset.l, el.getAttribute("aria-label")]);
function setLang(next, save) {
  lang = next; t = TXT[lang];
  document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  if (lang === "ar" && !$("arFont")) document.head.insertAdjacentHTML("beforeend", '<link id="arFont" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Markazi+Text:wght@500;600&family=Tajawal:wght@400;500&display=swap">');
  fixed.forEach(([el, key, en]) => { el.innerHTML = lang === "ar" ? AR[key] : en; });
  named.forEach(([el, key, en]) => { el.setAttribute("aria-label", lang === "ar" ? AR[key] : en); });
  document.querySelectorAll(".lang").forEach((b) => { b.textContent = lang === "ar" ? "English" : "عربي"; b.lang = lang === "ar" ? "en" : "ar"; });
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = wa(t.q); });
  $("q").placeholder = t.find; $("q").setAttribute("aria-label", t.find);
  if ($("grid")) $("grid").innerHTML = products.map((p) => card(p)).join("");
  if (here) drawProduct();
  if (paying) {
    const g = $("cg").value;
    $("cg").innerHTML = '<option value="">' + t.pick + "</option>" + GOV.map((x) => '<option value="' + x[0] + '">' + x[t.i] + "</option>").join("");
    $("cg").value = g;
    Object.keys(FIELDS).forEach((id) => { if ($(id).getAttribute("aria-invalid") === "true") mark(id); });
    if (!$("done").hidden) finish(doneKey);
  }
  draw();
  if (view === "search") find();
  if (save) write("localStorage", "mellowcare-lang", lang);
}
document.querySelectorAll(".lang").forEach((b) => b.addEventListener("click", () => setLang(lang === "ar" ? "en" : "ar", true)));

const asked = new URLSearchParams(location.search).get("lang");
setLang((asked || read("localStorage", "mellowcare-lang")) === "ar" ? "ar" : "en", !!asked);
if (paying) { const kept = read("sessionStorage", DKEY) || {}; IDS.forEach((id) => { if (typeof kept[id] === "string") $(id).value = kept[id]; }); }
$("yr").textContent = new Date().getFullYear();
document.documentElement.classList.remove("wait");
show(hash());
