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

// ===== Бодит мэдээнүүд (2026-12-21) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Boron%20mine%20pit.jpg?width=1000", "title": "Оюу толгойн ногдол ашгийг нэгдүгээр сард иргэдэд олгож эхэлнэ", "titleEn": "Oyu Tolgoi dividends to start reaching citizens in January", "time": "30 мин", "timeEn": "30 min", "text": "Оюу толгой ордоос 2027 онд Монголын талд ногдох үр өгөөжийг иргэдэд хүртээх тухай хуулийн төслийг Улсын Их Хурал хэлэлцэж эхэллээ. Засгийн газраас арванхоёрдугаар сарын 10-нд өргөн мэдүүлсэн уг төслийг Эдийн засгийн байнгын хороо дэмжиж, арванхоёрдугаар сарын 17-ны нэгдсэн хуралдаанаар хэлэлцэх эсэхийг 80.2 хувийн саналаар шийдвэрлэсэн байна.\n\nСангийн сайд З.Мэндсайханы мэдээлснээр ногдол ашгийн эхний мөнгөн урсгал ирэх оны нэгдүгээр сард орж ирэх бөгөөд иргэдийн дансанд шилжүүлэхээр төлөвлөж байна. Төлбөрийг Монголбанкаар дамжуулан олгох, төсвийн орлогод тооцохгүй байх, орлогын албан татвараас чөлөөлөх зохицуулалтыг төсөлд тусгажээ.\n\nНэг иргэнд ойролцоогоор 857 мянган төгрөг ногдохоор байгаа бөгөөд нийт дүн нь үе шаттайгаар олговол гурван их наяд төгрөгт хүрэх тооцоо гарсан байна. Ногдол ашгийг хоёр хувааж олговол инфляцад үзүүлэх нөлөө нь нэг удаа бүтнээр нь олгосноос бага байх тооцооллыг Сангийн яам танилцуулсан.\n\nХарин зарим гишүүн хувьцаа эзэмшигчидтэй хийх хэлэлцээ бүрэн шийдэгдээгүй байхад иргэдийн дунд хүлээлт үүсгэж байгааг анхааруулж байна. Хууль батлагдвал 2027 оны арванхоёрдугаар сарын 31-нийг хүртэл үйлчлэх юм.", "textEn": "Parliament has begun debating a bill to distribute to citizens the returns Mongolia will receive from the Oyu Tolgoi deposit in 2027. The government submitted the bill on December 10; the Economic Standing Committee backed it, and the December 17 plenary voted by 80.2 percent to hold a concept-level discussion.\n\nFinance Minister Z. Mendsaikhan said the first dividend cash flow will arrive in January next year and is planned to be transferred to citizens' accounts. The bill provides for payments to be made through the central bank, kept out of budget revenue and exempted from income tax.\n\nEach citizen would receive roughly 857,000 tugrik, and the total paid in phases is estimated at around three trillion tugrik. The Finance Ministry presented estimates showing that paying the dividend in two instalments would have a smaller effect on inflation than a single full payment.\n\nSome lawmakers, however, warned that expectations are being raised among citizens while negotiations with shareholders remain unresolved. If adopted, the law would apply until December 31, 2027."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=760", "title": "Ж.Энхбаяр Ерөнхийлөгчийн сонгуулийн сунгаанд өрсөлдөхөө мэдэгдлээ", "titleEn": "J. Enkhbayar announces he will join the presidential nomination race", "time": "1 цаг", "timeEn": "1 hr", "text": "Эдийн засаг, хөгжлийн сайд Ж.Энхбаяр Ерөнхийлөгчийн сонгуульд нэр дэвшигчийг тодруулах сунгаанд өрсөлдөхөө мэдэгдлээ. Тэргүүн Шадар сайдын албыг давхар хашдаг тэрээр энэ тухайгаа арванхоёрдугаар сарын 19-нд олон нийтэд зарласан байна.\n\nЭэлжит бус Ерөнхийлөгчийн сонгууль 2027 оны хоёрдугаар сарын 25-нд болох бөгөөд Улсын Их Хуралд суудалтай намууд нэр дэвшигчдээ нэгдүгээр сарын 15-17-ны өдрүүдэд тодруулах ёстой. Сонгууль болоход хоёр сар хүрэхгүй хугацаа үлдээд байгаа энэ үед намуудын дотоод сунгаа идэвхжиж байна.\n\nМонгол Ардын намаас УИХ-ын дарга асан М.Энхболд, гишүүн С.Амарсайхан, Б.Жавхлан, Ц.Даваасүрэн нар сунгаанд өрсөлдөхөө илэрхийлээд байгаа бол Ардчилсан намаас УИХ-ын дэд дарга Б.Пүрэвдорж дотоод сунгаанд оролцохоо мэдэгдсэн.\n\nЖ.Энхбаяр аль намын сунгаанд оролцохоо одоогоор тодорхой мэдэгдээгүй байна. Намууд нэр дэвшигчдээ тодруулсны дараа Сонгуулийн ерөнхий хороонд бүртгүүлэх үйл явц эхлэх юм.", "textEn": "Minister of Economy and Development J. Enkhbayar has announced that he will compete in the contest to select a presidential candidate. Enkhbayar, who also serves as First Deputy Prime Minister, made the announcement public on December 19.\n\nThe snap presidential election will be held on February 25, 2027, and parties holding seats in parliament must determine their nominees between January 15 and 17. With less than two months left before the vote, the parties' internal contests are gathering pace.\n\nFrom the Mongolian People's Party, former Speaker M. Enkhbold and MPs S. Amarsaikhan, B. Javkhlan and Ts. Davaasuren have said they will seek the nomination, while Deputy Speaker B. Purevdorj has announced he will take part in the Democratic Party's internal primary.\n\nEnkhbayar has not yet specified which party's contest he will enter. Once the parties choose their nominees, the registration process with the General Election Commission will begin."}, {"id": 3, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Courtroom%20One%20Gavel%20-%20Flickr%20-%20Joe%20Gratz.jpg?width=760", "title": "Гүтгэлгийг эрүүжүүлэх хуулийн төслийг Засгийн газар татаж авлаа", "titleEn": "Government withdraws bill that would have criminalised defamation", "time": "2 цаг", "timeEn": "2 hrs", "text": "Засгийн газар Эрүүгийн хуульд нэмэлт, өөрчлөлт оруулах тухай хуулийн төслийг Улсын Их Хурлаас татаж авлаа. Ерөнхий сайд Н.Учрал татаж авах тухай албан бичгийг арванхоёрдугаар сарын 17-нд УИХ-ын даргад хүргүүлж, Засгийн газрын арванхоёрдугаар сарын 16-ны хуралдааны тэмдэглэлийг хавсаргасан байна.\n\nТөслийг арванхоёрдугаар сарын 9-нд яаралтай горимоор өргөн мэдүүлсэн бөгөөд гүтгэлэг болон үндэсний аюулгүй байдлын эсрэг худал мэдээлэл тараах гэсэн хоёр шинэ гэмт хэргийг бий болгохоор тусгасан байв. Гүтгэлэгт торгууль, нийтэд тустай ажил хийлгэх, хүндрүүлэх нөхцөл байдалтай бол таван жил хүртэл хорих ял оногдуулах санал орсон байжээ.\n\nМонголын Сэтгүүлчдийн нэгдсэн эвлэл, хэвлэл мэдээллийн байгууллагууд болон Үзэл бодлоо илэрхийлэх эрх чөлөөний үндэсний сүлжээ төслийг эсэргүүцэж, арванхоёрдугаар сарын 15-нд Төрийн ордонд байр сууриа илэрхийлсэн юм. Шүүмжлэгчид албан тушаалтнуудыг шүүмжилсэн иргэд, сэтгүүлчдийг эрүүгийн хэрэгт татах эрсдэлтэйг анхааруулж байв.\n\nОдоогоор гүтгэлгийн асуудлыг Иргэний хуулиар зохицуулдаг. Хууль зүйн сайд Г.Тэмүүлэн сайд нар гүтгэлгийн заалтыг үлдээж, ялын заалтыг хасах чиглэлд санал нэгдсэн талаар мэдээлсэн байна.", "textEn": "The government has withdrawn its draft amendments to the Criminal Code from parliament. Prime Minister N. Uchral sent the withdrawal letter to the Speaker on December 17, attaching the minutes of the December 16 cabinet meeting.\n\nThe bill had been submitted on December 9 under an urgent procedure and proposed two new offences: defamation and spreading false information against national security. For defamation it proposed fines and community service, and up to five years in prison under aggravating circumstances.\n\nThe Mongolian Journalists' Union, media outlets and the National Network for Freedom of Expression opposed the bill and voiced their position at the State Palace on December 15. Critics warned it could expose journalists and ordinary citizens to criminal cases over criticism of officials.\n\nDefamation is currently handled under the Civil Code. Justice Minister G. Temuulen said ministers had agreed to keep a defamation article but drop the sentencing provision."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016-03-16%20State%20Minister%20Addresses%20Mobile%20Phone%20Ceos%20Dhaka%20Biometric%20Sim%20Registration%20Meeting%20%28PID-0055381%29.jpg?width=760", "title": "Цагдаа: «Шинэ жилийн бэлэг» гэсэн хуурамч мессежээс сэрэмжлүүлэв", "titleEn": "Police warn of scam texts promising New Year's gifts", "time": "3 цаг", "timeEn": "3 hrs", "text": "Цагдаагийн ерөнхий газар Шинэ жилийн бэлэг амласан хуурамч мессежүүд олноор тархаж байгааг анхаарууллаа. Сүүлийн өдрүүдэд олон иргэнд ийм агуулгатай мессеж очсон бөгөөд хүлээн авагчийг холбоос руу оруулахыг шаарддаг байна.\n\nХолбоосоор дамжин хувийн мэдээлэл, банкны дансны нэвтрэх нэр, нууц үг болон баталгаажуулах кодоо оруулсан тохиолдолд данснаасаа мөнгө алдах эрсдэлтэйг цагдаагийн байгууллага онцолж байна. Баярын өдрүүдэд ийм төрлийн залилан ихэсдэг нь өмнөх жилүүдийн туршлагаас харагддаг.\n\nИймд иргэд «Танд Шинэ жилийн бэлэг ирлээ» гэх агуулгатай мессежийн холбоосыг дарахгүй байх, хувийн болон банкны мэдээллээ оруулахгүй байхыг зөвлөж байна. Сэжигтэй мессеж хүлээн авсан бол устгаж, ойр дотнын хүмүүстээ ч мөн анхааруулах нь зүйтэй.\n\nЦагдаагийн байгууллага энэ анхааруулгыг арванхоёрдугаар сарын 19-нд урьдчилан сэргийлэх зорилгоор гаргасан бөгөөд залилангийн шинжтэй дуудлага, мессежийн талаар цагдаад мэдээлэхийг уриалж байна.", "textEn": "The General Police Department is warning residents about a surge of fraudulent text messages claiming to offer a New Year's gift. The messages have reached many people in recent days and direct recipients to follow a link.\n\nPolice stress that anyone who enters personal information, bank login names, passwords or verification codes through such a link risks losing money from their account. Experience from previous years shows that this type of fraud increases during the holiday season.\n\nResidents are therefore advised not to click links in messages saying a New Year's gift has arrived, and not to enter personal or banking details. Suspicious messages should be deleted, and relatives should be warned as well.\n\nPolice issued the warning on December 19 as a preventive measure and urged the public to report calls and messages that appear fraudulent."}, {"id": 5, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=760", "title": "«Залуучуудын парламент» хөтөлбөр эхэллээ", "titleEn": "Youth Parliament programme gets under way", "time": "4 цаг", "timeEn": "4 hrs", "text": "Улсын Их Хурлын Тамгын газраас НҮБ-ын Хүн амын сан, Бүгд Найрамдах Солонгос Улсын Олон улсын хамтын ажиллагааны байгууллага болон НҮБ-ын Хөгжлийн хөтөлбөртэй хамтран хэрэгжүүлж буй «Залуучуудын парламент» хөтөлбөрийн үйл ажиллагаа өнөөдөр эхэллээ.\n\nХөтөлбөрийн сургалт, хөгжүүлэлтийн үндсэн үйл ажиллагааг Парламентын судалгаа, хөгжлийн хүрээлэн болон «Монголын Залуучуудын эвсэл» төрийн бус байгууллага хамтран явуулах юм. Оролцогчид хуулийн төсөл боловсруулах, хэлэлцүүлэх, мэтгэлцэх, санал хураах зэрэг парламентын үйл явцыг өөрсдөө бие даан хэрэгжүүлж, туршиж үзэх боломжтой.\n\nЗалуу парламентчдыг өнгөрсөн сарын 25-наас бүртгэж, гурван шаттай сонгон шалгаруулалтаар 21 аймаг, найман дүүргийг төлөөлсөн 50 оролцогчийг энэ сарын 14-нд сонгосон байна. Оролцогчдын 48 хувь нь орон нутгаас сонгогдсон бол 58 хувь буюу 29 нь эмэгтэй, 50 хувь нь ажил эрхэлдэг, 44 хувь нь оюутан юм.\n\nХөтөлбөрийн эхний өдрийн үйл ажиллагаа зочин судлаачдын лекцээр үргэлжилж байна гэж УИХ-ын Нээлттэй парламентын газраас мэдээллээ.", "textEn": "The Youth Parliament programme, run by the Secretariat of Parliament together with the UN Population Fund, the Korea International Cooperation Agency and the UN Development Programme, got under way today.\n\nThe programme's training and development activities will be conducted jointly by the Parliamentary Research and Development Institute and the Mongolian Youth Alliance NGO. Participants will be able to carry out parliamentary processes themselves, including drafting bills, debating and voting.\n\nYoung parliamentarians were registered from November 25, and 50 participants representing 21 provinces and eight districts were selected on December 14 through a three-stage selection process. Of the participants, 48 percent come from the provinces, 58 percent — 29 people — are women, 50 percent are employed and 44 percent are students.\n\nThe first day of the programme continued with lectures by guest researchers, the Parliament's Open Parliament Office reported."}, {"id": 6, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "Монголбанк бодлогын хүүг 12.5 хувьд хадгалж, заавал байлгах нөөцийг 15 хувь болгов", "titleEn": "Central bank holds policy rate at 12.5%, raises reserve requirement to 15%", "time": "1 цаг", "timeEn": "1 hr", "text": "Монголбанкны Мөнгөний бодлогын хороо арванхоёрдугаар сарын 16, 17-ны ээлжит хурлаараа бодлогын хүүг 12.5 хувьд хэвээр хадгалах шийдвэр гаргалаа. Үүний зэрэгцээ банкнуудын төгрөгийн заавал байлгах нөөцийн хувь хэмжээг 0.5 нэгж хувиар өсгөж, 15.0 хувьд хүргэсэн нь мөнгөний бодлогыг чангаруулсан алхам боллоо.\n\nЖилийн инфляц арваннэгдүгээр сарын байдлаар улсын хэмжээнд 14.0 хувь, Улаанбаатар хотод 12.9 хувьд хүрч, гурав дахь сардаа дараалан өссөн байна. Инфляцын өсөлтөд шатахуун болон импортын барааны үнэ голлон нөлөөлсөн бол суурь инфляц 8.1 хувьд хүрчээ.\n\nЭдийн засаг оны эхний гурван улиралд 7.3 хувиар өссөн боловч өрхийн бодит хэрэглээ хоёр улирал дараалан буурсан байна. Төв банк шатахууны үнэ буурах төлөвтэй ч цалин, төсвийн зардал болон иргэдэд олгох мөнгөн шилжүүлэг нь эрэлтээс үүдэлтэй инфляцыг өдөөж болзошгүйг анхаарууллаа.\n\nШинэ нийлүүлэлтийн шок гарахгүй бол инфляц 2027 оны хоёрдугаар улирлаас буурч эхлэх боловч дунд хугацааны таван хувийн орчмын зорилтот түвшнээс дээгүүр хадгалагдах төлөвтэй байна.", "textEn": "The Bank of Mongolia's Monetary Policy Committee, at its regular meeting on December 16-17, decided to keep the policy interest rate unchanged at 12.5 percent. At the same time it raised banks' tugrik reserve requirement by 0.5 percentage points to 15.0 percent, a tightening step.\n\nAnnual inflation reached 14.0 percent nationwide and 12.9 percent in Ulaanbaatar in November, rising for a third straight month. The increase was driven mainly by fuel and imported goods prices, while core inflation reached 8.1 percent.\n\nThe economy grew 7.3 percent in the first three quarters of the year, but real household consumption shrank for two consecutive quarters. The central bank warned that although fuel prices are expected to fall, wages, budget spending and cash transfers to citizens could fuel demand-driven inflation.\n\nAbsent new supply shocks, inflation is expected to ease from the second quarter of 2027, but to remain above the medium-term target of around five percent."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kathipara%20junction.jpg?width=760", "title": "Тэргүүн тойрог замын тендерт оролцогч шалгарсангүй, зургаан хэсгээр барихаар болов", "titleEn": "First Ring Road tender draws no qualified bids; six-section build planned", "time": "5 цаг", "timeEn": "5 hrs", "text": "Нийслэлийн Тэргүүн тойрог замын тендерт шаардлага хангасан оролцогч шалгараагүй тул замыг зургаан хэсгээр хуваан барих төлөвлөгөө боловсруулжээ. Төслийн нэгдсэн удирдлагын газраас мэдээлснээр тендерийг хоёр удаа зарласан ч шаардлагад нийцсэн санал ирээгүй байна.\n\nТөлөвлөгөөгөөр Тэргүүн тойрог зам нь 24.8 километр урттай, зургаан эгнээ үндсэн зам, хоёр-оос дөрвөн эгнээ туслах зам, есөн километр гүүр болон хоёр километр туннельтай байх юм. Төслийн нийт төсөв нь 918 сая ам.доллар буюу 3.2 их наяд төгрөгөөр тооцоологджээ.\n\nЭхний ээлжинд барих хоёр хэсгийг одоогийн замын сүлжээнд холбох тооцоо, судалгааг мөн хийсэн байна. Харин 21.32 километр урттай Хоёрдугаар тойрог замын чиглэлийг Засгийн газрын тогтоолоор баталсан бөгөөд Хятадын байгууллагын техник, эдийн засгийн үндэслэл 85 хувийн гүйцэтгэлтэй байгаа аж.\n\nТооцооллоор шинэ зам ашиглалтад орсноор хотын зүүн хэсгийн түгжрэл 15-20 хувиар буурч, зорчих хугацаа 30 хувиар багасан, Шар хад болон Ботаникийн чиглэлийн ачаалал өдөрт 5,000 тээврийн хэрэгслээр буурах төлөвтэй байна.", "textEn": "After the tender for Ulaanbaatar's First Ring Road drew no qualified bidder, authorities have developed a plan to build the road in six sections. The Unified Project Management Agency said the tender was announced twice without a compliant bid.\n\nUnder the plan, the First Ring Road will be 24.8 kilometres long, with a six-lane main route, two- to four-lane side roads, nine kilometres of bridges and a two-kilometre tunnel. Its total budget is estimated at 918 million US dollars, or 3.2 trillion tugrik.\n\nCost estimates and a study have also been prepared for connecting the two sections to be built first to the existing road network. The 21.32-kilometre Second Ring Road's route has been approved by government resolution, and a Chinese organisation's feasibility study is 85 percent complete.\n\nEstimates project that once the new road opens, congestion in the eastern city will fall by 15-20 percent, travel times will drop by 30 percent, and traffic on the Sharkhad and Botanic routes will ease by 5,000 vehicles a day."}, {"id": 8, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Anacortes%20Refinery%2031911.JPG?width=760", "title": "Монгол, Орос 2027 онд 3.5 сая тонн нефтийн бүтээгдэхүүн нийлүүлэхээр тохиролцов", "titleEn": "Mongolia and Russia agree on 3.5 million tonnes of petroleum imports for 2027", "time": "6 цаг", "timeEn": "6 hrs", "text": "Монгол Улс 2027 онд Оросын Холбооны Улсаас 3.5 сая тонн нефтийн бүтээгдэхүүн импортлохоор тохиролцлоо. Ерөнхий сайд Н.Учрал арванхоёрдугаар сарын 16-нд ОХУ-ын Эрчим хүчний сайд Сергей Цивилевийг хүлээн авч уулзсан бол Аж үйлдвэр, эрдэс баялгийн сайд Г.Дамдинням түүнтэй нефтийн салбарын хамтын ажиллагааны талаар зарчмын тохиролцоонд хүрсэн байна.\n\nТохиролцоогоор сар бүр 280-300 мянган тонн бүтээгдэхүүн нийлүүлэх бөгөөд энэ нь 2026 онд арванхоёрдугаар сарын 13-ны байдлаар импортолсон 3.1 сая тонноос өссөн үзүүлэлт юм. Түлшний хангамжийн тогтвортой байдал нь дотоодын үнэ болон инфляцад шууд нөлөөлдөг тул энэ асуудал онцгой ач холбогдолтой.\n\nТалууд мөн Монгол, Оросын түлшний тогтвортой хангамжийг хангах чиглэлээр хамтын ажиллагаагаа үргэлжлүүлэхээ илэрхийлсэн байна. Өмнөх өдрүүдэд шатахууны үнэ инфляцын өсөлтийн гол хүчин зүйлийн нэг болсныг Монголбанк мэдээлж байсан юм.\n\nНефтийн бүтээгдэхүүний импортын дийлэнх нь Оросоос орж ирдэг тул хангамжийн тасалдалгүй байдал нь өвлийн улиралд онцгой чухалд тооцогддог.", "textEn": "Mongolia has agreed to import 3.5 million tonnes of petroleum products from Russia in 2027. Prime Minister N. Uchral received Russian Energy Minister Sergei Tsivilev on December 16, while Minister of Industry and Mineral Resources G. Damdinnyam reached an agreement in principle with him on petroleum cooperation.\n\nUnder the agreement, 280,000-300,000 tonnes will be supplied each month, up from the 3.1 million tonnes imported in 2026 as of December 13. Stable fuel supplies matter greatly because they directly affect domestic prices and inflation.\n\nThe two sides also expressed their intention to continue cooperation to ensure stable fuel supplies between Mongolia and Russia. The central bank had earlier identified fuel prices as one of the main drivers of rising inflation.\n\nBecause most petroleum product imports come from Russia, uninterrupted supply is considered especially important during the winter season."}, {"id": 9, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Muay%20Thai%20Fight%20Us%20Vs%20Burma%20%2880668025%29.jpeg?width=760", "title": "Муайтайн Зүүн Азийн аваргаас Монголын баг есөн медаль хүртэж, Э.Ариунзаяа шилдгээр шалгарав", "titleEn": "Mongolia wins nine Muaythai medals in Hong Kong; Ariunzaya named best female athlete", "time": "2 цаг", "timeEn": "2 hrs", "text": "БНХАУ-ын Хонконг хотод арванхоёрдугаар сарын 9-13-ны өдрүүдэд болсон Муайтайн Зүүн Азийн аварга шалгаруулах тэмцээнд Монгол Улсын шигшээ баг амжилттай оролцож, нийт дөрвөн алт, гурван мөнгө, хоёр хүрэл медаль хүртлээ.\n\nЭмэгтэйчүүдийн -57 кг-ын жинд өрсөлдсөн Гаруда академийн тамирчин Энхбаатарын Ариунзаяа алтан медаль хүртэхийн зэрэгцээ тэмцээний эмэгтэй шилдэг тамирчны цомын эзэн болсон нь багийн хамгийн онцлох амжилт байв.\n\nАлтан медалийг Эрдэнэбаатарын Ганзориг -67 кг, Энхбаатарын Ариунзаяа -57 кг, Очирпүрэвийн Номинсор -45 кг, Нямсүрэнгийн Бадамцэцэг -48 кг-ын жинд тус тус хүртсэн бол Нямгэрэлийн Цогтгэрэл -51 кг-ын жинд мөнгөн медаль хүртжээ.\n\nЗүүн Азийн аварга шалгаруулах тэмцээн нь бүсийн шилдэг муайтайчдыг цуглуулдаг уламжлалт тэмцээн бөгөөд Монголын баг энэ удаа багийн дүнгээр өндөр амжилт үзүүллээ.", "textEn": "Mongolia's national Muaythai team competed successfully at the East Asian Muaythai Championships held in Hong Kong, China, on December 9-13, winning four gold, three silver and two bronze medals.\n\nThe team's standout result came from Garuda Academy athlete Enkhbaatar Ariunzaya, who won gold in the women's -57 kg category and also received the trophy for the tournament's best female athlete.\n\nGold medals were won by Erdenebaatar Ganzorig in the -67 kg, Enkhbaatar Ariunzaya in the -57 kg, Ochirpurev Nominsor in the -45 kg and Nyamsuren Badamtsetseg in the -48 kg categories, while Nyamgerel Tsogtgerel took silver in the -51 kg category.\n\nThe East Asian Championships is a traditional tournament bringing together the region's best Muaythai fighters, and the Mongolian team achieved a strong overall result this time."}, {"id": 10, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Athletics%20at%20the%202024%20Summer%20Olympics%20%E2%80%93%20Men%27s%20110%20metres%20hurdles%20podium%20-%2006.jpg?width=760", "title": "Үндэсний шигшээ багийн тамирчид 2026 онд олон улсаас 164 медаль хүртлээ", "titleEn": "National team athletes win 164 international medals in 2026", "time": "7 цаг", "timeEn": "7 hrs", "text": "Монгол Улсын үндэсний шигшээ багийн тамирчид 2026 онд олон улсын тэмцээнүүдээс нийт 164 медаль хүртсэн тухай МОНЦАМЭ агентлаг мэдээллээ. Энэ нь оны турш тив, дэлхийн хэмжээний тэмцээнүүдэд оролцсон баг тамирчдын нийлбэр амжилт юм.\n\nОны төгсгөлд Монголын үндэсний олимпын хорооноос уламжлал болгон зохион байгуулдаг «Бөртэ чоно-2026» тэргүүн дээд шагнал гардуулах ёслол арванхоёрдугаар сарын 12-нд болж, оны шилдэг тамирчин, дасгалжуулагч болон спортын холбоодыг шалгаруулсан.\n\nСпортын сэтгүүлчдийн санал асуулга болон МҮОХ-ны Гүйцэтгэх зөвлөлийн шийдвэрээр жүдочин Л.Энхрийлэн шилдгийн шилдэг тамирчнаар шалгарч, эмэгтэй шилдэг тамирчны төрөлд 101 оноогоор тэргүүлсэн бол эрэгтэй шилдэг тамирчнаар чөлөөт бөхийн Т.Тулга 79 оноогоор шалгарчээ.\n\nШилдэг багийн шагналыг сагсан бөмбөгийн эрэгтэйчүүдийн үндэсний шигшээ баг хүртсэн байна. Ийнхүү Монголын спорт 2026 оныг медаль, амжилтаар дүүрэн үдэж байна.", "textEn": "Athletes of Mongolia's national teams won a total of 164 medals at international competitions in 2026, MONTSAME news agency reported. The figure is the combined result of teams and athletes who competed at continental and world-level events throughout the year.\n\nAt year's end, the National Olympic Committee of Mongolia held its traditional Borte Chino 2026 top awards ceremony on December 12, honouring the year's best athletes, coaches and sports federations.\n\nBy a poll of sports journalists and a decision of the NOC Executive Board, judoka L. Enkhrilen was named the best of the best athlete, topping the women's category with 101 points, while freestyle wrestler T. Tulga was named best male athlete with 79 points.\n\nThe best team award went to the men's national basketball team. Mongolian sport thus closes 2026 full of medals and achievements."}, {"id": 11, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gorkhi-Terelj%20National%20Park%2C%20Mongolia%20%28149196365%29.jpg?width=760", "title": "Булганы Яргатын хадны Намжвандан тэмдэг — шашин, соёлын ховор дурсгал", "titleEn": "The Namjvandan symbol on Bulgan's Yargait rock — a rare religious and cultural relic", "time": "8 цаг", "timeEn": "8 hrs", "text": "Булган аймгийн Хишиг-Өндөр сумын Жаргалант багийн нутаг дахь Яргатын хаданд сийлсэн буддын шашны ариун бэлгэдэл болох Намжвандан тэмдэг нь монголчуудын шашин шүтлэг, зан үйл, уран сийлбэрийн уламжлалыг илтгэсэн түүх, соёлын өвөрмөц дурсгал юм.\n\n«Эрхэт арван цагаан буянт» хэмээн нэрлэдэг энэ тэмдгийг Дүйнхорын үсэг буюу ланз үсгээр дүрсэлсэн шүтээн бичээс гэж үздэг. Хадны сийлбэр нь тухайн үеийн хүмүүсийн ертөнцийг үзэх үзэл, итгэл бишрэлийг өнөө үед дамжуулан хүргэж буй ховор баримт билээ.\n\nИйм дурсгалууд нь зөвхөн шашны агуулгаараа бус, уран сийлбэр, бичгийн урлаг болон бэлгэдэл зүйн илэрхийлэл гэдгээрээ онцлогтой. Хадны бичээс, тэмдэгтийг хадгалж хамгаалах нь соёлын өвийг хойч үедээ өвлүүлэх чухал ажил юм.\n\nМОНЦАМЭ агентлаг орон нутгийн түүх, соёлын дурсгалуудыг танилцуулах цувралынхаа хүрээнд энэхүү дурсгалын талаар арванхоёрдугаар сарын 20-нд мэдээллээ.", "textEn": "The Namjvandan symbol, a sacred Buddhist emblem carved into the Yargait rock in Jargalant bag of Khishig-Undur soum, Bulgan province, is a distinctive historical and cultural relic reflecting Mongolians' religious beliefs, rituals and carving traditions.\n\nKnown as the 'ten white virtues', the symbol is regarded as a sacred inscription rendered in the Lanza script associated with the Kalachakra tradition. Such rock carvings are rare evidence carrying the worldview and faith of people of their time down to the present day.\n\nThese relics stand out not only for their religious content but also as expressions of fine carving, calligraphy and symbolism. Preserving and protecting rock inscriptions and symbols is important work in passing cultural heritage to future generations.\n\nMONTSAME news agency reported on the relic on December 20 as part of its series introducing local historical and cultural monuments."}, {"id": 12, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ballot%20dropped%20into%20ballot%20box%202024%20Swedish%20EU%20election%20at%20St%C3%A5ngen%C3%A4sskolan%2C%20Brastad.jpg?width=760", "title": "Сонгуулийн автомат системийг 30 багийн 189 мэргэжилтэн ажиллуулна", "titleEn": "189 IT specialists in 30 teams to run the automated election system", "time": "3 цаг", "timeEn": "3 hrs", "text": "Хоёрдугаар сарын 25-нд болох ээлжит бус Ерөнхийлөгчийн сонгуулийн техникийн бэлтгэлд онцгой анхаарч байгаагаа Сонгуулийн ерөнхий хороо мэдээллээ. Санал тоолох автоматжуулсан системийг ажиллуулах аймаг, дүүргийн мэдээлэл технологийн 30 багт нийт 189 мэргэжилтэн томилогдоод байна.\n\nГадаадад байгаа иргэдийн санал хураалтыг хоёрдугаар сарын 13-14-нд дипломат төлөөлөгчийн газруудад явуулах бол үндсэн санал хураалт хоёрдугаар сарын 25-нд болно. Иргэдийн шилжилт хөдөлгөөний бүртгэлийг арванхоёрдугаар сарын 27-ноос түр зогсоох юм.\n\nХорооны дарга Н.Мягмар автомат төхөөрөмжүүд -25 хэмийн хүйтэнд хэвийн ажиллах боломжтойг парламентын хороонд мэдээлсэн боловч ажиглагчид болон намууд бодит туршилтын тайлан, программ хангамжийн ил тод хяналтыг шаардаж байна.\n\nСурталчилгаа цахим орчинд шилжиж буйтай холбогдуулан хиймэл оюун ухаанаар бүтээсэн сонгуулийн агуулгад түүнийг AI-аар бүтээсэн гэсэн харагдахуйц тэмдэглэгээ заавал байх, онлайн сурталчилгааны санхүүжилтийн ил тод байдал болон deepfake-ийн эсрэг дүрмүүдийг хэрэгжүүлэхээр болжээ.", "textEn": "The General Election Commission says it is paying special attention to technical readiness for the February 25 snap presidential election. A total of 189 specialists have been appointed to 30 aimag and district information technology teams that will operate the automated vote-counting system.\n\nCitizens abroad will vote at diplomatic missions on February 13-14, while the main polling day is February 25. Registration of citizens' changes of residence will be suspended from December 27.\n\nCommission chair N. Myagmar told a parliamentary committee that the automated devices can function normally at -25°C, but observers and parties are demanding actual test reports and transparent oversight of the software.\n\nAs campaigning shifts online, rules now require AI-generated election content to carry a visible label stating it was created with artificial intelligence, alongside provisions on online advertising finance transparency and deepfakes."}, {"id": 13, "cat": "oron-nutag", "region": "zavkhan", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sage%20steppe%20at%20Seedskadee%20National%20Wildlife%20Refuge%20%2849324023363%29.jpg?width=760", "title": "Завханд -42 хэм хүрч, малчдын өвөлжилтийн эрсдэл нэмэгдлээ", "titleEn": "Temperatures hit -42°C in Zavkhan as herders' winter risks grow", "time": "4 цаг", "timeEn": "4 hrs", "text": "Завхан аймагт энэ жил 82 удаа цас орж, найман суманд агаарын температур -42 хэм хүрч хүйтэрсэн нь малчдын өвөлжилтийн эрсдэлийг нэмэгдүүлж байна. Аймгийн хэмжээнд энэ өвөл гурван сая орчим мал өвөлжиж байгаа аж.\n\nШадар сайд, Улсын Онцгой комиссын дарга Н.Номтойбаяр аймагт ажиллах үеэрээ өвөлжилт хүндэрч болзошгүй Тэс, Баянтэс, Баянхайрхан, Асгат, Нөмрөг, Түдэвтэй, Сантмаргаз, Сэцэн-Уул, Сонгино сумын Засаг дарга нартай уулзаж, нөхцөл байдлыг сонслоо.\n\nМалчид өвс, тэжээлийн үнэ 2,500-3,000 төгрөгөөр өссөн, арьс ширний үнэ буурснаар мал аж ахуйн түүхий эдээс олох орлого багассан талаар хэлж байна. Аймгийн Засаг дарга Г.Өнөрбаяр нүүрсээ 100 хувь татан авсан, 420.5 тонн өвс, тэжээлийн нөөцтэй, шатахууны хангамж хэвийн байгааг мэдээллээ.\n\nОдоогоор 10,000 орчим мал отроор өвөлжиж байна. Шадар сайд дэмжлэгийг өвлийн тусламжаас урт хугацааны, эдийн засгийн хувьд тогтвортой шийдэл рүү шилжүүлэх, «Шинэ цагийн малчин» хөтөлбөр малчдыг зах зээлд өрсөлдөх чадвартай болгоход чиглэж байгааг онцоллоо.", "textEn": "Snow has fallen 82 times this year in Zavkhan province and temperatures have reached -42°C in eight soums, increasing the wintering risks faced by herders. Around three million head of livestock are wintering in the province.\n\nDeputy Prime Minister N. Nomtoibayar, who chairs the State Emergency Commission, visited the province and met the governors of Tes, Bayantes, Bayankhairkhan, Asgat, Numrug, Tudevtei, Santmargaz, Setsen-Uul and Songino soums, where winter conditions may worsen, to hear about the local situation.\n\nHerders say hay and fodder prices have risen by 2,500-3,000 tugrik, while falling hide prices have cut income from livestock raw materials. Governor G. Onorbayar said the province has fully stocked its coal, holds 420.5 tonnes of hay and fodder reserves, and has normal fuel supplies.\n\nAbout 10,000 animals are currently wintering on otor pastures. The Deputy Prime Minister stressed that support should shift from winter relief to long-term, economically sustainable solutions, and that the 'New Era Herder' programme aims to make herders competitive in the market."}, {"id": 14, "cat": "oron-nutag", "region": "arkhangai", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "title": "Архангай аймагт энэ онд 478 айлын орон сууц ашиглалтад оруулжээ", "titleEn": "478 households' apartments commissioned in Arkhangai this year", "time": "9 цаг", "timeEn": "9 hrs", "text": "Архангай аймагт энэ онд хувийн хэвшлийн болон улсын төсвийн хөрөнгө оруулалтаар нийт 478 айлын орон сууцыг ашиглалтад оруулжээ. Аймгийн төв Эрдэнэбулган суманд 2025 оны байдлаар 2,477 өрх орон сууцанд амьдарч байгаа нь нийт өрхийн 37.9 хувийг эзэлж байна.\n\nХувийн хэвшлийн хөрөнгө оруулалтаар Эрдэнэбулган суманд 24 байршилд нийт 1,065 айлын орон сууц барьж байгаагаас арванхоёрдугаар сарын байдлаар 12 байршлын 400 айлын орон сууцыг ашиглалтад оруулсан байна. Мөн Эрдэнэмандал, Хайрхан суманд нийт 54 айлын орон сууц ашиглалтад оржээ.\n\n«Төрийн албан хаагчдыг орон сууцжуулах хөтөлбөр»-ийн хүрээнд улсын төсвийн хөрөнгө оруулалтаар Эрдэнэмандал, Өлзийт, Хашаат суманд тус бүр найман айлын орон сууц барьж ашиглалтад оруулсан бөгөөд эдгээр гурван сумын 24 төрийн албан хаагч орон сууцтай болсон байна.\n\nХарин Хотонт суманд төрийн албан хаагчдад зориулсан 15 айлын, Ихтамир, Чулуут суманд тус бүр найман айлын орон сууцны барилга угсралтын ажил үргэлжилж байгаа аж.", "textEn": "A total of 478 households' apartments were commissioned in Arkhangai province this year through private-sector and state-budget investment. In the provincial centre of Erdenebulgan soum, 2,477 households lived in apartments as of 2025, accounting for 37.9 percent of all households.\n\nWith private investment, 1,065 households' apartments are being built at 24 locations in Erdenebulgan soum, of which 400 apartments at 12 locations had been commissioned by December. A further 54 households' apartments were commissioned in Erdenemandal and Khairkhan soums.\n\nUnder the programme to provide housing for civil servants, eight-unit apartment buildings were built and commissioned in Erdenemandal, Ulziit and Khasaat soums with state-budget investment, giving 24 civil servants in the three soums new homes.\n\nConstruction continues on a 15-unit building for civil servants in Khotont soum and eight-unit buildings in each of Ikhtamir and Chuluut soums."}, {"id": 15, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-05%20Samal%20Bridge%20Construction%20006.jpg?width=760", "title": "Украин Керчийн гүүрний төмөр замын хэсгийг цохисон гэж мэдэгдэв", "titleEn": "Ukraine claims strike on Kerch Bridge railway section", "time": "1 цаг", "timeEn": "1 hr", "text": "Украины Зэвсэгт хүчин Керчийн гүүрний төмөр замын хэсгийг 20 гаруй удаа цохисноор Крым руу чиглэсэн төмөр замын холбоо тасалдсан гэж мэдэгдлээ. Крымын удирдлага дрон халдлагын дараа гүүрний хөдөлгөөнийг түр зогсоосон талаар мэдээлсэн байна.\n\n19 километр урттай Керчийн гүүр нь Оросыг Крымтай холбодог стратегийн чухал байгууламж бөгөөд өмнө нь ч хэд хэдэн удаа халдлагад өртөж байсан юм. Энэ удаагийн цохилтыг 200 гаруй дрон, пуужин ашигласан шөнийн ажиллагааны хүрээнд хийсэн гэж мэдээллүүд дурдаж байна.\n\nҮүний зэрэгцээ Ерөнхийлөгч Владимир Зеленский Оросын цохилтын улмаас Запорожье мужид сүүлийн 24 цагийн дотор дөрвөн хүн амиа алдаж, хоёр хүүхэд зэрэг 65 хүн шархадсан гэж мэдэгдлээ.\n\nТалууд баярын өдрүүдэд гал зогсоох асуудлыг хэлэлцэж байгаа ч фронтын шугамд мөргөлдөөн үргэлжилж, энгийн иргэд хохирсоор байна.", "textEn": "Ukraine's Armed Forces say they struck the railway section of the Kerch Bridge with more than 20 hits, halting rail links to Crimea. Crimea's leadership reported that traffic on the bridge was suspended after a drone attack.\n\nThe 19-kilometre Kerch Bridge is a strategically important structure linking Russia with Crimea and has been attacked several times before. Reports say the latest strike was carried out as part of an overnight operation using more than 200 drones and missiles.\n\nMeanwhile, President Volodymyr Zelenskyy said Russian strikes on the Zaporizhzhia region killed four people and wounded 65, including two children, in the past 24 hours.\n\nAlthough the sides are discussing a holiday ceasefire, fighting continues along the front line and civilians keep suffering losses."}, {"id": 16, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Canada%20ottawa%20parliament%20monument%20landscape-1051590.jpg?width=760", "title": "Канад Украины 2027 оны төсөвт 3.15 тэрбум долларын дэмжлэг үзүүлэв", "titleEn": "Canada provides $3.15 billion in support for Ukraine's 2027 budget", "time": "2 цаг", "timeEn": "2 hrs", "text": "Канад Улс Украины 2027 оны төсвийг дэмжих 3.15 тэрбум ам.долларын санхүүжилтийн шийдвэр гаргалаа. Ерөнхийлөгч Владимир Зеленский Канадад талархал илэрхийлж, бусад түнш орнуудыг Оттавагийн жишгийг дагахыг уриалсан байна.\n\nЭнэхүү дэмжлэг нь дайны нөхцөлд байгаа Украины төсвийн зардал, нийгмийн төлбөр болон төрийн үйлчилгээг тасралтгүй санхүүжүүлэхэд чухал үүрэгтэй. Барууны орнуудын санхүүгийн тусламж Украины эдийн засгийн тогтвортой байдлын гол эх үүсвэрийн нэг хэвээр байна.\n\nЗеленский түнш орнуудын дэмжлэгийг цаг тухайд нь, урьдчилан төлөвлөх боломжтой байдлаар олгох нь чухлыг онцолж ирсэн. Канадын шийдвэр нь ирэх оны төсвийн төлөвлөлтөд тодорхой байдал авчирч байгаа юм.\n\nОлон улсын хамтын нийгэмлэг Украиныг дэмжих санхүүжилтийн асуудлыг үргэлжлүүлэн хэлэлцэж байгаа бөгөөд Европын орнууд ч мөн дараагийн дэмжлэгийн багцуудаа бэлтгэж байна.", "textEn": "Canada has decided to provide 3.15 billion US dollars in financing to support Ukraine's 2027 budget. President Volodymyr Zelenskyy thanked Canada and urged other partner countries to follow Ottawa's lead.\n\nThe support plays an important role in continuously financing the wartime budget spending, social payments and public services of Ukraine. Financial assistance from Western countries remains one of the main sources of Ukraine's economic stability.\n\nZelenskyy has repeatedly stressed the importance of partner support being provided on time and in a predictable manner. Canada's decision brings clarity to next year's budget planning.\n\nThe international community continues to discuss financing to support Ukraine, and European countries are also preparing their next support packages."}, {"id": 17, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bank%20of%20Japan%20building%20%2814490%29.jpg?width=760", "title": "Японы Төв банк хүүгээ 1995 оноос хойших дээд хэмжээнд хүргэв", "titleEn": "Bank of Japan lifts rates to their highest since 1995", "time": "5 цаг", "timeEn": "5 hrs", "text": "Японы Төв банк бодлогын хүүгээ 0.25 нэгж хувиар өсгөж, 1.5 хувьд хүргэлээ. Энэ нь 1995 оноос хойших хамгийн өндөр түвшин бөгөөд баасан гарагт гаргасан шийдвэр нь тус улсын мөнгөний бодлогын хэвийн байдалд шилжих үйл явцын үргэлжлэл боллоо.\n\nЯпон улс олон жилийн турш хэт сул мөнгөний бодлого баримталж, сөрөг болон тэг орчмын хүүтэй явж ирсэн. Харин инфляц зорилтот түвшнээс дээгүүр хадгалагдаж, цалингийн өсөлт үргэлжилж байгаа нь хүүг өсгөх үндэслэл болсон байна.\n\nХүүгийн өсөлт нь иенийн ханш, засгийн газрын өрийн үйлчилгээний зардал болон орон сууцны зээлийн нөхцөлд нөлөөлөх төлөвтэй. Зах зээлүүд төв банкны дараагийн алхмын талаарх мэдэгдлийг анхааралтай ажиглаж байна.\n\nШинжээчид цаашдын хүүгийн өсөлт нь инфляц болон цалингийн мэдээллээс хамаарах бөгөөд төв банк болгоомжтой, алхам алхмаар хөдлөх хандлагатайг онцолж байна.", "textEn": "The Bank of Japan raised its policy rate by a quarter of a percentage point to 1.5 percent. It is the highest level since 1995, and Friday's decision continues the country's move toward normalising monetary policy.\n\nJapan maintained an ultra-loose monetary policy for many years, with negative and near-zero interest rates. Inflation holding above target and continued wage growth provided the grounds for the rate increase.\n\nThe hike is expected to affect the yen's exchange rate, the cost of servicing government debt and mortgage conditions. Markets are watching closely for signals about the central bank's next steps.\n\nAnalysts note that further increases will depend on inflation and wage data, and that the central bank is likely to move cautiously, step by step."}, {"id": 18, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Giovanni%20Zanchini%20-%20Marcia%20della%20pace%20Trieste%20-%20Sarajevo%201991%20%2801%29.jpg?width=760", "title": "Францад амьжиргааны өртгийн эсрэг жагсаалд 70,000 цагдаа дайчилжээ", "titleEn": "France deploys 70,000 police amid cost-of-living protests", "time": "6 цаг", "timeEn": "6 hrs", "text": "Франц улсад амьжиргааны өртөг өссөнийг эсэргүүцсэн жагсаал дахин өрнөж, эрх баригчид улс даяар 70,000 цагдаа дайчилсан байна. Бямба гарагт олон мянган хүн гудамжинд гарч, үнийн өсөлтийг бууруулахыг шаардсан жагсаал улс орны олон хотод болжээ.\n\nЖагсаалын үеэр эмх замбараагүй байдал гарч, олон зуун хүнийг баривчилсан тухай мэдээллүүд байна. Цагдаагийн байгууллага олон нийтийн аюулгүй байдлыг хангах, эд хөрөнгийн хохирлоос сэргийлэх зорилгоор хүч нэмэгдүүлэн ажилласан байна.\n\nАмьжиргааны өртгийн асуудал Францын улс төрийн гол сэдвүүдийн нэг хэвээр байгаа бөгөөд засгийн газар үнийн дарамтыг бууруулах арга хэмжээ авч байгаа ч жагсагчид хангалтгүй гэж үзэж байна.\n\nЭсэргүүцлийн хөдөлгөөн цаашид үргэлжлэх эсэх нь засгийн газрын дараагийн алхмуудаас хамаарах бөгөөд эрх баригчид нөхцөл байдлыг анхааралтай ажиглаж байна.", "textEn": "Protests against the rising cost of living have flared up again in France, and authorities deployed 70,000 police across the country. On Saturday, thousands of people took to the streets in many cities demanding measures to bring down prices.\n\nReports say unrest occurred during the demonstrations and hundreds of people were arrested. Police reinforced their presence to protect public safety and prevent damage to property.\n\nThe cost of living remains one of the central issues in French politics; although the government says it is taking steps to ease price pressures, protesters consider them insufficient.\n\nWhether the protest movement continues will depend on the government's next steps, and authorities are monitoring the situation closely."}, {"id": 19, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/9358060%20Sea%20Cargo%20Express.jpg?width=760", "title": "Ормузын хоолой орчимд танкерууд халдлагад өртөж байна гэж Иран мэдэгдэв", "titleEn": "Tanker attacks continue around the Strait of Hormuz, Iran claims", "time": "8 цаг", "timeEn": "8 hrs", "text": "Ираны Хувьсгалт гвардын тэнгисийн цэрэг Ормузын хоолой болон түүний ойр орчимд дахин дөрвөн танкер тэсрэлтэд өртсөн гэж бямба гарагт мэдэгдлээ. Дэлхийн нефтийн тээвэрлэлтийн гол гарц болох энэ хоолойн аюулгүй байдал олон улсын анхаарлын төвд хэвээр байна.\n\nТанкеруудад халдах явдал үргэлжилж байгаа нь бүс нутгийн хурцадмал байдлыг нэмэгдүүлж, нефтийн үнэ болон далайн тээврийн даатгалын өртөгт нөлөөлж болзошгүй байна. Эрчим хүчний зах зээлүүд энэ долоо хоногийн үнийн хөдөлгөөнийг анхааралтай ажиглаж байна.\n\nОрмузын хоолойгоор дэлхийн нефтийн хэрэглээний томоохон хэсэг дамждаг тул тээвэрлэлт саатах нь олон орны эдийн засагт шууд мэдрэгдэх эрсдэлтэй. Тээвэрлэгч компаниуд аюулгүй байдлын арга хэмжээгээ чангатгаж байгаа аж.\n\nБүс нутгийн нөхцөл байдал хурцадмал хэвээр байгаа бөгөөд олон улсын хамтын нийгэмлэг далайн тээврийн аюулгүй байдлыг хангахыг уриалсаар байна.", "textEn": "Iran's Revolutionary Guards navy claimed on Saturday that four more tankers were hit by explosions in and near the Strait of Hormuz. Security in the strait, a key gateway for global oil shipments, remains a focus of international attention.\n\nContinuing attacks on tankers are raising regional tensions and could affect oil prices and the cost of marine insurance. Energy markets are watching this week's price movements closely.\n\nA major share of global oil consumption passes through the Strait of Hormuz, so any disruption to shipping risks being felt directly by many economies. Shipping companies are tightening their security measures.\n\nThe regional situation remains tense, and the international community continues to call for the safety of maritime transport to be ensured."}];

const RATES = {"date": "2026-12-21", "items": [{"code": "USD", "mnt": 3623.47, "chg": 0}, {"code": "EUR", "mnt": 3885.45, "chg": 0}, {"code": "JPY", "mnt": 22.49, "chg": 0}, {"code": "CNY", "mnt": 540.55, "chg": 0}, {"code": "KRW", "mnt": 2.7, "chg": 0}, {"code": "RUB", "mnt": 43.53, "chg": 0}, {"code": "GBP", "mnt": 4634.6, "chg": 0}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -22,
    "code": 0
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 2,
    "code": 3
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
    "temp": -8,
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
