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

// ===== Бодит мэдээнүүд (2026-12-07) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "edzasag", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Petrol%20pump%20mp3h0355.jpg?width=1000", "text": "Арванхоёрдугаар сарын 7-ноос буюу өнөөдрөөс эхлэн АИ-92 автобензиний үнэ литр тутамдаа 600 төгрөгөөр буурч, Улаанбаатарт 2,850 төгрөг боллоо. Евро-3 болон түүнээс дээш стандартын автобензин 500 төгрөгөөр хямдарч, Евро-3 төрөл 3,450 төгрөг, Евро-5 төрөл 3,950 төгрөг болж байна.\nЕрөнхий сайд Н.Учрал болон Аж үйлдвэр, эрдэс баялгийн сайд Г.Дамдинням нар шатахууны нийлүүлэлт хэвийн болсон, үнэ хямралын өмнөх үе рүүгээ буцаж байгааг мэдээлсэн. Арванхоёрдугаар сарын 15-наас дизель түлшний үнэ мөн 400 төгрөгөөр буурах чиглэл гарсан байна.\nЗасгийн газар нийлүүлэлтийг олон эх үүсвэртэй болгохын тулд БНСУ, БНХАУ, Казахстан зэрэг орноос татан авалт хийх шийдвэр гаргаж, агуулахын хүчин чадлыг нэг жилийн дотор 50 хувиар нэмэгдүүлж, 45 хоногийн нөөц бүрдүүлэх боломжийг зорьж байгаа аж. Татварыг тэглэх, хөнгөлөлттэй санхүүжилт олгох зэрэг арга хэмжээ ч үнэ буурахад нөлөөлсөн гэж тайлбарлалаа.\nЭнэ сард 90,500 тонн АИ-92, 121,000 тонн дизель түлш худалдан авах захиалга хийгдсэн бөгөөд улсын хэмжээнд АИ-92-ийн нөөц 38,500 тонн буюу 18 хоног, дизель түлшний нөөц 160,400 тонн буюу 40 хоногийн хэрэглээтэй тэнцэж байна. Сайд нар шатахууны үнэ буурсантай зэрэгцэн өргөн хэрэглээний барааны үнээ бууруулахыг аж ахуйн нэгжүүдэд уриаллаа.", "textEn": "From December 7, today, the price of AI-92 petrol has fallen by MNT 600 per litre, to MNT 2,850 in Ulaanbaatar. Petrol of Euro-3 standard and above has fallen by MNT 500, with Euro-3 at MNT 3,450 and Euro-5 at MNT 3,950.\nPrime Minister N. Uchral and Industry and Mineral Resources Minister G. Damdinnyam said fuel supply has normalised and prices are returning to their pre-crisis level. Diesel is also set to fall by MNT 400 from December 15.\nTo diversify supply, the government has decided to source fuel from South Korea, China and Kazakhstan, and aims to raise storage capacity by 50 percent within a year, enough for 45 days of reserves. Tax relief and concessional financing were also cited as factors behind the cut.\nOrders have been placed for 90,500 tonnes of AI-92 and 121,000 tonnes of diesel this month, and national reserves stand at 38,500 tonnes of AI-92, or 18 days, and 160,400 tonnes of diesel, or 40 days of consumption. Ministers urged businesses to lower consumer goods prices alongside the fuel cut.", "time": "20 мин", "timeEn": "20 min", "title": "Өнөөдрөөс АИ-92 бензин 600 төгрөгөөр хямдарлаа", "titleEn": "AI-92 petrol falls by MNT 600 from today"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=760", "text": "Улсын Их Хурлын арванхоёрдугаар сарын 4-ний нэгдсэн хуралдаанаар Ерөнхийлөгчийн ээлжит бус сонгуулийг товлон зарлах тухай тогтоолыг баталлаа. Тогтоолын төслийг гишүүдийн 68.8 хувь нь дэмжсэн бөгөөд сонгуулийн үйл ажиллагаа арванхоёрдугаар сарын 7-ноос эхэлж, санал хураалтыг 2027 оны хоёрдугаар сарын 25-нд явуулахаар болсон байна.\nЭнэ шийдвэр нь Ерөнхийлөгч У.Хүрэлсүх бүрэн эрхийн хугацаагаа дуусгалгүй, өөрийн хүсэлтээр үүрэгт ажлаасаа чөлөөлөгдсөнтэй холбоотой юм. Төрийн байгуулалтын байнгын хороо ч өмнө нь энэ өдрийг дэмжсэн санал гаргасан байв.\nХууль зүйн хувьд шинээр сонгогдсон Ерөнхийлөгчийн бүрэн эрхийн хугацаа нь өмнөх Ерөнхийлөгчийн үлдсэн хугацаагаар бус, Үндсэн хуульд заасан хугацаагаар тоологдохыг мөн тодотгосон байна.\nИйнхүү улс төрийн намууд болон нэр дэвшигчид сонгуулийн бэлтгэлдээ орох хуваарь тодорхой боллоо. Сонгуулийн ерөнхий хороо болон холбогдох байгууллагууд санал хураалтыг зохион байгуулах бэлтгэлийг энэ өдрөөс эхлэн хангах үүрэгтэй болж байна.", "textEn": "At its plenary session on December 4, Parliament adopted a resolution scheduling an extraordinary presidential election. The draft was backed by 68.8 percent of deputies; election activities begin on December 7, with polling day set for February 25, 2027.\nThe decision follows President U. Khurelsukh leaving office at his own request before completing his term. The Standing Committee on State Structure had earlier backed the same date.\nIt was also clarified that the newly elected president's term will be the period set in the Constitution, not merely the remainder of the previous president's term.\nPolitical parties and candidates now have a clear timetable for their preparations, and the General Election Commission and related bodies must begin organising the vote from today.", "time": "35 мин", "timeEn": "35 min", "title": "Ерөнхийлөгчийн ээлжит бус сонгуулийн санал хураалтыг 2027 оны хоёрдугаар сарын 25-нд товлолоо", "titleEn": "Snap presidential election set for February 25, 2027"},
  {"cat": "ulstur", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%20-%20Shaft%201%202%20and%205.JPG?width=760", "text": "Ерөнхий сайд Н.Учрал төрийн өмчит компаниудын өмчлөлийн бодлогын тухай тогтоолын төслийг арванхоёрдугаар сарын 1-нд Улсын Их Хурлын дарга С.Бямбацогтод өргөн барилаа. Төслөөр нийт 169 төрийн өмчит компанийн 107-г нь буюу 63.3 хувийг 2027-2030 онд бүтцийн хувьд шинэчлэхээр тусгажээ.\nТөлөвлөгөөнд иргэдэд Эрдэнэтийн хувьцаа эзэмшүүлэх асуудал ч багтсан гэж мэдээлэгдсэн байна. Энэ нь төрийн өмчийн үр ашгийг дээшлүүлэх, удирдлагыг ил тод болгох зорилготой томоохон шинэчлэлийн эхлэл гэж тайлбарлагдаж байна.\nТөрийн өмчит компаниудын тоо, тэдгээрийн санхүүгийн үр дүн олон жил хэлэлцүүлгийн сэдэв байсаар ирсэн. Шинэчлэл хэрэгжвэл зарим компанийг нэгтгэх, хувьчлах эсвэл удирдлагын хэлбэрийг нь өөрчлөх зэрэг шийдлүүд гарах боломжтой.\nТогтоолын төслийг Улсын Их Хурал цаашид байнгын хороо, нэгдсэн хуралдаанаар хэлэлцэж, эцсийн шийдвэрийг гаргах юм.", "textEn": "Prime Minister N. Uchral submitted a draft parliamentary resolution on state-owned company ownership policy to Speaker S. Byambatsogt on December 1. The draft proposes restructuring 107 of 169 state-owned companies, or 63.3 percent, during 2027-2030.\nThe plan has also been reported to include giving citizens shares in Erdenet. It is described as the start of a major reform aimed at improving the efficiency of state property and making management more transparent.\nThe number of state firms and their financial results have been debated for years. If implemented, the reform could lead to mergers, privatisations or changes in management structures.\nParliament will now consider the draft in committees and plenary session before making a final decision.", "time": "45 мин", "timeEn": "45 min", "title": "Төрийн өмчит 107 компанийг 2027-2030 онд шинэчлэх төлөвлөгөө өргөн барилаа", "titleEn": "Plan submitted to restructure 107 state-owned companies in 2027-2030"},
  {"cat": "edzasag", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Frozen%20Capital%20%2846042776311%29.jpg?width=760", "text": "2027 онд буюу нэгдүгээр сарын 1-нээс арванхоёрдугаар сарын 31-нийг дуустал жилийн татвар ногдох орлогын 9,504,000 төгрөг хүртэлх хэсэгт 0 хувийн татвар ногдуулахаар болжээ. Энэ нь зөвхөн нэг жилийн хугацаанд үйлчлэх хөнгөлөлт юм.\nТүүнээс дээш орлогод шаталсан хувь хэмжээ үйлчилнэ: 120 сая төгрөг хүртэлх хэсэгт 10 хувь, 120-180 сая төгрөгийн хэсэгт 15 хувь, 180 саяас дээш хэсэгт 20 хувийн татвар ногдох бөгөөд хувь хэмжээ тус бүр нь зөвхөн тухайн босгоос дээш хэсэгт хамаарна.\nИйм зохицуулалт нь бага болон дунд орлоготой иргэдийн татварын ачааллыг нэг жилийн хугацаанд мэдэгдэхүйц бууруулах ач холбогдолтой гэж үзэж байна. Татварын хөнгөлөлтөөр иргэд, аж ахуйн нэгжид их хэмжээний хөрөнгө үлдэх тооцоог өмнө нь мөн танилцуулж байв.\nХөнгөлөлт 2027 оны эцсээр дуусгавар болох тул иргэд, ажил олгогчид цалин, орлогын төлөвлөлтөө үүнтэй уялдуулан хийх шаардлагатай болж байна.", "textEn": "For 2027 only, from January 1 to December 31, the portion of annual taxable income up to MNT 9,504,000 will be taxed at 0 percent. The relief applies for a single year.\nAbove that threshold, graduated rates apply: 10 percent on the portion up to MNT 120 million, 15 percent on the portion between 120 and 180 million, and 20 percent above 180 million, with each rate applying only to the portion above its threshold.\nThe arrangement is expected to noticeably reduce the tax burden on low- and middle-income earners for one year. Officials have previously presented estimates of the funds that tax relief would leave with citizens and businesses.\nBecause the relief expires at the end of 2027, citizens and employers will need to plan salaries and income accordingly.", "time": "1 цаг", "timeEn": "1 hour", "title": "2027 онд 9.5 сая төгрөг хүртэлх орлогод 0 хувийн татвар ногдуулна", "titleEn": "Income up to MNT 9.5 million to be taxed at 0% in 2027 only"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Landscape%20with%20Clouds%20%2823155936319%29%20%283%29.jpg?width=760", "text": "2026 оны мал, тэжээвэр амьтдын тооллого арванхоёрдугаар сарын 7-17-ны өдрүүдэд улсын хэмжээнд зохион байгуулагдаж, өнөөдрөөс эхэллээ. Тооллогод малтай айл өрх, аж ахуйн нэгж, байгууллага бүрийг хамруулахыг зохион байгуулагчид уриалж байна.\nЖилийн эцсийн тооллого нь мал сүргийн тоо, бүтцийг нарийвчлан гаргаж, өвөлжилтийн нөхцөл байдал, зудын эрсдэлийг үнэлэх, цаашдын бодлого төлөвлөлтөд ашиглах үндсэн мэдээлэл болдог. Энэ удаагийн тооллого ч мөн адил салбарын шийдвэр гаргалтад чухал суурь болно.\nТооллогын өдрүүдэд багийн түвшинд томилогдсон ажилтнууд өрх бүрд хүрч мэдээлэл цуглуулах тул малчид, иргэдийг идэвхтэй хамтран ажиллахыг хүсчээ.\nӨвөлжилтийн нөхцөл байдал, зудын эрсдэлийн асуудлыг холбогдох байгууллагууд мөн хэлэлцэж байгаа бөгөөд тооллогын дүн эдгээр үнэлгээг илүү бодитой болгоход тусална гэж үзэж байна.", "textEn": "The 2026 census of livestock and pets is being held nationwide from December 7 to 17 and begins today. Organisers are urging every household, business and organisation keeping animals to take part.\nThe year-end census establishes the size and structure of the national herd and provides the basic data used to assess winter conditions and dzud risk and to plan future policy. This year's count will likewise underpin decisions in the sector.\nDuring the census period, assigned staff will visit households at bag level to collect information, and herders and citizens are asked to cooperate actively.\nRelevant bodies are also discussing winter conditions and dzud risk, and the census results are expected to make those assessments more realistic.", "time": "50 мин", "timeEn": "50 min", "title": "Мал, тэжээвэр амьтдын тооллого өнөөдрөөс улсын хэмжээнд эхэллээ", "titleEn": "Livestock and pet census begins nationwide today"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Khaan%20Quest%20engineering%20and%20medical%20projects%20come%20to%20a%20close%20130813-Z-CA180-032.jpg?width=760", "text": "Хөгжлийн бэрхшээлтэй хүмүүсийн эрхийг хамгаалах олон улсын өдрийг тохиолдуулан Ерөнхий сайдын ивээл дор «Хөгжлийн бэрхшээлтэй хүний эрх, салбар дундын хамтын ажиллагаа» сэдэвт үндэсний чуулган зохион байгуулагдлаа. Чуулганаар хөгжлийн бэрхшээлтэй иргэдийн нийгмийн оролцоог нэмэгдүүлэх цогц арга хэмжээ хэрэгжүүлэхээр болсон байна.\nСалбар дундын хамтын ажиллагааг бэхжүүлэх, саадгүй орчин болон хүртээмжтэй үйлчилгээг бий болгох асуудал чуулганы гол сэдвүүдийн нэг байв. Холбогдох хууль, тогтоолын төслүүдийг хэлэлцэх нь зүйтэй гэж байнгын хороо ч өмнө нь үзсэн байна.\nМөн хөгжлийн ялгаатай хүүхэд бүрийн хэрэгцээнд нийцсэн боловсролын үйлчилгээг бэхжүүлэх чиглэлээр ажиллаж байгаа талаар мэдээлэл гарсан. Боловсрол, эрүүл мэнд, хөдөлмөр эрхлэлт зэрэг салбар бүрд хүртээмжийг сайжруулах нь чуулганаас гарсан гол чиглэл болжээ.\nИйнхүү асуудлыг нэг салбарын хүрээнээс гаргаж, салбар дундын уялдаатай бодлогоор шийдэх хандлага бэхжиж байна.", "textEn": "A national forum on 'Rights of persons with disabilities and cross-sector cooperation' was held under the Prime Minister's patronage to mark the International Day of Persons with Disabilities. The forum agreed to implement comprehensive measures to increase the social participation of people with disabilities.\nStrengthening cross-sector cooperation and creating barrier-free environments and accessible services were among the main topics. A parliamentary committee had earlier also supported considering related draft laws and resolutions.\nWork to strengthen education services tailored to the needs of every child with developmental differences was also reported. Improving accessibility across education, health and employment emerged as a key direction from the forum.\nThe issue is thus increasingly being addressed through coordinated cross-sector policy rather than within a single sector alone.", "time": "1 цаг", "timeEn": "1 hour", "title": "Хөгжлийн бэрхшээлтэй иргэдийн оролцоог нэмэгдүүлэх цогц арга хэмжээ хэрэгжүүлнэ", "titleEn": "Comprehensive measures to boost inclusion of people with disabilities"},
  {"cat": "niigem", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cyber%20Security%20at%20MoD%20MOD%2045156131.jpg?width=760", "text": "«CU-н судалгаанд оролцоод урамшуулал аваарай» гэх холбоос дээр дарсан иргэн 1.7 сая төгрөгөө залилуулсан хэрэг гарсан талаар сэрэмжлүүлэг мэдээлэл гарлаа. Залилагчид танил брэндийн нэр, урамшууллын амлалтыг ашиглан иргэдийг хуурамч хуудас руу оруулж, мөнгө, мэдээллийг нь авсан байна.\nИйм төрлийн залилан нь ихэвчлэн яаралтай мэт сэтгэгдэл төрүүлэх, шагнал амлах, хувийн болон банкны мэдээлэл шаардах шинжтэй байдаг. Танихгүй холбоос дээр дарахгүй байх, албан ёсны сувгаар мэдээллийг нягтлах нь хамгийн энгийн хамгаалалт юм.\nМэргэжилтнүүд сэжигтэй мессеж, холбоосыг бусдад дамжуулахгүй байх, хоёр шаттай баталгаажуулалт ашиглах, дансны хөдөлгөөнөө тогтмол шалгахыг зөвлөдөг.\nХохирсон тохиолдолд цаг алдалгүй банк болон цагдаагийн байгууллагад хандах нь хохирлыг бууруулах боломжийг нэмэгдүүлдэг байна.", "textEn": "A warning has been issued after a citizen lost MNT 1.7 million by clicking a link claiming 'Take part in a CU survey and get a reward'. Fraudsters used a familiar brand name and the promise of a reward to lure the victim to a fake page and obtain money and information.\nSuch scams typically create a false sense of urgency, promise prizes, and request personal or banking details. Not clicking unknown links and verifying information through official channels is the simplest protection.\nExperts advise not forwarding suspicious messages or links, using two-factor authentication, and checking account activity regularly.\nVictims who contact their bank and the police without delay improve their chances of limiting the damage.", "time": "2 цаг", "timeEn": "2 hours", "title": "Сэрэмжлүүлэг: Судалгааны хуурамч холбоосоор 1.7 сая төгрөгөө залилуулжээ", "titleEn": "Warning: Fake survey link costs victim MNT 1.7 million"},
  {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Land%20of%20hopes%20-%20Balochistan%2C%20Pakistan.jpg?width=760", "text": "Пакистаны Балучистан муж дахь Реко Дик зэс, алтны төслийн талбай руу зэвсэгт этгээдүүд халдаж, барьцаалагдсан найман хүн амиа алдсан тухай олон улсын хэвлэлүүд мэдээллээ. Халдлагын улмаас төслийг хэрэгжүүлэгч Канадын Barrick Mining корпораци үйл ажиллагаагаа түр зогсоосон байна.\nХалдлагын хариуцлагыг Балучийн чөлөөлөх арми хэмээх бүлэглэл хүлээсэн гэх мэдээлэл гарсан бөгөөд Пакистаны тал Энэтхэгийг буруутгасан ч Энэтхэгийн тал уг мэдэгдлийг үндэслэлгүй хэмээн няцаажээ.\nРеко Дик нь дэлхийн томоохон зэс, алтны ордуудын нэгт тооцогддог стратегийн ач холбогдолтой төсөл юм. Ажилчид болон хамгаалалтын ажилтнууд амиа алдсан энэ халдлага нь төслийн аюулгүй байдлын асуудлыг дахин хурцаар тавьж байна.\nОдоогоор талбайд аюулгүй байдлыг чангатгах арга хэмжээ авч, халдлагын нөхцөл байдлыг шалгах ажиллагаа үргэлжилж байгаа аж.", "textEn": "Armed attackers struck the Reko Diq copper and gold project site in Pakistan's Balochistan province, and eight hostages were killed, international media reported. Canada's Barrick Mining Corporation, which is developing the project, has suspended all operations.\nThe Baloch Liberation Army was reported to have claimed responsibility, while Pakistan blamed India, an allegation India rejected as baseless.\nReko Diq is a strategically important project, counted among the world's major copper and gold deposits. The attack, which killed workers and security personnel, has sharply raised questions about the project's security.\nSecurity at the site is being tightened and an investigation into the circumstances of the attack is under way.", "time": "30 мин", "timeEn": "30 min", "title": "Пакистанд уурхайн төсөл рүү халдаж, барьцаалагдсан найман хүн амиа алдлаа", "titleEn": "Eight hostages killed in attack on mining project in Pakistan"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/An%20aerial%20view%20of%20Al-Mawasi%20area%20where%20displaced%20Palestinians%20live%20in%20tents%2C%20Gaza%20Strip.jpg?width=760", "text": "Израилын зэвсэгт хүчин болон тагнуулын байгууллагын хамтарсан ажиллагаагаар Хамас бүлэглэлийн цэргийн жигүүрийн тэргүүнийг Газын зурваст устгасан тухай Израилын Батлан хамгаалах яам мэдэгдсэнийг олон улсын хэвлэлүүд дамжууллаа. Ажиллагааг шөнийн цагаар явуулсан гэж мэдээлж байна.\nЭнэ үйл явдал нь Газад үргэлжилж буй мөргөлдөөний явцад гарсан томоохон мэдэгдлүүдийн нэг болж, бүс нутгийн хурцадмал байдлыг улам нэмэгдүүлэх магадлалтай гэж ажиглагчид үзэж байна. Шведийн шинэ Гадаад хэргийн сайдын томилгоо зэрэг дипломат хөдөлгөөн ч мөн энэ өдрүүдэд анхаарал татаж байна.\nНөгөө талд Газын энгийн иргэдийн хүмүүнлэгийн нөхцөл байдал хүнд хэвээр байгаа бөгөөд олон улсын байгууллагууд гал зогсоох, тусламж хүргэх асуудлыг тавьсаар байна.\nОдоогоор Хамасын талаас уг мэдэгдэлд албан ёсны дэлгэрэнгүй тайлбар гараагүй бөгөөд нөхцөл байдал үргэлжлэн хянагдаж байна.", "textEn": "Israel's Ministry of Defense announced that a joint operation by the Israel Defense Forces and intelligence services killed the head of Hamas's military wing in the Gaza Strip, international media reported. The operation was said to have been carried out at night.\nThe announcement is one of the most significant in the ongoing conflict in Gaza, and observers say it could further raise regional tensions. Diplomatic moves in recent days, including Sweden's appointment of a new foreign minister, have also drawn attention.\nMeanwhile, the humanitarian situation for Gaza's civilians remains severe, and international organisations continue to press for a ceasefire and aid deliveries.\nHamas has not yet issued a detailed official response, and the situation continues to be monitored.", "time": "40 мин", "timeEn": "40 min", "title": "Израил Газад Хамасын цэргийн жигүүрийн тэргүүнийг устгаснаа зарлалаа", "titleEn": "Israel says it killed Hamas military wing chief in Gaza"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oil%20tanker%2C%20gas%20tanker%20in%20the%20high%20sea%20Refinery%20Industry%20cargo%20ship%20%2852848038105%29.jpg?width=760", "text": "Ираны Исламын хувьсгалт гвардын тэнгисийн хүчин Хормузын хоолойн зүүн хэсэгт хөлөг онгоц хооронд түүхий нефть шилжүүлэх үеэр таван нефть тээвэрлэгч танкер дэлбэрч, шатсан гэж мэдээллээ. Мөн Саудын Арабын нийслэл Рияд дахь Аль-Файсалиа цамхаг руу дрон цохилт өгсөн, хохирол гараагүй гэх мэдээлэл ч энэ өдөр гарсан байна.\nХормузын хоолой нь дэлхийн нефтийн тээврийн хамгийн чухал гарцуудын нэг тул энд гарсан аливаа хэрэг явдал эрчим хүчний зах зээлд шууд нөлөөлөх эрсдэлтэй байдаг. Тиймээс олон улс нөхцөл байдлыг анхааралтай ажиглаж байна.\nОдоогоор танкеруудын харьяалал, хохирлын хэмжээний талаарх мэдээлэл хязгаарлагдмал бөгөөд талуудын мэдэгдэл зөрүүтэй байх тохиолдол өмнө нь ч гарч байв.\nБүс нутагт мөн Йемений хуситуудын зүгээс заналхийлэл гарсан тухай мэдээлэгдэж байгаа нь Персийн булангийн аюулгүй байдлын орчин эмзэг хэвээр байгааг харуулж байна.", "textEn": "Iran's Islamic Revolutionary Guard Corps naval forces said five oil tankers exploded and caught fire east of the Strait of Hormuz while transferring crude oil between vessels. A drone strike on Riyadh's Al-Faisaliah Tower in Saudi Arabia, with no injuries reported, was also reported the same day.\nThe Strait of Hormuz is one of the world's most important oil shipping routes, so any incident there risks immediate effects on energy markets, and many countries are watching the situation closely.\nInformation on the tankers' ownership and the extent of damage remains limited, and statements from the parties have differed in the past as well.\nReported threats from Yemen's Houthis in the region also show that the security environment in the Gulf remains fragile.", "time": "55 мин", "timeEn": "55 min", "title": "Хормузын хоолойн орчимд таван танкер шатсан гэж Иран мэдээллээ", "titleEn": "Iran says five tankers caught fire near Strait of Hormuz"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Solomianska%20Street%20in%20winter%2C%20Kyiv%2C%20Ukraine.jpg?width=760", "text": "Олон улсын атомын энергийн агентлаг Украины зүүн өмнөд хэсэг дэх Запорожье цөмийн цахилгаан станцыг цахилгаан сүлжээнд дахин холбосныг баталгаажууллаа. Феросплавна-1 дамжуулах шугамын засвар дууссаны дараа холболтыг сэргээсэн байна.\nЦөмийн станцын гадаад цахилгаан хангамж тасалдах нь хөргөлтийн систем болон аюулгүй байдалд эрсдэл учруулдаг тул холболт сэргэсэн нь чухал алхам гэж агентлаг үнэлж байна. Гэсэн ч станцын орчим дахь мөргөлдөөн аюулгүй байдлын эрсдэлийг хэвээр хадгалж байгаа юм.\nНөгөө талд Оросын цохилтын улмаас Украинд 12 хүн амиа алдсан, Канив далан чиглэсэн довтолгоо болсон тухай мэдээлэл ч гарсан байна. Дайны хохирол, дэд бүтцийн эвдрэл үргэлжилсээр байна.\nНАТО-гийн Ерөнхий нарийн бичгийн дарга холбоотнууд Украиныг олон жил дэмжих боломжтойг өмнө нь мэдэгдэж байсан бөгөөд олон улсын анхаарал тус улсын эрчим хүчний дэд бүтцийн аюулгүй байдалд төвлөрсөөр байна.", "textEn": "The International Atomic Energy Agency confirmed that the Zaporizhzhia nuclear power plant in southeastern Ukraine has been reconnected to the grid, after repairs to the Ferosplavna-1 transmission line were completed.\nLoss of external power poses risks to the plant's cooling systems and safety, so the restoration is an important step, the agency said. However, fighting around the plant continues to keep safety risks in place.\nRussian attacks were also reported to have killed twelve people in Ukraine, with the Kaniv dam targeted. War damage and infrastructure destruction continue.\nNATO's Secretary General has previously said allies can sustain support for Ukraine for years, and international attention remains focused on the safety of the country's energy infrastructure.", "time": "1 цаг", "timeEn": "1 hour", "title": "Украины Запорожье цөмийн станцыг цахилгаан сүлжээнд дахин холболоо", "titleEn": "Zaporizhzhia nuclear plant reconnected to the grid in Ukraine"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Smoke%20Billows%20From%20Bushfires%20in%20Tasmania%20%28153933%29.jpg?width=760", "text": "Австралийн олон мужид арванхоёрдугаар сарын 6-нд хүчтэй халуун болж, дотоод нутгаар агаарын температур 40 хэмээс давах төлөвтэй байгаа тул түймрийн ноцтой эрсдэлийн сэрэмжлүүлэг гаргалаа. Шинэ Өмнөд Уэльс мужид цаначин эр акулд өртөж амиа алдсан хэрэг ч мөн энэ өдөр мэдээлэгдсэн байна.\nМөн Австралийн 16-гаас доош насныханд нийгмийн сүлжээ хэрэглэхийг хориглосон шийдвэрийн хүрээнд 1.5 сая орчим данс хамааралтай болсон тухай мэдээлэл гарч, тус улсын энэ бодлого олон улсын анхаарлыг татсаар байна.\nХэт халуун, хуурай нөхцөл нь түймрийн улирлын эхлэлд онцгой аюул дагуулдаг тул оршин суугчдыг сэрэмжтэй байх, албан ёсны сэрэмжлүүлгийг дагахыг уриалжээ.\nЭквадорт ч мөн Эль-Ниньогийн нөлөөгөөр хүчтэй бороо орж, үер, хөрсний гулгалт үүсч, нэг хүн амиа алдаж, гурван хүн сураггүй болсон нь цаг агаарын эрс тэс үзэгдэл дэлхий даяар нэмэгдэж байгааг харуулж байна.", "textEn": "Many Australian states faced a severe heatwave on December 6, with inland temperatures forecast to exceed 40°C, prompting warnings of a serious bushfire risk. A surfer killed by a shark in New South Wales was also reported the same day.\nAustralia's ban on social media for under-16s was also in the news, with about 1.5 million accounts affected, and the policy continues to draw international attention.\nExtreme heat and dry conditions pose particular danger at the start of the fire season, and residents were urged to stay alert and follow official warnings.\nIn Ecuador, heavy rains linked to El Niño caused floods and landslides, leaving one person dead and three missing, a further sign of increasing weather extremes worldwide.", "time": "1 цаг", "timeEn": "1 hour", "title": "Австралид 40 хэм давсан халуун болж, түймрийн эрсдэл сэрэмжлүүлэв", "titleEn": "Australia warns of bushfire risk as heat exceeds 40°C"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Fort%20Hood%20departure%20150115-D-AF077-1369.jpg?width=760", "text": "АНУ-ын цэргийн байгууллага 2009 онд Форт-Хүүд цэргийн баазад халдлага үйлдэж, 13 цэргийн алба хаагчийн аминд хүрч, 30 гаруй хүнийг шархдуулсан сэтгэцийн эмч асан Нидал Хасаныг цаазаар авах ялыг гүйцэтгэлээ. Техас мужид буудан хороох журмаар гүйцэтгэсэн нь 1961 оноос хойших анхны тохиолдол гэж мэдээлж байна.\nЭнэ хэрэг нь АНУ-ын нутаг дэвсгэр дээр цэргийн байгууламж руу чиглэсэн хамгийн цуст халдлагуудын нэгт тооцогддог бөгөөд ялын гүйцэтгэл олон жилийн шүүхийн процессын дараа хийгдсэн байна.\nГүйцэтгэлийг дэмжигчид хохирогчдын гэр бүлд шударга ёс тогтлоо гэж үзэж байгаа бол эсэргүүцэгчид цаазаар авах ялын талаарх маргаанаа дахин илэрхийлжээ. Хэвлэлүүд уг үйл явдлыг хаалтын цэг болсон гэж дүгнэхийн зэрэгцээ маргаан үргэлжлэхийг онцолж байна.\nМөн энэ өдөр Сенатын Ардчилсан намын тэргүүн Чак Шумер 2028 онд тэтгэвэрт гарах болсон тухай мэдээлэл АНУ-ын улс төрд анхаарал татсан байна.", "textEn": "The United States military has executed Nidal Hasan, the former army psychiatrist who carried out the 2009 Fort Hood attack that killed 13 service members and wounded more than 30. The execution by firing squad in Texas is reported to be the first military execution since 1961.\nThe case is counted among the deadliest attacks on a military installation on US soil, and the sentence was carried out after years of court proceedings.\nSupporters say the execution brought justice for victims' families, while opponents renewed their objections to the death penalty. Media described the event as a point of closure while noting the debate will continue.\nIn US politics the same day, Senate Democratic leader Chuck Schumer was reported to be retiring in 2028, drawing wide attention.", "time": "2 цаг", "timeEn": "2 hours", "title": "АНУ-д Форт-Хүүдийн халдлагын хэрэгтнийг цэргийн журмаар цаазаар авав", "titleEn": "US military executes Fort Hood attacker Nidal Hasan"},
  {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Thailand%20women%27s%20national%20volleyball%20team%20at%202025%20Korea%E2%80%93Thailand%20Pro%20Volleyball%20All-Star%20Super%20Match.jpg?width=760", "text": "Монголын спортын оны шилдгүүдийг тодруулах «Бөртэ чоно-2026» тэргүүн дээд шагнал гардуулах ёслол арванхоёрдугаар сарын 12-нд «Чингис» зочид буудалд болно. Монголын спортын сэтгүүлчдийн холбооноос шилдэг эрэгтэй, эмэгтэй тамирчин болон шилдэг багийн номинацид нэр дэвшигчдийг албан ёсоор зарлалаа.\nЭрэгтэйчүүдийн төрөлд байлдааны самбо, бокс, жүдо, дугуй, чөлөөт бөх, мото спорт, сагсан бөмбөг зэрэг төрлийн есөн тамирчин, эмэгтэйчүүдийн төрөлд 11 нэр дэвшигч өрсөлдөж байна. Шилдэг багт волейболын эрэгтэй шигшээ, сагсан бөмбөгийн эрэгтэй шигшээ, хөлбөмбөгийн 20 хүртэлх насны шигшээ баг нэр дэвшжээ.\nСанал хураалтыг спортын чиглэлээр дагнан бичдэг сэтгүүлчдийн дунд арванхоёрдугаар сарын 10-ныг хүртэл явуулах бөгөөд хамгийн өндөр оноо авсан тамирчин «Шилдгийн шилдэг тамирчин»-ы шилжин явах цомын эзэн болно.\nБусад номинацийн шилдгүүдийг Монголын үндэсний олимпын хорооноос нэр дэвшүүлэн шалгаруулах уламжлалтай юм.", "textEn": "The Borte Chono 2026 ceremony, which names Mongolia's sportspeople of the year, will be held on December 12 at the Chinggis Hotel. The Mongolian Sports Journalists' Association has officially announced the nominees for best male athlete, best female athlete and best team.\nNine male athletes from combat sambo, boxing, judo, cycling, freestyle wrestling, motorsport and basketball, and eleven female nominees, are in contention. The men's volleyball national team, the men's basketball national team and the under-20 football national team are nominated for best team.\nVoting among specialist sports journalists runs until December 10, and the athlete with the highest score will receive the Best of the Best trophy.\nWinners in other categories are traditionally nominated and selected by the Mongolian National Olympic Committee.", "time": "25 мин", "timeEn": "25 min", "title": "«Бөртэ чоно-2026» наадмын шилдгүүд арванхоёрдугаар сарын 12-нд тодорно", "titleEn": "Borte Chono 2026 sports awards to be announced on December 12"},
  {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A%20judo%20competition%20%28FL61746630%29.jpg?width=760", "text": "ОХУ-ын Москва хотод дэлхийн шилдэг багуудын аварга шалгаруулах цомын төлөөх финалын тэмцээн эхэлж, Монголын өсвөрийн жүдочид оролцож байна. Тэмцээнд Монгол, Беларус, Гүрж, Бразил, Азербайжан, Серб, Казахстан, Турк, Грек, АНУ, Узбекистан зэрэг орны хотуудын шилдэг 32 баг өрсөлдөж байгаа юм.\nХөдөлмөрийн баатар Х.Цагаанбаатар нарын удирдсан манай баг эхний хоёр барилдаандаа ялалт байгууллаа. Эхний тойрогт Минскийг 13:5-аар, дараа нь Уфаг 13:10-аар хожсон бөгөөд хэсгийн сүүлийн барилдаанаа Красноярск багтай хийх юм. Ялбал хэсгээ тэргүүлэх боломжтой.\nБагийн бүрэлдэхүүнд 50-гаас +90 кг хүртэлх жингийн 14 тамирчин багтсан бөгөөд тэдний дунд өсвөр үеийн улсын аваргууд олон байна.\nЭнэхүү тэмцээн нь залуу жүдочдын хувьд олон улсын туршлага хуримтлуулах чухал боломж болж байна.", "textEn": "The final tournament of the World Top Teams Cup has begun in Moscow, Russia, with Mongolia's youth judokas taking part. Thirty-two top city teams from countries including Mongolia, Belarus, Georgia, Brazil, Azerbaijan, Serbia, Kazakhstan, Turkey, Greece, the United States and Uzbekistan are competing.\nLed by Labour Hero Kh. Tsagaanbaatar and others, the Mongolian team won its first two matches, beating Minsk 13:5 and then Ufa 13:10. Its final group match is against Krasnoyarsk, and a win would top the group.\nThe squad includes fourteen athletes across weight classes from 50 kg to over 90 kg, among them several youth national champions.\nThe tournament is an important opportunity for the young judokas to gain international experience.", "time": "3 цаг", "timeEn": "3 hours", "title": "Өсвөрийн жүдочид Москвад шилдэг багуудын цомын финалд өрсөлдөж байна", "titleEn": "Mongolian youth judokas compete in top teams cup final in Moscow"},
  {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "text": "Монгол Улс Азербайжан, Киргизстан, Казахстан, Иран, Тажикистан, Турк, Узбекистан улстай хамтран нэр дэвшүүлсэн «Эсгий хийх уламжлалт арга» өвийг ЮНЕСКО-гийн Хүн төрөлхтний соёлын биет бус өвийн төлөөллийн жагсаалтад бүртгэлээ. Шийдвэрийг БНХАУ-ын Шиамень хотноо болсон Засгийн газар хоорондын хорооны 21 дүгээр чуулганы арванхоёрдугаар сарын 2-ны хуралдаанаар гаргасан байна.\nЮНЕСКО-гийн Монголын Үндэсний комиссын Ерөнхий нарийн бичгийн дарга Б.Мөнхбаатар эсгий хийх арга ухаан нь монголчуудын нүүдлийн ахуй, хамтын хөдөлмөр, уламжлагдан ирсэн мэдлэг, ур чадварыг илэрхийлдэг болохыг онцолжээ. Найман улс хамтарсан үзэсгэлэн мөн зохион байгуулж байна.\nИйнхүү бүртгэгдсэнээр Монгол Улсаас ЮНЕСКО-гийн жагсаалтуудад бүртгүүлсэн өвийн тоо 19 болж нэмэгдлээ. Үүнээс өмнө морин хуур, уртын дуу, наадам, хөөмий зэрэг өвүүд төлөөллийн жагсаалтад орсон билээ.\nОлон улс хамтран нэр дэвшүүлсэн нь соёлын өвийг хамгаалах хамтын ажиллагааг бэхжүүлэх ач холбогдолтой гэж талууд үнэлж байна.", "textEn": "The 'Traditional felt-making' heritage, jointly nominated by Mongolia with Azerbaijan, Kyrgyzstan, Kazakhstan, Iran, Tajikistan, Turkey and Uzbekistan, has been inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity. The decision was taken on December 2 at the 21st session of the Intergovernmental Committee in Xiamen, China.\nB. Munkhbaatar, Secretary-General of Mongolia's National Commission for UNESCO, stressed that felt-making expresses the nomadic way of life, collective labour and inherited knowledge and skills of Mongolians. The eight countries are also holding a joint exhibition.\nThe inscription brings the number of Mongolian elements on UNESCO's intangible heritage lists to 19, following earlier entries such as the morin khuur, long song, Naadam and khoomei.\nThe joint nomination is seen as strengthening international cooperation in safeguarding cultural heritage.", "time": "4 цаг", "timeEn": "4 hours", "title": "«Эсгий хийх уламжлалт арга» өвийг ЮНЕСКО-гийн жагсаалтад бүртгэлээ", "titleEn": "Traditional felt-making inscribed on UNESCO heritage list"},
  {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/BalticServers%20data%20center.jpg?width=760", "text": "АНУ-ын OpenAI болон Anthropic технологийн компаниуд хиймэл оюуны загваруудыг ашиглан интернэтийн мэдээллийг хамгаалдаг шифрлэлтийн систем рүү халдах эрсдэлээс сэргийлэх арга хэмжээг түргэтгэн нэвтрүүлж байгаагаа зарлалаа. Энэ тухай арванхоёрдугаар сарын 6-ны олон улсын мэдээллүүдэд дурджээ.\nХиймэл оюуны чадвар хурдацтай өсөхийн хэрээр аюулгүй байдлын судалгаа болон хортой ашиглалтын хоорондох зааг анхаарлын төвд орж байна. Компаниуд загваруудаа гаргахаасаа өмнө шифрлэлт, кибер аюулгүй байдалтай холбоотой чадварыг нь шалгах туршилтыг чангатгаж байгаа аж.\nМөн АНУ, Хятадын хиймэл оюуны өрсөлдөөн дэлхийн бусад улсыг түгшүүртэй ажиглагч болгож байгаа тухай олон улсын хэвлэлүүд бичиж байна. Технологийн өрсөлдөөн нь аюулгүй байдлын стандартыг зэрэг хөгжүүлэхийг шаардаж байгаа юм.\nМэргэжилтнүүд шифрлэлтийн стандартыг ирээдүйн тооцоолох чадварт бэлтгэх, түүний дотор квант тэсвэртэй арга руу шилжих ажил чухал болохыг онцолдог.", "textEn": "US technology companies OpenAI and Anthropic have announced they are accelerating security measures to prevent artificial intelligence models from being exploited to attack the encryption systems that protect data on the internet, according to international reports on December 6.\nAs AI capabilities grow rapidly, the line between security research and malicious use has come into focus. The companies are tightening pre-release testing of their models' encryption- and cybersecurity-related capabilities.\nInternational media also report that the US-China AI race is leaving much of the world as nervous spectators. The technology rivalry is requiring safety standards to develop in parallel.\nExperts stress the importance of preparing encryption standards for future computing power, including a shift toward quantum-resistant methods.", "time": "2 цаг", "timeEn": "2 hours", "title": "OpenAI, Anthropic компаниуд шифрлэлтийг хиймэл оюунаас хамгаалах арга хэмжээг чангатгав", "titleEn": "OpenAI and Anthropic step up protection of encryption against AI threats"},
  {"cat": "oronnutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Arkhangai%20Aimag1.JPG?width=760", "text": "Архангай аймгийн Эрдэнэбулган суманд 240 ортой цэцэрлэгийн барилга ашиглалтад орсон тухай орон нутгийн мэдээлэл гарлаа. Шинэ цэцэрлэг нь сумын сургуулийн өмнөх боловсролын хүртээмжийг нэмэгдүүлж, олон гэр бүлд ойр, тохилог орчинд хүүхдээ сургах боломж бүрдүүлэх юм.\nОрон нутагт боловсролын барилга байгууламжийг шинэчлэх нь хүүхдийн сурах орчныг сайжруулахын зэрэгцээ багш, ажилчдын ажлын нөхцөлийг дээшлүүлдэг. 240 ортой хүчин чадал нь сумын хэмжээнд цэцэрлэгийн хүрэлцээний асуудлыг мэдэгдэхүйц хөнгөвчлөх төлөвтэй байна.\nСүүлийн өдрүүдэд орон нутгийн бусад мэдээлэлд Дархан-Уул аймагт гурван гавьяатад хүндэтгэл илэрхийлсэн, Дорноговь аймагт соёлын өвийн өргөө гэрийн тухай зэрэг нийгэм, соёлын үйл явдлууд багтсан байна.\nИйнхүү аймаг, сумдад боловсрол, соёлын дэд бүтцийн шинэчлэл үргэлжилж, орон нутгийн хөгжлийн бодлогын бодит үр дүн гарсаар байна.", "textEn": "A 240-bed kindergarten building has opened in Erdenebulgan soum of Arkhangai aimag, according to local reports. The new kindergarten will increase access to preschool education in the soum and give many families the chance to educate their children in a nearby, comfortable environment.\nRenewing education buildings in local areas improves children's learning environments and staff working conditions alike. The 240-place capacity is expected to noticeably ease kindergarten shortages in the soum.\nOther recent local news included honours for three distinguished people in Darkhan-Uul aimag and a cultural heritage ger in Dornogovi aimag, among social and cultural events.\nRenewal of education and cultural infrastructure thus continues in aimags and soums, delivering tangible results from local development policy.", "time": "5 цаг", "timeEn": "5 hours", "title": "АРХАНГАЙ: Эрдэнэбулган суманд 240 ортой цэцэрлэгийн барилга ашиглалтад орлоо", "titleEn": "ARKHANGAI: 240-bed kindergarten building opens in Erdenebulgan soum", "region": "arkhangai"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-07", "items": [{"code": "USD", "mnt": 3613.08, "chg": 0}, {"code": "EUR", "mnt": 3903.39, "chg": 0}, {"code": "JPY", "mnt": 22.45, "chg": 0}, {"code": "CNY", "mnt": 541.59, "chg": 0}, {"code": "KRW", "mnt": 2.73, "chg": 0}, {"code": "RUB", "mnt": 43.43, "chg": 0}, {"code": "GBP", "mnt": 4675.14, "chg": 0}]};
let WEATHER = [
  {"city": "Улаанбаатар", "cityEn": "Ulaanbaatar", "lat": 47.9212, "lon": 106.9186, "tz": "Asia/Ulaanbaatar", "temp": -26, "code": 0},
  {"city": "Токио", "cityEn": "Tokyo", "lat": 35.6762, "lon": 139.6503, "tz": "Asia/Tokyo", "temp": 11, "code": 51},
  {"city": "Сөүл", "cityEn": "Seoul", "lat": 37.5665, "lon": 126.978, "tz": "Asia/Seoul", "temp": 10, "code": 51},
  {"city": "Бээжин", "cityEn": "Beijing", "lat": 39.9042, "lon": 116.4074, "tz": "Asia/Shanghai", "temp": -3, "code": 3},
  {"city": "Москва", "cityEn": "Moscow", "lat": 55.7558, "lon": 37.6173, "tz": "Europe/Moscow", "temp": -3, "code": 71}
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
