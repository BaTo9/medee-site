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

// ===== Бодит мэдээнүүд (2026-12-18) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2023.JPG?width=1000", "text": "УИХ-ын чуулганы нэгдсэн хуралдаан арванхоёрдугаар сарын 17-нд Оюу толгой ордоос 2027 онд Монголын талд ногдох үр өгөөжийг иргэдэд хүртээх тухай хуулийн төслийг хэлэлцэх эсэхийг хэлэлцлээ. Нийт 14 хуулийн төсөл хэлэлцэж, санал хураалт явуулахаар хуралдааны дараалалд орсон байв.\n\nСангийн сайд З.Мэндсайхан гишүүдийн асуултад хариулахдаа хувьцаа эзэмшигчидтэй хийх хэлэлцээ хараахан дуусаагүй ч ногдол ашгийн эхний мөнгөн урсгал нэгдүгээр сард орж ирэх нэг шийдвэр гарсныг хэллээ. Тэрээр дүнгийн талаар хэлэлцээ үргэлжилж байгаа бөгөөд төлбөр хоёр юм уу гурван удаа хуваагдаж магадгүйг дурдсан байна.\n\nТөслийн дагуу мөнгийг Монголбанкаар дамжуулан иргэдийн дансанд шууд шилжүүлэх бөгөөд хууль 2027 оны эцэс хүртэл үйлчилнэ. Эдийн засгийн байнгын хороо төслийг хэлэлцэхийг арванхоёрдугаар сарын 16-нд дэмжсэн юм.\n\nХэрэв УИХ хуулийг арванхоёрдугаар сарын 31-нээс өмнө батлахгүй бол орж ирсэн мөнгө одоогийн хуулиар Хуримтлалын санд орж, орон сууцны зээл, боловсрол, эрүүл мэндийн зардалд зарцуулагдахыг сайд анхаарууллаа. Иймээс чуулганы шийдвэр ногдол ашгийг иргэдэд шууд хүртээх эсэхийг тодорхойлох чухал алхам болж байна.", "textEn": "Parliament's plenary session on December 17 considered whether to debate a bill to distribute Mongolia's 2027 share of benefits from the Oyu Tolgoi deposit directly to citizens. The bill was among 14 drafts scheduled for discussion and votes at the sitting.\n\nFinance Minister Z. Mendsaikhan told members that talks with shareholders were not yet finished, but one decision had been reached: the first flow of dividend money will arrive in January. He said the amounts were still under discussion and the payment might be split into two or three instalments.\n\nUnder the draft, the money would be transferred directly to citizens' accounts through the Bank of Mongolia, and the law would remain in force until the end of 2027. Parliament's Economic Standing Committee had backed discussion of the bill on December 16.\n\nThe minister warned that if parliament does not pass the law before December 31, any money that arrives would go to the Savings Fund under current law, to be spent on housing loans, education and health. The plenary decision is therefore a key step in determining whether the dividends reach citizens directly.", "time": "2 цаг", "timeEn": "2 hrs", "title": "Чуулган Оюу толгойн ногдол ашгийг иргэдэд хүртээх төслийг хэлэлцэж, эхний мөнгө нэгдүгээр сард орж ирнэ гэв", "titleEn": "Parliament debates Oyu Tolgoi dividend bill as finance minister says first money will arrive in January"}, {"cat": "ediin-zasag", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/American%20Cash.JPG?width=760", "text": "Монголбанкны Мөнгөний бодлогын хороо арванхоёрдугаар сарын 16, 17-ны ээлжит хурлаараа бодлогын хүүг 12.5 хувьд хэвээр хадгалах шийдвэр гаргалаа. Шийдвэр гаргахдаа инфляц, эдийн засаг, банк санхүүгийн зах зээлийн өнөөгийн байдал болон дотоод, гадаад орчны төлөв, эрсдэлийг харгалзан үзсэн байна.\n\nЖилийн инфляц арваннэгдүгээр сарын байдлаар улсын хэмжээнд 14.0 хувь, Улаанбаатар хотод 12.9 хувьд хүрчээ. Харин эдийн засаг оны эхний гурван улиралд 7.3 хувиар өссөн үзүүлэлттэй байна.\n\nТөв банк мөнгөний бодлогын төлөвийг чангаруулах шийдвэр нь инфляцыг дунд хугацаанд таван хувийн орчимд тогтворжуулах зорилттой нийцэж, эдийн засгийн тогтвортой байдлыг хангахад чиглэнэ гэж тайлбарлав.\n\nЦаашид инфляцын өрнөл, нийлүүлэлтийн хүчин зүйлс, төсвийн бодлого болон эдийн засгийн төлөв байдлын өөрчлөлтөөс хамаарч Мөнгөний бодлогын хороо дараагийн алхмыг тухай бүр авч хэрэгжүүлэхээ мэдэгдлээ.", "textEn": "The Bank of Mongolia's Monetary Policy Committee decided at its regular meeting on December 16 and 17 to keep the policy rate unchanged at 12.5 percent. The decision took into account inflation, the economy, banking and financial market conditions, and domestic and external risks and outlooks.\n\nAnnual inflation reached 14.0 percent nationwide in November and 12.9 percent in Ulaanbaatar. The economy, meanwhile, grew by 7.3 percent in the first three quarters of the year.\n\nThe central bank said its decision to tighten the monetary policy stance is consistent with its target of stabilising inflation at around five percent over the medium term and is aimed at ensuring medium-term economic stability.\n\nThe committee said it would take further steps as needed, depending on how inflation develops, supply-side factors, fiscal policy and changes in the economic outlook.", "time": "3 цаг", "timeEn": "3 hrs", "title": "Монголбанк бодлогын хүүг 12.5 хувьд хэвээр хадгаллаа", "titleEn": "Bank of Mongolia keeps policy rate unchanged at 12.5 percent"}, {"cat": "uls-tor", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=760", "text": "УИХ-ын чуулганы арванхоёрдугаар сарын 17-ны нэгдсэн хуралдаанаар Мөнгө хүүлэлттэй тэмцэх тухай хуулийн төслийг хэлэлцэх эсэхийг хэлэлцлээ. Төслийг УИХ-ын гишүүн Б.Пүрэвдорж нарын хоёр гишүүн арваннэгдүгээр сарын 27-нд өргөн мэдүүлсэн юм.\n\nМөн өдөр Онцгой албан татварын тухай хуульд нэмэлт, өөрчлөлт оруулах тухай төслийг хэлэлцэх эсэхийг хэлэлцсэн бөгөөд танилцуулгыг Сангийн сайд З.Мэндсайхан, Төсвийн байнгын хорооны санал дүгнэлтийг гишүүн П.Сайнзориг хийлээ. Төслийн хүрээнд бүх төрлийн тамхинд адилхан албан татвар ногдуулах асуудал хөндөгдсөн байна.\n\nТамхины хяналтын тухай хуульд нэмэлт, өөрчлөлт оруулах тухай хуулийг УИХ аравдугаар сарын 16-нд эцэслэн баталсан бөгөөд 2027 оны нэгдүгээр сарын 1-нээс хэрэгжиж эхлэх юм. Иймээс татварын өөрчлөлт нь тамхины хяналтын шинэ зохицуулалттай уялдах учиртайг хэлэлцүүлгийн үеэр онцолжээ.", "textEn": "Parliament's plenary session on December 17 discussed whether to debate a bill on combating money lending at excessive interest. The draft was submitted on November 27 by lawmaker B. Purevdorj and one other member.\n\nThe same day, the session considered amendments to the Excise Tax Law, presented by Finance Minister Z. Mendsaikhan, with the Budget Standing Committee's conclusions introduced by member P. Sainzorig. The draft raises the issue of applying the same excise tax to all types of tobacco.\n\nParliament had given final approval on October 16 to amendments to the Tobacco Control Law, which take effect on January 1, 2027. Speakers therefore noted that the tax changes need to align with the new tobacco-control framework.", "time": "4 цаг", "timeEn": "4 hrs", "title": "Чуулганаар мөнгө хүүлэлттэй тэмцэх болон тамхины татварын төслүүдийг хэлэлцлээ", "titleEn": "Parliament discusses anti-usury bill and tobacco excise changes"}, {"cat": "ediin-zasag", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/G%C3%BCterzug%20mit%20zwei%20Dieselloks%20auf%20der%20Transmongolischen%20Eisenbahn.jpg?width=760", "text": "Гашуунсухайт-Ганцмод боомтын хил дамнасан төмөр замын сүүлийн зам төмрийг холбох «Алтан рельс» тавих ёслол арванхоёрдугаар сарын 15-нд боллоо гэж Зам, тээврийн яам мэдээллээ. Төслийг «Эрдэнэс Тавантолгой» компани санхүүжүүлж, бүтээн байгуулалтыг өнгөрсөн оны тавдугаар сард эхлүүлсэн юм.\n\nТөслийн хүрээнд өргөн болон нарийн царигийн нийлсэн 32.6 километр зам тавигдсан бөгөөд гүйцэтгэгчээр Хятадын Төмөр замын барилгын корпорацын гүүрийн инженерийн нэгж «Тавантолгой төмөр зам» болон дотоодын туслан гүйцэтгэгчидтэй хамтран ажиллажээ.\n\nШинэ шугам жилд 30 сая тонн хүртэл ачаа тээвэрлэх хүчин чадалтай. Зам, тээврийн сайд Б.Дэлгэрсайхан энэ холболтыг 1956 онд Замын-Үүд-Эрээний шугам холбогдсоноос хойш 70 жилийн дараах хоёр улсын хоёр дахь төмөр замын холболт гэж онцолсон байна.\n\nЦаашид туршилт, хүлээн авалтын ажил хийгдэж, туршилтын ачаа тээврийг 2027 оны дөрөвдүгээр сард эхлүүлэхээр төлөвлөжээ. Мөн Шивээхүрэн-Сэхээ, Ханги-Мандал, Бичигт-Зүүнхатавч боомтын төмөр замын ажлыг түргэтгэх хүлээлт үүсгэж байна.", "textEn": "A ceremony to lay the 'Golden Rail', the final connection of the cross-border railway between the Gashuunsukhait and Gantsmod ports, was held on December 15, the Ministry of Road and Transport said. The project is financed by Erdenes Tavantolgoi and construction began in May last year.\n\nThe project comprises 32.6 kilometres of combined broad-gauge and standard-gauge track. The contractor is a bridge engineering unit of China Railway Construction Corporation, working with Tavantolgoi Railway and Mongolian subcontractors.\n\nThe new line is designed to carry up to 30 million tonnes of freight a year. Transport Minister B. Delgersaikhan noted that it is the second rail link between the two countries, 70 years after the Zamyn-Uud-Erenhot line was joined in 1956.\n\nTesting, commissioning and acceptance work will follow, with trial freight transportation planned for April 2027. The link is also expected to speed up work on planned rail crossings at Shiveekhuren-Sekhee, Khangi-Mandal and Bichigt-Zuunkhatavch.", "time": "5 цаг", "timeEn": "5 hrs", "title": "Гашуунсухайт-Ганцмодын төмөр замын сүүлийн зам төмрийг холбож, туршилтын тээвэр 2027 оны дөрөвдүгээр сард эхэлнэ", "titleEn": "Last rail joined on Gashuunsukhait-Gantsmod railway, trial freight planned for April 2027"}, {"cat": "ediin-zasag", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bogie%20Change%20China%281%29.jpg?width=760", "text": "Монгол, Хятадын Замын-Үүд, Эрээний эдийн засгийн хамтын ажиллагааны бүсийн гол гарцын хил холболтын цэгийн байршил, солбицлыг хоёр тал эцэслэн тохирлоо. Энэ нь бүсийг байгуулсан 2019 оны хэлэлцээрээс хойш долоон жилийн дараа гарсан ахиц юм.\n\nХамтарсан гүйцэтгэх зөвлөлийн гуравдугаар хуралдаан арваннэгдүгээр сарын 24-нд Хөх хотод болж, хоёр бүсийг холбох хил дамнасан авто зам болон явган хүний замын холболтын цэгийг харилцан тохиролцсон байна. Тохиролцоог Засгийн газрын арванхоёрдугаар сарын 2-ны хуралдаанд танилцуулан баталгаажуулжээ.\n\nШадар сайд Н.Номтойбаяр зургадугаар сард Хятадад хийсэн ажлын айлчлалаараа бүсийн хөгжлийг эрчимжүүлэх, боомтын хүчин чадлыг нэмэгдүүлэх асуудлаар санал солилцсон нь энэхүү ахицын суурь болсон байна.\n\nТалууд цаашид хөрөнгө оруулалт татах, үйлдвэрлэл, худалдаа, аялал жуулчлалыг хөгжүүлэх, бүсийн бүтээн байгуулалтыг үе шаттай урагшлуулахаар санал нэгдлээ.", "textEn": "Mongolia and China have finally agreed on the location and coordinates of the border connection point for the main gateway of the Zamyn-Uud-Erenhot economic cooperation zone. The step comes seven years after the 2019 agreement that created the zone.\n\nThe Joint Executive Council's third meeting was held on November 24 in Hohhot, where the sides agreed on the connection point for a cross-border road and a pedestrian route linking the two zones. The agreement was presented to and confirmed by the cabinet on December 2.\n\nDeputy Prime Minister N. Nomtoibayar's working visit to China in June, during which he discussed accelerating the zone's development and increasing port capacity, laid the groundwork for the progress.\n\nThe sides agreed to work together to attract investment and develop production, trade and tourism, advancing the zone's construction in stages.", "time": "6 цаг", "timeEn": "6 hrs", "title": "Замын-Үүд, Эрээний эдийн засгийн хамтын ажиллагааны бүсийн хил холболтын цэгийг эцэслэн тохирлоо", "titleEn": "Border connection point finally agreed for Zamyn-Uud-Erenhot economic cooperation zone"}, {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ulaanbaatar%20new%20buildings%20in%20Yaarmag.jpg?width=760", "text": "Нийслэлийн сургуулиудын сурагчдын бие даалтын долоо хоног арванхоёрдугаар сарын 21-25-нд болох бөгөөд энэ хугацаанд танхимын хичээл хаагдана гэж Боловсролын ерөнхий газраас мэдээллээ.\n\nБие даалтын долоо хоногийг Боловсролын сайдын 2026 оны долдугаар сарын 8-ны А/211 дүгээр тушаалаар баталсан хичээлийн жилийн бүтцийн дагуу 2026-2027 оны хичээлийн жилийн хоёр, гуравдугаар улиралд зохион байгуулахаар тусгажээ.\n\nЭнэ долоо хоног нь сурагчид бие даан суралцах, давтах болон бүтээлч даалгавар гүйцэтгэхэд зориулагдсан бүтэц бөгөөд сургуулиуд өөрийн зохион байгуулалтаар сурагчдад чиглэл өгөх юм.\n\nЭцэг эхчүүд хүүхдийнхээ бие даалтын даалгавар, хуваарийг сургуулиас нь тодруулж, амралт болон суралцах цагийг зохистой хослуулахыг боловсролын байгууллага зөвлөж байна.", "textEn": "An independent study week for schoolchildren in the capital will run from December 21 to 25, during which classroom lessons will be closed, the General Authority for Education announced.\n\nThe independent study weeks are provided for in the second and third terms of the 2026-2027 school year under the Minister of Education's order No. A/211 of July 8, 2026, which approved the structure of the school year.\n\nThe week is designed for pupils to study independently, review material and complete creative assignments, with schools providing guidance under their own arrangements.\n\nEducation officials advised parents to check their children's independent assignments and schedules with their schools and to balance rest and study time appropriately.", "time": "4 цаг", "timeEn": "4 hrs", "title": "Нийслэлийн сурагчдын бие даалтын долоо хоног энэ сарын 21-нээс эхэлж, танхимын хичээл хаагдана", "titleEn": "Capital schoolchildren's independent study week begins December 21, classroom lessons pause"}, {"cat": "niigem", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/UBTZ%202TE116UM-022%20Cagaan%20Had%20-%20Sumangijn%20Zoo.jpg?width=760", "text": "«Улаанбаатар төмөр зам» хувь нийлүүлсэн нийгэмлэг тээврийн үзүүлэлтүүдээ давуулан биелүүлсэн амжилтаар шинэ оноо угтаж, 16 мянган ажилтандаа жилийн ажлын үр дүнгийн шагналт цалин буюу 13 дахь сарын цалинг 200 хувиар тооцож олгохоор шийдвэрлэлээ.\n\nТус байгууллага 2026 онд нийт ажилтныхаа үндсэн цалинг 15 хувиар нэмэгдүүлсэн бөгөөд шагналт цалингийн шийдвэр үүн дээр нэмэгдэж байна. УБТЗ нь 16 мянган ажилтантай, манай улсын хамгийн том ажил олгогч байгууллагын нэг юм.\n\nТээврийн бүх үзүүлэлтээ давуулан биелүүлж, өмнөх оноос давсан амжилт гаргасан нь энэхүү шийдвэрийн үндэслэл болсныг байгууллага мэдээлжээ.\n\nШагналт цалин нь оны төгсгөлд ажилтнуудын орлогыг нэмэгдүүлэх, урамшуулах ач холбогдолтой бөгөөд төмөр замчид шинэ оны тээврийн төлөвлөгөөг биелүүлэхэд чухал хөшүүрэг болно гэж үзэж байна.", "textEn": "Ulaanbaatar Railway, which is closing the year having exceeded all its transport indicators, has decided to pay its 16,000 employees their annual performance bonus, known as the 13th-month salary, calculated at 200 percent.\n\nThe company raised all employees' base salaries by 15 percent in 2026, and the bonus decision comes on top of that increase. With 16,000 staff, Ulaanbaatar Railway is one of Mongolia's largest employers.\n\nThe organisation said the decision was based on exceeding every transport target and surpassing the previous year's results.\n\nThe bonus will raise employees' incomes at the end of the year and is expected to motivate railway workers as they work to meet the new year's transport plans.", "time": "5 цаг", "timeEn": "5 hrs", "title": "«УБТЗ» 16 мянган ажилтныхаа 13 дахь сарын цалинг 200 хувиар тооцож олгоно", "titleEn": "Ulaanbaatar Railway to pay its 16,000 workers a 13th-month bonus at 200 percent"}, {"cat": "tech", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/DSC01281%20-%20ZOOOM%20%2844709785651%29.jpg?width=760", "text": "Сүхбаатарын талбайн дэргэдэх хотын захиргааны хуучин барилгад «Шинжлэх ухаан, технологийн хүүхдийн ордон» арванхоёрдугаар сарын 17-нд албан ёсоор нээлтээ хийлээ. Барилгыг өмнө нь 300 ортой зочид буудал болгохоор төлөвлөж байсан ч Засгийн газар хүүхдийн хөгжилд зориулахаар шийдвэрлэсэн юм.\n\nОрдон 16 хөтөлбөр, зургаан лабораторитой бөгөөд хүүхдүүд робот угсрах, дрон нисгэх, программ бичих, 3D загвар бүтээх, хиймэл оюун ухаантай ажиллах чиглэлээр суралцана. Хөтөлбөрийг 9,600 гаруй хүүхдийн хэрэгцээ, сонирхлын судалгаанд үндэслэн боловсруулжээ.\n\nЖилд 3,100 хүүхэд үндсэн сургалтад хамрагдаж, 25 мянга гаруй хүүхэд үзэсгэлэнгээр зочилж, 10 мянга гаруй хүүхэд цахимаар суралцах боломжтой бөгөөд нийт 38 мянга гаруй хүүхдэд хүрч үйлчлэх тооцоотой байна.\n\nБүтээн байгуулалтад 8.25 тэрбум төгрөг зарцуулсны 5.8 тэрбумыг Хүүхдийн төлөө сангаас, 1.3 тэрбумыг нийслэлийн төсвөөс, үлдсэнийг найман байгууллага гаргажээ. Нээлтэд Ерөнхий сайд Н.Учрал оролцож, хүүхдэд зориулсан орчин, боломжийг нэмэгдүүлэх нь Засгийн газрын тэргүүлэх зорилт гэдгийг онцоллоо.", "textEn": "The Children's Science and Technology Palace officially opened on December 17 in the former city administration building beside Sukhbaatar Square. The building had been planned as a 300-room international hotel, but the government decided to dedicate it to children's development.\n\nThe palace has 16 programmes and six laboratories, where children will assemble robots, fly drones, write code, build 3D models and work with artificial intelligence. The curriculum was developed from a survey of the needs and interests of more than 9,600 children.\n\nEach year 3,100 children will join core training, more than 25,000 will visit exhibitions and over 10,000 will study online, reaching more than 38,000 children in total.\n\nThe project cost MNT 8.25 billion, of which MNT 5.8 billion came from the Children's Fund, MNT 1.3 billion from the capital budget and the rest from eight organisations. Prime Minister N. Uchral attended the opening and said expanding environments and opportunities for children is a government priority.", "time": "3 цаг", "timeEn": "3 hrs", "title": "Шинжлэх ухаан, технологийн хүүхдийн ордон үүдээ нээж, жилд 38 мянга гаруй хүүхдэд хүрч үйлчилнэ", "titleEn": "Children's Science and Technology Palace opens, to reach more than 38,000 children a year"}, {"cat": "tech", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Aurora%20Siegel%20testing%20a%20telepresence%20robot.png?width=760", "text": "Хятадын Жөзян мужийн Дунъян хотын Хэндянь студид арванхоёрдугаар сарын 4-6-нд болсон «ENJOY AI 2026» дэлхийн шигшээ тэмцээнд 81 улс, бүс нутгийн 35 мянга гаруй шилдэг сурагч өрсөлдлөө. Монгол Улсаас 10 аймаг, Улаанбаатар хотын 94 сурагч дөрвөн төрөлд оролцож, долоон алт, таван мөнгө, нэг хүрэл медаль хүртжээ.\n\nНийслэлийн 11 дүгээр сургуулийн наймдугаар ангийн сурагч Оюун Батбаяр дрон программчлалын дунд ангийн ангилалд тэргүүн байр эзэлж, дэлхийн аварга болсон байна. Тус сургуулийн хоёр баг робот программчлал, нэг баг дрон программчлалаар оролцжээ.\n\nОрон нутгийн сурагчдаас Дорноговь аймгийн Сайншанд сумын 14 дүгээр цэцэрлэгийн бэлтгэл бүлгийн М.Дөлгөөн сургуулийн өмнөх насны ангилалд дэлхийн аварга болов. «Unitel STEAM HUB» хөтөлбөрийн 28 сурагч хоёр алт, дөрвөн мөнгө, хоёр тусгай шагнал хүртсэн байна.\n\nЭнэхүү амжилт нь Монголын сурагчдын технологи, инженерчлэлийн сонирхол, бэлтгэл олон улсын түвшинд хүрч байгааг харуулсан үйл явдал боллоо.", "textEn": "More than 35,000 top students from 81 countries and regions competed at the ENJOY AI 2026 Global Final, held from December 4 to 6 at Hengdian World Studios in Dongyang, Zhejiang Province, China. Mongolia was represented by 94 schoolchildren from 10 provinces and Ulaanbaatar, who won seven gold, five silver and one bronze medal across four disciplines.\n\nOyun Batbayar, a Grade 8 student at the capital's School No. 11, took first place in the middle-school category for drone programming and became a world champion. Two teams from the school competed in robot programming and one in drone programming.\n\nAmong regional participants, M. Dulguun of Kindergarten No. 14 in Sainshand, Dornogovi province, became world champion in the preschool category. Twenty-eight students from the Unitel STEAM HUB programme won two gold medals, four silver medals and two special prizes.\n\nThe results show that Mongolian schoolchildren's interest and preparation in technology and engineering are reaching an international level.", "time": "6 цаг", "timeEn": "6 hrs", "title": "Монголын сурагчид роботын дэлхийн аварга шалгаруулах тэмцээнээс 13 медаль хүртлээ", "titleEn": "Mongolian schoolchildren win 13 medals at global robotics finals"}, {"cat": "sport", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Allianz%20arena%20daylight%20Richard%20Bartz.jpg?width=760", "text": "Олон улсын хөлбөмбөгийн холбоо ФИФА Энх тайвны шагналынхаа журмыг шинэчлэхээр болсон тул энэ жил уг шагналыг олгохгүй гэж шийдсэн тухай мэдээлэл арванхоёрдугаар сарын 17-нд гарлаа.\n\nШагналын журам, шалгаруулалтын шалгуур болон олгох хугацааны талаарх дэлгэрэнгүй мэдээллийг эх сурвалжид тодорхой дурдаагүй байна. Гэхдээ журмыг шинэчлэх ажил дууссаны дараа шагналыг үргэлжлүүлэн олгох эсэх нь тодорхой болох юм.\n\nФИФА-гийн Энх тайвны шагнал нь хөлбөмбөгөөр дамжуулан энх тайван, эв нэгдлийг дэмжихэд хувь нэмэр оруулсан хүмүүсийг үнэлэх зорилготой шагнал юм. Энэ жилийн хувьд шагнал гардуулах ёслол болохгүй гэдгийг холбоо мэдэгдсэн байна.\n\nСпортын байгууллагуудын нэрэмжит шагналын ил тод, шударга байдлын талаарх хэлэлцүүлэг сүүлийн үед өргөжиж байгаа бөгөөд журмын шинэчлэл нь тэрхүү хэлэлцүүлэгтэй холбоотой байж болзошгүйг ажиглагчид дурдаж байна.", "textEn": "The international football federation FIFA has decided not to award its Peace Prize this year because it will revise the prize's rules, according to reports on December 17.\n\nThe source did not give details of the planned changes to the rules, selection criteria or timing. Whether the prize will continue after the revision is complete remains to be clarified.\n\nFIFA's Peace Prize is intended to honour people who have contributed to promoting peace and unity through football. The federation said there will be no award ceremony this year.\n\nObservers noted that debate about the transparency and fairness of awards given by sports bodies has been growing, and the rule revision may be connected with that discussion.", "time": "7 цаг", "timeEn": "7 hrs", "title": "ФИФА Энх тайвны шагналынхаа журмыг шинэчлэх тул энэ жил олгохгүй гэж шийдлээ", "titleEn": "FIFA will not award its Peace Prize this year as it revises the prize's rules"}, {"cat": "soyol", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Music%20%2819606969208%29.jpg?width=760", "text": "Монгол, Оросын соёлын салбарт хамтран ажиллах хөтөлбөр арванхоёрдугаар сарын 17-нд батлагдсан тухай мэдээллээ. Хөтөлбөр нь хоёр орны соёл, урлагийн байгууллагуудын хамтын ажиллагааг өргөжүүлэхэд чиглэж байна.\n\nХөтөлбөрийн хүрээнд хамтарсан үзэсгэлэн, тоглолт, уран бүтээлчдийн солилцоо зэрэг арга хэмжээг хэрэгжүүлэхээр төлөвлөж байгаа бөгөөд дэлгэрэнгүй хуваарь, оролцогчдын жагсаалтыг эх сурвалжид тодорхой дурдаагүй байна.\n\nМөн өдөр Монгол, Оросын Засгийн газар хоорондын комиссын 28 дугаар хуралдаан болж, хоёр талын хамтын ажиллагааны өргөн хүрээний асуудлыг хэлэлцсэн юм. Соёлын хөтөлбөр батлагдсан нь тэрхүү хуралдааны хүрээнд гарсан үр дүнгийн нэг болж байна.\n\nСоёлын солилцоо нь хоёр орны иргэдийн харилцан ойлголцлыг гүнзгийрүүлэх, уламжлалт найрсаг харилцааг бэхжүүлэх ач холбогдолтойг талууд онцолж ирсэн билээ.", "textEn": "A programme of cultural cooperation between Mongolia and Russia was approved on December 17, according to reports. The programme aims to expand cooperation between the two countries' cultural and arts institutions.\n\nJoint exhibitions, performances and exchanges of artists are planned under the programme, although the source did not specify a detailed schedule or list of participants.\n\nThe 28th meeting of the Mongolian-Russian intergovernmental commission was also held the same day, discussing a wide range of bilateral cooperation. Approval of the cultural programme was one of the outcomes of that meeting.\n\nBoth sides have long emphasised that cultural exchanges deepen mutual understanding between their peoples and strengthen traditional friendly relations.", "time": "5 цаг", "timeEn": "5 hrs", "title": "Монгол, Оросын соёлын салбарт хамтран ажиллах хөтөлбөр батлагдлаа", "titleEn": "Mongolia and Russia approve programme of cultural cooperation"}, {"cat": "oron-nutag", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/First%20Central%20Hospital%20of%20Mongolia.jpg?width=760", "text": "Ховд аймагт томуу, томуу төст өвчний тархалт нэмэгдэж, өвчлөгсдийн дийлэнх нь бага насны хүүхэд байна. Аймгийн зургаан өрхийн эрүүл мэндийн төв 18 хүртэлх насны хүүхдүүдэд үзлэг, оношилгоо хийж, биеийн байдлын үнэлгээнд үндэслэн өдрийн эмчилгээ, эмийн багцыг үнэ төлбөргүй олгож, зөвлөгөө өгч байгаа юм.\n\nЭнэхүү үйлчилгээ аравдугаар сарын 1-нээс эхэлсэн бөгөөд хүүхдүүдийг эрүүл мэндийн даатгалын санхүүжилтээр өдрийн эмчилгээнд хамруулж, эмчилгээний явцад биеийн байдлыг хянаж, эцэг эх, асран хамгаалагчидтай эргэх холбоотой ажиллаж байна.\n\nӨнөөдрийн байдлаар аймгийн хэмжээнд нийт 991 хүүхэд өдрийн эмчилгээний багцад хамрагдсан бөгөөд Эрүүл мэндийн даатгалын сангаас 91.9 сая төгрөгийн санхүүжилт олгожээ.\n\nТомууны улиралд хүүхдээ дулаан хувцаслах, гарын ариун цэврийг сахих, өвчний шинж тэмдэг илэрвэл өрхийн эмнэлэгт эрт хандахыг эрүүл мэндийн байгууллага эцэг эхчүүдэд зөвлөж байна.", "textEn": "Influenza and influenza-like illness are spreading in Khovd province, and most of those affected are young children. Six family health centres in the province are examining and diagnosing children up to 18, providing free day treatment and medicine packages based on assessments of each child's condition, along with advice.\n\nThe service began on October 1. Children receive day treatment financed by the Health Insurance Fund, their condition is monitored during treatment, and staff stay in contact with parents and guardians.\n\nSo far, 991 children across the province have received the day-treatment package, with MNT 91.9 million in funding provided by the Health Insurance Fund.\n\nHealth officials advised parents to dress children warmly during flu season, maintain hand hygiene and contact their family health centre early if symptoms appear.", "time": "4 цаг", "timeEn": "4 hrs", "title": "Ховдын өрхийн эмнэлгүүд 1000 орчим хүүхдэд томууны эмчилгээний багц үнэ төлбөргүй олгожээ", "titleEn": "Khovd family health centres provide free flu treatment packages to about 1,000 children", "region": "khovd"}, {"cat": "oron-nutag", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bales%20of%20hay%20in%20a%20snow-covered%20field%20at%20dusk.JPG?width=760", "text": "Дорнод аймгийн найман сумаас энэ намар Улаанбаатар хот болон өөр аймаг, сум руу 451 боодол буюу 9,031 тонн өвс тээвэрлэсэн байна гэж аймгийн Хүнс, хөдөө аж ахуйн газраас мэдээллээ.\n\nАймгийн хэмжээнд зах зээлд борлуулах боломжтой долоон сумын 49 иргэн, аж ахуйн нэгжид 651 мянга гаруй боодол буюу 16 мянга орчим тонн өвс байгаа юм. Энэ нь өвөлжилт хүндэрсэн бусад нутгийн малчдад өвс нийлүүлэх боломжийг бүрдүүлж байна.\n\nӨвөлжилтийн бэлтгэлийн явцаар малчдын өвс, тэжээлийн нөөц бүрдүүлэлт 116 хувь, аймгийн аюулгүйн нөөц 135.2 хувь, сумдын нөөц 100 хувьтай байна. Харин худгийн бэлэн байдал 77 хувь, малын усан хангамж 73 хувь байгаа нь анхаарах үзүүлэлт болжээ.\n\nМалчин өрхийн хашаа, бууцны хангамж 87 хувь, өрхийн өвөлжилтийн бэлтгэл 98 хувьтай бөгөөд аймгийн нийт өвөлжилтийн бэлтгэл хангасан үзүүлэлт 97 хувьтай байна.", "textEn": "Eight soums of Dornod province transported 451 bales, or 9,031 tonnes, of hay this autumn to Ulaanbaatar and to other provinces and soums, the provincial food and agriculture department reported.\n\nAcross the province, 49 individuals and businesses in seven soums hold more than 651,000 bales, about 16,000 tonnes, of hay available for sale. That creates an opportunity to supply herders in other areas where winter conditions are severe.\n\nIn winter preparations, herders' hay and fodder reserves stand at 116 percent of target, the provincial emergency reserve at 135.2 percent and soum reserves at 100 percent. Well readiness, however, is 77 percent and livestock water supply 73 percent, figures that need attention.\n\nHousehold fences and shelters stand at 87 percent and household winter preparation at 98 percent, giving the province an overall winter-preparation rate of 97 percent.", "time": "1 өдөр", "timeEn": "1 day", "title": "Дорнодоос нийслэл болон бусад аймаг, сум руу 9,000 тонн өвс тээвэрлэжээ", "titleEn": "Dornod transports 9,000 tonnes of hay to the capital and other provinces and soums", "region": "dornod"}, {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oil%20tanker%2C%20gas%20tanker%20in%20the%20high%20sea%20Refinery%20Industry%20cargo%20ship%20%2852848038105%29.jpg?width=760", "text": "Иран сүүлийн 24 цагт Ойрхи Дорнодын хэд хэдэн газарт дор хаяж найман нефтийн танкерт халдсан гэж далайн аюулгүй байдлын эх сурвалжууд пүрэв гарагт мэдээллээ. Энэ нь хоёрдугаар сард АНУ, Израилийн Ирантай хийсэн дайн эхэлснээс хойших нэг өдрийн хамгийн олон халдлага юм.\n\nВашингтон мөргөлдөөнийг дуусгах хэлэлцээрт хүрэх эдийн засгийн шахалт болгон Иранд нефтийн хориг тавьсан. Хариуд нь Иран Персийн булангийн орнуудын ашиглаж буй хөлөг онгоцууд руу халдах нь нэмэгдсэн гэж эх сурвалжууд хэлж байна.\n\nХалдлагад өртсөн найман танкерын зургаа нь түүхий нефть тээвэрлэж явсан бөгөөд халдлагууд Ормузын хоолойн Оман талын сувгууд болон Оманы булангийн нээлттэй усанд болсон байна. Ираны Хувьсгалт гвардын тэнгисийн цэрэг дөрвөн танкер хоолойд шатаж байгаа тухай лхагва гарагт мэдэгдсэн юм.\n\nЭх сурвалжуудын үзэж буйгаар халдлага нэмэгдсэн нь хориг Ираны эдийн засагт ихээхэн сөрөг нөлөө үзүүлж буйн шинж бөгөөд Тегеран булангийн орнуудаар дамжуулан Вашингтонд шахалт үзүүлэхийг зорьж байна.", "textEn": "Iran hit at least eight oil tankers in incidents across the Middle East in the last 24 hours, the biggest number of strikes in a single day since the US-Israeli war with Iran began in February, maritime security sources said on Thursday.\n\nWashington has imposed an oil blockade on Iran to pile economic pressure on Tehran to reach a deal to end the conflict. In response, Iran has increasingly struck vessels used by Gulf oil producers, the sources said.\n\nSix of the eight tankers targeted were carrying crude oil, and the attacks took place in channels on the Omani side of the Strait of Hormuz and in open waters in the Gulf of Oman. Iran's Revolutionary Guards Navy said on Wednesday that four oil tankers were on fire in the strait.\n\nSources say the increase in attacks indicates the blockade is having substantial negative effects on Iran's economy, and that Tehran aims to pressure Gulf states to persuade the United States to end it.", "time": "3 цаг", "timeEn": "3 hrs", "title": "Иран нэг өдөрт дор хаяж найман нефтийн танкерт халдсан гэж эх сурвалжууд мэдээллээ", "titleEn": "Iran hits at least eight oil tankers in a day, sources say"}, {"cat": "delhii", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Black-Sea%20Haidamakas%20in%20EuroMaidan%2C%20Odessa%201.jpg?width=760", "text": "Орос, Украины хооронд баярын өдрүүдэд тогтоосон түр гал зогсоолт Хар тэнгисийн бүсэд мөн үйлчилнэ гэж Кремлийн хэвлэлийн төлөөлөгч Дмитрий Песков пүрэв гарагт мэдэгдсэнийг Интерфакс дамжууллаа. Нөхцөл нь Украины тал тэр бүсэд цохилт өгөхгүй байх явдал юм.\n\nАНУ-ын Ерөнхийлөгч Дональд Трампын дэмжлэгтэйгээр талууд арванхоёрдугаар сарын 24-нөөс нэгдүгээр сарын 8-ны хооронд барууны Зул сар, Шинэ жил, Ортодокс Зул сарыг тохиолдуулан 48 цагийн гурван удаагийн гал зогсоолт хийхээр болжээ.\n\nОрос, Украин энэ оны дунд үеэс далайн мөргөлдөөнийг эрс хурцатгаж, Москва Украины Хар тэнгисийн экспортын коридорыг ашиглаж буй худалдааны хөлгүүд руу халдах нь нэмэгдсэн бол Киев Оросын тээвэрлэлтийн эсрэг дрон кампанит ажлаа эрчимжүүлсэн байна.\n\nГал зогсоолт Хар тэнгист хэрэгжвэл экспортын коридорын аюулгүй байдал түр хугацаанд сайжрах боломжтой ч талуудын харилцан итгэлцэл сул хэвээр байгаа тул хэрэгжилтийг анхааралтай ажиглах шаардлагатайг ажиглагчид онцолж байна.", "textEn": "Temporary ceasefires between Russia and Ukraine over the Christmas and New Year holidays will also extend to the Black Sea, Interfax quoted Kremlin spokesman Dmitry Peskov as saying on Thursday, provided Ukraine carries out no strikes there.\n\nWith the backing of US President Donald Trump, the sides are due to observe three separate 48-hour ceasefires between December 24 and January 8, marking Western Christmas, the New Year and Orthodox Christmas.\n\nRussia and Ukraine have sharply escalated their maritime conflict since the middle of this year, with Moscow stepping up attacks on commercial vessels using Ukraine's Black Sea export corridor and Kyiv intensifying its drone campaign against Russian shipping.\n\nIf the ceasefire holds in the Black Sea, security along the export corridor could improve temporarily, but observers note that mutual trust remains weak and implementation will need close watching.", "time": "3 цаг", "timeEn": "3 hrs", "title": "Орос: Украинтай тогтоосон баярын гал зогсоолт Хар тэнгист мөн үйлчилнэ", "titleEn": "Russia says holiday ceasefires with Ukraine will extend to the Black Sea"}, {"cat": "delhii", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/United%20Nations%20Security%20Council.jpg?width=760", "text": "Канадын Ерөнхий сайд Марк Карни энэ долоо хоногт Сингапурын Ерөнхий сайд Лоуренс Вонгийг Оттавад хүлээн авч уулзлаа. Энэ нь 1995 оноос хойших Сингапурын Ерөнхий сайдын Канад дахь анхны хоёр талын айлчлал юм.\n\nТалууд ирээдүйн түншлэлийн суурийг тавих эдийн засгийн хүрээний баримт бичигт гарын үсэг зурсан нь Карнигийн худалдаа, эдийн засгийн харилцааг төрөлжүүлэх бодлогын нэг илрэл гэж үзэж байна. Баримт бичигт шинэ технологи, эрчим хүчний аюулгүй байдал, хүнсний аюулгүй байдал, төрийн үйлчилгээний хамтын ажиллагаа багтжээ.\n\nХоёр удирдагч нийлүүлэлтийн сүлжээний уян хатан байдлын талаар хамтарсан мэдэгдэл гаргаж, хомсдолоос сэргийлэхийн тулд ил тод байдал, мэдээлэл солилцоо, уялдаа холбоотой арга хэмжээний ач холбогдлыг онцолсон байна.\n\nКанад мөн Сингапурт Азийн цэвэр эрчим хүчний үйлдвэрлэлийг түргэтгэхэд зориулж 64 сая канад долларын хөрөнгө оруулалт хийхээ зарласан бөгөөд цөмийн салбарын хэлэлцээр нь Канадын 250 гаруй компанид боломж нээх аж.", "textEn": "Canadian Prime Minister Mark Carney welcomed his Singaporean counterpart Lawrence Wong to Ottawa this week for the first bilateral visit by a Singaporean prime minister since 1995. The two leaders signed an economic framework to establish future partnerships.\n\nThe agreement, seen as another sign of Carney's efforts to diversify Canada's economic ties, covers emerging technologies, energy security, food security and public service cooperation.\n\nCarney and Wong also issued a joint statement on supply chain resilience, emphasising transparency, information sharing and coordinated action to prevent shortages during uncertain times.\n\nCanada announced a CDN$64 million investment to help Singapore speed up Asia's clean-energy power generation, and Carney's office said a nuclear agreement creates opportunities for more than 250 Canadian companies and tens of thousands of workers.", "time": "4 цаг", "timeEn": "4 hrs", "title": "Канад, Сингапур Оттавад эдийн засгийн хүрээний баримт бичигт гарын үсэг зурлаа", "titleEn": "Canada and Singapore sign economic framework in Ottawa"}, {"cat": "delhii", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Paris%20riots%2C%2017%20October%202026%20-%20Street%20food%20vendor%20-%20JJxFile%200008.jpg?width=760", "text": "Францын Дотоод хэргийн сайд Лоран Нуньес пүрэв гарагт арванхоёрдугаар сарын 19-нд улс даяар төлөвлөгдсөн эсэргүүцлийн жагсаалын үеэр хүчирхийлэл, өргөн хүрээний саад тотгор гарч болзошгүйг анхаарууллаа.\n\nТэрээр Зул сарын өмнөх сүүлийн амралтын өдрүүдэд дэг журам сахиулахаар 70 мянган аюулгүй байдлын алба хаагчийг дахин дайчилна гэж мэдэгдсэн байна. Орон нутгийн эрх баригчид бизнес, ялангуяа Зул сарын захууд болон худалдааны төвүүдийг хамгаалахын тулд хотын төвүүдэд жагсаал хийхийг хориглоно.\n\nФранцад есдүгээр сард оюутнууд сургуулийн барилгыг шинэчлэх, багшийн тоог нэмэх, их сургуулийн шинэчлэл шаардаж эхлүүлсэн эсэргүүцэл үргэлжилж байгаа юм. Сүүлийн үед оролцоо буурч, арванхоёрдугаар сарын 1-ний сүүлийн албан ёсны жагсаалд 48 мянган хүн оролцсон байна.\n\nЭнэ удаагийн жагсаал нь амралтын өдрүүдийн худалдаа, зорчих хөдөлгөөнд нөлөөлж болзошгүй тул эрх баригчид урьдчилан сэргийлэх арга хэмжээг чангатгаж байна.", "textEn": "French Interior Minister Laurent Nunez warned on Thursday of possible violence and widespread disruption during protests planned across the country on December 19.\n\nHe said he would again deploy 70,000 security forces to maintain order during the last weekend before Christmas. Local authorities will ban protests in city centres to protect businesses, notably Christmas markets and commercial malls.\n\nFrance has been swept by protests that began in September, when students demanded renovation of school buildings, more teachers and university reforms.\n\nTurnout has recently been falling sharply, with 48,000 people attending on December 1, the last official day of protests called by public sector unions, but authorities are tightening preventive measures because the new protests could affect holiday shopping and travel.", "time": "4 цаг", "timeEn": "4 hrs", "title": "Франц арванхоёрдугаар сарын 19-ний эсэргүүцлийн өмнө эмх замбараагүй байдал гарч болзошгүйд бэлтгэж байна", "titleEn": "France braces for potential unrest ahead of December 19 protests"}, {"cat": "delhii", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ada%20Bridge%20pylon%20%28Sava%20river%2C%20Belgrade%29.jpg?width=760", "text": "Европын Комисс пүрэв гарагт Европын Холбоо Сербид шинэчлэлийг дэмжихээр нэгдүгээр сард 225 сая евро олгож, Белградаас 20 километрийн зайд орших Барич хотод болсон дэлбэрэлтийн дараах цэвэрлэгээнд нэмэлт 60 сая евро гаргана гэж мэдэгдлээ.\n\nБаричийн дэлбэрэлтээр 14 хүн амиа алдаж, олон зуун хүн орон гэргүй болсон бөгөөд дэлбэрэлтийн шалтгаан одоогоор тодорхойгүй хэвээр байна. Сербид арванхоёрдугаар сарын 27-нд ерөнхийлөгчийн сонгууль болох юм.\n\nЕвропын Комиссын Ерөнхийлөгч Урсула фон дер Лайен болон өргөжлийн комиссар Сербийн түр ерөнхийлөгч, парламентын дарга Александар Чупичтай пүрэв гарагт уулзсан байна. Серби нь Европын Холбоонд элсэх нэр дэвшигч орон юм.\n\nФон дер Лайен Баричийн эмгэнэлт явдал Сербийн хилээс гадна ч хүмүүст нөлөөлснийг хэлээд, шаардлагатай шинэчлэл хийгдсэн тул 225 сая еврог нэгдүгээр сард олгоно гэж мэдэгдлээ.", "textEn": "The European Commission said on Thursday that the European Union will release 225 million euros to Serbia in January to boost reforms and will mobilise an additional 60 million euros to help the cleanup after blasts in the town of Baric.\n\nThe blasts in Baric, some 20 kilometres from Belgrade, killed 14 people and left hundreds homeless, and their cause remains unclear. A presidential election is due in Serbia on December 27.\n\nEuropean Commission President Ursula von der Leyen and the bloc's enlargement commissioner met interim president and parliament speaker Aleksandar Cupic on Thursday. Serbia is a candidate for EU membership.\n\nVon der Leyen said the tragedy in Baric has affected people beyond Serbia's borders, and that the bloc would disburse over 225 million euros in January because the necessary reforms have taken place.", "time": "5 цаг", "timeEn": "5 hrs", "title": "Европын Холбоо Сербид дэлбэрэлтийн дараах цэвэрлэгээ болон шинэчлэлд санхүүгийн дэмжлэг олгоно", "titleEn": "EU to release funds to support Serbia in blast cleanup and reforms"}];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-18", "items": [{"code": "USD", "mnt": 3621.67, "chg": 1}, {"code": "EUR", "mnt": 3867.58, "chg": -1}, {"code": "JPY", "mnt": 22.33, "chg": -1}, {"code": "CNY", "mnt": 539.39, "chg": -1}, {"code": "KRW", "mnt": 2.69, "chg": 1}, {"code": "RUB", "mnt": 43.38, "chg": -1}, {"code": "GBP", "mnt": 4622.52, "chg": -1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -27,
    "code": 0
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 5,
    "code": 1
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -1,
    "code": 0
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -7,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": 0,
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
  {"yt": "HyDOQXhSz3E", "title": "Н.ОЮУННОМИН НАСАНД ХҮРЭГЧДИЙН УАШТ-Д АНХ УДАА ОРОЛЦЛОО", "titleEn": "N. Oyunnomin competes at the senior national championships for the first time", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "OpM8GojpoWI", "title": "ГАНЬСУ ДАХЬ ГАЗАР ХӨДЛӨЛТӨД 62 ХҮН АМИА АЛДЖЭЭ", "titleEn": "62 people killed in Gansu earthquake", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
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
