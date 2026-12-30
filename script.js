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

// ===== Бодит мэдээнүүд (2026-12-31) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848443863161%29.jpg?width=1000", "text": "Засгийн газрын арванхоёрдугаар сарын 30-ны ээлжит хуралдаанаар иргэд, аж ахуйн нэгж болон төрийн өмчит компаниудын засаглалд хамаарах хэд хэдэн шийдвэр гаргалаа. Сангийн сайд З.Мэндсайханы танилцуулснаар, иргэд амины орон сууцаа сэргээгдэх эрчим хүч болон бусад материалаар дулаалбал зардалтай нь тэнцэх дүнгээр хүн амын орлогын албан татвараас чөлөөлөгдөх зохицуулалт 2027 оны нэгдүгээр сарын 1-нээс хэрэгжиж эхэлнэ. Үүнтэй холбогдуулан дулаалгын материалын жагсаалтад нэмэлт өөрчлөлт оруулахаар баталжээ.\n\nХоёрдугаарт, Засгийн газар Төрийн банкаар дамжуулан аж ахуйн нэгжид 300 сая, иргэдэд 100 сая төгрөг хүртэлх жилийн 10 хувийн хүүтэй хөнгөлөлттэй зээл олгохоор болж, Сангийн яам Төрийн банктай гэрээ байгуулахаар шийдвэрлэсэн байна. Зээлийг ирэх оны эхний өдрүүдээс хэрэгжүүлж эхлэхээр төлөвлөжээ.\n\nГуравдугаарт, төсвийн хөрөнгө оруулалтын гүйцэтгэл энэ онд анх удаа 93 хувьд хүрсэн бөгөөд энэ онд дуусгах ёстой ажлын 173.3 тэрбум төгрөгийн санхүүжилтийг төрийн тусгай дансанд авч үлдэхээр болсон байна.\n\nМөн хуралдаанаар төрийн болон орон нутгийн өмчит компанийн төлөөлөн удирдах зөвлөлийн гишүүнийг сонгон шалгаруулах журмыг баталлаа. 2027 оны нэгдүгээр сарын 1-нээс хэрэгжих засаглалын тухай хуульд нийцүүлэн гаргасан энэ журмаар ТУЗ-ийн гишүүдийг нээлттэй, өрсөлдөөнт, мэргэшлийн зарчмаар сонгох эрх зүйн орчин бүрдэж байна. 2026 оны есдүгээр сарын байдлаар төрийн өмчит 55 компанийн 43 нь ТУЗ-тэй, нийт 385 гишүүнтэй бөгөөд тэдний 124 нь хараат бус гишүүн байжээ.", "textEn": "The Cabinet's regular meeting on 30 December produced several decisions affecting households, businesses and the governance of state-owned companies. Finance Minister Z. Mendsaikhan said residents who insulate their homes using renewable energy or other materials will be exempt from personal income tax by the cost of the insulation, under a rule taking effect on 1 January 2027. The list of eligible insulation materials was also amended.\n\nSecond, the government will provide concessional loans through the State Bank of up to 300 million tugriks for businesses and 100 million tugriks for individuals at 10 percent annual interest, and the Finance Ministry will sign an agreement with the bank. The loans are to be rolled out from the first days of next year.\n\nThird, budget investment execution reached 93 percent this year for the first time, and 173.3 billion tugriks of funding for work due to be completed this year will be retained in a special state account.\n\nThe meeting also approved the procedure for selecting board members of state and locally owned companies. Aligned with the governance law entering into force on 1 January 2027, the procedure creates a framework for open, competitive, merit-based board selection. As of September 2026, 43 of Mongolia's 55 state-owned companies had boards totalling 385 members, 124 of them independent.", "time": "20 мин", "timeEn": "20 min", "title": "Засгийн газрын хуралдаанаар дулаалгын татварын хөнгөлөлт, хөнгөлөлттэй зээл болон төрийн өмчит компанийн ТУЗ-ийн сонгон шалгаруулалтыг шийдвэрлэлээ", "titleEn": "Cabinet approves insulation tax relief, concessional loans and open selection for state company boards"}, {"cat": "ediin-zasag", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%20-%20Shaft%201%202%20and%205.JPG?width=760", "text": "УИХ-ын Эдийн засгийн байнгын хороо арванхоёрдугаар сарын 30-нд хуралдаж, Оюу толгойн ногдол ашгийг иргэдэд хүртээх тухай хуулийн төслийн эцсийн хэлэлцүүлгийг хийлээ. Хуралдаан 15:45 цагт 65.6 хувийн ирцтэй эхэлж, нийт долоон асуудал хэлэлцсэн байна.\n\nХэлэлцүүлгийн үеэр Санхүүгийн зохицуулах хорооны гишүүнд нэр дэвшигчийн сонсголын тайланг хэлэлцэх асуудлаас УИХ дахь Ардчилсан намын бүлэг тав хоногийн завсарлага авсан тул уг асуудлыг хойшлуулжээ.\n\nМөн Ерөнхий хяналтын сонсголыг 2027 оны нэгдүгээр сарын 22-нд зохион байгуулахаар товлож, бэлтгэл хангах ажлын хэсгийг УИХ-ын гишүүн Н.Батсүмбэрэлээр ахлуулан байгуулсан байна.\n\nОюу толгойн ногдол ашгийн хуваарилалтын талаар олон нийтийн анхаарал өндөр хэвээр байгаа бөгөөд Рио Тинтогийн зүгээс ногдол ашгийг гурав хувааж төвлөрүүлэхээр байна гэсэн байр суурийг УИХ-ын гишүүн С.Тулга хэвлэлд илэрхийлжээ. Хуулийн төслийн цаашдын хэлэлцүүлэг чуулганы нэгдсэн хуралдаанаар үргэлжлэх төлөвтэй байна.", "textEn": "Parliament's Economic Standing Committee met on 30 December and held the final discussion of a bill to share Oyu Tolgoi dividends with citizens. The sitting began at 15:45 with 65.6 percent attendance and considered seven items.\n\nDuring the meeting, the Democratic Party caucus took a five-day recess from discussing the hearing report on candidates for the Financial Regulatory Commission, so that item was postponed.\n\nThe committee also scheduled a general oversight hearing for 22 January 2027 and set up a working group led by MP N. Batsumberel to prepare it.\n\nPublic attention on how Oyu Tolgoi dividends will be distributed remains high. MP S. Tulga told the media that Rio Tinto appears set to concentrate the dividend in three parts. The bill is expected to continue to a plenary session of parliament.", "time": "25 мин", "timeEn": "25 min", "title": "Оюу толгойн ногдол ашгийг иргэдэд хүртээх хуулийн төслийн эцсийн хэлэлцүүлгийг хийлээ", "titleEn": "Parliament committee holds final discussion of bill to share Oyu Tolgoi dividends with citizens"}, {"cat": "niigem", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Panorama%20Ulan%20Bator%2037.JPG?width=760", "text": "Монгол Улсын хүн ам 3.6 саяд хүрсэн талаар арванхоёрдугаар сарын 30-нд мэдээллээ. Энэ нь улсын хүн ам зүйн өсөлтийн чиг хандлагыг харуулсан шинэ үзүүлэлт бөгөөд хүн амын тоо нь нийгмийн хамгаалал, боловсрол, эрүүл мэнд зэрэг олон салбарын төлөвлөлтийн үндэс болдог.\n\nХүн амын өсөлт нь орон сууц, дэд бүтэц, ажлын байрны эрэлтийг нэмэгдүүлдэг тул хот, хөдөөгийн хөгжлийн бодлогод шууд нөлөөлдөг. Ялангуяа Улаанбаатар хотод төвлөрөл өндөр хэвээр байгаа нь замын түгжрэл, агаарын бохирдол зэрэг асуудлыг улам хурцатгаж байна.\n\nНөгөө талаас хөдөө орон нутагт хүн амын нягтрал бага, олон сумдад залуучууд хот руу шилжих хандлага үргэлжилж байгаа нь бүс нутгийн тэнцвэртэй хөгжлийн асуудлыг хөндөж байна.\n\nХүн амын шинэ мэдээллийг салбарын байгууллагууд бодлого, хөтөлбөрөө шинэчлэхдээ ашиглах бөгөөд дэлгэрэнгүй бүтэц, насны бүлгийн үзүүлэлтүүд удахгүй танилцуулагдах төлөвтэй байна.", "textEn": "Mongolia's population has reached 3.6 million, it was reported on 30 December. The figure is a new marker of the country's demographic growth, and population numbers underpin planning across social protection, education and health care.\n\nPopulation growth raises demand for housing, infrastructure and jobs, directly affecting urban and rural development policy. Concentration in Ulaanbaatar remains high, aggravating traffic congestion and air pollution in the capital.\n\nAt the same time, rural areas remain sparsely populated and young people continue to move from many soums to the city, raising questions about balanced regional development.\n\nSector agencies will use the new population data when updating policies and programmes, and detailed breakdowns by structure and age group are expected to be presented soon.", "time": "30 мин", "timeEn": "30 min", "title": "Монгол Улсын хүн ам 3.6 саяд хүрчээ", "titleEn": "Mongolia's population reaches 3.6 million"}, {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2018-08-11%20160336%20Ulaanbaatar%20Opera%20anagoria.jpg?width=760", "text": "Арванхоёрдугаар сарын 31-ний орой шинэ оноо угтах «Улаанбаатарын мөнгөн шөнө» цэнгүүн төв талбайд болно. Энэ үеэр хотын төв орчмын 22 байршлын авто зогсоолыг 18:00-02:00 цагийн хооронд иргэдэд үнэ төлбөргүй нээлттэй байлгахаар зохицуулжээ. Эдгээр зогсоолд 600 гаруй автомашин байрлуулах боломжтой байна.\n\nЦэнгүүн өндөрлөсний дараа нийтийн тээврийн 18 автобус төв талбайн урд талын зогсоолоос 00:30 цагаас эхлэн 18 чиглэлд үнэ төлбөргүй үйлчлэхээр болсон байна. Чиглэлүүд хотын зүүн, хойд болон урд хэсгийг хамарч байна.\n\nНийслэлийн Соёл, урлагийн газраас мэдээлснээр, арга хэмжээний үеэр бага насны хүүхдийг төөрөхөөс сэргийлэх хүүхэд хамгааллын хөдөлгөөнт үйлчилгээ ажиллах бөгөөд шар хантаазтай мэргэжилтнүүд эцэг эхээсээ төөрсөн хүүхдэд тусална.\n\nМөн талбайн орчимд дулаацах байр болон халуун хоол, ундаа борлуулах цэгүүдийг байршуулахаар болжээ. Иргэдийг олон нийтийн газарт болгоомжтой зорчиж, хүүхдүүдээ хараа хяналттай байлгахыг зохион байгуулагчид уриалж байна.", "textEn": "Ulaanbaatar's New Year celebration, Silver Night, will be held in the central square on the evening of 31 December. Parking at 22 sites around the city centre will be free for the public between 18:00 and 02:00, with capacity for more than 600 cars.\n\nAfter the event, 18 public buses will run free of charge from the stop in front of the central square starting at 00:30, serving 18 routes. The routes cover the eastern, northern and southern parts of the city.\n\nAccording to the capital's Culture and Arts Department, a mobile child-protection service will operate during the event, with specialists in yellow vests helping children who become separated from their parents.\n\nWarming points and stalls selling hot food and drinks will also be set up around the square. Organisers urged residents to take care in crowded places and to keep children under supervision.", "time": "35 мин", "timeEn": "35 min", "title": "«Улаанбаатарын мөнгөн шөнө»-ийн үеэр 22 байршилд үнэ төлбөргүй зогсоол, 18 чиглэлд үнэгүй автобус үйлчилнэ", "titleEn": "Free parking at 22 sites and free buses on 18 routes for Ulaanbaatar's Silver Night"}, {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Baikal%20ice%20on%20sunset.jpg?width=760", "text": "Цаг уурчдын мэдээлснээр арванхоёрдугаар сарын 30-нд хойд, 31-нд зүүн хэсгээр цас орж, цасан шуурга шуурч, хүйтний эрч эрс чангарах төлөвтэй байна. Дархадын хотгор зэрэг хонхор газруудад шөнийн хүйтэн эрс доошлохыг анхааруулжээ.\n\nМөн Увс болон Хөвсгөлийн Хатгал тосгон орчимд нуурын мөсний зузаан өнгөрсөн оны мөн үеийнхээс 5-35 сантиметрээр нимгэн байгаа талаар мэдээллээ. Энэ нь Хөвсгөл нуурын мөсөн дээгүүр явсан гэр бүлийн долоон хүн осолдсон харамсалтай хэрэг гарсны дараахан гарч буй чухал анхааруулга юм.\n\nОнцгой байдлын байгууллагаас иргэдийг нуур, голын мөсөн дээгүүр автомашинаар зорчихгүй байх, мөсний зузаан газар бүрд харилцан адилгүй байдгийг байнга санахыг онцгойлон анхааруулж байна.\n\nНийслэлд арванхоёрдугаар сарын 25-наас нэгдүгээр сарын 4-нийг хүртэл гал түймэр, угаарын хийнээс урьдчилан сэргийлэх аян өрнөж байгаа бөгөөд 152,196 өрхөд угаарын хий мэдрэгч суурилуулсан, салгагдсан 6,680 орчим төхөөрөмжийг сэргээн ажиллуулж байгаа талаар мэдээлжээ.", "textEn": "Meteorologists forecast snow, blizzards and a sharp intensification of cold in northern areas on 30 December and eastern areas on 31 December, with night temperatures plunging in basins such as Darhad.\n\nIce on lakes in Uvs and around Khatgal village in Khuvsgul was reported to be 5 to 35 centimetres thinner than at the same time last year. The warning comes shortly after the tragic accident in which a family of seven fell through the ice on Lake Khuvsgul.\n\nEmergency authorities strongly warned residents not to drive across lake and river ice, and to remember that ice thickness varies from place to place.\n\nIn the capital, a fire and carbon-monoxide prevention campaign runs from 25 December to 4 January. Officials said carbon-monoxide alarms have been installed in 152,196 households and about 6,680 disconnected units are being restored.", "time": "40 мин", "timeEn": "40 min", "title": "Цас орж, хүйтний эрч чангарна: Увс, Хөвсгөлийн нууруудын мөс өнгөрсөн оныхоос 5-35 см нимгэн байна", "titleEn": "Snow and sharper cold ahead: lake ice in Uvs and Khuvsgul 5-35 cm thinner than last year"}, {"cat": "uls-tor", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "text": "Ерөнхийлөгчийн ээлжит бус сонгуульд нам, эвслээс зарцуулах зардлын дээд хэмжээг тогтоосон талаар арванхоёрдугаар сарын 30-нд мэдээллээ. Өмнө нь уг сонгуулийн нийт зардлын дээд хэмжээг 8.1 тэрбум төгрөгөөр тогтоосон байсан юм.\n\nЗардлын дээд хэмжээ нь сонгуулийн санхүүжилтийн ил тод байдлыг хангах, оролцогч талуудын тэгш өрсөлдөөний нөхцөлийг бүрдүүлэх зорилготой. Нам, эвсэл болон нэр дэвшигчид тогтоосон хэмжээнээс хэтрүүлэхгүйгээр сурталчилгаа, зохион байгуулалтын зардлаа төлөвлөх ёстой.\n\nЭэлжит бус сонгууль нь Ерөнхийлөгч бүрэн эрхийн хугацаанаасаа өмнө огцорсонтой холбоотойгоор зарлагдсан бөгөөд санал хураалт 2027 оны хоёрдугаар сарын 25-нд болохоор товлогдоод байгаа билээ.\n\nСонгуулийн бэлтгэл ажил үргэлжилж байгаа бөгөөд сурталчилгааны хугацаа, санал тоолох зохион байгуулалт зэрэг асуудлыг холбогдох байгууллагууд шат дараатай танилцуулж байна.", "textEn": "A spending cap for parties and coalitions in the snap presidential election was set, it was reported on 30 December. The overall maximum cost of the election had earlier been set at 8.1 billion tugriks.\n\nThe cap is intended to ensure transparency in election financing and equal conditions for competitors. Parties, coalitions and candidates must plan their campaign and organisational spending within the set limit.\n\nThe snap election was called after the President resigned before the end of his term, and voting is scheduled for 25 February 2027.\n\nPreparations for the election are continuing, with the relevant bodies presenting arrangements step by step, including the campaign period and vote counting.", "time": "45 мин", "timeEn": "45 min", "title": "Ерөнхийлөгчийн ээлжит бус сонгуульд нам, эвслээс зарцуулах зардлын дээд хэмжээг тогтоолоо", "titleEn": "Spending cap set for parties and coalitions in the snap presidential election"}, {"cat": "ediin-zasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/04%20Boeing%20airplane%20company%20livery%20-%20Ryanair%20Boeing%20737-800%20%28Boeing%20737NG%29.jpg?width=760", "text": "«Чингис хаан олон улсын нисэх буудлын өргөтгөлийн төсөл»-ийн зээлийн гэрээг соёрхон батлах тухай хуулийн төслийг УИХ-д өргөн мэдүүлсэн талаар арванхоёрдугаар сарын 30-нд мэдээллээ.\n\nНисэх буудлын өргөтгөл нь зорчигч, ачаа тээврийн өсөн нэмэгдэж буй эрэлтийг хангах, үйлчилгээний чанар болон аюулгүй байдлыг сайжруулах зорилготой. Монголын агаарын тээврийн салбар сүүлийн жилүүдэд хурдацтай өсөж, МИАТ компани 2026 онд түүхэн дээд хэмжээний зорчигч тээвэрлээд байгаа билээ.\n\nЗээлийн гэрээг соёрхон баталснаар төслийн санхүүжилтийн эрх зүйн үндэс бүрдэж, барилга, өргөтгөлийн ажлыг төлөвлөгөөний дагуу эхлүүлэх нөхцөл хангагдана.\n\nХуулийн төслийг холбогдох байнгын хороо болон чуулганы нэгдсэн хуралдаанаар хэлэлцэх бөгөөд төслийн нийт өртөг, эргэн төлөлтийн нөхцөлийн дэлгэрэнгүйг хэлэлцүүлгийн явцад танилцуулах төлөвтэй байна.", "textEn": "A bill to ratify the loan agreement for the Chinggis Khaan International Airport expansion project has been submitted to parliament, it was reported on 30 December.\n\nThe airport expansion aims to meet growing demand for passenger and cargo transport and to improve service quality and safety. Mongolia's air transport sector has grown rapidly in recent years, and MIAT carried a record number of passengers in 2026.\n\nRatifying the loan agreement will provide the legal basis for the project's financing and allow construction and expansion work to begin as planned.\n\nThe bill will be discussed by the relevant standing committee and in plenary session, with details of the total project cost and repayment terms expected to be presented during the discussions.", "time": "50 мин", "timeEn": "50 min", "title": "Чингис хаан нисэх буудлын өргөтгөлийн төслийн зээлийн гэрээг соёрхон батлах хуулийн төслийг өргөн мэдүүлжээ", "titleEn": "Bill submitted to ratify loan agreement for Chinggis Khaan airport expansion project"}, {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/National-Capitol-and-classic-cars-in-Havana-Cuba-225-031-061A.jpg?width=760", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп АНУ Кубатай өдөр бүр яриа хэлэлцээ хийж байгаа бөгөөд Төрийн нарийн бичгийн дарга Марко Рубио Хаванагийн албаныхантай сайн яриа өрнүүлж байна гэж мэдэгдлээ. Тэрээр дэлгэрэнгүй мэдээлэл өгөөгүй бөгөөд Кубын зэвсэг Ирантай холбоотой байж болзошгүйг дурджээ.\n\nҮүний өмнө АНУ Хавана дахь тэнгисийн цэргийн усан онгоцны үйлдвэрт цохилт өгсөн бөгөөд Ерөнхийлөгч үүнийгээ Кубын дронтой холбоотой аюулаар тайлбарласан байна. Кубын тал дроны талаарх нотолгоог няцааж, эсэргүүцлээ илэрхийлжээ.\n\nНҮБ-ын Ерөнхий нарийн бичгийн дарга Антониу Гутерреш цохилт нь олон улсын хуулийг зөрчсөн гэж мэдэгдсэн бол Аюулгүйн зөвлөлийн гишүүд арванхоёрдугаар сарын 29-ний яаралтай хуралдаанаар уг ажиллагааг шүүмжилсэн ч ямар нэг тогтоол батлалгүй өндөрлөжээ.\n\nРомын пап Лео ч АНУ, Кубын хооронд яаралтай, нухацтай яриа хэлэлцээ хийхийг уриалсан байна. Нөхцөл байдал олон улсын анхаарлын төвд хэвээр байгаа бөгөөд талуудын дараагийн алхам хүлээгдэж байна.", "textEn": "US President Donald Trump said the United States is talking to Cuba on a daily basis and that Secretary of State Marco Rubio has held good talks with Havana officials, giving no details and suggesting Cuba's weapons could have come from Iran.\n\nThe United States earlier struck a naval shipyard in Havana, which the President justified by citing a Cuban drone threat. Cuba disputed the drone evidence and vowed defiance.\n\nUN Secretary-General Antonio Guterres said the strikes violated international law, and Security Council members condemned the attack at an emergency meeting on 29 December, but the Council ended without adopting any resolution.\n\nPope Leo also urged urgent and serious talks between the US and Cuba. The situation remains at the centre of international attention as the sides' next steps are awaited.", "time": "55 мин", "timeEn": "55 min", "title": "Трамп: АНУ Кубатай өдөр бүр яриа хэлэлцээ хийж байна, НҮБ-ын Аюулгүйн зөвлөл цохилтыг шүүмжиллээ", "titleEn": "Trump says US talks to Cuba daily as Security Council members condemn the strikes"}, {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Solomianska%20Street%20in%20winter%2C%20Kyiv%2C%20Ukraine.jpg?width=760", "text": "Орос, Украин хоёр тал арванхоёрдугаар сарын 30-нд Беларусьт тус бүр 350 дайны хоригдол солилцлоо. Энэ нь хоёр өдөр үргэлжлэх солилцооны эхний үе шат бөгөөд нийтдээ тал бүрээс 1,400 хүртэлх хүн солилцогдож болзошгүйг албаныхан мэдээлжээ.\n\nСолилцооны өмнөх шөнө Орос Украины эрчим хүч, дулаан, усан хангамжийн дэд бүтцэд 55 орчим пуужин, 350 орчим дроноор томоохон цохилт өгсөн талаар мэдээлсэн байна. Украины Ерөнхийлөгч Владимир Зеленский пуужингийн аюул өдрийн турш үргэлжилж болзошгүйг анхааруулжээ.\n\nТалуудын хооронд арванхоёрдугаар сарын 31-нээс нэгдүгээр сарын 2-ныг хүртэл шинэ жилийн богино хугацааны гал зогсоох хэлэлцээ хэрэгжихээр төлөвлөгдөж байгаа бөгөөд солилцоо нь АНУ-ын зуучлалтай явагдсан гэж мэдээлж байна.\n\nГэсэн ч гал зогсоохын өмнөхөн харилцан цохилт үргэлжилсэн нь хэлэлцээ ямар эмзэг болохыг харуулж байна. Олон улсын ажиглагчид түр хэлэлцээ цаашид сунгагдах эсэхийг анхааралтай ажиглаж байна.", "textEn": "Russia and Ukraine each handed over 350 prisoners of war in Belarus on 30 December. It was the first stage of a two-day exchange that officials said could reach 1,400 people each way.\n\nThe night before the exchange, Russia launched a major strike on Ukraine's energy, heating and water infrastructure with around 55 missiles and nearly 350 drones, according to reports. President Volodymyr Zelenskiy warned that missile threats might persist throughout the day.\n\nA short New Year truce between the sides is planned from 31 December to 2 January, and the exchange was reported to be US-brokered.\n\nYet the mutual strikes continuing right up to the truce show how fragile the arrangement is. International observers are watching closely to see whether the temporary pause will be extended.", "time": "1 цаг", "timeEn": "1 hr", "title": "Орос, Украин хоёр тал Беларусьт тус бүр 350 хоригдол солилцож, шинэ жилийн гал зогсоох хэлэлцээ эхлэх гэж байна", "titleEn": "Russia and Ukraine swap 350 prisoners each in Belarus ahead of New Year truce"}, {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/9358060%20Sea%20Cargo%20Express%20in%20Bergen.jpg?width=760", "text": "Саудын Арабын Арамко компанийн Жазан дахь нефть боловсруулах үйлдвэрийн танкер үл мэдэгдэх биетийн цохилтод өртсөн талаар Британийн далайн худалдааны ажиллагааны байгууллага мэдээллээ. Танкерын багийнхан аюулгүй байгаа бөгөөд байгаль орчинд үзүүлсэн нөлөө илрээгүй гэж мэдээлсэн байна.\n\nСаудын иргэний хамгаалалтын байгууллага Жазанд аюул учирч болзошгүйг анхааруулснаас хэдхэн минутын дараа аюул өнгөрсөн гэж мэдэгджээ.\n\nҮүний зэрэгцээ Иран Хормузын хоолой орчим дахь тэнгисийн цэргийн ажиллагаатай холбогдуулан Өмнөд Солонгост анхааруулга өгсөн бөгөөд хоолой орчимд танкерууд халдлагад өртсөн тухай мэдээлэл өмнө нь ч гарч байсан юм.\n\nХормузын хоолой нь дэлхийн нефтийн тээврийн гол зам тул эндэх хурцадмал байдал нефтийн үнэд шууд нөлөөлдөг. Одоогоор үнэ 90 ам.долларын орчимд хадгалагдаж байгаа талаар өмнө нь мэдээлж байсан бөгөөд зах зээл нөхцөл байдлыг анхааралтай ажиглаж байна.", "textEn": "An unidentified projectile struck a tanker at Saudi Aramco's refinery in Jazan, the UK Maritime Trade Operations agency said. The crew was safe and no environmental impact was identified.\n\nSaudi civil defence said a threat in Jazan had passed, minutes after issuing a danger alert for the area.\n\nMeanwhile, Iran warned South Korea over naval operations near the Strait of Hormuz, and tankers in the area had also been reported hit earlier.\n\nThe Strait of Hormuz is a main route for global oil transport, so tensions there directly affect oil prices. Prices were previously reported to be holding around 90 dollars, and markets are watching the situation closely.", "time": "1 цаг", "timeEn": "1 hr", "title": "Саудын Арабын Жазан дахь нефть боловсруулах үйлдвэрийн танкер цохилтод өртөж, Хормузын хоолойн хурцадмал байдал үргэлжиллээ", "titleEn": "Tanker hit at Saudi Jazan refinery as Hormuz tensions continue"}, {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/20130218%20094614%20Bangladesh%20Street%20-%20Dhaka.jpg?width=760", "text": "Бангладешийн хуучин Ерөнхий сайд Шейх Хасина хилээр нэвтрэх гэж оролдсон ч буцаагдсаны дараа тус улсын эрх баригчид аюулгүй байдлын өргөн ажиллагаа эхлүүлсэн талаар мэдээллээ.\n\nХасина өмнө нь ч тус улсад эргэн ирэх асуудлаар маргаан дагуулж байсан бөгөөд түүний энэ удаагийн оролдлого бүтэлгүйтсэн нь улс төрийн нөхцөл байдлыг улам хурцатгажээ.\n\nАюулгүй байдлын ажиллагааны хүрээнд шалгалт, хяналтыг чангатгасан бөгөөд эрх баригчид олон нийтийн дэг журмыг хангах зорилготой гэж мэдээлж байна.\n\nБангладешийн улс төрийн тогтвортой байдал бүс нутгийн анхаарлын төвд байгаа бөгөөд үйл явдлын өрнөлийг хөрш орнууд болон олон улсын байгууллагууд ажиглаж байна.", "textEn": "Bangladeshi authorities launched a broad security crackdown after former prime minister Sheikh Hasina tried to cross the border but was turned back, according to reports.\n\nHasina's possible return had already been a source of controversy in the country, and this failed attempt further heightened political tensions.\n\nAs part of the crackdown, checks and controls were tightened, with authorities saying the aim is to maintain public order.\n\nBangladesh's political stability is being watched across the region, and neighbouring countries and international organisations are following developments.", "time": "1 цаг", "timeEn": "1 hr", "title": "Шейх Хасинагийн эргэн ирэх оролдлого бүтэлгүйтсэний дараа Бангладешт аюулгүй байдлын ажиллагаа эхлүүллээ", "titleEn": "Bangladesh launches security crackdown after Hasina's failed return"}, {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Pano-bayer-leverkusen.jpg?width=760", "text": "Германы Леверкузен хотод барилга нурсны улмаас найман хүн амиа алдсан бөгөөд тэдний дунд долоон настай охин байсан талаар мэдээллээ. Цагдаа нар дэлбэрэлтийг оршин суугчдын нэг нь үйлдсэн байж болзошгүй гэж сэжиглэн шалгаж байна.\n\nАврагчид нурсан барилгын нурангин дор эрлийн ажиллагааг үргэлжлүүлж, амьд үлдсэн хүмүүс байгаа эсэхийг шалгажээ. Ослын газарт онцгой байдлын олон баг ажилласан байна.\n\nДэлбэрэлтийн шалтгаан болон барилга нурахад хүргэсэн нөхцөл байдлыг мөрдөн шалгах ажиллагаа үргэлжилж байгаа бөгөөд албаныхан дэлгэрэнгүй мэдээллийг шат дараатай танилцуулж байна.\n\nОрон нутгийн иргэд амиа алдсан хүмүүсийн дурсгалыг хүндэтгэж, хохирогчдын гэр бүлд тусламж үзүүлэх ажлыг зохион байгуулж эхэлжээ.", "textEn": "Eight people were killed in a building collapse in Leverkusen, Germany, including a seven-year-old girl, according to reports. Police suspect a resident caused the explosion that brought the building down and are investigating.\n\nRescuers continued searching the rubble for survivors, with many emergency teams working at the scene.\n\nThe investigation into the cause of the explosion and the circumstances of the collapse is continuing, with officials releasing details step by step.\n\nLocal residents have begun honouring the victims and organising help for their families.", "time": "1 цаг", "timeEn": "1 hr", "title": "Германд барилга нурж найман хүн амиа алдлаа, оршин суугчийг шалгаж байна", "titleEn": "Eight killed in German building collapse, resident investigated"}, {"cat": "sport", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Thailand%20women%27s%20national%20volleyball%20team%20at%202025%20Korea%E2%80%93Thailand%20Pro%20Volleyball%20All-Star%20Super%20Match%2002.jpg?width=760", "text": "Монголын волейболын 12 хүртэлх насны охидын баг «Prague Winter Volleyball Games-2026» тэмцээнээс алтан медаль хүртсэн талаар арванхоёрдугаар сарын 30-нд мэдээллээ.\n\nПраг хотноо болсон тус тэмцээнд залуу тамирчид маань амжилттай өрсөлдөж, насны ангилалдаа тэргүүн байр эзэлсэн нь Монголын өсвөрийн волейболын хөгжлийн нэгэн тод илрэл боллоо.\n\nӨсвөрийн тамирчдын олон улсын тэмцээний туршлага нь тэдний цаашдын спортын замналд чухал ач холбогдолтой бөгөөд ийм амжилт нь дасгалжуулагчид, эцэг эхчүүд болон холбооны хамтын ажлын үр дүн юм.\n\nБаг тамирчдыг эх орондоо ирэхэд нь спортын байгууллагууд хүлээн авч баяр хүргэхээр төлөвлөж байгаа бөгөөд залуу тамирчдын дараагийн тэмцээний бэлтгэл удахгүй эхлэх төлөвтэй байна.", "textEn": "Mongolia's under-12 girls' volleyball team won a gold medal at the Prague Winter Volleyball Games 2026, it was reported on 30 December.\n\nAt the tournament in Prague, the young players competed successfully and took first place in their age category, a clear sign of the development of youth volleyball in Mongolia.\n\nInternational tournament experience is important for young athletes' future sporting careers, and such success is the result of joint work by coaches, parents and the federation.\n\nSports organisations plan to welcome the team on its return home, and preparations for the young players' next tournament are expected to begin soon.", "time": "1 цаг", "timeEn": "1 hr", "title": "Волейболын U12 насны охидын баг Прагийн өвлийн тэмцээнээс алтан медаль хүртлээ", "titleEn": "Mongolian U12 girls' volleyball team wins gold at Prague Winter Games"}, {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Naadam%20Wrestlers%20-%202010.jpg?width=760", "text": "Арванхоёрдугаар сарын 31-нд Монгол бөхийн өргөөнд улс, аймгийн цолтой 128 бөхийн барилдаан болно. Энэ нь шинэ жилийн өмнөхөн болдог уламжлалт барилдаануудын нэг бөгөөд бөх сонирхогчдын анхаарлыг татаж байна.\n\nӨмнөх өдөр нь Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээн мандуулсны 115 жилийн ойд зориулсан Ерөнхийлөгчийн цомын барилдаанд улсын аварга О.Хангай түрүүлж, найман жилийн дараа цомыг дахин өргөсөн билээ.\n\nӨнөөдрийн барилдаанд улс, аймгийн цолтой хүчтэнүүд өрсөлдөх бөгөөд барилдаан нь ирэх жилийн наадмын өнгийг тодорхойлох нэгэн шалгуур болдог.\n\nБөхийн өргөөний барилдааныг үзэгчид биечлэн болон телевиз, цахим сувгаар үзэх боломжтой бөгөөд зохион байгуулагчид дэг журмыг ханган ажиллаж байна.", "textEn": "A wrestling tournament featuring 128 wrestlers holding national and aimag titles will take place at the Mongolian Wrestling Palace on 31 December. It is one of the traditional tournaments held just before the New Year and draws strong interest from wrestling fans.\n\nThe day before, national champion O. Khangai won the President's Cup tournament dedicated to the 115th anniversary of the restoration of national freedom and independence, lifting the cup again after eight years.\n\nToday's tournament will feature strong wrestlers with national and aimag titles, and its results often hint at the shape of next year's Naadam.\n\nFans can follow the Wrestling Palace tournament in person and via television and online channels, with organisers working to maintain order.", "time": "1 цаг", "timeEn": "1 hr", "title": "Өнөөдөр Бөхийн өргөөнд улс, аймгийн цолтой 128 бөхийн барилдаан болно", "titleEn": "128 wrestlers with national and aimag titles to compete at Wrestling Palace today"}, {"cat": "soyol", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gandantegchinlen%20Monastery%2002.jpg?width=760", "text": "Германы Берлин хотын Жеймс Симон галерейд «Чингис хаан ба монголчуудын ертөнц» олон улсын тусгай үзэсгэлэн гарч байна. Үзэсгэлэн 2026 оны аравдугаар сарын 21-нээс 2027 оны дөрөвдүгээр сарын 18-ныг хүртэл үргэлжлэх юм.\n\nҮзэсгэлэнгээр Монголын түүх, соёл, Их Монгол Улсын үеийн өвийг олон улсын үзэгчдэд танилцуулж байгаа бөгөөд энэ нь Монголын соёлын өвийг дэлхийд сурталчлах чухал боломж болж байна.\n\nҮүний зэрэгцээ Улаанбаатарт Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээн мандуулсны 115 жилийн ойд зориулсан ёслол, «Эрх сүр» тусгай үзэсгэлэнгийн нээлт болон шинэ номын нээлт Богд хааны ордон музейд болсон билээ.\n\nИймэрхүү үзэсгэлэн, арга хэмжээ нь түүхэн ой санамжийг хадгалах, залуу үедээ таниулах болон гадаадын судлаач, жуулчдын Монголыг сонирхох сонирхлыг нэмэгдүүлэх ач холбогдолтой юм.", "textEn": "An international special exhibition, Chinggis Khaan and the World of the Mongols, is on show at the James-Simon-Galerie in Berlin, Germany. The exhibition runs from 21 October 2026 to 18 April 2027.\n\nThe exhibition presents Mongolian history and culture and the heritage of the Great Mongol Empire to international audiences, an important opportunity to promote Mongolia's cultural heritage worldwide.\n\nMeanwhile in Ulaanbaatar, a ceremony marking the 115th anniversary of the restoration of national freedom and independence, the opening of the special Erkh Sur exhibition and the launch of a new book took place at the Bogd Khan Palace Museum.\n\nSuch exhibitions and events help preserve historical memory, introduce it to younger generations and increase foreign researchers' and tourists' interest in Mongolia.", "time": "2 цаг", "timeEn": "2 hrs", "title": "Берлинд «Чингис хаан ба монголчуудын ертөнц» олон улсын үзэсгэлэн гарч байна", "titleEn": "International exhibition 'Chinggis Khaan and the World of the Mongols' on show in Berlin"}, {"cat": "tech", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Integrated%20circuit%20on%20microchip.jpg?width=760", "text": "БНХАУ-д зохион байгуулагдсан «Хиймэл оюун-2026» олон улсын робот, дрон, программчлалын дэлхийн аварга шалгаруулах тэмцээнд оролцсон Монголын багш, сурагчид нийт 13 медаль хүртлээ. Тэд долоон алт, таван мөнгө, нэг хүрэл медалийн эзэн болсон байна.\n\nТэмцээнд дэлхийн 81 орны 35 мянга гаруй сурагч оролцож, мэдлэг, ур чадвараа сорьсон бөгөөд Монголын баг ийм өргөн өрсөлдөөнд амжилттай оролцсон нь онцлог юм.\n\nБоловсролын сайд Л.Энх-Амгалан арванхоёрдугаар сарын 30-нд амжилт гаргасан багш, сурагчид болон «Монстем» компанийн төлөөллийг хүлээн авч уулзан баяр хүргэжээ.\n\nРобот, дрон, программчлалын чиглэлээр өсвөр үеийнхэн олон улсад өрсөлдөх нь Монголын технологи, инженерчлэлийн ирээдүйн боловсон хүчний суурийг бэхжүүлэхэд чухал ач холбогдолтой гэж салбарынхан үнэлж байна.", "textEn": "Mongolian teachers and students who took part in the AI-2026 international robotics, drone and programming world championship held in China won a total of 13 medals: seven gold, five silver and one bronze.\n\nMore than 35,000 students from 81 countries competed in the event, making the Mongolian team's success in such a wide field particularly notable.\n\nEducation Minister L. Enkh-Amgalan received the successful teachers, students and representatives of the Monstem company on 30 December and congratulated them.\n\nCompeting internationally in robotics, drones and programming is seen by the sector as important for strengthening the foundation of Mongolia's future technology and engineering workforce.", "time": "2 цаг", "timeEn": "2 hrs", "title": "«Хиймэл оюун-2026» дэлхийн тэмцээнээс монгол сурагчид 13 медаль хүртлээ", "titleEn": "Mongolian students win 13 medals at AI-2026 world competition"}, {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Integrated%20circuit%20on%20microchip.jpg?width=760", "text": "Google компани Зул сарын баярын өдрүүдэд гарсан халдлагын үеэр хамгийн дэвшилтэт хиймэл оюуны загваруудынхаа кодыг алдсан талаар мэдээллээ. Халдагч нь ажилтны нэвтрэх эрхийг ашигласан сул талыг ашиглан үүлэн туршилтын орчинд нэвтэрч, Gemini 4 Hydrogen болон Gemini 4 Carbon загварын кодын хуулбарыг авсан гэж мэдээлсэн байна.\n\nХалдлага Зул сарын өмнөх өдөр болон баярын өдөр үргэлжилсэн бөгөөд компани уг явдлыг олон нийтэд арванхоёрдугаар сарын 30-нд танилцуулжээ.\n\nТехнологийн томоохон компаниудын хиймэл оюуны загварын код нь хамгийн нууцлагдмал хөрөнгийн нэг тул энэ хэрэг нь салбарын аюулгүй байдлын асуудлыг дахин хөндөж байна.\n\nКомпани хэрэглэгчийн мэдээлэлд үзүүлсэн нөлөө болон авсан хариу арга хэмжээний талаар дэлгэрэнгүйг шат дараатай танилцуулах төлөвтэй байгаа бөгөөд мөрдөн шалгах ажиллагаа үргэлжилж байна.", "textEn": "Google said a hacker stole code from its most advanced AI models during an intrusion over Christmas. The attacker reportedly used a vulnerability involving an employee credential to break into a cloud testing environment and copy code from the Gemini 4 Hydrogen and Gemini 4 Carbon models.\n\nThe intrusion took place on Christmas Eve and Christmas Day, and the company disclosed it publicly on 30 December.\n\nThe code of major technology companies' AI models is among their most closely guarded assets, so the incident raises fresh questions about security in the sector.\n\nThe company is expected to present further details on any impact on user data and its response measures step by step, while the investigation continues.", "time": "2 цаг", "timeEn": "2 hrs", "title": "Google: Зул сарын халдлагаар Gemini 4-ийн код хулгайлагдсан", "titleEn": "Google says Gemini 4 code was stolen in a Christmas hack"}, {"cat": "tech", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tianjin%20Launch%20Vehicle%20Base%20Long%20March%205%2002.png?width=760", "text": "Хятад улс 2026 онд нийт 99 удаа сансрын хөөргөлт хийж, түүхэн дээд амжилт тогтоосон талаар Хятадын Үндэсний сансрын захиргаа мэдээллээ. Үүнээс 66 нь арилжааны хөөргөлт байсан нь нийт дүнгийн гуравны хоёрыг эзэлж, мөн дээд амжилт болжээ.\n\nХөөргөлтүүдэд Хятадын Тяньгун сансрын станц руу ниссэн Шэньжоу-23 болон Шэньжоу-24 багийн нислэгүүд багтсан бөгөөд тэдгээрээр Пакистаны нисэгч зэрэг гадаадын сансрын нисэгчид станцад хүрсэн байна.\n\nМөн энэ онд далайгаас 11 удаа хөөргөлт хийж, дахин ашиглах пуужингийн шаталтыг далай болон хуурай газарт буцаан авчрах технологийг эзэмшсэн талаар мэдээлжээ.\n\nЗахиргааны дарга Шань Жундэгийн хэлснээр, 2027 онд хөөргөлтийн тоог 100 давуулах зорилт тавьж байгаа бөгөөд энэ нь тус улсын сансрын салбарын цар хүрээг улам өргөтгөх юм.", "textEn": "China carried out a total of 99 space launches in 2026, setting a new record, the China National Space Administration said. Of these, 66 were commercial launches, accounting for two-thirds of the total and also a record.\n\nThe launches included the Shenzhou-23 and Shenzhou-24 crewed missions to China's Tiangong space station, which carried foreign astronauts including a Pakistani pilot to the station.\n\nThe country also conducted 11 sea-based launches this year and achieved both offshore and land-based recovery of reusable rocket boosters.\n\nCNSA director Shan Zhongde said the target for 2027 is to exceed 100 launches, further expanding the scale of the country's space sector.", "time": "2 цаг", "timeEn": "2 hrs", "title": "Хятад 2026 онд 99 удаа сансрын хөөргөлт хийж дээд амжилт тогтоолоо", "titleEn": "China logs a record 99 space launches in 2026"}, {"cat": "oron-nutag", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Saiga%20antelope%201.jpg?width=760", "text": "Япон Улсаас Монгол Улсад суух шинэ Элчин сайдаар томилогдсон Ишизүка Хидэки түймэрт өртсөн Нөмрөгийн дархан цаазат газрын бүс нутгийг нөхөн сэргээхэд хувь нэмэр оруулна гэдгээ илэрхийлсэн талаар арванхоёрдугаар сарын 30-нд мэдээллээ.\n\nНөмрөгийн дархан цаазат газар нь Дорнод аймгийн нутагт орших, зэрлэг амьтан, ховор экосистемээрээ онцлог бүс нутаг бөгөөд өмнө нь түймэрт өртөж ихээхэн хохирол амссан юм. Өмнө нь тус бүс нутгийн 25 байршилд зэрлэг амьтдад зориулан 15 мянган боодол өвс тавьсан талаар мэдээлж байсан билээ.\n\nМөн Ц.Сандаг-Очироор ахлуулсан ажлын хэсэг Нөмрөгийн дархан цаазат газарт ажиллаж, нөхөн сэргээлтийн явц, хэрэгцээг газар дээр нь судалсан байна.\n\nБайгаль хамгааллын чиглэлээрх олон улсын хамтын ажиллагаа нь түймрийн дараах нөхөн сэргээлтийг хурдасгах, зэрлэг амьтдын амьдрах орчныг хамгаалахад чухал ач холбогдолтой гэж орон нутгийнхан үнэлж байна.", "textEn": "Japan's newly appointed ambassador to Mongolia, Ishizuka Hideki, said he would contribute to restoring the Nomrog strictly protected area, which was hit by fire, it was reported on 30 December.\n\nThe Nomrog strictly protected area in Dornod aimag is known for its wildlife and rare ecosystem and previously suffered major fire damage. Earlier, 15,000 bales of hay were placed at 25 locations in the area for wild animals.\n\nA working group led by Ts. Sandag-Ochir also worked in the Nomrog protected area, studying restoration progress and needs on site.\n\nLocal residents say international cooperation in nature conservation is important for speeding up post-fire restoration and protecting wildlife habitats.", "time": "2 цаг", "timeEn": "2 hrs", "title": "Дорнод: Японы шинэ Элчин сайд Ишизүка Хидэки түймэрт өртсөн Нөмрөгийн бүс нутгийг нөхөн сэргээхэд хувь нэмэр оруулна гэв", "titleEn": "Dornod: Japan's new ambassador Ishizuka Hideki pledges help to restore fire-hit Nomrog area", "region": "dornod"}];

const RATES = {"date": "2026-12-31", "items": [{"code": "USD", "mnt": 3630.83, "chg": 1}, {"code": "EUR", "mnt": 3858.66, "chg": -1}, {"code": "JPY", "mnt": 22.35, "chg": 1}, {"code": "CNY", "mnt": 544.92, "chg": 1}, {"code": "KRW", "mnt": 2.73, "chg": 1}, {"code": "RUB", "mnt": 43.81, "chg": -1}, {"code": "GBP", "mnt": 4619.51, "chg": -1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -18,
    "code": 2
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 2,
    "code": 0
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -5,
    "code": 0
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -6,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -2,
    "code": 71
  }
]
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

const VIDEOS = [{"yt": "3SUIQ_L-yfU", "title": "14 АЙМАГТ ӨВӨЛЖИЛТ ХҮНДРЭХ ЭРСДЭЛТЭЙ", "titleEn": "Winter conditions at risk of worsening in 14 aimags", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"}, {"yt": "KZIXUTfOmRw", "title": "ӨДӨРТ 2,365 ТОНН ТҮЛШ ХУДАЛДААЛАГДДАГ", "titleEn": "2,365 tonnes of fuel sold per day", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"}, {"yt": "uxD1zjwICUA", "title": "Тусгай сурвалжилга: ТӨЛӨӨЛӨГЧДИЙН ДАВХАР ДЭЭЛ-II", "titleEn": "Special report: The double deel of deputies II", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"}, {"yt": "7bzAnhcH0QI", "title": "ТООН ТОЙМ: БИЗНЕСИЙН ОРЧИН 2026", "titleEn": "Data review: Business environment 2026", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"}];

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
