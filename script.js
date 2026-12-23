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

// ===== Бодит мэдээнүүд (2026-12-23) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gas%20Station%20at%20Night%20%2851118972527%29.jpg?width=1000", "title": "Шатахууны үнэ цаашид буурна гэж мэдэгдэж, бизнесүүдэд үнийг дагаад бууруулахыг уриаллаа", "titleEn": "Fuel prices to fall further as minister urges businesses to lower prices too", "time": "25 мин", "timeEn": "25 min", "text": "Шатахууны үнэ цаашид буурах төлөвтэй байгаа бөгөөд салбарын сайд аж ахуйн нэгжүүдэд ханш дагаад бараа, бүтээгдэхүүнийхээ үнийг бууруулахыг уриалсан талаар МОНЦАМЭ мэдээллээ. Шатахууны үнийн бууралт нь тээвэр, ложистикийн зардал буурч, өргөн хэрэглээний барааны үнэд дарамт багасах суурь нөхцөл болдог гэж салбарынхан тайлбарлаж байна.\n\nНийлүүлэлтийн хувьд улсын хэмжээнд АИ-92 автобензиний 33 мянган тонн нөөц байгаа нь ердийн хэрэглээний 18 хоногийн нөөц болж байна гэж Аж үйлдвэр, эрдэс баялгийн яам мэдэгдлээ. Шатахуун импортлох эрх бүхий 187 аж ахуйн нэгж арванхоёрдугаар сард 96 мянган тонн АИ-92 импортлохоор гэрээ хийж баталгаажуулсан бөгөөд ОХУ-ын «Роснефть» компаниас худалдан авахаар тохирсон 70 мянган тонн бүтээгдэхүүний 36 мянган тонныг нь импортлоод байгаа ажээ.\n\nНийслэлд шатахуун түгээх 264 станц тогтмол ажиллаж, дийлэнх нь нөөцтэй, үлдсэн хэсэг рүү нь тээвэрлэлт хийгдэж байна. Арванхоёрдугаар сарын 17-20-ны өдрүүдэд өдөр бүр 1.8-3.8 мянган тонн автобензин ачигдсан бөгөөд арванхоёрдугаар сарын 22-ноос энгийн АИ-92-ийн түгээлтийг нэмэгдүүлэхээр ажиллаж байгаа юм. Шатахууны шуурхай штабаас хангамж тасалдах тухай үндэслэлгүй мэдээлэл цахим орчинд тарж, станцуудын дарааллыг зохиомлоор нэмэгдүүлж байгааг анхаарууллаа.\n\nЦаашид ОХУ-аас 2027 онд 3.5 сая тонн газрын тосны бүтээгдэхүүн импортолж, сар бүр 280-300 мянган тонныг тогтмол худалдан авахаар тохиролцсон байна. Мөн төлөвлөсөн нөөцлөх савны барилгыг 2027 онд дуусгаж, улсын нөөцийг гурван сар хүртэлх хэрэглээний түвшинд хүргэх зорилт тавьжээ.", "textEn": "Fuel prices are expected to fall further, and the sector minister has urged businesses to lower their product prices in step, MONTSAME reported. Industry officials say cheaper fuel reduces transport and logistics costs and eases pressure on consumer goods prices.\n\nOn supply, the Ministry of Industry and Mineral Resources said the country holds 33,000 tonnes of AI-92 petrol, equal to 18 days of normal consumption. A total of 187 licensed importers have contracted to import 96,000 tonnes of AI-92 in December, and 36,000 tonnes of the 70,000 tonnes agreed with Russia's Rosneft have already been imported.\n\nIn the capital, 264 filling stations are operating regularly, most with stocks in hand while deliveries continue to the rest. Between December 17 and 20, between 1,800 and 3,800 tonnes of petrol were shipped daily, and distribution of regular AI-92 has been increased since December 22. The fuel task force warned that unfounded social media claims about shortages are artificially creating queues at stations.\n\nLooking ahead, Mongolia has agreed to import 3.5 million tonnes of petroleum products from Russia in 2027, buying a steady 280,000-300,000 tonnes a month. Planned storage tanks are to be completed in 2027, raising national reserves to up to three months of consumption."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=760", "title": "Багийн Засаг дарга нарын тайлангийн шаардлагыг цуцална", "titleEn": "Government to eliminate reporting requirements for bagh governors", "time": "40 мин", "timeEn": "40 min", "text": "Засгийн газар багийн Засаг дарга нарт тавигддаг тайлангийн шаардлагыг цуцлахаар болсон талаар МОНЦАМЭ мэдээллээ. Ингэснээр хамгийн анхан шатны нэгжийн удирдлагууд давхардсан тайлан, мэдээлэл цуглуулах ажилд зарцуулдаг цагаа иргэдэд үйлчлэх үндсэн ажилдаа зориулах боломж бүрдэх юм.\n\nБагийн Засаг дарга нар нь сумын захиргаа болон малчид, иргэдийн хоорондын шууд холбоог хангадаг бөгөөд малын тоо толгой, шилжилт хөдөлгөөн, нийгмийн халамж зэрэг олон төрлийн мэдээллийг дээд шатны байгууллагад тогтмол хүргэдэг. Тайлангийн давхардал нь орон нутгийн захиргааны ачааллын нэг шалтгаан болдог гэж удаа дараа шүүмжилж ирсэн билээ.\n\nЭнэ шийдвэр нь төрийн үйлчилгээний шат дамжлагыг цөөлж, цахимжуулах чиглэлийн бодлогын нэг хэсэг гэж тайлбарлагдаж байна. Ямар тайлангуудыг бүрэн цуцалж, алийг нь цахим системээр нэгтгэн авахыг холбогдох журамд нарийвчлан тусгах төлөвтэй байна.\n\nТөрийн ордонд өнөөдөр Засгийн газрын ээлжит хуралдаан болох бол Улсын Их Хурлын чуулганы нэгдсэн хуралдаан арванхоёрдугаар сарын 24, 25-нд хуралдах хуваарьтай байна.", "textEn": "The Government will eliminate the reporting requirements imposed on bagh governors, MONTSAME reported. The move is expected to free the heads of the smallest administrative units from duplicated paperwork so they can spend more time on their core work of serving citizens.\n\nBagh governors provide the direct link between soum administrations and herders and residents, regularly passing data on livestock numbers, migration and social welfare up the chain. Duplicated reporting has long been criticised as a source of unnecessary burden on local administration.\n\nThe decision is described as part of a broader policy to cut layers in public services and move reporting into unified digital systems. Regulations are expected to specify which reports will be abolished entirely and which will be collected electronically instead.\n\nThe regular Cabinet meeting is scheduled at the State Palace today, while parliament's plenary session will convene on December 24 and 25."}, {"id": 3, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Illegal%20Drug%20Addiction%20and%20Substance%20Abuse.png?width=760", "title": "Донтох эмгэгтэй тэмцэх үндэсний хөтөлбөр хэрэгжүүлнэ", "titleEn": "Government to implement national program to combat addiction", "time": "1 цаг", "timeEn": "1 hr", "text": "Засгийн газар донтох эмгэгтэй тэмцэх үндэсний хөтөлбөр хэрэгжүүлэхээр болсон талаар МОНЦАМЭ мэдээллээ. Хөтөлбөр нь архи, мансууруулах бодис болон бусад төрлийн донтолтоос урьдчилан сэргийлэх, эрт илрүүлэх, эмчлэх болон нийгэмшүүлэх үйлчилгээг цогцоор нь хөгжүүлэхэд чиглэх юм.\n\nДонтолт нь зөвхөн хувь хүний асуудал бус, гэр бүл, хөдөлмөр эрхлэлт болон гэмт хэргийн нөхцөл байдалд өргөн хүрээнд нөлөөлдөг нийгмийн асуудал гэж мэргэжилтнүүд онцолдог. Иймээс хөтөлбөрийн хүрээнд сургууль, ажлын байр болон орон нутгийн түвшинд урьдчилан сэргийлэх ажлыг эрчимжүүлэхээр төлөвлөжээ.\n\nМөн эмчилгээ, сэтгэл зүйн тусламж үйлчилгээний хүртээмжийг нэмэгдүүлж, мэргэшсэн боловсон хүчин бэлтгэх асуудал хөтөлбөрийн чухал хэсэг болох төлөвтэй байна. Хэрэгжилтийн явц, үр дүнг жил бүр үнэлж олон нийтэд мэдээлэхээр тусгасан байна.", "textEn": "The Government will implement a national program to combat addiction, MONTSAME reported. The program aims to develop prevention, early detection, treatment and social reintegration services for alcohol, narcotics and other forms of addiction in a coordinated way.\n\nSpecialists stress that addiction is not only an individual problem but a social issue affecting families, employment and crime. Under the program, prevention work is to be stepped up in schools, workplaces and local communities.\n\nExpanding access to treatment and psychological support, and training specialised staff, are expected to be key parts of the program. Its progress and results are to be evaluated annually and reported to the public."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Zud%202.JPG?width=760", "title": "Гол, нууруудын мөсний зузаан өнгөрсөн оныхоос нимгэн байна", "titleEn": "River and lake ice thinner than last year, officials warn", "time": "1 цаг", "timeEn": "1 hr", "text": "Монгол орны ихэнх гол мөрөн, нуур битүү мөстөж, мөсний зузаан өмнөх арав хоногийнхоос 5-45 см нэмэгдсэн талаар МОНЦАМЭ мэдээллээ. Одоогийн байдлаар гол мөрөнд 10-95 см, нуурт 20-105 см зузаан мөс тогтоод байна.\n\nГэвч Сэлэнгэ мөрөн, Хожуул, Эг, Идэр, Буянт, Хархираа, Чулуут, Ерөө, Зүйл гол болон Увс, Хөвсгөл нуурын мөсний зузаан олон жилийн дундаж болон 2025 оны мөн үеийнхтэй харьцуулахад 5-35 см нимгэн байгааг Байгаль орчин, уур амьсгалын өөрчлөлтийн яам мэдээлэв.\n\nЦаашид мөсний зузаан нэмэгдэх ч нуурын толио, гол мөрний урсгалын хурдаас шалтгаалан газар бүрд харилцан адилгүй байх бөгөөд мөсний даац хүн, мал, тээврийн хэрэгсэл явах хэмжээнд хүрч бэхжээгүй газрууд олон байна гэж анхаарууллаа.\n\nИймээс иргэдийг мөсөн дээгүүр зорчихдоо баталгаатай гүүр, гарц ашиглаж, мөсний зузааныг шалгалгүйгээр гол, нуурын мөсөн дээгүүр явахгүй байхыг мэргэжлийн байгууллагууд зөвлөж байна.", "textEn": "Most of Mongolia's rivers and lakes have frozen over, with ice thickness increasing by 5-45 cm over the past ten days, MONTSAME reported. Ice now measures 10-95 cm on rivers and 20-105 cm on lakes.\n\nHowever, the Ministry of Environment and Climate Change said ice on the Selenge River and the Khojuul, Eg, Ider, Buyant, Kharkhiraa, Chuluut, Yeroo and Zuil rivers, as well as Lakes Uvs and Khuvsgul, is 5-35 cm thinner than both the long-term average and the same period in 2025.\n\nAlthough thickness will continue to grow, it varies by location depending on lake surfaces and river currents, and in many places the ice has not yet strengthened enough to bear people, livestock or vehicles, officials warned.\n\nCitizens are advised to use established bridges and crossings and not to travel over river or lake ice without checking its thickness."}, {"id": 5, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016-03-16%20State%20Minister%20Addresses%20Mobile%20Phone%20Ceos%20Dhaka%20Biometric%20Sim%20Registration%20Meeting%20%28PID-0055381%29.jpg?width=760", "title": "Цахим залилангаас сэргийлэх үндэсний аян эхлүүллээ", "titleEn": "Nationwide campaign launched to prevent online fraud", "time": "2 цаг", "timeEn": "2 hrs", "text": "Эрх бүхий байгууллагууд цахим залилангаас сэргийлэх үндэсний аяныг эхлүүлсэн талаар МОНЦАМЭ мэдээллээ. Аяны хүрээнд иргэдэд хуурамч холбоос, хуурамч хөрөнгө оруулалтын санал болон бусдын нэр барьсан мессежээс хэрхэн сэргийлэх талаар мэдээлэл хүргэх юм.\n\nЦахим орчинд үйлдэгдэх залилангийн гэмт хэрэг нь ихэвчлэн яаралтай шийдвэр гаргуулах, өндөр өгөөж амлах болон албан байгууллагын нэр барих аргаар иргэдийг хууран мэхэлдэг. Иймээс танихгүй холбоос нээхгүй байх, банкны нууц мэдээллээ хэнд ч өгөхгүй байх нь хамгийн энгийн бөгөөд үр дүнтэй хамгаалалт гэж мэргэжилтнүүд зөвлөдөг.\n\nАяны хүрээнд банк, харилцаа холбооны операторууд болон цагдаагийн байгууллага хамтран сэжигтэй гүйлгээг эрт илрүүлэх, иргэдэд сэрэмжлүүлэг хүргэх ажлыг эрчимжүүлэхээр төлөвлөжээ.\n\nЗалилангийн хохирогч болсон тохиолдолд цаг алдалгүй банк болон цагдаагийн байгууллагад хандах нь хохирлыг бууруулах, гүйлгээг зогсоох боломжтой болгодог байна.", "textEn": "Authorities have launched a nationwide campaign to prevent online fraud, MONTSAME reported. The campaign will inform citizens about fake links, fraudulent investment offers and messages impersonating other people or organisations.\n\nOnline fraud typically works by pressuring victims into hasty decisions, promising high returns or abusing the names of official institutions. Experts say the simplest and most effective protection is not to open unknown links and never to share banking credentials with anyone.\n\nUnder the campaign, banks, telecom operators and the police plan to work together to detect suspicious transactions earlier and deliver warnings to the public.\n\nVictims of fraud are urged to contact their bank and the police immediately, which can make it possible to stop a transfer and reduce losses."}, {"id": 6, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "Валютын зах зээлийг шинэчилж, өрсөлдөөнийг нэмэгдүүлнэ", "titleEn": "Mongolia to modernize foreign exchange market, boost competition", "time": "2 цаг", "timeEn": "2 hrs", "text": "Монгол Улс валютын зах зээлээ шинэчилж, өрсөлдөөнийг нэмэгдүүлэхээр ажиллаж байгаа талаар МОНЦАМЭ мэдээллээ. Шинэчлэлийн зорилго нь валют арилжааны ил тод байдлыг сайжруулж, ханш тогтох механизмыг зах зээлийн зарчимд илүү нийцүүлэхэд чиглэж байна.\n\nВалютын зах зээлийн бүтэц, оролцогчдын хүрээг өргөтгөх нь банкнаас гадуурх арилжааны сувгуудыг албан ёсны зах зээлд татах, ханшийн зөрүүг бууруулах ач холбогдолтой гэж шинжээчид үздэг. Төгрөгийн ханш нь экспортын орлого, импортын эрэлт болон гадаадын хөрөнгө оруулалтаас ихээхэн хамаардаг билээ.\n\nШинэчлэлийг үе шаттайгаар хэрэгжүүлэх бөгөөд арилжааны дүрэм, мэдээллийн нээлттэй байдал болон хяналтын тогтолцоог олон улсын туршлагад нийцүүлэн шинэчлэхээр төлөвлөжээ.\n\nЭдийн засагчид валютын зах зээлийн шинэчлэл нь гадаадын хөрөнгө оруулагчдын итгэлийг нэмэгдүүлж, урт хугацаанд ханшийн тогтвортой байдлыг дэмжих боломжтой гэж дүгнэж байна.", "textEn": "Mongolia is working to modernize its foreign exchange market and increase competition, MONTSAME reported. The reform aims to improve the transparency of currency trading and make the exchange-rate formation mechanism more market-based.\n\nAnalysts say broadening the market's structure and participants would draw off-market trading into the formal market and narrow rate spreads. The tugrik's exchange rate depends heavily on export earnings, import demand and foreign investment.\n\nThe reform will be implemented in stages, with trading rules, information disclosure and supervisory systems to be updated in line with international practice.\n\nEconomists conclude that modernizing the FX market could raise foreign investor confidence and support exchange-rate stability over the long term."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Autumn%20in%20Northern%20Mongolia%20%28153412%20-%20am%20oli2%2020240926%20lrg%29.jpg?width=760", "title": "Эгийн голын усан цахилгаан станцын төслийг урагшлуулах хэлэлцээ хийлээ", "titleEn": "Talks held on advancing the Eg River hydropower plant project", "time": "3 цаг", "timeEn": "3 hrs", "text": "Монгол, Оросын албаны төлөөлөгчид Булган аймгийн Хутаг-Өндөр суманд хэрэгжих Эгийн голын усан цахилгаан станцын төслийг урагшлуулах асуудлаар хэлэлцээ хийсэн талаар МОНЦАМЭ мэдээллээ. Төсөл нь Сэлэнгэ мөрний цутгал Эгийн гол дээр станц байгуулах зорилготой билээ.\n\nУсан цахилгаан станц ашиглалтад орсноор дотоодын эрчим хүчний үйлдвэрлэл нэмэгдэж, импортын цахилгаанаас хамаарах хамаарал буурах хүлээлттэй байна. Монгол Улс эрчим хүчний хэрэглээнийхээ тодорхой хувийг ОХУ болон БНХАУ-аас импортлон авдаг бөгөөд өвлийн оргил ачааллын үед хангамжийн асуудал хурцаар тавигддаг.\n\nНөгөө талаас төслийн байгаль орчны нөлөө, ялангуяа Сэлэнгэ мөрөн болон Байгаль нуурын экосистемд үзүүлэх нөлөөллийн асуудал олон улсын анхаарлын төвд байсаар ирсэн. Хэлэлцээний явцад талууд эдгээр асуудлыг хамтран судлах чиглэлээр санал солилцсон байна.\n\nТөслийн дараагийн шатны ажлын хуваарь болон санхүүжилтийн асуудлыг талууд үргэлжлүүлэн хэлэлцэхээр тохиролцжээ.", "textEn": "Mongolian and Russian officials have held talks on moving forward with the Eg River Hydropower Plant Project in Khutag-Undur soum, Bulgan aimag, MONTSAME reported. The project aims to build a plant on the Eg River, a tributary of the Selenge.\n\nOnce in service, the plant is expected to increase domestic electricity generation and reduce dependence on imported power. Mongolia imports part of its electricity from Russia and China, and supply tightness is acute during winter peak demand.\n\nAt the same time, the project's environmental impact, particularly on the Selenge River and Lake Baikal ecosystems, has long drawn international attention. During the talks, the sides exchanged views on studying these issues jointly.\n\nThe parties agreed to continue discussions on the next stages of work and on financing."}, {"id": 8, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Collapsed%20building%20in%20City%20of%20General%20Santos%20-%202026.jpg?width=760", "title": "Хятадын Ганьсу мужид болсон газар хөдлөлтөөр 62 хүн амиа алдлаа", "titleEn": "62 people killed in Gansu earthquake in northwest China", "time": "30 мин", "timeEn": "30 min", "text": "Хятадын баруун хойд нутгийн Ганьсу мужид болсон 5.8 магнитудын хүчтэй газар хөдлөлтийн улмаас амиа алдсан хүний тоо 62-т хүрсэн талаар орон нутгийн эрх баригчид мэдээллээ. Аврах багууд нурангид дарагдсан хүмүүсийг эрэн хайх ажиллагааг үргэлжлүүлж байна.\n\nГазар хөдлөлтийн улмаас орон сууцны барилгууд нурж, олон хүн гэмтэж бэртсэн бөгөөд эмнэлгүүд шархадсан иргэдийг хүлээн авч эмчилж байна. Нутгийн захиргаа нүүлгэн шилжүүлэлт хийж, түр хоргодох байр, хүнс болон дулаан хувцас хүргэх ажлыг зохион байгуулжээ.\n\nӨвөл хүйтний улирал эхэлж буй энэ үед аврах ажиллагаа цаг агаарын нөхцөлөөс шалтгаалан хүндрэлтэй тулгарч байгаа ч нэмэлт хүч, техник хэрэгслийг газар хөдлөлтийн бүс рүү илгээсэн байна.\n\nГаньсу муж нь газар хөдлөлтийн идэвхтэй бүсэд оршдог бөгөөд өмнө нь ч хүчтэй газар хөдлөлт болж, их хэмжээний хохирол учирч байсан түүхтэй. Эрх баригчид иргэдийг албан ёсны мэдээллийг дагаж, аюулгүй байдлаа хангахыг анхааруулж байна.", "textEn": "The death toll from a magnitude 5.8 earthquake in Gansu province in northwest China has reached 62, local authorities said. Rescue teams are continuing to search for people trapped under rubble.\n\nThe quake brought down residential buildings and injured many people, and hospitals are treating the wounded. Local authorities have organised evacuations and are delivering temporary shelter, food and warm clothing.\n\nWith winter cold setting in, rescue work faces difficult weather conditions, but additional personnel and equipment have been sent to the disaster area.\n\nGansu lies in a seismically active zone and has suffered destructive earthquakes before. Authorities urged residents to follow official information and take safety precautions."}, {"id": 9, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shore%20of%20the%20East%20River%20with%20Headquarters%20of%20the%20United%20Nations%2C%20New%20York%20City%2C%2020231005%201131%202224.jpg?width=760", "title": "НҮБ-ын Аюулгүйн Зөвлөл Кэтрин Поллардыг түр Ерөнхий нарийн бичгийн даргаар санал болголоо", "titleEn": "UN Security Council recommends Catherine Pollard as caretaker secretary-general", "time": "1 цаг", "timeEn": "1 hr", "text": "НҮБ-ын Аюулгүйн Зөвлөл Ерөнхий нарийн бичгийн даргын залгамжлалын асуудал гацаанд орсонтой холбогдуулан Гаяана улсын төлөөлөгч Кэтрин Поллардыг түр хугацаанд байгууллагыг удирдах хүнээр санал болголоо. Тэрээр хоёрдугаар сарын эцэс хүртэл энэ үүргийг гүйцэтгэхээр байна.\n\nОдоогийн Ерөнхий нарийн бичгийн дарга Антониу Гутеррешийн залгамжлагчийг тодруулах асуудлаар их гүрнүүдийн хооронд зөвшилцөлд хүрч чадахгүй байгаа нь түр удирдлага томилох шалтгаан болжээ. Аюулгүйн Зөвлөлийн байнгын гишүүдийн байр суурь хуваагдсан хэвээр байна.\n\nКэтрин Поллард нь НҮБ-ын удирдлагын түвшинд олон жил ажилласан туршлагатай дипломат бөгөөд байгууллагын дотоод удирдлага, засаг захиргааны асуудлыг хариуцаж ирсэн билээ.\n\nТүр удирдлагын хугацаанд НҮБ-ын өдөр тутмын үйл ажиллагаа тасалдахгүй байх нь чухал бөгөөд байнгын Ерөнхий нарийн бичгийн даргыг сонгох хэлэлцээ цаашид үргэлжлэх төлөвтэй байна.", "textEn": "With the succession to Secretary-General António Guterres deadlocked, the UN Security Council has recommended Guyana's Catherine Pollard to lead the organisation as caretaker until the end of February. World powers remain divided over a permanent successor.\n\nDisagreement among the Security Council's permanent members over who should take over has made a temporary appointment necessary, with positions still split.\n\nPollard is a diplomat with many years of experience in senior UN management, having been responsible for the organisation's internal administration.\n\nEnsuring the UN's day-to-day work continues without disruption during the interim period is seen as essential, while negotiations over a permanent secretary-general are expected to continue."}, {"id": 10, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Giovanni%20Zanchini%20-%20Marcia%20della%20pace%20Trieste%20-%20Sarajevo%201991%20%2801%29.jpg?width=760", "title": "Европын Холбоо Украинд бараг 10 тэрбум еврогийн тусламж зарлалаа", "titleEn": "EU announces nearly €10 billion in aid for Ukraine", "time": "2 цаг", "timeEn": "2 hrs", "text": "Европын Холбоо Украинд бараг 10 тэрбум еврогийн шинэ тусламж үзүүлэхээ зарлалаа. Тусламж нь дайны нөхцөлд байгаа тус улсын төсвийн хэрэгцээ болон сэргээн босголтын ажлыг дэмжихэд чиглэх юм.\n\nОХУ-ын түрэмгийлэл эхэлснээс хойш Европын Холбоо болон түүний гишүүн орнууд Украинд санхүү, хүмүүнлэг болон цэргийн дэмжлэгийг тасралтгүй үзүүлсээр ирсэн. Шинэ багц нь энэ дэмжлэгийн үргэлжлэл бөгөөд өвлийн улиралд эрчим хүчний дэд бүтцийг хамгаалах хэрэгцээ нэмэгдэж буй үед зарлагдаж байгаагаараа онцлог юм.\n\nТусламжийн зарцуулалтын нөхцөл болон хуваарилалтын дэлгэрэнгүйг Европын Комисс болон Украины тал хамтран эцэслэн тохирч, гишүүн орнуудын зөвшөөрлийг авах шатанд байна.\n\nУкраины удирдлага Европын түншүүддээ талархал илэрхийлж, тусламж нь улс орны эдийн засаг, нийгмийн үйлчилгээний тасралтгүй байдлыг хангахад чухал ач холбогдолтойг онцолсон байна.", "textEn": "The European Union has announced nearly €10 billion in new aid for Ukraine. The assistance is intended to support the war-torn country's budget needs and reconstruction work.\n\nSince Russia's invasion began, the EU and its member states have provided continuous financial, humanitarian and military support to Ukraine. The new package continues that support and comes as the need to protect energy infrastructure grows during the winter season.\n\nThe European Commission and the Ukrainian side are finalising the conditions and allocation of the aid, which then requires approval by member states.\n\nUkraine's leadership thanked its European partners, stressing that the assistance is vital for keeping the economy and public services running."}, {"id": 11, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Circuit%20board%2C%201%2C%20Esbjerg.jpg?width=760", "title": "АНУ-ын Конгресс хиймэл оюуны чипийн экспортыг хязгаарлах хуулийг баталлаа", "titleEn": "US Congress passes bill tightening AI chip exports to China", "time": "2 цаг", "timeEn": "2 hrs", "text": "АНУ-ын Конгресс дэвшилтэт хиймэл оюуны чипийн экспортыг, ялангуяа Хятад руу худалдахыг хязгаарлах өргөн хүрээтэй хуулийн төслийг баталлаа. Сенат дахь хэлэлцүүлгийн үеэр Nvidia компанийн эргэн тойрон дахь асуудал болон үндэсний аюулгүй байдлын эрсдэлийг онцгойлон хөндсөн байна.\n\nХууль нь хамгийн дэвшилтэт чипүүдийг стратегийн өрсөлдөгч орнуудад нийлүүлэхийг хориглож, экспортын хяналтыг чангатгах зохицуулалтыг агуулжээ. Дэмжигчид нь энэ алхам хиймэл оюуны технологийн давуу байдлаа хадгалахад шаардлагатай гэж үзэж байгаа бол технологийн компаниуд зах зээлээ алдах эрсдэлийг анхааруулж байна.\n\nБээжингийн зүгээс хуулийн хариуд хатуу байр суурь илэрхийлж, хариу арга хэмжээ авна гэдгээ мэдэгдсэн байна. Европын Холбоо болон Нидерланд зэрэг холбоотон орнууд ч өөрсдийн байр суурийг илэрхийлжээ.\n\nХуулийн төсөл Ерөнхийлөгч Дональд Трампын гарын үсэг зурах шатанд байгаа бөгөөд тэрээр хориг тавих боломжтой талаар мэдээлэл гарч байна. Эцсийн шийдвэр нь дэлхийн чипний зах зээлд томоохон нөлөө үзүүлэх төлөвтэй байна.", "textEn": "The US Congress has passed sweeping legislation restricting exports of advanced artificial intelligence chips, particularly sales to China. During Senate debate, concerns surrounding Nvidia and national security risks were highlighted.\n\nThe law tightens export controls and bans supplying the most advanced chips to strategic rivals. Supporters say the step is necessary to preserve America's AI technology lead, while technology companies warn of losing market share.\n\nBeijing has responded firmly, promising a strong response. Allies including the European Union and the Netherlands have also voiced their positions.\n\nThe bill now awaits President Donald Trump's signature, and reports suggest he may veto it. The final decision is expected to have a major impact on the global chip market."}, {"id": 12, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/1921%20Ho%20Man%20Tin%20firecracker%20factory%20explosion%20site.jpg?width=760", "title": "Сербид үйлдвэр дэлбэрч, амиа алдагсдын тоо 20-д хүрлээ", "titleEn": "Serbia explosives blast death toll rises to 20; Russia denies involvement", "time": "3 цаг", "timeEn": "3 hrs", "text": "Серби улсад тэсрэх бодисын үйлдвэрт гарсан дэлбэрэлтийн улмаас амиа алдсан хүний тоо 20-д хүрсэн талаар мэдээллээ. Дэлбэрэлтийн шалтгааныг тогтоох мөрдөн шалгах ажиллагаа үргэлжилж байна.\n\nОХУ уг дэлбэрэлтэд ямар нэгэн байдлаар холбоотой гэх мэдээллийг няцааж, оролцоогүй гэдгээ албан ёсоор мэдэгдсэн байна. Нөгөө талаас Америкийн тагнуулын мэдээлэлд үндэслэсэн хэвлэлийн мэдээллүүд Оросын оролцоог сэжиглэж байгаа талаар дурдаж байгаа нь асуудлыг улам хурцатгаж байна.\n\nСербийн эрх баригчид хохирогчдын гэр бүлд тусламж үзүүлж, үйлдвэрийн аюулгүй байдлын нөхцөлийг шалгах ажлыг эрчимжүүлжээ. Дэлбэрэлт болсон орчмын оршин суугчдыг аюулгүй газар нүүлгэн шилжүүлсэн байна.\n\nЭнэ хэрэг явдал нь Европ дахь аюулгүй байдлын хурцадмал нөхцөл байдлын дунд гарч байгаа бөгөөд олон улсын хамтын нийгэмлэг мөрдөн шалгах ажиллагааны үр дүнг анхааралтай ажиглаж байна.", "textEn": "The death toll from explosions at an explosives factory in Serbia has risen to 20, according to reports. An investigation into the cause of the blast is under way.\n\nRussia has officially denied any involvement in the explosion. Meanwhile, press reports based on US intelligence have suggested suspected Russian involvement, further raising tensions around the incident.\n\nSerbian authorities are providing assistance to victims' families and have stepped up safety inspections at the plant. Residents near the site were moved to safety.\n\nThe incident comes amid heightened security tensions in Europe, and the international community is watching the investigation closely."}, {"id": 13, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Chief%20of%20Staff%20of%20the%20Joint%20Staff%20of%20the%20Japan%20Self-Defense%20Forces%20Gen.%20K%C5%8Dji%20Yamazaki%20Participates%20in%20a%20Public%20Wreath-Laying%20Ceremony%20at%20the%20Tomb%20of%20the%20Unknown%20Soldier.jpg?width=760", "title": "Японы батлан хамгаалах төсөв 15 дахь жилдээ дээд хэмжээнд хүрч, 410 тэрбум ам.долларын шинэчлэл зарлагдлаа", "titleEn": "Japan's $410 billion defence overhaul; budget to hit record for 15th year", "time": "3 цаг", "timeEn": "3 hrs", "text": "Япон улс 410 тэрбум ам.долларын өртөгтэй батлан хамгаалах салбарын томоохон шинэчлэлийг хэрэгжүүлж байгаа бөгөөд батлан хамгаалах төсөв нь 15 дахь жилдээ дараалан дээд хэмжээнд хүрэхээр байна. Шинэчлэл нь бүс нутгийн аюулгүй байдлын өөрчлөгдөж буй нөхцөл байдалд хариу өгөх зорилготой юм.\n\nХөтөлбөрийн хүрээнд зэвсэгт хүчний тоног төхөөрөмж, пуужингийн хамгаалалт болон алсын тусгалын хүчин чадлыг нэмэгдүүлэхэд ихээхэн хөрөнгө зарцуулахаар төлөвлөжээ. Япон улс батлан хамгаалах зардлаа ДНБ-ий хоёр хувьд хүргэх зорилт тавиад байгаа билээ.\n\nТөсвийн өсөлт нь Хятадын цэргийн идэвхжил болон Умард Солонгосын пуужингийн хөтөлбөртэй холбоотой түгшүүр нэмэгдэж буйтай зэрэгцэн гарч байна. Засгийн газар шинэчлэл нь зөвхөн хамгаалалтын шинжтэй гэдгийг онцолж байгаа юм.\n\nНөгөө талаас батлан хамгаалах зардлын огцом өсөлт нь улсын өрийн хэмжээ болон нийгмийн зардалтай харьцуулсан олон нийтийн хэлэлцүүлгийг дагуулж байна.", "textEn": "Japan is carrying out a $410 billion defence overhaul, with its defence budget set to hit a record for the 15th consecutive year. The overhaul is intended to respond to the changing regional security environment.\n\nUnder the program, major funding is planned for military equipment, missile defence and long-range strike capabilities. Japan has set a target of raising defence spending to two percent of GDP.\n\nThe budget growth comes amid rising concern over China's military activity and North Korea's missile program. The government stresses that the buildup is purely defensive in nature.\n\nAt the same time, the sharp rise in defence spending has fuelled public debate in light of the national debt and social spending needs."}, {"id": 14, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2025%20Skelton%20Gym%20Powerlifting%20Competition%20%289326219%29.jpg?width=760", "title": "Э.Содномпилжээ пара пауэрлифтингийн дэлхийн аварга цолыг хоёр дахь удаагаа хүртлээ", "titleEn": "Sodnompiljee wins second para powerlifting world title", "time": "1 цаг", "timeEn": "1 hr", "text": "Монголын тамирчин Энхбаярын Содномпилжээ пара пауэрлифтингийн дэлхийн аварга шалгаруулах тэмцээнд түрүүлж, дэлхийн аварга цолыг хоёр дахь удаагаа хүртсэн талаар МОНЦАМЭ мэдээллээ. Тэрээр хүнд жингийн ангилалд өрсөлдөж, өрсөлдөгчдөөсөө давуу амжилт үзүүлсэн байна.\n\nЭ.Содномпилжээ нь Монголын пара спортын тэргүүлэх тамирчдын нэг бөгөөд өмнө нь паралимпийн наадам болон дэлхийн аварга шалгаруулах тэмцээнээс медаль хүртэж байсан туршлагатай. Энэ удаагийн ялалт нь түүний тогтвортой өндөр амжилтыг дахин баталлаа.\n\nПара пауэрлифтинг нь хөгжлийн бэрхшээлтэй тамирчдын дунд зохион байгуулагддаг хүндийг өргөлтийн төрөл бөгөөд тамирчдаас асар их хүч чадал, тэсвэр тэвчээр шаарддаг билээ.\n\nТүүний амжилт нь Монголын пара спортын хөгжилд чухал түлхэц болж, залуу тамирчдад урам зориг өгөх үйл явдал боллоо гэж спортын хүрээнийхэн үнэлж байна.", "textEn": "Mongolian athlete Enkhbayaryn Sodnompiljee has won the para powerlifting world championships, claiming the world title for the second time, MONTSAME reported. Competing in the heavyweight class, he outperformed his rivals.\n\nSodnompiljee is one of Mongolia's leading para athletes, with previous medals at the Paralympic Games and world championships. This victory confirms his consistently high level of performance.\n\nPara powerlifting is a bench-press discipline for athletes with disabilities, demanding exceptional strength and endurance.\n\nSports officials say his achievement gives an important boost to Mongolian para sport and inspires young athletes."}, {"id": 15, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/LRMC%20Soldier%20finds%20purpose%20in%20powerlifting%20%287348222%29.jpg?width=760", "title": "Тамирчин Одон Азийн пауэрлифтингийн аварга боллоо", "titleEn": "Athlete Odon crowned Asian powerlifting champion", "time": "2 цаг", "timeEn": "2 hrs", "text": "Монголын тамирчин Одон пауэрлифтингийн Азийн аварга шалгаруулах тэмцээнд түрүүлж, тивийн аварга цол хүртсэн талаар МОНЦАМЭ мэдээллээ. Тэрээр өөрийн жингийн ангилалд нийлбэр дүнгээр өрсөлдөгчдөө тэргүүлсэн байна.\n\nПауэрлифтинг нь суулт, хэвтээ шахалт болон таталт гэсэн гурван өргөлтийн нийлбэрээр аваргыг тодруулдаг хүчний спорт юм. Азийн аварга шалгаруулах тэмцээнд тивийн шилдэг тамирчид оролцож, жин тус бүрээр өрсөлддөг билээ.\n\nМонголын пауэрлифтингийн тамирчид сүүлийн жилүүдэд тив, дэлхийн тэмцээнээс тогтмол медаль хүртэж, тус спортын хөгжил эрчимтэй урагшилж байгааг энэ амжилт харууллаа.\n\nТамирчны дараагийн зорилго нь дэлхийн аварга шалгаруулах тэмцээнд оролцож, Монголынхоо нэрийг өндөрт өргөх явдал юм.", "textEn": "Mongolian athlete Odon has won the Asian powerlifting championships to become continental champion, MONTSAME reported. He topped his weight class on total lifted weight.\n\nPowerlifting is a strength sport in which champions are decided by the combined total of three lifts: the squat, bench press and deadlift. The Asian championships bring together the continent's best lifters across weight classes.\n\nThe result shows the rapid progress of Mongolian powerlifting, whose athletes have regularly won medals at continental and world events in recent years.\n\nThe athlete's next goal is to compete at the world championships and raise Mongolia's name on the global stage."}, {"id": 16, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gorkhi-Terelj%20National%20Park%2C%20Mongolia%20%28149196365%29.jpg?width=760", "title": "Монголын уламжлалт мал эмнэлгийн зан үйлийг ЮНЕСКО яаралтай хамгаалах жагсаалтад орууллаа", "titleEn": "UNESCO lists Mongolia's traditional veterinary practices for urgent safeguarding", "time": "2 цаг", "timeEn": "2 hrs", "text": "ЮНЕСКО Монголын уламжлалт мал эмнэлгийн зан үйлийг яаралтай хамгаалах шаардлагатай биет бус соёлын өвийн жагсаалтад бүртгэсэн талаар МОНЦАМЭ мэдээллээ. Энэ нь нүүдэлчин малчдын олон зууны турш хуримтлуулсан малын эрүүл мэндийг хамгаалах мэдлэг, арга туршлагыг олон улсад хүлээн зөвшөөрсөн үйл явдал юм.\n\nУламжлалт мал эмнэлгийн зан үйлд ургамлын гаралтай эм бэлдмэл, хатгуур, төөнүүр зэрэг олон төрлийн арга багтдаг бөгөөд эдгээр нь үе дамжин малчдын дунд уламжлагдан иржээ. Гэвч амьдралын хэв маяг өөрчлөгдөхийн хэрээр энэ мэдлэгийг тээгчдийн тоо цөөрч байгаа нь яаралтай хамгаалах шалтгаан болсон байна.\n\nЖагсаалтад бүртгэгдсэнээр Монгол Улс уг өвийг баримтжуулах, залуу малчдад зааж сургах болон судалгаа шинжилгээ хийх чиглэлээр олон улсын дэмжлэг авах боломж нээгдэж байна.\n\nСоёлын өвийн мэргэжилтнүүд уламжлалт мэдлэгийг орчин үеийн мал эмнэлгийн шинжлэх ухаантай хослуулан хөгжүүлэх нь малын эрүүл мэнд, малчдын амьжиргаанд эерэг нөлөөтэй гэж үзэж байна.", "textEn": "UNESCO has inscribed Mongolia's traditional veterinary practices on its List of Intangible Cultural Heritage in Need of Urgent Safeguarding, MONTSAME reported. The listing recognises internationally the knowledge and techniques nomadic herders have accumulated over centuries to protect animal health.\n\nTraditional veterinary practices include herbal remedies, cauterisation and other techniques passed down through generations of herders. As lifestyles change, the number of knowledge holders is shrinking, which prompted the urgent safeguarding listing.\n\nThe inscription opens opportunities for Mongolia to receive international support for documenting the heritage, teaching it to young herders and conducting research.\n\nHeritage experts say combining traditional knowledge with modern veterinary science would benefit animal health and herders' livelihoods."}, {"id": 17, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Jessica%20Minh%20Anh%20at%20Runway%20on%20the%20Runway%20Fashion%20and%20Sustainability%20Show%202020.jpg?width=760", "title": "«Гоёл» наадмын шилдэг загвар өмсөгчөөр Дэлгэрмаа тодорлоо", "titleEn": "Delgermaa named top model at 38th “Goyol” fashion festival", "time": "3 цаг", "timeEn": "3 hrs", "text": "Загварын «Гоёл» наадмын 38 дахь удаагийн арга хэмжээ болж, шилдэг загвар өмсөгчөөр Дэлгэрмаа тодорсон талаар МОНЦАМЭ мэдээллээ. Наадам нь Монголын хувцас загварын салбарын оны онцлох арга хэмжээний нэг билээ.\n\n«Гоёл» наадам олон жилийн турш дотоодын дизайнеруудын бүтээлийг танилцуулж, шинэ залуу загвар өмсөгчдийг нээн гаргах талбар болж ирсэн. Энэ удаагийн наадамд дизайнерууд уламжлалт хэв маягийг орчин үеийн чиг хандлагатай хослуулсан бүтээлүүдээ толилуулсан байна.\n\nШилдэг загвар өмсөгчийн шагнал нь тайзны алхаа, дүр төрх болон мэргэжлийн ур чадварыг цогцоор нь үнэлэн олгодог бөгөөд Дэлгэрмаа шүүгчдийн өндөр үнэлгээг авчээ.\n\nМонголын хувцас загварын салбар сүүлийн жилүүдэд ноос, ноолуур зэрэг дотоодын түүхий эдийг ашигласан бүтээгдэхүүнээрээ олон улсын зах зээлд гарах оролдлогоо эрчимжүүлж байгаа билээ.", "textEn": "The 38th edition of the “Goyol” fashion festival has been held, with Delgermaa named top model, MONTSAME reported. The festival is one of the highlights of the year for Mongolia's fashion industry.\n\nOver the years, Goyol has served as a platform showcasing domestic designers' work and discovering new modelling talent. This year's designers presented creations combining traditional motifs with contemporary trends.\n\nThe top model award is given based on runway walk, look and professional skill, and Delgermaa received high marks from the jury.\n\nMongolia's fashion industry has in recent years stepped up efforts to reach international markets with products made from domestic raw materials such as wool and cashmere."}, {"id": 18, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/45th%20Space%20Wing%20Supports%20Successful%20Falcon%209%20SAOCOM%201B%20Launch%2002.jpg?width=760", "title": "SpaceX Starship-ийн хурдасгуурыг дахин барьж авч, давхар буулт хийхэд ойртлоо", "titleEn": "SpaceX catches Starship booster again, nears first double recovery", "time": "3 цаг", "timeEn": "3 hrs", "text": "SpaceX компани Starship пуужингийн ээлжит туршилтын нислэгийг хийж, аварга хурдасгуурыг хөөргөх цамхагийн тусламжтайгаар дахин амжилттай барьж авсан талаар мэдээллээ. Ингэснээр компани хөлөг болон хурдасгуурыг хоёуланг нь буцаан авчрах «давхар буулт» хийх зорилгодоо нэг алхам ойртож байна.\n\nStarship нь хүн төрөлхтний бүтээсэн хамгийн том пуужингийн систем бөгөөд Сансар огторгуйн хөлөг болон Super Heavy хурдасгуураас бүрдэнэ. Системийг бүрэн дахин ашиглах боломжтой болгох нь сансрын нислэгийн өртгийг эрс бууруулах зорилготой билээ.\n\nТуршилтын 16 дахь нислэгийн үеэр хурдасгуурыг амжилттай барьж авсан нь өмнөх туршилтуудын амжилтыг давтсан үзүүлэлт боллоо. Дараагийн шатанд сансрын хөлгийг өөрөө аюулгүй буцаан буулгах нь гол сорилт хэвээр байна.\n\nSpaceX-ийн төлөвлөгөө ёсоор Starship нь ирээдүйд Сар болон Ангараг руу хийх нислэгүүдийн гол тээврийн хэрэгсэл болох бөгөөд NASA-гийн Артемис хөтөлбөрт ч чухал үүрэг гүйцэтгэх юм.", "textEn": "SpaceX has conducted another Starship test flight and once again successfully caught the giant booster using the launch tower, according to reports. The company is now a step closer to its goal of a 'double recovery' — bringing back both the spacecraft and the booster.\n\nStarship is the largest rocket system ever built, consisting of the Starship spacecraft and the Super Heavy booster. Making the system fully reusable is aimed at drastically cutting the cost of spaceflight.\n\nCatching the booster during the 16th test flight repeats the success of earlier trials. The main remaining challenge is bringing the spacecraft itself safely back.\n\nUnder SpaceX's plans, Starship will be the main vehicle for future missions to the Moon and Mars and will play a key role in NASA's Artemis program."}, {"id": 19, "cat": "oron-nutag", "region": "khovd", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Landscape%20with%20Clouds%20%2823155936319%29%20%283%29.jpg?width=760", "title": "Ховд аймаг байгаль хамгаалагчдаа байгаль орчны хяналт, хамгааллын сургалтад хамрууллаа", "titleEn": "Khovd aimag trains rangers in environmental monitoring and conservation", "time": "3 цаг", "timeEn": "3 hrs", "text": "Ховд аймаг байгаль хамгаалагчдаа байгаль орчны хяналт, мониторинг болон хамгааллын чиглэлээр сургалтад хамруулсан талаар МОНЦАМЭ мэдээллээ. Сургалтаар байгаль хамгаалагчдын мэргэжлийн ур чадварыг дээшлүүлэхэд анхаарсан байна.\n\nХовд аймаг нь Хар-Ус нуур, Ховд гол зэрэг усны баялаг нөөцтэй, мөн ховор ан амьтдын амьдрах орчин болсон тусгай хамгаалалттай газар нутаг олонтой аймаг юм. Байгаль хамгаалагчид эдгээр нутагт хууль бус ан, загас агнуураас сэргийлэх, байгалийн нөөцийн ашиглалтад хяналт тавих үүрэгтэй ажилладаг.\n\nСургалтын хүрээнд хяналт шалгалтын арга зүй, зэрлэг амьтдын тооллого болон орчин үеийн технологи, тоног төхөөрөмж ашиглах талаар дадлага олгосон байна.\n\nАймгийн зүгээс байгаль хамгаалагчдын ажиллах нөхцөл, хангамжийг сайжруулах чиглэлээр цаашид ч арга хэмжээ авч ажиллахаа мэдэгдлээ.", "textEn": "Khovd aimag has trained its rangers in environmental monitoring and conservation, MONTSAME reported. The training focused on improving the rangers' professional skills.\n\nKhovd aimag is rich in water resources such as Lake Khar-Us and the Khovd River and has many protected areas that are habitats for rare wildlife. Rangers work to prevent illegal hunting and fishing and to monitor the use of natural resources in these areas.\n\nThe training covered inspection methods, wildlife counting and the use of modern technology and equipment through practical exercises.\n\nThe aimag said it will continue measures to improve rangers' working conditions and supplies."}];

const RATES = {"date": "2026-12-23", "items": [{"code": "USD", "mnt": 3625.47, "chg": 1}, {"code": "EUR", "mnt": 3874.36, "chg": 1}, {"code": "JPY", "mnt": 22.41, "chg": 0}, {"code": "CNY", "mnt": 540.42, "chg": 1}, {"code": "KRW", "mnt": 2.72, "chg": 0}, {"code": "RUB", "mnt": 43.54, "chg": 0}, {"code": "GBP", "mnt": 4625.52, "chg": 0}]};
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
    "temp": 2,
    "code": 0
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": 1,
    "code": 2
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -7,
    "code": 1
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": 3,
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
