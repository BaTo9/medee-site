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

// ===== Бодит мэдээнүүд (2026-12-22) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=1000", "title": "Г.Занданшатар Ерөнхийлөгчийн сонгуулийн МАН-ын сунгаанд өрсөлдөхөө зарлалаа", "titleEn": "G. Zandanshatar announces bid in MPP primary for presidential election", "time": "20 мин", "timeEn": "20 min", "text": "Монгол Улсын 34 дэх Ерөнхий сайд Г.Занданшатар 2027 оны хоёрдугаар сарын 25-нд болох ээлжит бус Ерөнхийлөгчийн сонгуульд нэр дэвшигчийг тодруулах Монгол Ардын намын дотоод сунгаанд өрсөлдөхөө албан ёсоор мэдэгдлээ. Тэрээр энэ тухайгаа Сүхбаатар талбайгаас хийсэн дүрс бичлэгээр олон нийтэд зарласан байна.\n\nИнгэснээр намуудын дотоод өрсөлдөөн улам ширүүсэж байна. Эдийн засаг, хөгжлийн сайд Ж.Энхбаяр, Боловсролын сайд Л.Энх-Амгалан нарын зэрэг гишүүд мөн сунгаанд оролцохоо өмнө нь мэдэгдээд байсан бол Г.Занданшатарын шийдвэр сунгааны өрсөлдөөнийг шинэ шатанд гаргалаа гэж ажиглагчид үзэж байна.\n\nУлсын Их Хуралд суудалтай намууд нэр дэвшигчдээ 2027 оны нэгдүгээр сарын 15-17-ны өдрүүдэд тодруулах ёстой. Үүний дараа нэр дэвшигчид Сонгуулийн ерөнхий хороонд бүртгүүлж, сонгуулийн сурталчилгаа албан ёсоор эхлэх юм.\n\nЭэлжит бус сонгуулийн бэлтгэлийн хүрээнд Улсын Их Хурал холбогдох тогтоолыг баталж, Сонгуулийн ерөнхий хороо гадаадад байгаа иргэдийн санал хураалт болон техникийн бэлэн байдлыг хангахаар ажиллаж байна. Сонгууль болоход хоёр сар гаруйн хугацаа үлдээд байна.", "textEn": "Former Prime Minister G. Zandanshatar, Mongolia's 34th premier, has formally announced that he will compete in the Mongolian People's Party's internal primary to select its candidate for the snap presidential election on February 25, 2027. He made the announcement in a video recorded at Sukhbaatar Square.\n\nHis entry intensifies the parties' internal contests. Economy and Development Minister J. Enkhbayar and Education Minister L. Enkh-Amgalan are among those who had already declared, and observers say Zandanshatar's decision takes the primary race to a new level.\n\nParties holding seats in parliament must choose their nominees between January 15 and 17, 2027. Candidates will then register with the General Election Commission before official campaigning begins.\n\nAs part of preparations for the snap election, parliament has adopted a related resolution, and the election commission is working on technical readiness and ballots for citizens living abroad. Just over two months remain until polling day."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=760", "title": "Ерөнхий сайд төрийн өмчит 107 аж ахуйн нэгжийг шинэчлэх төлөвлөгөөг өргөн барилаа", "titleEn": "PM submits plan to restructure 107 state-owned enterprises", "time": "40 мин", "timeEn": "40 min", "text": "Ерөнхий сайд Н.Учрал төрийн өмчит аж ахуйн нэгжүүдийн өмчлөлийн бодлогын хүрээнд нийт 169 компанийн 107-г нь шинэчлэх төлөвлөгөөг Улсын Их Хуралд өргөн барилаа гэж МОНЦАМЭ мэдээллээ. Энэ нь нийт нэгжийн 63 орчим хувьтай тэнцэж байна.\n\nТөлөвлөгөөнд зарим компанийг нэгтгэх, татан буулгах, эрх зүйн хэлбэр болон төрийн эзэмшлийн хувийг өөрчлөх арга хэмжээг тусгажээ. Тухайлбал, Эрдэнэт үйлдвэрийг компани болгон өөрчилж, иргэн бүрд жилийн ногдол ашгийн 24 хувийг хүртэх давуу эрхийн хувьцааг үнэ төлбөргүй эзэмшүүлэх санал багтсан байна.\n\nЗасгийн газрын мэдээлснээр 2025 оны эцсийн байдлаар төрийн өмчит болон төрийн өмчийн оролцоотой хуулийн этгээдүүд 60 их наяд төгрөгийн хөрөнгө удирдаж, 25.3 их наяд төгрөгийн борлуулалт хийсэн ч цэвэр ашиг нь 1.7 их наяд төгрөг байжээ.\n\nХэрэгжилтийг гурван үе шаттайгаар явуулахаар төлөвлөж байгаа бөгөөд 2027 онд компани бүрийн өмчлөлийн үндэслэл, ангилал, ногдол ашгийн бодлогыг тодорхой болгохоос эхлэх юм.", "textEn": "Prime Minister N. Uchral has submitted to parliament a state-ownership plan that would restructure 107 of 169 state-owned enterprises, MONTSAME reported. That is about 63 percent of all such entities.\n\nThe plan envisages merging or liquidating some companies and changing the legal form or state stake of others. It includes a proposal to turn Erdenet Mining Corporation into a company and issue free preferred shares to every citizen, carrying 24 percent of its annual dividends.\n\nAccording to the government, at the end of 2025 state-owned and state-affiliated entities managed 60 trillion tugrik in assets and made 25.3 trillion tugrik in sales, yet their net profit was only 1.7 trillion tugrik.\n\nImplementation is planned in three phases, starting in 2027 with setting each company's ownership rationale, classification, dividend policy and performance evaluation."}, {"id": 3, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Courtroom%20One%20Gavel%20-%20Flickr%20-%20Joe%20Gratz.jpg?width=760", "title": "Авлигаар олсон хөрөнгийг хураах тухай хуулийн төслийг өргөн мэдүүллээ", "titleEn": "Bill on confiscating assets obtained through corruption submitted to parliament", "time": "1 цаг", "timeEn": "1 hr", "text": "Авлига, албан тушаалын гэмт хэргээр хууль бусаар олсон хөрөнгийг хураан авах эрх зүйн зохицуулалтыг бий болгох хуулийн төслийг Улсын Их Хуралд өргөн мэдүүлсэн тухай МОНЦАМЭ мэдээллээ.\n\nТөсөл нь нийтийн албан тушаалтнуудын хууль бус хөрөнгийг иргэний нэхэмжлэл, нөхөн төлбөрийн замаар буцаан авах боломжийг нээх зорилготой. Холбогдох байнгын хороо төслийг арванхоёрдугаар сарын 22-нд хэлэлцэх хуваарьтай байна.\n\nСүүлийн өдрүүдэд Эрдэнэт үйлдвэрт Авлигатай тэмцэх газраас нэгжлэг хийж, зарим өрөөг лацдсан тухай мэдээлэл олон нийтийн анхаарлыг татаж, төрийн өмчийн компанийн засаглал, ил тод байдлын асуудал дахин хөндөгдөж байна.\n\nХууль батлагдвал хөрөнгө хураах ажиллагааны үндэслэл, шүүхийн хяналт болон хохирогчийн эрхийг хамгаалах зохицуулалт тодорхой болох юм. Төслийн эцсийн хэлэлцүүлгийн явцыг Улсын Их Хурлын хуралдаанаар шийдвэрлэнэ.", "textEn": "A draft law creating a legal framework to confiscate assets obtained illegally through corruption and abuse of office has been submitted to parliament, MONTSAME reported.\n\nThe bill aims to open a route, through civil claims and recovery, to reclaim unlawful assets of public officials. A standing committee is scheduled to discuss it on December 22.\n\nIn recent days, reports that the Independent Authority Against Corruption searched and sealed offices at Erdenet Mining Corporation have drawn public attention and revived debate about governance and transparency at state-owned companies.\n\nIf adopted, the law would clarify the grounds for confiscation, judicial oversight and protection of victims' rights. Its final passage will be decided in parliamentary sittings."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=760", "title": "Донтолттой тэмцэх үндэсний хөтөлбөр хэрэгжүүлэхээр боллоо", "titleEn": "Government to implement national program to combat addiction", "time": "1 цаг", "timeEn": "1 hr", "text": "Засгийн газар донтолттой тэмцэх үндэсний хөтөлбөр хэрэгжүүлэхээр болсон тухай МОНЦАМЭ мэдээллээ. Хөтөлбөр нь архи, мансууруулах бодис болон бусад төрлийн донтолтоос урьдчилан сэргийлэх, эмчлэх, нөхөн сэргээх үйлчилгээг өргөтгөхөд чиглэх юм.\n\nМэргэжилтнүүдийн онцолж буйгаар донтолт нь зөвхөн эрүүл мэндийн бус, гэр бүл, хөдөлмөр эрхлэлт болон нийгмийн аюулгүй байдалд нөлөөлдөг өргөн хүрээний асуудал. Иймээс хөтөлбөрт салбар дундын хамтын ажиллагааг чухалчилж байна.\n\nХөтөлбөрийн хүрээнд эрт илрүүлэг, зөвлөгөө мэдээллийн үйлчилгээг хүртээмжтэй болгох, мэргэшсэн боловсон хүчин бэлтгэх зэрэг арга хэмжээг шат дараатай хэрэгжүүлэхээр төлөвлөжээ.\n\nХэрэгжилтийн явц, үр дүнг холбогдох байгууллагууд олон нийтэд тогтмол мэдээлэх юм. Иргэд донтолтын талаарх мэдээлэл, тусламжийг эрүүл мэндийн байгууллагуудаас авах боломжтой.", "textEn": "The government will implement a national program to combat addiction, MONTSAME reported. The program will focus on preventing addiction to alcohol, narcotics and other substances, and on expanding treatment and rehabilitation services.\n\nSpecialists stress that addiction is not only a health issue but also affects families, employment and public safety, so the program emphasises cooperation across sectors.\n\nPlanned measures include making early detection and counselling more accessible and training specialised personnel, to be rolled out in stages.\n\nRelevant agencies will report regularly to the public on implementation and results. Citizens can seek information and help on addiction from health institutions."}, {"id": 5, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016-03-16%20State%20Minister%20Addresses%20Mobile%20Phone%20Ceos%20Dhaka%20Biometric%20Sim%20Registration%20Meeting%20%28PID-0055381%29.jpg?width=760", "title": "Цахим залилангаас сэргийлэх улсын хэмжээний аян эхэллээ", "titleEn": "Nationwide campaign launched to prevent online fraud", "time": "2 цаг", "timeEn": "2 hrs", "text": "Эрх бүхий байгууллагууд цахим залилангаас урьдчилан сэргийлэх улсын хэмжээний аяныг эхлүүлсэн тухай МОНЦАМЭ мэдээллээ. Сүүлийн жилүүдэд нийгмийн сүлжээ, хуурамч зар болон бусдын нэр барьсан мессежээр иргэдийг залилах тохиолдол нэмэгдэж байгаа нь аяны гол шалтгаан болжээ.\n\nАяны хүрээнд иргэдэд сэжигтэй холбоос руу орохгүй байх, нэг удаагийн нууц кодыг хэнд ч дамжуулахгүй байх, мөнгө шилжүүлэхээсээ өмнө хүлээн авагчийг нягтлах зэрэг энгийн боловч чухал зөвлөмжийг хүргэж байна.\n\nМэргэжилтнүүд албан ёсны байгууллага хэзээ ч нууц үг, картын мэдээлэл асуудаггүйг сануулж, сэжигтэй тохиолдолд цагдаагийн байгууллагад нэн даруй мэдэгдэхийг уриалж байна.\n\nАян орон даяар үргэлжлэх бөгөөд мэдээллийг хэвлэл мэдээлэл болон цахим сувгаар тогтмол түгээх юм.", "textEn": "Authorities have launched a nationwide campaign to prevent online fraud, MONTSAME reported. A rise in cases involving social media, fake advertisements and messages impersonating others is the main reason for the campaign.\n\nCitizens are being advised not to open suspicious links, never to share one-time passcodes, and to verify the recipient carefully before transferring money — simple but important precautions.\n\nSpecialists remind the public that legitimate institutions never ask for passwords or card details, and urge people to report suspicious cases to the police immediately.\n\nThe campaign will run across the country, with information distributed regularly through media and online channels."}, {"id": 6, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "COP17-д 411.9 тэрбум төгрөг зарцуулснаас аудит 175.7 тэрбумын зөрчил илрүүлжээ", "titleEn": "COP17 mobilised 411.9 billion MNT as audit flags 175.7 billion in discrepancies", "time": "30 мин", "timeEn": "30 min", "text": "Монгол Улс Цөлжилттэй тэмцэх тухай НҮБ-ын конвенцын талуудын 17 дугаар бага хурал (COP17)-ыг зохион байгуулахад нийт 411.9 тэрбум төгрөг дайчилсан тухай Байгаль орчин, хүнс, хөдөө аж ахуйн байнгын хорооны хуралдаанд танилцууллаа.\n\nБайгаль орчин, уур амьсгалын өөрчлөлтийн сайд Ц.Сандаг-Очирын мэдээлснээр уг дүнгийн 326.9 тэрбум нь улсын төсвөөс, 67.2 тэрбум нь нийслэлийн төсвөөс, 17.7 тэрбум нь дотоод, гадаадын хандив болон түрээсийн орлогоос бүрдсэн байна. Монгол Улс зохион байгуулах эрхийг 2022 онд авсан юм.\n\nХарин Үндэсний аудитын газар санхүүгийн болон нийцлийн шалгалтаар 175.7 тэрбум төгрөгийн зөрчил илрүүлсэн нь гишүүдийн шүүмжлэлийг дагууллаа. Анхны төсөв болон эцсийн зарцуулалтын зөрүү олон нийтийн сүлжээнд ч маргаан үүсгээд байна.\n\nБайнгын хороо цаашид зарцуулалтын дэлгэрэнгүй тайланг нягталж, хариуцлагын асуудлыг хэлэлцэхээр боллоо.", "textEn": "Parliament's Standing Committee on Environment, Food and Agriculture heard that Mongolia mobilised a total of 411.9 billion tugrik to host COP17, the 17th Conference of the Parties to the UN Convention to Combat Desertification.\n\nEnvironment and Climate Change Minister Ts. Sandag-Ochir said the total comprised 326.9 billion tugrik from the state budget, 67.2 billion from Ulaanbaatar's municipal budget and 17.7 billion from domestic and foreign donations and rental revenue. Mongolia won hosting rights in 2022.\n\nThe National Audit Office, however, identified 175.7 billion tugrik in financial and compliance discrepancies, sparking criticism from lawmakers. The gap between initial estimates and final spending also drew debate on social media.\n\nThe committee will further examine the detailed spending report and discuss accountability."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kathipara%20junction.jpg?width=760", "title": "Монголбанк бодлогын хүүг 12.5 хувьд хэвээр үлдээж, нөөцийн хувь хэмжээг нэмлээ", "titleEn": "Mongolbank holds policy rate at 12.5% and raises reserve requirement", "time": "2 цаг", "timeEn": "2 hrs", "text": "Монголбанкны Мөнгөний бодлогын хороо арванхоёрдугаар сарын 16-17-нд хуралдаж, бодлогын хүүг 12.5 хувьд хэвээр үлдээх шийдвэр гаргалаа. Харин банкуудын төгрөгийн заавал байлгах нөөцийн хувь хэмжээг 0.5 нэгж хувиар нэмэгдүүлж 15 хувьд хүргэсэн нь мөнгөний бодлогыг чангаруулсан алхам боллоо.\n\nАрваннэгдүгээр сард улсын хэмжээнд инфляц 14 хувь, Улаанбаатарт 12.9 хувь болж, гурав дахь сардаа дараалан өссөн байна. Өсөлтөд голчлон шатахуун болон импортын барааны үнэ нөлөөлжээ.\n\nЭдийн засаг оны эхний гурван улиралд 7.3 хувиар өссөн боловч өрхийн бодит хэрэглээ хоёр улирал дараалан буурсан үзүүлэлттэй байна.\n\nТөв банк цаашид нөөцийн бааз суурийг үе шаттайгаар өргөтгөхөөр төлөвлөж байгаагаа мэдэгдсэн бөгөөд инфляцын дарамтыг бууруулах нь бодлогын тэргүүлэх зорилт хэвээр байна.", "textEn": "The Bank of Mongolia's Monetary Policy Committee, meeting on December 16-17, kept the policy rate at 12.5 percent while raising banks' tugrik reserve requirement by 0.5 percentage points to 15.0 percent, a tightening step.\n\nAnnual inflation reached 14.0 percent nationwide in November and 12.9 percent in Ulaanbaatar, rising for a third straight month, driven mainly by fuel and imported goods prices.\n\nThe economy grew 7.3 percent in the first three quarters, while real household consumption shrank for two consecutive quarters.\n\nThe central bank said it plans further staged steps on the reserve base, and that easing inflation pressure remains its policy priority."}, {"id": 8, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Canada%20ottawa%20parliament%20monument%20landscape-1051590.jpg?width=760", "title": "Франц цөмийн хөдөлгүүртэй шинэ нисэх онгоц тээвэрлэгч бүтээнэ гэж Макрон мэдэгдлээ", "titleEn": "France to build new nuclear-powered aircraft carrier, Macron says", "time": "1 цаг", "timeEn": "1 hr", "text": "Франц улс цөмийн хөдөлгүүртэй шинэ нисэх онгоц тээвэрлэгч хөлөг онгоцны бүтээн байгуулалтыг эхлүүлэхээр болсныг Ерөнхийлөгч Эммануэль Макрон ням гарагт мэдэгдлээ.\n\nШинэ хөлөг нь одоо ашиглагдаж байгаа «Шарль де Голль» хөлгийг залгамжлах бөгөөд Францын тэнгисийн цэргийн алс далайн ажиллагааны чадавхыг урт хугацаанд хадгалах зорилготой.\n\nМэдэгдэл Европын аюулгүй байдлын орчин хурцадмал хэвээр байгаа үед гарч байгаа бөгөөд Франц улс батлан хамгаалах салбарын бие даасан байдлаа бэхжүүлэх бодлого баримталж байна.\n\nБүтээн байгуулалтын хуваарь болон өртгийн дэлгэрэнгүйг холбогдох байгууллагууд цаашид танилцуулах юм.", "textEn": "France will begin construction of a new nuclear-powered aircraft carrier, President Emmanuel Macron said on Sunday.\n\nThe new vessel will succeed the Charles de Gaulle and is intended to preserve the French navy's long-range operational capability over the long term.\n\nThe announcement comes amid continued tension in Europe's security environment, as France pursues a policy of strengthening its defence independence.\n\nRelevant authorities will present further details on the construction schedule and cost."}, {"id": 9, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/%D0%9A%D1%80%D1%8B%D0%BC%D1%81%D0%BA%D0%B8%D0%B9%20%D0%BC%D0%BE%D1%81%D1%82%2021%20%D0%B4%D0%B5%D0%BA%D0%B0%D0%B1%D1%80%D1%8F%202019%20%D0%B3%D0%BE%D0%B4%D0%B0.jpg?width=760", "title": "Украины цохилтын дараа Керчийн гүүрний төмөр замын хөдөлгөөн саатлаа", "titleEn": "Rail traffic halted on Kerch Bridge after Ukrainian strike", "time": "1 цаг", "timeEn": "1 hr", "text": "Украины тал Оросыг эзлэгдсэн Крымыг холбодог Керчийн гүүр рүү цохилт өгсний улмаас төмөр замын хөдөлгөөн саатсан тухай мэдээллүүд гарлаа. Украины Зэвсэгт хүчний жанжин штаб шөнийн олон үе шаттай ажиллагаагаар гүүрний төмөр замын хэсэг болон нуман тулгуурыг онилсон гэж мэдэгдсэн байна.\n\nСүүлийн мэдээллээр гүүрний хөдөлгөөн хэсэгчлэн сэргэсэн боловч аюулгүй байдлын шалгалт үргэлжилж байна. 19 км урт уг гүүр нь Крымын хангамжийн гол шугамын нэг юм.\n\nОросын талаас хохирлын талаар дэлгэрэнгүй мэдээлэл өгөөгүй байгаа бөгөөд талуудын мэдээлэл зөрүүтэй хэвээр байна.\n\nГүүр рүү чиглэсэн цохилт нь дайн үргэлжилж буй энэ үед ложистикийн дэд бүтэц өрсөлдөөний гол бай хэвээр байгааг харуулж байна.", "textEn": "Rail traffic was halted after a Ukrainian strike on the Kerch Bridge linking Russia to occupied Crimea, according to reports. Ukraine's General Staff said a multi-stage overnight operation targeted the bridge's railway section and arch support.\n\nTraffic has since partially resumed, but security checks continue. The 19-kilometre bridge is one of Crimea's main supply lines.\n\nRussia has not provided detailed information on damage, and the sides' accounts continue to differ.\n\nThe strike shows that logistics infrastructure remains a central target as the war continues."}, {"id": 10, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/9358060%20Sea%20Cargo%20Express.jpg?width=760", "title": "АНУ-д өвлийн шуурга Зул сарын аяллыг саатуулж болзошгүй байна", "titleEn": "Winter storm threatens Christmas travel in the United States", "time": "2 цаг", "timeEn": "2 hrs", "text": "АНУ-ын баруун хойд нутгаар өвлийн хүчтэй шуурга дэгдэж, мянга мянган хэрэглэгч цахилгаангүй болоод байна. Цаг уурчид шуурга Зул сарын баярын аяллын оргил үед зам тээврийн хөдөлгөөнд ноцтой саад учруулж болзошгүйг анхааруулж байна.\n\nЦас, мөстөлт болон хүчтэй салхины улмаас зарим муж улсад зам хаагдаж, нислэгүүд хойшлох эрсдэл нэмэгдэж байна. Эрчим хүчний компаниуд гэмтэл саатлыг арилгахаар ажиллаж байна.\n\nЭрх баригчид иргэдийг цаг агаарын мэдээг тогтмол шалгаж, зайлшгүй бус тохиолдолд холын замд гарахгүй байхыг зөвлөж байна.\n\nШуурганы чиглэл ирэх өдрүүдэд зүүн тийш шилжих төлөвтэй байгаа тул бэлэн байдлын арга хэмжээг өргөтгөж байна.", "textEn": "A powerful winter storm has hit the northwestern United States, leaving thousands of customers without power. Forecasters warn the storm could seriously disrupt travel during the peak Christmas holiday period.\n\nSnow, ice and strong winds have raised the risk of road closures and flight delays in several states. Power companies are working to repair outages.\n\nAuthorities advise residents to check weather updates regularly and to avoid long journeys unless necessary.\n\nThe storm is expected to move eastward in the coming days, and preparedness measures are being expanded."}, {"id": 11, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bank%20of%20Japan%20building%20%2814490%29.jpg?width=760", "title": "Франц, Украин баллистик пуужингийн хамгаалалтын хамтын ажиллагааг хэлэлцлээ", "titleEn": "France and Ukraine discuss ballistic missile defence cooperation in Paris", "time": "3 цаг", "timeEn": "3 hrs", "text": "Францын Ерөнхийлөгч Эммануэль Макрон, Украины Ерөнхийлөгч Володимир Зеленский нар Парист уулзаж, Украины агаарын хамгаалалтыг өргөтгөх баллистик пуужингийн хамгаалалтын эвслийн асуудлыг хэлэлцлээ.\n\n«Freyja» хэмээх төслийн хүрээнд Европын мэдлэг туршлагыг Украины бодит туршлагатай хослуулан, ирж буй баллистик пуужинг хот, иргэд болон чухал дэд бүтцэд хүрэхээс өмнө саатуулах чадвартай системийг хөгжүүлэх зорилготой байна.\n\nМакроны зөвлөхийн мэдээлснээр анхны туршилтыг 2027 оны дундуур хийж, үйлдвэрлэлийг оны эцсээр эхлүүлэх боломжтой гэж үзэж байна. Санхүүжилтийн асуудлыг ч уулзалтаар хэлэлцжээ.\n\nМакрон Украин энх тайвныг эрмэлзэж ирснийг онцолж, Франц улс Украин болон Европын аюулгүй байдлыг хангах байр сууриа үргэлжлүүлэн баримтлахаа мэдэгдлээ.", "textEn": "French President Emmanuel Macron and Ukrainian President Volodymyr Zelenskyy met in Paris to discuss a ballistic missile defence coalition aimed at expanding Ukraine's air defences.\n\nUnder the 'Freyja' project, the aim is to combine European know-how with Ukrainian battlefield experience to develop a system capable of intercepting ballistic missiles before they strike cities, civilians and critical infrastructure.\n\nAn adviser to Macron said first tests could take place in mid-2027, with initial production possible by the end of that year. Funding was also discussed at the meeting.\n\nMacron stressed that Ukraine has sought peace, and said France will continue to champion the security of both Ukraine and Europe."}, {"id": 12, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Giovanni%20Zanchini%20-%20Marcia%20della%20pace%20Trieste%20-%20Sarajevo%201991%20%2801%29.jpg?width=760", "title": "Хятадад MERS-ийн гурван тохиолдол бүртгэгдэж, нэг хүн нас баржээ", "titleEn": "China reports three MERS cases including one death, WHO says", "time": "3 цаг", "timeEn": "3 hrs", "text": "Хятад улсад Ойрхи Дорнодын амьсгалын хам шинжийн коронавирус (MERS)-ийн гурван тохиолдол бүртгэгдэж, тэдгээрийн нэг нь нас барсан тухай Дэлхийн эрүүл мэндийн байгууллага мэдээллээ. Энэ нь 2015 оноос хойш тус улсад батлагдсан анхны халдварууд юм.\n\nЭрүүл мэндийн байгууллагууд халдварын эх үүсвэрийг тогтоох, ойрын хавьтлуудыг хянах ажлыг хийж байна. MERS нь хүнээс хүнд амархан тархдаггүй боловч эмнэлгийн орчинд тархах эрсдэлтэй гэж мэргэжилтнүүд үздэг.\n\nОдоогоор өргөн хүрээний дэгдэлтийн шинж тэмдэг илрээгүй байгаа бөгөөд хяналт, тандалтыг чангатгасан байна.\n\nДЭМБ нөхцөл байдлыг үргэлжлүүлэн хянаж, шаардлагатай зөвлөмжийг улс орнуудад хүргэх юм.", "textEn": "Three cases of Middle East respiratory syndrome coronavirus (MERS) have been reported in China, including one death, according to the World Health Organization. They are the country's first confirmed infections since 2015.\n\nHealth authorities are working to identify the source of infection and monitor close contacts. Specialists say MERS does not spread easily between people, but can spread in healthcare settings.\n\nThere is currently no sign of a wider outbreak, and surveillance has been strengthened.\n\nThe WHO will continue to monitor the situation and provide recommendations to countries as needed."}, {"id": 13, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/City%20and%20Suburban%2C%20Johannesburg%2C%202094%2C%20South%20Africa%20-%20panoramio.jpg?width=760", "title": "Өмнөд Африкт буудалцаан болж есөн хүн амиа алдлаа", "titleEn": "Nine killed in tavern shooting in South Africa", "time": "4 цаг", "timeEn": "4 hrs", "text": "Өмнөд Африкийн Йоханнесбургийн ойролцоо нэгэн уушийн газарт буутай этгээдүүд халдаж, есөн хүн амиа алдаж, арав орчим хүн шархадсан хэрэг гарлаа. Цагдаа нар сэжигтнүүдийг эрэн сурвалжилж байна.\n\nХэрэг ням гарагт гарсан бөгөөд халдлагын шалтгаан одоогоор тодорхойгүй байна. Шархадсан хүмүүсийг эмнэлэгт хүргэсэн байна.\n\nТус улсад сүүлийн жилүүдэд олон нийтийн газарт болсон буудалцааны хэрэг давтагдаж, зэвсгийн хяналт болон аюулгүй байдлын асуудал нийгмийн хэлэлцүүлгийн төвд байна.\n\nЦагдаагийн байгууллага хэргийн талаар мэдээлэлтэй иргэдийг холбогдохыг уриалж, мөрдөн шалгах ажиллагаа үргэлжилж байна.", "textEn": "Gunmen attacked a tavern near Johannesburg, South Africa, killing nine people and injuring about ten others. Police have launched a manhunt for the suspects.\n\nThe attack took place on Sunday, and its motive is not yet clear. The injured were taken to hospital.\n\nPublic shootings have recurred in the country in recent years, putting gun control and public safety at the centre of social debate.\n\nPolice urge anyone with information to come forward, and the investigation continues."}, {"id": 14, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/5.%20Islamic%20Solidarity%20Games%202021%20Konya%20Judo%20Women%20Team%20Turkey%2020220817%202.jpg?width=760", "title": "Б.Ганхайч жүдогийн «Мастерс»-аас мөнгөн медаль хүртлээ", "titleEn": "B. Gankhaich wins silver at the Judo Masters", "time": "30 мин", "timeEn": "30 min", "text": "Тажикистаны нийслэл Душанбе хотод болсон жүдо бөхийн «Мастерс» тэмцээнд Монголын тамирчин, олон улсын хэмжээний мастер Б.Ганхайч эмэгтэйчүүдийн 63 кг-ын жинд мөнгөн медаль хүртлээ гэж МОНЦАМЭ мэдээллээ.\n\nТэрээр «В» хэсгийг тэргүүлж, эхний тойрогт гоц мөргөсөн бөгөөд шөвгийн 16-д Косовогийн Лаура Фазлиуг, хэсгийн аваргын төлөө Польшийн Анжелика Сяманскаг, хагас шигшээд Хятадын Жун Лиг тус тус ялсан байна. Харин финалд Словенийн Каяа Кайзерт ялагджээ.\n\n2026 оны отгон тэмцээнээс хүртсэн энэ медаль нь түүнд дэлхийн чансааны 1260 оноо болон 10,200 еврогийн шагнал авчирсан бөгөөд шагналын 80 хувь нь тамирчинд, 20 хувь нь дасгалжуулагчид ногдох юм.\n\nЭнэ амжилтаар Монголын жүдочдын «Мастерс»-аас хүртсэн медаль 33 болж, түүний 10 нь мөнгөн медаль байна. Тэмцээнд 61 орны тамирчид оролцсоноос 23 нь медаль хүртжээ.", "textEn": "Mongolian judoka and International Master of Sport B. Gankhaich won a silver medal in the women's 63 kg division at the Judo Masters in Dushanbe, Tajikistan, MONTSAME reported.\n\nTop seed in Pool B, she received a first-round bye before defeating Kosovo's Laura Fazliu in the round of 16, Poland's Angelika Szymanska in the quarterfinals and China's Li Jun in the semifinals. She lost the final to Slovenia's Kaja Kajzer.\n\nThe medal at the final tournament of 2026 brings her 1,260 world ranking points and 10,200 euros in prize money, split 80 percent to the athlete and 20 percent to her coach.\n\nThe result takes Mongolia's all-time Masters medal tally to 33, including 10 silvers. Athletes from 61 countries competed, with 23 nations winning medals."}, {"id": 15, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Runners%20at%20Mile%2019%20Boston%20Marathon%202021.agr.jpg?width=760", "title": "Д.Гантулга Шантоугийн хагас марафонд түрүүллээ", "titleEn": "D. Gantulga wins the Shantou half marathon", "time": "1 цаг", "timeEn": "1 hr", "text": "Монголын хөнгөн атлетикийн үндэсний шигшээ багийн тамирчин, олон улсын хэмжээний мастер Д.Гантулга БНХАУ-ын Шантоу хотод болсон олон улсын хагас марафонд түрүүлж, алтан медаль хүртлээ.\n\nТэрээр 21.0975 км-ийн зайг 1 цаг 09 минут 02 секундэд туулсан байна. Уралдаан арванхоёрдугаар сарын 20-нд Гуандун мужид зохион байгуулагдсан бөгөөд уралдааны эхний хэсэгт түүнд хүндрэл тулгарсан ч төгсгөлийг амжилттай хийжээ.\n\nД.Гантулга үндэсний шигшээ баг болон «Монголын элит гүйгчид» клубийг төлөөлдөг бөгөөд марафон, хагас марафон болон 10,000 метрийн гүйлтээр олон улсын тэмцээнүүдээс медаль хүртэж, улсын аварга шалгаруулах тэмцээнд хоёр удаа түрүүлсэн тамирчин юм.\n\nТүүний хувийн дээд амжилт нь бүтэн марафонд 2 цаг 11 минут 18 секунд, хагас марафонд 1 цаг 02 минут 42 секунд байна.", "textEn": "Mongolian national athletics team member and International Master of Sport D. Gantulga won the international half marathon in Shantou, China, taking the gold medal.\n\nHe covered the 21.0975 km distance in 1 hour 9 minutes 2 seconds. The race was held on December 20 in Guangdong province, and although he faced difficulties in the early part, he finished strongly.\n\nGantulga represents the national team and the Mongolian Elite Runners club. He has won international medals in the marathon, half marathon and 10,000 metres, and is a two-time national champion.\n\nHis personal bests are 2 hours 11 minutes 18 seconds for the full marathon and 1 hour 2 minutes 42 seconds for the half marathon."}, {"id": 16, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gorkhi-Terelj%20National%20Park%2C%20Mongolia%20%28149196365%29.jpg?width=760", "title": "Ж.К.Роулинг «Харри Поттер»-ын хоёр шинэ ном гаргахаа зарлалаа", "titleEn": "J.K. Rowling announces two new Harry Potter books", "time": "2 цаг", "timeEn": "2 hrs", "text": "Зохиолч Ж.К.Роулинг 2027 оны хоёрдугаар сард «Харри Поттер» цувралын хоёр шинэ ном гаргахаа зарласан тухай олон улсын мэдээллийн хэрэгслүүд мэдээллээ.\n\nЭнэхүү зарлал дэлхий даяарх уншигчдын дунд ихээхэн сонирхол төрүүлж байна. Цуврал анх гарснаасаа хойш дэлхийн хамгийн их борлуулалттай номуудын нэг хэвээр байгаа билээ.\n\nШинэ номуудын агуулга болон дүрүүдийн талаарх дэлгэрэнгүй мэдээллийг хэвлэлийн газар одоогоор бүрэн зарлаагүй байна.\n\nНом гарах хугацаа ойртох тусам нэмэлт мэдээлэл болон урьдчилсан захиалгын талаар зарлах төлөвтэй байна.", "textEn": "Author J.K. Rowling has announced two new Harry Potter books to be released in February 2027, international media reported.\n\nThe announcement has generated considerable interest among readers worldwide. Since its first release, the series has remained one of the best-selling book series in the world.\n\nThe publisher has not yet fully disclosed details about the new books' content and characters.\n\nFurther information and pre-order details are expected to be announced as the release date approaches."}, {"id": 17, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ballot%20dropped%20into%20ballot%20box%202024%20Swedish%20EU%20election%20at%20St%C3%A5ngen%C3%A4sskolan%2C%20Brastad.jpg?width=760", "title": "Хиймэл оюун кибер дайны хэлбэрийг өөрчилж байгааг Microsoft-ийн тэргүүн анхаарууллаа", "titleEn": "Microsoft CEO warns AI is transforming cyber warfare", "time": "3 цаг", "timeEn": "3 hrs", "text": "Microsoft компанийн гүйцэтгэх захирал хиймэл оюун кибер дайны хэлбэрийг өөрчилж, халдагчдад урьд өмнө байгаагүй чадавх олгож байгааг анхааруулсан тухай мэдээллүүд гарлаа.\n\nТүүний хэлснээр дэвшилтэт загварууд нь байгууллагуудыг кибер хамгаалалтдаа ихээхэн зардал гаргахад хүргэж, хамгаалалтын зардлын дарамтыг байнгын болгож болзошгүй байна.\n\nЕвропын батлан хамгаалах компаниуд ч кибер халдлага, тагнуул болон хорлон сүйтгэх ажиллагааны болгоомжлолын улмаас аюулгүй байдлын арга хэмжээгээ чангатгаж байгаа нь энэ чиг хандлагыг харуулж байна.\n\nМэргэжилтнүүд байгууллагуудыг хиймэл оюуныг хамгаалалтад ашиглахын зэрэгцээ эрсдэлийн удирдлагаа шинэчлэхийг уриалж байна.", "textEn": "Microsoft's chief executive has warned that artificial intelligence is transforming cyber warfare and giving attackers unprecedented capabilities, according to reports.\n\nFrontier models, he said, could force organisations to spend heavily just to maintain cyber defence, creating a lasting financial burden.\n\nEuropean defence companies supporting Ukraine are also tightening security amid concerns about cyberattacks, surveillance and sabotage, reflecting the same trend.\n\nSpecialists urge organisations to use AI in defence while updating their risk management practices."}, {"id": 18, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Zud%202.JPG?width=760", "title": "Завханд өвөлжилтийн бэлтгэлийг шалгаж, тэжээлийн үнэ өссөнийг анхаарууллаа", "titleEn": "Zavkhan winter readiness reviewed as fodder costs rise and temperatures hit -42°C", "time": "1 цаг", "timeEn": "1 hr", "text": "Шадар сайд Завхан аймгийн өвөлжилтийн бэлтгэлийг шалгаж, малын тэжээлийн үнэ өсөж, агаарын температур хасах 42 хэмд хүрч байгаа нөхцөл байдалтай танилцлаа.\n\nАймгийн хэмжээнд өвөлжилт хүндэрч болзошгүй газруудад тэжээл, өвсний нөөцийг нэмэгдүүлэх, малчдад хүргэх ажлыг эрчимжүүлэх шаардлагатайг онцолсон байна.\n\nЦаг уурын байгууллагын мэдээллээр ойрын өдрүүдэд хүйтний эрч зарим нутгаар чанга хэвээр байх төлөвтэй байна. Ялангуяа голуудын хөндий, уулархаг нутгаар шөнөдөө ихээхэн хүйтэн байх нь ээ.\n\nОрон нутгийн удирдлагууд малчидтай байнгын холбоотой байж, шаардлагатай тусламжийг цаг алдалгүй хүргэхээр ажиллаж байна.", "textEn": "The Deputy Prime Minister reviewed winter readiness in Zavkhan province, where fodder costs are rising and temperatures have fallen to minus 42 degrees Celsius.\n\nHe stressed the need to increase fodder and hay reserves in areas where winter conditions could worsen, and to speed up delivery to herders.\n\nForecasters expect severe cold to persist in some areas in the coming days, especially at night in river valleys and mountainous areas.\n\nLocal authorities are keeping in constant contact with herders and working to deliver necessary assistance without delay.", "region": "zavkhan"}, {"id": 19, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Autumn%20in%20Northern%20Mongolia%20%28153412%20-%20am%20oli2%2020240926%20lrg%29.jpg?width=760", "title": "Хөвсгөл, Хэнтийн уулсаар цас орж, шуурга шуурна", "titleEn": "Snow and snowstorms forecast in Khuvsgul and Khentii mountains", "time": "2 цаг", "timeEn": "2 hrs", "text": "Цаг уур, орчны шинжилгээний газрын мэдээллээр арванхоёрдугаар сарын 22-ноос зарим нутгаар цас орж, цасан шуурга шуурах төлөвтэй байна. Өнөөдөр Хөвсгөл, Хэнтийн уулсаар цас орох бол 23-нд баруун аймгуудын зарим нутгаар үргэлжлэх нь ээ.\n\nАрванхоёрдугаар сарын 19-22-нд ихэнх нутгаар өдрийн хүйтэн бага зэрэг суларч тогтуун байсан бол цаашид байдал өөрчлөгдөхөөр байна. 24-нд зарим газар, 26-27-нд Алтайн уулсаар цас орох төлөвтэй.\n\nСалхи ихэнх хугацаанд секундэд 5-10 метр байх бол 23-нд Алтайн уулсаар, 24-нд Говь, талын нутгаар 12-14 метрт хүрч ширүүсэх нь ээ. Дархадын хотгор болон Завхан, Заг, Байдраг голын эхээр шөнөдөө хасах 36-41 хэм хүрч хүйтэрнэ.\n\nУлаанбаатарт ойрын 10 хоногт цас орохгүй, шөнөдөө хасах 24-29, өдөртөө хасах 13-18 хэм байх төлөвтэй байна. Иргэдийг цаг агаарын мэдээг анхаарч, хол замд гарахдаа бэлтгэлээ хангахыг анхааруулж байна.", "textEn": "Snow and snowstorms are forecast in parts of Mongolia from December 22, according to the national weather agency. Snow is expected in the Khuvsgul and Khentii mountains today, spreading to parts of the western provinces on December 23.\n\nDaytime cold had eased slightly with settled weather from December 19 to 22, but conditions are set to change. Snow is also forecast in some areas on December 24 and in the Altai mountains on December 26-27.\n\nWind will mostly blow at 5 to 10 metres per second, reaching 12 to 14 in the Altai on December 23 and in the Gobi and steppe on December 24. Nights in the Darkhad depression and at the sources of the Zavkhan, Zag and Baidrag rivers will fall to minus 36 to minus 41 degrees.\n\nIn Ulaanbaatar, no snow is forecast over the next 10 days, with nights at minus 24 to minus 29 and days at minus 13 to minus 18. Residents are advised to follow forecasts and prepare carefully for long journeys.", "region": "khuvsgul"}];

const RATES = {"date": "2026-12-22", "items": [{"code": "USD", "mnt": 3624.02, "chg": 1}, {"code": "EUR", "mnt": 3868.46, "chg": -1}, {"code": "JPY", "mnt": 22.41, "chg": -1}, {"code": "CNY", "mnt": 540.27, "chg": -1}, {"code": "KRW", "mnt": 2.72, "chg": 1}, {"code": "RUB", "mnt": 43.54, "chg": 1}, {"code": "GBP", "mnt": 4625.52, "chg": -1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -25,
    "code": 0
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 0,
    "code": 0
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -2,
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
    "temp": 1,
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
