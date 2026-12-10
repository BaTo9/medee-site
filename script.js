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

// ===== Бодит мэдээнүүд (2026-12-11) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/ErdenetF%C3%A1brica.jpg?width=1000", "text": "Ерөнхий сайд Н.Учрал арванхоёрдугаар сарын 10-ны чуулганы нэгдсэн хуралдаанд төрийн өмчит компанийн талаар баримтлах өмчлөлийн бодлогыг батлах тогтоолын төслийг танилцууллаа. Засгийн газраас арванхоёрдугаар сарын 1-нд өргөн мэдүүлсэн уг баримт бичиг нь төрийн өмчлөлийн зорилго, оролцооны үндэслэл, эзэмшлийн зохистой түвшнийг тодорхойлж, төрийн өмчийн үнэ цэн, үр өгөөжийг нэмэгдүүлэх суурь бодлого болох юм.\nТөлөвлөгөөний хамгийн анхаарал татсан хэсэг нь «Эрдэнэт үйлдвэр»-ийг нээлттэй хувьцаат компанийн хэлбэрт шилжүүлж, тухайн жилд хуваарилах ногдол ашгийн 24 хувийг хүртэх эрхтэй давуу эрхийн хувьцааг Монгол Улсын иргэн бүрд үнэ төлбөргүй эзэмшүүлэх санаа юм. Мөн төр арилжааны банкны үйл ажиллагаанд шууд оролцохгүй байх зарчмын хүрээнд «Төрийн банк» дахь төрийн эзэмшлийг тэг болгож, хувьцааг стратегийн хөрөнгө оруулагчдад нээлттэй санал болгохоор тусгажээ.\nНийт 169 төрийн өмчит компани, үйлдвэрийн газрын 107-г нь буюу 63.3 хувийг нэгтгэх, татан буулгах, хэлбэр болон төрийн эзэмшлийн хувь хэмжээг өөрчлөх замаар шинэчлэхээр төлөвлөсөн байна. Урьдчилсан байдлаар 29 компанийн хувьцааны тодорхой хэсгийг хөрөнгө оруулалтын багцад нэгтгэж, эхний шатанд багцын 25 орчим хувийг дотоод, гадаадын зах зээлд гарган 500 сая ам.долларын хөрөнгө оруулалт татахаар тооцжээ.\nШинэчлэлийн үндэслэл нь төрийн өмчит компаниуд 2025 оны байдлаар 60 их наяд төгрөгийн хөрөнгө удирдаж байгаа ч хөрөнгийн өгөөж нь ердөө 2.9 хувьтай байгаа явдал юм. Төлөөлөн удирдах зөвлөлийн хараат бус гишүүдийн хувийг 45-аас доошгүйд хүргэж, 2030 он гэхэд уул уурхайн компаниудын хөрөнгийн өгөөжийг 13.6 хувьд хүргэх зорилт дэвшүүлсэн байна.\nБодлогыг 2027-2030 онд гурван үе шаттай хэрэгжүүлэх бөгөөд хэлэлцүүлгээс УИХ дахь Ардчилсан намын бүлэг гурван хоногийн завсарлага авсан тул эцсийн шийдвэр хараахан гараагүй байна.", "textEn": "Prime Minister N. Uchral on December 10 presented to a plenary session of Parliament a draft resolution approving the ownership policy for state-owned companies. Submitted by the government on December 1, the document defines the purpose of state ownership, the grounds for state participation and the appropriate level of holdings, and is intended as the basic policy for raising the value and returns of state property.\nThe most eye-catching part of the plan is to convert the Erdenet plant into an open joint-stock company and give every citizen of Mongolia, free of charge, preferred shares entitling them to 24 percent of the dividends distributed in a given year. Under the principle that the state should not take part directly in commercial banking, the state holding in State Bank would also be reduced to zero, with the shares offered openly to strategic investors.\nOf 169 state-owned companies and enterprises, 107, or 63.3 percent, would be restructured by merger, liquidation, or changes to their form and to the size of the state holding. Preliminarily, portions of the shares of 29 companies would be pooled into an investment portfolio, about 25 percent of which would be offered on domestic and foreign markets in the first phase to attract USD 500 million in investment.\nThe rationale is that state-owned companies managed MNT 60 trillion in assets as of 2025, yet the return on assets was only 2.9 percent. Independent members would make up at least 45 percent of boards, and by 2030 the return on assets of mining companies is targeted to reach 13.6 percent.\nThe policy would be implemented in three phases in 2027-2030. The Democratic Party caucus in Parliament took a three-day break from the debate, so a final decision has not yet been taken.", "time": "15 мин", "timeEn": "15 min", "title": "«Эрдэнэт»-ийн ногдол ашгийн 24 хувийг иргэдэд хүртээх төрийн өмчийн шинэчлэлийг УИХ-д танилцууллаа", "titleEn": "State-ownership reform giving citizens 24 percent of Erdenet dividends presented to Parliament"},
  {"cat": "ediin-zasag", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ulaanbaatar%20Supermarket.jpg?width=760", "text": "Хэрэглээний бараа, үйлчилгээний үнэ арваннэгдүгээр сард өмнөх оны мөн үеэс 14.0 хувиар өссөн гэж Үндэсний статистикийн хороо мэдээллээ. Энэ нь 2022 оны арваннэгдүгээр сард 14.5 хувь байснаас хойших хамгийн өндөр үзүүлэлт бөгөөд өнгөрсөн оны мөн үеийн 8.2 хувиас 5.8 нэгж хувиар дээгүүр байна. Үнэ зөвхөн өмнөх сараас 1.1 хувиар нэмэгджээ.\nӨсөлтөд хүнсний бараа, ундаа, усны үнэ 19.7 хувь, согтууруулах ундаа, тамхи 22.1 хувь, тээвэр 21.3 хувь, боловсролын үйлчилгээ 17.7 хувиар өссөн нь голлон нөлөөлсөн байна. Нийт сагсаар барааны үнэ 14.9 хувь, үйлчилгээнийх 11.4 хувиар нэмэгджээ.\nУлаанбаатарт хэрэглээний үнэ жилийн хугацаанд 12.9 хувиар өссөн бол аймгуудаас Увсад хамгийн өндөр буюу 18.9 хувь, Сүхбаатарт хамгийн бага буюу 12.0 хувийн өсөлт бүртгэгдсэн байна.\nМонголбанк 2027 оноос инфляцын зорилтыг 5 хувь, хэлбэлзлийн зурвасыг хоёр нэгж хувь байхаар тогтоосон бөгөөд арваннэгдүгээр сарын түвшин энэ зорилтоос ихээхэн дээгүүр хэвээр байна.", "textEn": "Consumer prices rose 14.0 percent in November from a year earlier, the National Statistics Office has reported. It is the highest rate since November 2022, when inflation stood at 14.5 percent, and 5.8 percentage points above the 8.2 percent recorded a year earlier. Prices also rose 1.1 percent from the previous month.\nThe increase was driven mainly by food, drinks and water, up 19.7 percent; alcoholic beverages and tobacco, up 22.1 percent; transport, up 21.3 percent; and education services, up 17.7 percent. Across the full basket, goods prices rose 14.9 percent and services 11.4 percent.\nIn Ulaanbaatar consumer prices rose 12.9 percent over the year, while among the provinces Uvs recorded the highest increase at 18.9 percent and Sukhbaatar the lowest at 12.0 percent.\nThe Bank of Mongolia has set an inflation target of 5 percent from 2027, with a tolerance band of two percentage points, and the November level remains well above that target.", "time": "20 мин", "timeEn": "20 min", "title": "Инфляц арваннэгдүгээр сард 14 хувьд хүрч, дөрвөн жилийн дээд түвшинд очив", "titleEn": "Inflation reaches 14 percent in November, the highest in four years"},
  {"cat": "ediin-zasag", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2023.JPG?width=760", "text": "«Оюу толгой» компани 2026 оны эхний 11 сарын үйлдвэрлэл, санхүүгийн үзүүлэлтээ танилцууллаа. Тус хугацаанд 386 мянган тонн зэс, 447 мянган унц алт олборлож, 7.3 тэрбум ам.долларын борлуулалтын орлоготой ажиллан, татварт 4.1 их наяд төгрөг төлсөн байна. Зэсийн үйлдвэрлэл нь бүтэн жилийн 387 мянган тонн зорилтод бараг хүрчээ.\n2027 онд 485 мянган тонн зэс, 283 мянган унц алт олборлож, борлуулалтын орлогыг 7.7 тэрбум ам.долларт хүргэхээр төлөвлөсөн бөгөөд татварт төлөх 6.3 их наяд төгрөг нь 2027 оны улсын төсвийн орлогын 16 хувьтай тэнцэх дүн юм.\nЗасгийн газар ирэх онд гурван их наяд төгрөгийн ногдол ашиг авахаар тооцоолж байгаа талаар компанийн удирдлага хэлэлцээ үргэлжилж байгаа тул яг хэдэн төгрөгийг хэзээ өгөхийг одоогоор хэлэх боломжгүй гэв. Давуу эрхтэй хувьцаа гаргах, зээлдэгчидтэй хэлэлцэж хүүгийн зардлыг бууруулах зэрэг хувилбарыг ажлын хэсэг дээр ярилцаж байгаа аж.\nНогдол ашгийн хуваарилалт шударга байх, компанийн санхүүгийн боломжийн хүрээнд байх гэсэн хоёр зарчмыг талууд баримтална гэж удирдлага нь мэдэгдлээ.", "textEn": "Oyu Tolgoi has presented its production and financial results for the first 11 months of 2026. In that period it produced 386,000 tonnes of copper and 447,000 ounces of gold, recorded sales of USD 7.3 billion and paid MNT 4.1 trillion in taxes. Copper production has almost reached the full-year target of 387,000 tonnes.\nFor 2027 the company plans to produce 485,000 tonnes of copper and 283,000 ounces of gold, with sales of USD 7.7 billion, while the MNT 6.3 trillion it expects to pay in taxes equals 16 percent of state budget revenue for that year.\nOn the government's expectation of a MNT 3 trillion dividend next year, company executives said talks are continuing and it is not yet possible to say exactly how much would be paid and when. Options under discussion in the working group include issuing preferred shares and negotiating with lenders to reduce interest costs.\nExecutives said the parties would follow two principles: the dividend distribution must be fair, and it must stay within the company's financial capacity.", "time": "25 мин", "timeEn": "25 min", "title": "«Оюу толгой» эхний 11 сард 7.3 тэрбум ам.долларын орлого олж, ногдол ашгийн хэлэлцээ үргэлжилж байна", "titleEn": "Oyu Tolgoi earns USD 7.3 billion in first 11 months as dividend talks continue"},
  {"cat": "uls-tor", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=760", "text": "Долоо хоногийн өмнө Ардчилсан намаас гарснаа мэдэгдсэн Улсын Их Хурлын гишүүн С.Ганбаатар арванхоёрдугаар сарын 10-нд Иргэний зориг, ногоон намд элсэж байгаагаа зарлалаа. Тэрээр энэ шийдвэрээ тус намын ээлжит бус XIV их хурлын үеэр мэдэгдсэн байна.\nС.Ганбаатар энэ сарын 3-нд Ардчилсан намаас гарч байгаагаа мэдэгдсэн бөгөөд чуулганы нэгдсэн хуралдааны эхэнд УИХ-ын дарга С.Бямбацогт түүний УИХ дахь Ардчилсан намын бүлгээс албан ёсоор гарах хүсэлтийг хуульд заасны дагуу уншиж сонсгосон юм.\nТүүний намын гишүүнчлэлийн өөрчлөлт нь 2027 оны хоёрдугаар сарын 25-нд болох Ерөнхийлөгчийн ээлжит бус сонгуулийн өмнөх улс төрийн хөдөлгөөнүүдийн нэг гэж ажиглагчид үзэж байна. Парламентад суудалтай нам, эвслүүд л нэр дэвшигч дэвшүүлэх эрхтэй байдаг.\nС.Ганбаатар өмнө нь ч намын гишүүнчлэлээ өөрчилж байсан туршлагатай бөгөөд шинэ намдаа элссэн нь сонгуулийн өмнөх байрлалыг дахин зурахад нөлөөлөх үйл явдал боллоо.", "textEn": "Member of Parliament S. Ganbaatar, who announced a week earlier that he was leaving the Democratic Party, said on December 10 that he was joining the Civil Will-Green Party. He announced the decision during the party's extraordinary 14th congress.\nGanbaatar had announced his departure from the Democratic Party on December 3, and at the start of the plenary session Speaker S. Byambatsogt read out, as required by law, his request to formally leave the Democratic Party caucus in Parliament.\nObservers see the change of party membership as one of the political moves ahead of the early presidential election set for February 25, 2027. Only parties and coalitions holding parliamentary seats may field candidates.\nGanbaatar has changed party membership before, and his move to a new party is an event that will affect the redrawing of positions ahead of the election.", "time": "30 мин", "timeEn": "30 min", "title": "УИХ-ын гишүүн С.Ганбаатар Иргэний зориг, ногоон намд элслээ", "titleEn": "MP S. Ganbaatar joins the Civil Will-Green Party"},
  {"cat": "uls-tor", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2017%20Mongolian%20presidential%20election%20poll%20station%20in%20rural%20Mongolia.jpg?width=760", "text": "Ардчилал, хүний эрхийн өдрийг тохиолдуулан олон улсын судалгааны байгууллагуудын үнэлгээгээр Монгол Улсын байр суурийг нэгтгэн мэдээллээ. V-Dem хүрээлэнгийн «Либерал ардчиллын индекс 2026» судалгаагаар Монгол Улс өмнөх оноос зургаан байраар ахиж, дэлхийн 75 дугаар байрт эрэмбэлэгджээ.\n«Freedom House» байгууллагын «Freedom in the World 2026» тайланд Монгол Улс 100 онооноос 84 оноо авч, «Чөлөөт» орны ангилалд багтсан байна. Үүнээс улс төрийн эрхийн үзүүлэлтээр 40-өөс 36, иргэний эрх чөлөөгөөр 60-аас 48 оноо авчээ.\nКато хүрээлэнгийн «Хүний эрх чөлөөний индекс»-ээр 165 орноос 55 дугаарт, «Economist Intelligence Unit»-ийн ардчиллын индексээр 10 онооноос 6.60 оноотой «Гажигтай ардчилал» ангилалд багтсан бол International IDEA-гийн үнэлгээгээр төлөөллийн ардчиллаар 54, хууль дээдлэх ёсоор 88 дугаар байрт эрэмбэлэгдсэн байна.\nЭдгээр үнэлгээ нь Монгол бүс нутагтаа ардчилсан тогтолцоогоо хадгалж буй цөөн орны нэг хэвээр байгаа ч хууль дээдлэх ёс зэрэг чиглэлд ахиц хэрэгтэйг харуулж байна.", "textEn": "To mark Democracy and Human Rights Day, Mongolia's standing in assessments by international research organisations has been summarised. In the V-Dem Institute's Liberal Democracy Index 2026, Mongolia rose six places from the previous year to rank 75th in the world.\nIn Freedom House's Freedom in the World 2026 report, Mongolia scored 84 out of 100 and was classed as Free, with 36 out of 40 for political rights and 48 out of 60 for civil liberties.\nIt ranked 55th of 165 countries in the Cato Institute's Human Freedom Index, scored 6.60 out of 10 in the Economist Intelligence Unit's Democracy Index, in the flawed democracy category, and in International IDEA's assessment ranked 54th for representative democracy and 88th for the rule of law.\nThe assessments show that Mongolia remains one of the few countries in its region to have kept a democratic system, while progress is still needed in areas such as the rule of law.", "time": "35 мин", "timeEn": "35 min", "title": "Монгол Улс либерал ардчиллын индексээр зургаан байраар ахиж, 75 дугаарт эрэмбэлэгдлээ", "titleEn": "Mongolia rises six places to 75th in the Liberal Democracy Index"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Twin%20Cities%20Traffic%20-%20Winter%20Snow%20Storm%20%2827911090589%29.jpg?width=760", "text": "Нийслэлийн хэмжээнд арванхоёрдугаар сарын 10-наас 2027 оны гуравдугаар сарын 15-ныг дуустал буюу 110 хоногийн хугацаанд гамшгаас хамгаалах өндөржүүлсэн бэлэн байдлын зэрэгт шилжүүллээ. Энэ хугацаанд Шуурхай удирдлагын штаб агаарын бохирдол, замын ачаалал, нийтийн тээвэр, халтиргаа гулгаа, халиа тошин, томуугийн эрсдэлээс урьдчилан сэргийлж ажиллах юм.\nБайцаагчийн үнэмлэхтэй төрийн албан хаагчдыг замын зохицуулалт, нийтийн тээвэр, цас цэвэрлэгээний хяналтаар ажиллуулахаар болсон байна. Мөн айлуудын угаарын хий мэдрэгчийн ажиллагааг шалгах, түлшний түгээлт, тээвэрлэлтэд хяналтыг сайжруулах, халиа тошингийн эрсдэлтэй 40 байршилд арга хэмжээ авах ажлууд төлөвлөгджээ.\nХувийн аж ахуйн нэгжүүдтэй хамтран автобусны буудлуудад 20 дулаан зогсоол байгуулах, нийтийн тээврийн чиглэлүүдэд богино эргэлт явуулах зохицуулалтыг яаралтай хэрэгжүүлэхээр шийдсэн байна.\nШийдвэрийг Нийслэлийн Онцгой комиссын хуралдаанаар хэлэлцсэн бөгөөд өвлийн улирлын ачааллыг давах бэлтгэлийн нэг хэсэг юм.", "textEn": "The capital has been moved to an elevated disaster-protection readiness level for 110 days, from December 10 until March 15, 2027. During this period an emergency management headquarters will work to prevent risks from air pollution, traffic congestion, public transport problems, icy roads, ice build-up and influenza.\nState officials holding inspector credentials will be deployed to monitor traffic management, public transport and snow clearing. Planned work also includes checking households' carbon monoxide sensors, improving oversight of fuel distribution and transport, and taking measures at 40 locations at risk of ice build-up.\nTogether with private businesses, 20 heated bus stops are to be built, and short-turn arrangements on public transport routes are to be introduced urgently.\nThe decision was discussed at a meeting of the Capital City Emergency Commission and forms part of preparations for coping with the winter season's pressures.", "time": "40 мин", "timeEn": "40 min", "title": "Нийслэл 110 хоног өндөржүүлсэн бэлэн байдлын зэрэгт шилжлээ", "titleEn": "Capital moves to elevated readiness for 110 days"},
  {"cat": "niigem", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ulaanbaatar%20Pollution.jpg?width=760", "text": "Улаанбаатар хотын агаар дахь PM2.5 тоосонцрын дундаж агууламж арваннэгдүгээр сард 36 мкг/м3 гарч, стандарт хэмжээнээс даваагүй байна гэж мэдээллээ. Агаарын чанарын MNS 4585:2025 стандартад PM2.5 тоосонцрын хүлцэх хэмжээг 37.5 мкг/м3 гэж заасан байдаг.\nЭнэ үзүүлэлт нь 2022-2024 оны арваннэгдүгээр сарын дундажтай харьцуулахад 18-38 хувиар бага, 2025 оны мөн сарын дундажаас 26 хувиар буурсан дүн юм.\nХяналтын цэгүүдээр ялгаа ихтэй байв. Шинэ 100 айл төв орчимд 36, гурав, дөрөвдүгээр хорооллын эцэст 58, Таван шар орчимд 47, Толгойтод 43, Амгалан орчимд 23 мкг/м3 бүртгэгджээ.\nӨвөл гүнзгийрэх тусам гэр хорооллын зуухны ачаалал нэмэгддэг тул агаарын чанарын хяналт, түлшний чанарын шинжилгээ үргэлжлэх бөгөөд нийслэл өндөржүүлсэн бэлэн байдлын горимд шилжсэн нь энэ ажлын нэг хэсэг юм.", "textEn": "The average concentration of PM2.5 particles in Ulaanbaatar's air was 36 micrograms per cubic metre in November and did not exceed the standard, it has been reported. The MNS 4585:2025 air quality standard sets the tolerable level for PM2.5 at 37.5 micrograms per cubic metre.\nThe figure is 18 to 38 percent lower than the November averages of 2022-2024 and 26 percent below the average for the same month in 2025.\nLevels varied considerably by monitoring point: 36 near the Shine 100 Ail centre, 58 at the end of the third and fourth khoroolols, 47 near Tavan Shar, 43 in Tolgoit and 23 near Amgalan.\nAs winter deepens, the load from ger district stoves grows, so air quality monitoring and fuel quality testing will continue, and the capital's move to elevated readiness is part of that work.", "time": "45 мин", "timeEn": "45 min", "title": "Улаанбаатарын PM2.5 тоосонцрын дундаж арваннэгдүгээр сард стандартаас хэтрээгүй байна", "titleEn": "Ulaanbaatar's average PM2.5 level stayed within the standard in November"},
  {"cat": "ediin-zasag", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/G%C3%BCterzug%20mit%20zwei%20Dieselloks%20auf%20der%20Transmongolischen%20Eisenbahn.jpg?width=760", "text": "Гашуунсухайт-Ганцмод чиглэлийн төмөр замд сүүлийн 25 метрийн хос төмөр замыг тавьж, зам тавих ажил дууссан гэж Хятадын төмөр замын барилгын корпорац мэдээллээ. Энэ нь 1956 онд ашиглалтад орсон Замын-Үүд-Эрээн чиглэлийн дараа хоёр улсыг холбосон хоёр дахь хил дамнасан төмөр зам юм.\n9.91 километр урттай шугам нь Өмнөговь аймгийн Гашуунсухайтыг Хятадын Өвөр Монголын Ганцмод боомттой холбож байгаа бөгөөд барилгын ажил 2025 оны тавдугаар сард эхэлсэн. Хоёр улсын царигийн ялгааг тооцон Хятадын 1,435 миллиметр, Монголын 1,520 миллиметрийн хоёр зэрэгцээ зам тавьж, нийт 33.5 орчим километр зам угсарсан байна.\nЦаашид шалгалт, нэгдсэн туршилтын шат үргэлжлэх бөгөөд 2027 оны эхний хагаст хөдөлгөөн нээхээр төлөвлөж байгаа тухай төслийн удирдлага мэдээлжээ.\nШинэ гарц нь нүүрс зэрэг эрчим хүчний худалдааг өргөжүүлж, бүс нутгийн холболтыг сайжруулах хүлээлттэй байна.", "textEn": "Workers have installed the final pair of 25-metre rails on the Gashuun Sukhait-Ganqmod railway, completing track laying, China Railway Construction Corporation has said. It is the second cross-border railway between the two countries, after the Zamyn-Uud-Ereenhot line that opened in 1956.\nThe 9.91-kilometre line links Gashuun Sukhait in Omnogovi Province with Ganqmod Port in China's Inner Mongolia, and construction began in May 2025. To accommodate the two countries' different gauges, two parallel track systems were laid, China's 1,435-millimetre and Mongolia's 1,520-millimetre, with about 33.5 kilometres of track installed in total.\nInspections and integrated testing will follow, and project management says operations are expected to begin in the first half of 2027.\nThe new gateway is expected to expand energy trade such as coal and improve regional connectivity.", "time": "50 мин", "timeEn": "50 min", "title": "Монгол, Хятадын хоёр дахь хил дамнасан төмөр замын зам тавих ажил дууслаа", "titleEn": "Track laying completed on the second Mongolia-China cross-border railway"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Knesset%20front%20side%20-%202022.jpg?width=760", "text": "Израилын парламент Кнессет пүрэв гарагт армийн дарга асан Гади Айзенкотын тэргүүлсэн засгийн газрыг 58-50 саналын харьцаагаар баталлаа. Айзенкот тангараг өргөж, улсынхаа 15 дахь Ерөнхий сайд болсноор хамгийн удаан засагласан Биньямин Нетаньяху эрх мэдлээ алдав.\nШинэ засгийн газар нь 120 суудалтай Кнессетэд олонх болох 61 суудалд хүрэхгүй цөөнхийн засгийн газар бөгөөд батлагдахад нь эвслээс гадуурх, тэр дундаа арабын намын гишүүдийн санал, түдгэлзэл нөлөөлсөн байна. Арванхоёр гишүүн түдгэлзсэн буюу хуралдаанд оролцоогүй гэж мэдээлжээ.\nАравдугаар сарын сонгуульд ямар ч блок олонх аваагүй бөгөөд засгийн газар байгуулах хэлэлцээ зургаан долоо хоногоос дээш үргэлжилсэн юм. Нетаньяху болон түүний блокийн ихэнх гишүүн тангараг өргөх ёслолын өмнө эсэргүүцлээ илэрхийлэн танхимыг орхисон байна.\nЦөөнхийн засгийн газар төсвөө батлуулахын тулд Кнессетийн олонхын дэмжлэгийг олох хүнд сорилттой тулгарах бөгөөд Ойрхи Дорнодын хурцадмал нөхцөлд бодлогын чиглэл нь олон улсын анхаарлын төвд байна.", "textEn": "Israel's parliament, the Knesset, on Thursday approved a government led by former army chief Gadi Eisenkot by 58 votes to 50. Eisenkot took the oath of office and became the country's 15th prime minister, removing Benjamin Netanyahu, its longest-serving premier, from power.\nThe new government is a minority one, short of the 61 seats needed for a majority in the 120-seat Knesset, and its approval depended on votes and abstentions from outside the coalition, including Arab lawmakers. Twelve members abstained or were absent, reports said.\nNo bloc won a majority in the October election, and talks to form a government lasted more than six weeks. Netanyahu and most lawmakers of his bloc left the chamber in protest ahead of the swearing-in ceremony.\nThe minority government faces the hard test of finding a Knesset majority to pass a budget, and its policy direction is at the centre of international attention amid the tense situation in the Middle East.", "time": "20 мин", "timeEn": "20 min", "title": "Израилд Гади Айзенкот Ерөнхий сайд болж, Нетаньяху эрх мэдлээ алдлаа", "titleEn": "Gadi Eisenkot becomes Israel's prime minister as Netanyahu loses power"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Korea-Seoul-Yeouido-National%20Assembly%20Building-06.jpg?width=760", "text": "Өмнөд Солонгосын Үндэсний Ассамблей пүрэв гарагт Дээд шүүхийн дарга Жо Хи-дэг огцруулах саналыг баталлаа. Энэ нь тус улсын үндсэн хуулийн түүхэнд шүүх эрх мэдлийн тэргүүнийг парламентаар огцруулсан анхны тохиолдол юм.\nНууц санал хураалтад оролцсон 180 гишүүний 169 нь дэмжсэн бол дөрөв эсэргүүцэж, гурав түдгэлзэж, дөрвөн санал хүчингүй болсон байна. Саналыг эрх баригч Ардчилсан нам болон дөрвөн жижиг намаас бүрдсэн 180 гишүүн хамтран өргөн мэдүүлжээ.\nОгцруулах үндэслэлд 2024 оны арванхоёрдугаар сарын 3-ны онцгой байдлын дэглэм зарлагдахад шүүхийн эрх мэдлийг хамгаалах арга хэмжээ аваагүй зэрэг зургаан асуудлыг нэрлэсэн байна. Жо тогтоолыг хүлээн авмагц үүрэг нь түдгэлзэж, хамгийн ахмад шүүгч Чүн Дэ-юүп үүрэг гүйцэтгэгчээр ажиллах юм.\nХэргийг Үндсэн хуулийн шүүх 180 хоногийн дотор шийдвэрлэх ёстой бөгөөд есөн шүүгчийн зургаа буюу түүнээс олон нь дэмжвэл Жо албан тушаалаасаа чөлөөлөгдөж, үгүй бол үүрэгтээ эргэн орно.", "textEn": "South Korea's National Assembly on Thursday passed a motion to impeach Supreme Court Chief Justice Jo Hee-de, the first time in the country's constitutional history that the head of the judiciary has been impeached by parliament.\nOf 180 lawmakers present, 169 voted in favour in a secret ballot, four against, three abstained and four ballots were invalid. The motion had been jointly submitted by 180 lawmakers from the ruling Democratic Party and four minor parties.\nThe six grounds cited included inaction to safeguard judicial authority when emergency martial law was declared on December 3, 2024. Jo is suspended from duty upon receiving the resolution, and the most senior justice, Chun Dae-yup, will serve as acting chief justice.\nThe Constitutional Court must decide the case within 180 days; if six or more of its nine justices uphold the impeachment, Jo will be removed, and if not, he will return to duty.", "time": "25 мин", "timeEn": "25 min", "title": "Өмнөд Солонгосын парламент түүхэндээ анх удаа Дээд шүүхийн даргыг огцруулах санал баталлаа", "titleEn": "South Korea's parliament impeaches a chief justice for the first time in its history"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Marriner%20S.%20Eccles%20Federal%20Reserve%20Board%20Building.jpg?width=760", "text": "АНУ-ын Холбооны нөөцийн сан оны сүүлийн бодлогын хуралдаанаараа суурь хүүгээ 0.25 нэгж хувиар өсгөж, 4-4.25 хувийн зорилтот түвшинд хүргэлээ. Холбооны нээлттэй зах зээлийн хороо 12-0 саналын харьцаагаар санал нэгдсэн бөгөөд энэ нь 2026 оны хоёр дахь өсгөлт юм.\nЕсдүгээр сард мөн 0.25 нэгж хувиар өсгөж, аравдугаар сард хэвээр үлдээсэн байсан бол шинэ төсөөллөөр албаныхан ирэх онд дахин хоёр удаа өсгөх хүлээлттэй байгаа нь инфляц зорилтоос дээгүүр хэвээр байгаатай холбоотой.\nШийдвэр нь Цагаан ордны хүү бууруулах шахалтыг үл харгалзан гарсан бөгөөд зээлийн өртөг өсөх нь өрх, аж ахуйн нэгжүүдийн хувьд санхүүжилтийг улам үнэтэй болгох юм. Зах зээл өсгөлтийг урьдчилан өргөнөөр хүлээж байсан байна.\nХолбооны нөөцийн сангийн дараагийн хуралдаан 2027 оны нэгдүгээр сарын 26-27-нд болох бөгөөд тэр үед дахин өсгөвөл 2023 оноос хойших анхны дараалсан өсгөлт болох юм.", "textEn": "The US Federal Reserve, at its final policy meeting of the year, raised its benchmark interest rate by a quarter of a percentage point to a target range of 4 to 4.25 percent. The Federal Open Market Committee voted unanimously, 12-0, in the central bank's second rate hike of 2026.\nIt had also raised rates by a quarter point in September and held them in October, while new projections show officials expecting two more increases next year as inflation remains above their target.\nThe decision came despite White House pressure for lower rates, and higher borrowing costs will make financing more expensive for households and businesses. Markets had widely expected the increase.\nThe Federal Reserve's next meeting is on January 26-27, 2027, and a hike then would mark the first back-to-back increases since 2023.", "time": "30 мин", "timeEn": "30 min", "title": "АНУ-ын Холбооны нөөцийн сан хүүгээ 4-4.25 хувь болгон өсгөлөө", "titleEn": "US Federal Reserve raises rates to 4-4.25 percent"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/San%20Juan%20de%20Pasto%20de%20noche.jpg?width=760", "text": "Колумбийн Ерөнхийлөгч Абелардо де ла Эсприэлья баруун өмнөд нутгийн Пасто хотод түүний нисдэг тэргийг онилсон тэсрэх бодистой дрон хэдэн гудамжны цаана байшинд унаж, хоёр иргэн амиа алдсан гэж мэдэгдлээ. Оёдолын цехтэй байшинд эмэгтэй болон түүний эцэг өртсөн бөгөөд шархадсан эрэгтэй эмнэлэгт нас барсан байна.\nЕрөнхийлөгч халдлагыг 2016 оны энхийн хэлэлцээрээс татгалзсан FARC-ын салсан бүлэглэлтэй холбон буруутгаж, Пасто хотод 300 цэргийн цагдаа байршуулан тасралтгүй эргүүл хийлгэхээр шийдсэн байна. Аюулгүй байдлын хүчин сэжигтнүүдийг эрэн хайж байгаа аж.\nПасто нь Эквадорын хил орчмын, хар тамхины наймааны гол бүс бөгөөд зэвсэгт бүлэглэлүүд идэвхтэй ажилладаг Нариньо мужид оршдог. Батлан хамгаалах яам Ерөнхийлөгч наймдугаар сард үүрэгтээ орсноос хойш арваннэгдүгээр сарын 11-нийг хүртэл 131 дроны халдлага бүртгэгдсэн гэж мэдээлжээ.\nХалдлага нь засгийн газар болон зэвсэгт бүлэглэлүүдийн хоорондын мөргөлдөөний ноцтой хурцадмал байдал гэж ажиглагчид үнэлж байна.", "textEn": "Colombian President Abelardo de la Espriella has said that an explosive drone targeting his helicopter in the southwestern city of Pasto crashed into a house a few blocks away, killing two civilians. A woman and her father were hit in a house with a sewing workshop, and the injured man later died in hospital.\nThe president blamed a FARC splinter faction that rejected the 2016 peace accord and ordered 300 military police deployed to Pasto for continuous patrols. Security forces are hunting for the suspects.\nPasto lies in Narino province near the border with Ecuador, a key drug-trafficking area where armed groups are active. The Defense Ministry has registered 131 drone attacks since the president took office in August through November 11.\nObservers say the attack marks a significant escalation in the conflict between the government and armed groups.", "time": "35 мин", "timeEn": "35 min", "title": "Колумбийн Ерөнхийлөгчийн нисдэг тэргийг онилсон дроны халдлагад хоёр хүн амиа алдлаа", "titleEn": "Two killed in drone attack targeting Colombian president's helicopter"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cracked%20earth%20-%20Flickr%20-%20Al%20Jazeera%20English.jpg?width=760", "text": "Их Британийн Цаг уурын албаны шинэ төсөөллөөр 2027 он дэлхийн түүхэн дэх хамгийн халуун жил болох магадлал маш өндөр байна. Ирэх оны дэлхийн дундаж температур аж үйлдвэрийн өмнөх үеийнхээс 1.58-1.82 хэмээр дээгүүр, төв тооцоогоор 1.70 хэмээр дээгүүр байх төлөвтэй аж.\nХэрэв төсөөлөл биелвэл 2027 он нь температур 1850-1900 оны дундажаас дор хаяж 1.4 хэмээр дээгүүр байх тав дахь жил дараалан болох юм. Өсөлтийн гол шалтгаан нь агаар мандал дахь хүлэмжийн хийн агууламж нэмэгдсэн явдал бөгөөд одоогийн Эль-Ниньо үзэгдэл дулаарлыг түр хугацаанд нэмэгдүүлж байна.\nОдоогийн Эль-Ниньо нь ажиглалтын түүхэн дэх хамгийн хүчтэй нь гэж цаг уурчид хэлж байгаа бөгөөд түүний нөлөөг хассаан ч 2027 он хамгийн халуун жилүүдийн нэг байх байжээ.\nНэг жил 1.5 хэмийн босгыг давах нь Парисын хэлэлцээрийн хязгаарыг албан ёсоор зөрчсөн гэсэн үг биш, учир нь уг хязгаарыг урт хугацааны дундажаар үнэлдэг гэж албаныхан анхааруулжээ.", "textEn": "The year 2027 is very likely to be the hottest on record for the planet, according to a new forecast from the UK Met Office. Average global temperatures next year are expected to be between 1.58 and 1.82 degrees Celsius above pre-industrial levels, with a central estimate of 1.70 degrees.\nIf the forecast proves accurate, 2027 would be the fifth year in a row in which temperatures have been at least 1.4 degrees above the 1850-1900 average. The main cause of the rise is the increasing concentration of greenhouse gases in the atmosphere, with the current El Nino temporarily adding to the warming.\nThe current El Nino is the strongest in the observational record, forecasters say, and even if its effects were stripped out, 2027 would still be one of the warmest years on record.\nA single year above 1.5 degrees does not mean the limit set by the Paris Agreement has officially been breached, as that limit is assessed on a long-term average, officials cautioned.", "time": "40 мин", "timeEn": "40 min", "title": "2027 он түүхэн дэх хамгийн халуун жил болох нь бараг тодорхой гэж Их Британийн цаг уурчид мэдэгдлээ", "titleEn": "2027 virtually certain to be the hottest year on record, UK Met Office says"},
  {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Wrestling.jpg?width=760", "text": "Ардчилсан хувьсгалын 37 жилийн ойд зориулсан «Их Эвсэл» хөдөлгөөний нэрэмжит барилдаан Монгол бөхийн өргөөнд боллоо. Улс, аймаг, сумын цолтой хүчит 128 бөх барилдсанаас Хэнтий аймгийн Өмнөдэлгэр сумын харьяат, «Алдар» спорт хороо, «Хан Хэнтийн Аварга» дэвжээний бөх, улсын заан Д.Алтанцоож долоо даван түрүүлэв.\nХовд аймгийн Буянт сумын харьяат, «Аврагч» спорт хорооны бөх, улсын аварга О.Хангай зургаа давж үзүүрлэсэн бол их шөвгийн дөрөвт улсын заан С.Сүхбат, улсын харцага О.Наранбаатар нар шалгарсан байна.\nИйнхүү Д.Алтанцоож Монгол бөхийн өргөөнд зохион байгуулагдсан сүүлийн дөрвөн барилдаанд дараалж түрүүлж, үндэсний бөхийн дэвжээн дэх давамгай байдлаа үргэлжлүүллээ.\nОйн барилдаан нь Олон улсын хүний эрхийн өдөртэй давхцан жил бүр зохион байгуулагддаг уламжлалт тэмцээн бөгөөд энэ удаа чансаа өндөр бөхчүүд олноор зодоглосон юм.", "textEn": "The wrestling tournament named for the Ikh Evsel movement, dedicated to the 37th anniversary of the Democratic Revolution, has been held at the Mongolian Wrestling Palace. Of 128 wrestlers with state, provincial and soum titles, state zaan D. Altantsooj of Omnodelger soum, Khentii Province, of the Aldar sports club and Khan Khentiin Avarga stable, won seven rounds to take the title.\nState champion O. Khangai of Buyant soum, Khovd Province, of the Avragch sports club, won six rounds to finish runner-up, while state zaan S. Sukhbat and state khartsaga O. Naranbaatar reached the final four.\nAltantsooj has thus won the last four tournaments held at the Mongolian Wrestling Palace in a row, continuing his dominance in national wrestling.\nThe anniversary tournament is a traditional competition held every year to coincide with International Human Rights Day, and this time too many highly ranked wrestlers took part.", "time": "20 мин", "timeEn": "20 min", "title": "Ардчилсан хувьсгалын 37 жилийн ойн барилдаанд улсын заан Д.Алтанцоож түрүүллээ", "titleEn": "State zaan D. Altantsooj wins wrestling tournament marking 37 years of the Democratic Revolution"},
  {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/LeBron%20James%20Layup%20%28Cleveland%20vs%20Brooklyn%202018%29.jpg?width=760", "text": "NBA-гийн тоглогч асан Малик Бийзли зарим тоглолтод спортын мөрий тавигчдад ашигтайгаар, өөрийн өрөө хөнгөвчлөх зорилгоор тоглолтоо өөрчилсөн гэх хэрэгт гэм буруугаа хүлээлээ. Тэрээр Нью-Йоркийн холбооны шүүхэд цахим залилан хийх хуйвалдааны нэг зүйлийг хүлээн зөвшөөрсөн байна.\n30 настай Бийзли анх гэм буруугүй гэж мэдэгдэж байсан бөгөөд мөрийтэй тоглоомын донтолттой тэмцэж байх үедээ «Милуоки Бакс» багт байсан 2023-24 оны улирлын тоглолтуудад үзүүлэлтээ заль мэхээр өөрчилснөө хүлээлээ.\nХэрэг нь гучаас дээш хүнийг баривчилсан холбооны өргөн хүрээтэй мөрийтэй тоглоомын мөрдөн шалгах ажиллагааны нэг хэсэг юм. Ял шийтгэлийн удирдамжаар хоёр жилээс хоёр жил хагасын хорих ял санал болгож байгаа ч эцсийн шийтгэлийг шүүгч тогтоох бөгөөд сонсгол 2027 оны аравдугаар сарын 21-нд товлогджээ.\nЕсөн улирал NBA-д тоглосон Бийзли мөрийтэй тоглоомын хэрэгт гэм буруугаа хүлээсэн идэвхтэй тоглогчдын хоёр дахь нь болсон гэж мэдээлж байна.", "textEn": "Former NBA player Malik Beasley has pleaded guilty in a case alleging he altered how he played in certain games to reward sports gamblers and ease his own debts. He admitted one count of conspiracy to commit wire fraud in federal court in New York.\nBeasley, 30, had initially pleaded not guilty, and admitted manipulating his performance in games during the 2023-24 season with the Milwaukee Bucks while struggling with a gambling addiction.\nThe case is part of a sweeping federal gambling investigation that has netted more than three dozen arrests. Sentencing guidelines suggest two to two and a half years of incarceration, but the actual sentence will be up to the judge, with a hearing scheduled for October 21, 2027.\nBeasley, who played nine seasons in the NBA, is reported to be the second active player to plead guilty to gambling charges.", "time": "30 мин", "timeEn": "30 min", "title": "NBA-гийн тоглогч асан Малик Бийзли мөрийтэй тоглоомын хэрэгт гэм буруугаа хүлээлээ", "titleEn": "Former NBA player Malik Beasley pleads guilty in gambling case"},
  {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Barjeel%20Exhibition%20at%20the%20Grey%20Art%20Gallery.jpg?width=760", "text": "Дүрслэх урлагийн дунд сургуулийн 1981 оны төгсөгч, уран бүтээлчид «Бид нэг үеийнхэн» хамтарсан үзэсгэлэнгээ Монголын Урчуудын Эвлэлийн үзэсгэлэнгийн танхимд энэ сарын 11-нд нээнэ. Үзэсгэлэнд үеийнхнийхээ 60 гаруй бүтээлийг дэлгэх юм.\nОролцогчдын дунд Төрийн соёрхолт, гавьяат барималч Л.Ганхуяг, Төрийн дархан, гавьяат Д.Энхдаваа, Ардын зураач Ц.Энхжаргал нарын болон хорвоогийн мөнх бусыг үзсэн үеийнхнийх нь бүтээлүүд багтсан байна.\nМонголын шинэ үеийн дүрслэх урлагийн үндэс суурь болсон тус сургууль гадаадын нэр хүндтэй урлагийн академи, дээд сургуулиудыг төгссөн мэргэжлийн зураачдыг багшаар урин ажиллуулж байв. 1981 оны төгсөлтөөр дүрслэх урлагийн таван үндсэн төрлөөр 48 мэргэжилтэн төгссөн байна.\nҮзэсгэлэн энэ сарын 20-ныг хүртэл үргэлжлэх бөгөөд нэг үеийн уран бүтээлчдийн замнал, Монголын дүрслэх урлагийн хөгжилд оруулсан хувь нэмрийг нэг дор харах боломж олгох юм.", "textEn": "Artists who graduated from the Fine Arts secondary school in 1981 will open their joint exhibition 'We Are One Generation' at the exhibition hall of the Union of Mongolian Artists on the 11th of this month. More than 60 works by the generation will be displayed.\nThose represented include State Prize laureate and honoured sculptor L. Gankhuyag, State master craftsman D. Enkhdavaa and People's Artist Ts. Enkhjargal, as well as classmates who have since passed away.\nThe school, which formed the foundation of Mongolia's modern fine arts, invited professional painters who had graduated from prestigious foreign art academies and universities to teach. The 1981 class produced 48 specialists in the five main branches of the fine arts.\nThe exhibition will run until the 20th of this month, offering a chance to see in one place the path of one generation of artists and their contribution to the development of Mongolian fine arts.", "time": "35 мин", "timeEn": "35 min", "title": "Дүрслэх урлагийн дунд сургуулийн 1981 оны төгсөгчид «Бид нэг үеийнхэн» үзэсгэлэнгээ нээнэ", "titleEn": "1981 graduates of the Fine Arts secondary school to open 'We Are One Generation' exhibition"},
  {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/NVIDIA%20G80%20GPU%20Core.jpg?width=760", "text": "Nvidia компани гүйцэтгэх захирал Женсен Хуангийн жилийн суурь цалинг нэг ам.доллар болгон бууруулж, таван хоног хойшлогдсон улирлын санхүүгийн тайлангаа үнэт цаасны зохицуулагчид хүргүүллээ. Хуанг арваннэгдүгээр сард огцрохдоо 189 сая ам.долларын үнэтэй, баталгаажаагүй хувьцааны урамшууллаа алдсан бөгөөд 2028 оны санхүүгийн жил дуустал мөнгөн урамшуулал, шинэ хувьцааны шагнал авахгүй байхаар тохирсон байна.\nКомпани тайлангаа хойшлуулсан шалтгаанаа дотоод хяналтын «материаллаг сул тал», удирдлагын ашиг сонирхлын зөрчил мэдэгдээгүй асуудал, Тайвань руу хийсэн зарим нийлүүлэлт АНУ-ын хуульд нийцэж байгаа эсэхийг дахин үнэлэх шаардлагатай байсан гэж тайлбарлажээ.\nХойшлогдсон тайланд хэрэглэгчдэд өгсөн баталгааны хамгийн их өртөг 118 тэрбум ам.долларт хүрсэн, эрсдэлийн хүчин зүйлсийн хэсэг хоёр дахин өргөжсөн зэрэг дэлгэрэнгүй мэдээлэл орсон байна.\nХиймэл оюуны чипийн тэргүүлэгч үйлдвэрлэгчийн засаглалын асуудал хөрөнгө оруулагчдын анхаарлын төвд хэвээр байгаа ч тайлан хугацаандаа хүргэгдсэн нь зах зээлийн түгшүүрийг тодорхой хэмжээгээр бууруулжээ.", "textEn": "Nvidia has cut chief executive Jensen Huang's annual base salary to one dollar and filed its quarterly financial statement, delayed by five days, with securities regulators. Huang forfeited unvested stock awards worth USD 189 million when he resigned in November, and agreed to receive no cash incentives or new equity awards through fiscal 2028.\nThe company explained the delay by material weaknesses in internal controls, undisclosed conflicts of interest among executives, and the need to re-evaluate whether certain shipments to Taiwan complied with US law.\nThe delayed filing included details such as maximum exposure under guarantees for partners rising to USD 118 billion, and a risk factors section that more than doubled in length.\nGovernance questions at the leading maker of artificial intelligence chips remain at the centre of investor attention, but the filing's submission by the deadline eased market nerves to some extent.", "time": "40 мин", "timeEn": "40 min", "title": "Nvidia гүйцэтгэх захирал Женсен Хуангийн цалинг жилд нэг ам.доллар болгон буурууллаа", "titleEn": "Nvidia cuts chief executive Jensen Huang's salary to one dollar a year"},
  {"cat": "oron-nutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Merinolandschafe%20im%20Schnee.jpg?width=760", "region": "zavkhan", "text": "Завхан аймгийн өвөлжилтийн нөхцөл байдал хүндэрч байгаатай холбогдуулан бүх сумын алслагдсан баг, малчин өрхөд хүрэх зам, давааг нээж, далан шуудуу татах ажлыг аймгийн төсвийн хөрөнгөөр гүйцэтгэхээр боллоо. Аймгийн Засаг дарга Г.Өнөрбаяр сумдын удирдлагатай цахим хурал хийж, цаашид авах арга хэмжээг хэлэлцсэн байна.\nАймгийн Цаг уур, орчны шинжилгээний газрын арванхоёрдугаар сарын 10-ны үнэлгээгээр Тэс суманд мөсөн зудын, Баянтэс, Баянхайрхан, Идэр, Их-Уул, Нөмрөг, Сонгино, Түдэвтэй, Тэлмэн, Цэцэн-Уул суманд цагаан зудын нөхцөл байдал үүсжээ. Аймгийн удирдлагууд Улсын онцгой комиссыг дээрх сумдад ажиллуулах хүсэлт гаргасан байна.\nЗавханмандал сумын Багахайрханы отрын бүсэд Завхан аймгийн 10 сум, Увс аймгийн дөрвөн сумын малчид өвөлжиж байгаа бөгөөд энэ жил тус бүсэд сүүлийн жилүүдэд байгаагүй олон мал, малчин өрх төвлөрчээ.\nЗам, давааг нээх ажил нь алслагдсан өрхүүдэд тусламж, өвс тэжээл хүргэх, эмнэлгийн болон бусад үйлчилгээг тасралтгүй байлгахад чухал ач холбогдолтой юм.", "textEn": "As wintering conditions worsen in Zavkhan Province, roads and passes to remote baghs and herder households in all soums will be opened and embankment ditches dug with provincial budget funds. Provincial Governor G. Onorbayar held an online meeting with soum leaders to discuss further measures.\nUnder the provincial meteorology and environmental analysis office's December 10 assessment, ice dzud conditions have formed in Tes soum and white dzud in Bayantes, Bayankhairkhan, Ider, Ikh-Uul, Nomrog, Songino, Tudevtei, Telmen and Tsetsen-Uul soums. The provincial leadership has asked for the State Emergency Commission to work in those soums.\nHerders from 10 soums of Zavkhan and four soums of Uvs Province are wintering in the Bagakhairkhan otor area of Zavkhanmandal soum, where more livestock and herder households have concentrated this year than in recent years.\nOpening roads and passes is important for delivering aid and fodder to remote households and keeping medical and other services running without interruption.", "time": "45 мин", "timeEn": "45 min", "title": "ЗАВХАН: Бүх багийн зам, давааг нээж, цагаан зудын нөхцөлтэй сумдад арга хэмжээ авна", "titleEn": "ZAVKHAN: Roads and passes to all baghs to be opened amid white dzud conditions"},
  {"cat": "oron-nutag", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Combine%20in%20wheat%20field.jpg?width=760", "region": "selenge", "text": "Монгол Улсын газар тариалангийн гол бүс нутаг Сэлэнгэ аймгийн тариаланчид атрын аяны 68 жилийн түүхэнд нэгж га талбайгаас 19.8 центнер ургац хураан авч, түүхэн дээд амжилт тогтоолоо. Тус аймаг 2026 онд 192.1 мянган га талбайд тариалалт хийж, 257.8 мянган тонн үр тариа хураасан байна.\nХураан авсан 244.2 мянган тонн улаанбуудай нь улсын нийт үйлдвэрлэлийн 47 хувийг эзэлж байгаа бөгөөд Сэлэнгэ аймаг улсын нийт үр тарианы хэрэгцээний 50 орчим хувь, төмс, хүнсний ногооны 30 гаруй хувийг дангаараа хангадаг стратегийн чухал бүс нутаг юм.\nЭнэ нь аймгийн газар тариалангийн түүхэнд дөрөв дэх их ургацын амжилт бөгөөд аймгийн Иргэдийн Төлөөлөгчдийн Хурал үе үеийн тариаланчдын хөдөлмөр, гавьяаг мөнхлөн алдаршуулахаар шийдвэрлэсэн байна.\nТариаланчид амжилтаа тэмдэглэн арванхоёрдугаар сарын 12-нд «Ургацын баяр» арга хэмжээг зохион байгуулахаар бэлтгэж байна.", "textEn": "Farmers in Selenge Province, Mongolia's main crop-growing region, have harvested 19.8 centners per hectare, a historic record in the 68-year history of the virgin lands campaign. In 2026 the province sowed 192,100 hectares and harvested 257,800 tonnes of grain.\nThe 244,200 tonnes of wheat harvested account for 47 percent of national production, and Selenge is a strategically important region that alone supplies about 50 percent of the country's grain needs and more than 30 percent of its potatoes and vegetables.\nIt is the fourth bumper harvest in the province's farming history, and the provincial Citizens' Representatives Khural has decided to commemorate the labour and merit of generations of farmers.\nFarmers are preparing to hold a Harvest Festival on December 12 to celebrate the achievement.", "time": "1 цаг", "timeEn": "1 hour", "title": "СЭЛЭНГЭ: Атрын аяны 68 жилийн түүхэнд хамгийн өндөр ургац хураан авлаа", "titleEn": "SELENGE: Highest harvest in the 68-year history of the virgin lands campaign"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-11", "items": [{"code": "USD", "mnt": 3616.79, "chg": 1}, {"code": "EUR", "mnt": 3929.82, "chg": 1}, {"code": "JPY", "mnt": 22.46, "chg": -1}, {"code": "CNY", "mnt": 542.19, "chg": 1}, {"code": "KRW", "mnt": 2.74, "chg": 0}, {"code": "RUB", "mnt": 43.82, "chg": 1}, {"code": "GBP", "mnt": 4711.05, "chg": 1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -26,
    "code": 0
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 6,
    "code": 1
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": 2,
    "code": 1
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -8,
    "code": 2
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -8,
    "code": 3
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
  {"yt": "2W3CUoZgf1k", "title": "289 ЭМИЙН ТӨЛБӨРИЙГ 100 ХУВЬ БУУРУУЛНА", "titleEn": "Cost of 289 medicines to be cut by 100 percent", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "A1hYLSXgW68", "title": "ХҮҮХДИЙН ХАЖУУД СОГТУУРУУЛАХ УНДАА УУВАЛ ТОРГОНО", "titleEn": "Fines for drinking alcohol next to children", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "uxD1zjwICUA", "title": "Тусгай сурвалжилга: ТӨЛӨӨЛӨГЧДИЙН ДАВХАР ДЭЭЛ-II", "titleEn": "Special report: The double deel of deputies II", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"},
  {"yt": "7bzAnhcH0QI", "title": "ТООН ТОЙМ: БИЗНЕСИЙН ОРЧИН 2026", "titleEn": "Data review: Business environment 2026", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"}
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
