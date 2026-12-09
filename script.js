// ===== Хэл (MN / EN) =====
let LANG = localStorage.getItem("tana-lang") || "mn";

const UI = {
  mn: {
    nav_home: "ЭХЛЭЛ", nav_uls: "УЛС ТӨР", nav_niigem: "НИЙГЭМ", nav_ediin: "ЭДИЙН ЗАСАГ",
    nav_delhii: "ДЭЛХИЙ", nav_sport: "СПОРТ", nav_soyol: "СОЁЛ УРЛАГ", nav_tech: "ТЕХНОЛОГИ", nav_video: "ВИДЕО",
    trend_label: "ОНЦЛОХ:", databar_label: "ХАНШ · ЦАГ АГААР", tagline: "Өглөө бүр шинэ мэдээ, өдөр бүр шударга ёсыг түгээ.", search_ph: "Мэдээ хайх… (гарчиг бичээд Enter дарна уу)", search_btn: "Хайх",
    ad: "СУРТАЛЧИЛГАА · 820×100", latest: "шинэ мэдээ",
    sec_politics: "УЛС ТӨР", sec_society: "НИЙГЭМ", sec_video_word: "ВИДЕО", sec_news_word: "МЭДЭЭ",
    sec_authors: "НИЙТЛЭЛЧИД", sec_local: "ОРОН НУТАГ", sec_world: "ГАДААД",
    today: "Өнөөдөр: ", weather: "☀ Улаанбаатар 4°C",
    footer_addr: "📍 Улаанбаатар хот, Сүхбаатар дүүрэг, 7-р хороо, 11-р хороолол, 14180",
    link_about: "Бидний тухай", link_ads: "Сурталчилгаа байршуулах", link_terms: "Үйлчилгээний нөхцөл",
    copyright: "© 2026 TANA.mn (ТАНА). Бүх эрх хуулиар хамгаалагдсан.", img_credit: "Мэдээний зургууд: Wikimedia Commons — чөлөөт лицензтэй зургууд.",
    no_news: "Мэдээ алга.", no_cat: "Энэ ангилалд одоогоор мэдээ алга.", no_result: "Илэрц олдсонгүй.",
    author_prefix: "Нийтлэлч · ", doc_title: "TANA.mn — ТАНА | Таны мэдээ"
  },
  en: {
    nav_home: "HOME", nav_uls: "POLITICS", nav_niigem: "SOCIETY", nav_ediin: "ECONOMY",
    nav_delhii: "WORLD", nav_sport: "SPORTS", nav_soyol: "CULTURE", nav_tech: "TECHNOLOGY", nav_video: "VIDEO",
    trend_label: "FEATURED:", databar_label: "RATES · WEATHER", tagline: "Fresh news every morning, fairness spread every day.", search_ph: "Search news… (type a headline and press Enter)", search_btn: "Search",
    ad: "ADVERTISEMENT · 820×100", latest: "latest news",
    sec_politics: "POLITICS", sec_society: "SOCIETY", sec_video_word: "VIDEO", sec_news_word: "NEWS",
    sec_authors: "COLUMNISTS", sec_local: "REGIONS", sec_world: "WORLD",
    today: "Today: ", weather: "☀ Ulaanbaatar 4°C",
    footer_addr: "📍 11th khoroolol, 7th khoroo, Sukhbaatar district, Ulaanbaatar 14180",
    link_about: "About us", link_ads: "Advertise with us", link_terms: "Terms of service",
    copyright: "© 2026 TANA.mn. All rights reserved.", img_credit: "News photos: Wikimedia Commons — freely licensed images.",
    no_news: "No news yet.", no_cat: "No news in this category yet.", no_result: "No results found.",
    author_prefix: "Columnist · ", doc_title: "TANA.mn — News from Mongolia"
  }
};
function t(key){ return (UI[LANG] && UI[LANG][key]) || UI.mn[key] || key; }

const CATS = {
  mn: { "uls-tor": "Улс төр", "niigem": "Нийгэм", "ediin-zasag": "Эдийн засаг", "delhii": "Дэлхий", "sport": "Спорт", "soyol": "Соёл урлаг", "tech": "Технологи", "oron-nutag": "Орон нутаг" },
  en: { "uls-tor": "Politics", "niigem": "Society", "ediin-zasag": "Economy", "delhii": "World", "sport": "Sports", "soyol": "Culture", "tech": "Technology", "oron-nutag": "Regions" }
};
function catName(cat){ return (CATS[LANG] && CATS[LANG][cat]) || CATS.mn[cat] || cat; }

const REGIONS = {
  mn: { "arkhangai": "Архангай", "khuvsgul": "Хөвсгөл", "dornogovi": "Дорноговь", "uvurkhangai": "Өвөрхангай", "dornod": "Дорнод", "selenge": "Сэлэнгэ", "zavkhan": "Завхан", "khovd": "Ховд" },
  en: { "arkhangai": "Arkhangai", "khuvsgul": "Khuvsgul", "dornogovi": "Dornogovi", "uvurkhangai": "Uvurkhangai", "dornod": "Dornod", "selenge": "Selenge", "zavkhan": "Zavkhan", "khovd": "Khovd" }
};

const SAMPLE_TEXT = {
  mn: {
    long: "Энэ бол жишээ мэдээний үндсэн текст юм.\n\nСайтын бүтцийг харуулах зорилгоор оруулсан тул жинхэнэ мэдээ бэлэн болмогц энэ текстийг солино. Дэлгэрэнгүй хуудсанд мэдээний гарчиг, ангилал, цаг болон үндсэн агуулга ингэж харагдана.",
    short: "Энэ бол жишээ мэдээний үндсэн текст юм.\n\nСайтын бүтцийг харуулах зорилгоор оруулсан тул жинхэнэ мэдээ бэлэн болмогц энэ текстийг солино."
  },
  en: {
    long: "This is the main text of a sample news article.\n\nIt was added to demonstrate the site's layout and will be replaced once real news is ready. The article page shows the headline, category, time and main content like this.",
    short: "This is the main text of a sample news article.\n\nIt was added to demonstrate the site's layout and will be replaced once real news is ready."
  }
};

// ===== Бодит мэдээнүүд (2026-12-10) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "edzasag", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2023.JPG?width=1000", "text": "Засгийн газрын арванхоёрдугаар сарын 9-ний ээлжит хуралдаанаар Оюу толгой ордоос 2027 онд Монголын талд ногдох үр өгөөжийг иргэдэд хүртээх тухай хуулийн төслийг хэлэлцэж, Улсын Их Хуралд яаралтай горимоор өргөн мэдүүлэхээр тогтлоо. Ингэснээр уул уурхайн томоохон ордын өгөөжийг иргэдэд хэрхэн хүртээх эрх зүйн зохицуулалтыг парламент ойрын үед хэлэлцэхээр болж байна.\nОюу толгой нь Монголын эдийн засгийн гол хөдөлгүүрүүдийн нэг бөгөөд тус ордын үйл ажиллагаанаас улсын төсөвт төвлөрдөг татвар, төлбөр болон Монголын талд ногдох үр өгөөжийн асуудал олон нийтийн анхаарлын төвд байсаар ирсэн. Хуулийн төсөл нь 2027 онд ногдох үр өгөөжийг иргэдэд хүртээх хэлбэр, журмыг тодорхойлох зорилготой юм.\nЯаралтай горимоор өргөн мэдүүлэх нь төслийг чуулганы хэлэлцүүлгийн дарааллын эхэнд тавьж, богино хугацаанд хэлэлцэх боломж олгодог. Төслийн дэлгэрэнгүй агуулга, үр өгөөжийг хуваарилах шалгуур, хамрах хүрээ зэрэг нь өргөн мэдүүлсний дараа тодорхой болно.\nЭнэ шийдвэр нь Засгийн газрын ээлжит хуралдаанаас гарсан хэд хэдэн шийдвэрийн нэг бөгөөд мөн өдрийн хуралдаанаар зөвшөөрлийн тогтолцоог шинэчлэх, хүүхдийн хоолны зардал, аюулгүй амьдрах орчны төлөвлөгөө зэрэг асуудлыг хэлэлцэн баталсан байна.\nХуулийн төсөл УИХ-аар хэлэлцэгдэх явцад гишүүд, олон нийтийн зүгээс санал бодол өргөнөөр гарах төлөвтэй бөгөөд эцсийн шийдвэр нь уул уурхайн өгөөжийг иргэдэд хүртээх бодлогын чиглэлийг тодорхойлох юм.", "textEn": "The Cabinet, at its regular meeting on December 9, discussed a draft law on passing to citizens the benefits accruing to the Mongolian side from the Oyu Tolgoi deposit in 2027, and decided to submit it to the State Great Khural under the urgent procedure. Parliament is thus set to debate, in the near term, the legal framework for sharing the benefits of a major mining deposit with citizens.\nOyu Tolgoi is one of the main engines of Mongolia's economy, and the taxes and payments its operations channel to the state budget, together with the benefits accruing to the Mongolian side, have long been at the centre of public attention. The bill aims to define the form and procedure for passing the 2027 benefits to citizens.\nSubmission under the urgent procedure places the bill at the front of the plenary agenda and allows it to be debated within a short timeframe. Its detailed content, including the criteria and scope for distributing the benefits, will become clear once it is submitted.\nThe decision was one of several taken at the Cabinet's regular meeting, which also approved measures on reforming the permit system, children's meal costs and a plan for a safe living environment.\nAs the bill is debated in Parliament, wide discussion among members and the public is expected, and the final decision will shape the policy direction for sharing mining benefits with citizens.", "time": "15 мин", "timeEn": "15 min", "title": "Оюу толгойн үр өгөөжийг иргэдэд хүртээх хуулийн төслийг УИХ-д яаралтай горимоор өргөн мэдүүлэхээр боллоо", "titleEn": "Oyu Tolgoi benefit-sharing bill to be submitted to Parliament under urgent procedure"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/North%20Facade%20Soyombo%20on%20the%20Mongolian%20Government%20Palace.jpg?width=760", "text": "Засгийн газрын ээлжит хуралдаанаар төрөөс олгодог зөвшөөрлүүдийг мэргэжлийн нэгдсэн холбоодод шилжүүлэх бодлогоо баталлаа гэж Ерөнхий сайд Н.Учрал мэдэгдлээ. Тэрээр зөвшөөрөл, гарын үсэг дагасан хүнд суртал, авлига устах ёстойг анхааруулж, шилжүүлэх зөвшөөрлийн жагсаалтыг шинэчилж, нэгтгэх ажлыг шуурхай зохион байгуулахыг холбогдох албаныханд үүрэг болгосон байна.\nШийдвэр хэрэгжиж эхэлсний эхний жишээ нь Монголын Хуульчдын холбоонд дээд боловсролын «Эрх зүй» мэргэжлийн чиглэлийн сургалтын хөтөлбөрт магадлан итгэмжлэл хийх тусгай зөвшөөрөл олгосон явдал бөгөөд эрхийн батламжийг Ерөнхий сайд өөрөө гардуулсан байна.\nБодлогын хүрээнд эхний ээлжинд хот байгуулалт, барилга, орон сууц зэрэг салбарын зөвшөөрлүүдийг хамруулах асуудал яригдаж байгаа бөгөөд салбар бүрийн мэргэжлийн холбоод бэлтгэл, чадавхаа хангасан тохиолдолд эрх шилжин очих юм.\nЗөвшөөрөл олгох эрхийг мэргэжлийн холбоодод шилжүүлэх нь төрийн ачааллыг бууруулж, үйлчилгээг хурдасгахын зэрэгцээ хариуцлагыг салбарын өөрөө удирдах ёсны байгууллагад шилжүүлэх шинэчлэл гэж Засгийн газар тайлбарлаж байна.", "textEn": "Prime Minister N. Uchral has announced that the Cabinet has approved its policy of transferring state-issued permits to unified professional associations. He warned that the bureaucracy and corruption that follow permits and signatures must be eliminated, and instructed officials to promptly update and consolidate the list of permits to be transferred.\nThe first example of the decision being implemented is the granting to the Mongolian Bar Association of a special permit to accredit higher-education curricula in the field of law, with the Prime Minister personally presenting the certificate of authority.\nIn the first phase, permits in sectors such as urban development, construction and housing are under discussion, and authority will pass to each sector's professional association once it has demonstrated the necessary preparation and capacity.\nThe government explains that transferring permit-issuing authority to professional associations is a reform that reduces the burden on the state, speeds up services, and shifts responsibility to the sector's self-governing bodies.", "time": "30 мин", "timeEn": "30 min", "title": "Төрөөс олгодог зөвшөөрлүүдийг мэргэжлийн нэгдсэн холбоодод шилжүүлэх бодлогыг баталлаа", "titleEn": "Government approves policy of transferring state permits to unified professional associations"},
  {"cat": "ulstur", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Victory%20dance%20%285956649810%29.jpg?width=760", "text": "Өнөөдөр буюу арванхоёрдугаар сарын 10-нд Олон улсын хүний эрхийн өдөр болон Ардчилал, хүний эрхийн өдөр тохиож байна. Мөн энэ өдөр Олон улсын уулын өдрийг тэмдэглэдэг бөгөөд хүний эрх, эрх чөлөөний асуудал олон нийтийн анхаарлын төвд орж байна.\nУлсын Их Хурлын чуулганы нэгдсэн хуралдаан арванхоёрдугаар сарын 10, 11-нд болох хуваарьтай бөгөөд энэ долоо хоногийн байнгын хороодын хуралдаануудаар хэлэлцсэн асуудлуудыг чуулганаар эцэслэн хэлэлцэнэ. Намын бүлгүүд даваа гарагт хуралдаж, байр сууриа нэгтгэсэн билээ.\nМөн өнөөдөр Монгол бөхийн өргөөнд ардчилсан хувьсгалын ойд зориулсан уламжлалт барилдаан болно. Энэ нь 1989-1990 оны ардчилсан хувьсгалын түүхэн үйл явдлыг дурсан тэмдэглэдэг уламжлалт арга хэмжээ юм.\nТөрийн шагналт, яруу найрагч Р.Чойномын мэндэлсний 90 жилийн ойд зориулсан арга хэмжээнүүд ч өнөөдөр Үндэсний номын санд зохион байгуулагдах бөгөөд соёл, шинжлэх ухааны салбарын олон арга хэмжээ давхцаж байна.", "textEn": "Today, December 10, marks International Human Rights Day as well as Democracy and Human Rights Day. The day is also International Mountain Day, and questions of human rights and freedoms are at the centre of public attention.\nPlenary sessions of the State Great Khural are scheduled for December 10 and 11, where the issues discussed at this week's standing committee meetings will be debated in full session. Party caucuses met on Monday to align their positions.\nAlso today, a traditional wrestling tournament dedicated to the anniversary of the Democratic Revolution will be held at the Mongolian Wrestling Palace, an annual event commemorating the historic democratic revolution of 1989-1990.\nEvents marking the 90th anniversary of the birth of State Laureate poet R. Choinom will also take place today at the National Library, making it a busy day for cultural and academic gatherings.", "time": "45 мин", "timeEn": "45 min", "title": "Өнөөдөр Хүний эрхийн өдөр тохиож, УИХ-ын чуулганы нэгдсэн хуралдаан эхэлнэ", "titleEn": "Human Rights Day marked today as Parliament's plenary sessions begin"},
  {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/School%20Lunch%20%28Team%20Nutrition%29%20%2820210805-FNS-PH-0007%29.jpg?width=760", "text": "Засгийн газрын хуралдаанаар боловсролын сургалтын байгууллагын суралцагчийн нэг өдрийн хоолны түүхий эдийн зардлын нормативыг шинэчлэн тогтоож, зардлыг 1,100 төгрөгөөр нэмэгдүүлэн нийт 8,806 төгрөг болгохоор шийдвэрлэлээ. Шинэ нормативыг 2027 оны эхнээс орон нутгийг хамруулан улсын хэмжээнд хэрэгжүүлэх юм.\nБоловсролын ерөнхий хуульд цэцэрлэгийн хүүхдийн хоолны түүхий эдийн зардлын тодорхой хэсгийг эцэг эх, асран хамгаалагч хариуцахаар зохицуулсан байдаг. Шинэ шийдвэр нь хүүхдийн хоолны чанар, илчлэг, шим тэжээлийн шаардлагыг бодит өртөгт ойртуулах зорилготой гэж тайлбарлагдаж байна.\nХүүхдийн хоолны түүхий эдийн зардалд 2026 оны улсын төсөвт 323.9 тэрбум төгрөг зарцуулсан бол 2027 онд 508.3 тэрбум төгрөг буюу өмнөх оноос 36 хувиар нэмэгдүүлэн баталсан байна. Энэ нь хоолны хөтөлбөрт хамрагдах хүүхдийн тоо болон нэгж зардлын өсөлтийг хамтад нь тусгасан дүн юм.\nМөн хуралдаанаар боловсролын сургалтын байгууллагын зарим чиг үүргийг хувийн хэвшил болон гэрээгээр гүйцэтгүүлэх тухай тогтоол батлагдаж, холбогдох зохицуулалтыг батлагдсан төсвийн хүрээнд зохион байгуулахыг Боловсролын сайдад даалгажээ.", "textEn": "The Cabinet has renewed the daily raw-material cost norm for meals of learners at educational institutions, raising it by MNT 1,100 to a total of MNT 8,806. The new norm will be applied nationwide, including in the provinces, from the beginning of 2027.\nUnder the General Law on Education, parents and guardians cover a certain share of the raw-material cost of kindergarten children's meals. The new decision is explained as an effort to bring the quality, calorie content and nutritional standards of children's meals closer to their real cost.\nSpending on children's meal raw materials was MNT 323.9 billion in the 2026 state budget, while MNT 508.3 billion has been approved for 2027, an increase of 36 percent, reflecting both the number of children covered by the meal programme and the rise in unit costs.\nThe meeting also adopted a resolution on having some functions of educational institutions performed by the private sector or under contract, instructing the Minister of Education to organise the relevant arrangements within the approved budget.", "time": "50 мин", "timeEn": "50 min", "title": "Сургууль, цэцэрлэгийн хүүхдийн нэг өдрийн хоолны түүхий эдийн зардлыг 8,806 төгрөг болгон нэмэгдүүллээ", "titleEn": "Daily raw-material cost of school and kindergarten meals raised to MNT 8,806"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Panorama%20Ulan%20Bator%2037.JPG?width=760", "text": "Иргэдийн аюулгүй амьдрах орчны стандарт, эрсдэлийн удирдлагыг сайжруулах «Аюулгүй байдал — амьдрах баталгаа» 2026-2028 оны салбар хоорондын нэгдсэн арга хэмжээний төлөвлөгөө батлагдлаа. Төлөвлөгөө нь сургууль, цэцэрлэгийн орчин, агаарын чанар, уурхайн аюулгүй байдал зэрэг иргэдийн өдөр тутмын амьдрах орчинд тулгардаг эрсдэлийг бууруулахад чиглэж байна.\nШадар сайд Н.Номтойбаяр төлөвлөгөөний хэрэгжилтийг улирал тутам Засгийн газарт тайлагнах бөгөөд уурхайн цооногийг хамгаалсан эсэхийг очиж шалгаж, сургуулийн орчин, ангийн агаар шаардлага хангасан эсэхийг хэмжилтээр тогтооно гэж мэдэгдлээ. Зөрчил арилсан нь батлагдаагүй бол тухайн ажлыг дууссанд тооцохгүй гэдгийг тэрээр онцолсон байна.\nТөлөвлөгөө нь салбар хоорондын нэгдсэн зохицуулалтаар хэрэгжих бөгөөд яам, агентлаг, орон нутгийн удирдлага тус бүрдээ үүрэг хүлээх юм. Хэмжилт, шалгалтад суурилсан хяналт нь өмнөх цаасан тайлагналын сул талыг арилгах зорилготой.\nИргэдийн аюулгүй амьдрах орчин нь эрүүл мэнд, боловсрол, хөдөлмөр хамгааллын асуудлыг хамарсан өргөн хүрээний бодлого бөгөөд төлөвлөгөөний эхний үр дүн ирэх оны эхний улирлын тайлангаар тодорхой болох төлөвтэй байна.", "textEn": "An intersectoral plan, 'Safety — a Guarantee of Life' 2026-2028, to improve the standards of citizens' safe living environment and risk management has been approved. The plan targets the risks people face in their everyday surroundings, including school and kindergarten environments, air quality and mine safety.\nDeputy Prime Minister N. Nomtoibaatar said implementation of the plan will be reported to the Cabinet every quarter, that whether mine shafts have been secured will be checked on site, and that whether school environments and classroom air meet requirements will be established by measurement. He stressed that work will not be counted as complete until it is confirmed that violations have been remedied.\nThe plan will be implemented through intersectoral coordination, with ministries, agencies and local administrations each taking on responsibilities. Monitoring based on measurement and inspection is intended to overcome the weaknesses of earlier paper-based reporting.\nA safe living environment for citizens spans health, education and labour protection, and the plan's first results are expected to become clear in next year's first-quarter report.", "time": "1 цаг", "timeEn": "1 hour", "title": "Иргэдийн аюулгүй амьдрах орчны «Аюулгүй байдал — амьдрах баталгаа» 2026-2028 оны төлөвлөгөө батлагдлаа", "titleEn": "'Safety — a Guarantee of Life' 2026-2028 plan for a safe living environment approved"},
  {"cat": "edzasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/CMA%20CGM%20Kerguelen%2C%20Container%20Terminal%20Burchardkai%2C%20Hamburg%20%28P1080471%29.jpg?width=760", "text": "Монгол Улс 2026 оны эхний есөн сард нийт 161 улстай худалдаа хийж, гадаад худалдааны нийт бараа эргэлт 25.9 тэрбум ам.долларт хүрсэн байна. Үүнээс экспорт 16.2 тэрбум, импорт 9.7 тэрбум ам.доллар болж, худалдааны тэнцэл 6.5 тэрбум ам.долларын ашигтай гарчээ.\nНийт бараа эргэлт өмнөх оны мөн үеэс 6.7 тэрбум ам.доллараар буюу 34.6 хувиар өссөн бол экспорт 5.5 тэрбум ам.доллараар буюу 51.2 хувиар, импорт 1.2 тэрбум ам.доллараар буюу 13.8 хувиар тус тус өссөн байна. Тэнцлийн ашиг өмнөх оны мөн үеэс 4.3 тэрбум ам.доллараар нэмэгджээ.\nЭкспортын өсөлтөд зэсийн хүдэр, баяжмал 3.1 тэрбум, нүүрс 2.0 тэрбум, самнасан ноолуур 124.2 сая, боловсруулаагүй болон хагас боловсруулсан алт 104.2 сая, гянтболдын хүдэр, баяжмал 61.8 сая, жоншны хүдэр, баяжмал 58.0 сая ам.доллараар өссөн нь голлон нөлөөлсөн байна.\nХарин Гашуунсухайт боомтоор экспортолсон нүүрсний нийт нүүрсний экспортод эзлэх хувь 41.1 хувь болж, өмнөх оны мөн үеэс 4.4 нэгж хувиар буурсан нь экспортын гарцууд төрөлжиж буйн илрэл гэж үзэж болохоор байна.", "textEn": "In the first nine months of 2026, Mongolia traded with 161 countries, and total foreign trade turnover reached USD 25.9 billion. Exports accounted for USD 16.2 billion and imports USD 9.7 billion, leaving a trade surplus of USD 6.5 billion.\nTotal turnover rose by USD 6.7 billion, or 34.6 percent, from a year earlier, while exports grew by USD 5.5 billion, or 51.2 percent, and imports by USD 1.2 billion, or 13.8 percent. The surplus increased by USD 4.3 billion compared with the same period last year.\nThe export growth was driven mainly by copper ore and concentrates, up USD 3.1 billion; coal, up USD 2.0 billion; combed cashmere, up USD 124.2 million; unwrought and semi-manufactured gold, up USD 104.2 million; tungsten ore and concentrates, up USD 61.8 million; and fluorspar ore and concentrates, up USD 58.0 million.\nMeanwhile, the share of coal exported through the Gashuunsukhait border crossing fell to 41.1 percent of total coal exports, down 4.4 percentage points from a year earlier, suggesting that export gateways are diversifying.", "time": "35 мин", "timeEn": "35 min", "title": "Экспорт өмнөх оны мөн үеэс 51.2 хувиар өсөж, гадаад худалдааны тэнцэл 6.5 тэрбум ам.долларын ашигтай гарлаа", "titleEn": "Exports rise 51.2 percent year on year as foreign trade surplus reaches USD 6.5 billion"},
  {"cat": "edzasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/202408%20Around%20the%20tourist%20camp%20%22X%D3%A9%D1%81%D3%A9%D0%B3%20T%D1%83%D1%80%22%2013.jpg?width=760", "text": "Монгол Улс энэ онд нэг сая дахь жуулчнаа хүлээн авч, түүхэндээ анх удаа жилийн жуулчны тоо нэг саяын босгыг давлаа. Энэ нь аялал жуулчлалыг эдийн засгийн тэргүүлэх салбарын нэг болгох бодлогын хувьд тэмдэглүүштэй үр дүн бөгөөд салбарын орлого, ажлын байрны өсөлтөд шууд нөлөөлөх үзүүлэлт юм.\nСүүлийн жилүүдэд визний нөхцөлийг хөнгөвчлөх, олон улсын агаарын харилцааг өргөжүүлэх, Монголыг гадаадад сурталчлах ажлууд шат дараатай хийгдэж, жуулчдын тоо тасралтгүй өссөөр ирсэн. Нүүдлийн соёл, өргөн уудам байгаль, түүхэн дурсгал нь Монголын аялал жуулчлалын гол давуу тал хэвээр байна.\nНэг сая жуулчны босго нь зочид буудал, тээвэр, хоол үйлдвэрлэл, гар урлал зэрэг олон салбарт эрэлт бий болгож, ялангуяа орон нутгийн жижиг, дунд бизнест бодит өгөөж өгдөг. Нөгөө талаас дэд бүтэц, үйлчилгээний чанар, байгаль хамгааллын ачааллыг зохицуулах шаардлага ч дагаж нэмэгдэж байна.\nСалбарынхан цаашид улирлын хамаарлыг бууруулж, өвлийн аялал жуулчлалыг хөгжүүлэх, жуулчны дундаж зарцуулалтыг нэмэгдүүлэх нь тооноос чанарт шилжих дараагийн зорилт гэж үзэж байна.", "textEn": "Mongolia has received its one-millionth tourist of the year, passing the one-million annual visitor mark for the first time in its history. The milestone is a notable result for the policy of making tourism one of the economy's leading sectors, and a figure that directly affects the industry's revenue and jobs.\nIn recent years, steps to ease visa conditions, expand international air links and promote Mongolia abroad have been taken in stages, and visitor numbers have risen steadily. Nomadic culture, vast open landscapes and historical heritage remain Mongolia's main tourism advantages.\nThe one-million threshold generates demand across hotels, transport, food production and handicrafts, bringing tangible benefits especially to small and medium businesses in the provinces. At the same time, it raises the need to manage infrastructure, service quality and the environmental load.\nIndustry figures say the next goal in moving from quantity to quality is to reduce seasonality, develop winter tourism and increase the average spend per visitor.", "time": "40 мин", "timeEn": "40 min", "title": "Монгол Улс түүхэндээ анх удаа нэг жилд нэг сая жуулчин хүлээн авлаа", "titleEn": "Mongolia welcomes one million tourists in a single year for the first time"},
  {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Riyadh%20Skyline.jpg?width=760", "text": "Саудын Арабын нийслэл Риядын бэлгэ тэмдэг болсон Kingdom Tower цамхагийн сууринд Иранд дэмжлэгтэй хуситүүдийн агаарын цохилт хүрч, 13 хүн шархадсан болохыг Саудын Арабын эрх баригчид мягмар гарагт баталгаажууллаа. Цохилт нь Олая дүүрэгт долоо хоног хүрэхгүй хугацаанд болсон гурав дахь халдлага юм.\nХуситүүдийн цэргийн хэвлэлийн төлөөлөгч Яхья Сарее цохилтоос хэдхэн цагийн өмнө Йеменд Саудын Арабын хийж буй цохилтын хариуд тус цамхагийг онилно гэж заналхийлж, иргэдийг бүсээс нүүлгэн шилжүүлэхийг анхааруулсан байжээ. Хуситүүд цохилтын талаар одоогоор албан ёсны тайлбар хийгээгүй байна.\nШархадсан хүмүүсийн долоо нь Саудын Арабын иргэн, зургаа нь гадаадын оршин суугч бөгөөд 99 давхар цамхагт гэмтэл учирсан байна. Халдлага нь Саудын Араб, Йемений хоорондын хурцадмал байдал дахин сэдэрч буйг харуулж байна.\nАНУ-ын Сангийн сайд Скотт Бессент мөн өдөр Ираны эсрэг тэнгисийн бүслэлт, эдийн засгийн дарамт нь тус улсыг хүнд байдалд оруулсан гэж мэдэгдсэн нь бүс нутгийн хурцадмал байдлын өргөн хүрээний нөхцөлийг илтгэж байна.", "textEn": "Saudi authorities have confirmed that an aerial attack by the Iran-aligned Houthis struck the base of Kingdom Tower in the capital Riyadh, injuring 13 people. The strike was the third attack in the Olaya district in less than a week.\nHours earlier, Houthi military spokesman Yahya Saree had threatened to strike the tower in retaliation for Saudi attacks in Yemen, and warned people to evacuate the area. The Houthis have not yet officially commented on the attack itself.\nSeven of the injured were Saudi citizens and six were foreign residents, and the 99-storey landmark was damaged. The attack underlines the renewed escalation of tensions between Saudi Arabia and Yemen.\nOn the same day, US Treasury Secretary Scott Bessent said the naval blockade and economic pressure on Iran had brought that country to the brink, illustrating the wider regional context of the tensions.", "time": "25 мин", "timeEn": "25 min", "title": "Саудын Арабын нийслэл Рияд дахь Kingdom Tower руу хуситүүдийн цохилтод 13 хүн шархадлаа", "titleEn": "Houthi strike on Riyadh's Kingdom Tower injures 13"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Minuteman%20II%20in%20silo%201980.jpg?width=760", "text": "Умард Солонгос лхагва гарагт Пхеньян орчмоос Зүүн тэнгис рүү богино зайн хэд хэдэн баллистик пуужин харвасан тухай Өмнөд Солонгосын цэргийнхэн мэдээллээ. Пуужингууд 800 гаруй километр ниссэн нь энэ ангиллын зэвсгийн хувьд энэ оны хамгийн хол нислэг болсон байна.\nЭнэ нь Умардын аравдугаар сарын 31-нээс хойших 39 хоногийн завсарлагааны дараах анхны баллистик пуужингийн харвалт бөгөөд энэ оны 19 дэх харвалтад тооцогдож байна. Өмнөд Солонгосын Ерөнхийлөгчийн дэргэдэх Үндэсний аюулгүй байдлын алба шуурхай хуралдаж, харвалтыг НҮБ-ын Аюулгүйн Зөвлөлийн тогтоолуудыг зөрчсөн гэж үзэн, Пхеньяныг харвалтаа нэн даруй зогсоохыг шаардсан байна.\nХарвалт нь Ким Жон Уны Хятадад хийсэн төрийн айлчлалын дараахан, Сөүл, Вашингтоны хамтарсан цэргийн хэлэлцээ үргэлжилж байгаа үед, мөн Майамид болох «Их 20»-ийн дээд хэмжээний уулзалтын өмнөхөн болсон нь анхаарал татаж байна. Шинжээчид үүнийг чадавх шалгахаасаа илүү олон улсын анхаарлыг татах дипломат дохио гэж үнэлж байна.\nУмард Солонгос цөмийн зэвсэгтэй улсын байр сууриа хуульдаа баталгаажуулсан бөгөөд АНУ тус байр суурийг хүлээн зөвшөөрөхийг хэлэлцээний урьдчилсан нөхцөл болгож байгаа гэж мэргэжилтнүүд тайлбарлаж байна.", "textEn": "North Korea fired several short-range ballistic missiles from the Pyongyang area towards the East Sea on Wednesday, South Korea's military said. The missiles flew more than 800 kilometres, the longest flight for a weapon of this class this year.\nIt was the North's first ballistic missile launch after a 39-day pause since October 31, and by South Korean counts its 19th launch of the year. South Korea's presidential National Security Office convened an emergency meeting, characterised the launch as a violation of UN Security Council resolutions, and demanded that Pyongyang halt its launches immediately.\nThe launch draws attention for its timing: shortly after Kim Jong Un's state visit to China, amid ongoing Seoul-Washington military deterrence talks, and just before the G20 summit in Miami. Analysts assess it as a diplomatic gesture to draw international attention rather than a test to advance missile capabilities.\nNorth Korea has enshrined its status as a nuclear-armed state in law, and experts say Pyongyang is effectively demanding US recognition of that status as a precondition for talks.", "time": "30 мин", "timeEn": "30 min", "title": "Умард Солонгос 800 гаруй километр ниссэн богино зайн баллистик пуужингууд харвалаа", "titleEn": "North Korea fires short-range ballistic missiles flying more than 800 kilometres"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Neues%20Rathaus%20%28Magdeburg-Altstadt%29.Portal.ajb.jpg?width=760", "text": "Германы зүүн нутгийн Саксон-Анхальт мужийн хууль тогтоогчид «Германы төлөөх альтернатив» (AfD) намын Ульрих Зигмундыг мужийн ерөнхий сайдаар сонголоо. Ингэснээр Дэлхийн хоёрдугаар дайнаас хойш анх удаа хэт барууны намын тэргүүн Германы мужийн засгийн газрыг удирдахаар болж байна.\nСонголт нууц санал хураалтаар явагдсан бөгөөд зарим хууль тогтоогч намынхаа байр сууринаас өөрөөр санал өгсөн нь үр дүнг шийдсэн гэж ажиглагчид тайлбарлаж байна. Үр дүн нь Германы улс төрд «галын хана» хэмээн нэрлэгддэг, хэт баруунтай хамтрахаас зайлсхийх уламжлалыг эвдсэн үйл явдал гэж үнэлэгдэж байна.\nAfD сүүлийн жилүүдэд ялангуяа зүүн мужуудад дэмжлэгээ тогтвортой нэмэгдүүлж ирсэн бөгөөд цагаачлал, эдийн засгийн асуудал сонгогчдын гол сэдэв хэвээр байна. Зигмундын ялалтыг улс төрийн газар хөдлөлт гэж тодорхойлсон тайлбарууд гарч байна.\nШинэ мужийн засгийн газар ямар бүрэлдэхүүнтэй ажиллах, холбооны түвшинд ямар хариу үйлдэл үзүүлэх нь ойрын өдрүүдэд тодорхой болох бөгөөд үйл явдал Европын бусад орны анхаарлыг ч татаж байна.", "textEn": "Lawmakers in the east German state of Saxony-Anhalt have elected Ulrich Siegmund of the Alternative for Germany (AfD) as the state's premier. It is the first time since the Second World War that a far-right party leader will head a German state government.\nThe election was held by secret ballot, and observers say defections by some lawmakers from their parties' positions decided the outcome. The result is being assessed as a breach of the so-called 'firewall', the tradition of avoiding cooperation with the far right in German politics.\nThe AfD has steadily increased its support in recent years, especially in the eastern states, with immigration and economic issues remaining voters' main concerns. Commentators have described Siegmund's victory as a political earthquake.\nThe composition of the new state government and the reaction at the federal level will become clear in the coming days, and the development is drawing attention across Europe as well.", "time": "35 мин", "timeEn": "35 min", "title": "Германд Дэлхийн хоёрдугаар дайнаас хойш анх удаа хэт барууны намын тэргүүн мужийн засгийн газрыг удирдахаар боллоо", "titleEn": "Far-right premier elected in Saxony-Anhalt, a first in Germany since World War II"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Solomianska%20Street%20in%20winter%2C%20Kyiv%2C%20Ukraine.jpg?width=760", "text": "Оросын Батлан хамгаалах яам өнгөрсөн шөнө Украины Запорожье болон Киевийн бүс нутгуудад «томоохон» агаарын цохилт өгснөө мэдэгдлээ. Яамны мэдээллээр өндөр нарийвчлалтай газарт суурилсан зэвсэг, цохилтын дронуудаар цэргийн холбогдолтой байгууламжуудыг онилсон байна.\nНөгөө талд, Оросын Таганрог хотод Украины цохилтын улмаас найман хүн амиа алдаж, 77 хүн шархадсан тухай мэдээлэл гарчээ. Ростов мужийн захирагч орон сууцны барилгууд гэмтсэн талаар мэдэгдсэн байна.\nУкраины Ерөнхийлөгч Володимир Зеленський POLITICO сэтгүүлд өгсөн ярилцлагадаа Ерөнхийлөгч Трампын засаг захиргаа Украиныг дайнд ялуулахыг хүсэхгүй байна гэж мэдэгдсэн нь Вашингтон, Киевийн хоорондын зөрчилдөөн ил болсныг харуулж байна. Энхийн хэлэлцээний чиглэлээр АНУ, Украин, Европын төлөөлөгчид лхагва гарагт уулзахаар төлөвлөж байгаа тухай мөн мэдээлэгдэж байна.\nӨвөл гүнзгийрэх тусам эрчим хүчний дэд бүтцэд чиглэсэн цохилтууд Украины хувьд хамгийн тулгамдсан асуудал хэвээр байгаа бөгөөд талууд харилцан цохилтоо үргэлжлүүлж байна.", "textEn": "Russia's Defence Ministry said it launched a 'massive' overnight air attack on Ukraine's Zaporizhzhia and Kyiv regions, using high-precision ground-based weapons and strike drones against military-related targets.\nOn the other side, a Ukrainian strike on the Russian city of Taganrog reportedly killed eight people and injured 77. The governor of Rostov region said apartment blocks were damaged.\nUkrainian President Volodymyr Zelenskyy told POLITICO that President Trump's administration does not want Ukraine to win the war against Russia, a statement that exposes open friction between Washington and Kyiv. US, Ukrainian and European representatives are also reported to be planning peace talks on Wednesday.\nAs winter deepens, strikes on energy infrastructure remain Ukraine's most urgent problem, and both sides are continuing their reciprocal attacks.", "time": "40 мин", "timeEn": "40 min", "title": "Орос Запорожье, Киевийн чиглэлд томоохон агаарын цохилт өгч, Таганрогт найман хүн амиа алдлаа", "titleEn": "Russia launches massive air attack on Zaporizhzhia and Kyiv regions as eight die in Taganrog strike"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/View%20of%20city%20of%20Tehran%202018.jpg?width=760", "text": "Иран лхагва гарагт түлш хэмнэх зорилгоор төрийн байгууллагууд болон сургуулиудыг улс даяар хаалаа. Дайн болон хориг арга хэмжээ эрчим хүчний хангамжид хүнд дарамт учруулж байгаа нөхцөлд хийг хэмнэх арга хэмжээ авч буйг тус улсын удирдлага тайлбарлаж байна.\nАНУ-ын Сангийн сайд Скотт Бессент Ираны эсрэг тэнгисийн бүслэлт нь тус улсыг нефтийн орлогоо алдахад ойртуулсан гэж мэдэгдсэн бол Тегеран нөхцөл байдлыг эрчим хүчний менежментийн асуудал гэж танилцуулж байна. Хоёр талын мэдэгдэл хоорондоо эрс зөрж байгаа нь мэдээллийн дайны нэг хэсэг гэж ажиглагчид үзэж байна.\nМөн өдөр Их Британийн цагдаа давхар иргэншилтэй Сиаваш Растинифардыг Иранд тагнуул хийсэн хэрэгт буруутгаснаа зарлаж, Ираны элчин сайдыг дуудан тайлбар шаардсан нь Тегеран, барууны орнуудын харилцаа улам хурцдаж буйг харууллаа.\nЭрчим хүчний хомсдол өвлийн улиралд гүнзгийрэх эрсдэлтэй байгаа бөгөөд хаалтын арга хэмжээ цаашид үргэлжлэх эсэх нь хангамжийн нөхцөлөөс хамаарах юм.", "textEn": "Iran closed government offices and schools nationwide on Wednesday to save fuel. With war and sanctions placing heavy strain on energy supplies, the country's leadership explained the measure as a step to conserve gas.\nUS Treasury Secretary Scott Bessent said the naval blockade on Iran would soon prevent it from selling any more of its oil, while Tehran presents the situation as an energy-management issue. Observers say the sharply conflicting statements are part of an information war.\nOn the same day, British police charged dual UK-Iranian national Siavash Rastinifard with spying for Iran, and the Iranian ambassador was summoned, underlining the further deterioration of relations between Tehran and Western countries.\nThe energy shortage risks deepening in the winter season, and whether the closures continue will depend on the supply situation.", "time": "45 мин", "timeEn": "45 min", "title": "Иран түлш хэмнэх зорилгоор төрийн байгууллага, сургуулиудыг улс даяар хаалаа", "titleEn": "Iran shuts government offices and schools nationwide to conserve fuel"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Knesset%20Israeli%20Parliament%20Building%20%2843215399811%29.jpg?width=760", "text": "Израилын Ерөнхий сайдаар сонгогдсон Гади Айзенкотын шинэ засгийн газар пүрэв гарагт парламентад итгэл хүлээх эсэхээ шалгуулах гэж байна. Кнессетийн даргын албанаас мэдээлснээр санал хураалт пүрэв гарагт явагдах бөгөөд Айзенкотын «Яшар» нам хэт Ортодокс «Нэгдсэн Тора иудаизм» намтай эвслийн тохиролцоонд хүрсэн байна.\nАрмийн дарга асан Айзенкот улс орныхоо олон улсын нэр хүндийг сэргээхийг тэргүүлэх зорилгоо болгож байгаа бөгөөд шинжээчид түүнийг суурьшсан иргэдийн хүчирхийллийг хязгаарлаж, Ираны асуудлаар Трамптай зөвшилцөх хандлагатай гэж үнэлж байна. Гэсэн хэдий ч Газад цэргээ үлдээх байр суурь хэвээр байх төлөвтэй байна.\nЭвслийн тохиролцоо нь шашны намын дэмжлэгийг баталгаажуулсан ч засгийн газрын бүрэлдэхүүн, бодлогын чиглэл нь итгэл хүлээх санал хураалтын дараа эцэслэн тодорхой болно. Сөрөг хүчний зүгээс эсэргүүцлийн жагсаал уриалсан мэдээлэл ч гарч байна.\nШинэ засгийн газар байгуулагдах нь Ойрхи Дорнодын хурцадмал нөхцөл, Газын асуудал, АНУ-тай харилцах харилцаанд шууд нөлөөлөх үйл явдал юм.", "textEn": "Israel's Prime Minister-elect Gadi Eisenkot's new government will face a confidence vote in parliament on Thursday, according to the office of the Knesset speaker. Eisenkot's Yashar party has reached a coalition deal with the ultra-Orthodox United Torah Judaism party.\nFormer army chief Eisenkot has made repairing his country's global image a priority, and analysts expect him to curb settler violence and defer to Trump on Iran, while keeping troops in Gaza.\nThe coalition deal secures the religious party's support, but the government's composition and policy direction will be finalised after the confidence vote. There are also reports of opposition calls for protests.\nThe formation of a new government is an event with direct implications for the tense situation in the Middle East, the Gaza issue and relations with the United States.", "time": "55 мин", "timeEn": "55 min", "title": "Израилд Гади Айзенкотын шинэ засгийн газар пүрэв гарагт парламентаар итгэл хүлээх эсэхээ шалгуулна", "titleEn": "Eisenkot's new government in Israel faces Knesset confidence vote on Thursday"},
  {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016%20UIAA%20Ice%20Climbing%20World%20Tour%20Cheongsong%20-%20220.jpg?width=760", "text": "Олон улсын уулын спортын холбоо (UIAA) мөсөнд авирах спортын 2026 оны дэлхийн чансааг шинэчлэн гаргалаа. Энэ оны сүүлийн чансаагаар эмэгтэйчүүдийн «speed» буюу хурдны төрөлд Монгол Улсын тамирчин Н.Сэлэнгэ 310 оноогоор тэргүүлжээ. Тэрээр сүүлийн хоёр жил дараалан дэлхийн чансааг тэргүүлж байгаа юм.\nЭрэгтэйчүүдийн хурдны төрлөөр дэлхийн чансааны эхний аравт Монголын гурван тамирчин багтсан байна. Тодруулбал, Чулуунбаатарын Мандахбаяр 196 оноогоор гуравдугаарт, Отгонбаярын Сайнжаргал 156 оноогоор зургаадугаарт, Нямдоогийн Хэрлэн 142 оноогоор долоодугаарт тус тус эрэмбэлэгджээ.\nМөсөнд авиралт нь Монголын тамирчдын сүүлийн жилүүдэд тогтвортой амжилт үзүүлж байгаа өвлийн спортын төрлүүдийн нэг бөгөөд хурдны төрөл нь тамирчнаас хүч, техник, төвлөрлийг нэгэн зэрэг шаарддаг онцлогтой.\nДэлхийн чансааг тэргүүлэх нь ирэх улирлын дэлхийн цомын тэмцээнүүдэд оролцох эрх, байрлалыг тодорхойлоход чухал ач холбогдолтой бөгөөд монгол тамирчдын бэлтгэлийн үр дүнг олон улсад баталгаажуулсан амжилт боллоо.", "textEn": "The International Climbing and Mountaineering Federation (UIAA) has released its updated 2026 world rankings for ice climbing. In the final rankings of the year, Mongolian athlete N. Selenge topped the women's speed discipline with 310 points, leading the world rankings for the second consecutive year.\nThree Mongolian athletes also placed in the top ten of the men's speed rankings: Chuluunbaatar's Mandakhbayar ranked third with 196 points, Otgonbayar's Sainjargal sixth with 156 points, and Nyamdoo's Kherlen seventh with 142 points.\nIce climbing is one of the winter sports in which Mongolian athletes have achieved consistent success in recent years, and the speed discipline demands strength, technique and concentration at the same time.\nLeading the world rankings matters for qualification and seeding at next season's World Cup events, and confirms the results of the Mongolian athletes' preparation on the international stage.", "time": "20 мин", "timeEn": "20 min", "title": "Н.Сэлэнгэ мөсөнд авирах спортын хурдны төрөлд дэлхийн чансааг хоёр дахь жилдээ тэргүүллээ", "titleEn": "N. Selenge tops world ice climbing speed rankings for a second straight year"},
  {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ryogoku%20Kokugikan%20wall.JPG?width=760", "text": "Токиогийн Рёогокү Кокүгикан ордонд болсон Бүх Японы сүмогийн аварга шалгаруулах тэмцээнд Монголын залуу бөх Алтангэрэлийн Дэлгэрбат түрүүлж, «сонирхогчдын ёкозүна» цол хүртлээ. Тэрээр шигшээ барилдаанд хоёр удаагийн аварга Шүн Икедаг ялсан байна.\nНиппон спортын шинжлэх ухааны их сургуулийн гуравдугаар курсийн оюутан Дэлгэрбат нь мэргэжлийн сүмогоос гаднах хамгийн хүнд тэмцээн гэж тооцогддог тус тэмцээнд түрүүлсэн Монголын хоёр дахь бөх болсон юм. Монгол бөхчүүд Японы мэргэжлийн сүмод ёкозүна Хошорюү, озеки Киришима нарын амжилтаар танигдсан хэвээр байна.\nТэмцээнд өөр нэгэн ирээдүйтэй монгол залуу ч амжилттай оролцсон нь мэргэжлийн сүмогийн дараагийн үеийг Монголын бөхчүүд үргэлжлүүлэх боломжтойг харууллаа гэж Японы хэвлэл онцолжээ.\nСонирхогчдын шатанд ийм амжилт үзүүлэх нь мэргэжлийн сүмогийн дохёонд гарах замналын чухал алхам бөгөөд Дэлгэрбатын цаашдын замналыг сүмо сонирхогчид анхааралтай ажиглах нь гарцаагүй.", "textEn": "Mongolian wrestler Altangerel Delgerbat has won the All-Japan Sumo Championships at Tokyo's Ryogoku Kokugikan, earning the title of amateur yokozuna. In the final he defeated two-time former champion Shun Ikeda.\nDelgerbat, a third-year student at Nippon Sport Science University, became only the second Mongolian to win what is widely considered the toughest tournament outside professional sumo. Mongolian wrestlers remain prominent in professional sumo through yokozuna Hoshoryu and ozeki Kirishima.\nAnother promising young Mongolian also performed successfully at the tournament, which Japanese media noted as a sign that Mongolian wrestlers may carry the next generation of professional sumo.\nSuccess at the amateur level is an important step toward the professional dohyo, and sumo fans will be watching Delgerbat's future path with close attention.", "time": "25 мин", "timeEn": "25 min", "title": "Монгол залуу А.Дэлгэрбат Японы сонирхогчдын сүмогийн аварга болж, «сонирхогчдын ёкозүна» цол хүртлээ", "titleEn": "Mongolian student Delgerbat wins All-Japan amateur sumo title, earning amateur yokozuna rank"},
  {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2026%20Library%20of%20Congress%20National%20Book%20Festival%20%2826th%20annual%29%20at%20the%20Walter%20E.%20Washington%20Convention%20Center%2C%20Washington%2C%20D.C.%20on%20August%2022%2C%202026%20-%2013.jpg?width=760", "text": "Монгол Улсын Төрийн шагналт, яруу найрагч Р.Чойномын мэндэлсний 90 жилийн ойд зориулсан «Р.Чойном-90» судлал, шинжлэлийн улсын уралдааны шагнал гардуулах ёслол, эрдэм шинжилгээний хурал, гэрэл зургийн үзэсгэлэн өнөөдөр Монгол Улсын Үндэсний номын санд зохион байгуулагдана.\nР.Чойном нь Монголын орчин үеийн яруу найргийн тод төлөөлөгчдийн нэг бөгөөд түүний шүлэг, найраглал нь эрх чөлөө, хүний дотоод ертөнцийг гүнзгий илэрхийлснээрээ уншигчдын сэтгэлд хоногшсон байдаг. Түүний уран бүтээлийг судлах нь Монголын уран зохиолын түүхийг ойлгох чухал хэсэг юм.\nУлсын уралдаан нь судлаач, эрдэмтдийг Чойномын өв, уран бүтээлийн талаарх шинэ судалгаагаа танилцуулах талбар болж, гэрэл зургийн үзэсгэлэн нь найрагчийн амьдрал, цаг үеийг дүрслэн харуулах юм.\nОйн арга хэмжээнүүд нь сонгодог уран бүтээлчийн өвийг залуу үед таниулах, утга зохиолын судалгааг дэмжих зорилготой бөгөөд номын сан, их сургуулиудын хамтын ажиллагаагаар зохион байгуулагдаж байна.", "textEn": "The awards ceremony of the 'R. Choinom-90' national research competition, an academic conference and a photography exhibition, dedicated to the 90th anniversary of the birth of State Laureate poet R. Choinom, will be held today at the National Library of Mongolia.\nR. Choinom is one of the most distinctive voices of modern Mongolian poetry, and his poems are remembered for their deep expression of freedom and the inner world of the individual. Studying his work is an important part of understanding the history of Mongolian literature.\nThe national competition gives scholars a platform to present new research on Choinom's legacy and work, while the photography exhibition portrays the poet's life and era.\nThe anniversary events aim to introduce the classic author's heritage to younger generations and to support literary research, organised in cooperation between the library and universities.", "time": "30 мин", "timeEn": "30 min", "title": "«Р.Чойном-90» улсын уралдааны шагнал гардуулах ёслол, эрдэм шинжилгээний хурал өнөөдөр Үндэсний номын санд болно", "titleEn": "'R. Choinom-90' national competition awards, conference and photo exhibition held today at the National Library"},
  {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Moore%27s%20Law%20Update%20%E2%80%94%20for%20128%20years%20-%2054181414828.jpg?width=760", "text": "АНУ-ын эрх баригчид Megaspeed компанитай холбоотой гүйцэтгэх захирлыг 2.5 тэрбум ам.долларын өртөгтэй Nvidia чипийг хууль бусаар нийлүүлсэн гэх хэрэгт буруутгалаа. Энэ нь Nvidia-тай холбоотой чипийн хууль бус эргэлтийн талаар мэдэгдэж буй анхны эрүүгийн хэрэг гэж мэдээлэгдэж байна.\nХиймэл оюуны тооцоололд хэрэглэгддэг өндөр хүчин чадалтай чипүүд нь АНУ-ын экспортын хяналтын гол объект бөгөөд тэдгээрийг гуравдагч орноор дамжуулан хоригт хамрагдсан чиглэлд нийлүүлэх оролдлого сүүлийн жилүүдэд хяналтын байгууллагуудын анхаарлын төвд орсон.\nХэрэг нь АНУ, Хятадын технологийн өрсөлдөөн, экспортын хяналтын хэрэгжилтийг чангатгах бодлогын хүрээнд гарч байгаа бөгөөд удахгүй болох «Их 20»-ийн дээд хэмжээний уулзалтын өмнөх технологийн аюулгүй байдлын маргааны нэг хэсэг гэж ажиглагчид үзэж байна.\nБуруутгагдаж буй тал гэм буруугаа хүлээгээгүй бөгөөд хэргийн мөрдөн шалгах ажиллагаа үргэлжилж байгаа тул эцсийн дүгнэлтийг шүүхийн шийдвэр гарсны дараа хийх боломжтой юм.", "textEn": "US authorities have indicted an executive linked to Megaspeed in a case involving the alleged smuggling of Nvidia chips worth USD 2.5 billion. It is reported to be the first known criminal prosecution over the diversion of Nvidia-related chips.\nHigh-performance chips used in artificial intelligence computing are a central object of US export controls, and attempts to route them through third countries to restricted destinations have been a focus of enforcement agencies in recent years.\nThe case arises amid US-China technology competition and a policy of tightening export-control enforcement, and observers see it as part of the technology-security disputes ahead of the upcoming G20 summit.\nThe accused has not admitted guilt, and as the investigation continues, final conclusions will only be possible after a court decision.", "time": "35 мин", "timeEn": "35 min", "title": "АНУ 2.5 тэрбум ам.долларын Nvidia чипийн хууль бус нийлүүлэлтийн хэрэгт гүйцэтгэх захирлыг буруутгалаа", "titleEn": "US indicts executive in USD 2.5 billion Nvidia chip-smuggling case"},
  {"cat": "oronnutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/202408%20Around%20the%20tourist%20camp%20%22X%D3%A9%D1%81%D3%A9%D0%B3%20T%D1%83%D1%80%22%2021.jpg?width=760", "text": "Ховд аймагт энэ өвөл 1,702 өрхийн сая гаруй толгой мал отроор өвөлжиж байгаа тухай мэдээлэл гарлаа. Отор нь малын бэлчээрийн нөөцийг зохистой ашиглах, цаг агаарын хүндрэлээс сэргийлэх зорилгоор малчид улирлын чанартай нүүдэллэн өвөлждөг уламжлалт арга юм.\nӨвлийн улиралд баруун бүсийн нутгаар цас, жавар хүчтэй байх эрсдэл өндөр байдаг тул отрын өрхүүдийн өвс, тэжээлийн нөөц, малын хашаа хорооны бэлтгэл онцгой ач холбогдолтой. Аймгийн удирдлага отрын чиглэл, байршлыг зохицуулж, малчдад дэмжлэг үзүүлэх ажлыг зохион байгуулдаг.\nМал, тэжээвэр амьтдын улсын тооллого арванхоёрдугаар сарын 7-17-ны өдрүүдэд улсын хэмжээнд зохион байгуулагдаж байгаа нь малын тоо толгой, бүтцийг нарийвчлан тогтоох, өвөлжилтийн бэлтгэлийг үнэлэхэд чухал мэдээлэл болох юм.\nЦаг агаарын урьдчилсан мэдээгээр ихэнх нутгаар жавартай хүйтэн, салхитай байх төлөвтэй байгаа тул малчид отрын нүүдлээ цаг агаартай уялдуулан зохион байгуулахыг анхааруулж байна.", "textEn": "More than a million head of livestock belonging to 1,702 households are wintering on otor migration in Khovd Province this winter, it has been reported. Otor is the traditional practice by which herders move seasonally to use pasture reserves wisely and guard against severe weather.\nIn the western region, the risk of heavy snow and severe frost is high in winter, so otor households' reserves of hay and fodder and the preparation of animal shelters are of particular importance. The provincial administration coordinates otor routes and locations and organises support for herders.\nThe nationwide livestock and domestic animal census, being conducted from December 7 to 17, will provide important data for establishing herd numbers and structure and assessing winter preparedness.\nWith frosty, windy weather forecast across most of the country, herders are being advised to schedule their otor movements in line with the weather.", "time": "40 мин", "timeEn": "40 min", "title": "ХОВД: 1,702 өрхийн сая гаруй толгой мал отроор өвөлжиж байна", "titleEn": "KHOVD: More than a million head of livestock from 1,702 households wintering on otor migration", "region": "khovd"},
  {"cat": "oronnutag", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kerulen.jpg?width=760", "text": "Дорнод аймгийн Чойбалсан хотын гэр хорооллын 10 дугаар багт 2.2 тэрбум төгрөгийн хөрөнгө оруулалтаар дулааны шугам татах ажил хийхээр болсон тухай мэдээлэл гарлаа. Төсөл хэрэгжсэнээр гэр хорооллын айл өрхүүд төвлөрсөн дулаан хангамжид холбогдох боломж бүрдэх юм.\nГэр хорооллын дулаан хангамжийг сайжруулах нь өвлийн улиралд агаарын бохирдлыг бууруулах, айл өрхийн амьдрах нөхцөлийг дээшлүүлэх чухал арга хэмжээ бөгөөд зуухны утаа нь зүүн бүсийн төв хотын хувьд ч тулгамдсан асуудал хэвээр байна.\nДулааны шугамын ажил нь зураг төсөл, барилга угсралт, туршилт тохируулгын үе шатыг дамжин хэрэгжих бөгөөд орон нутгийн төсөв, хөрөнгө оруулалтын төлөвлөгөөнд тусгагдсан байна.\nОрон нутагт инженерийн дэд бүтцийг гэр хороолол руу тэлэх ажил шат дараатай хийгдэж байгаа бөгөөд энэ төсөл нь Чойбалсан хотын хөгжлийн төлөвлөгөөний нэг хэсэг юм.", "textEn": "A heating pipeline worth MNT 2.2 billion will be built in the 10th bagh ger district of Choibalsan city, Dornod Province, it has been reported. Once the project is completed, households in the ger district will be able to connect to centralised heating.\nImproving heating supply in ger districts is an important measure for reducing winter air pollution and improving living conditions, and stove smoke remains a pressing issue for the eastern region's central city as well.\nThe pipeline work will proceed through design, construction and testing phases, and is included in the local budget and investment plan.\nEngineering infrastructure is being extended into ger districts in the provinces step by step, and this project forms part of Choibalsan city's development plan.", "time": "1 цаг", "timeEn": "1 hour", "title": "ДОРНОД: Чойбалсан хотын гэр хорооллын 10 дугаар багт 2.2 тэрбум төгрөгөөр дулааны шугам татна", "titleEn": "DORNOD: MNT 2.2 billion heating pipeline to be built in Choibalsan's 10th bagh ger district", "region": "dornod"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-10", "items": [{"code": "USD", "mnt": 3615.83, "chg": 1}, {"code": "EUR", "mnt": 3927.88, "chg": 1}, {"code": "JPY", "mnt": 22.52, "chg": 0}, {"code": "CNY", "mnt": 541.6, "chg": -1}, {"code": "KRW", "mnt": 2.74, "chg": 0}, {"code": "RUB", "mnt": 43.22, "chg": 0}, {"code": "GBP", "mnt": 4698.28, "chg": 0}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -28,
    "code": 1
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 8,
    "code": 2
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": 3,
    "code": 55
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -7,
    "code": 71
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -5,
    "code": 71
  }
];
function wIcon(code){
  if(code === 0) return "☀️";
  if(code === 1) return "🌤️";
  if(code === 2) return "⛅";
  if(code === 3) return "☁️";
  if(code === 45 || code === 48) return "🌫️";
  if(code === 51 || code === 53 || code === 55 || code === 80) return "🌦️";
  if(code === 56 || code === 57 || code === 61 || code === 63 || code === 65 || code === 66 || code === 67 || code === 81 || code === 82) return "🌧️";
  if(code === 71 || code === 73 || code === 75 || code === 77 || code === 85 || code === 86) return "❄️";
  if(code >= 95) return "⛈️";
  return "🌡️";
}
function fmtRate(v){
  if(v >= 100) return Math.round(v).toLocaleString("en-US");
  return v.toFixed(2);
}
function renderData(){
  const parts = [];
  RATES.items.forEach(r=>{
    let arrow = "";
    if(r.chg > 0) arrow = ' <span class="up">▲</span>';
    else if(r.chg < 0) arrow = ' <span class="down">▼</span>';
    parts.push(`<span class="tk"><b>${r.code}</b> ${fmtRate(r.mnt)}₮${arrow}</span>`);
  });
  WEATHER.forEach(w=>{
    const name = LANG === "en" ? w.cityEn : w.city;
    const t = w.temp > 0 ? "+" + w.temp : "" + w.temp;
    parts.push(`<span class="tk">${wIcon(w.code)} ${name} ${t}°C</span>`);
  });
  const html = parts.join('<span style="color:#666">•</span>');
  const track = document.getElementById("tickerTrack");
  if(track) track.innerHTML = html + '<span style="color:#666">•</span>' + html + '<span style="color:#666">•</span>';
  const usd = RATES.items.find(r=>r.code === "USD");
  const ue = document.getElementById("usdText");
  if(ue && usd) ue.textContent = "USD: " + fmtRate(usd.mnt) + "₮";
  const wt = document.getElementById("weatherText");
  const ub = WEATHER[0];
  if(wt && ub) wt.textContent = wIcon(ub.code) + " " + (LANG === "en" ? ub.cityEn : ub.city) + " " + (ub.temp > 0 ? "+" + ub.temp : ub.temp) + "°C";
}
function refreshWeather(){
  WEATHER.forEach((w, idx)=>{
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + w.lat + "&longitude=" + w.lon + "&current=temperature_2m%2Cweather_code&timezone=" + encodeURIComponent(w.tz);
    fetch(url).then(r=>r.json()).then(d=>{
      if(d && d.current){ WEATHER[idx].temp = Math.round(d.current.temperature_2m); WEATHER[idx].code = d.current.weather_code; renderData(); }
    }).catch(()=>{});
  });
}

const VIDEOS = [
  {"yt": "-9A3ef4XkdU", "title": "ЭЭЛЖИТ БУС СОНГУУЛИЙН ТОВ ТОГТООНО", "titleEn": "Early presidential election date to be set", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "ftCJRLJJ3KU", "title": "Анхдугаар үндсэн хуулиа баталсны 102 жилийн ой", "titleEn": "102nd anniversary of the first Constitution", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "KDvFKcJ06Bg", "title": "Тусгай сурвалжилга: ТӨЛӨӨЛӨГЧДИЙН ДАВХАР ДЭЭЛ", "titleEn": "Special report: The double deel of deputies", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"},
  {"yt": "Uo9uRSu8D3A", "title": "Тусгай сурвалжилга: ТЕНДЕРИЙН ЦААНА", "titleEn": "Special report: Behind the tenders", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"}
];

const AUTHORS = [
  {name:"Эдийн засгийн тоймч", nameEn:"Economics columnist", quote:"“Төсвийн сахилга бат бол хөгжлийн эхлэл”", quoteEn:"“Budget discipline is the foundation of development”"},
  {name:"Нийгмийн тоймч", nameEn:"Society columnist", quote:"“Боловсролд оруулсан хөрөнгө хэзээ ч хоосон байдаггүй”", quoteEn:"“Investment in education is never wasted”"},
  {name:"Улс төрийн тоймч", nameEn:"Politics columnist", quote:"“Ил тод байдал итгэлийг бий болгодог”", quoteEn:"“Transparency builds trust”"},
  {name:"Соёлын тоймч", nameEn:"Culture columnist", quote:"“Соёл бол үндэстний санах ой”", quoteEn:"“Culture is the memory of a nation”"}
];

// ===== Рендер =====
function cardHTML(a, cls){
  return `<article class="feat-card ${cls||''}" onclick="openArticle(${a.id})">
    <div class="imgwrap"><img src="${a.img}" alt="" loading="lazy"></div>
    <h3>${aTitle(a)}</h3><p class="time">${aTime(a)}</p></article>`;
}
function latestHTML(a){
  return `<div class="latest-item" onclick="openArticle(${a.id})">
    <img src="${a.img}" alt="" loading="lazy">
    <div><h4>${aTitle(a)}</h4><p class="time">${aTime(a)}</p></div></div>`;
}
function miniHTML(a){
  return `<div class="mini-row" onclick="openArticle(${a.id})">
    <img src="${a.img}" alt="" loading="lazy">
    <div><h4>${aTitle(a)}</h4><p class="time">${aTime(a)}</p></div></div>`;
}
function colHTML(cat, elId){
  const list = ARTICLES.filter(a=>a.cat===cat);
  const el = document.getElementById(elId);
  if(!list.length){ el.innerHTML = `<p>${t("no_news")}</p>`; return; }
  el.innerHTML = `<div class="col-lead" onclick="openArticle(${list[0].id})">
      <img src="${list[0].img}" alt=""><h3>${aTitle(list[0])}</h3></div>`
    + list.slice(1,3).map(miniHTML).join("");
}

let currentCat = "home";
function renderHome(){
  document.getElementById("latestList").innerHTML = ARTICLES.map(latestHTML).join("");
  const f = document.getElementById("featuredArea");
  const lead = ARTICLES[0], mid = ARTICLES[1], row = ARTICLES.slice(2,5);
  f.innerHTML = `
    <article class="feat-card feat-lead" onclick="openArticle(${lead.id})">
      <div class="imgwrap"><img src="${lead.img}" alt=""><span class="time-tab">◷ ${aTime(lead)}</span></div>
      <h3>${aTitle(lead)}</h3>
    </article>
    <article class="feat-card feat-mid" onclick="openArticle(${mid.id})">
      <div class="imgwrap"><img src="${mid.img}" alt=""></div>
      <h3>${aTitle(mid)}</h3><p class="time">${aTime(mid)}</p>
    </article>
    <div class="feat-row">${row.map(a=>cardHTML(a)).join("")}</div>`;
  colHTML("uls-tor","politicsCol");
  colHTML("niigem","societyCol");
  renderData();
  document.getElementById("videoGrid").innerHTML = VIDEOS.map((v,i)=>`
    <div class="video-card" onclick="openVideo(${i})">
      <div class="imgwrap"><img src="https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg" alt="" loading="lazy"><span class="play-badge">▶</span></div>
      <h4>${LANG === "en" ? (v.titleEn || v.title) : v.title}</h4><p class="vsrc">${LANG === "en" ? "Source: " : "Эх сурвалж: "}${LANG === "en" ? (v.srcEn || v.src) : v.src}</p></div>`).join("");
  document.getElementById("authorsRow").innerHTML = AUTHORS.map(a=>`
    <div class="author-card"><p class="a-name">${t("author_prefix")}${LANG === "en" ? a.nameEn : a.name}</p><p class="a-quote">${LANG === "en" ? a.quoteEn : a.quote}</p></div>`).join("");
  const wg = document.getElementById("worldGrid");
  if(wg) wg.innerHTML = ARTICLES.filter(a=>a.cat==="delhii").slice(0,4).map(a=>`
    <div class="local-card" onclick="openArticle(${a.id})">
      <img src="${a.img}" alt="" loading="lazy"><h4>${aTitle(a)}</h4>
      <p class="time">${aTime(a)}</p></div>`).join("");
  document.getElementById("localGrid").innerHTML = ARTICLES.filter(a=>a.cat==="oron-nutag").map(a=>`
    <div class="local-card" onclick="openArticle(${a.id})">
      <img src="${a.img}" alt="" loading="lazy"><h4>${aTitle(a)}</h4>
      <span class="region-tag">→ ${aRegion(a)}</span></div>`).join("");
  if(currentCat !== "home" && currentCat !== "video"){
    const list = ARTICLES.filter(a=>a.cat===currentCat);
    document.getElementById("catViewTitle").textContent = catName(currentCat);
    document.getElementById("catGrid").innerHTML = list.length ? list.map(a=>cardHTML(a)).join("") : `<p>${t("no_cat")}</p>`;
  }
  showTrend(true);
}

// ===== Хэл солих =====
function applyLang(){
  document.documentElement.lang = LANG === "en" ? "en" : "mn";
  document.title = t("doc_title");
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent = t(el.dataset.i18n); });
  const inp = document.getElementById("searchInput");
  if(inp) inp.placeholder = t("search_ph");
  const w = document.getElementById("weatherText");
  if(w) w.textContent = t("weather");
  document.querySelectorAll(".js-logo-name").forEach(el=>{ el.textContent = LANG === "en" ? "TANA" : "ТАНА"; });
  document.querySelectorAll(".js-logo-suffix").forEach(el=>{ el.textContent = LANG === "en" ? ".mn" : ".мн"; });
  const lb = document.getElementById("langBtn");
  if(lb) lb.textContent = LANG === "en" ? "MN" : "EN";
  const now = new Date();
  document.getElementById("todayDate").textContent = t("today") + (now.getMonth()+1) + "/" + now.getDate();
  renderHome();
}
function setLang(l){
  LANG = l;
  localStorage.setItem("tana-lang", l);
  applyLang();
}
function toggleLang(){ setLang(LANG === "en" ? "mn" : "en"); }

// ===== Чиглүүлэлт =====
function setActive(cat){
  document.querySelectorAll(".mainnav a").forEach(a=>a.classList.toggle("active", a.dataset.cat===cat));
}
function navGo(e, cat){
  e.preventDefault();
  document.getElementById("mainnav").classList.remove("open");
  setActive(cat);
  const catView = document.getElementById("catView");
  const homeTop = document.getElementById("homeTop");
  if(cat==="video"){ document.querySelector(".video-band").scrollIntoView({behavior:"smooth"}); return; }
  currentCat = cat;
  if(cat==="home"){ catView.style.display="none"; homeTop.style.display=""; window.scrollTo({top:0,behavior:"smooth"}); return; }
  const list = ARTICLES.filter(a=>a.cat===cat);
  document.getElementById("catViewTitle").textContent = catName(cat);
  document.getElementById("catGrid").innerHTML = list.length ? list.map(a=>cardHTML(a)).join("") : `<p>${t("no_cat")}</p>`;
  catView.style.display="block"; homeTop.style.display="none";
  window.scrollTo({top:0,behavior:"smooth"});
}
function goHome(e){ e.preventDefault(); navGo(e,"home"); }

// ===== Дэлгэрэнгүй =====
function openArticle(id){
  const a = ARTICLES.find(x=>x.id===id); if(!a) return;
  document.getElementById("modalImg").src = a.img;
  document.getElementById("modalCat").textContent = catName(a.cat);
  document.getElementById("modalTitle").textContent = aTitle(a);
  document.getElementById("modalTime").textContent = "◷ " + aTime(a);
  document.getElementById("modalText").textContent = aText(a);
  document.getElementById("articleModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeArticle(){
  document.getElementById("articleModal").classList.remove("open");
  document.body.style.overflow = "";
}
document.getElementById("articleModal").addEventListener("click", e=>{ if(e.target.id==="articleModal") closeArticle(); });

// ===== Видео =====
function openVideo(i){
  const v = VIDEOS[i]; if(!v) return;
  document.getElementById("videoFrame").src = "https://www.youtube-nocookie.com/embed/" + v.yt + "?autoplay=1&rel=0";
  document.getElementById("videoTitle").textContent = LANG === "en" ? (v.titleEn || v.title) : v.title;
  document.getElementById("videoSrc").textContent = (LANG === "en" ? "Source: " : "Эх сурвалж: ") + (LANG === "en" ? (v.srcFullEn || v.srcEn || v.src) : (v.srcFull || v.src));
  document.getElementById("videoModal").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeVideo(){
  document.getElementById("videoModal").classList.remove("open");
  document.getElementById("videoFrame").src = "";
  document.body.style.overflow = "";
}
document.getElementById("videoModal").addEventListener("click", e=>{ if(e.target.id==="videoModal") closeVideo(); });

// ===== Хайлт =====
document.getElementById("searchBtn").addEventListener("click", ()=>{
  document.getElementById("searchbox").classList.toggle("open");
  document.getElementById("searchInput").focus();
});
function doSearch(){
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const box = document.getElementById("searchResults");
  if(!q){ box.innerHTML=""; return; }
  const found = ARTICLES.filter(a=>a.title.toLowerCase().includes(q) || (a.titleEn||"").toLowerCase().includes(q));
  box.innerHTML = found.length
    ? found.map(a=>`<a href="#" onclick="event.preventDefault();openArticle(${a.id})">${aTitle(a)}</a>`).join("")
    : `<p style='padding:10px 4px'>${t("no_result")}</p>`;
}

// ===== Бусад =====
document.getElementById("burger").addEventListener("click", ()=>document.getElementById("mainnav").classList.toggle("open"));
let ti = 0;
function showTrend(reset){
  if(reset) ti = 0;
  const trends = ARTICLES.slice(0,5);
  document.getElementById("trendText").textContent = aTitle(trends[ti % trends.length]);
  ti++;
}
setInterval(()=>showTrend(false), 5000);
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", ()=>toTop.classList.toggle("show", window.scrollY>500));
toTop.addEventListener("click", ()=>window.scrollTo({top:0,behavior:"smooth"}));

applyLang();
refreshWeather();
