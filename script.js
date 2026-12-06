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

// ===== Бодит мэдээнүүд (2026-12-06) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "edzasag", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=1000", "text": "Нийслэлийн иргэдийн Төлөөлөгчдийн Хурлын ээлжит бус хуралдаанаар Улаанбаатар хотын 2027 оны төсвийг хоёрдугаар хэлэлцүүлгээр эцэслэн баталлаа. Төсвийн нийт орлого болон зарлагыг тус бүр 4 их наяд 891.3 тэрбум төгрөгөөр тооцсон бөгөөд үүнийг «Иргэн төвтэй» төсөв хэмээн тодотгосон байна.\nТөсвийг боловсруулахдаа эхлүүлсэн төслүүдээ дуусгах, хөгжлийн бодлоготой уялдуулах, бэлтгэл хангагдсан төслийг шинээр эхлүүлэх, их багтаамжийн нийтийн тээврийг хөгжүүлэх зарчмыг баримталжээ. Нийтийн тээврийн хүртээмжийг нэмэгдүүлэхэд 463.9 тэрбум төгрөг төсөвлөсөн бөгөөд үүний үр дүнд хүртээмж 23 хувиар нэмэгдэж, өдөрт автобусаар үйлчлүүлдэг иргэдийн тоо 50 мянгаар өснө гэж тооцоолжээ.\nБоловсролын салбарт 32 сургууль, 22 цэцэрлэгийн бүтээн байгуулалтыг хэрэгжүүлж, 16,080 суудал шинээр бий болгохоор төлөвлөсөн байна. Баянхошуу, Шархад, Толгойт, Сэлбэ зэрэг дэд төвийн бүтээн байгуулалт болон гэр хорооллыг орон сууцжуулахад 812.4 тэрбум төгрөг зарцуулахаар тусгажээ.\nАгаарын бохирдлыг бууруулахад нийт 476.9 тэрбум төгрөг төсөвлөж, 20 мянган айлыг цэвэр халаалтад шилжүүлэхээр төлөвлөсөн байна. Мөн алслагдсан Багахангай, Налайх, Багануур дүүрэгт нийт 40.6 тэрбум төгрөгийн татаас хуваарилжээ.\nТөсвийн зарлагын дээд хэмжээг урсгал зардалд 1.8 их наяд, хөрөнгийн зардалд 1.5 их наяд төгрөгөөр тогтоосон бөгөөд дүүргийн төсөвт олгох санхүүгийн дэмжлэг 41.1 тэрбум, улсын төсөвт шилжүүлэх орлого 420.5 тэрбум төгрөг байхаар баталсан байна.", "textEn": "The extraordinary session of the capital's Citizens' Representative Khural has given final approval, at second reading, to Ulaanbaatar's 2027 budget. Total revenue and expenditure were each set at MNT 4 trillion 891.3 billion, and the budget was described as 'citizen-centred'.\nIn drafting it, the city followed the principles of finishing projects already started, aligning spending with development policy, launching only projects whose preparation is complete, and developing high-capacity public transport. Some MNT 463.9 billion was allocated to improving public transport access, which is expected to raise accessibility by 23 percent and increase daily bus ridership by 50,000 people.\nIn education, 32 schools and 22 kindergartens are to be built, creating 16,080 new places. A further MNT 812.4 billion was earmarked for sub-centre development in Bayankhoshuu, Sharkhad, Tolgoit and Selbe and for redeveloping ger districts into housing.\nA total of MNT 476.9 billion was budgeted to cut air pollution, with 20,000 households to be switched to clean heating. The remote districts of Bagakhangai, Nalaikh and Baganuur will receive MNT 40.6 billion in subsidies between them.\nSpending ceilings were set at MNT 1.8 trillion for current expenditure and MNT 1.5 trillion for capital expenditure, with MNT 41.1 billion in financial support for district budgets and MNT 420.5 billion in revenue to be transferred to the state budget.", "time": "30 мин", "timeEn": "30 min", "title": "Нийслэлийн 2027 оны төсвийг 4.89 их наяд төгрөгөөр баталлаа", "titleEn": "Capital's 2027 budget approved at MNT 4.89 trillion"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Naadam%202023%20-%20Horse%20racing%2002.jpg?width=760", "text": "Улсын Их Хурал хаврын морин уралдааныг сэргээх агуулгатай хуулийн төслийг хэлэлцээд дэмжсэнгүй гэж МОНЦАМЭ агентлаг мэдээллээ. Ингэснээр хаврын улиралд хурдан морины уралдаан зохион байгуулахыг хориглосон өнөөгийн зохицуулалт хэвээр үлдэхээр болж байна.\nХаврын морин уралдааны асуудал нь хүүхдийн эрх, аюулгүй байдал болон малын сайн сайхан байдлын асуудалтай холбогдон олон жил маргаан дагуулж ирсэн сэдэв юм. Уралдааныг сэргээхийг дэмжигчид үүнийг үндэсний уламжлал, хөдөөгийн соёлын хэсэг гэж үздэг бол эсэргүүцэгчид хаврын хахир цагт хүүхэд унаач болон морины эрүүл мэндэд эрсдэлтэйг онцолдог.\nХуулийн төслийг дэмжээгүй шийдвэр нь энэ сэдвээрх хэлэлцүүлэг ойрын хугацаанд дахин өрнөх эсэхийг тодорхойгүй үлдээж байна. Гэхдээ одоогийн байдлаар уралдаан зохион байгуулах хуваарь болон холбогдох дүрэмд өөрчлөлт ороогүй байна.\nМорин уралдаан нь Монголын эрийн гурван наадмын гол хэсэг бөгөөд зуны наадмын уралдаанууд уламжлал ёсоор үргэлжлэх юм.", "textEn": "Parliament has rejected a bill that would have reinstated spring horse races, MONTSAME reports. The current rules, which do not allow fast-horse racing in the spring season, therefore remain in place.\nSpring racing has been a contentious issue for many years, linked to children's rights and safety as well as animal welfare. Supporters of bringing it back see it as part of national tradition and rural culture, while opponents stress the risks to child jockeys and to horses in the harsh spring weather.\nThe decision not to back the bill leaves open whether the debate will return in the near future. For now, the racing calendar and the relevant rules are unchanged.\nHorse racing is a central part of Mongolia's Three Games of Men, and the summer Naadam races will continue as tradition dictates.", "time": "1 цаг", "timeEn": "1 hour", "title": "УИХ хаврын морин уралдааныг сэргээх хуулийн төслийг дэмжсэнгүй", "titleEn": "Parliament rejects bill to reinstate spring horse races"},
  {"cat": "ulstur", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shore%20of%20the%20East%20River%20with%20Headquarters%20of%20the%20United%20Nations%2C%20New%20York%20City%2C%2020231005%201131%202226.jpg?width=760", "text": "Монгол Улсын Засгийн газрын тусгай элч, Ерөнхий сайд асан Г.Занданшатар Нэгдсэн Үндэстний Байгууллагын төв байранд болсон ёслолын үеэр «Diwali Stamp – The Power of One» шагнал хүртлээ. Шагналыг иргэдийн оролцоо, ардчилсан засаглал, Үндсэн хуулийн шинэчлэл болон олон улсын хамтын ажиллагаанд оруулсан хувь нэмрийг нь үнэлэн олгосон байна.\nТэрээр Энэтхэг улсыг Монголын «гуравдагч хөрш, оюун санааны хөрш» хэмээн тодорхойлж, хоёр орны харилцааг дхарма, ардчилал, дижиталчлал, хөгжил гэсэн дөрвөн чиглэлээр өргөжүүлэхээр ажиллаж байгааг хэллээ. Хөгжлийн чиглэлд Энэтхэгийн зээл, тусламжаар баригдаж буй газрын тос боловсруулах үйлдвэрийг онцолсон бөгөөд уг төсөл 2028 оны хоёрдугаар сард дуусах төлөвтэй байна.\nГ.Занданшатар шагналаа иргэн Ш.Алтантуяагийн дурсгалд зориулж, түүний эцгийн 20 жилийн турш үнэнийг эрэлхийлсэн тэмцлийг дурдлаа. Тэрээр мөн НҮБ-ын Хүний эрхийн дээд комиссарын газрын төлөөлөлтэй уулзаж, уг хэрэгтэй холбогдуулан 120 мянга гаруй хүний гарын үсэг бүхий өргөдлийг гардуулсан байна.\n«Power of One» шагналыг Diwali Foundation USA байгууллагаас жил бүр олгодог бөгөөд дипломат салбарын нэр хүндтэй шагналуудын нэгт тооцогддог.", "textEn": "Gombojavyn Zandanshatar, the Mongolian government's special envoy and a former prime minister, has received the Diwali Stamp – The Power of One Award at a ceremony at United Nations Headquarters in New York. The award recognised his contributions to citizen participation in democratic governance, constitutional reform and international cooperation.\nHe described India as Mongolia's 'third neighbour, spiritual neighbour' and said the two countries were expanding ties along four lines: Dharma, democracy, digitalisation and development. On development, he pointed to the oil refinery being built in Mongolia with an Indian loan and assistance, a project scheduled for completion in February 2028.\nZandanshatar dedicated the honour to the memory of citizen Shaariibuu Altantuya and to her father's 20-year pursuit of truth and justice. He also met a representative of the UN human rights office and submitted a petition signed by more than 120,000 people in connection with the case.\nThe Power of One Award is presented annually by the Diwali Foundation USA and is regarded as one of the notable honours in the diplomatic field.", "time": "2 цаг", "timeEn": "2 hours", "title": "Г.Занданшатар НҮБ-д «Power of One» шагнал хүртэж, Энэтхэгийг оюун санааны хөрш хэмээн нэрлэлээ", "titleEn": "Zandanshatar receives Power of One award at UN, calls India a spiritual neighbour"},
  {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Flower%20basket%20at%20Tiananmen%20Square%20%2820241001120425%29.jpg?width=760", "text": "Монгол Улс болон БНХАУ аялал жуулчлалын хамтын ажиллагааг өргөжүүлэх зорилготой гурван талт харилцан ойлголцлын санамж бичигт гарын үсэг зурлаа гэж МОНЦАМЭ мэдээллээ. Санамж бичиг нь хоёр орны аялал жуулчлалын урсгалыг нэмэгдүүлэх, хамтарсан бүтээгдэхүүн хөгжүүлэх чиглэлд шинэ боломж нээх юм.\nХятад улс нь Монголд ирэх жуулчдын гол зах зээлийн нэг бөгөөд сүүлийн жилүүдэд хилийн аялал жуулчлал сэргэж, хоёр талын аялагчдын тоо өсөх хандлагатай байна. Хамтын ажиллагаа нь хилийн боомтын нэвтрүүлэх чадвар, тээврийн холболт, хамтарсан сурталчилгаа зэрэг практик асуудлыг хамарна.\nАялал жуулчлал нь Монголын эдийн засгийг төрөлжүүлэх, уул уурхайгаас хамаарлыг бууруулах бодлогын чухал салбар юм. Салбарын орлого нь орон нутгийн иргэд, жижиг бизнест шууд хүрдэг онцлогтой тул бүс нутгийн хөгжилд чухал нөлөөтэй гэж үздэг.\nСанамж бичгийн хэрэгжилтийн тодорхой алхмуудыг талууд цаашид ажлын түвшинд тохиролцох юм.", "textEn": "Mongolia and China have signed a tripartite memorandum of understanding aimed at expanding tourism cooperation, MONTSAME reports. The memorandum opens new scope for increasing tourist flows between the two countries and developing joint products.\nChina is one of the main source markets for visitors to Mongolia, and cross-border tourism has been recovering in recent years, with traveller numbers growing in both directions. Cooperation is expected to cover practical matters such as border-crossing capacity, transport links and joint promotion.\nTourism is an important sector in Mongolia's policy of diversifying the economy and reducing dependence on mining. Because sector income reaches local communities and small businesses directly, it is seen as significant for regional development.\nThe specific steps to implement the memorandum will be agreed by the sides at working level.", "time": "3 цаг", "timeEn": "3 hours", "title": "Монгол, Хятад хоёр улс аялал жуулчлалын хамтын ажиллагааг өргөжүүлэх гурван талт санамж бичигт гарын үсэг зурлаа", "titleEn": "Mongolia and China sign tripartite memorandum to expand tourism cooperation"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Landscape%20with%20Clouds%20%2823155936319%29%20%283%29.jpg?width=760", "text": "Монгол Улс Өмнөд Солонгосын жуулчдын хувьд сонирхол татахуйц аялалын чиглэл хэвээр байгааг МОНЦАМЭ онцоллоо. Өргөн уудам тал нутаг, нүүдлийн соёл, байгалийн өвөрмөц тогтоц нь Солонгосын аялагчдын сонирхлыг тогтмол татдаг байна.\nХоёр орны хооронд агаарын шууд нислэг тогтмол үйлдэгддэг нь аяллыг хялбар болгож байгаа бөгөөд визгүй зорчих нөхцөл нь богино хугацааны аяллыг дэмждэг. Сүүлийн жилүүдэд Монголыг зорих Солонгос жуулчдын тоо өсөх хандлагатай байгаа нь салбарынханд эерэг дохио болж байна.\nЖуулчдын урсгалыг тогтвортой байлгахын тулд үйлчилгээний чанар, дэд бүтэц, аюулгүй байдлыг сайжруулах нь чухал гэж салбарын төлөөлөгчид үздэг. Ялангуяа хөдөө орон нутгийн аялалын бүтээгдэхүүнийг хөгжүүлэх нь орлогыг орон нутагт түгээх ач холбогдолтой.\nМонгол, Солонгосын аялал жуулчлалын хамтын ажиллагаа нь хоёр орны иргэд хоорондын харилцааг гүнзгийрүүлэхэд ч хувь нэмэр оруулдаг.", "textEn": "Mongolia remains an attractive travel destination for South Korean tourists, MONTSAME notes. The country's vast steppe, nomadic culture and distinctive natural landscapes consistently draw interest from Korean travellers.\nRegular direct flights between the two countries make travel easier, and visa-free entry supports short trips. The number of Korean visitors heading to Mongolia has been trending upward in recent years, a positive signal for the industry.\nIndustry representatives say that keeping tourist flows steady will require continued improvements in service quality, infrastructure and safety. Developing rural tourism products is especially important for spreading income to local areas.\nTourism cooperation between Mongolia and South Korea also contributes to deeper people-to-people ties between the two countries.", "time": "3 цаг", "timeEn": "3 hours", "title": "Монгол Улс Өмнөд Солонгосын жуулчдын сонирхлыг татсан хэвээр байна", "titleEn": "Mongolia remains an attractive destination for South Korean tourists"},
  {"cat": "edzasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%20-%20Shaft%201%202%20and%205.JPG?width=760", "text": "Монгол Улс валютын зах зээлээ шинэчилж, өрсөлдөөнийг нэмэгдүүлэх чиглэлээр ажиллахаар төлөвлөж байгааг МОНЦАМЭ мэдээллээ. Шинэчлэл нь ханшийн тогтвортой байдал, зах зээлийн ил тод байдлыг сайжруулах зорилготой юм.\nВалютын зах зээлийн хөгжил нь импорт, экспорт эрхлэгч аж ахуйн нэгжүүд болон иргэдийн хувьд ханшийн эрсдэлийг бууруулах, зардлыг урьдчилан тооцоолох боломжийг нэмэгдүүлэх ач холбогдолтой. Өрсөлдөөн нэмэгдвэл банк, санхүүгийн байгууллагуудын үйлчилгээний нөхцөл сайжрах боломжтой гэж мэргэжилтнүүд үздэг.\nМонголбанкны албан ёсны ханшаар ам.доллар 3,613.08 төгрөгтэй тэнцэж байгаа нь өмнөх өдрийн түвшнээс өөрчлөгдөөгүй байна. Евро 3,903.39, хятадын юань 541.59 төгрөгөөр тус тус бүртгэгджээ.\nШинэчлэлийн хүрээнд хийгдэх арга хэмжээний дэлгэрэнгүйг холбогдох байгууллагууд цаашид танилцуулах юм.", "textEn": "Mongolia plans to modernise its foreign exchange market and increase competition, MONTSAME reports. The reform is aimed at improving exchange-rate stability and market transparency.\nA better-developed currency market matters for importing and exporting businesses and for citizens, as it can reduce exchange-rate risk and make costs easier to plan. Specialists say stronger competition could also improve the terms offered by banks and financial institutions.\nAt the Bank of Mongolia's official rate, the US dollar stands at MNT 3,613.08, unchanged from the previous day. The euro was recorded at MNT 3,903.39 and the Chinese yuan at MNT 541.59.\nDetails of the measures to be taken under the reform will be presented by the relevant institutions in due course.", "time": "4 цаг", "timeEn": "4 hours", "title": "Монгол Улс валютын зах зээлээ шинэчилж, өрсөлдөөнийг нэмэгдүүлэхээр төлөвлөж байна", "titleEn": "Mongolia to modernise its foreign exchange market and boost competition"},
  {"cat": "delhii", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Land%20of%20hopes%20-%20Balochistan%2C%20Pakistan.jpg?width=760", "text": "Пакистаны Балужистан мужид уурхайн төслийн хуаран руу зэвсэгт этгээдүүд халдаж, таван хүн амиа алдаж, 14 хүн шархадсан гэж бүс нутгийн өндөр албан тушаалтан мэдээллээ. Халдлагын үеэр гадаадын ажилтнуудыг барьцаалсан тухай мэдээлэл мөн гарсан байна.\nПакистаны Ерөнхий сайд Шехбаз Шариф барьцаалагдсан хүмүүсийг аврах ажиллагаа дууссаныг зарлаж, халдлагад оролцсон бүх зэвсэгт этгээдийг устгасан гэж мэдэгдсэн байна. Гэвч ажиллагааны явцад барьцаалагдсан найман хүн амиа алдсан тухай мөн мэдээлжээ.\nБалужистан нь ашигт малтмалаар баялаг бүс нутаг бөгөөд гадаадын хөрөнгө оруулалттай томоохон төслүүд хэрэгждэг. Гэвч тус бүсэд зэвсэгт бүлэглэлүүдийн халдлага үе үе гарч, төслүүдийн аюулгүй байдалд эрсдэл учруулсаар ирсэн.\nЭрх баригчид бүс нутгийн аюулгүй байдлыг чангатгах арга хэмжээ авч байгаагаа мэдэгдсэн бөгөөд халдлагын нарийвчилсан нөхцөл байдлыг шалгаж байна.", "textEn": "Armed attackers have assaulted a mining project camp in Pakistan's Balochistan province, killing five people and wounding 14, a senior regional official said. Foreign workers were also reported to have been taken hostage during the attack.\nPrime Minister Shehbaz Sharif announced the conclusion of a hostage rescue operation and said all the militants involved in the attack had been killed. However, eight hostages were also reported to have died during the operation.\nBalochistan is a mineral-rich region hosting major foreign-invested projects. Yet armed groups have repeatedly carried out attacks there, posing continuing risks to project security.\nAuthorities said they were tightening security in the region and investigating the detailed circumstances of the attack.", "time": "1 цаг", "timeEn": "1 hour", "title": "Пакистанд уурхайн төслийн хуаран руу халдаж, таван хүн амиа алдлаа", "titleEn": "Five killed in militant attack on mine camp in Pakistan"},
  {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Landscape%20in%20Balochistan%20%28Pakistan%29.jpg?width=760", "text": "Хормузын хоолойн орчимд АНУ-ын F-16 сөнөөгч онгоц унасан бөгөөд нисгэгчийг аврах ажиллагаагаар эсэн мэнд гаргаж авсан гэж олон улсын хэвлэлүүд мэдээллээ. Аврах ажиллагаанд нисгэгчгүй усан онгоц тусалсан тухай мэдээлэл гарсан байна.\nХормузын хоолой нь дэлхийн газрын тосны тээврийн хамгийн чухал стратегийн коридоруудын нэг бөгөөд Персийн булангийн орнуудын экспортын ихэнх хэсэг энэ замаар дамждаг. Тиймээс тус бүс дэх аливаа цэргийн үйл явдал эрчим хүчний зах зээл болон бүс нутгийн аюулгүй байдалд шууд нөлөөлдөг.\nОслын шалтгааныг албан ёсоор зарлаагүй байгаа бөгөөд холбогдох байгууллагууд шалгалт хийж байна. Нисгэгчийн биеийн байдлын талаар дэлгэрэнгүй мэдээлэл өгөөгүй байна.\nҮүний зэрэгцээ Саудын Арабын тэргүүтэй эвсэл Рияд руу чиглэсэн пуужинг устгасан тухай мэдээлэл гарч, бүс нутгийн хурцадмал байдал үргэлжилж байгааг харууллаа.", "textEn": "A US F-16 fighter jet has gone down near the Strait of Hormuz, and the pilot was rescued alive, international media reported. An uncrewed boat was reported to have helped in the rescue.\nThe Strait of Hormuz is one of the world's most important strategic corridors for oil transport, carrying most of the Gulf states' exports. Any military incident in the area therefore directly affects energy markets and regional security.\nThe cause of the crash has not been officially announced, and the relevant authorities are investigating. No detailed information was given about the pilot's condition.\nSeparately, the Saudi-led coalition was reported to have downed a missile bound for Riyadh, underlining the continuing tensions in the region.", "time": "2 цаг", "timeEn": "2 hours", "title": "Хормузын хоолойн орчимд АНУ-ын F-16 сөнөөгч онгоц унаж, нисгэгчийг аварлаа", "titleEn": "Pilot rescued after US fighter jet goes down near Strait of Hormuz"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/An%20aerial%20view%20of%20Al-Mawasi%20area%20where%20displaced%20Palestinians%20live%20in%20tents%2C%20Gaza%20Strip.jpg?width=760", "text": "Газын зурваст орсон аадар бороо, үерийн улмаас майханд амьдарч буй нүүлгэн шилжүүлэгдсэн гэр бүлүүдийн эрүүл мэндийн эрсдэл нэмэгдсэн гэж олон улсын хэвлэлүүд мэдээллээ. Ус, ариун цэврийн нөхцөл хүндэрсэн нь халдварт өвчин тархах эрсдэлийг өсгөж байна.\nНҮБ-ын мэдээллээр сэжигтэй менингитийн тохиолдол эрс нэмэгдсэн тухай өмнө нь мэдээлж байсан бөгөөд эрүүл мэндийн тогтолцоо нь хэт ачаалалтай ажиллаж байгаа юм. Эм, эмнэлгийн хэрэгслийн хомсдол нь нөхцөл байдлыг улам хүндрүүлж байна.\nХүмүүнлэгийн байгууллагууд тусламж хүргэх ажиллагаагаа үргэлжлүүлж байгаа ч түлш, хангамжийн хязгаарлалт нь ажилд саад болж байгааг анхааруулж байна. Ялангуяа хүүхэд, өндөр настан зэрэг эмзэг бүлгийнхэн хамгийн их эрсдэлд өртөж байна.\nОлон улсын хамтын нийгэмлэг гал зогсоох, хүмүүнлэгийн тусламжийг саадгүй хүргэх нөхцөлийг бүрдүүлэхийг уриалсаар байна.", "textEn": "Heavy rain and flooding in the Gaza Strip have increased health risks for displaced families living in tents, international media reported. Worsened water and sanitation conditions are raising the risk of infectious disease spreading.\nThe United Nations has previously reported a sharp rise in suspected meningitis cases, while the health system is operating under extreme strain. Shortages of medicine and medical supplies are making the situation harder.\nHumanitarian organisations are continuing aid deliveries but warn that restrictions on fuel and supplies are hampering their work. Vulnerable groups, especially children and the elderly, face the greatest risk.\nThe international community continues to call for a ceasefire and for conditions that allow humanitarian aid to be delivered without obstruction.", "time": "3 цаг", "timeEn": "3 hours", "title": "Газын зурваст үер бууж, майханд амьдардаг гэр бүлүүдийн эрүүл мэндийн эрсдэл нэмэгдлээ", "titleEn": "Gaza flooding increases health risks for families living in tents"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/20230216%20Ciyun%20Tunnel%20on%20Henan%20S314%20Highway%20in%20Gongyi%2C%20Zhengzhou.jpg?width=760", "text": "Хятадын зүүн хэсэгт хурдны замын хонгилд тээврийн хэрэгсэлд гал гарсны улмаас 26 хүн амиа алдсан гэж олон улсын хэвлэлүүд мэдээллээ. Энэ нь сүүлийн жилүүдэд гарсан хамгийн олон хүний аминд хүрсэн замын хонгилын ослуудын нэг болж байна.\nГалын шалтгаан болон ослын нарийвчилсан нөхцөл байдлыг орон нутгийн эрх баригчид шалгаж байна. Аврах багууд ослын газарт ажиллаж, шархадсан хүмүүст эмнэлгийн тусламж үзүүлжээ.\nХонгил дахь гал түймэр нь утаа хурдан тархдаг, аврах ажиллагаа явуулахад хүндрэлтэй байдаг тул онцгой аюултайд тооцогддог. Мэргэжилтнүүд хонгилын аюулгүй байдлын стандарт, агааржуулалт, гал илрүүлэх системийг тогтмол шалгах шаардлагатайг онцолдог.\nХятад улс хурдны замын сүлжээгээ эрчимтэй өргөжүүлж байгаа бөгөөд урт хонгилуудын аюулгүй байдлын асуудал олон нийтийн анхаарлын төвд байдаг.", "textEn": "A vehicle fire in a highway tunnel in eastern China has killed 26 people, international media reported. It is one of the deadliest road tunnel incidents in recent years.\nLocal authorities are investigating the cause of the fire and the detailed circumstances of the accident. Rescue teams worked at the scene and provided medical assistance to the injured.\nTunnel fires are considered especially dangerous because smoke spreads quickly and rescue operations are difficult. Specialists stress the need to regularly check tunnel safety standards, ventilation and fire detection systems.\nChina has been rapidly expanding its expressway network, and the safety of its long tunnels is a matter of public attention.", "time": "4 цаг", "timeEn": "4 hours", "title": "Хятадын хурдны замын хонгилд гал гарч, 26 хүн амиа алдлаа", "titleEn": "Twenty-six killed in highway tunnel fire in eastern China"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Grand%20Kremlin%20Palace%20at%20winter%20night.jpg?width=760", "text": "Оросын цөмийн төвд сум, тэсрэх бодистой холбоотой осол гарч, таван хүн амиа алдсан гэж тус улсын эрх баригчид мэдээллээ. Ослын нарийвчилсан нөхцөл байдлыг шалгаж байгаа бөгөөд цацрагийн аюул учирсан эсэх талаар мэдээлэл хязгаарлагдмал байна.\nЦөмийн байгууламж дахь аливаа осол нь аюулгүй байдлын өндөр стандартын улмаас олон улсын анхаарлыг татдаг. Ийм төвүүдэд тэсрэх бодис, тусгай материалтай ажиллахдаа хатуу журам мөрддөг.\nАлбаныхан ослын газарт шалгалт хийж, амиа алдагсдын ар гэрт дэмжлэг үзүүлэх арга хэмжээ авч байгаагаа мэдэгдсэн байна. Ослын шалтгааны талаарх дүгнэлтийг шалгалтын дараа танилцуулах юм.\nХөрш орнууд болон олон улсын байгууллагууд нөхцөл байдлыг анхааралтай ажиглаж байгаа бөгөөд цацрагийн түвшний талаарх мэдээллийг хүлээж байна.", "textEn": "Five people have died in an accident involving munitions at a Russian nuclear centre, the country's officials said. The detailed circumstances are being investigated, and information on whether any radiation risk arose is limited.\nAny incident at a nuclear facility draws international attention because of the high safety standards involved. Such centres follow strict procedures when handling explosives and special materials.\nOfficials said an inspection was under way at the site and that support measures were being taken for the families of the victims. Conclusions about the cause will be presented after the investigation.\nNeighbouring countries and international organisations are watching the situation closely and awaiting information on radiation levels.", "time": "5 цаг", "timeEn": "5 hours", "title": "Оросын цөмийн төвд дэлбэрэлт болж, таван хүн амиа алджээ", "titleEn": "Five dead in explosives accident at Russian nuclear centre, officials say"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20White%20House%2C%20Washington%2C%20D.C.%20USA2.jpg?width=760", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп Нэгдсэн Үндэстний Байгууллага дахь элчин сайд Майк Уолцыг Цагаан ордны хэвлэлийн нарийн бичгийн даргаар томилсон гэж мэдээллээ. Уолц шинэ албандаа 2027 оны нэгдүгээр сарын 1-нээс орох юм.\nУолц томилгооны дараа НҮБ-д хийх ажил их байгаа талаар байр сууриа илэрхийлсэн байна. Тэрээр өмнө нь Конгрессын гишүүнээр ажиллаж байсан бөгөөд үндэсний аюулгүй байдлын асуудлаарх туршлагатай улстөрч юм.\nХэвлэлийн нарийн бичгийн дарга нь Ерөнхийлөгчийн засаг захиргааны байр суурийг олон нийт, хэвлэл мэдээлэлд хүргэх гол үүрэгтэй албан тушаал бөгөөд өдөр тутмын хэвлэлийн бага хурал тэргүүлдэг.\nЭнэ томилгоо нь Трампын засаг захиргааны боловсон хүчний ээлжит өөрчлөлт болж байгаа бөгөөд олон улсын тавцанд АНУ-ын төлөөллийн бүтцэд мөн нөлөөлөх юм.", "textEn": "US President Donald Trump has named his ambassador to the United Nations, Mike Waltz, as the next White House press secretary. Waltz is to take up the new post from January 1, 2027.\nAfter the appointment, Waltz said there was plenty of work to do at the UN. He previously served as a member of Congress and is a politician with experience in national security matters.\nThe press secretary is the official chiefly responsible for conveying the administration's positions to the public and the media, and leads the daily press briefings.\nThe appointment is the latest personnel change in the Trump administration and will also affect the structure of US representation on the international stage.", "time": "5 цаг", "timeEn": "5 hours", "title": "Трамп НҮБ дэх элчин сайд Майк Уолцыг Цагаан ордны хэвлэлийн нарийн бичгийн даргаар томиллоо", "titleEn": "Trump names UN ambassador Mike Waltz as White House press secretary"},
  {"cat": "sport", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A%20judo%20competition%20%28FL61746630%29.jpg?width=760", "text": "Дэлхийн шилдэг багуудын аварга шалгаруулах жүдо бөхийн тэмцээн эхэлсэн тухай мэдээллээ. Тэмцээнд жүдогийн тэргүүлэх орнуудын багууд оролцож, жин тус бүрийн шилдэг бөхчүүд өрсөлдөж байна.\nБагийн тэмцээн нь жүдогийн хувьд онцгой сонирхолтой төрөл бөгөөд тамирчин бүрийн барилдаан багийн нийлбэр дүнд шууд нөлөөлдөг. Тиймээс тактик, бүрэлдэхүүний сонголт нь амжилтад чухал үүрэгтэй байдаг.\nМонголын жүдочид олон улсын тавцанд тогтмол амжилт үзүүлдэг бөгөөд жүдо нь манай улсын хамгийн амжилттай олимпын спортуудын нэг юм. Тиймээс ийм тэмцээнийг дотоодын үзэгчид онцгой сонирхон дагадаг.\nТэмцээний явц, дүнг цаашид тодруулж мэдээлэх бөгөөд медальт байрууд тэмцээний төгсгөлд тодорхой болно.", "textEn": "A judo championship for the world's top teams has got under way, according to reports. Teams from the leading judo nations are taking part, with the best judokas in each weight category competing.\nTeam competition is a particularly engaging format in judo, because each athlete's bout directly affects the team's overall result. Tactics and team selection therefore play an important role in success.\nMongolian judokas regularly achieve success internationally, and judo is one of the country's most successful Olympic sports. Domestic audiences therefore follow such tournaments with particular interest.\nThe progress and results of the tournament will be reported as they become clear, with the medal places decided at its conclusion.", "time": "2 цаг", "timeEn": "2 hours", "title": "Дэлхийн шилдэг багуудын аварга шалгаруулах жүдо бөхийн тэмцээн эхэллээ", "titleEn": "World top teams judo championship gets under way"},
  {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Thailand%20women%27s%20national%20volleyball%20team%20at%202025%20Korea%E2%80%93Thailand%20Pro%20Volleyball%20All-Star%20Super%20Match%2002.jpg?width=760", "text": "Монголын волейболчдын залгамж халааг бэлтгэх зорилготой оюутны үндэсний лигийн тэмцээн эхэллээ. Тэмцээнд их, дээд сургуулиудын багууд оролцож, залуу тамирчид туршлага хуримтлуулах боломж бүрдэж байна.\nОюутны лиг нь шигшээ багийн ирээдүйн бүрэлдэхүүнийг бүрдүүлэх чухал шат бөгөөд эндээс шалгарсан тамирчид үндэсний шигшээд дуудагдах боломжтой. Тогтмол тэмцээний хуваарь нь залуусын ур чадварыг системтэй хөгжүүлэхэд тусалдаг.\nВолейбол нь Монголд сонирхогчдын хүрээ өргөнтэй спортын нэг бөгөөд оюутан, залуусын дунд түгээмэл тоглогддог. Лигийн тэмцээн нь үзэгчдийн сонирхлыг ч мөн татаж байна.\nТэмцээний хуваарь болон багуудын бүрэлдэхүүний талаарх дэлгэрэнгүй мэдээллийг холбооноос танилцуулж байгаа бөгөөд улирлын турш тоглолтууд үргэлжлэх юм.", "textEn": "A student national league aimed at preparing the next generation of Mongolian volleyball players has begun. University teams are taking part, giving young athletes the chance to gain experience.\nThe student league is an important stage in forming the future national team, and standout players can earn a call-up to the national squad. A regular competition schedule helps develop young players' skills systematically.\nVolleyball is one of the sports with a wide following in Mongolia and is widely played among students and young people. The league matches are also drawing spectator interest.\nThe federation is publishing details of the schedule and team rosters, and matches will continue throughout the season.", "time": "4 цаг", "timeEn": "4 hours", "title": "Монголын волейболчдын залгамж халааг бэлтгэх оюутны үндэсний лиг эхэллээ", "titleEn": "Student national league begins to prepare the next generation of Mongolian volleyball players"},
  {"cat": "soyol", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "text": "Нэгдсэн Үндэстний Байгууллагын Боловсрол, шинжлэх ухаан, соёлын байгууллага буюу ЮНЕСКО уламжлалт эсгий урлалыг биет бус соёлын өвийн жагсаалтад бүртгэсэн тухай мэдээллээ. Эсгий нь нүүдлийн соёлын салшгүй хэсэг бөгөөд гэрийн бүрээсээс эхлээд хувцас, ахуйн эдлэлд өргөн хэрэглэгддэг.\nЭсгий хийх уламжлал нь хонины ноосыг боловсруулж, ус, даралтаар нягтруулах эртний арга технологид суурилдаг бөгөөд үеэс үед дамжин ирсэн мэдлэг, ур чадварыг агуулдаг. Энэ мэдлэг нь гол төлөв гэр бүл, орон нутгийн хүрээнд уламжлагддаг.\nЮНЕСКО-гийн бүртгэл нь уг өвийг олон улсад таниулах, хамгаалах, залуу үед уламжлуулах ажилд дэмжлэг болох ач холбогдолтой. Монголын хэд хэдэн соёлын өв өмнө нь уг жагсаалтад бүртгэгдэж байсан.\nСоёлын өвийг хамгаалах нь зөвхөн өнгөрснийг хадгалах бус, орон нутгийн иргэдийн орлого, аялал жуулчлалын бүтээгдэхүүн хөгжүүлэх боломж ч болдог гэж мэргэжилтнүүд онцолдог.", "textEn": "UNESCO, the United Nations Educational, Scientific and Cultural Organization, has added traditional felt making to its Intangible Cultural Heritage list, according to reports. Felt is an inseparable part of nomadic culture, used widely from ger coverings to clothing and household items.\nThe felt-making tradition rests on an ancient technique of processing sheep's wool and compacting it with water and pressure, and embodies knowledge and skills passed down through generations. This knowledge is transmitted mainly within families and local communities.\nUNESCO listing helps raise international awareness of the heritage and supports efforts to protect it and pass it on to younger generations. Several Mongolian cultural heritage elements have previously been inscribed on the list.\nSpecialists note that safeguarding cultural heritage is not only about preserving the past: it can also support local incomes and the development of tourism products.", "time": "6 цаг", "timeEn": "6 hours", "title": "ЮНЕСКО уламжлалт эсгий урлалыг биет бус соёлын өвд бүртгэлээ", "titleEn": "UNESCO adds traditional felt making to Intangible Cultural Heritage list"},
  {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ancient%20Egypt%20Textiles%20%2827733121984%29.jpg?width=760", "text": "Хоёр мянган жилийн настай ховор нэхмэл эдлэлүүд үзэсгэлэнд дэлгэгдсэн тухай МОНЦАМЭ мэдээллээ. Ийм эртний органик эдлэл өнөөг хүртэл хадгалагдан үлдэх нь ховор тохиолдол бөгөөд судлаачдын хувьд онцгой ач холбогдолтой юм.\nНэхмэл эдлэлээр дамжуулан тухайн үеийн хүмүүсийн хувцаслалт, гар урлалын түвшин, худалдаа, соёлын харилцааны талаар мэдээлэл авах боломжтой. Шил, өнгө, нэхэх арга зэрэг нь технологийн хөгжлийн түвшнийг харуулдаг.\nҮзэсгэлэн нь олон нийтэд түүхэн өвийг ойроос танилцах боломж олгож байгаа бөгөөд соёлын өвийг хамгаалахын ач холбогдлыг сануулж байна. Музейн үзэсгэлэн нь боловсролын чухал хэрэгсэл болдог.\nЭртний эд өлгийн хадгалалт нь температур, чийгшлийн нарийн хяналт шаарддаг бөгөөд мэргэжилтнүүд тэдгээрийг гэмтээхгүйгээр олон нийтэд хүргэх арга замыг байнга эрэлхийлдэг.", "textEn": "Rare textiles dating back 2,000 years have gone on display, MONTSAME reports. The survival of such ancient organic artefacts to the present day is rare, making them of particular importance to researchers.\nThrough textiles it is possible to learn about the clothing, craftsmanship, trade and cultural contacts of the people of that era. Fibres, colours and weaving methods reveal the level of technological development.\nThe exhibition gives the public a chance to see historical heritage up close and is a reminder of the importance of protecting cultural heritage. Museum exhibitions serve as an important educational tool.\nPreserving ancient artefacts requires precise control of temperature and humidity, and specialists are constantly seeking ways to present them to the public without causing damage.", "time": "6 цаг", "timeEn": "6 hours", "title": "Хоёр мянган жилийн настай ховор нэхмэл эдлэлүүд дэлгэгдлээ", "titleEn": "Rare 2,000-year-old textiles go on display"},
  {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Cyber%20Security%20at%20MoD%20MOD%2045156131.jpg?width=760", "text": "Хятадтай холбогдсон гэх хакерууд хиймэл оюун ухааны хэрэгслийг ашиглан АНУ-ын төрийн агентлагуудын системд нэвтэрсэн тухай Reuters агентлагийн мэдээллийг олон улсын хэвлэлүүд дамжууллаа. Энэ нь хиймэл оюуныг кибер халдлагад ашиглах хандлага нэмэгдэж байгааг харуулж байна.\nХиймэл оюун нь халдлагын хурд, цар хүрээг нэмэгдүүлэх боломжтой бөгөөд уламжлалт хамгаалалтын аргаар илрүүлэхэд хүндрэл учруулдаг гэж кибер аюулгүй байдлын мэргэжилтнүүд анхааруулдаг. Нөгөө талаас хиймэл оюуныг хамгаалалтад ч мөн ашиглах боломжтой.\nТөрийн байгууллагуудын мэдээллийн аюулгүй байдал нь үндэсний аюулгүй байдлын чухал хэсэг бөгөөд ийм халдлагын дараа системээ шалгах, хамгаалалтаа чангатгах арга хэмжээ авдаг.\nХиймэл оюуны аюулгүй байдлын асуудал нь олон улсын түвшинд хэлэлцэгдэж байгаа гол сэдвүүдийн нэг бөгөөд түүнийг хүний хяналтад байлгах шаардлагатайг мэргэжилтнүүд онцолсоор байна.", "textEn": "Hackers said to be linked to China used artificial intelligence tools to breach the systems of US government agencies, according to a Reuters report carried by international media. It highlights a growing trend of AI being used in cyberattacks.\nCybersecurity specialists warn that AI can increase the speed and scale of attacks and make them harder to detect with traditional defences. On the other hand, AI can also be used for protection.\nThe information security of government institutions is an important part of national security, and after such attacks agencies review their systems and tighten their defences.\nAI safety is one of the main topics under discussion internationally, and specialists continue to stress the need to keep it under human control.", "time": "5 цаг", "timeEn": "5 hours", "title": "Хятадын хакерууд хиймэл оюун ашиглан АНУ-ын агентлагуудад нэвтэрсэн гэж мэдээллээ", "titleEn": "'China' hackers used AI to breach US agencies, report says"},
  {"cat": "oronnutag", "id": 18, "region": "khovd", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shijigt%20canyon%2001.jpg?width=760", "text": "Ховд аймаг усны нөөцийг хамгаалахад 850 сая төгрөг зарцуулахаар болсон тухай МОНЦАМЭ мэдээллээ. Усны нөөцийн хамгаалалт нь баруун бүсийн хуурай уур амьсгалтай нөхцөлд онцгой ач холбогдолтой асуудал юм.\nХовд аймаг нь Хар-Ус нуур, Ховд гол зэрэг чухал усны сантай бөгөөд тэдгээрийг хамгаалах нь экосистем болон орон нутгийн иргэдийн амьжиргаанд шууд нөлөөлдөг. Мал аж ахуй, газар тариалан нь усны хангамжаас ихээхэн хамаардаг.\nАймгийн хэмжээнд байгаль орчны хяналт, хамгаалалтын чиглэлээр байцаагчдыг сургах ажил ч мөн хийгдэж байгаа бөгөөд усны нөөцийн хяналт нь түүний нэг хэсэг юм. Хяналтыг сайжруулснаар хууль бус ашиглалтыг бууруулах боломжтой.\nУсны нөөцийг хамгаалах хөрөнгө оруулалт нь урт хугацаанд бүс нутгийн тогтвортой хөгжлийг дэмжих ач холбогдолтой гэж орон нутгийн удирдлага үзэж байна.", "textEn": "Khovd Province will spend MNT 850 million on protecting water resources, MONTSAME reports. Protecting water resources is a matter of particular importance in the dry climate of the western region.\nKhovd Province has important water bodies such as Khar-Us Lake and the Khovd River, and protecting them directly affects the ecosystem and local livelihoods. Livestock farming and crop growing depend heavily on water supply.\nTraining for environmental inspectors is also under way in the province, and water resource monitoring is part of that work. Better monitoring can reduce illegal use.\nLocal authorities say investment in water protection is important for supporting the region's sustainable development over the long term.", "time": "7 цаг", "timeEn": "7 hours", "title": "ХОВД: Усны нөөцийг хамгаалахад 850 сая төгрөг зарцуулна", "titleEn": "KHOVD: MNT 850 million allocated for water resource protection"},
  {"cat": "oronnutag", "id": 19, "region": "dornogovi", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/British%20Red%20Cross%20%28BRC%29%20Rapid%20Response%20Vehicle%20%28RRV%29%20Ambulance%201.jpg?width=760", "text": "Дорноговь аймгийн хоёр сум бүрэн тоноглогдсон түргэн тусламжийн машин хүлээн авсан тухай МОНЦАМЭ мэдээллээ. Шинэ машинууд нь хөдөөгийн иргэдэд эмнэлгийн яаралтай тусламжийг цаг алдалгүй хүргэх боломжийг нэмэгдүүлэх юм.\nАлслагдсан сумдад түргэн тусламжийн тээврийн хэрэгслийн бэлэн байдал нь хүний амь аврах чухал хүчин зүйл болдог. Замын нөхцөл хүнд, зай хол байдаг тул найдвартай, тоноглогдсон машин зайлшгүй шаардлагатай.\nСүүлийн жилүүдэд хөдөөгийн эрүүл мэндийн тусламжийг сайжруулах чиглэлээр тоног төхөөрөмж, тээврийн хэрэгслийг шинэчлэх ажил шат дараатай хийгдэж байгаа. Энэ нь орон нутгийн эмнэлгийн ажилтнуудын ажлын нөхцөлийг ч мөн сайжруулдаг.\nШинэ түргэн тусламжийн машинуудыг хүлээлгэн өгөх нь сумдын эрүүл мэндийн үйлчилгээний чадавхыг бэхжүүлэх алхам болж байна.", "textEn": "Two soums in Dornogovi Province have received fully equipped ambulances, MONTSAME reports. The new vehicles will improve the ability to deliver emergency medical care to rural residents without delay.\nThe availability of ambulance transport in remote soums is a vital factor in saving lives. With difficult road conditions and long distances, reliable, well-equipped vehicles are essential.\nIn recent years, equipment and vehicles for rural healthcare have been renewed step by step. This also improves working conditions for local medical staff.\nHanding over the new ambulances is a step toward strengthening the healthcare capacity of the soums.", "time": "7 цаг", "timeEn": "7 hours", "title": "ДОРНОГОВЬ: Хоёр сум бүрэн тоноглогдсон түргэн тусламжийн машинтай боллоо", "titleEn": "DORNOGOVI: Two soums receive fully equipped ambulances"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-06", "items": [{"code": "USD", "mnt": 3613.08, "chg": 0}, {"code": "EUR", "mnt": 3903.39, "chg": 0}, {"code": "JPY", "mnt": 22.45, "chg": 0}, {"code": "CNY", "mnt": 541.59, "chg": 0}, {"code": "KRW", "mnt": 2.73, "chg": 0}, {"code": "RUB", "mnt": 43.43, "chg": 0}, {"code": "GBP", "mnt": 4675.14, "chg": 0}]};
let WEATHER = [
  {"city": "Улаанбаатар", "cityEn": "Ulaanbaatar", "lat": 47.9212, "lon": 106.9186, "tz": "Asia/Ulaanbaatar", "temp": -26, "code": 0},
  {"city": "Токио", "cityEn": "Tokyo", "lat": 35.6762, "lon": 139.6503, "tz": "Asia/Tokyo", "temp": 9, "code": 3},
  {"city": "Сөүл", "cityEn": "Seoul", "lat": 37.5665, "lon": 126.978, "tz": "Asia/Seoul", "temp": 9, "code": 3},
  {"city": "Бээжин", "cityEn": "Beijing", "lat": 39.9042, "lon": 116.4074, "tz": "Asia/Shanghai", "temp": 3, "code": 3},
  {"city": "Москва", "cityEn": "Moscow", "lat": 55.7558, "lon": 37.6173, "tz": "Europe/Moscow", "temp": -7, "code": 3}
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
