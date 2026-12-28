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

// ===== Бодит мэдээнүүд (2026-12-29) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"cat": "delhii", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/National-Capitol-and-classic-cars-in-Havana-Cuba-225-031-061A.jpg?width=1000", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп АНУ Кубын нийслэл Хавана боомт дахь цэргийн байгууламж болон тэнгисийн цэргийн усан онгоцны үйлдвэрт нарийвчлалтай агаарын цохилт өгснийг мэдэгдлээ. Цохилт нь Кубын дрон болон пуужингийн хөтөлбөрийг онилсон бөгөөд Кубын тал нэг хүн шархадсан, зэвсэгт хүчин бүрэн байлдааны бэлэн байдалд шилжсэнийг мэдээлсэн байна.\n\nКубын Ерөнхийлөгч Мигель Диас-Канель улс нь болзошгүй түрэмгийлэлд бууж өгөхгүй, эх орноо хамгаална гэж мэдэгдэв. Сүүлийн өдрүүдэд АНУ-ын цэргийн онгоцууд Флоридад төвлөрч, Кубад агаарын довтолгооноос хамгаалах сургуулилт хийсэн тухай мэдээлэл гарч байсан юм.\n\nАНУ-ын хууль тогтоогчид Ерөнхийлөгч Трампыг Кубын эсрэг цэргийн ажиллагаа явуулахгүй байхыг анхааруулж, дипломат арга замыг уриалсан байна. Доминиканы эрх баригчид Куба руу явж байсан хөлөг онгоцноос их хэмжээний дизель түлш хураан авсан нь дарамтын кампанит ажил ширүүсч буйн илрэл гэж ажиглагчид үзэж байна.\n\nОлон улсын хамтын нийгэмлэг нөхцөл байдлыг анхааралтай ажиглаж байгаа бөгөөд бүс нутгийн хурцадмал байдал цаашид хэрхэн өрнөх нь Вашингтоны дараагийн шийдвэрээс ихээхэн хамаарах төлөвтэй байна.", "textEn": "US President Donald Trump said the United States launched a precision airstrike on a military facility and naval shipyard in the Port of Havana, targeting Cuba's drone and missile programme. Cuba reported one person injured and said its armed forces had moved to full combat readiness.\n\nCuban President Miguel Diaz-Canel said the island would not surrender and would defend itself against any aggression. In recent days US military aircraft had gathered in Florida while Cuba held air-defence drills, according to reports.\n\nUS lawmakers warned President Trump against launching military action on Cuba and urged a diplomatic path. Observers see the Dominican authorities' seizure of a large quantity of diesel from a ship bound for Cuba as part of an escalating pressure campaign.\n\nThe international community is watching the situation closely, and how tensions develop in the region is expected to depend heavily on Washington's next decision.", "time": "20 мин", "timeEn": "20 min", "title": "АНУ Кубад агаарын цохилт өгснийг Трамп мэдэгдэж, Хавана бууж өгөхгүй гэв", "titleEn": "Trump says US launched airstrikes on Cuba; Havana vows no surrender"}, {"cat": "niigem", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "text": "Цаг уур, орчны шинжилгээ, мониторингийн үндэсний агентлагийн гаргасан нэгдүгээр сарын урьдчилсан мэдээгээр баруун аймгуудын нутгаар агаарын дундаж температур олон жилийн дунджаас дулаан, харин зүүн хойд нутгаар дунджаас хүйтэн байх төлөвтэй байна. Бусад нутгаар температур дунджийн орчим байх ажээ.\n\nДулаан байх төлөв нь Баян-Өлгий, Увс, Ховд, Говь-Алтай аймаг болон Завханы баруун, Баянхонгорын өмнөд хэсгийг хамарч байгаа бол Хэнтий, Дорнодын хойд хэсгээр дунджаас хүйтэн байх нь. Хур тунадасны хувьд улсын зүүн хагаст дунджаас ахиу, бусад нутгаар дунджийн орчим цас орох төлөвтэй байна.\n\nСарын турш өдөр тутмын температур ихээхэн хэлбэлзэх, ялангуяа зүүн аймгуудад хэлбэлзэл тод мэдрэгдэх төлөвтэйг цаг уурчид анхаарууллаа. Мөн арван хоногуудын төгсгөл болон дунд үеэр ихэнх нутгаар цас орж, салхи шуурга ширүүсэх боломжтой юм.\n\nИймээс малчид, тээвэрчид болон иргэдийг цаг агаарын мэдээг тогтмол дагаж, хол замд гарахдаа бэлтгэлээ сайтар хангахыг холбогдох байгууллагууд зөвлөж байна.", "textEn": "Average temperatures in western Mongolia are expected to be above the long-term average in January, while northeastern parts of the country are forecast to be colder than average, according to the National Agency for Meteorology and Environmental Monitoring. Temperatures elsewhere are expected to remain near seasonal averages.\n\nThe warmer outlook covers Bayan-Ulgii, Uvs, Khovd and Gobi-Altai aimags, as well as western Zavkhan and southern Bayankhongor, while northern Khentii and Dornod are expected to be colder than average. Precipitation is forecast to be above average across the eastern half of the country, with snowfall near average elsewhere.\n\nMeteorologists warn that daily temperatures will fluctuate considerably throughout the month, particularly in the eastern aimags. Snowfall, stronger winds and snowstorms are possible across most areas toward the end of the first ten-day period, in the middle of the second, and at the beginning and end of the third.\n\nHerders, drivers and residents are therefore advised to follow weather updates regularly and to prepare carefully before long journeys.", "time": "30 мин", "timeEn": "30 min", "title": "Нэгдүгээр сард баруун аймгуудад дулаан, зүүн хойд нутгаар хүйтэн байх төлөвтэй", "titleEn": "January forecast: warmer in the west, colder in the northeast"}, {"cat": "uls-tor", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788752202%29.jpg?width=760", "text": "Гэр бүл, хөдөлмөр, нийгмийн хамгааллын сайдаар Ганхуягийг томилсон тухай МОНЦАМЭ агентлаг мэдээллээ. Энэ томилгоо нь өмнөх сайд үүрэгт ажлаасаа чөлөөлөгдөх хүсэлт гаргасны дараа хийгдэж байгаа юм.\n\nШинэ сайдын өмнө нийгмийн хамгааллын бодлогыг үргэлжлүүлэх, тэтгэвэр, тэтгэмжийн шинэчлэлийг хэрэгжүүлэх, хөдөлмөр эрхлэлтийг дэмжих зэрэг өргөн хүрээний үүрэг хүлээж байна. Яам нь гэр бүлийн бодлого, хүүхэд хамгаалал, ахмад настан болон хөгжлийн бэрхшээлтэй иргэдийн асуудлыг хариуцдаг гол байгууллага юм.\n\nЗасгийн газрын бүрэлдэхүүнд гарсан энэхүү өөрчлөлт нь оны сүүлийн өдрүүдэд хийгдэж байгаа бөгөөд шинэ сайд ирэх оны эхнээс яамны үйл ажиллагааг тасралтгүй үргэлжлүүлэх үүрэгтэй байна.", "textEn": "Gankhuyag has been appointed Minister of Family, Labour and Social Protection, MONTSAME reported. The appointment follows the previous minister's request to be released from the post.\n\nThe new minister faces a broad agenda: continuing social protection policy, implementing pension and benefit reforms and supporting employment. The ministry is the main body responsible for family policy, child protection, and matters concerning older people and persons with disabilities.\n\nThe change in the Cabinet line-up comes in the final days of the year, and the new minister is tasked with ensuring the ministry's work continues without interruption from the start of the new year.", "time": "40 мин", "timeEn": "40 min", "title": "Ганхуягийг Гэр бүл, хөдөлмөр, нийгмийн хамгааллын сайдаар томиллоо", "titleEn": "Gankhuyag appointed Minister of Family, Labour and Social Protection"}, {"cat": "uls-tor", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bilateral%20Meeting%20Sri%20Lanka%20%2801116678%29%20%2837159595636%29.jpg?width=760", "text": "Монгол Улс 13 дипломатад дипломат цол олгосон тухай МОНЦАМЭ агентлаг мэдээллээ. Дипломат цол нь гадаад албанд олон жил үр бүтээлтэй ажилласан албан хаагчдын гавьяаг үнэлж олгодог төрийн хүндэтгэлийн нэг хэлбэр юм.\n\nМонгол Улсын гадаад бодлого нь энхийг эрхэмлэсэн, олон тулгуурт, тэнцвэртэй байх зарчимд тулгуурладаг бөгөөд дипломат алба нь энэ бодлогыг хэрэгжүүлэх гол суваг болдог. Манай улс дэлхийн олон орон, олон улсын байгууллагатай дипломат харилцаа тогтоон ажиллаж байна.\n\nЦол хүртсэн дипломатууд нь гадаад харилцааны салбарт урт хугацаанд ажиллаж, хоёр болон олон талт хамтын ажиллагааг өргөжүүлэхэд хувь нэмэр оруулсан хүмүүс юм байна.", "textEn": "Mongolia has conferred diplomatic titles on 13 diplomats, MONTSAME reported. Diplomatic titles are a form of state recognition awarded to officials who have served productively in the foreign service for many years.\n\nMongolia's foreign policy rests on peace-loving, multi-pillar and balanced principles, and the diplomatic service is the main channel for implementing it. Mongolia maintains diplomatic relations with many countries and international organisations around the world.\n\nThe diplomats who received the titles have worked in foreign relations for a long time and have contributed to expanding bilateral and multilateral cooperation.", "time": "1 цаг", "timeEn": "1 hour", "title": "Монгол Улс 13 дипломатад дипломат цол олголоо", "titleEn": "Mongolia confers diplomatic titles on 13 diplomats"}, {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Children%20In%20Cafeteria%20Line%20Getting%20School%20Lunch%20-%20DPLA%20-%20da303eb2f7f00992c6e4da1e3da5d468.jpg?width=760", "text": "Засгийн газрын хуралдаанаар боловсролын сургалтын байгууллагын суралцагчийн нэг өдрийн хоолны түүхий эдийн зардлын нормативыг шинэчлэн тогтоолоо. Цэцэрлэгийн хүүхдийн хоолны түүхий эдийн зардлыг 1,100 төгрөгөөр нэмэгдүүлж, нийт 8,806 төгрөг болгох бөгөөд зохицуулалт 2027 оны нэгдүгээр сарын 1-нээс улсын хэмжээнд хэрэгжинэ.\n\nБоловсролын сайд Л.Энх-Амгалангийн мэдээлснээр хөгжлийн бэрхшээлтэй, хагас болон бүтэн өнчин, амьжиргааны түвшин нь ядуурлын шугамаас доогуур өрхийн хүүхэд зэрэг зорилтот бүлгийн хүүхдийн хоолны зардлыг төрөөс бүрэн хариуцах ажээ.\n\nХүүхдийн хоолны түүхий эдийн зардалд 2026 оны улсын төсвөөс 323.9 тэрбум төгрөг зарцуулсан бол 2027 онд 508.3 тэрбум төгрөг төсөвлөсөн нь өмнөх оныхоос 36 хувиар нэмэгдсэн дүн юм. Ерөнхий боловсролын сургуулийн 1-5 дугаар ангийн суралцагчдын нэг өдрийн хоолны зардал 1,000 төгрөгөөр нэмэгдэж 5,848 төгрөг, дотуур байрны хүүхдийнх 2,000-2,300 төгрөгөөр нэмэгдэж 11,287 төгрөг болно.\n\nМөн 2027 оны есдүгээр сараас 6, 7 дугаар ангийн 137 мянган суралцагчийг үдийн хоол хөтөлбөрт нэмж хамруулахаар төлөвлөжээ.", "textEn": "At its meeting, the Cabinet revised the per-day food ingredient cost norms for students at educational institutions. The daily food ingredient cost for kindergarten children will rise by MNT 1,100 to MNT 8,806, with the arrangement taking effect nationwide from January 1, 2027.\n\nAccording to Minister of Education L. Enkh-Amgalan, the state will fully cover meal costs for children in target groups, including children with disabilities, those who have lost one or both parents, and children from households below the poverty line.\n\nMNT 323.9 billion was spent on children's meal ingredient costs from the 2026 budget, while MNT 508.3 billion has been budgeted for 2027, an increase of 36 percent. The daily cost for grades 1-5 pupils will rise by MNT 1,000 to MNT 5,848, and for dormitory children by MNT 2,000-2,300 to MNT 11,287.\n\nThe government also plans to extend the school lunch programme to an additional 137,000 students in grades 6 and 7 from September 2027.", "time": "1 цаг", "timeEn": "1 hour", "title": "Сурагч, цэцэрлэгийн хүүхдийн хоолны дэмжлэгийг нэмэгдүүлэхийг Засгийн газар дэмжлээ", "titleEn": "Cabinet approves increased support for student and kindergarten meals"}, {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian-Russian%20Joint%20School.jpg?width=760", "text": "Онцгой байдлын байгууллагын алба хаагчид 2026 онд нийт 6,017 хүний амь насыг аварсан тухай МОНЦАМЭ агентлаг мэдээллээ. Энэ нь гал түймэр, үер, цасан шуурга, зам тээврийн осол зэрэг олон төрлийн аюулт үзэгдэл, ослын дуудлагад шуурхай ажилласны үр дүн юм.\n\nӨвлийн улиралд гал түймрийн дуудлага нэмэгдэх хандлагатай байдаг бөгөөд нийслэлд энэ онд гал түймрийн улмаас олон аж ахуйн нэгжид их хэмжээний хохирол учирсан тухай онцгой байдлын байгууллага өмнө нь мэдээлж байсан. Иргэдийг галын аюулгүй байдлын дүрмийг мөрдөж, угаарын хийн мэдрэгчээ тогтмол шалгахыг анхааруулж байна.\n\nАлба хаагчид жилийн турш аврах ажиллагаанаас гадна урьдчилан сэргийлэх хяналт, сургалт, сэрэмжлүүлэг мэдээллийг тогтмол хүргэж ажилласан байна.", "textEn": "Emergency services personnel saved a total of 6,017 lives in 2026, MONTSAME reported. The figure reflects rapid responses to fires, floods, snowstorms, road accidents and other emergencies throughout the year.\n\nFire calls tend to increase in the winter season, and the emergency authorities have previously reported significant property damage from fires in the capital this year. Residents are urged to follow fire safety rules and to check carbon monoxide detectors regularly.\n\nAlongside rescue operations, personnel carried out preventive inspections, training and public safety warnings throughout the year.", "time": "2 цаг", "timeEn": "2 hours", "title": "Онцгой байдлын алба хаагчид 2026 онд 6,017 хүний амь аварчээ", "titleEn": "Emergency services personnel save 6,017 lives in 2026"}, {"cat": "ediin-zasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "text": "Монгол Улс энэ оны эхний 11 сард 169 улстай худалдаа хийж, гадаад худалдааны бараа эргэлт 32.3 тэрбум ам.долларт хүрлээ. Үүнээс экспорт 20 тэрбум, импорт 12.3 тэрбум ам.долларт хүрч, тэнцэл 7.7 тэрбум ам.долларын ашигтай гарсныг Үндэсний статистикийн хороо мэдээллээ.\n\nНийт бараа эргэлт өнгөрсөн оны мөн үеэс 34.1 хувиар, экспорт 45.1 хувиар, импорт 19.5 хувиар тус тус өссөн байна. Экспортын өсөлтөд зэсийн хүдэр, баяжмал 3.6 тэрбум, нүүрс 2.3 тэрбум ам.доллароор нэмэгдсэн нь голлон нөлөөлжээ.\n\nИмпортын өсөлтөд дизелийн түлш, авто бензин, техник хэрэгсэл гол жин дарж байгаа бол суудлын автомашин, ачааны автомашины импорт буурсан байна. Импортын бүтцэд БНХАУ 41 хувь, ОХУ 29.4 хувь, Япон 8.2 хувийг эзэлж байна.\n\nЭрдэс бүтээгдэхүүн, үнэт чулуу, металл болон нэхмэл бүтээгдэхүүн нийт экспортын 97 хувийг бүрдүүлсэн нь экспортын бүтэц уул уурхайгаас өндөр хамааралтай хэвээр байгааг харуулж байна.", "textEn": "Mongolia traded with 169 countries in the first 11 months of this year, with total foreign trade turnover reaching USD 32.3 billion. Exports amounted to USD 20 billion and imports to USD 12.3 billion, leaving a trade surplus of USD 7.7 billion, according to the National Statistics Office.\n\nTotal turnover rose 34.1 percent year on year, exports grew 45.1 percent and imports 19.5 percent. The export increase was driven mainly by copper ore and concentrates, up USD 3.6 billion, and coal, up USD 2.3 billion.\n\nDiesel fuel, motor gasoline and machinery led the growth in imports, while imports of passenger cars and trucks declined. China accounted for 41 percent of imports, followed by Russia at 29.4 percent and Japan at 8.2 percent.\n\nMineral products, precious stones, metals and textiles made up 97 percent of total exports, showing that the export structure remains heavily dependent on mining.", "time": "45 мин", "timeEn": "45 min", "title": "Монгол Улс 169 улстай худалдаа хийж, гадаад худалдааны эргэлт 32.3 тэрбум долларт хүрлээ", "titleEn": "Mongolia trades with 169 countries as foreign trade turnover reaches USD 32.3 billion"}, {"cat": "ediin-zasag", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tagil%20fuel%20station%202026.jpg?width=760", "text": "Багануурын уурхай 2027 онд 4.95 сая тонн нүүрс олборлох зорилт тавьсан тухай МОНЦАМЭ агентлаг мэдээллээ. Багануур нь нийслэлийн дулааны цахилгаан станцуудыг түлшээр хангадаг гол уурхайн нэг юм.\n\nУурхайн олборлолтын хэмжээ нь нийслэлийн эрчим хүчний хангамжийн тогтвортой байдалд шууд нөлөөлдөг тул жилийн зорилтыг биелүүлэх нь өвлийн ачааллын үед онцгой ач холбогдолтой. Олборлолтоос гадна хөрс хуулалт, техникийн шинэчлэл, аюулгүй ажиллагааны асуудал уурхайн жилийн төлөвлөгөөний гол хэсэг болдог.\n\nЭрчим хүчний салбарт тавдугаар цахилгаан станцын ажил эхэлсэн, ТЭЦ-4-т засвар үйлчилгээ хийгдсэн зэрэг томоохон ажлууд өрнөж байгаа энэ үед дотоодын нүүрсний хангамжийн найдвартай байдал улам чухал болж байна.", "textEn": "The Baganuur mine has set a target of producing 4.95 million tonnes of coal in 2027, MONTSAME reported. Baganuur is one of the main mines supplying fuel to the capital's thermal power plants.\n\nBecause the mine's output directly affects the stability of the capital's energy supply, meeting the annual target is especially important during the winter peak. Alongside extraction, overburden removal, equipment renewal and workplace safety form the core of the mine's annual plan.\n\nWith major energy projects under way, including the start of work on the fifth power plant and maintenance at Thermal Power Plant No. 4, the reliability of domestic coal supply is becoming ever more important.", "time": "1 цаг", "timeEn": "1 hour", "title": "Багануур 2027 онд 4.95 сая тонн нүүрс олборлох зорилт тавилаа", "titleEn": "Baganuur targets 4.95 million tonnes of coal in 2027"}, {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-9014%20Kyiv%20Sofia%202%20RB%2024.jpg?width=760", "text": "Зул сарын 48 цагийн гал зогсоолт дууссаны дараа Орос Украины нутаг дэвсгэрт пуужин, дроны цохилтоо сэргээлээ. Украины эрх баригчдын мэдээлснээр ням гарагийн халдлагуудад 12-оос доошгүй хүн амиа алдаж, олон хүн шархадсан байна. Хөрш орнууд агаарын орон зай зөрчигдсөн, дрон унасан тохиолдлуудыг мэдээлжээ.\n\nЕрөнхийлөгч Володимир Зеленский Украин зөвхөн дотооддоо үйлдвэрлэсэн баллистик болон далавчит пуужингаар Оросын нутаг дахь цэргийн бай, түүний дотор пуужингийн эд анги үйлдвэрлэдэг үйлдвэрийг оносон гэж мэдэгдлээ. Энэ нь дотоодын баллистик пуужинг байлдааны нөхцөлд анх удаа хэрэглэсэн тохиолдол болж байна.\n\nЗеленский мөн Орос шинэ томоохон халдлагуудад зориулж пуужин нөөцөлж байгааг анхааруулсан бөгөөд талууд дараагийн гал зогсоолтын талаар байр сууриа нэгтгээгүй байгаа тул оны сүүлийн өдрүүдэд халдлага үргэлжлэх эрсдэл өндөр хэвээр байна.", "textEn": "After the 48-hour Christmas ceasefire expired, Russia resumed missile and drone strikes across Ukraine. Ukrainian authorities said Sunday's attacks killed at least 12 people and wounded many others, while neighbouring countries reported airspace breaches and drone crashes.\n\nPresident Volodymyr Zelenskyy said Ukraine struck a military target inside Russia, including a missile-components plant, using only home-made ballistic and cruise missiles. It was the first combat use of a domestically made ballistic missile, a goal Kyiv had set for before the end of the year.\n\nZelenskyy also warned that Russia is stockpiling missiles for new large-scale attacks. With the sides yet to agree on a next ceasefire, the risk of further attacks remains high in the final days of the year.", "time": "50 мин", "timeEn": "50 min", "title": "Орос Украинд цохилтоо сэргээж 12 хүн амиа алдаж, Украин дотоодын баллистик пуужин анх удаа хэрэглэв", "titleEn": "Russia strikes kill 12 in Ukraine as Kyiv uses home-made ballistic missile for first time"}, {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Beirutcity.jpg?width=760", "text": "Израилын арми Бейрутын өмнөд хэсэгт агаарын цохилт өгч, Хезболла бүлэглэлийн штабын дарга Билал Абу Иссаг устгаснаа мэдэгдлээ. Хезболла түүний үхлийг баталж, ням гарагт Бейрут орчимд оршуулгын ёслол болсон байна.\n\nХезболла энэхүү ажиллагаа нь «аюултай үр дагавар» дагуулна гэж анхааруулж, хариу арга хэмжээ авах боломжтойг илэрхийлжээ. Израилын тал Ливаны зүүн хэсэг, Бекаа хөндийд мөн цохилт өгсөн тухай олон улсын хэвлэлүүд мэдээлсэн байна.\n\nЭнэ нь Израилын шинэ удирдлагын үед Хезболлагийн өндөр албан тушаалтанд өгсөн анхны цохилт болж, бүс нутгийн хурцадмал байдлыг улам нэмэгдүүлж байна гэж ажиглагчид үзэж байна. Ливаны удирдлага нөхцөл байдлыг аюултай хурцадмал байдал гэж үнэлжээ.", "textEn": "The Israeli military said it killed Hezbollah's chief of staff Bilal Abu Issa in an airstrike south of Beirut. Hezbollah confirmed his death, and a funeral was held near Beirut on Sunday.\n\nHezbollah warned that the operation would have 'dangerous consequences' and indicated it could respond. International media also reported Israeli strikes in eastern Lebanon, including the Bekaa Valley.\n\nObservers say this was the first strike on a senior Hezbollah figure under Israel's new leadership and that it further raises tensions in the region. Lebanon's leadership described the strikes as a dangerous escalation.", "time": "1 цаг", "timeEn": "1 hour", "title": "Израил Хезболлагийн штабын даргыг устгасны дараа бүлэглэл «аюултай үр дагавар» анхааруулав", "titleEn": "Hezbollah warns of 'dangerous consequences' after Israel kills its chief of staff"}, {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bg%200374%20Beograd-skup%C5%A1%C4%8Dina%20Trg-sindikatov.jpg?width=760", "text": "Сербийн ерөнхийлөгчийн сонгуульд оюутны хөдөлгөөний дэмжлэгтэй, 65 настай химийн профессор Радомир Сайчич ялалт байгуулсныг түүний хөдөлгөөн зарлалаа. Сонгууль нь хоёр сарын өмнө оюутны дэмжлэгтэй эвсэл парламентад олонх болсон, мөн зэвсгийн үйлдвэрийн дэлбэрэлтээр 20 хүн амиа алдсан үйл явдлын дараа болсноороо онцлог юм.\n\n«Оюутны жагсаалт» хөдөлгөөн ялалтаа өндөр хувийн саналаар байгуулсан гэж мэдэгдсэн бөгөөд Сайчич өмнөх Ерөнхийлөгч Вучичийн үеийн тогтолцоог өөрчлөх амлалтаар нэр дэвшсэн юм. Тэрбээр Сербийн дараагийн ерөнхийлөгч болох юм.\n\nСонгуулийн дүн нь Сербийн дотоод улс төр болон Европын Холбоотой харилцах чиглэлд чухал нөлөө үзүүлэх тул хөрш орнууд болон олон улсын ажиглагчид үр дүнг анхааралтай ажиглаж байна.", "textEn": "The student-led movement in Serbia has declared victory for Radomir Saicic, a 65-year-old chemistry professor, in the presidential election. The vote came two months after a student-backed coalition won a parliamentary majority, and in the shadow of a munitions plant explosion that killed 20 people.\n\nThe Student List movement said its candidate won with a large share of the vote. Saicic campaigned on changing the system associated with former President Vucic's era and will become Serbia's next president.\n\nNeighbours and international observers are watching the outcome closely, as it will shape Serbia's domestic politics and its relations with the European Union.", "time": "2 цаг", "timeEn": "2 hours", "title": "Сербийн оюутны хөдөлгөөний дэмжлэгтэй нэр дэвшигч ерөнхийлөгчийн сонгуульд яллаа", "titleEn": "Serbia's student-backed candidate wins presidential election"}, {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Al%20Barari%2C%20Khartoum%2C%20Sudan%20-%20panoramio.jpg?width=760", "text": "Судан улс хөрш Этиопыг «түрэмгийлэгч улс» гэж ням гарагт зарлалаа. Суданы тал Этиопын нутаг дэвсгэрээс халдлага үйлдэх боломж олгосон гэж буруутгаж байгаа юм. Үүнтэй зэрэгцэн Судан Этиопоос элчин сайдаа эгүүлэн татаж, хилийн боомтыг хаахаар төлөвлөж байгаагаа мэдээлжээ.\n\nХилийн бүсэд болсон мөргөлдөөний улмаас олон мянган хүн орон гэрээ орхин дүрвэж байгаа тухай мэдээлэл гарч байна. Хоёр улсын харилцаа сүүлийн үед хилийн маргаан болон бүс нутгийн аюулгүй байдлын асуудлаас болж хурцадмал байдалд ороод байсан юм.\n\nОлон улсын байгууллагууд талуудыг хориг арга хэмжээ, яриа хэлэлцээний замаар асуудлыг шийдвэрлэхийг уриалж, хүмүүнлэгийн нөхцөл байдал улам дордохоос сэрэмжлүүлж байна.", "textEn": "Sudan declared neighbouring Ethiopia an 'aggressor state' on Sunday, accusing it of allowing attacks to be launched from its territory. Sudan also said it was recalling its ambassador to Ethiopia and planned to close a border crossing.\n\nReports say thousands of people have fled their homes because of fighting in the border area. Relations between the two countries had already been strained by border disputes and regional security issues.\n\nInternational organisations have urged both sides to resolve the dispute through restraint and dialogue, warning that the humanitarian situation could deteriorate further.", "time": "2 цаг", "timeEn": "2 hours", "title": "Судан Этиопыг «түрэмгийлэгч улс» гэж зарлаж, элчин сайдаа эгүүлэн татав", "titleEn": "Sudan declares Ethiopia an 'aggressor state' and recalls ambassador"}, {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial%20view%20of%20a%20busy%20tomato%20market%20in%20Lagos%20Nigeria.jpg?width=760", "text": "Камерунд Францын реппер Тиаколагийн тоглолтын өмнө болсон шахцалдааны улмаас дор хаяж 21 хүн амиа алдсан тухай олон улсын хэвлэлүүд мэдээллээ. Тоглолт болох газарт олон хүн нэгэн зэрэг цугларснаар эмх замбараагүй байдал үүссэн байна.\n\nЭрх баригчид тоглолтын зохион байгуулагчдыг саатуулж, хэргийг шалгаж эхэлжээ. Аюулгүй байдлын зохион байгуулалт хангалтгүй байсан эсэх нь шалгалтын гол асуултын нэг болж байна.\n\nСүүлийн өдрүүдэд дэлхийн хэд хэдэн оронд олон хүн цугларсан арга хэмжээний үеэр шахцалдаан болж, олон арван хүн амиа алдсан тохиолдол гарсан нь ийм арга хэмжээний аюулгүй байдлын стандартыг эргэн харах шаардлагатайг харуулж байна гэж ажиглагчид онцолж байна.", "textEn": "At least 21 people have died in a crowd crush before a concert by French rapper Tiakola in Cameroon, international media reported. The crush occurred as large crowds gathered at the venue ahead of the show.\n\nAuthorities have detained the concert organisers and opened an investigation. Whether safety arrangements were adequate is expected to be a central question of the inquiry.\n\nObservers note that several crowd crushes at large gatherings around the world in recent days, which together killed dozens of people, highlight the need to review safety standards at such events.", "time": "3 цаг", "timeEn": "3 hours", "title": "Камерунд Францын репперийн тоглолтын өмнөх шахцалдаанд 21 хүн амиа алдаж, зохион байгуулагчдыг саатууллаа", "titleEn": "Cameroon concert crush kills 21; organisers detained"}, {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Naadam%20Wrestlers%20-%202010.jpg?width=760", "text": "Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээн мандуулсны 115 жилийн ойд зориулсан «Ерөнхийлөгчийн цом»-ын төлөөх чансаа өндөр 128 бөхийн уламжлалт барилдаан өнөөдөр буюу арванхоёрдугаар сарын 29-ний 13:00 цагт Монгол бөхийн өргөөнд эхэлнэ.\n\nБарилдаанд зодоглох бөхчүүдийн цахим бүртгэл өчигдөр эхэлж, 17:00 цагт хаагдсан гэж Монголын үндэсний бөхийн холбооноос мэдээллээ. Чансаа өндөр бөхчүүд оролцдог энэхүү барилдаан нь жил бүрийн оны сүүлийн томоохон барилдааны нэг юм.\n\nБөхийн барилдаан нь монголчуудын уламжлалт баяр наадмын гол хэсэг бөгөөд «Ерөнхийлөгчийн цом»-ын барилдаан нь өвлийн улирлын хамгийн их хүлээлттэй тэмцээнүүдийн нэгт тооцогддог.", "textEn": "The traditional wrestling tournament for the Presidential Cup, dedicated to the 115th anniversary of the restoration of national freedom and independence, begins today, December 29, at 13:00 at the Mongolian Wrestling Palace, with 128 highly ranked wrestlers taking part.\n\nOnline registration for the wrestlers opened yesterday and closed at 17:00, the Mongolian National Wrestling Federation said. Featuring top-ranked wrestlers, the tournament is one of the biggest wrestling events of the year-end season.\n\nWrestling is a central part of Mongolia's traditional Naadam festival, and the Presidential Cup tournament is regarded as one of the most anticipated competitions of the winter season.", "time": "1 цаг", "timeEn": "1 hour", "title": "«Ерөнхийлөгчийн цом»-ын барилдаан өнөөдөр Бөхийн өргөөнд эхэлнэ", "titleEn": "Presidential Cup wrestling tournament begins today at the Wrestling Palace"}, {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/IMMAF%20World%20Championships%20held%20in%20the%20Kingdom%20of%20Bahrain.jpg?width=760", "text": "Монголын залуучуудын холимог тулааны (MMA) баг Азийн аварга шалгаруулах тэмцээнээс дөрвөн медаль хүртсэн тухай МОНЦАМЭ агентлаг мэдээллээ.\n\nЗалуу тамирчдын энэхүү амжилт нь Монголд холимог тулааны спорт сүүлийн жилүүдэд эрчимтэй хөгжиж, олон улсын түвшинд өрсөлдөх чадвартай шинэ үеийн тамирчид бэлтгэгдэж байгааг харуулж байна. Азийн аваргад бүс нутгийн олон орны шилдэг залуу тулаанчид оролцсон юм.\n\nХолбооны зүгээс залуу тамирчдыг цаашид дэлхийн түвшний тэмцээнүүдэд бэлтгэх, дасгалжуулалтын болон тэмцээний туршлагыг нэмэгдүүлэх ажлыг үргэлжлүүлэхээ мэдэгдсэн байна.", "textEn": "Mongolia's youth mixed martial arts (MMA) team has won four medals at the Asian Championships, MONTSAME reported.\n\nThe young athletes' success shows that mixed martial arts has been developing rapidly in Mongolia in recent years, producing a new generation of fighters able to compete internationally. The Asian Championships brought together leading young fighters from across the region.\n\nThe federation said it will continue preparing young athletes for world-level competitions and expanding their coaching and competitive experience.", "time": "3 цаг", "timeEn": "3 hours", "title": "Монголын залуучуудын MMA баг Азийн аваргаас дөрвөн медаль хүртлээ", "titleEn": "Mongolian youth MMA team wins four Asian Championship medals"}, {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/S%C3%BCkhbaatar%20Square.jpg?width=760", "text": "Чингис хаан үндэсний музей Египетийн Их музейтэй түншлэлийн харилцаа тогтоосон тухай МОНЦАМЭ агентлаг мэдээллээ. Хоёр музейн хамтын ажиллагаа нь үзэсгэлэн солилцоо, мэргэжилтнүүдийн солилцоо болон хамтарсан судалгааны чиглэлүүдийг хамарна гэж мэдээлж байна.\n\nЕгипетийн Их музей нь дэлхийн хамгийн том археологийн музейн цогцолборуудын нэг бөгөөд эртний Египетийн соёлын өвийг дэлхийд таниулдаг гол төв юм. Чингис хаан үндэсний музей нь Монголын түүх, нүүдлийн соёл иргэншлийн өвийг хадгалж, олон улсад сурталчилдаг тэргүүлэх байгууллага билээ.\n\nИйм түншлэл нь Монголын түүх, соёлыг дэлхийн тавцанд таниулах, музейн салбарын олон улсын туршлагыг нэвтрүүлэх ач холбогдолтой юм.", "textEn": "The Chinggis Khaan National Museum has established a partnership with the Grand Egyptian Museum, MONTSAME reported. Cooperation between the two museums is expected to cover exhibition exchanges, specialist exchanges and joint research.\n\nThe Grand Egyptian Museum is one of the world's largest archaeological museum complexes and a leading centre presenting ancient Egyptian heritage to the world. The Chinggis Khaan National Museum is Mongolia's leading institution preserving and promoting the heritage of Mongolian history and nomadic civilisation internationally.\n\nSuch partnerships help present Mongolia's history and culture on the world stage and bring international museum experience into the domestic sector.", "time": "4 цаг", "timeEn": "4 hours", "title": "Чингис хаан үндэсний музей Египетийн Их музейтэй хамтран ажиллана", "titleEn": "Chinggis Khaan National Museum partners with Grand Egyptian Museum"}, {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/HP%201820-0250.jpg?width=760", "text": "Сингапур улс Nvidia-ийн хиймэл оюуны чипийг хууль бусаар шилжүүлсэн гэх хэрэгтэй холбогдуулан Megaspeed компанид хэрэг үүсгэсэн тухай мэдээллээ. Энэ нь ийм төрлийн чипийн шилжүүлэгтэй холбоотойгоор компанид эрүүгийн хэрэг үүсгэсэн анхны тохиолдлуудын нэг болж байна.\n\nХиймэл оюуны дэвшилтэт чипийн экспорт нь дэлхийн технологийн өрсөлдөөний гол асуудал болж, хэд хэдэн улс хяналтаа чангатгаж байгаа юм. АНУ-д чипийн экспортын хязгаарлалтыг чангатгах хуулийн төслийн талаар маргаан өрнөж, Ерөнхийлөгч Трамп уг хуулийг батлахгүй гэдгээ мэдэгдсэн тухай мөн мэдээлж байна.\n\nХэргийн шалгалт үргэлжилж байгаа бөгөөд шинжээчид энэ нь бүс нутгийн технологийн нийлүүлэлтийн сүлжээ болон чип худалдааны хяналтын тогтолцоонд өргөн нөлөө үзүүлж болзошгүйг онцолж байна.", "textEn": "Singapore has charged the company Megaspeed in a case linked to the alleged illegal diversion of Nvidia artificial intelligence chips. It is among the first cases in which a company has been criminally charged over such chip transfers.\n\nExports of advanced AI chips have become a central issue in global technology competition, with several countries tightening controls. In the United States, debate continues over a bill to tighten AI chip export limits, which President Trump said he would not sign.\n\nThe investigation is ongoing, and analysts note the case could have wider implications for the region's technology supply chains and chip trade controls.", "time": "2 цаг", "timeEn": "2 hours", "title": "Сингапур Nvidia-ийн хиймэл оюуны чип шилжүүлсэн гэх хэрэгт Megaspeed компанид хэрэг үүсгэлээ", "titleEn": "Singapore charges Megaspeed over alleged transfers of Nvidia AI chips"}, {"cat": "oron-nutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "text": "Завхан аймгийн Баян Айраг орчмын хадны зурагт эртний хүмүүсийн амьдрал, ахуй, ан агнуур болон байгальтайгаа холбогдож байсан дүр төрх мөнхөрч үлдсэн тухай МОНЦАМЭ агентлагийн орон нутгийн мэдээнд онцоллоо.\n\nХадны зураг нь Монголын нутагт эртнээс хүн суурьшиж, соёл иргэншил хөгжиж ирсний чухал баримт бөгөөд археологи, түүхийн судалгаанд өндөр ач холбогдолтой дурсгал юм. Ийм дурсгалуудыг бүртгэх, хамгаалах, судлах ажил орон нутагт үргэлжилж байна.\n\nМэргэжилтнүүд хадны зургийн дурсгалыг хамгаалахын зэрэгцээ соёлын аялал жуулчлалын бүтээгдэхүүн болгон хөгжүүлэх боломжтойг онцолдог бөгөөд энэ нь орон нутгийн иргэдийн оролцоо, мэдлэгт тулгуурлах ёстой гэж үздэг.", "textEn": "Ancient people's lives, livelihoods, hunting and connection with nature are immortalised in the petroglyphs around Bayan Airag in Zavkhan aimag, MONTSAME's local reporting highlights.\n\nRock art is important evidence that people have lived in Mongolia and developed culture here since ancient times, and it is a heritage of high value for archaeological and historical research. Work to record, protect and study such sites continues in the region.\n\nSpecialists note that petroglyph sites can be protected while also being developed as cultural tourism products, and that this should rest on the participation and knowledge of local communities.", "time": "5 цаг", "timeEn": "5 hours", "title": "Завхан: Баян Айрагийн хадны зурагт эртний амьдрал мөнхөрч үлджээ", "titleEn": "Zavkhan: Ancient life immortalised in Bayan Airag petroglyphs", "region": "zavkhan"}];

const RATES = {"date": "2026-12-29", "items": [{"code": "USD", "mnt": 3629.48, "chg": 1}, {"code": "EUR", "mnt": 3876.47, "chg": -1}, {"code": "JPY", "mnt": 22.31, "chg": -1}, {"code": "CNY", "mnt": 543.06, "chg": 1}, {"code": "KRW", "mnt": 2.71, "chg": 0}, {"code": "RUB", "mnt": 44.23, "chg": -1}, {"code": "GBP", "mnt": 4631.58, "chg": -1}]};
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
