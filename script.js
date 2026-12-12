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

// ===== Бодит мэдээнүүд (2026-12-13) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "ediin-zasag", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2023.JPG?width=1000", "text": "УИХ арванхоёрдугаар сарын 11-нд Оюу толгойн ирэх оны үр өгөөжийг хүн бүрд хүргэх тухай төслийг онцгой яаралтай дарааллаар авч үзэхийг зөвшөөрөв. Сангийн сайд З.Мэндсайхан баримт бичгийг өмнөх өдөр нь парламентын даргад гардуулсан бөгөөд Засгийн газар хэлэлцүүлгийг намрын чуулган дотор багтаах сонирхолтой байна.\nТөслийн тооцоогоор 2027 онд Монголын хувь эзэмшигчид ногдох ногдол ашиг болон түүнтэй дүйцэх орлого гурван их наяд төгрөгөөс багагүй байна. Энэ нь уурхайгаас олон жил хүлээгдсэн анхны томоохон өгөөжийг иргэдийн данс руу шууд шилжүүлэх санал юм. Саналыг цахим өргөдлөөр дэвшүүлсэн бөгөөд 120 мянга гаруй хүн гарын үсэг зурсан гэж сайд мэдэгдэв.\nДөрвөн зүйл бүхий төсөлд зорилго, хамрах хүрээ, мөнгө олгох дараалал, хяналт болон тайлагналыг тусгажээ. Хөрөнгийг Үндэсний баялгийн сангийн орлого төвлөрүүлдэг байгууллагаас Монголбанкаар дамжуулан дансанд оруулах, төсвийн орлого гэж тооцохгүй, хувь хүн болон аж ахуйн нэгжийн орлогын татвараас чөлөөлөхөөр төлөвлөсөн байна.\nМөнгийг нэг өдөр бүгдийг нь гаргахгүй, үнэ болон мөнгөний нийлүүлэлтэд үзүүлэх дарамтыг харгалзан үе шаттай олгохоор бичжээ. Хөрөнгө оруулагч гурван хувааж өгөх хувилбар дэвшүүлснийг сайд өмнө нь хэлсэн ч эцсийн хуваарь, хүн бүрд ногдох дүн хууль батлагдаж, бодит шилжүүлэг тодорхой болсны дараа л баталгаажна. Тиймээс иргэд одоогоор зарлагдсан тоог эцсийн төлбөр гэж ойлгох нь эрт байна.", "textEn": "Parliament agreed on December 11 to consider, under an especially urgent procedure, a bill to pass next year's Oyu Tolgoi returns to every citizen. Finance Minister Z. Mendsaikhan had handed the document to the speaker the previous day, and the government wants the debate completed during the autumn session.\nThe draft estimates dividends and equivalent returns due to the Mongolian shareholder in 2027 at no less than three trillion tugrik. It would send the mine's long-awaited first major return directly into citizens' accounts. The minister said more than 120,000 people signed the online petition behind the proposal.\nThe four-article bill covers its purpose, scope, payment sequence, oversight and reporting. Money would move from the National Wealth Fund's income-collecting entity through the central bank, would not count as budget revenue, and would be exempt from personal and corporate income tax.\nPayments would be phased rather than released at once, taking pressure on prices and money supply into account. The minister earlier mentioned an investor option of three tranches, but the final timetable and amount per person will only be confirmed after enactment and once actual transfers are clear. Announced figures should therefore not yet be treated as a final payment.", "time": "2 цаг", "timeEn": "2 hours", "title": "Оюу толгойгоос иргэдэд мөнгө хуваарилах төсөл яаралтай хэлэлцэгдэнэ", "titleEn": "Bill on sharing Oyu Tolgoi returns with citizens moves on fast track"},
  {"cat": "uls-tor", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/G.TemuulenspeakingatParliament.jpg?width=760", "text": "Засгийн газраас арванхоёрдугаар сарын 9-нд өргөн барьсан Эрүүгийн хуулийн нэмэлтийг яаралтай хэлэлцэхийг УИХ-ын гишүүдийн олонх 11-нд дэмжиж, төслийг холбогдох байнгын хороод руу шилжүүлэв.\nСанал болгож буй заалтуудад аюулгүй байдалд хор учруулах зорилготой худал мэдээлэл болон нэр төрийг гутаах мэдээллийг санаатай түгээсэн тохиолдолд торгууль, нийтэд тустай ажил, хүнд нөхцөлд хорих ял хүртэл тусгажээ. Эмх замбараагүй байдал эсвэл чухал дэд бүтцийн тасалдалтай холбоотой тохиолдолд ял найман жил хүртэл байж болно.\nМонголын Сэтгүүлчдийн Нэгдсэн Эвлэл өргөн ойлголтыг шүүмжлэл, эрэн сурвалжлах ажилд ашиглах эрсдэлтэй гэж үзэн төслийг буцаахыг шаардсан. Парламент хараахан хууль батлаагүй, хэлэлцүүлгийн шат л эхэлж байна.", "textEn": "A majority of lawmakers on December 11 backed urgent consideration of Criminal Code additions submitted by the government on December 9, sending the bill to the relevant standing committees.\nProposed provisions cover false information intended to harm security and deliberately spreading material damaging a person's reputation, with fines, community work and, in serious cases, imprisonment. Cases linked to disorder or disruption of critical infrastructure could carry up to eight years.\nThe Mongolian journalists' union warned that broad concepts could be used against criticism and investigative reporting and asked for the bill to be returned. Parliament has not enacted it; debate is only beginning.", "time": "3 цаг", "timeEn": "3 hours", "title": "Эрүүгийн хуулийн шинэ заалтыг яаралтай хэлэлцэхээр болж, сэтгүүлчид болгоомжилж байна", "titleEn": "Criminal Code additions fast-tracked as journalists raise concerns"},
  {"cat": "uls-tor", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ballot%20dropped%20into%20ballot%20box%202024%20Swedish%20EU%20election%20at%20St%C3%A5ngen%C3%A4sskolan%2C%20Brastad%202.jpg?width=760", "text": "Ерөнхийлөгчийн ээлжит бус сонгуулийн дотоод санал хураалт 2027 оны хоёрдугаар сарын 25-нд болно. Харин Монголоос гадуур амьдарч буй иргэдэд зориулж Сонгуулийн ерөнхий хороо хоёрдугаар сарын 13, 14-ний өдрүүдийг тогтоолоо.\nГадаад дахь ажлыг зохицуулж хянах долоон хүнтэй төв комиссыг Гадаад харилцааны яамны саналыг харгалзан байгуулсан байна. Аймаг болон нийслэлийн сонгуулийн хороодыг мөн бүрдүүлжээ.\nИнгэснээр хилийн чанадад байгаа сонгогчид дотоодын өдрөөс бараг хоёр долоо хоногийн өмнө оролцох хуваарь тодорхой боллоо. Бүртгэл болон санал авах байршлын дэлгэрэнгүйг сонгуулийн байгууллага цаашид зарлах ёстой.", "textEn": "Domestic voting in the extraordinary presidential election will take place on February 25, 2027. For citizens living outside Mongolia, the General Election Commission has set February 13 and 14.\nA seven-member central commission, formed taking account of the foreign ministry's proposal, will coordinate and supervise the work abroad. Provincial and capital election commissions have also been established.\nVoters overseas will therefore take part almost two weeks before the domestic ballot. The election authority still needs to announce details of registration and polling locations.", "time": "4 цаг", "timeEn": "4 hours", "title": "Гадаад дахь сонгогчид хоёрдугаар сарын дундуур саналаа өгнө", "titleEn": "Voters abroad to cast ballots in mid-February"},
  {"cat": "ediin-zasag", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Premier%20coal%20mine%2C%20Collie%2C%20April%202022%2003.jpg?width=760", "text": "Гаалийн дүнгээр Монгол энэ оны эхний арваннэгэн сард 20.1 тэрбум ам.долларын бараа гадаадад гаргасан нь өмнөх оны мөн үеэс 45.6 хувиар их байна. Өсөлтийн гол хэсгийг уул уурхайн бүтээгдэхүүний биет хэмжээ бүрдүүлжээ.\nЧулуун нүүрс 94.6 сая тонн болж 28.1 хувиар, зэсийн баяжмал 2.42 сая тонн болж 18.7 хувиар нэмэгджээ. Төмрийн хүдэр 8.10 сая тоннд хүрч бага зэрэг өссөн бол самнасан ямааны ноолуур 3.99 мянган тонн, 13.8 хувийн өсөлттэй байна.\nТоо нь жилийн эцсийн дүн биш бөгөөд арванхоёрдугаар сарын тээвэрлэлт нэмэгдэнэ. Гэвч нүүрсний хэмжээ аль хэдийн өнгөрсөн жилийн нийт үзүүлэлтийг давсан гэж гаалийн мэдээлэлд тулгуурлан хэвлэлүүд тэмдэглэжээ.", "textEn": "Customs figures show Mongolia exported 20.1 billion dollars of goods in the first eleven months, 45.6 percent more than a year earlier. Higher physical volumes of mining products accounted for most of the increase.\nCoal reached 94.6 million tonnes, up 28.1 percent, while copper concentrate rose 18.7 percent to 2.42 million tonnes. Iron ore edged up to 8.10 million tonnes, and combed goat cashmere totalled 3,990 tonnes, up 13.8 percent.\nThese are not full-year figures, as December shipments will be added. Coal volume, however, has already passed last year's total, reports based on customs data noted.", "time": "5 цаг", "timeEn": "5 hours", "title": "Нүүрсний тээвэрлэлт 94.6 сая тоннд хүрч, экспортын дүн өсөв", "titleEn": "Coal shipments reach 94.6 million tonnes as exports rise"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/TP%20-%20Central%20Heating%20Plant.jpg?width=760", "text": "Баянзүрхийн зүүн хэсгийг дулаацуулдаг Амгалан станц арванхоёрдугаар сарын 11-ний өглөө даралт унасны улмаас хамгаалалтаар түр зогссон. Шалгалтаар шалтгаан нь станцын тоноглол бус, наймдугаар хорооны долдугаар байрны зоорин дахь шугам байсан гэж компани 12-нд мэдэгдэв.\nИнженерүүд хагас цагийн дараагаас зуухнуудыг шат дараалан асааж, 19:30 гэхэд дөрвөн зуух болон сүлжээний насос хэвийн ажиллажээ. Станц цагт 400 гигакалори хүчин чадалтай, 2,752 барилгыг хангаж, нийслэлийн дулааны хэрэглээний 17 хувийг бүрдүүлдэг.\nАлбаныхны хэлснээр гэмтэл тухайн хороогоор хязгаарлагдсан бөгөөд хотын бусад хэрэглэгчид эрсдэлд ороогүй байна.", "textEn": "The Amgalan plant heating eastern Bayanzurkh stopped temporarily on the morning of December 11 after pressure fell and safety systems operated. Checks found the cause was a pipe in the basement of building seven in the eighth khoroo, not plant equipment, the company said on December 12.\nEngineers began restarting boilers in stages after half an hour, and by 7:30 p.m. four boilers and network pumps were operating normally. The plant has capacity of 400 gigacalories an hour, serves 2,752 buildings and supplies 17 percent of the capital's heat.\nOfficials said the fault was limited to that khoroo and other city customers were not at risk.", "time": "6 цаг", "timeEn": "6 hours", "title": "Амгалангийн дулаан нийлүүлэлт орон сууцны шугамын гэмтлийн дараа сэргэв", "titleEn": "Amgalan heat supply restored after apartment pipe fault"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Avinash%20chacko%20with%20students%20at%20Avicenna%20Tajik%20state%20medical%20university%20%2CTajikistan.jpg?width=760", "text": "Хятадын Шанхайн хамтын ажиллагааны байгууллагын Эдийн засаг, худалдааны институтын боловсролын төв арванхоёрдугаар сарын 12-нд Улаанбаатарын Блю Скай зочид буудалд нээлтээ хийлээ.\nТөв нь хоёр орны суралцагч, мэргэжилтний солилцоог нэмэгдүүлэх, боловсролыг худалдаа болон эдийн засгийн харилцаатай холбох зорилготой. Зохион байгуулагчид бүс нутгийн хүмүүсийн харилцан ойлголцлыг мөн онцолсон байна.\nИнститут Шаньдун мужийн Чиндао дахь ШХАБ-ын бүсэд байрладаг бөгөөд сургалтын танхим, захиргаа, дотуур байр зэрэг байгууламжтай. Улаанбаатарын салбар ямар хөтөлбөрөөс эхлэх нь одоогоор дэлгэрэнгүй зарлагдаагүй байна.", "textEn": "An education centre of China's Shanghai Cooperation Organization economic and trade institute opened on December 12 at Ulaanbaatar's Blue Sky Hotel.\nIt aims to increase exchanges of students and specialists between the two countries and link education with trade and economic relations. Organisers also stressed mutual understanding among people in the region.\nThe institute is based in the SCO zone in Qingdao, Shandong, with teaching, administrative and dormitory facilities. Which programmes the Ulaanbaatar branch will start with has not yet been detailed.", "time": "7 цаг", "timeEn": "7 hours", "title": "Боловсролын хамтын ажиллагааны шинэ төв нийслэлд нээгдэв", "titleEn": "New education cooperation centre opens in the capital"},
  {"cat": "sport", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20wrestlers%20in%20traditional%20wrestling%20costume.png?width=760", "text": "Монгол бөхийн өргөөнд арванхоёрдугаар сарын 13-ны 12:00 цагаас аймаг, цэргийн цолтой бөхчүүдийн барилдаан болно. Энэ нь үндэсний бөхийн холбооны энэ сарын хуваарийн нэг хэсэг юм.\nӨмнөх өдөр нь Алтан цомын төлөөх барилдаан товлогдсон бол мөн тэмцээн 19-нд дахин үргэлжилнэ. Сарын сүүлээр, 29-нд чансаа өндөр 128 бөхийн Ерөнхийлөгчийн цом, 31-нд жилийн сүүлийн барилдаан төлөвлөгджээ.\nНям гаргийн өрсөлдөөн улсын цолтнуудын том барилдаанаас ялгаатай нь аймаг, цэргийн түвшний бөхчүүдэд чансаа болон туршлагаа ахиулах боломж олгоно.", "textEn": "Wrestlers holding provincial and military titles will compete at the Mongolian Wrestling Palace from noon on December 13. The event is part of the national federation's schedule for the month.\nA Golden Cup tournament was scheduled the previous day and continues again on December 19. Late in the month, the President's Cup for 128 highly ranked wrestlers is planned for December 29, followed by the year's final tournament on December 31.\nSunday's competition differs from major national-title events by giving provincial and military wrestlers a chance to improve their ranking and experience.", "time": "1 цаг", "timeEn": "1 hour", "title": "Аймаг, цэргийн цолтнууд ням гарагт дэвжээнд гарна", "titleEn": "Provincial and military title wrestlers compete on Sunday"},
  {"cat": "soyol", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Juliusz%20S%C5%82owacki%20Theatre%20%28curtain%29.JPG?width=760", "text": "Эргэлт.мн-ийн сэтгүүлч, уран бүтээлчдийн «Жигүүр дэвэх алс» жүжгийн түүвэр арванхоёрдугаар сарын 12-нд нээлтээ хийлээ. Ном нь тус редакцын номын сан цувралын 16 дахь бүтээл юм.\nЕрөнхий редактор Б.Энхмарт, дэд редактор А.Азсайхан нарын эмхэтгэсэн түүвэрт арав гаруй зохиогчийн хорин бүтээл оржээ. Нийгэм, улс төр, уянгын сэдэв болон монодрам зэрэг өөр өөр хэлбэрийг хамруулсан байна.\nБүх жүжиг дууны шүлэгтэй нь энэ түүврийн онцлог гэж танилцуулгад дурджээ. Ингэснээр хэвлэлийн сэтгүүлчдийн тайзанд зориулсан бичвэрүүд нэг номд төвлөрч байна.", "textEn": "A play anthology by journalists and writers from Ergelt.mn was launched on December 12. The book is the sixteenth work in the newsroom's library series.\nEdited by B. Enkhmart with A. Azsaikhan as deputy editor, it contains twenty works by more than ten authors. Forms and subjects include social, political and lyrical drama as well as monodrama.\nA distinctive feature is that every play includes song lyrics, the presentation noted. Stage writing by press journalists is thus gathered in one volume.", "time": "8 цаг", "timeEn": "8 hours", "title": "Хорин жүжиг нэг түүвэрт багтсан ном уншигчдад хүрэв", "titleEn": "Anthology brings twenty plays to readers"},
  {"cat": "tech", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hilo%20Students%20Create%20a%20Mini%20Robot%20%2820240207%20Hilo-Union%20318-CC%29.jpg?width=760", "text": "Хэнтий, Говьсүмбэр, Өмнөговь, Баянхонгор, Говь-Алтай, Сэлэнгэ, Дархан-Уулын 28 сурагч, зургаан багш Хятадын Хэндианьд болсон ENJOY AI 2026 тэмцээнд оролцлоо. Арванхоёрдугаар сарын 4-6-нд болсон арга хэмжээнд 81 орны 31 мянга гаруй хүн өрсөлджээ.\nМонголын баг дэлгэцгүй кодчилол, дрон хөлбөмбөг, дрон кодчилол гэсэн гурван төрөлд хүч үзэж хоёр алт, дөрвөн мөнгө, гурван тусгай байр, долоон шилдэг 16-гийн шагнал хүртсэн байна. Алтыг Э.Эрдэнэхүү болон Б.Мөнхбат нар авчээ.\nUnitel STEAM HUB-ийн сурагчид энэ дэлхийн финалд хоёр дахь жилдээ оролцож байгаа нь орон нутгийн технологийн сургалтын үр дүнг харуулж байна.", "textEn": "Twenty-eight students and six teachers from Khentii, Govisumber, Umnugovi, Bayankhongor, Govi-Altai, Selenge and Darkhan-Uul competed at ENJOY AI 2026 in Hengdian, China. More than 31,000 people from 81 countries took part from December 4 to 6.\nThe Mongolian team entered screen-free coding, drone football and drone coding, winning two golds, four silvers, three special prizes and seven top-16 awards. The gold medallists were E. Erdenekhuu and B. Munkhbat.\nIt was the second year Unitel STEAM HUB students reached this global final, showing results from technology training outside the capital.", "time": "9 цаг", "timeEn": "9 hours", "title": "Долоон аймгийн сурагчид робот, кодчиллын тэмцээнээс 16 шагнал авчрав", "titleEn": "Students from seven provinces return with 16 robotics awards"},
  {"cat": "oron-nutag", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mong%20winter1%20-%20panoramio.jpg?width=760", "region": "zavkhan", "text": "Цаг уурын урьдчилсан мэдээгээр арванхоёрдугаар сарын 12-13-нд шилжих шөнө Завхан, Идэр, Тэс голын хөндий болон Дархадын хотгороор 38-43 хэм хүйтэн байна. Өдөртөө эдгээр газарт 26-31 хэм хүйтэн байх төлөвтэй.\nИхэнх нутагт салхи баруун хойноос секундэд 5-10 метр хүрч, 13-нд томоохон цас орохгүй. Харин 15-16-нд Завханы зарим сумаар 1.0 миллиметр хүртэл цас орж, баруун хэсгээр салхи 12-14 метр хүрч ширүүсэж болзошгүй.\nМалчид болон замд гарах хүмүүс жавар, халтиргаа болон үзэгдэх орчны өөрчлөлтийг тооцох хэрэгтэйг урьдчилсан төлөв харуулж байна.", "textEn": "Forecasts put overnight temperatures on December 12-13 at minus 38 to 43 Celsius in the Zavkhan, Ider and Tes river valleys and the Darkhad depression. Daytime temperatures there are expected to be minus 26 to 31.\nWinds in most areas will be north-westerly at five to ten metres a second, with no major snow on December 13. Some Zavkhan soums may receive up to 1.0 millimetre of snow on December 15-16, while western winds could reach 12 to 14 metres a second.\nHerders and travellers should allow for severe cold, ice and changing visibility.", "time": "30 мин", "timeEn": "30 min", "title": "Завханы хөндийгөөр шөнөдөө 43 хэм хүртэл хүйтэрнэ", "titleEn": "Night temperatures in Zavkhan valleys may fall to minus 43"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Belgrade%20at%20night%20%2855664798383%29.jpg?width=760", "text": "Белградын баруун өмнөд дэх Барич сууринд байрлах «Prva Iskra» үйлдвэрт бямба гаргийн үүрээр хүчтэй дэлбэрэлт гарч, араас нь хэд хэдэн жижиг тэсрэлт үргэлжилжээ. Албаныхны мэдээлснээр гал сөнөөгч нэг хүнийг оруулаад дор хаяж 11 хүн амь үрэгдсэн байна.\nТүр засгийн газрын тэргүүн Журо Мацут бямба гаргийн сүүлээр 1,772 хүн улс даяарх эмнэлгүүдэд эмчилгээ хийлгэж байгааг мэдэгджээ. Гэмтсэн хүүхдүүдийн 41 нь Белградад эмчлүүлж байгаа аж.\nОйролцоогоор 6,000 оршин суугчтай суурингийн олон байшин эвдэрсэн тул Обреновац дүүрэгт онц байдал зарлаж, Баричийн иргэдийг нүүлгэн шилжүүлэх шийдвэр гаргасан байна. Цагдаа болон онцгой байдлын албаныхан дэлбэрэлтийн шалтгааныг шалгаж байна.", "textEn": "A major explosion hit the Prva Iskra plant in Baric, southwest of Belgrade, early on Saturday, followed by several smaller blasts. Officials said at least 11 people died, including a firefighter.\nCaretaker Prime Minister Djuro Macut said later that day that 1,772 injured people were being treated in hospitals around Serbia. Forty-one injured children were receiving care in Belgrade.\nMany homes were damaged in the town of about 6,000 residents. Authorities declared an emergency in Obrenovac municipality and ordered Baric evacuated, while police and emergency crews investigated what caused the explosions.", "time": "18 цаг", "timeEn": "18 hours", "title": "Сербийн тэсрэх бодисын үйлдвэрт дэлбэрэлт болж, 11 хүн амь үрэгдэв", "titleEn": "Blast at Serbian explosives plant leaves 11 dead"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/President%20Donald%20Trump%20greets%20Chinese%20President%20Xi%20Jinping%20before%20a%20bilateral%20meeting%20at%20the%20Gimhae%20International%20Airport%20terminal%20%2854890669668%29.jpg?width=760", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп Хятадын удирдагч Си Жиньпинийг мягмар гаргийн орой Майамид оройн зоогт урих болсныг Цагаан ордон бямба гарагт мэдээлэв. Уулзалт нь арванхоёрдугаар сарын 14-15-нд «Trump National Doral Miami» цогцолборт болох G20-ийн дээд хэмжээний уулзалтын төгсгөлд болно.\nХоёр тал нэгдүгээр сарын 10-нд дуусах худалдааны түр тохиролцоог сунгах асуудлыг хэлэлцэх төлөвтэй байна. Худалдаа болон хагас дамжуулагчийн асуудлаарх зөрчил үргэлжилж байгаа ч Вашингтон харилцаагаа сайжруулахыг зорьж байгаа аж.\nЭнэ нь Трамп, Си нарын энэ он дахь дөрөв дэх уулзалт болох бөгөөд Трамп албан тушаалдаа эргэн ирснээс хойших тав дахь нь юм. Тэд өнгөрсөн сард Шэньжэньд хамт хооллосон байна.", "textEn": "The White House said on Saturday that U.S. President Donald Trump will host Chinese leader Xi Jinping for dinner on Tuesday evening in Miami. It will follow the December 14-15 G20 summit at Trump National Doral Miami.\nThe two sides are expected to discuss extending a trade truce that runs out on January 10. Washington is seeking better ties even as disputes over trade and semiconductors continue.\nIt will be Trump and Xi's fourth meeting this year and their fifth since Trump returned to office. They previously shared a meal in Shenzhen last month.", "time": "6 цаг", "timeEn": "6 hours", "title": "Трамп, Си нар Майами дахь G20-ийн дараа тусдаа уулзана", "titleEn": "Trump and Xi to meet separately after Miami G20"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/JGSDF%20TYPE%2012%20SSM.jpg?width=760", "text": "Япон улс Хоккайдо арал дахь Камифурано баазад «Type-25» хэт хурдан гулсдаг пуужингийн системийг баасан гарагт байрлуулсны дараа Хойд Солонгос бямба гарагт хатуу мэдэгдэл хийв. Пхеньяны эрх баригч намын албаны хүн Ким Жон Сик ийм зэвсэг байрлуулсан газруудыг чухал цэргийн бай болгохоос өөр аргагүй гэжээ.\nТүүний хэлснээр энэ шийдвэрийг оны эцсээс өмнө болох чухал хурлуудаар батлах бөгөөд стратегийн зэвсгийн байны мэдээллийг шинэчилнэ. Токио урьдчилан цохилт өгөх чадвараа өргөтгөж байна гэж Хойд Солонгос буруутгасан байна.\nКамифурано нь Шизүокагийн Фүжи, Күмамотогийн Кэнгүний дараа газраас харвадаг алсын тусгалын пуужин байрлуулсан гурав дахь газар болжээ. Япон энэ алхмыг сөрөг цохилтын чадвараа бэхжүүлэх бодлогын нэг хэсэг гэж тайлбарладаг.", "textEn": "North Korea issued a sharp warning on Saturday after Japan placed a Type-25 hypervelocity gliding projectile system at Camp Kamifurano in Hokkaido on Friday. Ruling-party official Kim Jong Sik said Pyongyang would have to treat locations hosting such weapons as major military targets.\nHe said the step would be adopted at important meetings before the year ends and that targeting data for strategic weapons would be updated. North Korea accused Tokyo of expanding its ability to strike first.\nKamifurano is the third ground-launched long-range missile location after Fuji in Shizuoka and Kengun in Kumamoto. Japan presents the deployments as part of strengthening its counterstrike capability.", "time": "12 цаг", "timeEn": "12 hours", "title": "Хойд Солонгос Японы алсын тусгалын пуужингийн байрлалд анхааруулав", "titleEn": "North Korea warns over Japan long-range missile sites"},
  {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/US%20Capitol%20west%20side.JPG?width=760", "text": "АНУ-ын Сенат баасан гарагт шөнө дундын хугацаанаас хэдхэн цагийн өмнө түр санхүүжилтийн хуулийг 82-14 саналын харьцаагаар баталж, холбооны засгийн газар зогсохоос сэргийлэв. Төлөөлөгчдийн танхим уг баримт бичгийг лхагва гарагт 344-74 саналаар дэмжсэн бөгөөд одоо Ерөнхийлөгч Дональд Трампын гарын үсэг зурахыг хүлээж байна.\nИхэнх байгууллагын санхүүжилт одоогийн түвшиндээ ирэх оны гуравдугаар сарын 19 хүртэл үргэлжилнэ. Харин ахмад дайчдын хэрэг, цэргийн барилга байгууламж болон хууль тогтоох байгууллагад бүтэн жилийн төсөв тусгагджээ.\nЭнэ шийдвэр 2026 оны гурав дахь зогсолтыг хойшлуулсан ч цэргийн бодлого, хөдөө аж ахуй болон тагнуулын эрхийн тухай томоохон асуудлууд Конгресст шийдэгдээгүй хэвээр үлдсэн байна.", "textEn": "The U.S. Senate approved temporary funding by 82 votes to 14 on Friday, only hours before a midnight deadline, preventing a federal shutdown. The House had backed the measure 344-74 on Wednesday, and it now awaits President Donald Trump's signature.\nMost agencies will keep operating at current funding levels until March 19 next year. Veterans affairs, military construction and the legislative branch instead receive full-year money.\nThe vote avoided what would have been a third shutdown in 2026, but major questions on military policy, agriculture and surveillance authority remain unfinished in Congress.", "time": "20 цаг", "timeEn": "20 hours", "title": "АНУ-ын Сенат засгийн газрын санхүүжилтийг гуравдугаар сар хүртэл сунгав", "titleEn": "U.S. Senate extends government funding to March"},
  {"cat": "delhii", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bell%20412%20during%20night%20time%20missions.jpg?width=760", "text": "Сомалийн армийн «Bell 412» нисдэг тэрэг баасан гарагт Байдоа хотоос зүүн тийш 30 орчим километрт осолдож, дотор нь байсан 13 хүн бүгд амь үрэгдэв. Нисгэгчид 16:10 цагт хөөрсний дараа хөдөлгүүрт асуудал гарсныг мэдэгдсэн бөгөөд арван минутын дараа холбоо тасарсан байна.\nНисдэг тэрэг Могадишугаас Байдоад цэргийн хангамж хүргээд нийслэл рүү буцаж явжээ. Амь үрэгдэгсдийн дунд Угандын хоёр нисгэгч байсан гэж албаныхан мэдээлсэн байна.\nУгандын цэргийнхэн бямба гарагт Сомалид үлдсэн нисэх хүчний багаа нэн даруй татахаа зарлав. Ингэснээр «al Shabaab» бүлэглэлийн эсрэг хоёр талын тохиролцооны дагуу хэрэгжиж байсан байршуулалт дуусах аж.", "textEn": "A Somali army Bell 412 helicopter came down about 30 kilometres east of Baidoa on Friday, killing all 13 people aboard. Its pilots reported engine trouble after a 4:10 p.m. departure, and contact was lost ten minutes later.\nThe aircraft was returning to Mogadishu after carrying military supplies to Baidoa. Officials said two Ugandan pilots were among those killed.\nUganda's military announced on Saturday that it would immediately withdraw its remaining air crew from Somalia. That will end a bilateral deployment supporting operations against al Shabaab.", "time": "10 цаг", "timeEn": "10 hours", "title": "Сомалид цэргийн нисдэг тэрэг осолдож, Уганда нисэх багаа татна", "titleEn": "Uganda to pull air crew after Somalia helicopter crash"},
  {"cat": "sport", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Joshua%20v%20Takem.JPG?width=760", "text": "Энтони Жошуа бямба гаргийн үүрээр Кардиффын «Principality Stadium»-д Тайсон Фьюрийг шүүгчдийн олонхын шийдвэрээр ялж, эзэнгүй байсан WBA-ийн «super» хүнд жингийн аваргын бүсийг хүртэв. Оноо 114-114, 116-112, 116-112 гэж гарсан байна.\nИнгэснээр Жошуа гурав дахь удаагаа дэлхийн аварга боллоо. Хоёр Британи боксчин хоёулаа өмнө нь хоёр удаа дэлхийн аварга болж байсан ч албан ёсны тулаанд анх удаа учраа таарсан юм.\nОлон жил хүлээгдсэн тулааны тасалбар нэг цагийн дотор дууссан бөгөөд цэнгэлдэх дүүрэн үзэгчтэй байжээ. Гэвч тулаан өөрөө ширүүн солилцоо багатай, болгоомжтой өрнөсөн гэж мэдээлж байна.", "textEn": "Anthony Joshua defeated Tyson Fury by majority decision at Cardiff's Principality Stadium early on Saturday to claim the vacant WBA super heavyweight title. The cards read 114-114, 116-112 and 116-112.\nThe result made Joshua a world champion for a third time. Both British boxers had previously held world titles twice, but this was their first official meeting.\nTickets for the long-awaited bout sold out within an hour and the stadium was full. The contest itself, however, was cautious and produced few fierce exchanges.", "time": "14 цаг", "timeEn": "14 hours", "title": "Жошуа Кардиффд Фьюрийг ялж, WBA-ийн бүсийг авав", "titleEn": "Joshua beats Fury in Cardiff to take WBA belt"},
  {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sidejo%20de%20Huawei%20en%20%C5%9Cen%C4%B5eno%2009.jpg?width=760", "text": "Хятадын «Huawei» компани 2026 онд «Ascend» хиймэл оюуны бүтээгдэхүүний нийлүүлэлт нь нэг саяас давсан бөгөөд ирэх таван жилд арав дахин өснө гэж тооцоолж байна. Энэ тухай ээлжит дарга Эрик Шү гол нийлүүлэгчдийн хуралд хэлсэн үгэндээ дурджээ.\nТэрбээр чипийн үе бүр тооцоолох чадлаараа ойролцоогоор хоёр дахин сайжирна гэжээ. Компанийн энэ оны орлого нэг их наяд юаниас буюу 150 орчим тэрбум ам.доллараас давах төлөвтэй байгаа аж.\nАНУ-ын экспортын хязгаарлалт үргэлжилж байгаа үед гарсан энэ мэдэгдэл нь Хятад дотоодын тооцоолох дэд бүтцээ тэлэх оролдлогод «Ascend» чухал байр суурь эзэлж байгааг харуулж байна. Гэхдээ сая нэгжийн дэлгэрэнгүй задаргаа нийтлэгдээгүй байна.", "textEn": "China's Huawei says shipments of its Ascend artificial-intelligence products passed one million in 2026 and should rise tenfold over five years. Rotating chairman Eric Xu gave the figures in remarks to a conference of core suppliers.\nHe said each chip generation would roughly double in computing power. Huawei also expects annual revenue above one trillion yuan, or about $150 billion.\nComing while U.S. export controls remain in place, the announcement underlines Ascend's place in China's effort to expand domestic computing infrastructure. No detailed breakdown of the million units was published.", "time": "9 цаг", "timeEn": "9 hours", "title": "«Huawei» хиймэл оюуны чипийн нийлүүлэлтээ арав дахин өсгөнө гэв", "titleEn": "Huawei expects tenfold growth in AI chip shipments"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-13", "items": [{"code": "USD", "mnt": 3617.93, "chg": 0}, {"code": "EUR", "mnt": 3910.62, "chg": 0}, {"code": "JPY", "mnt": 22.44, "chg": 0}, {"code": "CNY", "mnt": 541.72, "chg": 0}, {"code": "KRW", "mnt": 2.73, "chg": 0}, {"code": "RUB", "mnt": 43.82, "chg": 0}, {"code": "GBP", "mnt": 4683.23, "chg": 0}]};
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
    "temp": 0,
    "code": 2
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -6,
    "code": 1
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
