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

// ===== Бодит мэдээнүүд (2026-12-28) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788752202%29.jpg?width=1000", "text": "Улсын Их Хурлын намрын ээлжит чуулганы арванхоёрдугаар сарын 25-ны нэгдсэн хуралдаанд асуулгын цагаар Ерөнхий сайд Н.Учрал гишүүдийн асуултад хариуллаа. Ардчилсан намын бүлгийн дарга Б.Түвшин хариуцлагагүй зудын асуудал, үнийн өсөлтийг хөндөж, инфляц оны эхэнд 6.5 хувь байсан бол одоо 14 хувьд, хүнсний үнийн өсөлт 19 хувьд хүрснийг онцолсон юм.\n\nЕрөнхий сайд хариуд нь эдийн засгийн өсөлт 7.2 хувьтай, экспорт өмнөх оны мөн үеэс 51 хувиар нэмэгдсэн ч инфляцын дарамт иргэдийн бодит орлогод нөлөөлж байгааг хүлээн зөвшөөрлөө. Төрийн өмчит уул уурхайн компаниуд нэг их наяд төгрөгийн цэвэр ашиг төсөвт төвлөрүүлсэн бөгөөд ирэх жил төсвөөр дамжуулан 3.5 их наяд төгрөгийн татварын хөнгөлөлт үзүүлж, тэтгэвэр, тэтгэмжийг нэмэгдүүлэх бодлого баримтална гэв.\n\nМалчдын орлогыг хамгаалах чиглэлээр ирэх жилээс малчид банкнаас шугам үүсгэн, ченжийн тогтолцоогүйгээр бүтээгдэхүүнээ борлуулах боломж бүрдүүлнэ гэж Ерөнхий сайд мэдэгдлээ. Энэ нь мал, мах, түүхий эдийн борлуулалтын дундын зуучлалын зардлыг бууруулж, малчдын гарт очих үнийг нэмэгдүүлэх зорилготой юм.\n\nЭрчим хүчний салбарт 4.5 тэрбум төгрөг шийдвэрлэж ТЭЦ-4-т засвар үйлчилгээ хийсэн, тавдугаар цахилгаан станцын ажил эхэлсэн, Багануурт нүүрсний пиролизын үйлдвэр баригдаж байгааг тэрбээр танилцууллаа. Мөн сайжруулсан түлшний асуудалд арга хэмжээ авч, ургац хураалт дотоодын хэрэгцээг бүрэн хангах нөхцөл бүрдсэнийг дурдав.\n\nЗасгийн газрын өргөн мэдүүлсэн төсөв 2027 оны нэгдүгээр сарын 1-нээс хэрэгжиж эхлэх бөгөөд мөнгөний бодлогыг төсвийн бодлоготой уялдуулах нь үнийн өсөлтийг бууруулахад түлхэц өгнө гэж Ерөнхий сайд итгэлтэй байгаагаа илэрхийллээ. Асуулгын цагт жижиг, дунд үйлдвэрийн зээл, ажилгүйдэл, нийслэлийн агаарын бохирдлын асуудал ч хөндөгдсөн байна.", "textEn": "At the December 25 plenary session of Parliament's autumn sitting, Prime Minister N. Uchral answered lawmakers' questions during question time. Democratic Party caucus leader B. Tuvshin raised the issue of irresponsible dzud losses and price growth, noting that inflation had climbed from 6.5 percent at the start of the year to 14 percent, with food prices up 19 percent.\n\nThe Prime Minister acknowledged that while economic growth stands at 7.2 percent and exports have risen 51 percent year on year, inflationary pressure is eroding real incomes. State-owned mining companies have paid one trillion tugriks in net profit into the budget, and next year the government plans 3.5 trillion tugriks in tax relief alongside higher pensions and benefits.\n\nTo protect herders' incomes, the Prime Minister said that from next year herders will be able to open bank credit lines and sell their products without the middleman system. The move aims to cut intermediary costs in livestock, meat and raw material sales and raise the prices herders actually receive.\n\nHe also reported that 4.5 billion tugriks had been allocated for maintenance at Thermal Power Plant No. 4, work on the fifth power plant has begun, and a coal pyrolysis plant is under construction in Baganuur. Measures have been taken on improved fuel, and this year's harvest fully covers domestic needs.\n\nThe government-submitted budget takes effect on January 1, 2027, and the Prime Minister expressed confidence that aligning monetary policy with fiscal policy will help bring price growth down. Lawmakers also raised SME lending, unemployment and the capital's air pollution.", "time": "25 мин", "timeEn": "25 min", "title": "Ерөнхий сайд Н.Учрал: Ирэх жилээс малчид банкаар дамжуулан ченжгүйгээр борлуулалт хийнэ", "titleEn": "PM Uchral: From next year herders will sell through banks without middlemen"}, {"cat": "uls-tor", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Beverley%20Guildhall%20Courtroom.jpg?width=760", "text": "Улсын Их Хурлын байнгын хорооны хуралдаанаар авлигын гэмт хэргийн улмаас олж авсан хууль бус хөрөнгийг хураан авах тухай хуулийн төслийг хэлэлцэж, дэмжлээ гэж МОНЦАМЭ агентлаг мэдээллээ.\n\nТөсөл нь авлига, албан тушаалын гэмт хэрэгт холбогдсон этгээдийн хууль бусаар олсон орлого, эд хөрөнгийг шүүхийн шийдвэрээр хурааж, улсын төсөвт төвлөрүүлэх эрх зүйн механизмыг тодорхой болгоход чиглэж байна. Хууль санаачлагчид хөрөнгийн гарал үүслийг нотолж чадаагүй тохиолдолд хураах үндэслэл бүрдэнэ гэж тайлбарлаж байна.\n\nХэлэлцүүлгийн үеэр гишүүд хүний эрх, өмчлөх эрхийн баталгаа болон шүүхийн хараат бус байдлыг хангах асуудлыг хөндөж, төслийг чуулганы нэгдсэн хуралдаанаар хэлэлцүүлэхээр шилжүүллээ.", "textEn": "A parliamentary standing committee has discussed and supported a bill on confiscating assets obtained illegally through corruption offences, MONTSAME reported.\n\nThe bill aims to clarify the legal mechanism for seizing, by court decision, income and property illegally acquired by persons involved in corruption and abuse-of-office crimes, and transferring them to the state budget. The initiators explain that confiscation grounds arise where the origin of assets cannot be proven.\n\nDuring the debate, members raised the protection of human rights and property rights as well as judicial independence, and referred the bill to the plenary session for further discussion.", "time": "40 мин", "timeEn": "40 min", "title": "Авлигын хэргээр хууль бус хөрөнгийг хураах хуулийн төслийг байнгын хороо дэмжлээ", "titleEn": "Parliamentary committee backs bill on confiscating illicit assets in corruption cases"}, {"cat": "uls-tor", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Income-tax-491626%201920%20%281%29.jpg?width=760", "text": "Татварын өр нь 10 сая төгрөгөөс бага иргэн, аж ахуйн нэгжийн банкны дансыг битүүмжлэхгүй байх зохицуулалт хэрэгжиж байгааг МОНЦАМЭ агентлаг мэдээллээ.\n\nЭнэхүү арга хэмжээ нь бага хэмжээний өртэй татвар төлөгчдийн өдөр тутмын үйл ажиллагаа, цалин хөлс, төлбөр тооцоог тасалдуулахгүй байх, бизнесийн орчныг дэмжих зорилготой юм. Татварын байгууллага өр барагдуулахдаа эхлээд мэдэгдэл хүргэх, тохиролцоо хийх зэрэг шат дараалсан арга хэмжээг хэрэглэнэ.\n\nХарин их хэмжээний өрийг санаатайгаар төлөхөөс зайлсхийсэн тохиолдолд хуульд заасан хариуцлага, албадлагын арга хэмжээ хэвээр үйлчлэх юм байна.", "textEn": "Bank accounts of citizens and businesses whose tax debts are below 10 million tugriks will not be frozen, MONTSAME reported.\n\nThe measure is intended to keep small debtors' daily operations, salaries and payments running without interruption and to support the business environment. Tax authorities will first apply graduated steps such as notifications and settlement agreements when collecting debts.\n\nForced measures and liability under the law will still apply to those who deliberately evade paying large tax debts.", "time": "1 цаг", "timeEn": "1 hour", "title": "10 сая төгрөгөөс бага татварын өртэй бол дансыг нь битүүмжлэхгүй", "titleEn": "No account freezes for tax debts under MNT 10 million"}, {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian-Russian%20Joint%20School.jpg?width=760", "text": "Суурь боловсролын сургалтын хөтөлбөрийг шинэчлэх асуудлаар холбогдох байгууллагууд хэлэлцүүлэг өрнүүллээ гэж МОНЦАМЭ агентлаг мэдээллээ.\n\nХэлэлцүүлгээр сурагчдын ачааллыг бууруулах, мэдлэгээс гадна ур чадвар, бүтээлч сэтгэлгээг хөгжүүлэх, дижитал болон амьдрах ухааны агуулгыг нэмэгдүүлэх чиглэлүүдийг хөндсөн байна. Багш нарын ачаалал, сургалтын хэрэглэгдэхүүний хангамж ч яригдсан сэдвүүдийн нэг байлаа.\n\nШинэчилсэн хөтөлбөрийг туршилтаар нэвтрүүлж, үр дүнг нь үнэлсний дараа улсын хэмжээнд үе шаттайгаар хэрэгжүүлэхээр төлөвлөж байгаа ажээ.", "textEn": "Stakeholders have held discussions on reforming the basic education curriculum, MONTSAME reported.\n\nThe talks covered reducing pupils' workload, developing skills and creative thinking alongside knowledge, and expanding digital and life-skills content. Teachers' workload and the supply of teaching materials were also among the topics raised.\n\nThe revised curriculum is planned to be piloted first, with nationwide phased implementation to follow after an evaluation of the results.", "time": "1 цаг", "timeEn": "1 hour", "title": "Суурь боловсролын сургалтын хөтөлбөрийн шинэчлэлийг хэлэлцлээ", "titleEn": "Basic education curriculum reform discussed"}, {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ceremony%20celebrating%20National%20Medal%20of%20Honor%20Day%20at%20the%20Tomb%20of%20the%20Unknown%20Soldier%2C%20Arlington%20National%20Cemetery%2C%20Virginia%20on%20March%2025%2C%202025%20-%209.jpg?width=760", "text": "Гаити улсад энхийг дэмжих ажиллагаанд үүрэг гүйцэтгэж буй Монголын цэргийн алба хаагчдад медаль гардуулсан тухай МОНЦАМЭ агентлаг мэдээллээ.\n\nМонгол Улс НҮБ-ын энхийг дэмжих ажиллагаанд олон жилийн турш тогтвортой оролцож ирсэн бөгөөд манай цэргийн алба хаагчид сахилга бат, мэргэжлийн ур чадвараараа олон улсад үнэлэгддэг. Гаити дахь бие бүрэлдэхүүн аюулгүй байдлыг хангах, хүмүүнлэгийн ажиллагаанд дэмжлэг үзүүлэх үүрэг гүйцэтгэж байна.\n\nМедаль гардуулах ёслолд ажиллагааны удирдлага оролцож, үүргээ нэр төртэй биелүүлж буй алба хаагчдад талархал илэрхийлжээ.", "textEn": "Mongolian military personnel serving in the peace support operation in Haiti have been awarded medals, MONTSAME reported.\n\nMongolia has contributed steadily to UN peacekeeping operations for many years, and its service members are recognised internationally for their discipline and professionalism. The contingent in Haiti is tasked with supporting security and humanitarian operations.\n\nThe operation's leadership attended the medal ceremony and thanked the personnel for carrying out their duties with honour.", "time": "2 цаг", "timeEn": "2 hours", "title": "Гаитид үүрэг гүйцэтгэж буй цэргийн алба хаагчдад медаль гардууллаа", "titleEn": "Military personnel serving in Haiti receive medals"}, {"cat": "ediin-zasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "text": "Монголын үнэт цаасны зах зээлийн нийт гүйлгээ 2 их наяд төгрөгт хүрсэн тухай МОНЦАМЭ агентлаг мэдээллээ.\n\nХөрөнгийн зах зээлийн идэвх өссөн нь хувьцаа, бондын арилжаа нэмэгдсэн, шинэ бүтээгдэхүүнүүд гарсан, хөрөнгө оруулагчдын тоо өссөнтэй холбоотой гэж салбарынхан тайлбарлаж байна. Ялангуяа дотоодын жижиг хөрөнгө оруулагчдын оролцоо тэлж байгаа нь онцлог юм.\n\nМэргэжилтнүүд зах зээлийн гүнзгийрэлт нь аж ахуйн нэгжүүд банкны зээлээс гадна хөрөнгийн зах зээлээс санхүүжилт татах боломжийг өргөжүүлж, эдийн засгийн төрөлжилтөд эерэг нөлөөтэйг онцолж байна.", "textEn": "Total transactions on Mongolia's securities market have reached 2 trillion tugriks, MONTSAME reported.\n\nIndustry participants attribute the higher market activity to increased trading in shares and bonds, the launch of new products and a growing number of investors. A notable feature is the expanding participation of domestic retail investors.\n\nExperts note that a deeper capital market widens companies' options to raise financing beyond bank loans and contributes positively to economic diversification.", "time": "45 мин", "timeEn": "45 min", "title": "Үнэт цаасны зах зээлийн гүйлгээ 2 их наяд төгрөгт хүрлээ", "titleEn": "Securities market transactions reach MNT 2 trillion"}, {"cat": "ediin-zasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tagil%20fuel%20station%202026.jpg?width=760", "text": "Монгол Улс, ОХУ түлшний тогтвортой нийлүүлэлтийг хангах чиглэлээр тохиролцоонд хүрлээ гэж МОНЦАМЭ агентлаг мэдээллээ. Ерөнхий сайд Н.Учрал ОХУ-ын Эрчим хүчний сайдтай уулзаж, шатахууны хангамжийн асуудлыг хэлэлцсэн байна.\n\nМонгол Улс газрын тосны бүтээгдэхүүний хэрэгцээгээ бараг бүхэлд нь импортоор хангадаг тул нийлүүлэлтийн тасралтгүй байдал нь үнийн тогтвортой байдал, өвлийн улирлын бэлтгэлд шууд нөлөөлдөг. Талууд нийлүүлэлтийн хуваарь, хэмжээг урьдчилан тохиролцож, саатал гарахаас сэргийлэх хамтын ажиллагааг бэхжүүлэхээр болсон байна.\n\nМөн УИХ-ын дэд дарга Оросын талтай уулзалт хийж, эрчим хүчний салбарын хамтын ажиллагааны асуудлыг хэлэлцжээ.", "textEn": "Mongolia and Russia have reached an agreement to ensure stable fuel supplies, MONTSAME reported. Prime Minister N. Uchral met Russia's Minister of Energy to discuss fuel supply issues.\n\nAs Mongolia meets almost all of its petroleum product needs through imports, uninterrupted supply directly affects price stability and winter preparedness. The two sides agreed to coordinate supply schedules and volumes in advance and to strengthen cooperation to prevent disruptions.\n\nA Deputy Chair of Parliament also met the Russian side to discuss cooperation in the energy sector.", "time": "1 цаг", "timeEn": "1 hour", "title": "Монгол, Орос түлшний тогтвортой нийлүүлэлтийг хангахаар тохиролцов", "titleEn": "Mongolia and Russia agree to ensure stable fuel supplies"}, {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Beirut%20Corniche%2C%20Beirut%2C%20Lebanon.jpg?width=760", "text": "Израилын арми Бейрутын өмнөд хэсэгт агаарын цохилт өгч, Хезболла бүлэглэлийн штабын дарга Билал Абу Иссаг устгаснаа мэдэгдлээ. Хезболла түүний үхлийг баталж, ням гарагт Бейрут орчимд оршуулгын ёслол болсон байна.\n\nҮүний дараа Израилын тал Ливаны зүүн хэсэг, Бекаа хөндийд хэд хэдэн цохилт өгсөн тухай олон улсын хэвлэлүүд мэдээллээ. Ливаны Ерөнхийлөгч үүнийг аюултай хурцадмал байдал гэж үнэлжээ.\n\nЭнэ нь Израилын шинэ удирдлагын үед Хезболлагийн өндөр албан тушаалтанд өгсөн анхны цохилт болж, бүс нутгийн хурцадмал байдлыг улам нэмэгдүүлж байна гэж ажиглагчид үзэж байна.", "textEn": "The Israeli military said it killed Hezbollah's chief of staff Bilal Abu Issa in an airstrike south of Beirut. Hezbollah confirmed his death, and a funeral was held near Beirut on Sunday.\n\nIsrael then launched waves of strikes on eastern Lebanon, including the Bekaa Valley, international media reported. Lebanon's president described the strikes as a dangerous escalation.\n\nObservers say this was the first strike on a senior Hezbollah figure under Israel's new leadership and that it further raises tensions in the region.", "time": "30 мин", "timeEn": "30 min", "title": "Израил Хезболлагийн штабын даргыг устгаснаа зарлаж, Ливанд цохилтоо үргэлжлүүлэв", "titleEn": "Israel says it killed Hezbollah's chief of staff as strikes on Lebanon continue"}, {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-9014%20Kyiv%20Sofia%202%20RB%2024.jpg?width=760", "text": "Зул сарын 48 цагийн гал зогсоолт дууссаны дараа Орос Украины нутаг дэвсгэрт пуужин, дроны цохилтоо сэргээлээ. Украины эрх баригчдын мэдээлснээр ням гарагийн халдлагуудад 12-оос доошгүй хүн амиа алдаж, олон хүн шархадсан байна.\n\nЕрөнхийлөгч Володимир Зеленский Киев дэх цахилгаан станцад өгсөн цохилтод Хойд Солонгосын үйлдвэрийн баллистик пуужин ашигласан гэж мэдэгдээд, Орос шинэ томоохон халдлагуудад зориулж пуужин нөөцөлж байгааг анхааруулав. Киевт болсон халдлагаар нэг хүн амиа алдаж, 13 хүн эмнэлэгт хүргэгдсэн бол Запорожье дахь есөн давхар орон сууцны байранд өгсөн цохилтоор нэг хүн нас барж, дөрвөөс доошгүй хүн шархаджээ.\n\nТалууд дараагийн гал зогсоолтын талаарх байр сууриа хараахан нэгтгээгүй байгаа тул оны сүүлийн өдрүүдэд халдлага үргэлжлэх эрсдэл өндөр хэвээр байна.", "textEn": "After the 48-hour Christmas ceasefire expired, Russia resumed missile and drone strikes across Ukraine. Ukrainian authorities said Sunday's attacks killed at least 12 people and wounded many others.\n\nPresident Volodymyr Zelenskyy said Russia used North Korean-made ballistic missiles against a power plant in Kyiv and warned that Moscow is stockpiling missiles for new large-scale attacks. The Kyiv strike killed one person and left 13 in hospital, while a strike on a nine-storey apartment building in Zaporizhzhia killed another man and wounded at least four.\n\nWith the sides yet to agree on a next ceasefire, the risk of further attacks remains high in the final days of the year.", "time": "50 мин", "timeEn": "50 min", "title": "Гал зогсоолт дууссаны дараа Орос Украинд өргөн цохилт өгч, 12-оос доошгүй хүн амиа алдав", "titleEn": "Russia strikes Ukraine after ceasefire expires, at least 12 killed"}, {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bg%200374%20Beograd-skup%C5%A1%C4%8Dina%20Trg-sindikatov.jpg?width=760", "text": "Сербийн иргэд ням гарагт шинэ ерөнхийлөгчөө сонгох саналаа өгч байна. Энэхүү сонгууль нь хоёр сарын өмнө оюутны дэмжлэгтэй эвсэл парламентад олонх болсон, мөн зэвсгийн үйлдвэрийн дэлбэрэлтээр 20 хүн амиа алдсан үйл явдлын дараа болж байгаагаараа онцлог юм.\n\nОюутнуудын «Оюутны жагсаалт» хөдөлгөөний дэмжлэгтэй, 65 настай химийн профессор Радомир Сайчич ялах магадлал өндөртэйд тооцогдож байна. Санал авах байрууд орой 20:00 цагт хаагдаж, урьдчилсан дүн 21:00 цагаас хойш гарах төлөвтэй байна.\n\nСонгуулийн дүн нь Сербийн дотоод улс төр болон Европын Холбоотой харилцах чиглэлд чухал нөлөө үзүүлэх тул хөрш орнууд болон олон улсын ажиглагчид анхааралтай ажиглаж байна.", "textEn": "Serbians voted on Sunday to choose their next president. The election comes two months after a student-backed coalition won a parliamentary majority in October, and in the shadow of a munitions plant explosion that killed 20 people.\n\nRadomir Saicic, a 65-year-old chemistry professor backed by the student-led Student List movement, is widely expected to win. Polls close at 8 p.m., with first preliminary results expected after 9 p.m.\n\nNeighbours and international observers are watching closely, as the outcome will shape Serbia's domestic politics and its relations with the European Union.", "time": "2 цаг", "timeEn": "2 hours", "title": "Сербичүүд үйлдвэрийн дэлбэрэлтийн сүүдэр дор шинэ ерөнхийлөгчөө сонгож байна", "titleEn": "Serbia votes for president in election overshadowed by factory blast"}, {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/National-Capitol-and-classic-cars-in-Havana-Cuba-225-031-061A.jpg?width=760", "text": "Кубын Ерөнхийлөгч Мигель Диас-Канель улс нь АНУ-ын болзошгүй цэргийн түрэмгийлэлд бууж өгөхгүй гэж мэдэгдлээ. Сүүлийн өдрүүдэд АНУ-ын цэргийн онгоцууд Флоридад төвлөрч, Кубад агаарын довтолгооноос хамгаалах сургуулилт хийсэн тухай мэдээлэл гарсан юм.\n\nДоминиканы эрх баригчид Куба руу явж байсан хөлөг онгоцноос 70,000 галлон дизель түлш хураан авсан гэж Associated Press мэдээлсэн нь АНУ-ын дарамтын кампанит ажил ширүүсч буйн илрэл гэж ажиглагчид үзэж байна. Флоридад дор хаяж 16 ачаа тээврийн болон түлш цэнэглэгч онгоц байрласан тухай CNN мэдээлжээ.\n\nНям гарагийн оройн байдлаар Кубад АНУ цэргийн ажиллагаа явуулсан тухай мэдээлэл гараагүй бөгөөд Ерөнхийлөгч Трампын шийдвэр гаргах хугацаа нээлттэй хэвээр байна.", "textEn": "Cuban President Miguel Diaz-Canel said the island will not surrender to possible US military aggression. In recent days, US military aircraft have gathered in Florida while Cuba has held air-raid drills, according to reports.\n\nThe Associated Press reported that Dominican authorities seized 70,000 gallons of diesel from a ship headed to Cuba, a step observers see as part of Washington's escalating pressure campaign. CNN reported at least 16 transport and tanker aircraft positioned in Florida.\n\nAs of Sunday evening there was no report of US military action against the island, while President Trump's decision window remains open.", "time": "3 цаг", "timeEn": "3 hours", "title": "АНУ-ын дарамт нэмэгдэх зуур Куба бууж өгөхгүй гэдгээ мэдэгдлээ", "titleEn": "Cuba says it will not surrender as US pressure mounts"}, {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Paro%20Taktsang%2C%20Bhutan%20%28edited%29.jpg?width=760", "text": "Дэлхийн эрүүл мэндийн байгууллага Бутан улсыг хумхаа өвчингүй болсныг албан ёсоор баталгаажууллаа. Бутан нь энэ статуст хүрсэн 48 дахь улс болж байна.\n\nХумхааг устгах нь олон жилийн турш үргэлжилсэн урьдчилан сэргийлэлт, эрт илрүүлэг, эмчилгээний хүртээмж болон шумуулын хяналтын цогц ажлын үр дүн юм. Хималайн бүс нутгийн уулархаг газар зүй нь өвчний тархалтыг хянахад онцгой бэрхшээл учруулдаг байсан ч Бутан тогтвортой санхүүжилт, орон нутгийн оролцоог хангаж чаджээ.\n\nДЭМБ баталгаажуулалтаа хадгалахын тулд тандалт судалгааг үргэлжлүүлэн хийж, импортоор орж ирэх тохиолдлоос сэргийлэх шаардлагатайг анхааруулсан байна.", "textEn": "The World Health Organization has officially certified Bhutan as malaria-free. Bhutan becomes the 48th country to reach this status.\n\nEliminating malaria is the result of years of combined work on prevention, early detection, access to treatment and mosquito control. The mountainous terrain of the Himalayan region posed particular challenges for controlling the disease's spread, but Bhutan sustained funding and community participation.\n\nThe WHO cautioned that surveillance must continue and imported cases must be prevented in order to maintain the certification.", "time": "3 цаг", "timeEn": "3 hours", "title": "ДЭМБ Бутаныг хумхаа өвчингүй улсаар баталгаажууллаа", "titleEn": "WHO certifies Bhutan malaria-free"}, {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial%20view%20of%20a%20busy%20tomato%20market%20in%20Lagos%20Nigeria.jpg?width=760", "text": "Нигерид Зул сарын баярын хүнсний тусламж түгээх үеэр хоёр удаагийн шахцалдаан болж, нийт 39-өөс доошгүй хүн амиа алдлаа гэж орон нутгийн эрх баригчид мэдээллээ.\n\nЭхний хэрэг өмнөд нутгийн Калабар хотод баасан гарагт болж, 19 хүн нас барсан бол бямба гарагт зүүн хойд Баучи мужийн захиргааны байрны гадаа болсон түгээлтийн үеэр хаалга эвдэрч, 20-иос доошгүй эмэгтэй амиа алдсан байна. Мужийн захирагч олон хүн цугларсны улмаас эмх замбараагүй байдал үүссэнийг тайлбарлажээ.\n\nЖил бүрийн баярын үеэр болдог буяны түгээлтүүд дээр аюулгүй байдлын зохион байгуулалт сул байгаа нь ийм эмгэнэлт явдал давтагдах шалтгаан болж байна гэж орон нутгийн хэвлэлүүд шүүмжилж байна.", "textEn": "At least 39 people have died in two stampedes during Christmas food aid distributions in Nigeria, local authorities said.\n\nThe first incident occurred on Friday in the southern city of Calabar, killing 19 people, while on Saturday at least 20 women died when a gate broke during a distribution outside the Bauchi state government building in the northeast. The state governor said the crowd had grown too large to control.\n\nLocal media criticised weak safety organisation at annual holiday charity distributions as a recurring cause of such tragedies.", "time": "4 цаг", "timeEn": "4 hours", "title": "Нигерид Зул сарын хүнсний түгээлтийн үеэр шахцалдаан болж, олон арван хүн амиа алдав", "titleEn": "Christmas food distribution stampedes kill dozens in Nigeria"}, {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Basra%20International%20Stadium%20Opening.JPG?width=760", "text": "Монголын үндэсний шигшээ багийн тамирчид 2026 онд олон улсын тэмцээнүүдээс нийт 164 медаль хүртсэн тухай МОНЦАМЭ агентлаг мэдээллээ.\n\nЭнэ нь жүдо, чөлөөт бөх, бокс, шатар, ой тогтоолт зэрэг олон төрөлд гаргасан амжилтын нийлбэр бөгөөд Монголын тамирчид тивийн болон дэлхийн түвшний тэмцээнүүдэд тогтвортой өрсөлдөж байгааг харуулж байна.\n\nСпортын байгууллагууд ирэх онд болох томоохон тэмцээнүүдэд бэлтгэх, залуу тамирчдыг шигшээ багт дэвшүүлэх ажлыг үргэлжлүүлэхээ мэдэгдсэн байна.", "textEn": "Mongolia's national team athletes won a total of 164 medals at international competitions in 2026, MONTSAME reported.\n\nThe tally combines successes across judo, freestyle wrestling, boxing, chess, memory sports and other disciplines, showing that Mongolian athletes are competing consistently at continental and world level.\n\nSports bodies said they will continue preparing for next year's major events and promoting young athletes into the national teams.", "time": "2 цаг", "timeEn": "2 hours", "title": "Үндэсний шигшээ багийн тамирчид 2026 онд 164 медаль хүртлээ", "titleEn": "National team athletes win 164 medals in 2026"}, {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/BanQi.jpg?width=760", "text": "Монголын шатарчин, их мастер Мөнгөнзул Казахстаны шатрын цомын тэмцээнд түрүүллээ гэж МОНЦАМЭ агентлаг мэдээллээ.\n\nТэмцээнд бүс нутгийн хүчтэй шатарчид оролцсон бөгөөд Мөнгөнзул тогтвортой тоглолт үзүүлж, тэргүүн байрыг эзэлсэн байна. Энэ ялалт нь түүний олон улсын рейтингийг ахиулах ач холбогдолтой юм.\n\nМонголын шатар сүүлийн жилүүдэд залуу их мастеруудын амжилтаар олон улсад байр сууриа бэхжүүлж байгаа бөгөөд холбоо нь ирэх оны хуанли дахь томоохон тэмцээнүүдэд бэлтгэж байна.", "textEn": "Mongolian chess player and grandmaster Mungunzul has won the Kazakhstan Chess Cup, MONTSAME reported.\n\nStrong players from across the region took part in the tournament, where Mungunzul produced a consistent performance to take first place. The victory will boost her international rating.\n\nMongolian chess has been strengthening its international standing in recent years through the success of its young grandmasters, and the federation is preparing for next year's major events.", "time": "5 цаг", "timeEn": "5 hours", "title": "Их мастер Мөнгөнзул Казахстаны шатрын цомд түрүүллээ", "titleEn": "Grandmaster Mungunzul wins Kazakhstan Chess Cup"}, {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/S%C3%BCkhbaatar%20Square.jpg?width=760", "text": "Нийслэлийн төв талбайд өвлийн «Winterland» хотхон нээгдэж, шинэ жилийн уур амьсгалыг бүрдүүлж эхэллээ гэж МОНЦАМЭ агентлаг мэдээллээ.\n\nХотхонд мөсөн гулгуурын талбай, гэрэлтүүлэг чимэглэл, баярын худалдаа, хүүхдүүдэд зориулсан хөтөлбөрүүд багтсан бөгөөд гэр бүлээрээ чөлөөт цагаа өнгөрүүлэх боломжтой юм. Нээлтийн үеэр урлагийн тоглолт зохион байгуулагдсан байна.\n\nӨвлийн хотхон нь баярын өдрүүдэд иргэдийн чөлөөт цагийг зөв боловсон өнгөрүүлэх, хотын өнгө төрхийг нэмэгдүүлэх зорилготой уламжлалт арга хэмжээний нэг болжээ.", "textEn": "A winter 'Winterland' village has opened on the capital's central square, bringing the New Year atmosphere to the city centre, MONTSAME reported.\n\nThe village features an ice rink, festive lighting and decorations, holiday stalls and programmes for children, offering families a place to spend their free time. An arts performance was held at the opening.\n\nThe winter village has become a traditional holiday event aimed at giving residents a pleasant way to spend the festive days and adding to the city's seasonal look.", "time": "4 цаг", "timeEn": "4 hours", "title": "Төв талбайд өвлийн «Winterland» хотхон нээгдлээ", "titleEn": "Central Square Winterland opened in Ulaanbaatar"}, {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Wikimedia%20Foundation%20Servers-8055%2022.jpg?width=760", "text": "Төрийн үйлчилгээг нэгтгэсэн, их өгөгдөл болон хиймэл оюуны технологид суурилсан нэгдсэн дижитал платформ бүтээхээр болсон тухай МОНЦАМЭ агентлаг мэдээллээ.\n\nПлатформ нь салбар бүрийн мэдээллийн системийг холбож, иргэдэд үйлчилгээг нэг цонхоор хүргэх, шийдвэр гаргалтад өгөгдөлд суурилсан дүн шинжилгээ ашиглах боломжийг бүрдүүлэх зорилготой юм. Ингэснээр цаасан бүрдүүлэлт, давхардсан мэдээлэл шаардах явдал буурах төлөвтэй байна.\n\nТөслийг хэрэгжүүлэхдээ мэдээллийн аюулгүй байдал, иргэдийн хувийн мэдээллийг хамгаалах асуудлыг онцгой анхаарах шаардлагатайг мэргэжилтнүүд онцолж байна.", "textEn": "A unified digital platform based on big data and artificial intelligence technologies will be developed to integrate public services, MONTSAME reported.\n\nThe platform aims to connect information systems across sectors, deliver services to citizens through a single window, and enable data-driven analysis in decision-making. Paperwork and repeated requests for the same information are expected to decline as a result.\n\nSpecialists stress that information security and the protection of citizens' personal data must receive particular attention during implementation.", "time": "1 цаг", "timeEn": "1 hour", "title": "Их өгөгдөл, хиймэл оюунд суурилсан нэгдсэн дижитал платформ бүтээнэ", "titleEn": "Unified digital platform to be developed using big data and AI"}, {"cat": "oron-nutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "text": "Баянхонгор аймаг уламжлалт гэр сууцны халаалтын эрчим хүч хэмнэлттэй шийдлүүдийг нэвтрүүлж эхэлсэн тухай МОНЦАМЭ агентлаг мэдээллээ.\n\nШинэ шийдлүүд нь дулаан алдагдлыг бууруулах тусгаарлагч материал, үр ашигтай зуух болон сэргээгдэх эрчим хүчний эх үүсвэрийг хослуулсан бөгөөд түлшний зарцуулалтыг багасгахын зэрэгцээ агаарын бохирдлыг бууруулахад чиглэж байна. Туршилтын үр дүнд хамрагдсан өрхүүд өвлийн улиралд түлшээ мэдэгдэхүйц хэмнэж байгаа ажээ.\n\nАймгийн зүгээс туршлагыг бусад сумдад түгээн дэлгэрүүлэх, өрхүүдэд мэдээлэл, дэмжлэг хүргэх ажлыг үргэлжлүүлэхээр төлөвлөж байна.", "textEn": "Bayankhongor aimag has begun introducing energy-efficient heating solutions for traditional ger homes, MONTSAME reported.\n\nThe new solutions combine insulation materials that reduce heat loss, efficient stoves and renewable energy sources, aiming to cut fuel consumption and reduce air pollution. Households covered by the pilot are reportedly saving a noticeable amount of fuel during the winter season.\n\nThe aimag plans to spread the experience to other soums and continue providing information and support to households.", "time": "6 цаг", "timeEn": "6 hours", "title": "Баянхонгор аймаг гэр хорооллын халаалтын эрчим хүч хэмнэлттэй шийдлийг нэвтрүүлж байна", "titleEn": "Bayankhongor aimag introduces energy-efficient heating solutions for traditional homes"}];

const RATES = {"date": "2026-12-28", "items": [{"code": "USD", "mnt": 3628.19, "chg": 0}, {"code": "EUR", "mnt": 3885.97, "chg": 0}, {"code": "JPY", "mnt": 22.42, "chg": 0}, {"code": "CNY", "mnt": 542.89, "chg": 0}, {"code": "KRW", "mnt": 2.71, "chg": 0}, {"code": "RUB", "mnt": 44.25, "chg": 0}, {"code": "GBP", "mnt": 4642.63, "chg": 0}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -20,
    "code": 2
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": -1,
    "code": 0
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": 0,
    "code": 53
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -4,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -3,
    "code": 77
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
