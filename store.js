/* ---------- CHANGE THESE WHEN YOU NEED TO ---------- */
const WHATSAPP = "201080011966";

/* One block for each box.
   slug  = the page name and the photo name: fresh-clean-box.html and images/fresh-clean-box.jpg
   n = name, p = price, d = description, ar = description in Arabic
   items = what is inside. by = brand and size, t = one line about it, ar = the same line in Arabic,
           at = where it is in the photo (left, top, how wide), used for the close-up
           k = its kind, used in the Find your box table
   has  = the short list under the price (English, then Arabic)
   want = the need this box answers, use = how to use it, skin = who it suits (English, then Arabic) */
const products = [
  {slug:"fresh-clean-box", n:"Fresh & Clean Box", p:799,
   d:"Your daily essentials for a fresh & clean feeling.",
   ar:"أساسياتك اليومية لإحساس بالنظافة والانتعاش.",
   items:[
    {n:"Vanilla Shower Gel", k:"wash", by:"Soul & More, 500 ml", t:"A body wash with a warm vanilla scent.", ar:"شاور جل برائحة الفانيليا الدافئة.", at:[.475,.42,.44]},
    {n:"Exfoliating Glove", k:"glove", by:"Soap & Glory", t:"A scrub glove to wear in the shower and rub away dry skin.", ar:"ليفة تقشير تُلبس في اليد أثناء الاستحمام لإزالة الجلد الجاف.", at:[.205,.46,.52]},
    {n:"Face Cleanser", k:"face", by:"KOLAGRA, 200 ml", t:"A daily face wash with vitamin B3 for oily and combination skin.", ar:"غسول يومي للوجه بفيتامين B3 للبشرة الدهنية والمختلطة.", at:[.645,.45,.42]},
    {n:"Cherry Deodorant", k:"deo", by:"Telofill, 60 ml", t:"An antiperspirant roll-on with a cherry scent.", ar:"مزيل عرق رول أون مضاد للتعرق برائحة الكرز.", at:[.835,.47,.33]}],
   has:["Vanilla shower gel, exfoliating glove, face wash and cherry deodorant.","شاور جل بالفانيليا، وليفة تقشير، وغسول للوجه، ومزيل عرق بالكرز."],
   want:["A fresh, clean shower","انتعاش ونظافة كل يوم"],
   use:[["Wash your face with the face cleanser, then rinse.","In the shower, put the vanilla shower gel on the wet glove and scrub your body gently.","Dry your skin, then roll on the deodorant."],
        ["اغسل وجهك بغسول الوجه ثم اشطفه.","أثناء الاستحمام، ضع شاور جل الفانيليا على الليفة المبللة وافرك جسمك بلطف.","جفف بشرتك، ثم ضع مزيل العرق."]],
   skin:["The face cleanser is made for oily and combination skin. The shower gel and the deodorant are scented.","غسول الوجه مخصص للبشرة الدهنية والمختلطة. الشاور جل ومزيل العرق لهما رائحة."]},

  {slug:"complete-care-box", n:"The Complete Care Box", p:1560,
   d:"Your complete daily care routine for clean, soft, hydrated and refreshed skin.",
   ar:"روتين عناية يومي متكامل لبشرة نظيفة وناعمة ومرطبة ومنتعشة.",
   items:[
    {n:"Vaseline Aloe Soothe Body Lotion", k:"body", by:"Vaseline Intensive Care", t:"A light body lotion with aloe for dry skin.", ar:"لوشن خفيف للجسم بالألوفيرا للبشرة الجافة.", at:[.245,.42,.46]},
    {n:"KOLAGRA B3 Oily Skin Cleanser", k:"face", by:"KOLAGRA, 200 ml", t:"A daily face wash with vitamin B3 for oily and combination skin.", ar:"غسول يومي للوجه بفيتامين B3 للبشرة الدهنية والمختلطة.", at:[.47,.50,.42]},
    {n:"Beesline Roll-On Deodorant", k:"deo", by:"Beesline Natural Whitening", t:"A roll-on deodorant with no fragrance.", ar:"مزيل عرق رول أون بدون عطر.", at:[.645,.54,.34]},
    {n:"Telofill Body Wash & Shower", k:"wash", by:"Telofill", t:"A body wash for every day.", ar:"غسول للجسم للاستخدام اليومي.", at:[.80,.45,.40]}],
   has:["Vaseline body lotion, KOLAGRA face wash, Beesline deodorant and Telofill body wash.","لوشن Vaseline للجسم، وغسول KOLAGRA للوجه، ومزيل عرق Beesline، وغسول Telofill للجسم."],
   want:["One box for my whole daily routine","بوكس واحد لروتيني اليومي كله"],
   use:[["Wash your face with the KOLAGRA cleanser, then rinse.","Shower with the Telofill body wash.","Smooth the Vaseline lotion on clean skin.","Roll on the Beesline deodorant."],
        ["اغسل وجهك بغسول KOLAGRA ثم اشطفه.","استحم بغسول الجسم Telofill.","وزّع لوشن Vaseline على بشرة نظيفة.","ضع مزيل العرق Beesline."]],
   skin:["The body lotion is made for dry skin, and the face cleanser for oily and combination skin. The deodorant has no fragrance.","لوشن الجسم مخصص للبشرة الجافة، وغسول الوجه للبشرة الدهنية والمختلطة. مزيل العرق بدون عطر."]},

  {slug:"soft-smooth-box", n:"Soft & Smooth Box", p:865,
   d:"Your everyday essentials for soft, smooth skin and a refreshing cherry scent.",
   ar:"أساسياتك اليومية لبشرة ناعمة وملساء ورائحة كرز منعشة.",
   items:[
    {n:"EVA Gold Spell Hand Cream", k:"hand", by:"EVA Skin Care Senses", t:"A scented hand cream that softens dry hands.", ar:"كريم يدين معطر ينعّم اليدين الجافتين.", at:[.235,.53,.54]},
    {n:"SHAAN Urea 10 Cream", k:"body", by:"SHAAN, 200 g", t:"A body cream with 10% urea and ceramides for dry, rough skin.", ar:"كريم للجسم بيوريا 10% وسيراميد للبشرة الجافة والخشنة.", at:[.44,.42,.46]},
    {n:"MOOD Cherry Burst Body Splash", k:"mist", by:"MOOD", t:"A body splash with a light cherry scent, for after your shower.", ar:"بودي سبلاش برائحة كرز خفيفة، يُرش بعد الاستحمام.", at:[.735,.42,.48]}],
   has:["EVA hand cream, SHAAN urea body cream and MOOD cherry body splash.","كريم يدين EVA، وكريم SHAAN باليوريا للجسم، وبودي سبلاش MOOD بالكرز."],
   want:["Softer hands, and care for rough, dry skin","نعومة لليدين وعناية بالمناطق الخشنة"],
   use:[["Smooth the SHAAN cream on clean, dry skin, most of all on rough areas. Do not use it on broken skin.","Use the EVA hand cream whenever your hands feel dry.","Spray the MOOD body splash to finish."],
        ["وزّع كريم SHAAN على بشرة نظيفة وجافة، خاصة على المناطق الخشنة. لا تستخدمه على جلد مجروح.","استخدم كريم اليدين EVA كلما شعرت بجفاف يديك.","رش بودي سبلاش MOOD في النهاية."]],
   skin:["The urea cream is made for dry, rough skin on the body. The hand cream and the body splash are scented.","كريم اليوريا مخصص لبشرة الجسم الجافة والخشنة. كريم اليدين والبودي سبلاش لهما رائحة."]},

  {slug:"coconut-comfort-box", n:"Coconut Comfort Box", p:937,
   d:"Your daily essentials for soft, hydrated skin and a sweet coconut scent.",
   ar:"أساسياتك اليومية لبشرة ناعمة ومرطبة ورائحة جوز هند حلوة.",
   items:[
    {n:"SHAAN Fragrance-Free Body Milk", k:"body", by:"SHAAN, 300 ml", t:"A body lotion with ceramides, hyaluronic acid and shea butter for dry skin.", ar:"لوشن للجسم بالسيراميد وحمض الهيالورونيك وزبدة الشيا للبشرة الجافة.", at:[.30,.46,.56]},
    {n:"Coconut & Vanilla Body Mist", k:"mist", by:"Soul & More Coco, 150 ml", t:"A sweet mist that smells of coconut and vanilla.", ar:"بودي ميست حلو برائحة جوز الهند والفانيليا.", at:[.51,.50,.36]},
    {n:"Telofill Hand Cream", k:"hand", by:"Telofill, 50 g", t:"A hand cream with ceramides and panthenol for dry hands.", ar:"كريم يدين بالسيراميد والبانثينول لليدين الجافتين.", at:[.72,.50,.34]}],
   has:["SHAAN body milk, coconut and vanilla body mist, and Telofill hand cream.","بودي ميلك SHAAN، وبودي ميست بجوز الهند والفانيليا، وكريم يدين Telofill."],
   want:["Comfort for dry skin, and a coconut scent","راحة للبشرة الجافة ورائحة جوز الهند"],
   use:[["After your shower, smooth the SHAAN body milk on clean, dry skin.","Spray the coconut and vanilla body mist.","Use the Telofill hand cream whenever your hands feel dry."],
        ["بعد الاستحمام، وزّع بودي ميلك SHAAN على بشرة نظيفة وجافة.","رش البودي ميست برائحة جوز الهند والفانيليا.","استخدم كريم اليدين Telofill كلما شعرت بجفاف يديك."]],
   skin:["The body milk is made for dry to very dry skin and has no fragrance. The body mist is scented.","البودي ميلك مخصص للبشرة الجافة إلى شديدة الجفاف وبدون عطر. البودي ميست له رائحة."]}
];
/* --------------------------------------------------- */

/* Rows of the Find your box table: English, Arabic, then other words people may search for */
const KINDS = [
 ["face","Face wash","غسول وجه","facewash facial cleanser منظف"],
 ["wash","Body wash","غسول جسم","bodywash shower gel showergel soap bath شاور جل صابون استحمام"],
 ["body","Body cream or lotion","كريم أو لوشن للجسم","bodylotion bodycream milk moisturizer moisturiser moisturizing بودي لوشن كريم ميلك مرطب ترطيب"],
 ["hand","Hand cream","كريم يدين","handcream moisturizer moisturiser hands مرطب ترطيب ايد ايدين"],
 ["deo","Deodorant","مزيل عرق","antiperspirant sweat deo roll-on rollon ديودرنت رول اون"],
 ["mist","Body mist or splash","بودي سبلاش","bodymist bodysplash perfume fragrance spray عطر برفان برفيوم ميست"],
 ["glove","Exfoliating glove","ليفة تقشير","loofah scrub مقشر قفاز سكراب"]];
/* Brand names as people write them in Arabic, for search */
const BRANDS = {Vaseline:"فازلين", Beesline:"بيزلين بيز لاين", SHAAN:"شان", KOLAGRA:"كولاجرا", EVA:"ايفا", MOOD:"مود", Telofill:"تيلوفيل تلوفيل", "Soul & More":"سول اند مور", "Soap & Glory":"سوب اند جلوري"};
/* Words that fit every box, so they do not narrow the search */
const ANY = "and the a s for with of to in my me box boxes gift gifts present set him her his men man women woman mom mum mother wife husband friend و في من مع بوكس بوكسات علبة هدية هدايا رجال رجالي نساء حريمي ستات شباب بنات ماما لماما امي لامي زوجتي مراتي جوزي صاحبتي".split(" ");

const GOV = [["Cairo","القاهرة"],["Giza","الجيزة"],["Alexandria","الإسكندرية"],["Aswan","أسوان"],["Assiut","أسيوط"],["Beheira","البحيرة"],["Beni Suef","بني سويف"],["Dakahlia","الدقهلية"],["Damietta","دمياط"],["Fayoum","الفيوم"],["Gharbia","الغربية"],["Ismailia","الإسماعيلية"],["Kafr El Sheikh","كفر الشيخ"],["Luxor","الأقصر"],["Matrouh","مطروح"],["Minya","المنيا"],["Monufia","المنوفية"],["New Valley","الوادي الجديد"],["North Sinai","شمال سيناء"],["Port Said","بورسعيد"],["Qalyubia","القليوبية"],["Qena","قنا"],["Red Sea","البحر الأحمر"],["Sharqia","الشرقية"],["Sohag","سوهاج"],["South Sinai","جنوب سيناء"],["Suez","السويس"]];

/* Arabic for the fixed text. The English is in the pages themselves. */
const AR = {
 ann:"نوصّل إلى أي مكان في مصر",skip:"انتقل إلى المحتوى",menu:"القائمة",search:"بحث",close:"إغلاق",
 nHome:"الرئيسية",nShop:"المنتجات",nAbout:"من نحن",nHow:"طريقة الطلب",nFaq:"الأسئلة الشائعة",
 tagline:"له ولها",sub:"جرعتك اليومية من العناية بنفسك. منتجات للبشرة والجسم في بوكسات هدايا، اخترناها لك بعناية.",shopNow:"تسوّق البوكسات",which:"أي بوكس يناسبني؟",products:"منتجاتنا",hint:"اضغط على البوكس لترى ما بداخله.",
 aboutH:"لروتينك اليومي",aboutP:"بدأت <bdi>Mellow Care</bdi> بفكرة بسيطة: العناية بالنفس يجب أن تكون سهلة وشخصية. نختار منتجات للبشرة والجسم تناسبه وتناسبها، ليستمتع الجميع بلحظة هدوء كل يوم.",
 p1:"توصيل إلى أي مكان في مصر",p2:"اطلب على واتساب بضغطات قليلة",p3:"لا تحتاج إلى الدفع على الموقع",brands:"علامات تجارية داخل بوكساتنا",
 findH:"اختر البوكس المناسب لك",findP:"ماذا تحتاج؟",tableH:"ماذا يوجد في كل بوكس",
 howH:"طريقة الطلب",s1h:"اختر",s1p:"أضف البوكسات التي تعجبك إلى السلة.",s2h:"أرسل على واتساب",s2p:"اكتب بياناتك في صفحة إتمام الطلب. نجهّز لك الرسالة، وأنت تضغط إرسال.",s3h:"استلم طلبك",s3p:"نؤكد طلبك ونوصّله إلى أي مكان في مصر.",
 faqH:"الأسئلة الشائعة",q1:"أين توصّلون؟",a1:"إلى أي مكان في مصر.",q2:"كم تكلفة التوصيل؟",a2:"التوصيل غير محسوب في إجمالي السلة. نخبرك بالتكلفة على واتساب عند تأكيد الطلب.",q6:"متى يصل طلبي؟",a6:"نخبرك باليوم المتوقع على واتساب عند تأكيد الطلب.",q7:"ماذا يحدث لبياناتي؟",a7:"تبقى بياناتك على جهازك، ولا تصلنا إلا عندما ترسل الطلب على واتساب أو إنستجرام. نستخدمها لتأكيد طلبك وتوصيله.",q3:"كيف أدفع؟",a3:"لا يوجد دفع على الموقع. نتفق معك على طريقة الدفع على واتساب عند تأكيد الطلب.",q4:"هل يمكنني الطلب من إنستجرام؟",a4:"نعم. أضف البوكسات إلى السلة، واكتب بياناتك في صفحة إتمام الطلب، واضغط «نسخ رسالة الطلب»، ثم الصقها في محادثتنا على إنستجرام.",q5:"أي بوكس يناسب بشرتي؟",a5:"افتح صفحة أي بوكس لترى كل المنتجات بداخله ونوع البشرة المناسب لها. إذا كانت بشرتك حساسة أو لديك حساسية من أي مكوّن، راسلنا قبل الطلب.",askP:"لديك سؤال آخر؟",askB:"اسألنا على واتساب",
 fp:"عناية يومية للبشرة والجسم، له ولها.",fBoxes:"البوكسات",fHelp:"مساعدة",fTalk:"تواصل معنا",wa:"واتساب",ig:"إنستجرام",
 yourCart:"سلتك",empty:"سلتك فارغة.",seeP:"شاهد منتجاتنا",total:"الإجمالي",noDel:"التوصيل غير محسوب. نخبرك بالتكلفة عند تأكيد الطلب.",checkout:"إتمام الطلب",
 like:"قد يعجبك أيضًا",
 nextH:"ماذا يحدث بعد ذلك؟",n1:"تضغط إرسال في واتساب.",n2:"نؤكد البوكسات وتكلفة التوصيل وطريقة الدفع.",n3:"نوصّل طلبك إليك.",safeD:"تبقى بياناتك على جهازك حتى ترسل الطلب.",
 lostH:"هذه الصفحة غير موجودة",lostP:"ربما تغيّر الرابط. كل بوكساتنا موجودة في الصفحة الرئيسية.",
 details:"بياناتك",order:"طلبك",fName:"الاسم",fPhone:"رقم الموبايل",fGov:"المحافظة",fAddr:"العنوان",hAddr:"المنطقة، الشارع، رقم المبنى، الدور، الشقة",tyH:"شكرًا لك",tyP:"سنرد عليك في المحادثة لتأكيد البوكسات وتكلفة التوصيل وطريقة الدفع.",fNote:"ملاحظة لنا (اختياري)",send:"أرسل الطلب على واتساب",sendP:"سيفتح واتساب وطلبك مكتوب. اضغط إرسال هناك لإتمام الطلب.",copy:"نسخ رسالة الطلب",openIg:"افتح محادثة إنستجرام",clear:"أرسلته، أفرغ السلة"};

/* Text that the script writes itself */
const TXT = {
 en:{i:0,cur:"EGP",add:"Add to cart",now:"Buy now",less:"Remove one",plus:"Add one",ask:"Ask about this box",share:"Share this box",copied:"Link copied",cart:"Cart",inCart:(n)=>n+(n===1?" item":" items")+" in your cart",pick:"Choose your governorate",home:"Home",crumb:"Breadcrumb",photos:"Photos",tapIt:"Tap a product in the photo to see it up close",nojs:"To order, send us the box name on WhatsApp:",zoomIn:(n)=>"Zoom in on the photo of "+n,zoomOut:(n)=>n+". Show the whole box",addMore:"Add another box",addS:"Add",gift:"Is it a gift? Tell us here.",near:"We confirm the delivery cost and payment with you on WhatsApp.",count:(n)=>n+" products in this gift box:",yes:"Yes",no:"No",price:"Price",
  inside:"What's inside",whole:"The whole box",how:"How to use it",skin:"Which skin is it for?",safe:"Read the label on each product before you use it. Stop if your skin feels irritated. If you have an allergy or sensitive skin, message us before you order.",dp:"Delivery and payment",
  f1:"We deliver anywhere in Egypt.",f2:"We tell you the delivery cost on WhatsApp when we confirm your order.",f3:"You don't pay on this website. We agree on the payment method on WhatsApp.",
  find:"Search for a box or a product",found:(n)=>n===1?"1 box found":n+" boxes found",none:(q)=>"Nothing found for “"+q+"”. These are all our boxes.",has:"Includes",
  eName:"Enter your name.",ePhone:"Enter an Egyptian mobile number with 11 digits, like 01012345678.",eGov:"Choose your governorate.",eAddr:"Enter your area, street, building and apartment.",
  dW:"Press Send in WhatsApp to finish",dWp:"If WhatsApp did not open, tap Send order again, or copy the message and send it on Instagram.",dC:"Order message copied",dCp:"Now paste it in our Instagram chat and send it.",dX:"The message could not be copied",dXp:"Use Send order on WhatsApp instead.",
  hi:"Hi Mellow Care, I want to order:",tot:"Total",nodel:"delivery not included",name:"Name",phone:"Phone",gov:"Governorate",addr:"Address",note:"Note",line:(n,box,m)=>n+" x "+box+" = "+m,q:"Hi Mellow Care, I have a question.",qBox:(n)=>"Hi Mellow Care, I have a question about "+n+"."},
 ar:{i:1,cur:"جنيه",add:"أضف للسلة",now:"اشترِ الآن",less:"أزل واحدًا",plus:"أضف واحدًا",ask:"اسأل عن هذا البوكس",share:"شارك هذا البوكس",copied:"تم نسخ الرابط",cart:"السلة",inCart:(n)=>"عدد المنتجات في السلة: "+n,pick:"اختر المحافظة",home:"الرئيسية",crumb:"مسار الصفحة",photos:"الصور",tapIt:"اضغط على أي منتج في الصورة لتراه عن قرب",nojs:"للطلب، أرسل لنا اسم البوكس على واتساب:",lostT:"الصفحة غير موجودة | Mellow Care",zoomIn:(n)=>"تكبير صورة "+n,zoomOut:(n)=>n+". عرض البوكس كاملًا",addMore:"أضف بوكسًا آخر",addS:"أضف",gift:"الطلب هدية؟ اكتب لنا هنا.",near:"نؤكد معك تكلفة التوصيل وطريقة الدفع على واتساب.",count:(n)=>(n>10?n+" منتجًا":n+" منتجات")+" في بوكس الهدية:",yes:"نعم",no:"لا",price:"السعر",
  inside:"محتويات البوكس",whole:"البوكس كاملًا",how:"طريقة الاستخدام",skin:"مناسب لأي بشرة؟",safe:"اقرأ الملصق على كل منتج قبل استخدامه، وتوقف إذا شعرت بتهيج. إذا كانت لديك حساسية أو بشرة حساسة، راسلنا قبل الطلب.",dp:"التوصيل والدفع",
  f1:"نوصّل إلى أي مكان في مصر.",f2:"نخبرك بتكلفة التوصيل على واتساب عند تأكيد الطلب.",f3:"لا يوجد دفع على الموقع. نتفق على طريقة الدفع على واتساب.",
  find:"ابحث عن بوكس أو منتج",found:(n)=>"عدد البوكسات: "+n,none:(q)=>"لا توجد نتائج عن «"+q+"». هذه كل بوكساتنا.",has:"يحتوي على",
  eName:"اكتب اسمك.",ePhone:"اكتب رقم موبايل مصري من 11 رقمًا، مثل 01012345678.",eGov:"اختر المحافظة.",eAddr:"اكتب المنطقة والشارع ورقم المبنى والشقة.",
  dW:"اضغط إرسال في واتساب لإتمام الطلب",dWp:"إذا لم يفتح واتساب، اضغط «أرسل الطلب» مرة أخرى، أو انسخ الرسالة وأرسلها على إنستجرام.",dC:"تم نسخ رسالة الطلب",dCp:"الصقها الآن في محادثتنا على إنستجرام وأرسلها.",dX:"تعذّر نسخ الرسالة",dXp:"استخدم «أرسل الطلب على واتساب» بدلًا من ذلك.",
  hi:"مرحبًا Mellow Care، أريد أن أطلب:",tot:"الإجمالي",nodel:"بدون التوصيل",name:"الاسم",phone:"الموبايل",gov:"المحافظة",addr:"العنوان",note:"ملاحظة",line:(n,box,m)=>"العدد "+n+": "+box+"، السعر "+m,q:"مرحبًا Mellow Care، لدي سؤال.",qBox:(n)=>"مرحبًا Mellow Care، لدي سؤال عن "+n+"."}
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa = (text) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
/* If the browser blocks saving, the cart travels in the tab itself (window.name), so the order still works */
const bag = () => { try { const b = JSON.parse(window.name); return b && typeof b === "object" ? b : {}; } catch (e) { return {}; } };
const read = (store, key) => { try { return JSON.parse(window[store].getItem(key)); } catch (e) { return bag()[key] ?? null; } };
const write = (store, key, v) => { try { window[store].setItem(key, JSON.stringify(v)); } catch (e) { const b = bag(); b[key] = v; window.name = JSON.stringify(b); } };
const V = "?v=4";
/* Every page has an Arabic twin: checkout.html and checkout-ar.html, index.html and ar.html */
const to = (file) => file + (lang === "ar" ? "-ar.html" : ".html");
const home = () => lang === "ar" ? "ar.html" : "index.html";
const page = (p) => to(p.slug);
const pic = (p) => "images/" + p.slug + ".jpg" + V;
const set = (p, most) => [480, 640, 900, 1254].filter((w) => w <= most).map((w) => "images/" + p.slug + "-" + w + ".webp" + V + " " + w + "w").join(", ");
const img = (p, sizes, size, extra, most) => '<img src="' + pic(p) + '" srcset="' + set(p, most || 900) + '" sizes="' + sizes + '" width="' + size + '" height="' + size + '" ' + (extra || 'alt=""') + ">";
const name = (n) => '<bdi lang="en">' + esc(n) + "</bdi>";

let lang = document.documentElement.lang === "ar" ? "ar" : "en", t = TXT[lang];
const money = (n) => n.toLocaleString("en-US") + " " + t.cur;
/* Tells screen readers what changed. An open window hides the rest of the page from them, so the message moves into it */
const say = (text) => { (document.querySelector("dialog[open]") || document.body).append($("live")); $("live").textContent = ""; setTimeout(() => { $("live").textContent = text; }, 60); };
const line = (p) => esc(lang === "ar" && p.ar ? p.ar : p.d || p.t);

/* ---------- Cart: saved in this browser, so a refresh does not lose it ---------- */
const KEY = "mellowcare-cart";
function loadCart() {
  const saved = read("localStorage", KEY) || {}, out = {};
  products.forEach((p) => { const q = saved[p.n]; if (Number.isInteger(q) && q > 0) out[p.n] = Math.min(q, 99); });
  return out;
}
let cart = loadCart(), thanked = false;
const sums = () => products.reduce((a, p) => { const q = cart[p.n] || 0; return {n: a.n + q, t: a.t + q * p.p}; }, {n: 0, t: 0});
function change(name, by) {
  const q = Math.max(0, Math.min(99, (cart[name] || 0) + by));
  if (q) cart[name] = q; else delete cart[name];
  write("localStorage", KEY, cart);
  thanked = false; unsent();
  draw();
  $("cnt").classList.remove("bump"); void $("cnt").offsetWidth; $("cnt").classList.add("bump");
  say(name + ": " + q + ". " + t.inCart(sums().n));
}

/* Hides the "order written" note when the order changes after it was sent */
const SENT = "mellowcare-sent";
function unsent() { write("sessionStorage", SENT, null); if ($("done")) $("done").hidden = true; }

/* ---------- Pieces ---------- */
const stepper = (n, q, attr) => '<div class="step"><button type="button" ' + attr + '="-1" data-n="' + esc(n) + '" aria-label="' + t.less + ": " + esc(n) + '">&minus;</button><span>' + q + '</span><button type="button" ' + attr + '="1" data-n="' + esc(n) + '" aria-label="' + t.plus + ": " + esc(n) + '">+</button></div>';
const card = (p, lazy) => '<a class="card" href="' + page(p) + '"><span class="pic" style="view-transition-name:' + p.slug + '">' + img(p, "(max-width:720px) 46vw, (max-width:1100px) 48vw, 270px", 900, 'alt=""' + (lazy ? ' loading="lazy"' : "")) + "</span><h3>" + name(p.n) + '</h3><span class="price">' + money(p.p) + "</span></a>";
const row = (p) => '<div class="row"><a class="ri" href="' + page(p) + '" tabindex="-1" aria-hidden="true">' + img(p, "76px", 76, 'alt=""', 480) + '</a><a class="rn" href="' + page(p) + '">' + name(p.n) + '</a><div class="rb">' + stepper(p.n, cart[p.n], "data-by") + '<span class="lt">' + money(p.p * cart[p.n]) + "</span></div></div>";
/* The close-up never goes past the edge of the photo */
const crop = ([x, y, w]) => { const keep = (v) => Math.max(w / 2, Math.min(1 - w / 2, v)); return "--x:" + keep(x) + ";--y:" + keep(y) + ";--s:" + (1 / w).toFixed(3); };
const fold = (title, body, open) => "<details" + (open ? " open" : "") + "><summary>" + title + '</summary><div class="a">' + body + "</div></details>";
const ICON = {
  van:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><path d="M2 6h12v10.5H2zM14 9.5h4l4 3.5v3.5h-8z"/><circle cx="6.5" cy="17.5" r="2" fill="#F4F0E7"/><circle cx="17.5" cy="17.5" r="2" fill="#F4F0E7"/></svg>',
  chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M4 4.5h16V16h-8.5L7 20v-4H4z"/><path d="M8 8.5h8M8 12h5"/></svg>',
  card:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19M6 15h4" stroke-linecap="round"/></svg>'
};

/* ---------- Find your box ---------- */
const LEAF = '<svg viewBox="0 0 180 204" aria-hidden="true"><use href="#leaf" width="180" height="204"/></svg>';
function drawFind() {
  $("wants").innerHTML = products.map((p) => '<li><a href="' + page(p) + '"><span class="wi">' + img(p, "72px", 72, 'alt="" loading="lazy"', 480) + "</span><span><strong>" + esc(p.want[t.i]) + "</strong><small>" + name(p.n) + "</small></span></a></li>").join("");
  $("table").innerHTML = '<thead><tr><td></td>' + products.map((p) => '<th scope="col"><a href="' + page(p) + '">' + name(p.n.replace(/^The | Box$/g, "")) + "</a></th>").join("") + "</tr></thead><tbody>" +
    KINDS.map((k) => '<tr><th scope="row">' + k[t.i + 1] + "</th>" + products.map((p) => p.items.some((i) => i.k === k[0]) ? "<td>" + LEAF + '<span class="sr">' + t.yes + "</span></td>" : '<td><span class="sr">' + t.no + "</span></td>").join("") + "</tr>").join("") +
    '<tr class="pt"><th scope="row">' + t.price + "</th>" + products.map((p) => "<td>" + p.p.toLocaleString("en-US") + " <small>" + t.cur + "</small></td>").join("") + "</tr></tbody>";
}

/* ---------- Product page ---------- */
const here = products.find((p) => p.slug === document.body.dataset.product);
let qty = 1, look = 0;
function drawProduct() {
  const p = here, thumb = (at) => img(p, "200px", 900, 'class="zoom" alt=""' + (at ? ' style="' + crop(at) + '"' : ""), 480);
  $("product").innerHTML =
    '<nav class="crumb" aria-label="' + t.crumb + '"><a href="' + home() + '">' + t.home + '</a><span aria-hidden="true">/</span><span aria-current="page">' + name(p.n) + "</span></nav>" +
    '<div class="pd"><div class="gal" role="group" aria-label="' + t.photos + '"><button class="stage" id="stage" type="button" style="view-transition-name:' + p.slug + '">' + img(p, "(max-width:860px) 100vw, 900px", 1254, 'class="zoom" id="big" fetchpriority="high" alt="' + esc(p.n + ": " + p.items.map((i) => i.n).join(", ")) + '"', 1254) + '</button><p class="cap" id="cap"></p>' +
    '<div class="thumbs"><button type="button" data-look="0" aria-label="' + t.whole + '">' + thumb() + "</button>" + p.items.map((i, k) => '<button type="button" data-look="' + (k + 1) + '" aria-label="' + esc(i.n) + '">' + thumb(i.at) + "</button>").join("") + "</div></div>" +
    '<div class="info"><h1>' + name(p.n) + '</h1><div class="pr"><span class="price">' + money(p.p) + '</span></div><p class="desc">' + line(p) + '</p><p class="has"><strong>' + t.count(p.items.length) + "</strong> " + esc(p.has[t.i]) + "</p>" +
    '<noscript><p class="nojs">' + t.nojs + ' <a href="https://wa.me/' + WHATSAPP + '">0' + WHATSAPP.slice(2) + '</a></p></noscript><div class="buy" id="buy"><div id="qty">' + stepper(p.n, qty, "data-q") + '</div><button class="btn" type="button" data-add>' + t.add + '</button></div><button class="btn wide quiet" id="now" type="button">' + t.now + '</button><p class="near">' + t.near + ' <a target="_blank" rel="noopener" href="' + esc(wa(t.qBox(p.n))) + '">' + t.ask + "</a></p>" +
    "<h2>" + t.inside + '</h2><ul class="inside">' + p.items.map((i, k) => '<li><button type="button" data-look="' + (k + 1) + '" data-in><span class="th">' + thumb(i.at) + "</span><span><strong>" + name(i.n) + '</strong><span class="by">' + name(i.by) + '</span><span class="tx">' + line(i) + "</span></span></button></li>").join("") + "</ul>" +
    '<ul class="facts"><li>' + ICON.van + "<span>" + t.f1 + "</span></li><li>" + ICON.chat + "<span>" + t.f2 + "</span></li><li>" + ICON.card + "<span>" + t.f3 + "</span></li></ul>" +
    '<div class="folds">' + fold(t.how, '<ol class="use">' + p.use[t.i].map((s) => "<li><span>" + esc(s) + "</span></li>").join("") + "</ol><p>" + t.safe + "</p>") + fold(t.skin, "<p>" + esc(p.skin[t.i]) + "</p>") + "</div>" +
    '<div class="more"><button class="link" type="button" id="share">' + t.share + "</button></div></div></div>";
  $("likes").innerHTML = products.filter((x) => x !== p).slice(0, 3).map((x) => card(x, true)).join("");
  $("barP").textContent = money(p.p); $("barB").textContent = t.add;
  zoomTo(look, true); rows();
  if (watch) { watch.disconnect(); watch.observe($("buy")); }
}
/* On a phone each product in the list opens its own close-up */
const phone = matchMedia("(max-width:860px)");
const rows = () => document.querySelectorAll("[data-in]").forEach((b) => { if (phone.matches) b.setAttribute("aria-expanded", b.classList.contains("open")); else b.removeAttribute("aria-expanded"); });
if (here) phone.addEventListener("change", rows);
/* 0 is the whole box, 1 and up are the products inside */
function zoomTo(k, quiet) {
  const n = here.items.length + 1; look = ((k % n) + n) % n;
  const i = here.items[look - 1];
  $("big").style.cssText = i ? crop(i.at) : "";
  $("stage").classList.toggle("in", !!i);
  $("cap").innerHTML = i ? name(i.n) : t.tapIt;
  $("stage").setAttribute("aria-label", i ? t.zoomOut(i.n) : t.zoomIn(here.n));
  if (!quiet) say(i ? i.n : t.whole);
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
    /* On a phone the big photo is far up, so the close-up opens right here in the list */
    if (lk && "in" in lk.dataset && phone.matches) {
      const open = lk.classList.toggle("open"), im = lk.querySelector("img");
      lk.setAttribute("aria-expanded", open);
      if (open) { im.sizes = "200vw"; im.srcset = set(here, 1254); }
    } else if (lk) zoomTo(Number(lk.dataset.look));
    if (q) {
      qty = Math.max(1, Math.min(99, qty + Number(q.dataset.q)));
      const by = q.dataset.q; $("qty").innerHTML = stepper(here.n, qty, "data-q"); $("qty").querySelector('[data-q="' + by + '"]').focus({preventScroll: true});
    }
    if (e.target.closest("#now")) { const need = qty - (cart[here.n] || 0); if (need > 0) change(here.n, need); location.href = to("checkout"); }
    if (e.target.closest("#share")) share();
  });
  box.addEventListener("keydown", (e) => {
    const by = {ArrowRight: 1, ArrowLeft: -1}[e.key];
    if (by && e.target.closest("#stage, .thumbs")) { e.preventDefault(); zoomTo(look + (lang === "ar" ? -by : by)); }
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
  document.querySelectorAll("[data-empty]").forEach((el) => { el.hidden = s.n > 0 || (thanked && !!el.closest("main")); });
  if ($("thanks")) $("thanks").hidden = !thanked || s.n > 0;
  document.querySelectorAll("[data-full]").forEach((el) => { el.hidden = !s.n; });
  const more = products.filter((p) => !cart[p.n]);
  $("more").innerHTML = s.n && more.length ? "<h3>" + t.addMore + "</h3>" + more.map((p) => '<div class="mr"><a href="' + page(p) + '">' + img(p, "56px", 56, 'alt=""', 480) + "<span><strong>" + name(p.n) + "</strong><small>" + money(p.p) + '</small></span></a><button class="btn quiet" type="button" data-n="' + esc(p.n) + '" data-by="1" aria-label="' + t.add + ": " + esc(p.n) + '">' + t.addS + "</button></div>").join("") : "";
  if (was && !was.box) document.querySelector("#cartDlg[open] .x")?.focus({preventScroll: true});
  if (was && was.box) {
    const again = [...was.box.querySelectorAll("[data-by]")].filter((b) => b.dataset.n === was.n);
    (again.find((b) => b.dataset.by === was.by) || was.box.querySelector("[data-by]") || document.querySelector("dialog[open] .x") || document.body).focus({preventScroll: true});
  }
}
/* Search in names, products inside, brands and kinds, in both languages. The closest match comes first */
const plain = (s) => s.toLowerCase().replace(/&/g, " and ").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/vanil+a/g, "vanilla").replace(/فا?نيل(يا|ا)/g, "فانيلا").replace(/[^a-z0-9\u0620-\u064a]+/g, " ").trim();
const SKIP = ANY.map(plain);
const kind = (i) => { const k = KINDS.find((x) => x[0] === i.k), own = i.n + " " + i.by; return plain([own, k[1], k[2], k[3]].concat(Object.keys(BRANDS).filter((b) => own.includes(b)).map((b) => BRANDS[b])).join(" ")); };
const told = (i) => kind(i) + " " + plain(i.t + " " + i.ar);
let wait0 = 0;
function find() {
  const q = $("q").value.trim();
  /* "الكريم" and "للرجال" also find "كريم" and "رجال". An English word matches from its first letter */
  const words = plain(q).split(" ").map((w) => w.length > 3 ? w.replace(/^(وال|بال|لل|ال)(?=..)/, "") : w).filter((w) => w && !SKIP.includes(w));
  const hit = (text) => words.every((w) => /^[a-z0-9]/.test(w) ? (" " + text).includes(" " + w) : text.includes(w));
  let out = products.map((p) => {
    const near = words.length ? p.items.filter((i) => hit(kind(i))) : [], far = words.length && !near.length ? p.items.filter((i) => hit(told(i))) : [];
    const rank = hit(plain(p.n)) ? 3 : near.length ? 2 : far.length || hit(plain([p.n, p.d, p.ar].concat(p.want, p.has, p.items.map(told)).join(" "))) ? 1 : 0;
    return [p, near.length ? near : far, rank];
  }).filter((x) => x[2]).sort((a, b) => b[2] - a[2]);
  /* A real match hides the ones that only mention the word */
  if (out.length && out[0][2] > 1) out = out.filter((x) => x[2] > 1);
  const none = !out.length;
  if (none) out = products.map((p) => [p, []]);
  $("res").innerHTML = (none ? "<p>" + esc(t.none(q)) + "</p>" : "") + out.map(([p, inn]) => '<a href="' + page(p) + '">' + img(p, "68px", 68, 'alt=""', 480) + "<span><strong>" + name(p.n) + "</strong>" + (inn.length ? "<small>" + t.has + " <bdi>" + inn.map((i) => esc(i.n)).join(", ") + "</bdi></small>" : "") + '</span><span class="m">' + money(p.p) + "</span></a>").join("");
  $("res").dataset.none = none ? "1" : "";
  clearTimeout(wait0); if (q) wait0 = setTimeout(() => say(none ? t.none(q) : t.found(out.length)), 700);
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
  const by = e.target.closest("[data-by]"), open = e.target.closest("[data-go]"), a = e.target.closest("#menuDlg a[href*='#']");
  if (by) return change(by.dataset.n, Number(by.dataset.by));
  if (open) return go(open.dataset.go);
  if (e.target.closest("[data-add]")) { change(here.n, qty); return go("cart"); }
  if (e.target.closest("[data-close]")) return shut();
  /* A menu link to a part of this same page: close the menu first, then move there */
  if (a && a.getAttribute("href")[0] === "#") { e.preventDefault(); const id = a.getAttribute("href").slice(1); shut(() => setTimeout(() => $(id).scrollIntoView(), 80)); }
  /* A menu link to another page takes the menu's place, so one press on Back returns here */
  else if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && history.state && history.state.mc) { e.preventDefault(); location.replace(a.href); }
});
$("q").addEventListener("input", find);
$("sform").addEventListener("submit", (e) => { e.preventDefault(); const a = $("res").querySelector("a"); if (a && !$("res").dataset.none) location.href = a.href; });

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
/* Keeps "12 Nile St" in the right order inside an Arabic message, and the other way round */
const side = (v) => { const m = /[A-Za-z\u0620-\u064a]/.exec(v), latin = m && m[0] < "\u0600"; return m && latin === (lang === "ar") ? (latin ? "\u200e" : "\u200f") + v : v; };
/* The finished message, or "" when a detail is missing */
function order() {
  const bad = Object.keys(FIELDS).filter((id) => !mark(id));
  if (bad.length) { unsent(); $(bad[0]).focus(); return ""; }
  const v = (id) => $(id).value.trim(), g = GOV.find((x) => x[0] === v("cg"));
  const lines = [t.hi].concat(products.filter((p) => cart[p.n]).map((p) => t.line(cart[p.n], p.n, money(cart[p.n] * p.p))),
    [t.tot + ": " + money(sums().t) + " (" + t.nodel + ")", "", t.name + ": " + side(v("cn")), t.phone + ": " + cleanPhone(v("cp")), t.gov + ": " + g[t.i], t.addr + ": " + side(v("ca"))]);
  if (v("co")) lines.push(t.note + ": " + side(v("co")));
  return lines.join("\n");
}
function finish(key, quiet) {
  write("sessionStorage", SENT, key); $("doneH").textContent = t[key]; $("doneP").textContent = t[key + "p"];
  $("done").hidden = false; if (quiet) return;
  $("done").focus({preventScroll: true}); $("done").scrollIntoView({block: "nearest"});
}
/* Only says "copied" when the copy really worked */
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (e) {}
  const o = $("tmp"); o.value = text; o.select();
  try { return document.execCommand("copy"); } catch (e) { return false; }
}
const DKEY = "mellowcare-details", IDS = ["cn", "cp", "cg", "ca", "co"], paying = !!$("form");
const keep = () => write("sessionStorage", DKEY, Object.fromEntries(IDS.map((i) => [i, $(i).value])));
/* What you type decides its own direction, so an English address reads right on the Arabic page */
const way = (id) => { if (id !== "cp" && id !== "cg") $(id).dir = $(id).value ? "auto" : ""; };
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
  $("clear").addEventListener("click", () => { cart = {}; write("localStorage", KEY, cart); unsent(); $("co").value = ""; keep(); thanked = true; draw(); scrollTo(0, 0); $("thanks").focus({preventScroll: true}); });
  /* The details stay until this tab is closed, in case the page reloads when WhatsApp opens */
  IDS.forEach((id) => $(id).addEventListener("input", () => {
    keep();
    way(id); unsent();
    if ($(id).getAttribute("aria-invalid") === "true") mark(id);
  }));
}

/* Show the same cart in two open tabs, and after the Back button */
function fresh() { const was = JSON.stringify(cart); cart = loadCart(); if (JSON.stringify(cart) !== was) unsent(); draw(); }
addEventListener("storage", (e) => { if (e.key === KEY) fresh(); });
addEventListener("pageshow", (e) => { if (e.persisted) { fresh(); show(hash()); } });

/* ---------- Start ---------- */
/* The language comes from the page itself. The link in the header goes to the same page in the other language */
if (lang === "ar") {
  document.querySelectorAll("[data-t]").forEach((el) => { el.innerHTML = AR[el.dataset.t]; });
  document.querySelectorAll("[data-l]").forEach((el) => { el.setAttribute("aria-label", AR[el.dataset.l]); });
}
/* The "not found" page has no twin: it changes language here */
if (lang === "ar" && !document.documentElement.dataset.twin) {
  document.title = t.lostT;
  document.querySelectorAll(".lang").forEach((a) => { a.textContent = "English"; a.lang = a.hreflang = "en"; a.href = "index.html"; });
}
document.querySelectorAll(".lang").forEach((a) => a.addEventListener("click", () => write("localStorage", "mellowcare-lang", a.lang)));
document.querySelectorAll("[data-wa]").forEach((a) => { a.href = wa(t.q); });
$("q").placeholder = t.find; $("q").setAttribute("aria-label", t.find);
if ($("grid")) { $("grid").innerHTML = products.map((p) => card(p, true)).join(""); drawFind(); }
if (here) drawProduct();
if (paying) {
  $("cg").innerHTML = '<option value="">' + t.pick + "</option>" + GOV.map((x) => '<option value="' + x[0] + '">' + x[t.i] + "</option>").join("");
  $("co").placeholder = t.gift;
  const kept = read("sessionStorage", DKEY) || {}, sent = read("sessionStorage", SENT);
  IDS.forEach((id) => { if (typeof kept[id] === "string") { $(id).value = kept[id]; way(id); } });
  if (sent && sums().n) finish(sent, true);
}
draw();
$("yr").textContent = new Date().getFullYear();
document.documentElement.classList.remove("wait");
show(hash());
