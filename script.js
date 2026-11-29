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

// ===== Бодит мэдээнүүд (2026-11-30) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "ulstur", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=1000", "text": "МАН-ын бүлэг Ерөнхийлөгчийн ээлжит бус сонгуулийн товыг энэ долоо хоногт буюу арваннэгдүгээр сарын 30-наас арванхоёрдугаар сарын 4-ний хооронд УИХ-д оруулах төлөвтэй байна. Тов батлагдвал санал хураалт 2027 оны хоёрдугаар сард, Цагаан сарын дараа болох боломжтой гэж үзэж байна. Хуульд зааснаар сонгуулийн товыг санал авах өдрөөс 70-аас доошгүй хоногийн өмнө зарлах ёстой бөгөөд УИХ сонгуулийн нөхцөл байдал үүссэнээс хойш ажлын 20 өдрийн дотор товыг тогтоох ёстой — энэ хугацаа арванхоёрдугаар сарын 18-нд дуусна.\nЕрөнхийлөгч асан У.Хүрэлсүх арваннэгдүгээр сарын 19-нд өөрийн хүсэлтээр албан тушаалаасаа чөлөөлөгдсөн бөгөөд одоо УИХ-ын дарга С.Бямбацогт Ерөнхийлөгчийн үүргийг түр орлон гүйцэтгэж байна. Хуульд зааснаар шинэ Ерөнхийлөгчийн сонгууль дөрвөн сарын дотор болох ёстой ч сонгуулийг хэзээ явуулах талаар намуудын байр суурь зөрж байна.\nХҮН намын дарга Т.Доржханд сонгуулийг 2027 оны зургадугаар сард, хуульд заасан хугацаанд нь явуулахыг шаардаж, иргэний хувиар Үндсэн хуулийн цэцэд хандахаар төлөвлөж байна. Түүний үзэж байгаагаар хоёрдугаар сард санал хураалт явуулбал шинэ Ерөнхийлөгч ердөө дөрвөн сар ажиллах бөгөөд энэ нь Үндсэн хуульд заасан зургаан жилийн бүрэн эрхийн хугацаатай зөрчилдөнө.\nХарин нийслэлийн Засаг дарга асан Х.Нямбаатар арваннэгдүгээр сарын 28-ны шууд дамжуулалтаараа товыг яаралтай зарлахыг шаардаж, ирэх долоо хоногт багтаан УИХ тогтоолоо батлах ёстой гэж мэдэгдэв. МАН дотроо нэр дэвшигчээ тодруулахдаа горилогчдыг орон нутаг, нийслэлийн намын гишүүд, иргэдтэй уулзуулж санал асуулга явуулахаар тохирсон бөгөөд Г.Занданшатар, Ж.Энхбаяр, Б.Жавхлан, С.Бямбацогт нарын нэр яригдаж байна.", "textEn": "The Mongolian People's Party caucus is expected to submit the date of the early presidential election to parliament this week, between November 30 and December 4. If the date is approved, voting could take place in February 2027, after Tsagaan Sar. By law, the election date must be announced at least 70 days before polling day, and parliament must set the date within 20 working days of the circumstances arising — a deadline that expires on December 18.\nFormer President U. Khurelsukh stepped down at his own request on November 19, and Parliament Speaker S. Byambatsogt is now temporarily exercising presidential powers. By law, the new presidential election must be held within four months, but the parties disagree on when to hold it.\nHUN Party leader T. Dorjkhand is demanding the election be held in June 2027, within the period set by law, and plans to petition the Constitutional Court as a private citizen. In his view, a February vote would leave the new president only four months in office, contradicting the six-year term set out in the Constitution.\nFormer Ulaanbaatar Governor Kh. Nyambaatar, in his livestream on November 28, demanded the date be announced urgently, saying parliament must adopt its resolution within the coming week. Within the MPP, it has been agreed to identify its candidate by having aspirants meet party members and citizens in the provinces and the capital and holding a poll; the names of G. Zandanshatar, J. Enkhbayar, B. Javkhlan and S. Byambatsogt are being mentioned.", "time": "15 мин", "timeEn": "15 min", "title": "Ерөнхийлөгчийн сонгуулийн товыг энэ долоо хоногт УИХ-д оруулна: санал хураалт 2027 оны хоёрдугаар сард болох магадлалтай", "titleEn": "Presidential election date to be submitted to parliament this week as February 2027 vote looks likely"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Beijing%20UlaanBaatar%20Moscow%20Train.jpg?width=760", "text": "“Бодь” групптэй холбоотой 110 сая ам.доллар болон Тавантолгой–Гашуунсухайт чиглэлийн төмөр замын шийдвэрийг шалгах УИХ-ын түр хороо байгуулах санаачилгыг 80 гаруй гишүүн дэмжив. Шадар сайд Н.Номтойбаяр санаачилгыг зарлахдаа энэ сэдвээр ярьсан хүн бүр ямар нэгэн байдлаар хохирсон гэж мэдэгдлээ.\nГарын үсэг цуглуулах ажил гуравдугаар сарын 20-нд эхэлсэн ч 27 гарын үсэгтэйгээр удаан гацаж, хороо байгуулахад шаардлагатай 32 гарын үсэгт хүрээгүй байв. Одоо 87 гишүүн дэмжсэн гэж мэдээлж байгаа бөгөөд дэмжигчдийн тоо санаачилгыг УИХ-д оруулахад хангалттай болжээ.\nЕрөнхий сайд асан Л.Оюун-Эрдэнэ Авлигатай тэмцэх газарт дөрвөн цагийн гэрчийн мэдүүлэг өгч, сонсголд гэрчээр оролцож, нотлох баримттай мэдээлэл өгөхөө мэдэгдлээ. Тэрбээр 110 сая ам.долларын асуудлаар гэрчийн мэдүүлэг өгсөн анхны өндөр албан тушаалтнуудын нэг болж байна.\nТүр хороо нь 2023 онд Б.Энхбаяраар ахлуулсан өмнөх түр хорооны ажлыг мөн шалгах бөгөөд Засгийн газар 2019 оны Үндэсний аюулгүй байдлын зөвлөлийн 05/05 дугаар зөвлөмжийг нууцаас гаргахаар шийдвэрлэсэн байна.", "textEn": "More than 80 members of parliament have backed an initiative to form a parliamentary ad hoc inquiry committee to examine the USD 110 million tied to the Bodi Group and decisions on the Tavantolgoi–Gashuunsukhait railway. Announcing the initiative, Deputy Prime Minister N. Nomtoibayar said everyone who had spoken about this issue had suffered harm in some way.\nSignature collection began on March 20 but stalled for a long time at 27 signatures, short of the 32 needed to form a committee. Now 87 MPs are reported to have backed the move, enough to bring the initiative before parliament.\nFormer Prime Minister L. Oyun-Erdene gave four hours of witness testimony to the Independent Authority Against Corruption and said he would take part in the hearing as a witness and provide information with evidence. He is one of the first senior officials to testify on the USD 110 million issue.\nThe committee would also review the work of the previous ad hoc committee led by B. Enkhbayar in 2023, and the government has decided to declassify the National Security Council's recommendation No. 05/05 of 2019.", "time": "30 мин", "timeEn": "30 min", "title": "“Бодь”-ийн 110 сая ам.доллар, төмөр замын шийдвэрийг шалгах түр хороо байгуулахыг 80 гаруй гишүүн дэмжив", "titleEn": "Over 80 MPs back ad hoc inquiry into Bodi's $110 million and railway decisions"},
  {"cat": "niigem", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolia%20Winter%20%28127750833%29.jpeg?width=760", "text": "Арваннэгдүгээр сарын 30-нд ихэнх нутгаар хүйтэрч, шөнөдөө Дархадын хотгор, Завхан, Заг-Байдраг голын эх, Хүрэнбэлчир орчим, Идэр, Тэс голын хөндийгөөр 26-31 хэм хүйтэн байна. Өдөртөө ч эдгээр нутгаар 17-22 хэм хүйтэн байх төлөвтэй гэж Цаг уур, орчны шинжилгээний газраас мэдээллээ.\nАрваннэгдүгээр сарын 29-30-нд шилжих шөнө Хэнтий, Дорнодын хойд, Төв, Сэлэнгийн зарим сумдаар, 30-ны өдөр Баян-Өлгий, Ховд, Завхан, Дорнодын зарим сумдын нутгаар 0.0-2.0 мм цас орж, цасан шуурга шуурна. Салхи ихэнх нутгаар баруун хойноос секундэд 7-12 метр, Алтайн салбар уулс болон говийн бүс нутгаар түр зуур секундэд 18-20 метр хүрч ширүүснэ.\nУлаанбаатар хот орчмоор үүлэрхэг, шөнөдөө цас, өдөртөө ялимгүй цас орно. Салхи баруун өмнөөс баруун хойш эргэж секундэд 5-10 метр байна. Шөнөдөө Яармаг-Сонгины орчмоор 20-22 хэм, бусад хэсгээр 15-17 хэм, өдөртөө 11-13 хэм хүйтэн байна.\nАрванхоёрдугаар сарын 1-5-нд ч хүйтэн хэвээр байх бөгөөд Дархадын хотгор орчмоор шөнөдөө 30-35 хэм хүрч хүйтэрнэ. Малчид, иргэд, тээвэрчдийг цаг агаарын сэрэмжлүүлгийг дагаж, зам даваа хаагдах, халтиргаа гулгаа үүсэх эрсдэлд анхааралтай байхыг мэргэжилтнүүд зөвлөж байна.", "textEn": "On November 30, most of Mongolia will turn colder, with night temperatures of minus 26 to 31 degrees in the Darkhad depression, the sources of the Zavkhan and Zag-Baidrag rivers, around Khurenbelchir and the Ider and Tes valleys, the National Agency for Meteorology and Environmental Monitoring said. Daytime temperatures in those areas will also be minus 17 to 22 degrees.\nSnow of 0.0-2.0 mm and light blizzards are expected overnight on November 29-30 in parts of Khentii, northern Dornod, Tuv and Selenge, and during the day on November 30 in parts of Bayan-Ulgii, Khovd, Zavkhan and Dornod. Wind will reach 7-12 metres per second from the northwest across most of the country, briefly strengthening to 18-20 metres per second in the Altai ranges and the Gobi region.\nAround Ulaanbaatar it will be cloudy, with snow overnight and light snow during the day, and wind from the southwest turning northwest at 5-10 metres per second. Night temperatures will be minus 20 to 22 in Yarmag and Songino, minus 15 to 17 elsewhere, and minus 11 to 13 during the day.\nIt will stay cold on December 1-5, with night temperatures reaching minus 30 to 35 in the Darkhad depression. Experts advise herders, residents and drivers to follow weather warnings and watch for closed mountain passes and icy roads.", "time": "45 мин", "timeEn": "45 min", "title": "Ихэнх нутгаар хүйтэрч, Дархадын хотгорт шөнөдөө 30 хэмээс дээш хүйтэрч, Улаанбаатарт өдөртөө 13 хэм хүйтэн байна", "titleEn": "Cold snap grips Mongolia as Darkhad depression drops below minus 30 at night"},
  {"cat": "edzasag", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tavan%20Tolgoi%2005.jpg?width=760", "text": "“Эрдэнэс Тавантолгой” компани арваннэгдүгээр сарын 26-нд Чингис хаан үндэсний баялгийн санд 675.7 тэрбум төгрөг төвлөрүүлж, компанийн түүхэн дэх хамгийн их хэмжээний шилжүүлгийг хийлээ.\nҮүнээс өмнө аравдугаар сарын 9-нд тус компани улсын төсөвт 1 их наяд төгрөгийн ногдол ашиг төлсөн байна. Баялгийн сан нь байгалийн баялгийн орлогыг иргэдийн боловсрол, эрүүл мэнд, орон сууцанд зориулан хуримтлуулдаг сан юм.\n2026 оны гуравдугаар улирлын байдлаар компани 27.4 сая тонн нүүрс борлуулж, 2 тэрбум ам.долларын орлого олсон нь жилийн борлуулалтын төлөвлөгөөний 126 хувьтай тэнцэж байна. Цэвэр ашиг нь 1.5 их наяд төгрөгт хүрч, улс, орон нутгийн төсөвт төлсөн татвар, хураамж нэмэгджээ.\nКомпани цаашид олборлолт, борлуулалт, экспортыг тогтмол нэмэгдүүлж, тогтвортой, ногоон уул уурхайг хөгжүүлэх зорилт тавьж байна гэж мэдэгдлээ.", "textEn": "Erdenes Tavan Tolgoi deposited 675.7 billion tugrik into the Chinggis Khaan National Wealth Fund on November 26, the largest transfer in the company's history.\nEarlier, on October 9, the company paid a 1 trillion tugrik dividend into the state budget. The wealth fund accumulates natural resource revenue for citizens' education, health and housing.\nThrough the third quarter of 2026, the company sold 27.4 million tonnes of coal and earned 2 billion US dollars, equal to 126 percent of its annual sales plan. Its net profit reached 1.5 trillion tugrik, and its tax and fee payments to state and local budgets have grown.\nThe company says it aims to raise extraction, sales and exports steadily while developing sustainable, green mining.", "time": "1 цаг", "timeEn": "1 hour", "title": "“Эрдэнэс Тавантолгой” баялгийн санд 675.7 тэрбум төгрөг төвлөрүүлж, түүхэн дээд хэмжээнд хүрлээ", "titleEn": "Erdenes Tavan Tolgoi deposits record 675.7 billion tugrik into national wealth fund"},
  {"cat": "sport", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-25%20Boston%20University%20basketball%20players%20before%20a%20game.jpg?width=760", "text": "Монголын эрэгтэй сагсан бөмбөгийн үндэсний шигшээ баг FIBA Азийн цом-2029 тэмцээний урьдчилсан шатны хоёрдугаар тойргийн сүүлийн тоглолтдоо Малайзын шигшээ багийг 99:66-аар хожиж, гурван тоглолтод дараалан ялалт байгуулав. Тоглолт арваннэгдүгээр сарын 29-ний 19:00 цагт Улаанбаатарын «М Банк Арена»-д болсон.\nМанай баг эхний тоглолтдоо Индонезийн багийг 72:64-өөр, хоёр дахь тоглолтдоо Хонконгийн багийг 83:59-өөр хожсон бөгөөд энэ ялалтаар хэсгээсээ шалгарах эрхээ урьдчилан баталгаажуулсан билээ. Малайзыг хожсоноор баг хэсгийнхээ тоглолтыг ялагдалгүй дуусгав.\nБагийг Гавьяат тамирчин Ш.Энхийн-Од ахлагчаар удирдаж, ахлах дасгалжуулагч Э.Ариунболд дасгалжуулж байна. Хонконгийн эсрэг тоглолтод Ш.Энхийн-Од 14 оноо авч, 9 самбараас бөмбөг авсан бол Г.Дөлгөөн 14, Г.Болор-Эрдэнэ 13 оноо, 10 оновчтой дамжуулалт, А.Азбаяр 12 оноогоор багаа тэргүүлсэн юм.\nТэмцээнд Монгол, Тайланд, Индонез, Фижи, Малайз, Хонконгийн шигшээ багууд өрсөлдөж байгаа бөгөөд Монголын баг эх орондоо тоглосон гурван тоглолтондоо хөгжөөн дэмжигчдийнхээ дэмжлэгийг бүрэн мэдэрлээ.", "textEn": "Mongolia's men's national basketball team beat Malaysia 99-66 in its final game of the second round of the FIBA Asia Cup 2029 pre-qualifiers, winning three games in a row. The game took place at 7 p.m. on November 29 at the M Bank Arena in Ulaanbaatar.\nMongolia had beaten Indonesia 72-64 in its first game and Hong Kong 83-59 in its second, already securing qualification from the group before the Malaysia game. The win over Malaysia completed an unbeaten group campaign.\nThe team is captained by Merited Athlete Sh. Enkh-Od and coached by head coach E. Ariunbold. Against Hong Kong, Enkh-Od scored 14 points and grabbed 9 rebounds, while G. Dulguun added 14, G. Bolor-Erdene 13 points and 10 assists, and A. Azbayar 12 points.\nMongolia, Thailand, Indonesia, Fiji, Malaysia and Hong Kong are competing in the group, and the Mongolian team felt the full support of its home fans in all three games in Ulaanbaatar.", "time": "1 цаг", "timeEn": "1 hour", "title": "Монголын шигшээ Малайзыг 99:66-гаар хожиж, гурван тоглолтод дараалан ялалт байгуулав", "titleEn": "Mongolia beats Malaysia 99-66 for third straight win"},
  {"cat": "delhii", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Volodymyr%20Zelenskyy%2C%20Rados%C5%82aw%20Sikorski.jpg?width=760", "text": "Украины Ерөнхийлөгч Володимир Зеленський Al Jazeera телевизэд өгсөн ярилцлагадаа Киев одоогийн фронтын шугамаар гал зогсоож, дипломат хэлэлцээнд шилжихэд бэлэн гэж мэдэгдлээ. Тэрбээр үүнийг “маш том буулт” гэж нэрлэв.\nЗеленський Украины эзлэгдсэн нутгийг Оросынх гэж албан ёсоор хүлээн зөвшөөрөхгүй гэдгээ онцолж, Ерөнхийлөгч Владимир Путин “манай нутгаас гарахыг хүсэхгүй байгаа” бөгөөд цаашид ч түрэмгийллээ үргэлжлүүлж магадгүй гэж анхааруулав.\nТэрбээр АНУ-ын Ерөнхийлөгч Дональд Трампын зуучлалаар хэрэгжих аливаа тохиролцооны зардлыг зөвхөн Украин дангаараа төлөх ёсгүй гэж үзэж байгаагаа илэрхийлэв. Оросын тал Абу Дабид хэлэлцээний шинэ шат явуулах тухай ярьж байгаа ч тов хараахан тогтоогдоогүй байна.\nУкраины дайн дөрөв дэх жилдээ үргэлжилж байгаа бөгөөд сүүлийн өдрүүдэд хоёр тал харилцан цохилт өгч, Оросын довтолгоонд энгийн иргэд амь үрэгдсээр байна. Олон улсын хамтын нийгэмлэг мөргөлдөөнийг дипломат аргаар шийдвэрлэхийг уриалсаар байна.", "textEn": "Ukrainian President Volodymyr Zelenskyy told Al Jazeera that Kyiv is ready for a ceasefire along the current front line and a move to diplomacy. He called the step a very big compromise.\nZelenskyy stressed that Ukraine will not formally recognise the occupied territories as Russian, warning that President Vladimir Putin does not want to leave our land and may try to go further.\nHe said any deal reached through US President Donald Trump's mediation must not be paid for by Ukraine alone. The Russian side has spoken of a new round of talks in Abu Dhabi, but no date has been set.\nThe war in Ukraine is in its fourth year, and in recent days the two sides have exchanged strikes, with Russian attacks continuing to kill civilians. The international community continues to call for a diplomatic solution to the conflict.", "time": "2 цаг", "timeEn": "2 hours", "title": "Зеленський: Украин одоогийн фронтын шугамаар гал зогсооход бэлэн — энэ бол “маш том буулт”", "titleEn": "Zelenskyy: Ukraine ready for ceasefire along current front line in 'very big compromise'"},
  {"cat": "delhii", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%2C%20Madrid%2C%20Spain.jpg?width=760", "text": "Испанид арваннэгдүгээр сарын 29-нд ээлжит бус парламентын сонгууль болж, санал өгөлт түүхэн дээд хэмжээнд хүрлээ. Дотоод хэргийн яамны мэдээлснээр 18:00 цагийн байдлаар сонгогчдын 68.1 хувь нь саналаа өгсөн нь 2023 оны сонгуулиас 15 нэгж хувиар их бөгөөд Испанийн ардчиллын түүхэн дэх хамгийн өндөр үзүүлэлт болжээ.\nСанал асуулгуудаар Ерөнхий сайд Педро Санчесийн найман жил үргэлжилсэн засаглалыг дуусгахыг зорьж буй консерватив Ардын нам 31.4 хувийн дэмжлэгтэйгээр тэргүүлж, Социалист нам 29.1 хувь, хэт барууны Vox нам 17.9 хувьтай яваа гэж таамаглаж байв.\nАрдын нам дангаараа олонх бүрдүүлэх 176 суудалд хүрэхгүй бол Vox-той эвсэх шаардлагатай болж магадгүй бөгөөд энэ нь Франкогийн дарангуйллын дараа хэт барууны хүчин үндэсний засгийн газарт анх удаа орох нөхцөл үүсгэнэ гэж ажиглагчид үзэж байна.\nСанал хураалт 20:00 цагт дуусч, дүн тоолж эхэлсэн бөгөөд орон сууцны үнэ, амьжиргааны өртөг сонгогчдын шийдвэрт голлон нөлөөлсөн гэж үзэж байна.", "textEn": "Spain held a snap general election on November 29, with voter turnout reaching a historic high. According to the Interior Ministry, 68.1 percent of voters had cast ballots by 6 p.m., 15 percentage points above the 2023 election and the highest level at that hour in the history of Spanish democracy.\nPolls put the conservative People's Party, which seeks to end Prime Minister Pedro Sanchez's eight years in office, ahead with 31.4 percent support, followed by the Socialists on 29.1 percent and the far-right Vox on 17.9 percent.\nIf the People's Party falls short of the 176 seats needed for a majority on its own, it may need Vox, which observers say would bring the far right into national government for the first time since the end of the Franco dictatorship.\nPolls closed at 8 p.m. and counting began, with housing prices and the cost of living seen as the issues that most influenced voters' decisions.", "time": "2 цаг", "timeEn": "2 hours", "title": "Испанид ээлжит бус сонгууль болж, санал өгөлт түүхэн дээд хэмжээнд хүрлээ", "titleEn": "Spain holds snap election with record voter turnout"},
  {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/An%20oil%20tanker%2C%20Cochin%20Oil%20Terminal.jpg?width=760", "text": "Ираны Исламын хувьсгалт гвардийн мэдээлснээр Хормузын хоолойд хоёр нефть тээвэрлэгч танкер тэнгисийн минд өртөж, гал гарсан байна. Танкеруудын нэг нь 2 сая гаруй баррель түүхий нефть тээвэрлэж явсан гэж мэдээлжээ. Энэ мэдээллийг бие даан баталгаажуулаагүй байна.\nҮүнээс өмнө арваннэгдүгээр сарын 26-нд АНУ-ын цэргийнхэн Ираны боомтуудын эсрэг тогтоосон тэнгисийн хоригийг зөрчих гэж байсан Палау улсын далбаатай “Pacific Archer” хөлөг онгоцыг Оманы буланд цохиж, хөдөлгүүрийг нь гэмтээсэн билээ.\nИраны удирдагчийн зөвлөх Мохаммад Мохбер Хормузын хоолой дахин нээгдэхгүй, хоригийг зөвшөөрөхгүй гэж мэдэгдсэн бол АНУ гурав дахь нисэх онгоц тээгчээ бүс нутагт илгээж, цэргийн бэхлэлтээ нэмэгдүүлж байна.\nХормузын хоолой нь дэлхийн нефтийн тээврийн хамгийн чухал сувгуудын нэг бөгөөд энэ сард нийт 17 танкер халдлагад өртөөд байна. Халдлагын улмаас Брент маркийн нефтийн үнэ баррель тутамд 97.71 ам.долларт хүрч өссөн бөгөөд Дохад болж буй АНУ-Ираны шууд бус хэлэлцээ тохиролцоонд хүрч чадаагүй байна.", "textEn": "Iran's Islamic Revolutionary Guard Corps said two oil tankers caught fire after hitting sea mines in the Strait of Hormuz. One of the tankers was carrying more than 2 million barrels of crude oil, according to the reports, which have not been independently verified.\nEarlier, on November 26, U.S. forces struck the Palau-flagged bulk carrier Pacific Archer in the Gulf of Oman as it tried to run the naval blockade of Iranian ports, disabling its propulsion.\nMohammad Mokhber, an adviser to Iran's Supreme Leader, said the strait would not reopen and the blockade would not be allowed to stand, while the United States is sending a third aircraft carrier to the region and increasing its military buildup.\nThe Strait of Hormuz is one of the world's most important oil shipping routes, and a total of 17 tankers have been struck this month. The attacks have pushed Brent crude to 97.71 US dollars a barrel, and indirect U.S.-Iran talks in Doha have failed to reach an agreement.", "time": "3 цаг", "timeEn": "3 hours", "title": "Хормузын хоолойд дахин хоёр танкер тэнгисийн минд өртөж шатсан гэж Иран мэдэгдэв", "titleEn": "Iran says two more tankers hit mines and caught fire in Strait of Hormuz"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Los%20Angeles%20skyline%202022.jpg?width=760", "text": "Арваннэгдүгээр сарын 29-ний өглөө буюу орон нутгийн цагаар 09:30 цагт Өмнөд Калифорнийн эрэг орчимд 5.0 магнитудын хүчтэй газар хөдлөлт болж, Лос-Анжелес хот даяар мэдрэгдэв. Газар хөдлөлтийн голомт нь Манхэттен Бийч хотоос баруун өмнө зүгт далайгаас 6 км орчим зайд байжээ.\nГазар хөдлөлт болох үед Лос-Анжелес олон улсын нисэх онгоцны буудалд буух гэж байсан Delta агаарын тээврийн 1972 дугаар нислэг буултаа цуцалж, дахин эргэлт хийхээс өөр аргагүй болсон бөгөөд өөр нэг нислэг ч мөн адил арга хэмжээ авчээ. Хоёр онгоц хоёул аюулгүй газардсан байна.\nНисэх онгоцны буудлын 7 дугаар терминалын цонхнууд хагарч, таазны хавтан унасан боловч нислэгийн хуваарьт ноцтой нөлөө үзүүлээгүй гэж нисэх онгоцны буудлын алба мэдэгдлээ. Хотын дарга Карен Басс чухал дэд бүтцэд хохирол учраагүй гэж мэдэгдэв.\nГол чичиргээний дараа 40 гаруй давтан чичиргээ бүртгэгдэж, 11:41 цагт 4.5 магнитудын давтан чичиргээ болсон байна. Одоогоор томоохон хохирол, бэртэж гэмтсэн хүний тухай мэдээлэл гараагүй байна.", "textEn": "A magnitude 5.0 earthquake struck off the coast of Southern California on the morning of November 29, at 9:30 a.m. local time, and was felt across Los Angeles. Its epicentre was about 6 km offshore, southwest of Manhattan Beach.\nAs the quake hit, Delta Air Lines Flight 1972, which was about to land at Los Angeles International Airport, had to abort its landing and go around, and another flight took the same precaution. Both aircraft landed safely.\nWindows shattered in the airport's Terminal 7 and ceiling panels fell, but airport officials said flight schedules were not seriously affected. Mayor Karen Bass said there was no damage to critical infrastructure.\nMore than 40 aftershocks followed the main tremor, including a magnitude 4.5 quake at 11:41 a.m. So far, no reports of major damage or injuries have emerged.", "time": "3 цаг", "timeEn": "3 hours", "title": "Лос-Анжелес орчимд 5.0 магнитудын газар хөдлөлт болж, нисэх онгоцны буудалд цонх хагарчээ", "titleEn": "Magnitude 5.0 earthquake shakes Los Angeles as Delta flight aborts landing at LAX"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Taipei%20Taiwan%20Taipei-101-Tower-01.jpg?width=760", "text": "Тайваньд арваннэгдүгээр сарын 28-нд болсон орон нутгийн сонгуульд эрх баригч Ардчилсан дэвшилтэт нам Тайчун хот болон өөр таван суудлыг эргүүлэн авч, сөрөг хүчин Гоминдан нийслэл Тайбэйг хадгалсан байна.\nСонгуулийн дүн нь Хятадын зүгээс анхааралтай ажиглаж байсан бөгөөд Тайванийн улс төрийн хүчний тэнцвэрт өөрчлөлт гарч байгааг харуулж байна гэж ажиглагчид үзэж байна. Эрх баригч нам Тайбэйд ялагдлаа хүлээн зөвшөөрсөн байна.\nСонгуультай зэрэгцэн явуулсан цөмийн эрчим хүчний талаарх санал асуулга батлагдсан нь Тайванийн эрчим хүчний бодлогын талаарх маргааныг дахин сөхсөн гэж үзэж байна.\nОрон нутгийн сонгуулийн дүн арлын улс төрийн хүчний тэнцвэрт өөрчлөлт гарч байгааг харуулж байгаа бөгөөд ирэх сонгуулиудад намуудын байр сууринд нөлөөлнө гэж ажиглагчид үзэж байна.", "textEn": "In Taiwan's local elections on November 28, the ruling Democratic Progressive Party retook the city of Taichung and five other seats, while the opposition Kuomintang held the capital, Taipei.\nThe results were closely watched by China, and observers say they show a shift in the balance of political forces in Taiwan. The ruling party conceded defeat in Taipei.\nA referendum on nuclear energy held alongside the elections passed, reopening the debate over Taiwan's energy policy, observers say.\nThe local election results show the balance of political forces on the island shifting, and observers say they will influence the parties' standing ahead of future elections.", "time": "4 цаг", "timeEn": "4 hours", "title": "Тайванийн орон нутгийн сонгуульд эрх баригч нам Тайчун хотыг эргүүлэн авч, Гоминдан Тайбэйг хадгаллаа", "titleEn": "Taiwan's ruling party retakes Taichung as opposition holds Taipei in local elections"},
  {"cat": "edzasag", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Berlin%20Brandenburg%20Airport%20Icelandair%20Boeing%20737-8%20MAX%20TF-ICY%20%28DSC07832%29.jpg?width=760", "text": "МИАТ компани хоёр дахь Boeing 737 MAX 8 онгоцоо АНУ-ын Сиэтл хотод хүлээн авчээ. “Өгэдэй хаан” нэртэй, EI-MGT бүртгэлийн дугаартай онгоц нь 168 зорчигчийн суудалтай (бизнес ангиллын 12, эдийн засгийн 156) бөгөөд 6,570 км хүртэлх зайд нисэх боломжтой.\nОнгоцыг хүлээн авах ёслолд Тээврийн сайд Б.Дэлгэрсайхан оролцож, МИАТ болон Boeing компанийн албаныхан санамж бичигт гарын үсэг зурав. Онгоцыг худалдан авах бус DAE компаниас лизингээр авсан бөгөөд 737NG онгоцтой харьцуулахад цагт 16 орчим хувиар бага түлш зарцуулдаг байна.\nМИАТ шинэ онгоцоо Бээжин, Сөүл, Токио, Бангкок чиглэлд нисгэхээр төлөвлөж байна. Мөн тус компани Монгол–АНУ-ын шууд нислэгт бэлтгэх хүрээнд таван Boeing 787-9 онгоц авах асуудлыг судалж байгаа бөгөөд 2028 оноос хэрэгжүүлэхээр төлөвлөж байгаа гэж мэдээлж байна.\nМонгол Улс агаарын тээврээ хөгжүүлж, олон улсын шууд нислэгийн чиглэлээ нэмэгдүүлэх зорилт тавьж байгаа бөгөөд шинэ онгоц хүлээн авсан нь энэ зорилтын чухал алхам болж байна.", "textEn": "MIAT has taken delivery of its second Boeing 737 MAX 8 aircraft in Seattle, in the United States. The jet, named Ogedei Khan and registered EI-MGT, seats 168 passengers (12 in business class and 156 in economy) and has a range of up to 6,570 km.\nTransport Minister B. Delgersaikhan attended the delivery ceremony, where MIAT and Boeing officials signed a memorandum of understanding. The aircraft was taken on lease from DAE rather than bought, and it burns about 16 percent less fuel per hour than the 737NG.\nMIAT plans to fly the new aircraft to Beijing, Seoul, Tokyo and Bangkok. The airline is also studying five Boeing 787-9 jets as part of preparations for direct Mongolia-US flights, with implementation planned from 2028.\nMongolia aims to develop its air transport and increase direct international routes, and taking delivery of the new aircraft is an important step toward that goal.", "time": "4 цаг", "timeEn": "4 hours", "title": "МИАТ хоёр дахь Boeing 737 MAX 8 онгоцоо хүлээн авч, АНУ руу шууд нислэгт таван 787-9 судлаж байна", "titleEn": "MIAT takes delivery of second Boeing 737 MAX 8 and studies five 787-9s for US flights"},
  {"cat": "niigem", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=760", "text": "УИХ-ын гишүүн Б.Бат-Эрдэнэ арваннэгдүгээр сарын 27-нд Засгийн газрын Хэрэг эрхлэх газрын даргаар томилогдож, УИХ-д тангараг өргөв. Ерөнхий сайд Н.Учрал Б.Энхбаярыг өөрийн хүсэлтээр чөлөөлж, Б.Бат-Эрдэнийг томилох саналыг УИХ-д танилцуулсан билээ.\nБ.Энхбаяр “Бодь” групптэй холбоотой 110 сая ам.долларын асуудлаар нэр холбогдсон талаарх мэдээллийн дараа нэрээ цэвэрлэх зорилгоор албан тушаалаасаа чөлөөлөгдөх хүсэлт гаргасан гэж мэдэгдсэн байна.\nБ.Бат-Эрдэнэ 2024 оноос УИХ-ын гишүүнээр ажиллаж байгаа бөгөөд 2022-2024 онд Байгаль орчин, аялал жуулчлалын сайдаар, 2018-2019 онд ЗГХЭГ-ын дэд дарга, “Эрдэнэс Монгол” компанийн ТУЗ-ийн даргаар ажиллаж байв. Түүний томилгоог МАН-ын Удирдах зөвлөл дэмжсэн байна.\nУИХ-ын гишүүн С.Эрдэнэболд шинэ даргад хандан Засгийн газрын “гал тогоо”-ны ажлыг хийж, Засгийн газрын эрчим хүч, нөөцийг Ерөнхийлөгчийн сонгууль руу чиглүүлэх, өрсөлдөөнийг шударга бус болгохгүй байхыг анхаарууллаа.", "textEn": "MP B. Bat-Erdene was appointed head of the Cabinet Secretariat and took the oath in parliament on November 27. Prime Minister N. Uchral had proposed relieving B. Enkhbayar at his own request and appointing Bat-Erdene.\nEnkhbayar said he had asked to step down to clear his name after reports linked him to the USD 110 million issue involving the Bodi Group.\nBat-Erdene has been an MP since 2024 and served as Minister of Environment and Tourism in 2022-2024 and as deputy head of the Cabinet Secretariat and chairman of the Erdenes Mongol board in 2018-2019. His appointment was backed by the Mongolian People's Party Leadership Council.\nMP S. Erdenebold told the new head to do the work of the government's kitchen and not to drift toward steering the government's energy and resources into the presidential election or making the competition unfair.", "time": "5 цаг", "timeEn": "5 hours", "title": "Б.Бат-Эрдэнэ Засгийн газрын Хэрэг эрхлэх газрын даргаар томилогдож тангараг өргөв", "titleEn": "B. Bat-Erdene sworn in as head of Cabinet Secretariat"},
  {"cat": "niigem", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20front%20side%20of%20the%20banknote%201000%20tugrik%20Mongolia%202020.jpg?width=760", "text": "УИХ-ын дэд дарга Б.Пүрэвдорж болон найман гишүүн арваннэгдүгээр сарын 27-нд хүүгийн дарамттай тэмцэх тухай хуулийн төслийг УИХ-ын дарга С.Бямбацогтод өргөн барив. Хуулийн төсөл нь банк болон банк бус санхүүгийн байгууллагын зээлийн нийт үр дүнтэй хүүгийн дээд хязгаар тогтоох зорилготой.\nСанаачлагчдын мэдээлснээр арилжааны банкууд 50 их наяд төгрөгийн зээл олгосны 29 их наяд нь хэрэглээний зээл байна. Зээлийн дундаж хүү 49.4 хувь, зарим тохиолдолд 60 хувьд хүрч байгаа гэж Б.Пүрэвдорж мэдэгдлээ.\nХуулийн төсөл нь зээлдэгчийг далд шимтгэл, шударга бус гэрээний нөхцөлөөс хамгаалж, хүү багатай зээлийг өндөр хүүтэйгээр дахин зээлдүүлэх явдлыг банк бус байгууллага, аппликейшнээр дамжуулан хориглохоор тусгажээ. Хүүгийн дээд хязгаарыг захиргааны аргаар бууруулах бус Монголбанкны бодлогын хүүтэй уялдуулахаар төлөвлөж байна.\nБ.Пүрэвдорж хуулийн төслийг хаврын чуулганаар хэлэлцүүлэхээр төлөвлөж байгаа бөгөөд намрын чуулган арванхоёрдугаар сарын 31-нд хаагдах тул энэ онд хэлэлцэхгүй. Хүүгийн дээд хязгаарын тодорхой тоо хараахан тогтоогдоогүй байна.", "textEn": "Deputy Speaker B. Purevdorj and eight other MPs submitted a bill on combating usury to Parliament Speaker S. Byambatsogt on November 27. The bill aims to cap the total effective rate on loans from banks and non-bank financial institutions.\nAccording to the initiators, commercial banks have issued 50 trillion tugrik in loans, 29 trillion of them consumer loans. Purevdorj said the average loan rate is 49.4 percent, and up to 60 percent in some cases.\nThe bill would protect borrowers from hidden fees and unfair contract terms and ban re-lending low-rate loans at high rates through non-bank lenders and apps. Rates would be tied to the Bank of Mongolia policy rate rather than cut administratively.\nPurevdorj expects the bill to be discussed in the spring session, as the autumn session closes on December 31. No specific rate cap has been set yet.", "time": "5 цаг", "timeEn": "5 hours", "title": "Хүүгийн дарамттай тэмцэх хуулийн төсөл өргөн баригдлаа: зээлийн дундаж хүү 49.4 хувьд хүрчээ", "titleEn": "Anti-usury bill submitted as average loan rate hits 49.4 percent"},
  {"cat": "edzasag", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/CN%208015%2C%205690%20and%205517%20Hinton%20-%20Jasper.jpg?width=760", "text": "Улаанбаатар хотод нүүрс болон аюултай ачааг хотын төвөөр дамжуулахгүйгээр тээвэрлэх зориулалттай 17.4 км төмөр замын шинэ холбоос арваннэгдүгээр сарын 28-нд нээгдэж, анхны галт тэрэг явлаа. Нээлтийн ажиллагаанд Ерөнхий сайд Н.Учрал оролцсон байна.\nШинэ өртөө–Толгойт чиглэлийн хэсэг нь Багахангай, Хөшигийн хөндий, Эмээлт чиглэлийн 127.1 км төмөр замтай холбогдож, Улаанбаатар хотын төмөр замын үндсэн шугамд нийлж байна. Ингэснээр нийт 143 км төмөр замын коридор бүрэн холбогдов.\nШинэ шугам нь 1520 мм өргөнтэй, 25 тонн тэнхлэгийн даацтай, жилд 30 сая тонн ачаа тээвэрлэх хүчин чадалтай гуравдугаар зэрэглэлийн шугам юм. Бүрэн коридорын техник, эдийн засгийн үндэслэлд өртгийг 555 сая ам.доллараар тооцоолжээ.\nКоридорын дагуу ачаа шилжүүлэх олон төрлийн терминал болон аюултай ачааны терминал барихаар төлөвлөж байгаа бөгөөд 15 жилийн хугацаанд 442.2 тэрбум төгрөгийн татварын орлого төвлөрүүлэхээр тооцоолж байна. Мөн хотын 13 терминалыг нүүлгэн шилжүүлэхээр төлөвлөжээ.", "textEn": "A 17.4 km railway link designed to keep coal and hazardous cargo out of the city centre opened in Ulaanbaatar on November 28, and the first train ran over it. Prime Minister N. Uchral attended the opening.\nThe New Station to Tolgoit section joins the 127.1 km Bagakhangai, Khoshigiin Valley and Emeeelt line to the main track of Ulaanbaatar Railway, completing a 143 km rail corridor.\nThe new section is a third-class line, 1,520 mm wide, with a 25-tonne axle load and a design capacity of 30 million tonnes a year. The full corridor was costed at 555 million US dollars in its feasibility study.\nA multimodal freight terminal and a hazardous goods terminal are planned along the corridor, with 442.2 billion tugrik in tax revenue expected over 15 years. Thirteen city terminals are also planned to be relocated.", "time": "6 цаг", "timeEn": "6 hours", "title": "Улаанбаатарт нүүрс тээврийн 17.4 км төмөр замын шинэ холбоос нээгдэж, анхны галт тэрэг явлаа", "titleEn": "Ulaanbaatar opens 17.4 km rail link to carry coal out of city centre"},
  {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Formula%201%20race%20cars%20on%20display.jpg?width=760", "text": "Формула 1-ийн дэлхийн шинэ аварга Кими Антонэлли Катарын Гран При уралдаанд ялалт байгуулж, улирлын 10 дахь ялалтаа авлаа. 20 настай Итали тамирчин Лусаил тойрогт багийн анд Жорж Расселлээс 31.4 секундын зөрүүтэйгээр түрүүлсэн байна.\nПол байрлалаас гараагаа эхэлсэн Расселл уралдааны ихэнх хэсэгт тэргүүлж байсан ч машинынхаа доор гацсан полистирол хаягдлыг арилгах гэж пит-стопт удаан саатсаны улмаас тэргүүн байрнаасаа уналаа. Механикчид хаягдлыг бүрэн арилгаж чадаагүй бөгөөд машинд их хэмжээний гэмтэл гарсан байна.\nАнтонэлли багийнхаа шийдвэрийг хүлээх зуур Расселлд тэргүүн байрыг буцааж өгөхийг хэд хэдэн удаа санал болгосон ч Mercedes баг түүнийг үргэлжлүүлэн уралдахыг зөвшөөрчээ. Расселл хоёрдугаар байр, McLaren-ийн Оскар Пиастри гуравдугаар байр эзэлсэн бол дөрөв дэх удаагийн дэлхийн аварга Макс Ферстаппен дөрөвдүгээр байраар орж, улирлын дэд байрыг баталгаажууллаа.\nАнтонэлли 1953 оноос хойших Италийн анхны дэлхийн аварга, спортын түүхэн дэх хамгийн залуу аварга болсон билээ. Улирлын сүүлчийн шат болох Абу Дабигийн Гран При арванхоёрдугаар сарын 6-нд болно.", "textEn": "Formula One's new world champion Kimi Antonelli won the Qatar Grand Prix, claiming his 10th victory of the season. The 20-year-old Italian finished 31.4 seconds ahead of his Mercedes team-mate George Russell at the Lusail circuit.\nRussell started from pole and led most of the race, but lost the lead after a long pit stop to clear polystyrene debris lodged underneath his car. The mechanics could not fully remove it, and the car suffered massive damage.\nAntonelli repeatedly offered to hand the lead back to Russell while awaiting the team's decision, but Mercedes told him to keep racing. Russell finished second, McLaren's Oscar Piastri third, and four-time world champion Max Verstappen fourth, securing second place in the championship.\nAntonelli is Italy's first world champion since 1953 and the youngest champion in the sport's history. The final round of the season, the Abu Dhabi Grand Prix, takes place on December 6.", "time": "6 цаг", "timeEn": "6 hours", "title": "Дэлхийн аварга Антонэлли Катарын Гран Прид ялж, улирлын 10 дахь ялалтаа авлаа", "titleEn": "World champion Antonelli wins Qatar Grand Prix for 10th victory of season"},
  {"cat": "oronnutag", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Choibalsan%20Airport%20%28cropped%29.jpg?width=760", "region": "dornod", "text": "Дорнод аймгийн иргэд “Хурдан” төхөөрөмжөөс 600 төрлийн төрийн үйлчилгээ авах боломжтой боллоо. “Цахимаар нэн тэргүүнд” үндэсний хөдөлгөөний хүрээнд аймгийн Засаг даргын Тамгын газрын Цахим шилжилт, үйлчилгээний хэлтэс иргэдэд цахим үйлчилгээний боломж, давуу талыг сурталчлан таниулах ажлыг үе шаттайгаар зохион байгуулж байна.\n“Хурдан” төхөөрөмж нь иргэдэд төрийн үйлчилгээг биечлэн очихгүйгээр, өөрөө үйлчлүүлэх боломж олгодог бөгөөд аймгийн хэмжээнд байршуулсан төхөөрөмжүүдээс 600 төрлийн үйлчилгээг авах боломжтой гэж аймгийн удирдлага мэдэгдлээ.\nЦахим үйлчилгээний хүртээмжийг нэмэгдүүлэх нь орон нутгийн иргэдэд төрийн үйлчилгээг хурдан, ил тод хүргэх зорилготой бөгөөд цахим шилжилтийг аймаг бүрд хэрэгжүүлэх нь Засгийн газрын тэргүүлэх чиглэлүүдийн нэг болж байна.\nДорнод аймагт цахим үйлчилгээний талаарх сурталчилгаа, сургалтыг үргэлжлүүлэн зохион байгуулж, иргэдэд төхөөрөмж ашиглах заавар, зөвлөгөө өгч байна.", "textEn": "Citizens of Dornod Province can now access 600 types of public services from Khurdan self-service kiosks. Under the Digital First national campaign, the province governor's office department for digital transition and services is promoting the possibilities and advantages of digital services to citizens in stages.\nKhurdan kiosks let citizens use public services themselves without visiting offices in person, and 600 types of services are available from the kiosks installed across the province, the provincial administration said.\nExpanding access to digital services aims to deliver public services to local residents quickly and transparently, and implementing the digital transition in every province is one of the government's priorities.\nDornod Province will continue to organise promotion and training on digital services, giving citizens instructions and advice on using the kiosks.", "time": "7 цаг", "timeEn": "7 hours", "title": "ДОРНОД: Иргэд “Хурдан” төхөөрөмжөөс 600 төрлийн үйлчилгээ авах боломжтой", "titleEn": "DORNOD: Citizens can access 600 types of services via Khurdan kiosks"},
  {"cat": "oronnutag", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Feitsui%20Dam%20and%20Hydropower%20Plant%20front%20view.jpg?width=760", "region": "khovd", "text": "Ховд аймагт барьж буй Эрдэнэбүрэний усан цахилгаан станцыг түшиглэн археологийн музей байгуулах саналыг танилцууллаа. Баруун бүсийн эрчим хүчний хангамжийг нэмэгдүүлэх зорилгоор хэрэгжүүлж буй тус станцын бүтээн байгуулалтын ажил 40 гаруй хувийн гүйцэтгэлтэй үргэлжилж байна.\nХовд голын Шижигтийн хавцалд барьж буй 90 МВт-ын хүчин чадалтай станцыг 2030 онд ашиглалтад оруулахаар төлөвлөж байна. Цаг агаарын нөхцөл байдлаас шалтгаалан энэ оны арванхоёрдугаар сарын 20-ныг хүртэл ажиллах бөгөөд одоогоор барилгын талбайд 300-400 гаруй хүн ажиллаж байна.\nСтанцын бүтээн байгуулалтын хүрээнд усан сан, далан барьж, 20 гаруй км урт, 4 км өргөн нуур бий болгох бөгөөд уг нуурыг Шүтээн нуур хэмээн нэрлэх ажээ. Барилгын ажлыг БНХАУ-ын “Пауэр Чайна” компани гүйцэтгэж байна.\nХовд аймгийн ИТХ-ын төлөөлөгчид төслийн хэрэгжилттэй танилцах үеэрээ станцыг түшиглэн орон нутгийн аялал жуулчлал, газар тариалан, хөдөө аж ахуйг хөгжүүлэх боломжийн талаар санал солилцжээ. МУИС-ийн Баруун бүсийн сургуулийн төлөөллүүд станцын бүтээн байгуулалттай зэрэгцэн археологийн дурсгалд авран хамгаалах малтлага хийж, илэрсэн олдворуудаар музей байгуулах саналыг танилцуулсан байна.", "textEn": "A proposal has been presented to build an archaeology museum based on the Erdeneburen hydropower plant under construction in Khovd Province. Construction of the plant, which aims to increase energy supply in the western region, is more than 40 percent complete.\nThe 90 MW plant on the Khovd River at the Shijigt gorge is scheduled to enter operation in 2030. Because of weather conditions, work will continue until December 20 this year, and 300-400 people are currently working at the construction site.\nThe project includes a reservoir and dam that will create a lake more than 20 km long and 4 km wide, to be named Shuteen Lake. The construction is being carried out by China's PowerChina company.\nWhen representatives of the Khovd provincial council reviewed the project, they discussed using the plant to develop local tourism, crop farming and agriculture. Representatives of the National University of Mongolia's Western Region School proposed carrying out rescue excavations of archaeological sites alongside construction and building a museum from the finds.", "time": "7 цаг", "timeEn": "7 hours", "title": "ХОВД: Эрдэнэбүрэний усан цахилгаан станцыг түшиглэн археологийн музей байгуулах санал гаргажээ", "titleEn": "KHOVD: Proposal to build archaeology museum at Erdeneburen hydropower plant"},
  {"cat": "soyol", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Deer%20stone%20at%20Uushgiin%20Uver%2018.jpg?width=760", "text": "Монгол Улсын Соёлын тэргүүний ажилтан, зураач Б.Далай-Эрдэнийн “Буган сүлдний мөрөөр” бие даасан уран зургийн үзэсгэлэн Монголын Театрын музейн үзэсгэлэнгийн танхимд нээлтээ хийлээ. Үзэсгэлэн нь “Соёлын бүтээлч сар” аяны хүрээнд зохион байгуулагдаж байна.\nҮзэсгэлэнд нүүдэлчдийн эртний түүх, соёл, буган чулуун хөшөөний дахин давтагдашгүй хээ угалз, далд бэлгэдлийг орчин үеийн уран зургийн өнгө аястай хослуулан буулгасан бүтээлүүд дэлгэгдсэн байна.\nҮзэсгэлэнгийн нээлтэд “Анима” дүрслэх урлаг, дизайны сургуулийн захирал Я.Булган, Хөвсгөл аймгийн Хөгжимт драмын театрын дарга Ж.Даваадамдин нар оролцож, уран бүтээлчид баяр хүргэсэн үг хэлэв. “Алтай” хамтлаг өвөрмөц хөгжим, язгуур урлагийн аялгуугаар зочдын сонорыг мялаажээ.\nҮзэсгэлэн нь Хөвсгөл аймгийн Хөгжимт драмын театрын 50 жилийн ойд зориулсан бөгөөд буган чулуун хөшөөний соёлын өвийг олон нийтэд сурталчлан таниулах зорилготой юм.", "textEn": "The solo painting exhibition In the Footsteps of the Deer Stones by B. Dalai-Erdene, a Cultural Leading Worker of Mongolia, has opened at the exhibition hall of the Mongolian Theatre Museum. The exhibition is organised as part of the Cultural Creative Month campaign.\nOn display are works that combine the ancient history and culture of nomads and the unique patterns and hidden symbolism of deer stones with the colours of contemporary painting.\nThe opening was attended by Ya. Bulgan, director of the Anima School of Fine Arts and Design, and J. Davaadamdin, director of the Khuvsgul Province Music Drama Theatre, who congratulated the artist. The Altai band delighted guests with unique music and folk melodies.\nThe exhibition is dedicated to the 50th anniversary of the Khuvsgul Province Music Drama Theatre and aims to promote the cultural heritage of the deer stones to the public.", "time": "8 цаг", "timeEn": "8 hours", "title": "“Буган сүлдний мөрөөр” уран зургийн үзэсгэлэн нээлтээ хийлээ", "titleEn": "'In the Footsteps of the Deer Stones' art exhibition opens"},
  {"cat": "tech", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ghanaian%20sign%20language%20interpreter%20working%20at%20University%20of%20Education%20Winneba.jpg?width=760", "text": "Монголын гарааны бизнесийн PeLink баг хиймэл оюун ухаанд суурилсан дохионы хэлний хөрвүүлэгч төхөөрөмжөөрөө Creative Young Entrepreneur (CYE) дэлхийн уралдаанд хоёрдугаар байр эзэлж, түүхэн амжилт үзүүллээ. Уралдаан Филиппин Улсын Кларк хотноо арваннэгдүгээр сарын 11-15-нд болсон JCI байгууллагын Дэлхийн чуулганы үеэр явагдсан байна.\nЗалуу бизнес эрхлэгч М.Төрмөнхөөр ахлуулсан PeLink баг сонсгол, хэл ярианы бэрхшээлтэй иргэдийн бусадтай харилцах боломжийг нэмэгдүүлэх зорилготой шийдэл бүтээсэн бөгөөд уг төхөөрөмж нь дохионы хэлийг хиймэл оюун ухааны тусламжтайгаар хөрвүүлдэг байна.\nPeLink баг “STARTUP 2026” улсын уралдаанд 128 гарааны бизнесээс шалгарч хоёрдугаар байр эзэлж, 17 сая төгрөгийн шагнал хүртсэн бөгөөд Технож Бизнес Инкубатор төвийн үүсгэн байгуулагч Г.Галаарийдийн нэрэмжит 5 сая төгрөгийн тусгай шагналыг мөн авчээ.\nУралдааны шилдэг гурван баг болох Siserion, PeLink, Huuli Tech нар JCI-ийн Ази, Номхон далайн бүсийн CYE төсөлд эх орноо төлөөлөн оролцох эрх авч, энэ шатанд PeLink баг амжилттай давж, дэлхийн финалд шалгарсан байна. JCI Монгол байгууллагын зүгээс энэ амжилтыг Монголын залуу энтрепренерүүдийн авьяас, тууштай хөдөлмөрийн үр дүн гэж үнэлжээ.", "textEn": "Mongolia's startup PeLink has taken second place at the Creative Young Entrepreneur (CYE) World Competition with its artificial-intelligence-based sign-language translator device, a historic achievement. The competition took place during the JCI World Congress in Clark, Philippines, on November 11-15.\nLed by young entrepreneur M. Turmunkh, the PeLink team built a solution to improve communication for people with hearing and speech impairments: the device translates sign language with the help of artificial intelligence.\nPeLink finished second among 128 startups in the national STARTUP 2026 competition, winning a 17 million tugrik prize and a special 5 million tugrik prize named after G. Galaarid, founder of the Techno Business Incubator Centre.\nThe top three teams — Siserion, PeLink and Huuli Tech — earned the right to represent Mongolia in JCI's Asia-Pacific CYE programme, where PeLink advanced to the world final. JCI Mongolia called the achievement the result of the talent and persistent work of Mongolia's young entrepreneurs.", "time": "8 цаг", "timeEn": "8 hours", "title": "Монголын PeLink баг дохионы хэлний AI хөрвүүлэгчээрээ дэлхийн уралдаанд хоёрдугаар байр эзлэв", "titleEn": "Mongolia's PeLink takes second place at world contest with AI sign-language translator"}
];



function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-11-30", "items": [{"code": "USD", "mnt": 3609.29, "chg": 0}, {"code": "EUR", "mnt": 3961.74, "chg": 0}, {"code": "JPY", "mnt": 22.65, "chg": 0}, {"code": "CNY", "mnt": 542.4, "chg": 0}, {"code": "KRW", "mnt": 2.7, "chg": 0}, {"code": "RUB", "mnt": 43.92, "chg": 0}, {"code": "GBP", "mnt": 4735.75, "chg": 0}]};
let WEATHER = [
  {"city": "Улаанбаатар", "cityEn": "Ulaanbaatar", "lat": 47.9212, "lon": 106.9186, "tz": "Asia/Ulaanbaatar", "temp": -12, "code": 1},
  {"city": "Токио", "cityEn": "Tokyo", "lat": 35.6762, "lon": 139.6503, "tz": "Asia/Tokyo", "temp": 4, "code": 0},
  {"city": "Сөүл", "cityEn": "Seoul", "lat": 37.5665, "lon": 126.978, "tz": "Asia/Seoul", "temp": 4, "code": 2},
  {"city": "Бээжин", "cityEn": "Beijing", "lat": 39.9042, "lon": 116.4074, "tz": "Asia/Shanghai", "temp": -2, "code": 0},
  {"city": "Москва", "cityEn": "Moscow", "lat": 55.7558, "lon": 37.6173, "tz": "Europe/Moscow", "temp": -4, "code": 1}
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
  {"yt": "q4gpwSKVrp8", "title": "НЭГ БООДОЛ НОГООН ТЭЖЭЭЛ 18 МЯНГАН ТӨГРӨГ", "titleEn": "A bundle of green fodder costs 18,000 tugrik", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "y_5-Mus-0nM", "title": "1072 ХУВЬЦААГ ӨВЛҮҮЛЭХ АЖИЛ 17 ХУВЬТАЙ БАЙНА", "titleEn": "Inheritance of 1,072 shares is 17 percent complete", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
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
