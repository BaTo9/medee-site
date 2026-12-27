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

// ===== Бодит мэдээнүүд (2026-12-27) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788752202%29.jpg?width=1000", "title": "Шилжилт хөдөлгөөний бүртгэлийг өнөөдрөөс түр зогсоолоо", "titleEn": "Residence transfer registration suspended from today ahead of the presidential election", "time": "20 мин", "timeEn": "20 min", "text": "Монгол Улсын Ерөнхийлөгчийн ээлжит бус сонгуулийн санал авах өдрийг 2027 оны хоёрдугаар сарын 25-нд товлосонтой холбогдуулан иргэний шилжилт хөдөлгөөний бүртгэлийг өнөөдрөөс буюу арванхоёрдугаар сарын 27-ноос эхлэн түр зогсоолоо. Энэхүү хязгаарлалт нь сонгуулийн дүнг олон нийтэд мэдээлсний дараагийн өдрөөс сэргэх юм.\n\nЕрөнхийлөгчийн сонгуулийн тухай хуулийн 25 дугаар зүйлд иргэний шилжилт хөдөлгөөнийг санал авах өдрөөс 60 хоногийн өмнө зогсоож, дүн гарсны маргаашаас сэргээхээр заасан байдаг. Иймээс шилжилт хийлгэхээр төлөвлөж байсан иргэд өчигдрийг хүртэл оршин суугаа газрынхаа Улсын бүртгэлийн хэлтэст хандах буюу E-Mongolia системээр хүсэлтээ гаргах боломжтой байсныг Улсын бүртгэлийн ерөнхий газраас мэдээлсэн.\n\nХарин сонгогчид санал өгөх байраа сонгох боломжтой хэвээр бөгөөд холбогдох өргөдлийг нэгдүгээр сарын 27-ноос хүлээн авч эхлэхээр мэдээлж байна. Гадаадад байгаа иргэд хоёрдугаар сарын 13-14-нд саналаа өгөх бөгөөд дипломат төлөөлөгчийн газруудад нэгдүгээр сарын 4-нөөс мэдэгдэх боломжтой юм.\n\nЭэлжит бус сонгууль нь Ерөнхийлөгч У.Хүрэлсүх албан тушаалаасаа эрт огцорсонтой холбоотойгоор зарлагдсан түүхэн дэх анхны ийм сонгууль болж байна. Сонгуулийн кампанит ажил хоёрдугаар сарын 9-23-нд үргэлжлэхээр төлөвлөгдсөн бөгөөд санал хураалт өвлийн хүнд нөхцөлд болох тул зохион байгуулалтад онцгой анхаарах шаардлагатайг холбогдох байгууллагууд онцолж байна.", "textEn": "Registration of citizens' residence transfers has been suspended from today, December 27, in connection with the extraordinary presidential election scheduled for February 25, 2027. The suspension will remain in force until the day after the election results are made public.\n\nArticle 25 of the Law on Presidential Elections provides that residence transfers must be halted 60 days before polling day and resumed the day after the results are announced. Citizens who had planned to register a move therefore had until yesterday to apply at their local civil registration office or through the E-Mongolia system, the General Authority for State Registration said.\n\nVoters can still choose their polling location, with applications reported to open on January 27. Citizens abroad will vote on February 13-14 after notifying diplomatic missions from January 4.\n\nThe snap election, the first of its kind in Mongolia's history, follows President U. Khurelsukh's early resignation from office. Campaigning is scheduled for February 9-23, and organisers note that voting in harsh winter conditions will require special preparation."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=760", "title": "Гэр бүл, хөдөлмөр, нийгмийн хамгааллын сайдаар Х.Ганхуяг томилогдож, ажлаа хүлээн авлаа", "titleEn": "Kh. Gankhuyag takes office as Minister of Family, Labour and Social Protection", "time": "30 мин", "timeEn": "30 min", "text": "Улсын Их Хурлын намрын ээлжит чуулганы хуралдаанаар Засгийн газрын гишүүнийг чөлөөлөх, томилох тухай Ерөнхий сайд Н.Учралын танилцуулгыг сонсож, Гэр бүл, хөдөлмөр, нийгмийн хамгааллын сайдаар УИХ-ын гишүүн Х.Ганхуягийг томиллоо. Тэрбээр өмнөх сайд Т.Аубакирыг чөлөөлөх шийдвэрийн дараа томилогдсон юм.\n\nГишүүд асуулт асууж, үг хэлж дууссаны дараа шинээр томилогдсон сайд УИХ-д тангараг өргөлөө. Үргэлжлүүлэн тэрбээр Гэр бүл, хөдөлмөр, нийгмийн хамгааллын яаманд очиж, тамгаа хүлээн авснаар үүрэгт ажилдаа албан ёсоор орлоо.\n\nСайдын эрхлэх хүрээнд гэр бүлийн бодлого, хөдөлмөр эрхлэлт, нийгмийн халамж болон тэтгэврийн асуудал багтдаг. Одоогийн байдлаар Нийгмийн халамжийн тухай хуулийн шинэчилсэн найруулгыг УИХ-аар баталсан зэрэг томоохон шинэчлэлүүд салбарт хэрэгжиж байгаа тул шинэ сайдын өмнө эдгээрийг хэрэгжүүлэх үүрэг хүлээж байна.", "textEn": "Parliament has appointed MP Kh. Gankhuyag as Minister of Family, Labour and Social Protection after hearing Prime Minister N. Uchral's presentation on releasing and appointing a member of the Government. He succeeds T. Aubakir, who was released from the post.\n\nAfter members finished their questions and remarks, the newly appointed minister took his oath before the State Great Khural. He then went to the Ministry of Family, Labour and Social Protection, received its seal and formally started work.\n\nThe minister's portfolio covers family policy, employment, social welfare and pensions. Major reforms are under way in the sector, including the revised Law on Social Welfare recently adopted by Parliament, which the new minister will now be responsible for implementing."}, {"id": 3, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=760", "title": "Сонгуулийн ерөнхий хорооны гишүүдийг томиллоо", "titleEn": "Members of the General Election Commission appointed", "time": "45 мин", "timeEn": "45 min", "text": "Улсын Их Хурлын чуулганы нэгдсэн хуралдаанаар Сонгуулийн ерөнхий хорооны гишүүдийг томилох асуудлыг хэлэлцэж шийдвэрлэлээ. Хорооны бүрэлдэхүүнийг шинэчлэх нь ирэх оны хоёрдугаар сарын 25-нд болох Ерөнхийлөгчийн ээлжит бус сонгуулийн бэлтгэлийг хангах чухал алхам болж байна.\n\nСонгуулийн ерөнхий хороо нь сонгуулийн зохион байгуулалт, санал хураалтын бэлтгэл, дүнг нэгтгэх болон сонгогчдын бүртгэлийг хариуцдаг төв байгууллага юм. Ээлжит бус сонгууль нь богино хугацаанд зохион байгуулагдах тул хороонд туршлагатай бүрэлдэхүүн ажиллах нь чухал гэж гишүүд онцолжээ.\n\nОдоогийн байдлаар иргэний шилжилт хөдөлгөөний бүртгэл түр зогссон бөгөөд гадаадад байгаа иргэдийн санал хураалтыг хоёрдугаар сарын 13-14-нд зохион байгуулахаар төлөвлөж байна. Сонгуулийн кампанит ажил хоёрдугаар сарын 9-23-нд үргэлжилнэ.", "textEn": "The plenary sitting of the State Great Khural has considered and resolved the appointment of members of the General Election Commission. Renewing the commission's membership is an important step in preparing for the extraordinary presidential election on February 25 next year.\n\nThe General Election Commission is the central body responsible for organising elections, preparing the vote, tabulating results and maintaining voter registration. As the snap election must be organised in a short timeframe, members stressed the importance of an experienced commission.\n\nResidence transfer registration is currently suspended, voting for citizens abroad is planned for February 13-14, and the election campaign will run from February 9 to 23."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2018%20Warehouse%20fire%20in%20West%20Footscray%20aerial%20view%202.png?width=760", "title": "Хан-Уул дүүрэгт үйлдвэрийн байр шатаж, 70 гаруй алба хаагч галын тархалтыг зогсоолоо", "titleEn": "Fire at an industrial building in Khan-Uul district contained by more than 70 firefighters", "time": "1 цаг", "timeEn": "1 hour", "text": "Нийслэлийн Хан-Уул дүүргийн 16 дугаар хороонд үйлдвэрийн байр шатаж байна гэсэн дуудлага өнөөдөр буюу арванхоёрдугаар сарын 26-ны 05:05 цагт онцгой байдлын байгууллагад иржээ. Дуудлагын дагуу нийслэлийн Гал түймэр унтраах, аврах найман ангийн 70 гаруй алба хаагч, 20 орчим техник хэрэгсэлтэйгээр газар дээр нь ажилласан байна.\n\nГал сөнөөгчид 09:30 цагт галын тархалтыг зогсоож, бүрэн унтраах ажиллагааг үргэлжлүүлжээ. Ажиллагааг ОБЕГ-ын Гал түймэртэй тэмцэх газрын дарга, хурандаа Ц.Нямбаяр удирдлага, зохион байгуулалтаар ханган ажилласан байна.\n\nГалын шалтгаан болон хохирлын хэмжээг холбогдох байгууллагууд тогтоохоор ажиллаж байгаа бөгөөд урьдчилсан мэдээллээр хүний амь нас хохирсон эсэх талаар албан ёсны мэдээлэл гараагүй байна. Онцгой байдлын байгууллагаас өвлийн улиралд галын аюулгүй байдлыг чанд сахихыг аж ахуйн нэгжүүдэд анхааруулж байна.", "textEn": "A call reporting a fire at an industrial building in the 16th khoroo of Khan-Uul district reached the emergency authorities at 05:05 on December 26. More than 70 personnel from eight firefighting and rescue units of the capital, with about 20 vehicles and pieces of equipment, responded to the scene.\n\nFirefighters stopped the spread of the fire at 09:30 and continued work to extinguish it completely. The operation was directed by Colonel Ts. Nyambayar, head of the Firefighting Department of the National Emergency Management Agency.\n\nThe cause of the fire and the extent of the damage are being established by the relevant authorities, and no official information on casualties had been released in preliminary reports. The emergency agency urged businesses to strictly observe fire safety rules during the winter season."}, {"id": 5, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Zud%202.JPG?width=760", "title": "11 аймгийн 45 суманд цагаан зудын нөхцөл бүрджээ", "titleEn": "White dzud conditions reported in 45 soums across 11 provinces", "time": "2 цаг", "timeEn": "2 hours", "text": "Малын өвөлжилтийн нөхцөл байдлын үнэлгээгээр улсын хэмжээнд 11 аймгийн 45 суманд цагаан зудын нөхцөл бүрджээ. Мөн 56 сум зудын эрсдэлд ойртсон байгаа бол Завхан аймгийн Тэс суманд мөсөн зуд бүртгэгдсэн байна.\n\nНийт нутгийн 79 хувь нь цасан бүрхүүлтэй байгаа нь мал бэлчээрлэх боломжийг хязгаарлаж, малчдын өвөлжилтийг хүндрүүлж байна. Цагаан зуд нь цас зузаан орсноос мал бэлчээрээс өвс тэжээл олж идэх боломжгүй болдог бол мөсөн зуд нь гэсэж хөлдсөн мөсөн давхарга бэлчээрийг бүрхсэнээр үүсдэг онцлогтой.\n\nИймээс отор нүүдлийг бэлчээрийн даац, малын тоотой уялдуулан зохицуулах, өвс тэжээлийн нөөцийг бүрдүүлэх ажлыг орон нутгийн удирдлагууд эрчимжүүлж байна. Шадар сайд, Улсын онцгой комиссын дарга Н.Номтойбаяр отрын бүс нутагт малчидтай уулзаж, нөхцөл байдалтай танилцсан байна.", "textEn": "An assessment of wintering conditions has identified white dzud conditions in 45 soums across 11 provinces. A further 56 soums are approaching dzud risk, while an ice dzud has been recorded in Tes soum of Zavkhan province.\n\nSnow covers 79 percent of the country's territory, restricting grazing and making winter harder for herders. A white dzud occurs when deep snow prevents livestock from reaching forage, while an ice dzud forms when a frozen ice layer covers pastures after thawing and refreezing.\n\nLocal authorities are stepping up efforts to regulate otor migration in line with pasture carrying capacity and livestock numbers, and to build fodder reserves. Deputy Prime Minister and head of the State Emergency Commission N. Nomtoibayar met herders in an otor area to review the situation."}, {"id": 6, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "Улсын төсөвт нэг их наяд төгрөгийн ноогдол ашиг төвлөрүүллээ", "titleEn": "One trillion tugrik in dividends paid into the state budget", "time": "3 цаг", "timeEn": "3 hours", "text": "Улсын төсөвт нэг их наяд төгрөгийн ноогдол ашиг төвлөрүүлсэн тухай мэдээлэл гарлаа. Энэ нь төрийн өмчит компаниудын үйл ажиллагааны үр дүнгээс төсөвт оруулж буй хувь нэмрийг харуулсан томоохон үзүүлэлт болж байна.\n\nСүүлийн өдрүүдэд УИХ болон Засгийн газрын түвшинд төрийн өмчит компаниудын шинэчлэлийн асуудал идэвхтэй хэлэлцэгдэж байгаа. Ерөнхий сайд Н.Учрал 107 төрийн өмчит аж ахуйн нэгжийг бүтцийн өөрчлөлтөд оруулах төлөвлөгөөг танилцуулсан бол өмчлөлийн бодлогын талаар нээлттэй хэлэлцүүлэг мөн өрнөсөн юм.\n\nМэргэжилтнүүд ноогдол ашгийн төвлөрүүлэлтийг нэмэгдүүлэх нь төрийн өмчийн удирдлагын ил тод байдал, компанийн засаглалыг сайжруулахтай шууд холбоотой гэж үзэж байна. Цаашид компани бүрийн ашигт ажиллагааг тогтмол үнэлж, төсөвт оруулах хувь нэмрийг нь ил тод мэдээлэх нь чухал хэвээр байна.", "textEn": "One trillion tugrik in dividends has been paid into the state budget, according to reports. The figure is a major indicator of the contribution that state-owned companies' performance makes to budget revenue.\n\nReform of state-owned companies has been actively debated in Parliament and the Government in recent days. Prime Minister N. Uchral has presented a plan to restructure 107 state-owned enterprises, and an open discussion on ownership policy has also been held.\n\nExperts say increasing dividend payments is directly linked to more transparent management of state property and better corporate governance. Regularly assessing each company's profitability and transparently reporting its contribution to the budget will remain important."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Coal%20mine%20-nuurst%20khotgor-%202010%20-%20panoramio.jpg?width=760", "title": "Гашуунсухайт боомтод 6,000 орчим жолооч хүлээлгийн байдалтай байна гэж тээвэрчид мэдээллээ", "titleEn": "About 6,000 truck drivers reported stranded at Gashuunsukhait, transporters say", "time": "4 цаг", "timeEn": "4 hours", "text": "Гашуунсухайт боомтод 6,000 орчим ачааны машины жолооч 7-14 хоногийн турш хүлээж байгаа талаар Тээвэрчдийн холбоо мэдээллээ. Удаан хугацааны хүлээлгийн улмаас олон жолоочийн хүнс болон түлш дуусч байгаа тухай мөн дурджээ.\n\nГашуунсухайт нь Монголын нүүрсний экспортын гол боомтуудын нэг бөгөөд хилийн нэвтрүүлэх чадвар, ачаа тээврийн зохион байгуулалтаас экспортын урсгал шууд хамаардаг. Жолооч нар хүйтэн нөхцөлд удаан хүлээх нь эрүүл мэнд, аюулгүй байдалд нь эрсдэл дагуулж байна.\n\nТээвэрчдийн зүгээс хүлээлгийг бууруулах, жолооч нарт хүнс, түлшний хангамжийг зохион байгуулах арга хэмжээ авахыг холбогдох байгууллагуудаас хүсэж байна. Асуудлыг шийдвэрлэх талаар албаны байр суурь хараахан тодорхой гараагүй байгаа бөгөөд нөхцөл байдлыг үргэлжлүүлэн хянаж байна.", "textEn": "About 6,000 truck drivers have been waiting for 7 to 14 days at the Gashuunsukhait border crossing, the Transporters' Association says. Many drivers have run out of food and fuel during the long wait, it added.\n\nGashuunsukhait is one of the main crossings for Mongolia's coal exports, and export flows depend directly on border throughput and freight organisation. Waiting for long periods in cold conditions poses risks to drivers' health and safety.\n\nTransporters are asking the relevant authorities to reduce the queues and organise food and fuel supplies for drivers. No clear official position on resolving the problem had emerged yet, and the situation continues to be monitored."}, {"id": 8, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-9014%20Kyiv%20Sofia%202%20RB%2024.jpg?width=760", "title": "Зул сарын гал зогсоолт дууссаны дараа Орос Киев рүү пуужин, дроны цохилт өглөө", "titleEn": "Russia resumes missile and drone strikes on Kyiv after the Christmas ceasefire ends", "time": "30 мин", "timeEn": "30 min", "text": "Хоёр хоногийн Зул сарын гал зогсоолт дууссанаас нэг цагийн дараа Оросын тал Киев рүү баллистик пуужингийн цохилт өгч, цохилтууд үргэлжилж байгаа талаар мэдээллээ. Украины агаарын цэргийн мэдээллээр Орос нийт 73 дрон болон баллистик пуужин ашигласан бол Украины тал 56 дроныг устгасан байна.\n\nУкраин улс Орост урт хугацааны гал зогсоолт санал болгосон ч Оросын тал татгалзсан бөгөөд арванхоёрдугаар сарын 30-ны оройноос өмнө шинэ завсарлага төлөвлөгдөөгүй байгаа юм. Ийнхүү богино хугацааны нам гүм байдал дуусч, фронт болон нийслэл орчимд цохилт дахин идэвхжлээ.\n\nШинэ жилийн үеэр гал зогсоолт үргэлжлэх эсэх нь одоогоор тодорхойгүй хэвээр байна. Олон улсын ажиглагчид талуудын дараагийн алхмыг анхааралтай ажиглаж байгаа бөгөөд энгийн иргэдийн аюулгүй байдалд үзүүлэх нөлөө нь хамгийн их санаа зовоосон асуудал хэвээр байна.", "textEn": "An hour after a two-day Christmas ceasefire expired, Russia launched a ballistic missile attack on Kyiv, and strikes have continued. According to the Ukrainian Air Force, Russia used 73 drones and ballistic missiles in total, while Ukrainian forces shot down 56 drones.\n\nUkraine had asked Russia for a longer truce, but Russia refused, and no new pause is planned before the evening of December 30. The brief lull has thus ended, with strikes resuming around the front line and the capital.\n\nWhether a New Year ceasefire will follow remains unclear. International observers are watching the parties' next steps closely, and the impact on civilian safety remains the greatest concern."}, {"id": 9, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bg%200374%20Beograd-skup%C5%A1%C4%8Dina%20Trg-sindikatov.jpg?width=760", "title": "Серби улс өнөөдөр шинэ ерөнхийлөгчөө сонгож байна", "titleEn": "Serbia votes for a new president today", "time": "1 цаг", "timeEn": "1 hour", "text": "Серби улсад өнөөдөр ерөнхийлөгчийн сонгууль болж, А.Вучич албан тушаалаасаа буусны дараа шинэ төрийн тэргүүнийг сонгож байна. Сонгуульд нийт 6.45 сая орчим иргэн оролцох боломжтой бөгөөд санал хураалтын байрууд 07:00-20:00 цагт ажиллана.\n\nЕрөнхийлөгчийн суудалд гурван нэр дэвшигч өрсөлдөж байна. Оюутны хөдөлгөөнөөс дэмжлэг авсан химийн профессор Радомир Сайчич, Социалист намын дарга Ивица Дачич болон бизнесмен Боголюб Карич нар нэр дэвшжээ.\n\nСонгуулийн дүн Сербийн цаашдын дотоод улс төр болон Европын чиг хандлагад нөлөөлөх чухал үйл явдал гэж ажиглагчид үзэж байна. Санал хураалт тайван үргэлжилж байгаа эсэх, ирц ямар байх нь олон улсын хэвлэлүүдийн анхаарлын төвд байна.", "textEn": "Serbia is holding a presidential election today to choose a new head of state after A. Vucic stepped down. About 6.45 million people are eligible to take part, and polling stations are open from 7:00 to 20:00.\n\nThree candidates are competing for the presidency: chemistry professor Radomir Saicic, backed by the student movement, Socialist leader Ivica Dacic, and businessman Bogoljub Karic.\n\nObservers say the result will be an important event for Serbia's future domestic politics and its European orientation. International media are watching whether voting proceeds calmly and what turnout will be."}, {"id": 10, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Dhaka%2014th%20March%20%2832624769393%29.jpg?width=760", "title": "Шейх Хасина цаазын ялыг үл харгалзан Бангладеш руугаа буцна гэж мэдэгдлээ", "titleEn": "Sheikh Hasina vows to return to Bangladesh despite a death sentence", "time": "2 цаг", "timeEn": "2 hours", "text": "Бангладешийн Ерөнхий сайд асан Шейх Хасина ирэх даваа гарагт эх орон руугаа буцахаар төлөвлөж байгаагаа мэдэгдлээ. Тэрбээр 2024 оны наймдугаар сард албан тушаалаасаа бууснаасаа хойш Энэтхэг улсад амьдарч байгаа бөгөөд шүүхээс түүнд цаазаар авах ял оноосон юм.\n\nХасина мэдэгдэлдээ цаазын ял нь өөрийг нь айлгахгүй бөгөөд улс орноо чөлөөлж, ард түмний зовлонг арилгах тэмцэлд нэгдэхийн тулд буцаж байгаа гэжээ. Тэрбээр Энэтхэгтэй хиллэдэг Бенаполе боомтоор хуурай замаар нэвтрэхийг оролдож магадгүй гэж мэдээлж байна.\n\nБангладеш болон Энэтхэгийн тал түүний оролдлогод хэрхэн хандах нь тодорхойгүй хэвээр байна. Ажиглагчид энэ алхам нь Бангладешийн дотоод улс төрийн хурцадмал байдлыг нэмэгдүүлж болзошгүй гэж анхааруулж байна.", "textEn": "Former Bangladeshi Prime Minister Sheikh Hasina says she plans to return to her country on Monday. She has lived in India since being ousted in August 2024, and a court has sentenced her to death.\n\nIn her statement, Hasina said the death sentence would not deter her and that she is returning to free the country and join the struggle to end the people's suffering. Reports suggest she may attempt to cross by land at the Benapole border point with India.\n\nHow Bangladesh and India will respond to the attempt remains unclear. Observers warn the move could heighten political tensions inside Bangladesh."}, {"id": 11, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Circuit%20board%2C%201%2C%20Esbjerg.jpg?width=760", "title": "АНУ хиймэл оюуны чипийн экспортыг хязгаарлах хуулийг батлахад ойртлоо", "titleEn": "US moves closer to a law limiting AI chip exports to China", "time": "3 цаг", "timeEn": "3 hours", "text": "АНУ-ын Конгрессын хоёр танхим хиймэл оюуны чипийг Хятадад худалдахыг хязгаарлах хуулийг дэмжсэн бөгөөд одоо Ерөнхийлөгч Д.Трамп гарын үсэг зурахыг хүлээж байна. Трамп хуулийг батална гэж мэдэгдсэн ч гарын үсэг зурах тодорхой огноо зарлагдаагүй байна.\n\nЭнэхүү хязгаарлалт нь дэвшилтэт чип болон холбогдох технологийг өрсөлдөгч улсад шилжүүлэхээс сэргийлэх АНУ-ын бодлогын үргэлжлэл юм. Харин Хятадын тал хариу арга хэмжээ авна гэж амласан нь хоёр улсын технологийн өрсөлдөөнийг улам хурцатгаж болзошгүй байна.\n\nХууль хэрэгжиж эхэлбэл дэлхийн чип үйлдвэрлэгчид болон нийлүүлэлтийн сүлжээнд өргөн хүрээний нөлөө үзүүлэх төлөвтэй. Компаниуд экспортын шинэ дүрэмд нийцүүлэн төлөвлөгөөгөө өөрчлөх шаардлагатай болохыг шинжээчид онцолж байна.", "textEn": "Both chambers of the US Congress have voted for a law limiting the sale of artificial intelligence chips to China, and it now awaits President Donald Trump's signature. Trump says he will sign the law, but no date is known. China has promised to respond.\n\nThe restrictions continue Washington's policy of preventing advanced chips and related technology from being transferred to a rival state. China's promised response could further sharpen technological competition between the two countries.\n\nOnce in force, the law is expected to have wide-ranging effects on global chip makers and supply chains. Analysts note that companies will need to adjust their plans to comply with the new export rules."}, {"id": 12, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ipanema%20%28168514067%29.jpeg?width=760", "title": "Бразилд үргэлжилж буй хэт халуун ням гарагт намдаж магадгүй байна", "titleEn": "Brazil's severe heat may begin to ease on Sunday", "time": "4 цаг", "timeEn": "4 hours", "text": "Бразилд үргэлжилж буй хэт халуун цаг агаар ням гарагт намдаж эхэлж магадгүй гэж Сан-Паулу хотын эрх баригчид мэдээллээ. Сүүлийн өдрүүдэд өндөр температур нь хүн амын эрүүл мэнд болон өдөр тутмын амьдралд хүндрэл учруулж байгаа юм.\n\nЭрх баригчид иргэдэд хангалттай ус ууж, нарны шууд тусгалаас зайлсхийж, ахмад настан болон хүүхдүүдэд онцгой анхаарал тавихыг зөвлөж байна. Халуун нь цахилгаан эрчим хүчний хэрэглээг мөн нэмэгдүүлж, сүлжээнд ачаалал үүсгэжээ.\n\nЦаг агаарын урьдчилсан мэдээгээр температурын бууралт аажмаар явагдах төлөвтэй бөгөөд бүрэн сэрүүсэх хүртэл сэрэмжтэй байхыг анхааруулж байна. Өмнөд Америкт зуны улирал эхэлж байгаа энэ үед хэт халуун нь бүс нутгийн олон оронд давтагдах үзэгдэл болоод байна.", "textEn": "The severe heat in Brazil may begin to ease on Sunday, authorities in Sao Paulo say. High temperatures in recent days have affected public health and daily life.\n\nAuthorities advise residents to drink enough water, avoid direct sunlight and pay special attention to the elderly and children. The heat has also increased electricity consumption, putting strain on the grid.\n\nForecasts suggest temperatures will fall gradually, and people are urged to remain cautious until cooler weather fully arrives. As summer begins in South America, extreme heat has become a recurring phenomenon across many countries in the region."}, {"id": 13, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Aerial%20photograph%20of%20S%C3%B6rn%C3%A4inen%20in%20Helsinki%2C%20Finland%3B%201990s.jpg?width=760", "title": "Финландын агаарын орон зайд буудаж унагасан биет нь Оросын пуужин байж болзошгүй гэж мэдээллээ", "titleEn": "Finland says the object shot down in its airspace may have been a Russian missile", "time": "5 цаг", "timeEn": "5 hours", "text": "НАТО-гийн гишүүн Финланд улс агаарын орон зайгаа зөрчсөн далавчит пуужинг буудаж унагаснаа мэдээлсэн бөгөөд тус улсын ерөнхийлөгч унагасан биет нь Оросын пуужин байж болзошгүй гэж мэдэгджээ. Пуужин нь сумны агуулах руу чиглэж байсан байж магадгүй гэж мөн мэдээлж байна.\n\nЭнэхүү үйл явдал нь Орос, Украины дайны улмаас Европын хойд хэсэгт аюулгүй байдлын хурцадмал байдал нэмэгдэж байгаа үед боллоо. Финланд нь Оростой урт хил залгадаг бөгөөд 2023 онд НАТО-д элссэн юм.\n\nХолбогдох байгууллагууд пуужингийн үлдэгдлийг шалгаж, гарал үүслийг нь эцэслэн тогтоохоор ажиллаж байна. Одоогийн байдлаар Оросын талаас албан ёсны тайлбар гараагүй бөгөөд ажиглагчид бүс нутгийн агаарын аюулгүй байдалд үзүүлэх нөлөөг анхааралтай хянаж байна.", "textEn": "NATO member Finland said it shot down a cruise missile that violated its airspace, and the country's president said the downed object may have been a Russian missile. The missile was apparently headed for a munitions depot, reports said.\n\nThe incident comes as security tensions rise in northern Europe because of Russia's war in Ukraine. Finland shares a long border with Russia and joined NATO in 2023.\n\nAuthorities are examining the missile debris to establish its origin conclusively. No official comment had come from Russia, and observers are closely watching the implications for air security in the region."}, {"id": 14, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Basra%20International%20Stadium%20Opening.JPG?width=760", "title": "Ой тогтоолтын шигшээ баг дэлхийн хоёр тэмцээнээс 133 медаль хүртэж, Ерөнхий сайд талархал илэрхийллээ", "titleEn": "Memory sports team honoured after winning 133 medals at two world championships", "time": "1 цаг", "timeEn": "1 hour", "text": "Монголын ой тогтоолтын спортын шигшээ баг 2026 онд Вьетнам, Индонез улсад болсон хоёр холбооны дэлхийн аварга шалгаруулах тэмцээнээс нийт 133 медаль, долоон цом хүртэж, дэлхийн таван дээд амжилтыг шинэчлэн тогтоожээ. Тамирчдад Ерөнхий сайд Н.Учрал талархал илэрхийлсэн байна.\n\nИндонезид болсон тэмцээнд Монголын 42 тамирчин оролцож, 22 алт, 22 мөнгө, 23 хүрэл буюу нийт 67 медаль хүртэж, багийн дүнгээр тэргүүлэн гурван цом авсан байна. Вьетнамд болсон 35 дахь удаагийн тэмцээнээс баг 23 алт, 19 мөнгө, 24 хүрэл буюу нийт 66 медаль хүртжээ.\n\nБага насны ангилалд Б.Мишээл 4,213 оноогоор дэлхийн аварга болж, гурван алт, хоёр мөнгө, хоёр хүрэл медаль хүртэн, хоёр төрөлд дэлхийн рекорд шинэчилж, олон улсын мастерын болзол хангасан байна. Олон улсын их мастер О.Наранзул хоёр холбооны дэлхийн аварга болсон анхны тамирчин болжээ.", "textEn": "Mongolia's national memory sports team won a total of 133 medals and seven trophies at two federations' world championships held in Vietnam and Indonesia in 2026, setting five new world records. Prime Minister N. Uchral expressed his gratitude to the athletes.\n\nIn Indonesia, 42 Mongolian athletes won 22 gold, 22 silver and 23 bronze medals, 67 in total, topping the team standings and taking three trophies. At the 35th championship in Vietnam, the team won 23 gold, 19 silver and 24 bronze medals, 66 in total.\n\nIn the junior category, B. Misheel became world champion with 4,213 points, winning three gold, two silver and two bronze medals, setting world records in two events and meeting the International Master of Memory standard. International grandmaster O. Naranzul became the first athlete to win world titles in both federations."}, {"id": 15, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016%20Invictus%20Games%20Powerlifting%20160509-D-HU462-023.jpg?width=760", "title": "Монголд болсон долоон олон улсын тэмцээнээс 20 тэрбум төгрөгийн орлого оржээ", "titleEn": "Seven international events hosted in Mongolia generated 20 billion tugrik in revenue", "time": "2 цаг", "timeEn": "2 hours", "text": "Монгол Улс 2026 онд олон улс, тивийн долоон спортын тэмцээн зохион байгуулж, 20 тэрбум төгрөгийн орлого бий болгосон тооцоог Биеийн тамир, спортын улсын хороо арванхоёрдугаар сарын 17-нд гаргажээ. Тэмцээнүүдэд улсын төсвөөс 3.7 тэрбум төгрөгийн дэмжлэг үзүүлсэн байна.\n\nОрлогын 12 тэрбум төгрөг нь үндэсний агаарын тээвэрлэгчид, 6 тэрбум нь зочид буудалд, 2 тэрбум нь хоол, аялал, худалдаа, үзвэрт зарцуулагджээ. Тэмцээнүүдэд давхардсан тоогоор 118 орны 2,864 тамирчин, 716 дасгалжуулагч, 245 шүүгч оролцсон байна.\n\nТэмцээнүүдийн дунд бокс, таеквондо, шатрын Азийн аварга шалгаруулах тэмцээн, волейболын Зүүн Азийн аварга болон 3x3 сагсан бөмбөгийн Гран-при багтжээ. Спортын арга хэмжээ нь аялал жуулчлал, үйлчилгээний салбарт шууд үр өгөөж өгдгийг энэхүү тооцоо харуулж байна.", "textEn": "Mongolia hosted seven international and continental sporting events in 2026 that generated 20 billion tugrik in revenue, according to estimates released by the State Committee for Physical Culture and Sports on December 17. The events received 3.7 billion tugrik in support from the state budget.\n\nOf the revenue, 12 billion tugrik went to the national airline, 6 billion to hotels and 2 billion to food, travel, shopping and entertainment. In total, 2,864 athletes, 716 coaches and 245 officials from 118 countries took part.\n\nThe events included Asian championships in boxing, taekwondo and chess, the East Asian volleyball championship and a 3x3 basketball Grand Prix. The figures show the direct benefits sporting events bring to tourism and services."}, {"id": 16, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/BBC%20Symphony%20Orchestra%20at%20the%20Royal%20Albert%20Hall.jpg?width=760", "title": "«SNOW MELODY 2027» шинэ жилийн концерт 11 дэх жилдээ боллоо", "titleEn": "'SNOW MELODY 2027' New Year concert held for the 11th year", "time": "3 цаг", "timeEn": "3 hours", "text": "Улсын филармонийн уран бүтээлчид «SNOW MELODY 2027» шинэ жилийн концертоо арванхоёрдугаар сарын 26-нд толилууллаа. Энэхүү концерт нь 11 дэх жилдээ дараалан зохион байгуулагдаж байгаа бөгөөд нийслэлийн шинэ жилийн соёлын хөтөлбөрийн онцлох арга хэмжээний нэг юм.\n\nМөн өдөр Монголын балетын хөгжлийн сан П.И.Чайковскийн «Щелкунчик» балетыг Соёлын төв өргөөнд толилуулсан байна. Шинэ жилийн баярын өдрүүдэд театрууд уламжлалт болон баярын хөтөлбөрүүдээ үзэгчдэд хүргэж байгаа юм.\n\nСоёлын арга хэмжээний хуваарьт мөн сэтгүүлчдийн «Ган үзэг-2026» шагнал гардуулах ёслол арванхоёрдугаар сарын 26-нд болсон нь энэ долоо хоногийн соёл, хэвлэл мэдээллийн амьдралыг баяжууллаа.", "textEn": "Artists of the Mongolian State Philharmonic presented their 'SNOW MELODY 2027' New Year concert on December 26. The concert has been held for the 11th consecutive year and is one of the highlights of the capital's New Year cultural programme.\n\nOn the same day, the Mongolian Ballet Development Foundation staged Tchaikovsky's ballet 'The Nutcracker' at the Central Cultural Palace. During the New Year holidays, theatres are presenting traditional and festive programmes to audiences.\n\nThe week's cultural calendar also included the 'Gan Uzeg-2026' (Golden Pen) awards ceremony for journalists on December 26, enriching the country's cultural and media life."}, {"id": 17, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Circuit%20board%2C%201%2C%20Esbjerg.jpg?width=760", "title": "Монголын сурагчид дрон, кодчлолын дэлхийн тэмцээнээс 13 медаль авчирлаа", "titleEn": "Mongolian schoolchildren win 13 medals at a world drone and coding competition", "time": "1 цаг", "timeEn": "1 hour", "text": "Монголын хүүхдүүд робот, дрон, кодчлолын Enjoy AI 2026 тэмцээний финалын шатнаас 13 медаль хүртжээ. Хятадын Жэжян мужид болсон тэмцээнд 81 улс, бүс нутгийн 35,000 орчим хүүхэд, залуус оролцсон байна.\n\nМанай баг долоон алтан цом, таван мөнгө, нэг хүрэл медальтай буцсан бөгөөд медаль авсан хүүхдүүд Дорноговь, Хэнтий, Өмнөговь, Говьсүмбэр аймаг болон нийслэлээс иржээ. Дрон хөл бөмбөгийн төрөлд Өмнөговийн Ханбогд сумын сурагчдын баг аваргалсан бол дэлгэцгүй кодчлолын төрөлд Дорноговийн Сайншанд сумын цэцэрлэгийн бэлтгэл бүлгийн хүүхэд түрүүлсэн байна.\n\nДэлгэцгүй кодчлол нь компьютер, таблет ашиглалгүйгээр программчлалын логик сурах арга юм. Төрөл тус бүрийн шилдэг 10 оролцогчид АНУ, Британийн их сургуулиудад 50-100 хувийн тэтгэлэг олгохоор зарласан нь тэмцээний ач холбогдлыг улам нэмэгдүүлжээ.", "textEn": "Mongolian children have won 13 medals at the finals of the Enjoy AI 2026 robotics, drone and coding competition. About 35,000 children and young people from 81 countries and regions took part in the event in China's Zhejiang province.\n\nThe team returned with seven gold trophies, five silver and one bronze medal. The medalists came from Dornogovi, Khentii, Umnugovi and Govisumber provinces and the capital. A team from Khanbogd soum in Umnugovi won the drone football event, while a kindergarten child from Sainshand in Dornogovi won the screen-free coding category.\n\nScreen-free coding teaches programming logic without computers or tablets. The top 10 finishers in each category were announced to receive 50-100 percent scholarships at US and British universities, adding to the competition's significance."}, {"id": 18, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Marquette%20at%20Wisconsin%20women%27s%20volleyball%20game%20at%20Kohl%20Center%20%28Sep.%2017%2C%202024%29%202417.jpg?width=760", "title": "Төв аймаг спортын салбарын оны шилдгүүдээ шалгарууллаа", "titleEn": "Tuv province names its sportspeople of the year", "time": "2 цаг", "timeEn": "2 hours", "text": "Төв аймгийн өсвөрийн шигшээ багийн тамирчид 2026 онд спортын 15 төрөлд 197 тамирчны бүрэлдэхүүнтэйгээр бэлтгэл хийж, тив, дэлхий, улс, бүсийн аварга шалгаруулах тэмцээнээс нийт 534 медаль хүртжээ. Үүнээс 169 алт, 168 мөнгө, 197 хүрэл медаль хүртсэн бол 341 тамирчин спортын зэрэг биелүүлсэн байна.\n\nЭдгээр амжилтыг тэмдэглэж, «Спорт авардс-2026» ёслолын ажиллагааг Зуунмод хотод зохион байгууллаа. «Оны шилдэг спортын холбоо»-гоор хүч тамирын нэгдсэн холбоо болон чөлөөт бөхийн холбоо шалгарсан бол «Шилдгийн шилдэг тамирчин»-аар самбо бөхийн тамирчин Б.Буянбилэг, Г.Алтанбагана нар тодорчээ. «Оны шилдэг тамирчин»-аар 19 тамирчин шалгарсан байна.\n\nТус аймгаас Монгол Улсын Хөдөлмөрийн баатар дөрөв, Гавьяат тамирчин 25 төрөн гарсан түүхтэй бөгөөд орон нутгийн спортын уламжлал ийнхүү үргэлжилж байна.", "textEn": "Tuv province's junior national team athletes trained in 15 sports with a squad of 197 in 2026 and won a total of 534 medals at continental, world, national and regional championships: 169 gold, 168 silver and 197 bronze, while 341 athletes achieved sports classifications.\n\nTo mark these achievements, the 'Sport Awards-2026' ceremony was held in Zuunmod. The power sports federation and the freestyle wrestling federation were named best sports federations, while sambo wrestlers B. Buyanbileg and G. Altangbagana were named best of the best athletes. Nineteen athletes were named athletes of the year.\n\nThe province has produced four Heroes of Labour and 25 Honoured Athletes, and its local sporting tradition continues."}];

const RATES = {"date": "2026-12-27", "items": [{"code": "USD", "mnt": 3628.19, "chg": 0}, {"code": "EUR", "mnt": 3885.97, "chg": 0}, {"code": "JPY", "mnt": 22.42, "chg": 0}, {"code": "CNY", "mnt": 542.89, "chg": 0}, {"code": "KRW", "mnt": 2.71, "chg": 0}, {"code": "RUB", "mnt": 44.25, "chg": 0}, {"code": "GBP", "mnt": 4642.63, "chg": 0}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -21,
    "code": 2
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
    "temp": -12,
    "code": 0
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -10,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -2,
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
