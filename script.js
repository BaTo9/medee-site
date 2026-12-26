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

// ===== Бодит мэдээнүүд (2026-12-26) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788752202%29.jpg?width=1000", "title": "УИХ 50 гаруй хуульд нэмэлт, өөрчлөлт оруулах төслүүдийг эцэслэн баталлаа", "titleEn": "Parliament gives final approval to amendments to more than 50 laws", "time": "30 мин", "timeEn": "30 min", "text": "Улсын Их Хурлын намрын ээлжит чуулганы арванхоёрдугаар сарын 25-ны нэгдсэн хуралдаан Төрийн ордонд болж, нийт 50 гаруй хуульд нэмэлт, өөрчлөлт оруулах хуулийн төслүүдийг эцэслэн баталлаа. Хуралдаан 126 гишүүнээс 65 нь оролцож, 51.6 хувийн ирцтэй эхэлсэн бөгөөд энэ өдөр 25 асуудал буюу 50 хууль, тогтоолын төслийг хэлэлцэж шийдвэрлэхээр товлосон байв.\n\nЭцэслэн батлах санал хураалтад Иргэний хэрэг шүүхэд хянан шийдвэрлэх тухай хуульд нэмэлт, өөрчлөлт оруулах тухай, Нийгмийн халамжийн тухай хуулийн шинэчилсэн найруулга, Үл хөдлөх хөрөнгийн албан татварын тухай хуульд нэмэлт, өөрчлөлт оруулах тухай болон Нийтээр тэмдэглэх баярын болон тэмдэглэлт өдрүүдийн тухай хуульд нэмэлт, өөрчлөлт оруулах тухай төслүүд багтсан байна. Нийгмийн халамжийн шинэчилсэн найруулгад ажил эрхлэх эрмэлзэлгүй залуусыг хөдөлмөр эрхлэлтийн чиглүүлэгч буюу коүчтэй болгох агуулга орсон нь онцлог болжээ.\n\nМөн өдөр чуулганаар Оюу толгой ордоос 2027 онд Монголын талд ногдох үр өгөөжийг иргэдэд хүртээх тухай хуулийн төслийн анхны хэлэлцүүлгийг үргэлжлүүлж, зарчмын зөрүүтэй зургаан саналаар санал хурааж, төслийг эцсийн хэлэлцүүлэгт бэлтгүүлэхээр Эдийн засгийн байнгын хороонд шилжүүллээ.\n\nХуралдаанаар Хүний эрхийн Үндэсний Комиссын гишүүнээр томилох, гишүүнээс чөлөөлөх тухай тогтоолыг баталж, Санхүүгийн зохицуулах хорооны даргыг нөхөн томилох асуудлыг мөн шийдвэрлэсэн байна. Ийнхүү оны төгсгөлийн чуулган хуулийн багц шинэчлэлээр ачаалалтай үргэлжилж байна.", "textEn": "The plenary sitting of the autumn session of the State Great Khural on December 25 gave final approval to draft amendments to more than 50 laws. The sitting opened with 65 of 126 members present, a 51.6 percent attendance, and was scheduled to consider 25 items covering 50 draft laws and resolutions.\n\nThe final votes included amendments to the law on civil procedure, the revised Law on Social Welfare, amendments to the immovable property tax law and amendments to the law on public holidays and observances. The revised welfare law notably includes a provision to assign employment coaches to young people who are not motivated to work.\n\nThe chamber also continued the first reading of the bill on passing to citizens the benefits due to Mongolia in 2027 from the Oyu Tolgoi deposit, voted on six proposals of principle, and sent the bill to the Standing Committee on Economics to prepare its final reading.\n\nLawmakers also adopted a resolution appointing and releasing members of the National Human Rights Commission and filled the vacant post of chair of the Financial Regulatory Commission. The year-end session thus continued at a heavy pace with a package of legal reforms."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=760", "title": "Санхүүгийн зохицуулах хорооны даргаар Ж.Эрхэмбаатарыг томиллоо", "titleEn": "J. Erkhembaatar appointed chair of the Financial Regulatory Commission", "time": "25 мин", "timeEn": "25 min", "text": "Улсын Их Хурлын чуулганы нэгдсэн хуралдаанаар Санхүүгийн зохицуулах хорооны даргыг нөхөн томилох асуудлыг хэлэлцэж, Жаргалцэнгэлийн Эрхэмбаатарыг томилохыг санал хураалтад оролцсон гишүүдийн 62 хувь нь дэмжлээ. Нэр дэвшигчээс гишүүд өмнөх өдрийн хуралдаанаар асуулт асууж, хариулт авсан юм.\n\nСанхүүгийн зохицуулах хороо нь банкнаас бусад санхүүгийн зах зээл, даатгал, үнэт цаас, бичил санхүүгийн салбарын зохицуулалт, хяналтыг хариуцдаг гол байгууллага тул түүний удирдлагын томилгоо зах зээлийн оролцогчдын анхаарлыг татдаг.\n\nТомилгоотой хамт УИХ Хүний эрхийн Үндэсний Комиссын гишүүнээр томилох, гишүүнээс чөлөөлөх тухай тогтоолыг баталсан байна. Эдгээр шийдвэр нь чуулганы энэ өдрийн хэлэлцсэн олон асуудлын нэг хэсэг байв.", "textEn": "Parliament has appointed Jargaltsengel Erkhembaatar as chair of the Financial Regulatory Commission, with 62 percent of voting members supporting the appointment. Members had questioned the candidate at the previous day's sitting.\n\nThe Financial Regulatory Commission is the main body responsible for regulating and supervising non-bank financial markets, insurance, securities and microfinance, so its leadership appointment draws close attention from market participants.\n\nAlongside the appointment, parliament adopted a resolution on appointing and releasing members of the National Human Rights Commission. The decisions formed part of a long agenda considered by the chamber that day."}, {"id": 3, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=760", "title": "Асуулгын цагаар Ерөнхий сайд инфляц 14 хувьд хүрснийг хүлээн зөвшөөрч, үнийн өсөлттэй тэмцэх бодлогоо танилцуулав", "titleEn": "At question time, PM acknowledges inflation at 14 percent and outlines anti-price-rise policy", "time": "20 мин", "timeEn": "20 min", "text": "Улсын Их Хурлын асуулгын цагт Ерөнхий сайд Н.Учрал гишүүдийн асуултад хариулж, инфляц болон хүнсний үнийн өсөлтийн асуудал хэлэлцүүлгийн гол сэдэв болов. Ардчилсан намын бүлгийн дарга Б.Түвшин нэгдүгээр сард инфляц 6.5 хувь байсан бол одоо 14 хувьд, хүнсний бүтээгдэхүүний үнийн өсөлт 19 хувьд хүрснийг хөндөж, Засгийн газар үнийн өсөлтийг хэрхэн хязгаарлахыг асуув.\n\nЕрөнхий сайд хариулахдаа экспорт өмнөх оны мөн үеэс 51 хувиар нэмэгдэж, эдийн засгийн өсөлт 7.2 хувьтай байгаа ч инфляц 14 хувьтай гарсныг хүлээн зөвшөөрч, төрийн өмчит уул уурхайн компаниудын нэг их наяд төгрөгийн цэвэр ашгийг төсвийн тодотголд тусгаж, ирэх жил 3.5 их наяд төгрөгийн татварыг хөнгөлөх, тэтгэвэр, тэтгэмж нэмэгдүүлэх бодлого баримталж байгаагаа танилцуулав.\n\nТэрээр мөн ургац хураалт дотоодын хэрэгцээг бүрэн хангах төлөвтэй, улаан буудай 120 мянган тонн, хүнсний ногоо 12 мянган тонныг нөөцөлсөн, ирэх жилээс малчид банкаар дамжуулан ченжийн тогтолцоогүй борлуулалт хийх боломж бүрдэнэ гэж мэдээллээ.\n\nГишүүд мөн гадаадын хөрөнгө оруулалт, багш нарын цалингийн нэмэгдэл, нийслэлийн агаарын бохирдол, халамжаас хөдөлмөрт шилжих бодлого зэрэг өргөн хүрээний асуудлыг хөндсөн байна.", "textEn": "During parliament's question time, Prime Minister N. Uchral answered members' questions, with inflation and food prices at the centre of debate. Democratic Party caucus leader B. Tuvshin noted that inflation had risen from 6.5 percent in January to 14 percent, with food price growth at 19 percent, and asked how the government would contain prices.\n\nThe prime minister acknowledged inflation at 14 percent while noting exports were up 51 percent year on year and economic growth stood at 7.2 percent. He said one trillion tugriks of net profit from state-owned mining companies would be reflected in a budget amendment, supporting plans to relieve 3.5 trillion tugriks in taxes next year and raise pensions and benefits.\n\nHe added that the harvest is expected to fully cover domestic needs, with 120,000 tonnes of wheat and 12,000 tonnes of vegetables stockpiled, and that from next year herders will be able to sell through banks without the middleman system.\n\nMembers also raised foreign investment, teachers' pay supplements, the capital's air pollution and the policy of moving from welfare to employment."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Zud%202.JPG?width=760", "title": "Завхан аймгийн Баянтэс суманд шөнөдөө -45 хэм хүрч, ихэнх нутгаар хүйтний эрч чангарлаа", "titleEn": "Temperature drops to -45 in Zavkhan's Bayantes as cold intensifies nationwide", "time": "18 мин", "timeEn": "18 min", "text": "Монгол орны ихэнх нутгаар өнгөрсөн шөнө агаарын температур өмнөх шөнөөс 4-20 хэмээр буурч эрс хүйтэрлээ. Дархадын хотгор, Завхан голын эх, Эг, Үүр, Туул, Тэрэлж, Халх голын хөндийгөөр 38-45 хэм, говийн бүс нутгийн өмнөд хэсгээр 21-27 хэм, бусад нутгаар 28-36 хэм хүйтэн хоножээ.\n\nХамгийн хүйтэн нь Завхан аймгийн Баянтэс суманд -45, Тэс суманд -44 хэм хүрсэн байна. Улаанбаатарт шөнөдөө Яармаг-Сонгины орчмоор 36-38, бусад хэсгээр 29-31 хэм хүйтэн байх төлөвтэйг цаг уурын байгууллага мэдээллээ.\n\nАрванхоёрдугаар сарын 26-30-нд ихэнх нутгаар салхитай, хүйтэн байх бөгөөд 26-ны өдөр Хөвсгөл, Сэлэнгэ, Хэнтий, Дорнодын зарим газраар бага зэрэг цас орж, явган шуурга шуурна. Салхи зарим газраар секундэд 12-14 метр хүрч ширүүсэх төлөвтэй байна.\n\nМалчид, иргэд, тээвэрчдийг хол замд гарахдаа дулаан хувцаслаж, тээврийн хэрэгслийн бэлэн байдлыг хангахыг анхааруулж байна. Арванхоёрдугаар сарын 27-ноос нутгийн баруун хэсгээр, цаашдаа ихэнх нутгаар өдөртөө хүйтний эрч бага зэрэг сулрах төлөвтэй байна.", "textEn": "Temperatures fell sharply across most of Mongolia overnight, dropping 4 to 20 degrees compared with the previous night. The Darkhad depression, the headwaters of the Zavkhan river and the Eg, Uur, Tuul, Terelj and Khalkh river valleys recorded 38 to 45 degrees below zero, the southern Gobi 21 to 27 below, and other areas 28 to 36 below.\n\nThe coldest reading was -45 in Bayantes soum of Zavkhan province, followed by -44 in Tes soum. In Ulaanbaatar, night temperatures were forecast at 36 to 38 below around Yarmag-Songino and 29 to 31 below elsewhere, the weather service said.\n\nFrom December 26 to 30 most areas will remain windy and cold, with light snow and ground blizzards in parts of Khuvsgul, Selenge, Khentii and Dornod on the 26th, and gusts of 12 to 14 metres per second in places.\n\nHerders, residents and drivers are advised to dress warmly and check vehicles before long journeys. Daytime cold is expected to ease slightly from December 27 in the west and later across most areas."}, {"id": 5, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016-03-16%20State%20Minister%20Addresses%20Mobile%20Phone%20Ceos%20Dhaka%20Biometric%20Sim%20Registration%20Meeting%20%28PID-0055381%29.jpg?width=760", "title": "Нэг өдөрт согтуугаар тээврийн хэрэгсэл жолоодсон 87 тохиолдол бүртгэгджээ", "titleEn": "87 drink-driving cases recorded in a single day", "time": "15 мин", "timeEn": "15 min", "text": "Цагдаагийн байгууллагын 102 тусгай дугаарт арванхоёрдугаар сарын 24-ний өдөр нийт 2,162 гомдол, мэдээлэл бүртгэгдсэн байна. Тэдгээрийн дотор согтуугаар тээврийн хэрэгсэл жолоодсон 87 тохиолдол илэрсэн нь баярын өдрүүдэд замын хөдөлгөөний аюулгүй байдлын эрсдэл өндөр хэвээр байгааг харуулж байна.\n\nШинэ жилийн баяр дөхсөн энэ өдрүүдэд архи, согтууруулах ундаа хэрэглэсэн үедээ жолоо барих явдал нэмэгдэх хандлагатай байдаг тул цагдаагийн байгууллага хяналт, шалгалтыг чангатгаж ажиллаж байна.\n\nИргэдийг согтууруулах ундаа хэрэглэсэн бол жолоо барихгүй байх, ойр дотнын хүнээ ийм үйлдэл гаргахаас сэргийлэх, шаардлагатай тохиолдолд такси болон жолооч дуудах үйлчилгээг ашиглахыг анхааруулж байна.\n\nЗамын хөдөлгөөнд оролцогч бүр дүрмээ баримталж, хурдаа тохируулан явах нь өөрийн болон бусдын амь нас, эрүүл мэндийг хамгаалах хамгийн энгийн арга юм.", "textEn": "A total of 2,162 complaints and reports were registered on the police 102 hotline on December 24. Among them were 87 cases of driving under the influence of alcohol, showing that road safety risks remain high during the holiday period.\n\nAs the New Year holidays approach, drink-driving tends to increase, and police say they are stepping up checks and patrols.\n\nResidents are urged not to drive after drinking, to stop relatives from doing so, and to use taxis or designated-driver services when needed.\n\nFollowing traffic rules and adjusting speed to conditions remains the simplest way for every road user to protect their own and others' lives and health."}, {"id": 6, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2022.JPG?width=760", "title": "Оюу толгойн 2027 оны үр өгөөжийг иргэдэд хүртээх төслийг эцсийн хэлэлцүүлэгт шилжүүллээ", "titleEn": "Oyu Tolgoi 2027 benefit-sharing bill sent to final reading", "time": "22 мин", "timeEn": "22 min", "text": "Засгийн газраас өргөн мэдүүлсэн Оюу толгой ордоос 2027 онд Монголын талд ногдох үр өгөөжийг иргэдэд хүртээх тухай хуулийн төслийн анхны хэлэлцүүлгийг УИХ хийж, зарчмын зөрүүтэй зургаан саналаар санал хураан, төслийг эцсийн хэлэлцүүлэгт бэлтгүүлэхээр Эдийн засгийн байнгын хороонд шилжүүллээ.\n\nТөсөл нь тус ордоос Монголын талд ногдох үр өгөөжийг иргэдэд хэрхэн хүртээх зохицуулалтыг тодорхой болгох зорилготой бөгөөд хэлэлцүүлгийн явцад гишүүд саналаа нэгбүрчлэн танилцуулж шийдвэрлүүлсэн байна.\n\nҮүнээс гадна Ерөнхий сайд асуулгын цагт төрийн өмчит уул уурхайн компаниуд нэг их наядын цэвэр ашгийг төсвийн тодотголд тусгасан, экспорт өмнөх оны мөн үеэс 51 хувиар өссөн талаар мэдээлсэн нь уул уурхайн орлого эдийн засгийн өсөлтөд гол нөлөө үзүүлж байгааг харуулж байна.\n\nЭцсийн хэлэлцүүлгийн дараа төсөл батлагдвал үр өгөөж хүртээх хэлбэр, хугацаа болон хамрах хүрээ тодорхой болох юм.", "textEn": "Parliament held the first reading of the government-submitted bill on passing to citizens the benefits due to Mongolia in 2027 from the Oyu Tolgoi deposit, voted on six proposals of principle, and sent the bill to the Standing Committee on Economics to prepare its final reading.\n\nThe bill aims to clarify how the benefits accruing to the Mongolian side from the deposit will be shared with citizens, and members presented and decided each proposal individually during the debate.\n\nSeparately, at question time the prime minister said state-owned mining companies had reflected one trillion tugriks of net profit in a budget amendment and that exports were up 51 percent year on year, underlining mining revenue's central role in economic growth.\n\nIf adopted after the final reading, the form, timing and coverage of the benefit-sharing will become clear."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "Цахилгаан тээврийн хэрэгслийг онцгой албан татвараас 2030 он хүртэл чөлөөлөхөөр болжээ", "titleEn": "Electric vehicles to be exempt from excise tax until 2030", "time": "16 мин", "timeEn": "16 min", "text": "Засгийн газар цахилгаан тээврийн хэрэгслийг онцгой албан татвараас 2030 он хүртэл чөлөөлөх шийдвэр гаргасан талаар МОНЦАМЭ агентлагийн мэдээний жагсаалтад дурдагджээ. Энэ нь агаарын бохирдлыг бууруулах, ногоон тээврийг дэмжих бодлогын нэг хэсэг гэж үзэж байна.\n\nУлаанбаатар хотын агаарын бохирдол, түгжрэлийн асуудал өвлийн улиралд хурцаддаг бөгөөд цахилгаан автомашины хэрэглээг нэмэгдүүлэх нь түлшний хэрэглээ болон утааг бууруулахад хувь нэмэр оруулах боломжтой.\n\nГэхдээ цэнэглэх дэд бүтэц, үнэ болон өвлийн хүйтэнд зайны багтаамж буурах зэрэг бодит сорилтууд хэвээр байгаа тул татварын хөнгөлөлт дангаараа хангалтгүй, дэд бүтцийн бодлого хамт явах шаардлагатайг мэргэжилтнүүд онцолдог.\n\nШийдвэрийн дэлгэрэнгүй нөхцөл, хамрах тээврийн хэрэгслийн төрөл албан ёсны бичвэр гарсны дараа тодорхой болно.", "textEn": "The government has decided to exempt electric vehicles from excise tax until 2030, according to MONTSAME's news listing. The move is seen as part of policies to cut air pollution and support green transport.\n\nAir pollution and congestion in Ulaanbaatar worsen in winter, and wider use of electric cars could help reduce fuel consumption and emissions.\n\nCharging infrastructure, prices and reduced battery range in severe cold remain real challenges, however, so experts note that a tax break alone is not enough and must be paired with infrastructure policy.\n\nDetailed conditions and the vehicle categories covered will become clear once the official text is published."}, {"id": 8, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-9014%20Kyiv%20Sofia%202%20RB%2024.jpg?width=760", "title": "Зул сарын гал зогсоох хугацаа дуусах дөхөж, Украин, Орос хоёр тал зөрчил гаргаснаа харилцан мэдээлэв", "titleEn": "Christmas truce nears end as Ukraine and Russia trade violation claims", "time": "28 мин", "timeEn": "28 min", "text": "Украин, Оросын хоорондын 48 цагийн Зул сарын гал зогсоох тохиролцооны хугацаа баасан гарагт дуусах дөхөж, хоёр тал зөрчил гаргаснаа харилцан мэдээлэв. Том хэмжээний довтолгоо зогссон ч Донецк мужид Оросын довтолгоонд хоёр хүн амиа алдсан гэж бүс нутгийн захирагч Вадим Филашкин мэдээлж, Словянск болон Малотаранивкад иргэд өртсөн, өөр зургаан хүн шархадсан гэв.\n\nУкраины армийн жанжин штаб сүүлийн 24 цагт 101 удаагийн байлдааны мөргөлдөөн бүртгэгдэж, Орос 4,033 камиказе дрон ашиглаж, суурин болон цэргийн байрлалд 665 удаа довтолсон гэж мэдээлсэн бол Оросын Батлан хамгаалах яам Украины талаас гал зогсоох тохиролцоог 3,556 удаа зөрчсөн гэж мэдэгдэв.\n\nЕрөнхийлөгч Владимир Путин гал зогсоох тохиролцоог ерөнхийд нь сахиж байгаа, их бууны болон пуужингийн томоохон цохилт гүн нутагт хийгдээгүй гэж хэлсэн бол Ерөнхийлөгч Володимир Зеленский АНУ-д зуучилсан тохиролцоонд талархаж, Европын удирдагчидтай хамт гал зогсоолтыг нэгдүгээр сарын 7 хүртэл тасралтгүй үргэлжлүүлэхийг уриалсан байна.\n\nГэвч Кремлийн төлөөлөгч Дмитрий Песков баасан гарагт сунгах талаар тодорхой санал хүлээж аваагүй, ийм нарийн асуудлыг хэвлэлээр хэлэлцэх боломжгүй гэж мэдэгдсэнээр сунгагдах эсэх нь тодорхойгүй үлдлээ. Энэ нь баярын үеийн гурван удаагийн түр гал зогсоолтын эхнийх нь бөгөөд дараагийнх нь шинэ жил болон Зул сарын баяраар төлөвлөгдсөн байна.", "textEn": "The 48-hour Christmas truce between Ukraine and Russia neared its end on Friday, with both sides reporting violations. Large-scale attacks had paused, but a regional governor, Vadym Filashkin, said Russian attacks killed two residents of Donetsk region in Sloviansk and Malotaranivka and wounded six others.\n\nUkraine's general staff said 101 combat clashes were recorded in the past 24 hours, with Russia deploying 4,033 kamikaze drones and conducting 665 attacks on settlements and troop positions, while Russia's defence ministry claimed 3,556 ceasefire breaches by the Ukrainian side.\n\nPresident Vladimir Putin said the ceasefire was being observed on the whole, with no major artillery, missile or air strikes deep into either country. President Volodymyr Zelensky thanked the United States for brokering the deal and, with European leaders, called for the truce to be extended uninterrupted until January 7.\n\nKremlin spokesman Dmitry Peskov said on Friday, however, that no concrete extension proposals had been received and such complex topics could not be discussed via the media, leaving any extension uncertain. This was the first of three planned holiday pauses, with further truces scheduled for New Year and Orthodox Christmas."}, {"id": 9, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/European%20Parliament%20Library%20-%20Brussels%20Reading%20Room%209.jpg?width=760", "title": "Пап XIV Лео Зул сарын илгээлтдээ Украин, Газа, Суданы хүүхдүүдийн зовлонг дурдаж, хиймэл оюуны сэрэмжлүүлэг өгөв", "titleEn": "Pope Leo XIV laments suffering of children in Ukraine, Gaza and Sudan, warns on AI in Christmas message", "time": "24 мин", "timeEn": "24 min", "text": "Пап XIV Лео уламжлалт Зул сарын «Urbi et Orbi» илгээлтдээ дэлхийн ухамсрыг сэрээхийг уриалж, Украин, Газа болон Суданы хүүхдүүдийн зовлон, хүмүүнлэгийн тусламж хүрэлцээгүй байгааг харамсан дурдлаа. Гэгээн Петрийн талбайд цугласан 25,000 орчим сүсэгтэнд хандан тэрээр энгийн иргэдийн хохирол болон олон улсын хуулийн зөрчлийг шүүмжилсэн байна.\n\nИлгээлтийнхээ өмнөх ёслолын үеэр тэрээр хиймэл оюуны сорилтыг «улам бүр нарийн төвөгтэй, яаралтай» болж байгааг онцолж, хүний амьдралыг эдийн засгийн ашиг сонирхол болон эрх мэдлийн хөөцөлдөөнд захируулах хандлагыг анхааруулжээ. Түүний энэ онд гаргасан хиймэл оюуны тухай сургаал баримт бичигт AI-ийг дайнд ашиглахад хамгийн хатуу ёс зүйн хязгаар тогтоохыг уриалсан байдаг.\n\nПап мөн Зул сарын гал зогсоох тохиролцоо урт хугацааны энх тайванд хүргэх алхам болно гэж найдаж байгаагаа илэрхийлж, цагаачид болон нийгмийн эмзэг бүлгийнхэнд тусалдаг хүмүүст талархал илэрхийлэв.\n\nТэрээр илгээлтээ 10 хэлээр баярын мэндчилгээ дэвшүүлж дуусгасан бөгөөд энэ нь түүний пап болсноос хойших хоёр дахь Зул сар байв.", "textEn": "In his traditional Christmas Urbi et Orbi message, Pope Leo XIV called for an awakening of the world's conscience, lamenting the suffering of children in Ukraine, Gaza and Sudan and insufficient humanitarian aid. Addressing some 25,000 faithful in St Peter's Square, he decried civilian casualties and violations of international law.\n\nAt Mass earlier, he described the challenges of artificial intelligence as increasingly complex and urgent, warning against subordinating human life to economic interests and the pursuit of power. His teaching document on AI this year called for the most rigorous ethical constraints on its use in war.\n\nThe pope also expressed hope that the Christmas truce would become a step toward lasting peace, and thanked those who help migrants and the marginalised.\n\nHe closed by offering Christmas greetings in 10 languages, in his second Christmas since his election."}, {"id": 10, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shore%20of%20the%20East%20River%20with%20Headquarters%20of%20the%20United%20Nations%2C%20New%20York%20City%2C%2020231005%201131%202224.jpg?width=760", "title": "Бетлехем хотод Зул сарын баярыг сүүлийн жилүүдээс өргөн тэмдэглэлээ", "titleEn": "Bethlehem celebrates Christmas more widely than in recent years", "time": "19 мин", "timeEn": "19 min", "text": "Есүс Христийн төрсөн газар хэмээн хүндэтгэдэг Палестины Бетлехем хотод Зул сарын баярыг дайны жилүүдээс илүү өргөн тэмдэглэлээ. Иерусалимын Латин патриарх, кардинал Пьербаттиста Пиццабалла Гэгээн Катеринагийн сүмд ёслол үйлдэж, сүмийн суудал дүүрч, хүмүүс хонгилд зогсон оролцсон байна.\n\nЁслолын өмнө Палестины христийн скаутууд бөмбөр, цан хөгжмийн аялгуунд Тэжээлийн талбай дахь чимэглэсэн гацуурын дэргэдүүр жагсан орж ирсэн бол орой нь хүүхдүүд баярын гэрэл дор бөмбөлөг, чихэр барьж гүйлдэж, талбайн эргэн тойрны кафенууд шөнө дундын ёслолыг хүлээсэн хүмүүсээр дүүрчээ.\n\nПатриарх Пиццабалла хэдэн өдрийн өмнө дайны хөлд нэрвэгдсэн Газа дахь Палестины христийн сүсэгтэдтэй уулзсан бөгөөд «бид байнгын тодорхойгүй, эмзэг байдалд амьдарч байна» гэж хэлсэн байна.\n\nГадаадын жуулчдын тоо өмнөх жилүүдийнхээс цөөн хэвээр байгаа ч баярын уур амьсгал хотод эргэн ирсэн нь оршин суугчдад ирээдүйдээ итгэх итгэлийг бага ч атугай өгсөн гэж мэдээллүүдэд дурджээ.", "textEn": "Bethlehem, the Palestinian town venerated as the birthplace of Jesus, celebrated Christmas more widely than in the war years. Jerusalem's Latin Patriarch, Cardinal Pierbattista Pizzaballa, celebrated Mass in the Church of St Catherine, where every pew was filled and worshippers stood in the aisles.\n\nBefore the service, Palestinian Christian scouts marched to drum and bagpipe music into Manger Square past a decorated tree, while in the evening children ran under festive lights with balloons and cotton candy as surrounding cafes filled with people waiting for midnight Mass.\n\nPatriarch Pizzaballa, who days earlier visited Palestinian Christians in war-ravaged Gaza, said 'we live in a constant state of uncertainty, precariousness.'\n\nInternational tourists remained fewer than in earlier years, but reports said the returning festive atmosphere gave residents at least some hope for the future."}, {"id": 11, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/El%20Capitolio%20Havana%20Cuba.jpg?width=760", "title": "Куба Зул сарын өмнө 709 хоригдолд ерөнхийлөгчийн өршөөл үзүүллээ", "titleEn": "Cuba pardons 709 prisoners ahead of Christmas", "time": "14 мин", "timeEn": "14 min", "text": "Кубын засгийн газар Ватикан болон Пап XIV Леотой хийсэн яриа хэлэлцээний дараа Зул сарын өмнө 709 хоригдолд ерөнхийлөгчийн өршөөл үзүүлэхээр шийдвэрлэснээ арванхоёрдугаар сарын 15-нд зарлалаа. Зарлахдаа Зул сарын улирал болон Гэгээн Эцгийн илэрхийлсэн сонирхлыг харгалзсан гэж мэдэгдсэн байна.\n\nКатолик сүм энэ шийдвэрийг талархан хүлээж авч, өршөөгдсөн хүмүүсийн дотор улс төрийн шалтгаанаар хоригдсон хүн хэд байгаа нь тодорхойгүй хэвээр байгааг тэмдэглэжээ. Кубын бишопууд Зул сарын илгээлтдээ цахилгаан тасалдал, үндсэн хэрэглээний хомсдол болон иргэдийн гадагшлах урсгал нэмэгдэж байгаад санаа зовниж байгаагаа илэрхийлсэн байна.\n\nСүмийн төлөөлөгчид өршөөл нь шинэ эхлэлийн боломжийг хэнд ч хаах ёсгүй гэсэн зарчмыг харуулсан алхам гэж үнэлж, үлдсэн хоригдлууд ч гэр бүлдээ эргэн очих өдөр ирнэ гэж найдаж байгаагаа илэрхийлжээ.", "textEn": "The Cuban government announced on December 15 that, after discussions with the Vatican and Pope Leo XIV, it would grant presidential pardons to 709 prisoners ahead of Christmas. The announcement said it took into account the Christmas season and the interest expressed by the Holy Father.\n\nThe Catholic Church welcomed the decision, while noting it remains unclear how many of those pardoned were imprisoned for political reasons. In their Christmas message, Cuba's bishops voiced concern over persistent blackouts, shortages of basic necessities and growing emigration.\n\nChurch representatives described the pardon as a step showing that no one should be denied the possibility of a new beginning, and expressed hope that remaining prisoners would also one day return to their families."}, {"id": 12, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Andes%20view%20from%20the%20road%20leading%20to%20the%20Maras%20salt%20mines%20-%20pools%20%286092099842%29.jpg?width=760", "title": "Сансрын станцын хөргөлтийн системийг засахын тулд хоёр нисэгч зургаан цаг гаруй задгай сансарт ажиллажээ", "titleEn": "Two astronauts work over six hours in spacewalk to repair station cooling system", "time": "17 мин", "timeEn": "17 min", "text": "Олон улсын сансрын станцын хөргөлтийн системийн нэг хэсэгт гэмтэл гарсны улмаас АНУ болон Канадын хоёр сансрын нисэгч зургаан цаг гаруй задгай сансарт ажиллаж, эвдэрсэн хөргөлтийн насосыг сольжээ. Ажил Зул сарын өмнөх өдөр өрнөсөн байна.\n\nСтанцын багийнхан мөн өөрсдийн Зул сарын баярыг тойрог замд тэмдэглэж, Канадын нисэгч Жошуа Кутрик «Дэлхий дээрх нийт хүн төрөлхтөнд Зул сарын баярын мэнд хүргэе» гэж мэндчилгээ дэвшүүлсэн байна.\n\nХөргөлтийн систем нь станцын тоног төхөөрөмж болон багийн амьдралын нөхцөлийг хэвийн байлгахад чухал үүрэгтэй тул гэмтлийг цаг алдалгүй засах шаардлагатай байжээ.\n\nМонголын мэдээний тоймд ч энэ үйл явдал дэлхийн сонин хачнаар орсон бөгөөд сансрын станцын ажил баярын өдрүүдэд ч тасралтгүй үргэлжилдгийг харууллаа.", "textEn": "After a failure in part of the International Space Station's cooling system, two astronauts from the United States and Canada worked for more than six hours on a spacewalk to replace a failed cooling pump. The work took place on Christmas Eve.\n\nThe station crew also marked their own Christmas in orbit, with Canadian astronaut Joshua Kutryk sending greetings 'to all of humanity on planet Earth, a very, very Merry Christmas.'\n\nThe cooling system is essential to keeping the station's equipment and living conditions stable, so the fault needed prompt repair.\n\nThe event also featured in Mongolian news roundups as world news, showing that work aboard the station continues uninterrupted even over the holidays."}, {"id": 13, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2025%20Skelton%20Gym%20Powerlifting%20Competition%20%289326219%29.jpg?width=760", "title": "Ой тогтоолтын шигшээ баг хоёр дэлхийн аваргаас 133 медаль, долоон цом хүртэж, таван дээд амжилт шинэчиллээ", "titleEn": "Memory team wins 133 medals and seven cups at two world championships, setting five world records", "time": "26 мин", "timeEn": "26 min", "text": "Монголын ой тогтоолтын шигшээ баг энэ сард Вьетнам, Индонезид болсон хоёр холбооны дэлхийн аварга шалгаруулах тэмцээнээс нийт 133 медаль, долоон цом хүртэж, дэлхийн таван дээд амжилтыг шинэчлэн тогтоолоо. Ерөнхий сайд Н.Учрал арванхоёрдугаар сарын 25-нд тамирчдад баяр хүргэж, талархал гардуулав.\n\nИндонезид арванхоёрдугаар сарын 17-19-нд болсон тэмцээнд Монголын 42 тамирчин 22 алт, 22 мөнгө, 23 хүрэл буюу нийт 67 медаль хүртэж, багийн дүнгээр тэргүүлсэн бол Вьетнамд 11-13-нд болсон 35 дахь удаагийн тэмцээнд 25 орны 282 тамирчинтай өрсөлдөж, 23 алт, 19 мөнгө, 24 хүрэл буюу 66 медаль хүртэн үнэмлэхүй ялалт байгуулжээ.\n\nОлон улсын их мастер О.Наранзул хоёр холбооны дэлхийн аварга болсон анхны тамирчин болж түүхэн амжилт гаргасан байна.\n\nГавьяат багш Х.Хатанбаатарын удирддаг Монголын оюун ухааны академи 16 жилийн хугацаанд олон улсын 81 тэмцээнээс 1,917 медаль, 170 цом хүртсэн нь энэ спортын тогтвортой хөгжлийг харуулж байна.", "textEn": "Mongolia's memory sport national team won a total of 133 medals and seven cups at two federations' world championships held this month in Vietnam and Indonesia, setting five new world records. Prime Minister N. Uchral congratulated the athletes and presented his thanks on December 25.\n\nIn Indonesia on December 17-19, 42 Mongolian athletes won 22 gold, 22 silver and 23 bronze medals, 67 in total, to top the team standings. In Vietnam on December 11-13, at the 35th championships against 282 athletes from 25 countries, they won 23 gold, 19 silver and 24 bronze, 66 medals, for an outright victory.\n\nInternational Grandmaster O. Naranzul became the first athlete to be world champion of both federations, a historic achievement.\n\nThe Mongolian Intellectual Academy, led by Honoured Teacher Kh. Khatanbaatar, has won 1,917 medals and 170 cups at 81 international competitions over 16 years, reflecting the sport's sustained development."}, {"id": 14, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016%20Invictus%20Games%20Powerlifting%20160509-D-HU462-023.jpg?width=760", "title": "Э.Даваанасан улсын аваргад зургаа дахь удаагаа, А.Анх-Эрдэнэ анх удаа түрүүллээ", "titleEn": "E. Davaanasan wins sixth national title, A. Ankh-Erdene his first, at wrestling championships", "time": "21 мин", "timeEn": "21 min", "text": "Чөлөөт болон сонгомол бөхийн насанд хүрэгчдийн улсын аварга шалгаруулах тэмцээн «Хүч» спорт хорооны 80 жилийн ойн нэрэмжит болж эхэллээ. Эрэгтэйчүүдийн 62, эмэгтэйчүүдийн 28 дахь удаагийн тэмцээнд 30 байгууллагын 360 гаруй тамирчин оролцож байгаа бөгөөд энэ удаагийн аварга нь «Лос-Анжелес-2028» олимпын наадмын үндэсний гараа болж буйгаараа онцлог юм.\n\nЭмэгтэйчүүдийн 76 кг-д Э.Даваанасан алтан медаль хүртэж, улсын аваргад зургаа дахь удаагаа түрүүлсэн бол эрэгтэйчүүдийн 65 кг-д «Алдар»-ын А.Анх-Эрдэнэ түрүүлж, анх удаа улсын аварга боллоо.\n\nМонголын чөлөөт бөхийн холбооны ерөнхий нарийн бичгийн дарга Б.Мянганбаяр нээлтийн үеэр 2026 оныг сургалтын жил болгон зарласан, энэ жил баг тамирчид олон улсын тэмцээнээс 94 медаль хүртсэн талаар танилцуулж, аварга болсон тамирчид Азийн аваргад эх орноо төлөөлөхөөр болсныг мэдээллээ.\n\nБусад жинд 61 кг-д С.Жигүүр, 57 кг-д Б.Мөнх-Эрдэнэ, эмэгтэйчүүдийн 62 кг-д Т.Алтжин нар алтан медаль хүртсэн байна.", "textEn": "The senior national freestyle and Greco-Roman wrestling championships began as the named event of the 80th anniversary of the Khuch sports committee. More than 360 athletes from 30 organisations are competing in the 62nd men's and 28th women's championships, which serve as the national start towards the Los Angeles 2028 Olympics.\n\nIn the women's 76 kg class, E. Davaanasan won gold to claim her sixth national title, while in the men's 65 kg class, A. Ankh-Erdene of Aldar won his first national championship.\n\nAt the opening, Mongolian Freestyle Wrestling Federation general secretary B. Myanganbayar said 2026 had been declared a training year, that the team had won 94 medals at international events this year, and that national champions will represent the country at the Asian championships.\n\nOther golds went to S. Jiguur at 61 kg, B. Munkh-Erdene at 57 kg and T. Altjin in the women's 62 kg class."}, {"id": 15, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Deutsches%20Historisches%20Museum%2C%20Berlin-Mitte%2C%20170128%2C%20ako.jpg?width=760", "title": "Филармонийн «SNOW MELODY» концерт 11 дэх жилдээ, «Цөмөөхэй» балет болон «Ган үзэг-2026» наадам өнөөдөр болно", "titleEn": "Philharmonic's SNOW MELODY concert in its 11th year, Nutcracker ballet and Gan Uzeg-2026 awards today", "time": "13 мин", "timeEn": "13 min", "text": "Арванхоёрдугаар сарын 26-ны өдөр нийслэлд соёл урлагийн хэд хэдэн томоохон арга хэмжээ нэг дор тохиож байна. Улсын Филармонийн «SNOW MELODY» шинэ жилийн баярын концерт 11 дэх жилдээ үзэгчдийн сонорт хүрэх бол Монголын балетын хөгжил сангаас П.И.Чайковскийн «Цөмөөхэй» балетыг Соёлын төв өргөөнд толилуулна.\n\nМөн өдөр Монголын сэтгүүлчдийн нэгдсэн эвлэлээс жил бүр зохион байгуулдаг хэвлэл мэдээллийн салбарын оны шилдгүүдийг тодруулах «Ган үзэг-2026» тэргүүн наадам Улаанбаатар зочид буудалд болно.\n\nЭдгээр арга хэмжээ нь шинэ жилийн баярын уур амьсгалыг нийслэлд бүрдүүлэх гол үйл явдлууд бөгөөд сонгодог хөгжим, балет болон хэвлэл мэдээллийн салбарынхныг нэг өдөр цуглуулж байгаагаараа онцлог юм.\n\nДолоо хоногийн тоймд мөн Берлин хотын Жеймс Симон галерейд «Чингис хаан ба монголчуудын ертөнц» олон улсын тусгай үзэсгэлэн ирэх оны дөрөвдүгээр сарын 18 хүртэл үргэлжилж байгаа талаар дурдагдсан байна.", "textEn": "Several major cultural events coincide in the capital on December 26. The State Philharmonic's SNOW MELODY New Year concert reaches audiences for the 11th year, while the Mongolian Ballet Development Foundation stages Tchaikovsky's The Nutcracker at the Central Cultural Palace.\n\nThe same day, the Gan Uzeg-2026 (Golden Pen) awards, organised annually by the Confederation of Mongolian Journalists to honour the year's best in media, will be held at the Ulaanbaatar Hotel.\n\nThese events form the core of the capital's New Year festive atmosphere, bringing together classical music, ballet and the media sector on a single day.\n\nThe weekly roundup also noted that the international special exhibition 'Chinggis Khaan and the World of the Mongols' at Berlin's James Simon Gallery runs until April 18 next year."}, {"id": 16, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Japan%20Mongolia%20Folk%20Museum%20mongolia%20exhibition%20ac%20%281%29.jpg?width=760", "title": "Ховдын хүүхдүүд «Дэггүй Гринч» мюзиклийг орон нутагтаа анх удаа толилууллаа", "titleEn": "Khovd children stage 'The Naughty Grinch' musical locally for the first time", "time": "12 мин", "timeEn": "12 min", "text": "Ховд аймгийн Хөгжимт драмын театрын дэргэдэх «Цэгц» бүжгийн дугуйлангийн суралцагчид «Дэггүй Гринч буюу Зул сарын хамгийн том хулгай» хүүхдийн мюзиклийг орон нутгийн үзэгчдэд анх удаа толилуулж байна. Жүжгийг арванхоёрдугаар сарын 24, 26-нд театрын тайзнаа тоглож байгаа бөгөөд 30 гаруй хүүхэд оролцож байна.\n\nТус мюзиклийг «Цэгц» бүжгийн дугуйлан болон «Ами» студийн уран бүтээлчид хамтран бүтээжээ. Хүүхдийн дуулалт жүжиг орон нутагт анх удаа тавигдаж байгаа нь залуу уран бүтээлчдийн хувьд туршлага, үзэгч хүүхдүүдийн хувьд баярын онцгой бэлэг болж байна.\n\nИйм арга хэмжээ нь орон нутгийн хүүхдүүдийн урлагийн боловсрол, тайзны соёлыг хөгжүүлэхэд чухал ач холбогдолтой бөгөөд гэр бүлээрээ үзэх баярын хөтөлбөрийн нэг хэсэг болжээ.", "textEn": "Children from the Tsegts dance club at Khovd province's Music and Drama Theatre are staging the children's musical 'The Naughty Grinch, or the Biggest Christmas Theft' for local audiences for the first time. The show is performed on the theatre's stage on December 24 and 26, with more than 30 children taking part.\n\nThe musical was created jointly by the Tsegts dance club and Ami studio artists. Staging a children's sung drama locally for the first time is both valuable experience for the young performers and a special festive gift for child audiences.\n\nSuch events matter for developing local children's arts education and stage culture, and have become part of the festive programme for families to enjoy together.", "region": "khovd"}, {"id": 17, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Circuit%20board%2C%201%2C%20Esbjerg.jpg?width=760", "title": "АНУ чипийн экспортын хяналтыг чангатгах хууль батлахаар зэхэж байна гэж мэдээллээ", "titleEn": "US reportedly set to adopt law tightening chip export controls", "time": "11 мин", "timeEn": "11 min", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп Хятадын эмзэг технологид, тэр дундаа дэвшилтэт чипийн технологид хүрэх боломжийг хязгаарлах чипийн экспортын хяналтын тухай хуулийг удахгүй батална гэж NBC News мэдээлснийг Reuters дамжуулсан талаар Монголын мэдээний тоймд дурдагджээ.\n\nЧипийн экспортын хяналт нь хиймэл оюун, өндөр хүчин чадалтай тооцооллын салбар дахь технологийн өрсөлдөөний гол хэрэгсэл болж, сүүлийн жилүүдэд АНУ-Хятадын харилцааны эмзэг сэдвийн нэг хэвээр байна.\n\nИйм хязгаарлалт чангарах нь дэлхийн хагас дамжуулагчийн нийлүүлэлтийн сүлжээ, чипийн үнэ болон технологийн компаниудын төлөвлөгөөнд нөлөөлөх боломжтой тул зах зээлүүд анхааралтай ажиглаж байна.\n\nХуулийн эцсийн агуулга, хэрэгжих хугацаа болон хамрах бүтээгдэхүүний жагсаалт албан ёсны шийдвэр гарсны дараа тодорхой болно.", "textEn": "US President Donald Trump will soon adopt a law on chip export controls restricting China's access to sensitive technology, including advanced chip technology, NBC News reported via Reuters, according to a Mongolian news roundup.\n\nChip export controls have become a central tool in technological competition in artificial intelligence and high-performance computing, and remain a sensitive topic in US-China relations in recent years.\n\nTighter restrictions could affect global semiconductor supply chains, chip prices and technology companies' plans, so markets are watching closely.\n\nThe law's final content, entry into force and list of covered products will become clear once the official decision is made."}, {"id": 18, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Marquette%20at%20Wisconsin%20women%27s%20volleyball%20game%20at%20Kohl%20Center%20%28Sep.%2017%2C%202024%29%202417.jpg?width=760", "title": "Сэлэнгийн волейболын холбоо оны шилдэг салбар холбоогоор, М.Уранбаяр шилдгийн шилдэг тамирчнаар шалгарлаа", "titleEn": "Selenge volleyball federation named best of the year, M. Uranbayar best male athlete", "time": "10 мин", "timeEn": "10 min", "text": "Монголын Волейболын Холбооноос зохион байгуулсан оны шилдгүүдийг тодруулах ёслолын үеэр Сэлэнгэ аймгийн Волейболын холбоо «Оны шилдэг орон нутгийн салбар холбоо»-гоор шалгарч, тус аймгийн тамирчин Мөнхбаярын Уранбаяр «Шилдгийн шилдэг эрэгтэй тамирчин» шагнал хүртлээ.\n\nСэлэнгийн холбоо 2026 онд холбооноос зохион байгуулсан бүх насны ангиллын улсын аварга шалгаруулах тэмцээнд тамирчдаа амжилттай оролцуулж, 16 насны улсын аваргыг аймагтаа зохион байгуулсан байна.\n\nХарин М.Уранбаяр энэ онд үзүүлсэн тоглолтын ур чадвар, амжилтаараа улсынхаа эрэгтэй волейболчдыг манлайлсан гэж үнэлэгджээ. Ёслолын үеэр Ж.Энх-Эрдэнэ, М.Уранбаяр, О.Чойжилсүрэн, Д.Эрдэнэбулган, С.Булгантамир нар олон улсын хэмжээний мастер цол хүртсэн байна.\n\nЭдгээр шагнал нь Сэлэнгэ нутгаас төрөн гарч буй волейболын тамирчдын амжилтыг бататгасан явдал боллоо.", "textEn": "At the Mongolian Volleyball Federation's awards ceremony, the Selenge province volleyball federation was named Best Local Branch Federation of the Year, and the province's athlete Munkhbayar Uranbayar received the Best of the Best Male Athlete award.\n\nIn 2026 the Selenge federation successfully entered its athletes in national championships across all age categories organised by the federation, and hosted the under-16 national championship in the province.\n\nUranbayar was recognised for leading the country's male volleyball players with his skill and results this year. At the ceremony, J. Enkh-Erdene, M. Uranbayar, O. Choijilsuren, D. Erdenebulgan and S. Bulgantamir received the title of International Master of Sport.\n\nThe awards further confirmed the achievements of volleyball players emerging from Selenge.", "region": "selenge"}, {"id": 19, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Landscape%20with%20Clouds%20%2823155936319%29%20%283%29.jpg?width=760", "title": "Төв аймаг спортын оны шилдгүүдээ тодруулж, тамирчид нь энэ онд 534 медаль хүртсэнийг онцоллоо", "titleEn": "Tuv province names sportspeople of the year as its athletes win 534 medals in 2026", "time": "9 мин", "timeEn": "9 min", "text": "Төв аймгийн өсвөрийн шигшээ багийн тамирчид 2026 онд спортын 15 төрөлд 197 тамирчны бүрэлдэхүүнтэй бэлтгэл хийж, тив, дэлхий, улс, бүсийн аварга шалгаруулах тэмцээнээс нийт 534 медаль хүртжээ. Үүнээс 169 алт, 168 мөнгө, 197 хүрэл медаль хүртсэн бол 341 тамирчин спортын зэрэг биелүүлсэн байна.\n\nЭдгээр амжилтыг тэмдэглэж, спортын салбарын оны шилдгүүдийг тодруулах «Спорт авардс-2026» ёслолыг Зуунмод хотод зохион байгууллаа. «Оны шилдэг спортын холбоо»-гоор «Хүч тамирын нэгдсэн холбоо» болон «Чөлөөт бөхийн холбоо» шалгарчээ.\n\n«Шилдгийн шилдэг тамирчин»-аар самбо бөхийн тамирчин Б.Буянбилэг, Г.Алтанбагана нар тодорч, «Оны шилдэг тамирчин»-аар 19 тамирчин шалгарсан байна.\n\nТөв аймаг нь олимпын наадмаас медаль хүртсэн тамирчидтай, дэлхийн аваргаас алт, хүрэл медаль хүртсэн анхны аймаг гэдгээрээ онцлогтой бөгөөд Хөдөлмөрийн баатар дөрөв, Гавьяат тамирчин 25 төрөн гарсан нутаг юм.", "textEn": "Tuv province's youth national-team athletes trained in 15 sports with a squad of 197 in 2026 and won a total of 534 medals at continental, world, national and regional championships: 169 gold, 168 silver and 197 bronze, while 341 athletes achieved sports ranks.\n\nTo mark these results, the Sports Awards-2026 ceremony naming the year's best in sport was held in Zuunmod. The Power Sports United Federation and the Freestyle Wrestling Federation were named Best Sports Federations of the Year.\n\nSambo wrestlers B. Buyanbileg and G. Altanbagana were named Best of the Best Athletes, and 19 athletes were named Athletes of the Year.\n\nTuv is distinctive as the first province whose athletes won Olympic medals and world championship gold and bronze, and is home to four Heroes of Labour and 25 Honoured Athletes."}];

const RATES = {"date": "2026-12-26", "items": [{"code": "USD", "mnt": 3628.19, "chg": 1}, {"code": "EUR", "mnt": 3885.97, "chg": 1}, {"code": "JPY", "mnt": 22.42, "chg": 1}, {"code": "CNY", "mnt": 542.89, "chg": -1}, {"code": "KRW", "mnt": 2.71, "chg": 0}, {"code": "RUB", "mnt": 44.25, "chg": 1}, {"code": "GBP", "mnt": 4642.63, "chg": 1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -30,
    "code": 0
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 6,
    "code": 0
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -14,
    "code": 0
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -11,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -3,
    "code": 3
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
