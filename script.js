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

// ===== Бодит мэдээнүүд (2026-12-01) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "ulstur", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2018-08-11%20155233%20Ulaanbaatar%20Parliament%20anagoria.jpg?width=1000", "text": "МАН-ын бүлэг Ерөнхийлөгчийн ээлжит бус сонгуулийн товыг энэ долоо хоногт буюу арваннэгдүгээр сарын 30-наас арванхоёрдугаар сарын 4-ний хооронд УИХ-д оруулах төлөвтэй байна. Тов батлагдвал санал хураалт 2027 оны хоёрдугаар сарын сүүлч, гуравдугаар сарын эхээр болох боломжтой гэж үзэж байна. Ерөнхий сайд Н.Учрал товыг арванхоёрдугаар сарын 20-ны дотор зарлана гэж мэдэгдсэн бөгөөд ирэх долоо хоногт тогтоохыг дэмжинэ гэдгээ илэрхийлсэн юм.\nХуульд зааснаар сонгуулийн товыг санал авах өдрөөс 70-аас доошгүй хоногийн өмнө зарлах ёстой бөгөөд УИХ сонгуулийн нөхцөл байдал үүссэнээс хойш ажлын 20 өдрийн дотор товыг тогтоох ёстой. Энэ хугацаа арванхоёрдугаар сарын 18-нд дуусна. Ерөнхийлөгч асан У.Хүрэлсүх арваннэгдүгээр сарын 19-нд өөрийн хүсэлтээр албан тушаалаасаа чөлөөлөгдсөн бөгөөд одоо УИХ-ын дарга С.Бямбацогт Ерөнхийлөгчийн үүргийг түр орлон гүйцэтгэж байна.\nХарин сонгуулийг хэзээ явуулах талаар намуудын байр суурь зөрж байна. ХҮН намын дарга Т.Доржханд сонгуулийг 2027 оны зургадугаар сард, хуульд заасан хугацаанд нь явуулахыг шаардаж, иргэний хувиар Үндсэн хуулийн цэцэд хандахаар төлөвлөж байна. Түүний үзэж байгаагаар хоёрдугаар сард санал хураалт явуулбал шинэ Ерөнхийлөгч ердөө дөрвөн сар ажиллах бөгөөд энэ нь Үндсэн хуульд заасан зургаан жилийн бүрэн эрхийн хугацаатай зөрчилдөнө.\nМАН дотроо нэр дэвшигчээ тодруулахдаа горилогчдыг орон нутаг, нийслэлийн намын гишүүд, иргэдтэй уулзуулж санал асуулга явуулахаар тохирсон бөгөөд Г.Занданшатар, Ж.Энхбаяр, Б.Жавхлан, С.Бямбацогт нарын нэр яригдаж байна. Энэ удаагийн сонгуульд парламентад суудалтай таван нам, эвсэл нэр дэвшигч гаргах эрхтэй бөгөөд зарим нь хамтарч оролцож магадгүй гэж мэдээлж байна.", "textEn": "The Mongolian People's Party caucus is expected to submit the date of the early presidential election to parliament this week, between November 30 and December 4. If the date is approved, voting could take place in late February or early March 2027. Prime Minister N. Uchral has said the date will be announced by December 20 and that he supports setting it next week.\nBy law, the election date must be announced at least 70 days before polling day, and parliament must set the date within 20 working days of the circumstances arising. That deadline expires on December 18. Former President U. Khurelsukh stepped down at his own request on November 19, and Parliament Speaker S. Byambatsogt is now temporarily exercising presidential powers.\nThe parties disagree, however, on when to hold the vote. HUN Party leader T. Dorjkhand is demanding the election be held in June 2027, within the period set by law, and plans to petition the Constitutional Court as a private citizen. In his view, a February vote would leave the new president only four months in office, contradicting the six-year term set out in the Constitution.\nWithin the MPP, it has been agreed to identify its candidate by having aspirants meet party members and citizens in the provinces and the capital and holding a poll; the names of G. Zandanshatar, J. Enkhbayar, B. Javkhlan and S. Byambatsogt are being mentioned. Five parties and coalitions with seats in parliament are entitled to nominate a candidate in this election, and some may run jointly, according to reports.", "time": "15 мин", "timeEn": "15 min", "title": "Ерөнхийлөгчийн сонгуулийн товыг энэ долоо хоногт УИХ-д оруулна: санал хураалт 2027 оны хоёрдугаар сарын сүүлч, гуравдугаар сарын эхээр болох төлөвтэй", "titleEn": "Presidential election date to go before parliament this week as vote in late February or early March 2027 looks likely"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolia%20Parliament%20Building.JPG?width=760", "text": "УИХ-ын гишүүн С.Амарсайхан Монгол Улсын Ерөнхийлөгчийн ээлжит бус сонгуульд нэр дэвшихээ мэдэгдлээ. Тэрбээр Ерөнхийлөгч асан У.Хүрэлсүх өөрийн хүсэлтээр албан тушаалаасаа чөлөөлөгдсөний дараа зарлагдах ээлжит бус сонгуульд өрсөлдөхөө илэрхийлсэн анхны улс төрчдийн нэг болж байна.\nЕрөнхийлөгчийн сонгуулийн тов хараахан албан ёсоор тогтоогдоогүй байгаа ч МАН-ын бүлэг товыг энэ долоо хоногт УИХ-д оруулах төлөвтэй байна. Санал хураалт 2027 оны хоёрдугаар сарын сүүлч, гуравдугаар сарын эхээр болох боломжтой гэж үзэж байгаа бөгөөд намууд нэр дэвшигчээ тодруулах ажилдаа оржээ.\nЭрх баригч МАН болон сөрөг хүчин АН нэр дэвшигчээ намынхаа дээд байгууллага болох МАН-ын Бага хурал, АН-ын Үндэсний бодлогын хороогоор шийдвэрлэхээр төлөвлөж байна. Энэ удаагийн сонгуульд парламентад суудалтай таван нам, эвсэл нэр дэвшигч гаргах эрхтэй.\nСонгуулийн тов зарлагдсаны дараа намууд нэгдүгээр сарын дундуур нэр дэвшигчээ тодруулж, санал авах өдрөөс 16 хоногийн өмнө сонгуулийн сурталчилгааг эхлүүлэхээр төлөвлөж байгаа аж. Нэр дэвшигчдийн өрсөлдөөн ойрын өдрүүдэд улам ширүүсэх төлөвтэй байна.", "textEn": "MP S. Amarsaihan has announced that he will run in Mongolia's early presidential election. He is one of the first politicians to declare his candidacy for the vote to be called after former President U. Khurelsukh stepped down at his own request.\nThe election date has not yet been set officially, but the Mongolian People's Party caucus is expected to submit it to parliament this week. Voting could take place in late February or early March 2027, and the parties have begun the work of identifying their candidates.\nThe ruling MPP and the opposition Democratic Party plan to choose their candidates through their supreme bodies — the MPP's Baga Khural and the DP's National Policy Committee. Five parties and coalitions with seats in parliament are entitled to nominate a candidate in this election.\nOnce the date is announced, the parties expect to finalise their candidates by mid-January and begin campaigning 16 days before polling day. Competition among the candidates is expected to intensify in the coming days.", "time": "30 мин", "timeEn": "30 min", "title": "УИХ-ын гишүүн С.Амарсайхан Ерөнхийлөгчийн сонгуульд нэр дэвшихээ мэдэгдлээ", "titleEn": "MP S. Amarsaihan announces he will run for president"},
  {"cat": "ulstur", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788752202%29.jpg?width=760", "text": "УИХ-ын дарга асан З.Энхболд Ерөнхийлөгч асан У.Хүрэлсүх өөрийг нь заналхийлсэн гэж мэдэгдэж, энэ асуудлаар цагдаа, шүүхэд хандахаа илэрхийлэв. Түүний мэдэгдэл нийгмийн сүлжээнд өргөн тархаж, олон нийтийн анхаарлыг татсан байна.\nЗ.Энхболдын ярьснаар тэрбээр арваннэгдүгээр сарын 25-нд нийтэлсэн гурван богино бичлэгтээ дургүйцсэн Ерөнхийлөгч асан У.Хүрэлсүх арваннэгдүгээр сарын 26-ны шөнө, шөнө дундын дараа түүн рүү утасдаж, утсаа аваагүйд нь заналхийлсэн мессеж илгээсэн аж.\nУ.Хүрэлсүх арваннэгдүгээр сарын 19-нд Ерөнхийлөгчийн албан тушаалаасаа өөрийн хүсэлтээр чөлөөлөгдсөн бөгөөд түүний эргэн тойрон дахь улс төрийн маргаан одоо ч үргэлжилж байна. Ерөнхийлөгчийн ээлжит бус сонгуулийн тов, нэр дэвшигчдийн асуудал олон нийтийн хэлэлцүүлгийн гол сэдэв болоод байна.\nЗ.Энхболдын мэдэгдлийн дараа холбогдох байгууллагууд хэрхэн хандаж, шалгалт явуулах эсэх нь одоогоор тодорхойгүй байна. Энэ хэрэг Ерөнхийлөгчийн сонгуулийн өмнөх улс төрийн уур амьсгалд нөлөөлж магадгүй гэж ажиглагчид үзэж байна.", "textEn": "Former Parliament Speaker Z. Enkhbold has said former President U. Khurelsukh threatened him and that he will take the matter to the police and the courts. His statement spread widely on social media and drew strong public attention.\nAccording to Enkhbold, Khurelsukh, angered by three short videos Enkhbold posted on November 25, called him late at night on November 26, after midnight, and then sent threatening messages when he did not answer the phone.\nKhurelsukh stepped down as president at his own request on November 19, and the political disputes around him continue. The date of the early presidential election and the question of candidates remain the main topics of public debate.\nIt is not yet clear how the relevant authorities will respond to Enkhbold's statement or whether an investigation will follow. Observers say the case could affect the political atmosphere ahead of the presidential election.", "time": "45 мин", "timeEn": "45 min", "title": "З.Энхболд: Ерөнхийлөгч асан У.Хүрэлсүх намайг заналхийлсэн гэж мэдэгдэж, цагдаа, шүүхэд хандана", "titleEn": "Z. Enkhbold says former president Khurelsukh threatened him and he will go to police and court"},
  {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolia%20Winter%20%28127750833%29.jpeg?width=760", "text": "Арванхоёрдугаар сарын 1-нд ихэнх нутгаар солигдмол үүлтэй, Баян-Өлгий, Ховд, Завхан, Дорнодын зарим сумдын нутгаар 0.0-2.0 мм цас орж, цасан шуурга шуурна гэж Цаг уур, орчны шинжилгээний газраас мэдээллээ. Салхи ихэнх нутгаар баруун хойноос секундэд 7-12 метр, Алтайн салбар уулс болон говийн бүс нутгаар түр зуур секундэд 18-20 метр хүрч ширүүснэ.\nӨдөртөө Дархадын хотгор, Завхан, Заг-Байдраг голын эхээр 17-22 хэм, Алтай, Хангай, Хөвсгөл, Хэнтийн уулархаг нутаг, Хүрэнбэлчир орчим, Идэр, Тэс, Эг, Үүр, Орхон, Хараа, Ерөө, Туул, Тэрэлж голын хөндийгөөр 13-18 хэм хүйтэн байна. Говийн бүс нутгийн баруун өмнөд хэсгээр 2 хэм дулаан, 3 хэм хүйтэн байх төлөвтэй.\nУлаанбаатар хот орчмоор үүлэрхэг, цас орохгүй. Салхи баруун өмнөөс баруун хойш эргэж секундэд 5-10 метр байна. Өдөртөө 9-11 хэм хүйтэн байх бөгөөд шөнөдөө Яармаг-Сонгины орчмоор 20-22 хэм, бусад хэсгээр 15-17 хэм хүйтэрнэ.\nАрванхоёрдугаар сарын 1-5-нд ч хүйтэн хэвээр байх бөгөөд Дархадын хотгор орчмоор шөнөдөө 30-35 хэм хүрч хүйтэрнэ. Малчид, иргэд, тээвэрчдийг цаг агаарын сэрэмжлүүлгийг дагаж, зам даваа хаагдах, халтиргаа гулгаа үүсэх эрсдэлд анхааралтай байхыг мэргэжилтнүүд зөвлөж байна.", "textEn": "On December 1, most of Mongolia will see variable cloud, with 0.0-2.0 mm of snow and blizzards in parts of Bayan-Ulgii, Khovd, Zavkhan and Dornod, the National Agency for Meteorology and Environmental Monitoring said. Wind will reach 7-12 metres per second from the northwest across most of the country, briefly strengthening to 18-20 metres per second in the Altai ranges and the Gobi region.\nDaytime temperatures will be minus 17 to 22 degrees in the Darkhad depression and the sources of the Zavkhan and Zag-Baidrag rivers, and minus 13 to 18 in the Altai, Khangai, Khuvsgul and Khentii mountains, around Khurenbelchir and the Ider, Tes, Eg, Uur, Orkhon, Kharaa, Eruu, Tuul and Terelj valleys. In the southwestern Gobi it will be between plus 2 and minus 3 degrees.\nAround Ulaanbaatar it will be cloudy with no snow, and wind from the southwest turning northwest at 5-10 metres per second. Daytime temperatures will be minus 9 to 11 degrees, with night temperatures of minus 20 to 22 in Yarmag and Songino and minus 15 to 17 elsewhere.\nIt will stay cold on December 1-5, with night temperatures reaching minus 30 to 35 in the Darkhad depression. Experts advise herders, residents and drivers to follow weather warnings and watch for closed mountain passes and icy roads.", "time": "1 цаг", "timeEn": "1 hour", "title": "Ихэнх нутгаар цасан шуурга шуурч, Дархадын хотгорт шөнөдөө 35 хэм хүрч хүйтрэх төлөвтэй", "titleEn": "Blizzards expected across much of Mongolia as Darkhad depression drops toward minus 35 at night"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Dairy%20products%20stall%20at%20San%20Camilo%20Market%20in%20Arequipa.jpg?width=760", "text": "Төв цэнгэлдэх хүрээлэнд үргэлжилж буй “Өвлийн идэш-2026” нэгдсэн арга хэмжээний өргөтгөсөн худалдааг 12 дугаар сарын 2 хүртэл сунгав. Ерөнхий сайд Н.Учрал, Хүнс, хөдөө аж ахуй, хөнгөн үйлдвэрийн сайд Ц.Идэрбат нар худалдааны явцтай танилцсан байна.\nӨргөтгөсөн худалдааны эхний гурван өдөр 169 тонн мах, 14 тонн цагаан идээ, жимс жимсгэнэ буюу нийт 6.5 тэрбум төгрөгийн борлуулалт хийжээ. Өнөөдөр 20 аймгийн аж ахуйн нэгж, малчид өргөтгөсөн худалдаанд оролцож, 53 автомашин, 25 асарт мах, цагаан идээ, бусад бүтээгдэхүүнийг дундын зуучлалгүйгээр шууд худалдан борлуулж байна.\nХХААХҮ-ийн сайд Ц.Идэрбат мах, цагаан идээгээ худалдан борлуулж буй малчид болон худалдан авагчидтай уулзаж, тэдний санал, хүсэлтийг сонссоны үндсэн дээр худалдааг сунгахаар шийдвэрлэсэн байна. Иргэдийн худалдан авалт сүүлийн өдрүүдэд нэмэгдэж, цагаан идээний нэг асар дунджаар 15 сая төгрөгийн бараа, бүтээгдэхүүн борлуулаад байгаа аж.\nМөн ирэх 2027 оны нэгдүгээр сарын 10-нд Цагаан сар угтсан мах, цагаан идээний өргөтгөсөн худалдааг Төв цэнгэлдэх хүрээлэнд дахин зохион байгуулахаар боллоо. Иргэд өвлийн идшээ бэлтгэх боломжтой хэвээр байна.", "textEn": "The expanded fair of the Winter Food-2026 campaign at the Central Stadium has been extended until December 2. Prime Minister N. Uchral and Minister of Food, Agriculture and Light Industry Ts. Iderbat reviewed how the fair is going.\nIn the first three days of the expanded fair, 169 tonnes of meat and 14 tonnes of dairy products, fruit and berries were sold, worth a total of 6.5 billion tugrik. Today, businesses and herders from 20 provinces are taking part, selling meat, dairy and other products directly, without middlemen, from 53 vehicles and 25 pavilions.\nMinister Iderbat met herders selling meat and dairy and the buyers, and decided to extend the fair after hearing their views and requests. Citizens' purchases have grown in recent days, with one dairy pavilion selling an average of 15 million tugrik worth of goods.\nAn expanded fair of meat and dairy products ahead of Tsagaan Sar will also be held again at the Central Stadium on January 10, 2027. Citizens can still stock up on winter food.", "time": "1 цаг", "timeEn": "1 hour", "title": "“Өвлийн идэш-2026” өргөтгөсөн худалдааг 12 дугаар сарын 2 хүртэл сунгав", "titleEn": "'Winter Food-2026' expanded fair extended until December 2"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Grand%20Kremlin%20Palace%20in%20summer%20sunset%20light%202025-8.jpg?width=760", "text": "Орост ажилд орох хуурамч зарын араар Монгол иргэдийг Украины дайнд оролцож буй Оросын зэвсэгт хүчинд элсүүлж байгаа тохиолдол нэмэгдэж байна гэж албаныхан анхаарууллаа. Есдүгээр сараас хойш нийгмийн сүлжээгээр 61-108 сая төгрөгийн цалин амласан зарууд тархаж байгаа аж.\nЦагдаагийн байгууллагад энэ асуудлаар хоёр гомдол ирсэн бөгөөд шалгалтын ажил үргэлжилж байна. Баримт шалгагчид арваннэгдүгээр сарын 12-нд нийтлэгдсэн, сард 5,000 еврогийн цалин амласан хүргэлтийн ажлын зарыг мөн хуурамч болохыг тогтоожээ.\nХуурамч зарууд нь ихэвчлэн өндөр цалин, хялбар нөхцөл амлаж, иргэдийг гадаадад ажиллах хүсэлд нь тулгуурлан татдаг байна. Иргэд ажлын байрны саналыг сайтар нягталж, албан ёсны сувгаар баталгаажуулахгүйгээр гадаад руу явахгүй байхыг албаныхан зөвлөж байна.\nГадаадад ажиллахыг хүсэгчид хөдөлмөр эрхлэлтийн албан ёсны байгууллага, Элчин сайдын яамдтай холбогдож мэдээллээ шалгах нь эрсдэлээс сэргийлэх хамгийн найдвартай арга гэж мэргэжилтнүүд онцолж байна.", "textEn": "Officials have warned of a growing number of cases in which Mongolian citizens are being recruited into Russia's armed forces, fighting in the war in Ukraine, through fake job advertisements for work in Russia. Since September, ads promising salaries of 61-108 million tugrik have been circulating on social media.\nPolice have received two complaints on the issue, and investigations are under way. Fact-checkers also found that a delivery-job ad posted on November 12 promising 5,000 euros a month was fake.\nThe fake ads typically promise high pay and easy conditions, preying on people's wish to work abroad. Officials advise citizens to check any job offer carefully and not to travel abroad without verifying it through official channels.\nExperts stress that the safest way to avoid the risk is for people seeking work abroad to contact official employment bodies and embassies to verify the information.", "time": "2 цаг", "timeEn": "2 hours", "title": "Хуурамч ажлын зарын араар иргэдийг Оросын армид элсүүлж байна гэж албаныхан анхаарууллаа", "titleEn": "Officials warn fake job ads are luring citizens into Russia's armed forces"},
  {"cat": "edzasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20front%20side%20of%20the%20banknote%201000%20tugrik%20Mongolia%202020.jpg?width=760", "text": "Аж ахуйн нэгжийн орлогын албан татварын 90 хувийн хөнгөлөлт эдлэх татвар ногдох орлогын дээд хэмжээ 2027 оны нэгдүгээр сарын 1-нээс 1.5 тэрбум төгрөгөөс 2.5 тэрбум төгрөг болж нэмэгдэнэ. Энэ тухай мэдээлэл өнгөрсөн долоо хоногт нийтлэгдсэн байна.\nМөн 2027 оноос аж ахуйн нэгжийн орлогын албан татвар гурван шатлалтай болох бөгөөд татварын тогтолцоонд өөрчлөлт орно. Шинэчлэл нь жижиг, дунд үйлдвэрлэл эрхлэгчдийг дэмжих, татварын дарамтыг орлогын хэмжээнд тохируулан ялгавартай тогтоох зорилготой гэж үзэж байна.\nТатварын хөнгөлөлтийн дээд хэмжээ нэмэгдсэнээр илүү олон аж ахуйн нэгж хөнгөлөлтөд хамрагдах боломжтой болж, бизнес эрхлэгчдийн зардал буурах төлөвтэй байна. Энэ нь ажлын байр нэмэгдүүлэх, хөрөнгө оруулалтыг дэмжихэд эерэг нөлөө үзүүлнэ гэж эдийн засагчид үзэж байна.\n2027 оны төсөв, татварын өөрчлөлтүүд УИХ-аар хэлэлцэгдэж батлагдсан бөгөөд шинэ журам оны эхнээс хэрэгжиж эхэлнэ. Аж ахуйн нэгжүүд өөрчлөлтөд бэлтгэж, татварын тооцооллоо шинэчлэн үзэх шаардлагатай болж байна.", "textEn": "The taxable-income ceiling for the 90 percent corporate income tax relief will rise from 1.5 billion to 2.5 billion tugrik on January 1, 2027, according to information published last week.\nFrom 2027, corporate income tax will also have three tiers, changing the tax system. The reform is seen as aimed at supporting small and medium-sized businesses and setting the tax burden in line with income levels.\nRaising the relief ceiling will let more businesses qualify for the relief and should lower their costs. Economists say this will have a positive effect on job creation and investment.\nThe 2027 budget and tax changes have been debated and adopted by parliament, and the new rules take effect at the start of the year. Businesses need to prepare for the changes and review their tax calculations.", "time": "2 цаг", "timeEn": "2 hours", "title": "Татварын хөнгөлөлтийн дээд хэмжээ 2.5 тэрбум төгрөг болж, 2027 оноос аж ахуйн нэгжийн татвар гурван шатлалтай болно", "titleEn": "Tax relief ceiling rises to 2.5 billion tugrik as three-tier corporate tax starts in 2027"},
  {"cat": "edzasag", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20elderly%20society.jpg?width=760", "text": "Тэтгэвэр тогтоох журам 2027 оны нэгдүгээр сарын 1-нээс үе шаттайгаар өөрчлөгдөж, тэтгэврийг тооцохдоо харгалзах цалингийн дундаж хугацаа уртасна. 2027, 2028 онд таван жилийн, 2029 оноос жил бүр нэг жилээр нэмж, 2033 онд 10 жилийн дундаж цалингаар тооцдог болно.\n2026 оны арваннэгдүгээр сарын 1-нээс олгож эхэлсэн суурь тэтгэвэр 2027 онд ч үргэлжилж, сард 100,000-300,000 төгрөг олгогдоно. Мөн 2027 оны төсвөөр нийгмийн даатгалын болон цэргийн тэтгэврийг нэгдүгээр сарын 1-нээс 10 хувиар нэмэгдүүлэхээр тусгажээ.\nТэтгэврээ нэрлэсэн дансны аргаар тооцуулах хүсэлтийг 2026 оны арванхоёрдугаар сарын 31-нийг хүртэл хүлээн авч байгаа аж. Иргэд энэ хугацаанд багтаж хүсэлтээ гаргах боломжтой байна.\nТэтгэврийн тогтолцооны өөрчлөлт нь урт хугацаанд тогтвортой, шударга байх зорилготой бөгөөд иргэдийн тэтгэврийн орлогыг амьжиргааны өртөгтэй уялдуулан нэмэгдүүлэхэд чиглэж байна гэж албаныхан тайлбарлаж байна.", "textEn": "Pension rules will change in stages from January 1, 2027, with the average salary period used to calculate pensions getting longer. Pensions will be based on a five-year average in 2027 and 2028, rising by one year annually from 2029 until reaching a 10-year average in 2033.\nThe base pension, paid since November 1, 2026, continues in 2027 at 100,000-300,000 tugrik a month. The 2027 budget also raises social insurance and military pensions by 10 percent from January 1.\nRequests to calculate pensions by the named-account method are being accepted until December 31, 2026, and citizens can still submit their requests within that period.\nOfficials say the changes aim to make the pension system stable and fair over the long term and to raise pensioners' incomes in line with the cost of living.", "time": "3 цаг", "timeEn": "3 hours", "title": "Тэтгэврийг 2033 он гэхэд 10 жилийн дундаж цалингаар тооцдог болж, 2027 оноос 10 хувиар нэмнэ", "titleEn": "Pensions to be calculated on 10-year average salary by 2033, with 10 percent rise from 2027"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%2C%20Madrid%2C%20Spain.jpg?width=760", "text": "Испанид арваннэгдүгээр сарын 29-нд болсон ээлжит бус парламентын сонгуульд консерватив Ардын нам 132, хэт барууны Vox нам 52 суудал авч, нийлээд 184 суудлаар үнэмлэхүй олонх бүрдүүллээ. Социалист нам 116 суудал авч хоёрдугаарт орсон байна. Санал өгөлт 79.1 хувьд хүрч, түүхэн дээд хэмжээнд хүрсэн юм.\nЕрөнхий сайд Педро Санчес ялагдлаа хүлээн зөвшөөрч, Ардын намын дарга Альберто Нуньес Фейхоод утсаар баяр хүргэснээ мэдэгдэв. Тэрбээр сонгуулийн шөнө “энэ бол манай улсын хувьд гунигтай шөнө” гэж хэлж, үр дүнг ямар ч эргэлзээгүйгээр хүлээн зөвшөөрч байгаагаа илэрхийлсэн юм.\nДаваа гарагт болсон хэвлэлийн бага хурлаар Санчес Социалист намын даргын албан тушаалаасаа огцорч байгаагаа зарлаж, парламентын суудлаа ч авахгүй гэж мэдэгдэв. Тэрбээр намдаа “шинэ эхлэл” хэрэгтэй гэж үзэж байгаагаа тайлбарлав. Санчес 2018 оноос хойш найман жил Ерөнхий сайдаар ажилласан юм.\nСонгуулийн дүн нь Франкогийн дарангуйллын дараа хэт барууны хүчин үндэсний засгийн газарт анх удаа орох нөхцөлийг бүрдүүлж байна. Vox 2023 оны 33 суудлаасаа 52 болж нэмэгдсэн нь сонгуулийн хамгийн том ялагч болсон бөгөөд шинэ парламент арванхоёрдугаар сарын 23-нд хуралдаж, засгийн газар байгуулах үйл явц эхэлнэ. Орон сууцны үнэ, амьжиргааны өртөг сонгогчдын шийдвэрт голлон нөлөөлсөн гэж үзэж байна.", "textEn": "In Spain's snap general election on November 29, the conservative People's Party won 132 seats and the far-right Vox won 52, giving them a combined absolute majority of 184 seats. The Socialist Party came second with 116 seats. Turnout reached 79.1 percent, a historic high.\nPrime Minister Pedro Sanchez conceded defeat and said he had called People's Party leader Alberto Nunez Feijoo to congratulate him. On election night he called it a sad night for the country and said he accepted the result without any equivocation.\nAt a press conference on Monday, Sanchez announced his resignation as leader of the Socialist Party and said he would not take up his parliamentary seat either, explaining that the party needed a fresh start. Sanchez had served as prime minister for eight years since 2018.\nThe result paves the way for the far right to enter national government for the first time since the end of the Franco dictatorship. Vox, up from 33 seats in 2023 to 52, was the night's big winner, and the new parliament will convene on December 23 before the process of forming a government begins. Housing prices and the cost of living were seen as the issues that most influenced voters.", "time": "3 цаг", "timeEn": "3 hours", "title": "Испанид баруун хүчин ялалт байгуулж, Санчес социалист намын даргын албан тушаалаасаа огцорлоо", "titleEn": "Spain's right wins election as Sanchez quits as Socialist leader"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oil%20tanker%2C%20gas%20tanker%20in%20the%20high%20sea%20Refinery%20Industry%20cargo%20ship%20%2852848038105%29.jpg?width=760", "text": "Ираны Гадаад хэргийн сайд Аббас Арагчи АНУ-ын шаардлагад нийцвэл Хормузын хоолойг хоёр хоногийн дотор нээх тухай Тегераны санал ширээн дээр хэвээр байна гэж мэдэгдлээ. Тэрбээр ням гарагт сэтгүүлчдэд хэлэхдээ АНУ-тай хийх хэлэлцээнд шинэ ахиц гараагүй гэж нэмж хэлсэн байна.\nИраны шаардлагуудад АНУ-ын Ираны боомтуудын эсрэг тогтоосон тэнгисийн хоригийг цуцлах, хориг арга хэмжээг бууруулах, царцаагдсан хөрөнгийг чөлөөлөх, бүх фронтод дайсагнал зогсоох, дайн дууссан тухай албан ёсоор зарлах зэрэг багтаж байна. Тегеран энэ төлөвлөгөөгөө тэнцвэртэй, үндэслэлтэй гэж үзэж байна.\nҮүний зэрэгцээ Ираны Исламын хувьсгалт гвардийн мэдээлснээр Хормузын хоолойд гурав дахь нефть тээвэрлэгч танкер тэнгисийн минд өртөж, гал гарсан байна. Энэ сард нийт 17 танкер халдлагад өртөөд байгаа бөгөөд халдлагын улмаас Брент маркийн нефтийн үнэ баррель тутамд 97.71 ам.долларт хүрч өсжээ.\nХормузын хоолой нь дэлхийн нефтийн тээврийн хамгийн чухал сувгуудын нэг бөгөөд Дохад болж буй АНУ-Ираны шууд бус хэлэлцээ тохиролцоонд хүрч чадаагүй байна. Хоолой нээгдэх эсэх нь АНУ Ираны шаардлагыг биелүүлэхээс хамаарна гэж Тегеран мэдэгдэж байна.", "textEn": "Iranian Foreign Minister Abbas Araghchi has said Tehran's offer to reopen the Strait of Hormuz within two days if the United States meets its demands remains on the table. Speaking to reporters on Sunday, he added that there had been no new developments in talks with the US.\nIran's demands include lifting the US naval blockade of Iranian ports, easing sanctions, releasing frozen Iranian funds, ending hostilities on all fronts and formally declaring the war over. Tehran describes the plan as balanced and reasonable.\nAt the same time, Iran's Islamic Revolutionary Guard Corps said a third oil tanker had caught fire in the Strait of Hormuz after hitting a sea mine. A total of 17 tankers have been attacked this month, and the attacks have pushed Brent crude to 97.71 US dollars a barrel.\nThe Strait of Hormuz is one of the world's most important oil shipping routes, and indirect US-Iran talks in Doha have failed to reach an agreement. Tehran says whether the strait reopens depends on Washington meeting Iran's demands.", "time": "4 цаг", "timeEn": "4 hours", "title": "Иран Хормузын хоолойг хоёр хоногт нээх саналаа ширээн дээр хэвээр гэж мэдэгдэв", "titleEn": "Iran says two-day proposal to reopen Strait of Hormuz remains on the table"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Vladimir%20Putin%20and%20Kim%20Jong-un%20%282024-06-19%29%2006.jpg?width=760", "text": "БНАСАУ-ын удирдагч Ким Жон Ун БНХАУ-ын дарга Ши Жиньпиний урилгаар Хятадад төрийн айлчлал хийнэ гэж хоёр улс арваннэгдүгээр сарын 30-нд албан ёсоор зарлалаа. Энэ нь Ким Жон Уны анхны төрийн айлчлал бөгөөд БНАСАУ-ын удирдагчийн 1982 онд Ким Ир Сен айлчилснаас хойших анхны төрийн айлчлал болж байна.\nӨмнөд Солонгосын тагнуулын байгууллагын мэдээлснээр Ким Жон Ун арваннэгдүгээр сарын 30-ны үдээс хойш Пхеньянаас тусгай галт тэргээр хөдөлж, арванхоёрдугаар сарын 1-ний үүрээр Хятадын Дандун хотоор дамжин Бээжинд хүрч, дээд хэмжээний уулзалт хийсний дараа арванхоёрдугаар сарын 3-нд эх орондоо буцах төлөвтэй байна.\nШи Жиньпинь Ким Жон Уныг угтах ёслол, хэлэлцээ, хүлээн авалт зохион байгуулна гэж Хятадын Гадаад хэргийн яам мэдэгдэв. Хэлэлцээний гол сэдэв нь эдийн засгийн хамтын ажиллагааг өргөжүүлэх, АНУ-тай хийх яриа хэлэлцээний өмнө байр сууриа уялдуулах явдал гэж үзэж байна.\nАйлчлал нь АНУ, Хятад, Оросын гурван талт дээд хэмжээний уулзалтын дараа, арванхоёрдугаар сарын дунд Майамид болох “Их 20”-ийн дээд хэмжээний уулзалтын өмнө болж байгаа нь онцгой анхаарал татаж байна. Энэ жил БНАСАУ-Хятадын найрамдлын гэрээний 65 жилийн ой тохиож байгаа юм.", "textEn": "North Korean leader Kim Jong Un will pay a state visit to China at the invitation of Chinese President Xi Jinping, the two countries officially announced on November 30. It is Kim's first state visit and the first state visit by a North Korean leader since Kim Il Sung visited in 1982.\nAccording to South Korea's intelligence service, Kim left Pyongyang by special train on the afternoon of November 30, will pass through the Chinese city of Dandong early on December 1, hold a summit in Beijing, and return home on December 3.\nChina's Foreign Ministry said Xi will host a welcome ceremony, talks and a banquet for Kim. The main topics are expected to be expanding economic cooperation and coordinating positions ahead of talks with the United States.\nThe visit comes after a trilateral summit of the United States, China and Russia and ahead of the G20 summit in Miami in mid-December, drawing particular attention. This year also marks the 65th anniversary of the North Korea-China friendship treaty.", "time": "4 цаг", "timeEn": "4 hours", "title": "Ким Жон Ун Хятадад төрийн айлчлал хийнэ: Бээжин дэх дээд хэмжээний уулзалт 12 дугаар сарын 1-нд болно", "titleEn": "Kim Jong Un to make state visit to China with Beijing summit on December 1"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Taungthaman%2C%20Tree%2C%20Amarapura%2C%20Mandalay%2C%20Myanmar.jpg?width=760", "text": "Мьянмарын Мандалаи хотын ойролцоо ахлах ангийн сурагчид, багш нарыг тээвэрлэж явсан автобус уулын замаас гарч жалга руу унаж, 24 хүн амиа алдаж, 14 хүн бэртжээ. Осол арваннэгдүгээр сарын 29-ний орой, орон нутгийн цагаар 19:50 цагт болсон байна.\nАвтобус нь Мандалайн “Шве Кант Кав” хувийн ахлах сургуулийнх байсан бөгөөд 38 хүн зорчиж явжээ. Тэд Пин У Лвин амралтын хотоос Буддын шашны ёслолд оролцоод буцаж явахдаа Мандалаи хотоос зүүн өмнө зүгт 18 км зайд, Пин У Лвин-Мандалайн уулын замын эргэлт дээр замаасаа гарсан байна.\nАмиа алдсан хүмүүсийн дунд 10 сурагч, гурван багш, сургуулийн дэд захирал, жолооч, гал тогооны есөн ажилтан байгаа гэж орон нутгийн хэвлэл мэдээлжээ. Бэртсэн 14 хүний долоо нь хүнд байдалтай байгаа бөгөөд амь үрэгдэгсдийн ихэнх нь 16-18 насны сурагчид байв.\nМьянмарын гал түймрийн алба аврах ажиллагааг удирдаж, амьд үлдсэн хүмүүс болон амиа алдагсдын цогцсыг Мандалаи, Пин У Лвин хотын эмнэлгүүдэд хүргэсэн байна. Аврагчид шөнийн цагаар гэрлэн дохиогоор жалганы ёроолд унасан автобусыг шалгаж, зорчигчдыг гаргажээ.", "textEn": "A bus carrying high school students and teachers veered off a mountain road and plunged into a ravine near Mandalay in Myanmar, killing 24 people and injuring 14. The crash happened on the evening of November 29 at 7:50 p.m. local time.\nThe bus belonged to the Shwe Kant Kaw Private High School in Mandalay and was carrying 38 people. The group was returning from a Buddhist ceremony in the resort town of Pyin Oo Lwin when the bus left the road at a bend on the Pyin Oo Lwin-Mandalay hill road, about 18 km southeast of Mandalay.\nThose killed included 10 students, three teachers, a deputy headmaster, a driver and nine kitchen staff, local media reported. Seven of the 14 injured are in critical condition, and most of those who died were students aged 16 to 18.\nMyanmar's Fire Services Department led the rescue operation, taking survivors and the bodies of those who died to hospitals in Mandalay and Pyin Oo Lwin. Rescuers used headlamps through the night to search the bus, which lay upside down at the bottom of the ravine.", "time": "5 цаг", "timeEn": "5 hours", "title": "Мьянмарт сурагчдын автобус жалга руу унаж, 24 хүн амиа алдлаа", "titleEn": "School bus plunges into ravine in Myanmar, killing 24"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Damage%20in%20Gaza%20Strip%20during%20the%20October%202023%20-%2029.jpg?width=760", "text": "Израилийн аюулгүй байдлын танхим ням гарагт АНУ-ын дэмжлэгтэй Олон улсын тогтворжуулах хүчний (ISF) анхны туршилтын ээлжийг Газа руу оруулахыг зөвшөөрлөө. Хүчний цорын ганц үүрэг нь Хамасыг зэвсэггүй болгох явдал гэж Израилийн Гадаад хэргийн яам мэдэгдэв.\nТогтворжуулах хүч нь 2025 оны аравдугаар сард АНУ-ын зуучлалаар байгуулсан гал зогсоох тохиролцооны хэсэг бөгөөд НҮБ-ын Аюулгүй байдлын зөвлөлийн 2803 дугаар тогтоолоор баталгаажсан юм. АНУ-ын хошууч генерал Жаспер Жефферс хүчний командлагчаар томилогдсон бөгөөд эцэстээ 20,000 гадаадын цэрэг, 12,000 Палестины цагдаа ажиллах төлөвтэй байна.\nЭхний ээлжинд Марокко, Уганда зэрэг орнуудаас 200 орчим цэрэг ирж, гал зогсоох шугамын дагуу байрлаж, Хамасаас зэвсэг хураах ажилд туслах төлөвтэй байна. Бурунди, Косово, Албани зэрэг орнууд ч цэрэг илгээхээр төлөвлөж байгаа бөгөөд байршуулалт нэгдүгээр сард эхэлж магадгүй гэж эх сурвалжууд мэдээлж байна.\nИзраил долдугаар сард хүчнийг оруулахыг анх зөвшөөрсөн ч Ерөнхий сайд Бенжамин Нетаньяку хэт барууны сайд нарын дарамтаар шийдвэрээ цуцалсан билээ. АНУ-ын дарамт шахалтын дараа шийдвэр гарсан бөгөөд “Энх тайвны зөвлөл” үүнийг эргэлтийн цэг гэж нэрлэжээ. Хамас гал зогсоох үүрэг амлалтаа дахин нотолсон байна.", "textEn": "Israel's security cabinet on Sunday approved the entry of an initial pilot contingent of the US-backed International Stabilization Force (ISF) into Gaza. The force's one defined mission is disarming Hamas, Israel's Foreign Ministry said.\nThe stabilization force is part of the ceasefire brokered by the United States in October 2025 and was authorised by UN Security Council Resolution 2803. US Major-General Jasper Jeffers has been appointed as its commander, and it is ultimately expected to comprise 20,000 foreign troops and 12,000 Palestinian police.\nThe first contingent is expected to include about 200 troops from countries such as Morocco and Uganda, who will deploy along the ceasefire line and help collect weapons from Hamas. Burundi, Kosovo and Albania are also expected to send forces, with deployment possibly starting in January, sources said.\nIsrael first approved the force's entry in July, but Prime Minister Benjamin Netanyahu withdrew the decision under pressure from far-right ministers. The decision followed US pressure, and the Board of Peace called it a turning point. Hamas has reaffirmed its commitment to the ceasefire.", "time": "5 цаг", "timeEn": "5 hours", "title": "Израил Газад олон улсын тогтворжуулах хүчний анхны ээлжийг оруулахыг зөвшөөрөв", "titleEn": "Israel approves first deployment of international stabilization force in Gaza"},
  {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Taekwondo%20tournament.jpg?width=760", "text": "Олон улсын шүүгч Н.Эрдэнэбаатар Дэлхийн таеквондогийн холбооны 2026 оны “Шилдэг эрэгтэй шүүгч”-ээр тодорлоо. Шагналыг Казахстаны Астана хотод болсон пара таеквондогийн гранпригийн финалын үеэр зохион байгуулсан “World Taekwondo Gala Awards-2026” ёслолын үеэр гардуулсан байна.\nДэлхийн таеквондогийн холбоонд бүртгэлтэй, идэвхтэй ажиллаж буй нийт 169 олон улсын шүүгчээс Н.Эрдэнэбаатарыг онцгойлон шалгаруулсан нь Монголын таеквондогийн шүүгчдийн мэргэжлийн ур чадвар, олон улсын нэр хүндийг илтгэсэн бахархам амжилт гэж үзэж байна.\nТэрбээр 1994 оноос таеквондогийн спортоор хичээллэж, улсын аваргаар 14 удаа тодорч, Зүүн Азийн наадмаас мөнгөн медаль хүртсэн тамирчин байв. 2007, 2009, 2011 оны дэлхийн аварга, 2008, 2010 оны Азийн аварга шалгаруулах тэмцээнд эх орноо төлөөлөн оролцож байсан бөгөөд 2013 оноос үндэсний шигшээ багийн дасгалжуулагч болжээ.\nТэрбээр пара таеквондогийн үндэсний шигшээ багийг удирдсанаар шавь У.Сүрэнжаваа 2024 онд паралимпын наадмаар Монголын анхны эмэгтэй аварга болгосон байдаг. 2014 оноос олон улсын шүүгчийн замналаа эхлүүлэн 2026 онд “Rome Grand Prix”, “Айчи-Нагоя 2026” Азийн наадамд шүүгчээр ажилласан бөгөөд 2022 онд МҮОХ-ны “Бөртэ чоно” наадмын оны шилдэг шүүгчээр шалгарч байжээ.", "textEn": "International referee N. Erdenebaatar has been named the World Taekwondo Federation's Best Male Referee of 2026. The award was presented at the World Taekwondo Gala Awards 2026 ceremony held during the Para Taekwondo Grand Prix final in Astana, Kazakhstan.\nErdenebaatar was singled out from 169 active international referees registered with the World Taekwondo Federation, an achievement seen as proof of the professionalism and international standing of Mongolia's taekwondo referees.\nHe has practised taekwondo since 1994, was national champion 14 times and won a silver medal at the East Asian Games. He represented Mongolia at the World Championships in 2007, 2009 and 2011 and the Asian Championships in 2008 and 2010, and became a national team coach in 2013.\nAs coach of the national para taekwondo team, he guided his student U. Surenjav to become Mongolia's first female Paralympic champion in 2024. He began his international refereeing career in 2014, officiated at the Rome Grand Prix and the Aichi-Nagoya 2026 Asian Games this year, and was named the Mongolian Olympic Committee's Burte Chono referee of the year in 2022.", "time": "6 цаг", "timeEn": "6 hours", "title": "Н.Эрдэнэбаатар Дэлхийн таеквондогийн холбооны 2026 оны шилдэг эрэгтэй шүүгчээр тодорлоо", "titleEn": "N. Erdenebaatar named World Taekwondo's Best Male Referee of 2026"},
  {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Wrestling.jpg?width=760", "text": "Монголын үндэсний бөхийн холбооноос аймаг, сумын цолтой бөхчүүдийн ур чадвар, барилдааны түвшнийг дээшлүүлэх зорилгоор зохион байгуулдаг “Мөнгөн цом”-ын төлөөх багийн цуврал барилдаан ирэх сард эхэлнэ. Барилдаанд 21 баг бүсчлэн хуваагдан тойргийн журмаар барилдах юм.\nБүсийн хуваарийн дагуу Алтайн бүсэд Баян-Өлгий, Говь-Алтай, Ховд, баруун бүсэд Баянхонгор, Завхан, Увс, говийн бүсэд Говьсүмбэр, Дорноговь, Дундговь, Өмнөговь, зүүн бүсэд Дорнод, Сүхбаатар, Хэнтий аймгуудын багууд багтжээ. Төвийн бүсэд Дархан, Сэлэнгэ, Төв, хангайн бүсэд Архангай, Өвөрхангай, хойд бүсэд Булган, Орхон, Хөвсгөл аймгуудын багийг оруулсан байна.\nБүсийн баг найман бөхтэй байх бөгөөд үндсэн тав, сэлгээнд гурван бөхийг багтаахаар заажээ. Багуудын албан ёсны мэдүүлгийг 2026 оны арванхоёрдугаар сарын 10-ны дотор Монголын Үндэсний Бөхийн Холбоонд бичгээр эсвэл цахимаар ирүүлэх ёстой.\n“Мөнгөн цом”-ын барилдаан арванхоёрдугаар сард эхэлж, 2027 оны нэг, дөрөв, тавдугаар саруудад зохион байгуулж, тэргүүн багийг тодруулах юм байна. Багийн барилдаан нь орон нутгийн бөхчүүдийг дэмжих, бөхийн спортыг бүс нутагт хөгжүүлэхэд чухал ач холбогдолтой гэж үзэж байна.", "textEn": "The Silver Cup team wrestling series, organised by the Mongolian National Wrestling Federation to raise the skills and standard of wrestlers holding aimag and sum titles, will begin next month. Twenty-one teams will compete in regional groups in a round-robin format.\nUnder the regional draw, the Altai group has Bayan-Ulgii, Gobi-Altai and Khovd; the western group has Bayankhongor, Zavkhan and Uvs; the Gobi group has Govisumber, Dornogovi, Dundgovi and Umnugovi; and the eastern group has Dornod, Sukhbaatar and Khentii. The central group has Darkhan, Selenge and Tuv; the Khangai group has Arkhangai and Uvurkhangai; and the northern group has Bulgan, Orkhon and Khuvsgul.\nEach regional team will have eight wrestlers — five in the main line-up and three substitutes. Teams must submit their official entries to the Mongolian National Wrestling Federation in writing or online by December 10, 2026.\nThe Silver Cup will start in December and continue in January, April and May 2027, when the winning team will be decided. Team wrestling is seen as important for supporting local wrestlers and developing the sport in the regions.", "time": "6 цаг", "timeEn": "6 hours", "title": "“Мөнгөн цом”-ын төлөөх багийн барилдаанд 21 баг бүсчлэн өрсөлдөнө", "titleEn": "21 teams to compete in regional groups for the Silver Cup team wrestling"},
  {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sculpture%20Studio%20Stone%20Yard.jpg?width=760", "text": "Соёл, спорт, аялал жуулчлал, залуучуудын яамны үзэсгэлэнгийн танхимд нэрт уран барималч Нямхүүгийн Цогмагнай агсны дурсгалд зориулсан “Цог хийморийн шүтээн” хүндэтгэлийн үзэсгэлэн нээлтээ хийлээ.\nҮзэсгэлэн нь Н.Цогмагнай агсны бүтээлүүдийг нэгтгэн олон нийтэд толилуулж, үндэсний уран баримлын уламжлалыг хойч үедээ өвлүүлэхэд ач холбогдолтой гэж зохион байгуулагчид онцолж байна. Нээлтэд зочид төлөөлөгчид, уран бүтээлчид, яамны албан хаагчид болон Н.Цогмагнай агсны гэр бүл, ах дүү, шавь нар оролцов.\nУран барималч Н.Цогмагнай Монголын уран баримлын хөгжилд үнэтэй хувь нэмэр оруулсан уран бүтээлчдийн нэг бөгөөд түүний бүтээлүүд үндэсний соёл, түүхийн сэдвийг орчин үеийн баримлын хэлээр илэрхийлдэг гэдгээрээ онцлогтой.\nҮзэсгэлэн 2026 оны арваннэгдүгээр сарын 27-ноос арванхоёрдугаар сарын 14-нийг хүртэл үргэлжилнэ. Соёл урлаг сонирхогчид үзэсгэлэнг үзэж, уран барималчийн бүтээлтэй танилцах боломжтой байна.", "textEn": "A memorial exhibition, Shrine of Tsog Khiimori, dedicated to the renowned sculptor Nyamkhuugiin Tsogmagnai has opened at the exhibition hall of the Ministry of Culture, Sports, Tourism and Youth.\nThe organisers say the exhibition, which brings Tsogmagnai's works together for the public, is important for passing on the tradition of national sculpture to future generations. The opening was attended by guests, artists, ministry officials and the sculptor's family, relatives and students.\nSculptor N. Tsogmagnai was one of the artists who made a valuable contribution to the development of Mongolian sculpture, and his works are known for expressing themes of national culture and history in the language of contemporary sculpture.\nThe exhibition runs from November 27 to December 14, 2026, giving art lovers a chance to see the sculptor's works.", "time": "7 цаг", "timeEn": "7 hours", "title": "“Цог хийморийн шүтээн” үзэсгэлэн дэлгэгдлээ", "titleEn": "'Shrine of Tsog Khiimori' exhibition opens"},
  {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shenzhou%2021%20crew%202026%20New%20Year%20Wishes%20aboard%20China%20Space%20Station.png?width=760", "text": "Пакистаны анхны сансрын нисгэгч Мохаммад Зеешан Али Хятадын сансрын хөлгөөр сансарт ниссэн түүхэн аялалаа хийж, эх орондоо эргэн ирлээ. Энэ нь Пакистаны сансрын хөтөлбөрийн түүхэн дэх чухал үйл явдал болж байна.\nАялалын үеэр Пакистаны нисгэгч Хятадын сансрын станцад зочилсон бөгөөд энэ нь хоёр улсын сансрын салбарын хамтын ажиллагааны шинэ шат болж байна. Хятад улс хөгжиж буй орнуудын сансрын нисгэгчдийг өөрийн сансрын станцад хүлээн авах хөтөлбөр хэрэгжүүлж байгаа юм.\nПакистаны хувьд сансарт хүн илгээх нь шинжлэх ухаан, технологийн салбарын хөгжлийг харуулсан бэлгэдэлтэй үйл явдал бөгөөд залуу үеийнхэндээ шинжлэх ухаанд тэмүүлэх урам зориг өгөх зорилготой гэж үзэж байна.\nХятадын сансрын станц нь олон улсын хамтын ажиллагаанд нээлттэй бөгөөд цаашид бусад орны сансрын нисгэгчид ч зочилж, хамтарсан судалгаа, туршилт хийх боломжтой гэж мэдээлж байна.", "textEn": "Pakistan's first astronaut, Mohammad Zeeshan Ali, has completed a historic flight to space aboard a Chinese spacecraft and returned home. It is a landmark event in the history of Pakistan's space programme.\nDuring the flight, the Pakistani astronaut visited China's space station, marking a new stage in space cooperation between the two countries. China runs a programme to host astronauts from developing countries aboard its space station.\nFor Pakistan, sending a person to space is a symbolic event showing the development of its science and technology sector, and is seen as an inspiration for young people to pursue science.\nChina's space station is open to international cooperation, and astronauts from other countries are also expected to visit in future to carry out joint research and experiments, according to reports.", "time": "7 цаг", "timeEn": "7 hours", "title": "Пакистаны анхны сансрын нисгэгч Хятадын сансрын хөлгөөр сансарт нислээ", "titleEn": "Pakistan's first astronaut flies to space aboard Chinese spacecraft"},
  {"cat": "oronnutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Choibalsan%20Airport%20%28cropped%29.jpg?width=760", "region": "dornod", "text": "Дорнод аймагт цасан шуурга шуурч байгаа тул авто тээврийн хөдөлгөөнийг үүрийн 04:00 цагаас эхлэн хаав. Цаг агаарын нөхцөл байдал сайжрах хүртэл тээврийн хөдөлгөөнийг хязгаарлах шийдвэр гаргасан байна.\nӨнгөрсөн хоногт Дорнод аймгийн 10 суманд 7 мм цас орсон бөгөөд аймгийн ихэнх нутгаар цасан шуурга үргэлжилж байна. Салхи секундэд 7-12 метр хүрч, зарим газраа түр зуур ширүүсч байгаа аж.\nОнцгой байдлын байгууллага иргэд, тээвэрчдийг хол замд гарахгүй байх, цаг агаарын сэрэмжлүүлгийг дагахыг анхаарууллаа. Зам даваа хаагдах, халтиргаа гулгаа үүсэх эрсдэл өндөр байгаа тул зайлшгүй шаардлагагүй бол зорчихгүй байхыг зөвлөж байна.\nЦаг уур, орчны шинжилгээний газрын мэдээлснээр Дорнод, Төв, Хэнтий, Сүхбаатар аймгийн нутгаар цасан шуурга шуурах төлөвтэй байгаа бөгөөд хүйтний эрч цаашид чангарна гэж таамаглаж байна.", "textEn": "Road traffic in Dornod Province has been closed from 04:00 because of a snowstorm. The decision to restrict traffic will stand until weather conditions improve.\nIn the past day, 7 mm of snow fell in 10 sums of Dornod Province, and blizzards continue across most of the province. Wind is reaching 7-12 metres per second, strengthening briefly in places.\nThe emergency services have warned residents and drivers not to set out on long journeys and to follow weather warnings. With a high risk of closed passes and icy roads, people are advised not to travel unless necessary.\nAccording to the National Agency for Meteorology and Environmental Monitoring, blizzards are expected in Dornod, Tuv, Khentii and Sukhbaatar provinces, and the cold is forecast to intensify further.", "time": "8 цаг", "timeEn": "8 hours", "title": "ДОРНОД: Цасан шуурганы улмаас авто тээврийн хөдөлгөөнийг үүрийн 04:00 цагаас хаав", "titleEn": "DORNOD: Road traffic closed from 04:00 due to blizzard"},
  {"cat": "oronnutag", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Building%20-%20Uliastai%2C%20Zavkhan%20Aimag%2C%20Mongolia.JPG?width=760", "region": "zavkhan", "text": "Завхан аймагт цас орж, үзэгдэх орчин хязгаарлагдаж байгаа тул иргэд, тээвэрчдэд анхааруулга хүргүүллээ. Аймгийн Цаг уур, орчны шинжилгээний газар цаг агаарын нөхцөл байдлыг тогтмол хянаж, сэрэмжлүүлэг гаргаж байна.\nӨнгөрсөн хоногт Завхан аймгийн гурван суманд 0.1 мм цас орсон бөгөөд өнөөдөр ч аймгийн зарим сумдын нутгаар 0.0-2.0 мм цас орж, цасан шуурга шуурна гэж таамаглаж байна. Салхи баруун хойноос секундэд 7-12 метр байна.\nАймгийн цаг уурын байгууллага арванхоёрдугаар сарын цаг агаарын урьдчилсан төлөвийг танилцуулсан бөгөөд сарын эхээр ихэнх нутгаар салхитай, жиндүү хүйтэн байх хэдий ч олон жилийн дунджаас 1-3 хэмээр дулаан байх төлөвтэй байна.\nМалчид, тээвэрчид хол замд гарахын өмнө тухайн чиглэлийн цаг агаарын нарийвчилсан урьдчилсан мэдээ, сэрэмжлүүлгийг тогтмол авч ашиглахыг мэргэжилтнүүд зөвлөж байна. Хур тунадас ахиу орох төлөвтэй тул цасан бүрхүүл нэмэгдэх, малын бэлчээрлэлт хүндрэх эрсдэлтэй байна.", "textEn": "A warning has been issued to residents and drivers in Zavkhan Province as snow is falling and visibility is limited. The provincial meteorology and environmental monitoring department is monitoring conditions and issuing alerts.\nIn the past day, 0.1 mm of snow fell in three sums of Zavkhan, and 0.0-2.0 mm of snow and blizzards are forecast in parts of the province today as well. Wind is from the northwest at 7-12 metres per second.\nThe provincial weather service has also issued its December outlook: although the start of the month will be windy and bitterly cold across most of the province, temperatures are expected to be 1-3 degrees above the long-term average.\nExperts advise herders and drivers to check detailed forecasts and warnings for their route before setting out on long journeys. With above-average precipitation expected, snow cover could deepen and grazing could become harder.", "time": "8 цаг", "timeEn": "8 hours", "title": "ЗАВХАН: Цас орж, үзэгдэх орчин хязгаарлагдахыг анхаарууллав", "titleEn": "ZAVKHAN: Warning issued as snow limits visibility"}
];



function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-01", "items": [{"code": "USD", "mnt": 3610.56, "chg": 1}, {"code": "EUR", "mnt": 3941.29, "chg": -1}, {"code": "JPY", "mnt": 22.62, "chg": -1}, {"code": "CNY", "mnt": 542.68, "chg": 1}, {"code": "KRW", "mnt": 2.72, "chg": 1}, {"code": "RUB", "mnt": 43.84, "chg": -1}, {"code": "GBP", "mnt": 4720.45, "chg": -1}]};
let WEATHER = [
  {"city": "Улаанбаатар", "cityEn": "Ulaanbaatar", "lat": 47.9212, "lon": 106.9186, "tz": "Asia/Ulaanbaatar", "temp": -23, "code": 1},
  {"city": "Токио", "cityEn": "Tokyo", "lat": 35.6762, "lon": 139.6503, "tz": "Asia/Tokyo", "temp": 6, "code": 0},
  {"city": "Сөүл", "cityEn": "Seoul", "lat": 37.5665, "lon": 126.978, "tz": "Asia/Seoul", "temp": 8, "code": 1},
  {"city": "Бээжин", "cityEn": "Beijing", "lat": 39.9042, "lon": 116.4074, "tz": "Asia/Shanghai", "temp": 2, "code": 1},
  {"city": "Москва", "cityEn": "Moscow", "lat": 55.7558, "lon": 37.6173, "tz": "Europe/Moscow", "temp": -6, "code": 3}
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
  {"yt": "1RUjD23gum8", "title": "ОХУ БАТЛАН ХАМГААЛАХ ТӨСВӨӨ ӨНДӨР БАТЛАВ", "titleEn": "Russia approves high defence budget", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "Op6oj-GZPm8", "title": "ТӨРИЙН БАЙГУУЛАЛТЫН БАЙНГЫН ХОРОО ХУРАЛДЛАА", "titleEn": "Standing Committee on State Structure meets", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "9L6rSazcWtQ", "title": "Шинжээчийн цаг: Эдийн засгийн өсөлтийг экспорт, тэр дундаа уул уурхайн салбар голлон тэтгэж байна", "titleEn": "Expert's Hour: Exports, above all mining, drive economic growth", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"},
  {"yt": "KDvFKcJ06Bg", "title": "Тусгай сурвалжилга: ТӨЛӨӨЛӨГЧДИЙН ДАВХАР ДЭЭЛ", "titleEn": "Special report: The double deel of deputies", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"}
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
