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

// ===== Бодит мэдээнүүд (2026-12-20) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=1000", "title": "Ээлжит бус Ерөнхийлөгчийн сонгуулийн нэр дэвшигчид тодорч эхэллээ", "titleEn": "Candidates begin to emerge for the snap presidential election", "time": "30 мин", "timeEn": "30 min", "text": "Монгол Улсын Ерөнхийлөгч У.Хүрэлсүх хугацаанаасаа өмнө огцорсонтой холбогдуулан ээлжит бус Ерөнхийлөгчийн сонгуулийг 2027 оны хоёрдугаар сарын 25-нд явуулахаар товлоод байгаа билээ. Улсын Их Хуралд суудалтай намууд нэр дэвшигчдээ 2027 оны нэгдүгээр сарын 15-17-ны өдрүүдэд тодруулах ёстой бөгөөд улс төрийн намууд дотоод сунгаа, зөвлөлдөх уулзалтуудаа идэвхжүүлж эхэллээ.\n\nАрдчилсан намын дотоод сунгаанд УИХ-ын дэд дарга Б.Пүрэвдорж өрсөлдөхөө албан ёсоор мэдэгдсэн. Тэрээр 330 сумаас 270 суманд ажиллаж, иргэдтэй биечлэн уулзсан бөгөөд авлигатай тэмцэх нь түүний дэвшүүлж буй гол зорилтуудын нэг юм. Мөн УИХ-ын гишүүн Л.Энх-Амгалан Ерөнхийлөгчид нэр дэвшихээр сонгуулийн багаа бүрдүүлж эхэлсэн талаар мэдээлэгдэж байна.\n\nСонгуулийн бэлтгэл ажил ч эрчимжиж, Сонгуулийн ерөнхий хороо автоматжуулсан системийг ажиллуулах аймаг, дүүргийн мэдээлэл технологийн 30 багт нийт 189 хүнийг томилсон байна. Гадаадад байгаа иргэдийн санал хураалтыг хоёрдугаар сарын 13-14-нд явуулахаар төлөвлөж байгаа бол иргэдийн шилжилт хөдөлгөөний бүртгэлийг арванхоёрдугаар сарын 27-ноос түр зогсоохоор болжээ.\n\nЕвропын аюулгүй байдал, хамтын ажиллагааны байгууллагын ажиглагчид сонгуулийн ажиглалтын бэлтгэлийг үнэлж байгаа бөгөөд АНУ-ын Гадаад харилцааны зөвлөл Монголын Ерөнхийлөгчийн сонгуулийг 2027 оны ажиглалтын жагсаалтдаа оруулсан нь энэ сонгуулийн анхаарал татах түвшнийг харуулж байна.", "textEn": "Following the early resignation of President U. Khurelsukh, a snap presidential election has been scheduled for February 25, 2027. Parties holding seats in parliament must determine their nominees between January 15 and 17, 2027, and political parties have begun activating their internal primaries and consultative meetings.\n\nDeputy Chairman of Parliament B. Purevdorj has formally announced that he will compete in the Democratic Party's internal primary. He says he has worked in 270 of the country's 330 soums and met citizens in person, and that fighting corruption is one of his main goals. MP L. Enkh-Amgalan has also been reported to be forming a campaign team to run for president.\n\nElection preparations are intensifying as well: the General Election Commission has appointed 189 people to 30 aimag and district information technology teams that will operate the automated voting system. Voting for citizens abroad is planned for February 13-14, while registration of citizens' changes of residence will be suspended from December 27.\n\nObservers from the Organization for Security and Co-operation in Europe are assessing observation preparations, and the US Council on Foreign Relations has placed Mongolia's presidential election on its 2027 watch list, showing the level of attention the vote is drawing."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=760", "title": "Төрийн өмчит компаниудын удирдлагыг нэгдүгээр сарын 1-ээс чөлөөлнө гэж мэдэгдлээ", "titleEn": "Chiefs of state-owned enterprises to be dismissed from January 1, PM says", "time": "1 цаг", "timeEn": "1 hr", "text": "Ерөнхий сайд Н.Учрал төрийн өмчит аж ахуйн нэгжүүдийн бүх дарга нарыг 2027 оны нэгдүгээр сарын 1-ээс чөлөөлнө гэж мэдэгдсэн талаар мэдээллээ. Энэ нь төрийн өмчийн 107 аж ахуйн нэгжийг бүтцийн хувьд шинэчлэх төлөвлөгөөтэй уялдаж байгаа юм.\n\nЕрөнхий сайд өмнө нь 107 төрийн өмчит аж ахуйн нэгжийн бүтцийн шинэчлэлийн төлөвлөгөөг Улсын Их Хуралд өргөн барьсан бөгөөд Засгийн газар «Хувьцаат Монгол 2027-2030» өмчийн бодлогыг танилцуулаад байна. Бодлогын зорилго нь төрийн өмчит компаниудын засаглал, ил тод байдлыг сайжруулж, ашиггүй ажиллаж буй нэгжүүдийн бүтцийг шинэчлэхэд чиглэж байна.\n\nУдирдлагын солилцоог шинэ оны эхнээс хийх нь компаниудын жилийн тайлан, төсвийн мөчлөгтэй уялдуулах зорилготой гэж тайлбарлаж байна. Цаашид шинэ удирдлагыг хэрхэн, ямар шалгуураар томилох нь олон нийтийн анхаарлын төвд байх болно.", "textEn": "Prime Minister N. Uchral has said that all chiefs of state-owned enterprises will be dismissed from January 1, 2027, according to reports. The move is linked to the plan to restructure 107 state-owned enterprises.\n\nThe Prime Minister earlier submitted to parliament a restructuring plan covering 107 state-owned enterprises, and the Government has unveiled its 'Shareholding Mongolia 2027-2030' ownership policy. The policy aims to improve the governance and transparency of state-owned companies and to restructure units that operate at a loss.\n\nMaking the management change at the start of the new year is explained as aligning with the companies' annual reporting and budget cycles. How the new leadership will be appointed, and by what criteria, will remain in the public spotlight."}, {"id": 3, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A%20high%20school%20classroom%20in%20North%20Carolina%2004.jpg?width=760", "title": "Суурь боловсролын сургалтын хөтөлбөрийн шинэчлэлийг хэлэлцлээ", "titleEn": "Basic education curriculum reform discussed", "time": "1 цаг", "timeEn": "1 hr", "text": "Боловсролын салбарын мэргэжлийн зөвлөлийн анхны хуралдаанаар суурь боловсролын шинэчилсэн сургалтын хөтөлбөрийн урьдчилсан төслийг хэлэлцсэн талаар МОНЦАМЭ мэдээллээ. Хэлэлцүүлгээр хичээлийн тоо, хөтөлбөрийн агуулга, цагийн хуваарилалт болон сурагчдын эзэмших мэдлэг, чадварын асуудлыг хөндсөн байна.\n\nХурлын зорилго нь хөтөлбөрийн шинэчлэлийг судалгаа, нотолгоонд тулгуурлан, багш, судлаач, мэргэжлийн байгууллагуудын оролцоотой боловсруулахад чиглэжээ. Мэргэжлийн зөвлөл нь сургалтын хөтөлбөр, сурах бичиг, боловсролын чанарын асуудлаар мэргэжлийн дүгнэлт, зөвлөмж өгдөг байнгын бус зөвлөх байгууллага юм.\n\nӨмнө нь шинэчилсэн бага боловсролын хөтөлбөрийг Боловсролын сайдын 2026 оны А/46 дугаар тушаалаар баталсан бөгөөд 2026-2027 оны хичээлийн жилд I-II ангиас, 2027-2028 онд III-V ангид үе шаттайгаар хэрэгжүүлэхээр төлөвлөжээ. Хуралдаанд оролцсон Боловсролын сайд Л.Энх-Амгалан зөвлөлийн гишүүдийн зөвлөмжийг сонсож, дэвшүүлсэн асуудлуудтай санал нэг байгаагаа илэрхийлсэн байна.\n\nСайдын онцолсноор боловсролын зорилгод хүрэхийн тулд хөтөлбөр, багш, үнэлгээ, цахим шилжилт, санхүүжилт, засаглал ба менежмент гэсэн зургаан чиглэлийн шинэчлэлийг уялдаатай хэрэгжүүлэх шаардлагатай ажээ.", "textEn": "The first meeting of the Education Sector Professional Council discussed a preliminary draft of the revised basic education curriculum, MONTSAME reported. The discussion covered the number of subjects, curriculum content, allocation of lesson hours, and the knowledge and skills students are expected to acquire.\n\nThe meeting aimed to ensure that the curriculum reform is developed on the basis of research and evidence, with the participation of teachers, researchers, professional organisations and other stakeholders. The Professional Council is a non-permanent advisory body that provides expert opinions and recommendations on curricula, textbooks and education quality.\n\nThe revised primary education curriculum was previously approved under Minister of Education Order No. A/46 of 2026, and is scheduled for phased implementation beginning with Grades I and II in the 2026-2027 academic year, followed by Grades III-V in 2027-2028. Minister of Education L. Enkh-Amgalan, who attended the meeting, listened to the Council members' recommendations and expressed agreement with the issues raised.\n\nAccording to the minister, achieving the sector's goals will require the coordinated implementation of six reform areas: curricula, teachers, assessment, digital transformation, financing, and governance and management."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Four%20Tulane%20University%20Students%20Studying%20January%202008.jpg?width=760", "title": "Өвлийн элсэлтийн шалгалт өнөөдөр эхэлж, 11,874 шалгуулагч бүртгүүлжээ", "titleEn": "Winter university entrance exams begin with 11,874 registered candidates", "time": "2 цаг", "timeEn": "2 hrs", "text": "2026 оны өвлийн элсэлтийн шалгалтад улсын хэмжээнд нийт 11,874 шалгуулагч бүртгүүлсэн талаар МҮОНТ мэдээллээ. Бүртгүүлэгчдийн 56 хувь нь эмэгтэй, 44 хувь буюу 5,242 нь эрэгтэй шалгуулагчид байна.\n\nШалгуулагчдын хамгийн их сонгосон хичээл нь математик, нийгэм судлал, англи хэл байгаа ажээ. Монгол хэл бичгийн шалгалтыг арванхоёрдугаар сарын 19-нд авсан бол элсэлтийн шалгалтыг арванхоёрдугаар сарын 20-23-ны өдрүүдэд нийслэлд 11, орон нутагт 21 шалгалтын төвд зохион байгуулж байна.\n\nӨвлийн элсэлтийн шалгалт нь их, дээд сургуульд элсэх хүсэлтэй иргэдэд жилийн дундуур дахин боломж олгодог онцлогтой. Шалгалтын дүн болон элсэлтийн дарааллыг шалгалт дууссаны дараа холбогдох байгууллага танилцуулах юм байна.", "textEn": "A total of 11,874 candidates have registered nationwide for the winter 2026 university entrance examinations, MNB reported. Of the registrants, 56 percent are female and 44 percent, or 5,242, are male.\n\nThe most chosen subjects among candidates are mathematics, social studies and English. The Mongolian language and script examination was held on December 19, while the entrance examinations are being held from December 20 to 23 at 11 examination centres in the capital and 21 in the regions.\n\nThe winter entrance examination gives applicants a mid-year opportunity to enter universities and colleges. Results and admission rankings will be presented by the relevant body after the examinations conclude."}, {"id": 5, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A%20freight%20train%20is%20running%20on%20the%20Western%20Dedicated%20Freight%20Corridor.jpg?width=760", "title": "Гашуунсухайт-Ганцмодны хил дамнасан төмөр замын алтан төмөр замыг тавилаа", "titleEn": "Golden rail laid on the Gashuunsukhait-Gantsmod cross-border railway", "time": "2 цаг", "timeEn": "2 hrs", "text": "Гашуунсухайт-Ганцмодны боомтыг холбох хил дамнасан төмөр замын бүтээн байгуулалтад «алтан төмөр зам» тавьсан талаар МОНЦАМЭ мэдээллээ. Энэ нь хоёр улсын төмөр замын сүлжээг холбох бүтээн байгуулалтын бэлгэдэлт чухал үе шат юм.\n\nУг төмөр зам ашиглалтад орсноор Монголын нүүрс болон бусад экспортын ачаа тээврийн хүчин чадал нэмэгдэж, хилийн боомтын нэвтрүүлэх чадвар сайжрах хүлээлттэй байна. Төмөр замын тээвэр нь авто тээвэртэй харьцуулахад өртөг багатай, байгаль орчинд үзүүлэх сөрөг нөлөө багатайд тооцогддог.\n\nБүтээн байгуулалтын дараагийн шатанд дохиолол, холбооны систем суурилуулах, туршилтын тээвэрлэлт хийх зэрэг ажлууд үлдэж байгаа бөгөөд ашиглалтад орох хугацааг талууд ойрын үед тодруулах төлөвтэй байна.", "textEn": "The 'golden rail' has been laid in the construction of the cross-border railway connecting the Gashuunsukhait-Gantsmod border ports, MONTSAME reported. It is a symbolically important stage in linking the railway networks of the two countries.\n\nOnce the railway enters service, the transport capacity for Mongolia's coal and other export cargo is expected to increase, and the throughput of the border port should improve. Rail transport is considered cheaper and less harmful to the environment than road transport.\n\nIn the next stage of construction, signalling and communications systems are to be installed and test shipments carried out, and the parties are expected to clarify the commissioning date in the near future."}, {"id": 6, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/RLZ%20Athletics%20stadium%2009.JPG?width=760", "title": "Монголд зохион байгуулсан олон улсын долоон тэмцээнээс 20 тэрбум төгрөгийн орлого оржээ", "titleEn": "Seven international competitions hosted in Mongolia generate MNT 20 billion", "time": "3 цаг", "timeEn": "3 hrs", "text": "Монгол Улсад зохион байгуулсан спортын олон улсын болон тивийн чанартай долоон тэмцээнээс иргэд, аж ахуйн нэгжүүдэд нийт 20 тэрбум төгрөгийн эдийн засгийн орлого орсон талаар МОНЦАМЭ мэдээллээ. Засгийн газраас эдгээр тэмцээнийг зохион байгуулахад улсын төсвөөс 3.7 тэрбум төгрөгийн дэмжлэг үзүүлсэн байна.\n\nТэмцээнүүдийн тоонд жүдо бөхийн Улаанбаатарын «Их дуулга», боксын насанд хүрэгчдийн Азийн аварга шалгаруулах тэмцээн, таеквондогийн ААШТ, чөлөөт бөхийн «Улаанбаатар опен», шатрын ААШТ, волейболын эрэгтэйчүүдийн Зүүн Азийн ААШТ болон 3х3 сагсан бөмбөгийн гранпри тэмцээн багтжээ.\n\nДээрх тэмцээнүүдэд давхардсан тоогоор 188 орны 2,864 тамирчин, 716 дасгалжуулагч, 245 шүүгч, 837 албаны хүн болон 1,571 гадаад хөгжөөн дэмжигч хамрагдсан байна. Орлого нь үндэсний авиа компани, зочид буудал, хоол хүнс, аялал жуулчлал, худалдаа болон үзвэр үйлчилгээний салбаруудад тархжээ.\n\nЗасгийн газар аялал жуулчлалын салбарыг эдийн засгийн тэргүүлэх чиглэлд авч үзэж, «Монголд зочлох жил» зарласантай холбогдуулан спортын арга хэмжээг олон улсын тавцанд улс орноо таниулах хэрэгсэл болгон ашиглаж байгаа юм.", "textEn": "Seven international and continental-level sports competitions hosted in Mongolia generated a total of MNT 20 billion in economic income for citizens and businesses, MONTSAME reported. The Government provided MNT 3.7 billion in state budget support to host the events.\n\nThe competitions included the Ulaanbaatar Judo Grand Slam, the Asian senior boxing championships, the Asian taekwondo championships, the Ulaanbaatar Open freestyle wrestling tournament, the Asian chess championships, the East Asian men's volleyball championships and a 3x3 basketball grand prix.\n\nIn total, the events involved 2,864 athletes from 188 countries, 716 coaches, 245 referees, 837 officials and 1,571 foreign fans, counting overlaps. The income spread across the national airline, hotels, food, travel, retail and entertainment sectors.\n\nThe Government regards tourism as a leading economic sector and, having declared a 'Visit Mongolia Year', is using sporting events as a tool to promote the country internationally."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "Мөнгөний нийлүүлэлт өмнөх оны мөн үеэс 25.2 хувиар өсөж, 56.6 их наяд төгрөгт хүрлээ", "titleEn": "Money supply grows 25.2 percent year on year to MNT 56.6 trillion", "time": "3 цаг", "timeEn": "3 hrs", "text": "Мөнгөний нийлүүлэлт (M2) 2026 оны арваннэгдүгээр сарын эцэст урьдчилсан гүйцэтгэлээр 56.6 их наяд төгрөгт хүрч, өмнөх оны мөн үеэс 11.4 их наяд төгрөгөөр буюу 25.2 хувиар өссөн талаар мэдээллээ.\n\nӨсөлтөд төгрөгийн хадгаламж 5.5 их наяд төгрөгөөр (22.4%), валютын харилцах 2.7 их наяд төгрөгөөр (68.6%), төгрөгийн харилцах 3.4 их наяд төгрөгөөр (33.2%) тус тус өссөн нь голлон нөлөөлжээ.\n\nБага мөнгө (M1) арваннэгдүгээр сарын эцэст 14.5 их наяд төгрөгт хүрч, өмнөх оны мөн үеэс 30.8 хувиар, өмнөх сараас 7.3 хувиар өссөн байна. Харин бараг мөнгө 42.0 их наяд төгрөгт хүрч, өмнөх сараас бага зэрэг буурчээ.\n\nТөгрөгийн хадгаламж 30.2 их наяд төгрөгт хүрсэн нь иргэд, аж ахуйн нэгжүүдийн хадгаламжийн хандлага үргэлжилж буйг харуулж байна гэж шинжээчид тайлбарлаж байна.", "textEn": "Money supply (M2) reached MNT 56.6 trillion at the end of November 2026 on preliminary data, growing by MNT 11.4 trillion, or 25.2 percent, from the same period a year earlier, according to reports.\n\nThe growth was mainly driven by increases in tugrik savings deposits of MNT 5.5 trillion (22.4 percent), foreign-currency current accounts of MNT 2.7 trillion (68.6 percent) and tugrik current accounts of MNT 3.4 trillion (33.2 percent).\n\nNarrow money (M1) reached MNT 14.5 trillion at the end of November, up 30.8 percent year on year and 7.3 percent from the previous month. Quasi-money reached MNT 42.0 trillion, edging down from the previous month.\n\nAnalysts say tugrik savings deposits reaching MNT 30.2 trillion shows that the saving behaviour of citizens and businesses is continuing."}, {"id": 8, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Rio%202016%20-%20Weightlifting%20men%27s%2069%20kg%20%2829049391600%29.jpg?width=760", "title": "Дэлхийн аваргаас медаль хүртсэн 86 тамирчинд сар бүр мөнгөн урамшуулал олгож байна", "titleEn": "86 world medal-winning athletes receive monthly cash allowances", "time": "4 цаг", "timeEn": "4 hrs", "text": "2026 онд дэлхийн аварга шалгаруулах тэмцээнээс медаль хүртсэн 13 спортын нийт 86 тамирчинд сар бүрийн мөнгөн урамшуулал олгож байгаа талаар МОНЦАМЭ мэдээллээ. Энэ онд 86 тамирчинд нийт 2 тэрбум 310 сая төгрөг зарцуулжээ.\n\nУрамшууллын хэмжээ тамирчин бүрд харилцан адилгүй бөгөөд хамгийн өндөр нь нэг тамирчинд сард 15 сая төгрөг, хамгийн бага нь 500 мянган төгрөгийг 24 тамирчинд сар бүр олгож байгаа ажээ.\n\n2025 оны ДАШТ-ээс медаль хүртсэн гурван спортын найман тамирчинд 2026 оны нэгдүгээр сарын 1-ээс урамшууллыг шинээр болон нэмж олгосон бол 2026 оны ДАШТ-ээс медаль хүртсэн дөрвөн спортын дөрвөн тамирчинд 2027 оны нэгдүгээр сарын 1-ээс урамшуулал олгож эхлэх юм байна.\n\nТамирчдын мөнгөн урамшууллын тогтолцоо нь олон улсын тавцанд амжилт гаргасан тамирчдыг тогтвортой дэмжих, дараагийн тэмцээнүүдэд бэлтгэх нөхцөлийг бүрдүүлэх зорилготой юм.", "textEn": "A total of 86 athletes from 13 sports who won medals at world championships are receiving monthly cash allowances in 2026, MONTSAME reported. A total of MNT 2.31 billion has been spent on the 86 athletes this year.\n\nThe allowance amounts differ by athlete: the highest is MNT 15 million per month paid to one athlete, while the lowest, MNT 500,000 per month, is paid to 24 athletes.\n\nEight athletes from three sports who won medals at the 2025 world championships began receiving new or increased allowances from January 1, 2026, while four athletes from four sports who medalled at the 2026 world championships will start receiving allowances from January 1, 2027.\n\nThe allowance system aims to provide stable support to athletes who succeed internationally and to create conditions for them to prepare for upcoming competitions."}, {"id": 9, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Weightlifting%20at%20the%202018%20Summer%20Youth%20Olympics%20%E2%80%93%20Boys%27%2056%20kg%20151.jpg?width=760", "title": "Э.Содномпилжээ пара пауэрлифтингийн дэлхийн аваргын хоёр дахь түрүүгээ хүртлээ", "titleEn": "Sodnompiljee wins his second para powerlifting world title", "time": "5 цаг", "timeEn": "5 hrs", "text": "Монголын пара пауэрлифтингийн тамирчин Э.Содномпилжээ дэлхийн аварга шалгаруулах тэмцээнд дахин түрүүлж, дэлхийн аваргын хоёр дахь түрүүгээ хүртсэн талаар МОНЦАМЭ мэдээллээ.\n\nСодномпилжээ нь Монголын пара спортын тэргүүлэх тамирчдын нэг бөгөөд өмнө нь паралимпын наадам болон дэлхийн аварга шалгаруулах тэмцээнүүдэд тогтмол амжилт гаргаж ирсэн туршлагатай тамирчин юм. Энэ удаагийн түрүү нь түүний олон улсын тавцан дахь байр суурийг дахин баталгаажууллаа.\n\nПара пауэрлифтингийн төрөлд тамирчид хэвтээ байрлалаас штанг өргөх дасгалаар өрсөлддөг бөгөөд хүч чадал, техникийн өндөр бэлтгэл шаарддаг. Монголын пара тамирчдын амжилт сүүлийн жилүүдэд тасралтгүй өсөж байгаа нь энэ салбарт хийгдэж буй бэлтгэл, дэмжлэгийн үр дүн гэж спортын салбарынхан үнэлж байна.", "textEn": "Mongolian para powerlifter E. Sodnompiljee has won again at the world championships, claiming his second world title, MONTSAME reported.\n\nSodnompiljee is one of Mongolia's leading para athletes, with a record of consistent success at the Paralympic Games and world championships. This latest title once again confirms his standing on the international stage.\n\nIn para powerlifting, athletes compete in the bench press, an event demanding great strength and technical preparation. Sports officials say the continuous rise in results by Mongolian para athletes in recent years reflects the preparation and support being provided in the sector."}, {"id": 10, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "title": "Уламжлалт эсгий урлалыг ЮНЕСКО-гийн соёлын биет бус өвийн жагсаалтад бүртгэлээ", "titleEn": "UNESCO adds traditional felt making to the Intangible Cultural Heritage list", "time": "5 цаг", "timeEn": "5 hrs", "text": "Монголын уламжлалт эсгий урлалыг ЮНЕСКО-гийн Хүн төрөлхтний соёлын биет бус өвийн жагсаалтад бүртгэсэн талаар мэдээллээ. Эсгий нь нүүдлийн соёл иргэншлийн үндсэн материал бөгөөд гэрийн бүрээс, дэвсгэр, эдлэл хэрэглэл хийхэд өргөн хэрэглэгдсээр ирсэн.\n\nЭсгий хийх уламжлалт технологи нь хонины ноосыг ус, даралтаар нягтруулан боловсруулах арга бөгөөд олон зуун жилийн турш үеэс үед дамжин хадгалагдаж иржээ. Энэхүү гар урлал нь зөвхөн үйлдвэрлэлийн арга биш, нүүдэлчдийн амьдралын хэв маяг, гоо зүйн илэрхийлэл юм.\n\nЮНЕСКО-гийн бүртгэл нь уламжлалт гар урлалыг хамгаалах, залуу үед өвлүүлэх болон олон улсад таниулах ажилд чухал түлхэц болно гэж соёлын салбарынхан үзэж байна. Монгол Улс өмнө нь ч хэд хэдэн соёлын биет бус өвийг уг жагсаалтад бүртгүүлж байсан туршлагатай.", "textEn": "Mongolia's traditional felt making has been inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity, according to reports. Felt is a fundamental material of nomadic civilisation and has long been widely used for ger coverings, mats and household items.\n\nThe traditional technology of felt making processes sheep's wool by compacting it with water and pressure, a method preserved and passed down through generations for centuries. The craft is not only a production technique but also an expression of the nomadic way of life and aesthetics.\n\nCultural officials say the UNESCO inscription will give an important boost to protecting the traditional craft, passing it on to younger generations and promoting it internationally. Mongolia has previously had several elements of its intangible cultural heritage inscribed on the list."}, {"id": 11, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Armed%20Forces%20100711-A-CE583-114.jpg?width=760", "title": "Цэргийн инженерүүд хугацаат цэргийн алба хаагчдын аюулгүй байдлыг хянах ухаалаг цаг бүтээлээ", "titleEn": "Military engineers develop smart watches to monitor conscripts' safety", "time": "6 цаг", "timeEn": "6 hrs", "text": "Монголын цэргийн инженерүүд хугацаат цэргийн алба хаагчдын аюулгүй байдлыг хянах зориулалттай ухаалаг цаг бүтээсэн талаар МОНЦАМЭ мэдээллээ. Төхөөрөмж нь цэргийн алба хаагчийн биеийн байдал, байршил зэрэг үзүүлэлтийг хянах боломжтойгоор бүтээгдсэн байна.\n\nИйм төхөөрөмж нь сургалт, дадлагын үеэр алба хаагчийн эрүүл мэндийн байдалд гэнэтийн өөрчлөлт гарсан тохиолдолд шуурхай мэдээлэл өгч, эмнэлгийн тусламжийг цаг алдалгүй хүргэхэд туслах зорилготой юм.\n\nДотоодын инженерүүдийн бүтээсэн энэ шийдэл нь батлан хамгаалах салбарт шинэ технологи нэвтрүүлэх, импортын бүтээгдэхүүнээс хараат байдлыг бууруулах чиглэлд хийж буй ажлын нэг хэсэг гэж тайлбарлаж байна. Төхөөрөмжийг цаашид туршилтын журмаар анги, нэгтгэлүүдэд нэвтрүүлэх төлөвтэй байна.", "textEn": "Mongolian military engineers have developed smart watches designed to monitor the safety of conscripts, MONTSAME reported. The device is built to track indicators such as the serviceman's physical condition and location.\n\nSuch a device is intended to provide rapid alerts if a serviceman's health changes unexpectedly during training or exercises, helping medical assistance to be delivered without delay.\n\nThe solution, created by domestic engineers, is described as part of efforts to introduce new technology in the defence sector and reduce dependence on imported products. The device is expected to be introduced on a trial basis in military units."}, {"id": 12, "cat": "oron-nutag", "region": "umnugovi", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Open%20pit%20mine.jpg?width=760", "title": "Өмнөговь аймагт уул уурхайн байгаль орчин, орон нутагт үзүүлэх нөлөөллийг хэлэлцлээ", "titleEn": "Mining impacts on environment and communities discussed in Umnugobi", "time": "4 цаг", "timeEn": "4 hrs", "text": "Өмнөговь аймагт уул уурхайн үйл ажиллагааны байгаль орчин болон орон нутгийн иргэдэд үзүүлэх нөлөөллийн асуудлыг хэлэлцсэн талаар МОНЦАМЭ мэдээллээ. Хэлэлцүүлэгт орон нутгийн удирдлага, иргэдийн төлөөлөл болон уул уурхайн компаниудын талууд оролцсон байна.\n\nГовийн бүс нутагт усны нөөц хомс, бэлчээр эмзэг байдаг тул уурхайн ус ашиглалт, тоосжилт, нөхөн сэргээлтийн асуудал иргэдийн анхаарлын төвд байсаар ирсэн. Хэлэлцүүлгээр эдгээр асуудлыг баримт, тоонд тулгуурлан нээлттэй ярилцсан байна.\n\nОрон нутгийн иргэд уул уурхайн орлогын үр өгөөж орон нутагт бодитоор хүрэх, байгаль орчны хяналтыг чангатгах шаардлагыг тавьдаг бол компаниудын зүгээс хэрэгжүүлж буй нөхөн сэргээлт, дэд бүтцийн ажлуудаа танилцуулжээ.", "textEn": "The impacts of mining activity on the environment and local communities have been discussed in Umnugobi aimag, MONTSAME reported. The discussion involved local authorities, community representatives and mining companies.\n\nBecause water resources are scarce and pastures fragile in the Gobi region, issues of mining water use, dust and land rehabilitation have long been at the centre of residents' attention. The discussion addressed these issues openly, based on facts and figures.\n\nLocal residents demanded that the benefits of mining income reach the region in real terms and that environmental monitoring be strengthened, while the companies presented their rehabilitation and infrastructure work."}, {"id": 13, "cat": "oron-nutag", "region": "bayankhongor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gorkhi-Terelj%20National%20Park%2C%20Mongolia%20%28149196365%29.jpg?width=760", "title": "Баянхонгор аймаг уламжлалт гэрийн эрчим хүч хэмнэлттэй халаалтын шийдлийг нэвтрүүлж байна", "titleEn": "Bayankhongor introduces energy-efficient heating solutions for traditional homes", "time": "6 цаг", "timeEn": "6 hrs", "text": "Баянхонгор аймаг уламжлалт гэр сууцны эрчим хүч хэмнэлттэй халаалтын шийдлүүдийг нэвтрүүлж байгаа талаар МОНЦАМЭ мэдээллээ. Шийдлүүд нь өвлийн улиралд гэрийн дулаан алдагдлыг бууруулж, түлшний хэрэглээг хэмнэх зорилготой юм.\n\nУламжлалт гэр нь нүүдлийн амьдралд тохирсон сууц боловч өвлийн хүйтэнд халаалтад их хэмжээний түлш шаарддаг нь өрхийн зардал болон агаарын чанарт нөлөөлдөг. Дулаалга сайжруулсан бүрээс, үр ашигтай зуух зэрэг шийдлүүд энэ ачааллыг бууруулах боломжтойг туршилтууд харуулж байна.\n\nОрон нутгийн удирдлага эдгээр шийдлийг өрхүүдэд үе шаттайгаар таниулж, туршлагыг бусад сумдад түгээн дэлгэрүүлэх чиглэлээр ажиллаж байгаа юм байна.", "textEn": "Bayankhongor aimag is introducing energy-efficient heating solutions for traditional ger homes, MONTSAME reported. The solutions aim to reduce heat loss in winter and save fuel consumption.\n\nThe traditional ger is a dwelling suited to nomadic life, but heating it in winter cold requires large amounts of fuel, affecting household costs and air quality. Trials show that solutions such as improved insulation covers and efficient stoves can reduce this burden.\n\nLocal authorities are introducing the solutions to households in stages and working to spread the experience to other soums."}, {"id": 14, "cat": "oron-nutag", "region": "dornod", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/13-08-06-abu-dhabi-airport-16.jpg?width=760", "title": "Дорнод аймаг хөгжлийн бэрхшээлтэй иргэддээ нислэгийн үнийн хөнгөлөлт үзүүлнэ", "titleEn": "Dornod to discount airfares for residents with disabilities", "time": "7 цаг", "timeEn": "7 hrs", "text": "Дорнод аймаг хөгжлийн бэрхшээлтэй иргэддээ дотоодын нислэгийн тийзний үнийн хөнгөлөлт үзүүлэхээр болсон талаар мэдээллээ. Аймгийн хэмжээнд хөгжлийн бэрхшээлтэй 4,248 иргэн бүртгэлтэй байна.\n\nХөнгөлөлт нь алслагдсан бүс нутгийн иргэд эмнэлгийн тусламж, төрийн үйлчилгээ авахаар нийслэл болон бусад төв рүү зорчих зардлын ачааллыг бууруулах зорилготой юм. Агаарын тээвэр нь зүүн бүсийн иргэдийн хувьд цаг хугацаа хэмнэх чухал хэрэгсэл болдог.\n\nМөн аймаг ирэх онд хөгжлийн бэрхшээлтэй иргэдэд зориулсан өдрийн үйлчилгээний төв байгуулахаар төлөвлөж байгаа ажээ. Эдгээр арга хэмжээ нь иргэдийн нийгмийн оролцоог дэмжих орон нутгийн бодлогын нэг хэсэг юм.", "textEn": "Dornod aimag will provide discounts on domestic airfares for its residents with disabilities, according to reports. A total of 4,248 residents with disabilities are registered in the aimag.\n\nThe discount aims to reduce the cost burden on residents of the remote region who travel to the capital and other centres for medical care and public services. Air transport is an important time-saving means of travel for people in the eastern region.\n\nThe aimag also plans to establish a day care centre for people with disabilities next year. These measures form part of local policy to support the social participation of citizens."}, {"id": 15, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2017%20-%20%D0%9A%D0%B8%D1%97%D0%B2%20-%20%D0%A1%D0%B2%D1%96%D1%82%D0%B0%D0%BD%D0%BE%D0%BA%20%D0%BD%D0%B0%D0%B4%20%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE%D0%BC.jpg?width=760", "title": "Зеленский арванхоёрдугаар сарын 24-нөөс эхлэх гурван үе шаттай гал зогсоох төлөвлөгөөг зарлалаа", "titleEn": "Zelenskyy announces three-phase ceasefire plan starting December 24", "time": "1 цаг", "timeEn": "1 hr", "text": "Украины Ерөнхийлөгч Володимир Зеленский баасан гарагт гурван үе шаттай гал зогсоох төлөвлөгөөг зарлалаа. Төлөвлөгөө ёсоор эхний үе шат арванхоёрдугаар сарын 24-нд, хоёр дахь нь арванхоёрдугаар сарын 31-нд, гурав дахь нь нэгдүгээр сарын 6-нд эхлэх юм.\n\nЭнэхүү зарлал нь АНУ-ын Ерөнхийлөгч Дональд Трамп, хэлэлцээний төлөөлөгчид болон цэргийн албаныхантай хийсэн яриа хэлэлцээний дараа гарчээ. Зеленский Украины нийт нутаг дэвсгэр, түүний дотор Хар тэнгисийн усан дээгүүрх бүрэн гал зогсоолтын талаар ярилцсанаа хэлж, Оросын тал тохиролцоог дагана гэдэгт найдаж буйгаа илэрхийлсэн байна.\n\nКремлийн зүгээс эхэндээ баярын гал зогсоолт Хар тэнгист хамаарахгүй гэж мэдэгдсэн ч дараа нь Украины тал гал нээхгүй бол тэнгист ч үйлчилнэ гэж байр сууриа тодруулжээ. Гал зогсоох хугацааг нэгдүгээр сарын 8-наас цааш сунгаж, тасралтгүй үргэлжлүүлэх саналыг Украины тал дэмжиж байгаа бөгөөд АНУ-ын тусгай элч Стив Уиткофф энэ асуудлыг Москвад тавихаар байгаа ч Оросын талаас эерэг дохио хараахан ирээгүй байна.\n\nҮүний зэрэгцээ Зеленский Европын удирдагчид болон НАТО-гийн Ерөнхий нарийн бичгийн даргатай агаарын довтолгооноос хамгаалах чадавхыг бэхжүүлэх асуудлаар холбоотой ажиллаж буйгаа мэдэгдсэн юм.", "textEn": "Ukrainian President Volodymyr Zelenskyy on Friday announced a three-phase ceasefire plan, with the first phase scheduled to begin on December 24, followed by two more phases on December 31 and January 6.\n\nThe announcement came after discussions with US President Donald Trump, negotiators and military officials, as diplomatic efforts to end the war with Russia continued. Zelenskyy said they had discussed a complete ceasefire across Ukraine's entire territory, including the waters of the Black Sea, and expressed hope that Russia would comply with the agreement.\n\nThe Kremlin initially said the holiday truce would not reach the Black Sea, but later clarified that it would extend to the sea as long as Ukraine holds its fire. Ukraine supports extending the ceasefire beyond January 8 as one unbroken truce, an idea put forward by French President Emmanuel Macron, and US envoy Steve Witkoff is to raise it with Moscow, though there has been no positive signal from Russia so far.\n\nZelenskyy also said he is working with European leaders and the NATO Secretary General to strengthen Ukraine's air defence capabilities."}, {"id": 16, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/European%20council%20building%20in%20Brussels.jpg?width=760", "title": "Европын Холбоо Украины элсэлтийн хэлэлцээний бүх кластерыг нээлээ", "titleEn": "EU opens all of Ukraine's accession negotiation clusters", "time": "2 цаг", "timeEn": "2 hrs", "text": "Европын Холбоо Украины гишүүнээр элсэх хэлэлцээний сүүлийн хоёр кластер болох тээвэр болон хөдөө аж ахуйн кластерыг нээж, ингэснээр нийт зургаан кластер бүгд нээгдсэн талаар мэдээллээ.\n\nУкраины Ерөнхийлөгч Володимир Зеленский үүнийг «түүхэн үйл явдал» гэж үнэлж, энэ онд амласан зорилтдоо хүрснээ мэдэгдсэн байна. Тэрээр Украин Европын Холбооны бүрэн эрхт гишүүн болох эрхтэй бөгөөд Европт хэрэгтэй хүч, туршлага, ойлголтыг эзэмшдэг гэж онцолсон юм.\n\nҮүний зэрэгцээ Украин тээврийн визгүй горимыг дахин хоёр жилээр сунгаж, Европын Комиссын Ерөнхийлөгч Урсула фон дер Ляйентэй дроны гэрээ байгуулсан байна. Элсэлтийн хэлэлцээний бүх бүлэг нээгдсэн нь Украины Европын интеграцын замд чухал ахиц боловч бодит гишүүнчлэл нь шинэчлэлийн явц болон гишүүн орнуудын эцсийн зөвшөөрлөөс шалтгаална.", "textEn": "The European Union has opened the final two clusters of Ukraine's accession negotiations, on transport and agriculture, meaning all six clusters are now open, according to reports.\n\nUkrainian President Volodymyr Zelenskyy hailed the step as a 'historic event' and said the goal promised for this year had been achieved. He stressed that Ukraine deserves to be a full member of the European Union and has the strength, experience and understanding that Europe needs.\n\nAt the same time, Ukraine extended its transport visa-free regime for another two years and signed a drone deal with European Commission President Ursula von der Leyen. Opening all negotiation clusters is an important advance on Ukraine's European integration path, though actual membership will depend on the pace of reforms and the final consent of member states."}, {"id": 17, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/13-08-06-abu-dhabi-airport-28.jpg?width=760", "title": "Абу Даби дахь гурван талт хэлэлцээ нутаг дэвсгэрийн асуудлаар ахицгүй өндөрлөлөө", "titleEn": "Abu Dhabi trilateral talks end without agreement on territory", "time": "3 цаг", "timeEn": "3 hrs", "text": "АНУ, Орос, Украины гурван талт хэлэлцээ Абу Дабид хоёр өдөр үргэлжилсний эцэст нутаг дэвсгэрийн маргаан болон аюулгүй байдлын баталгааны асуудлаар шийдэлд хүрэлгүй өндөрлөсөн талаар мэдээллээ.\n\nАНУ-ын зуучлагч Жаред Кушнер, Стив Уиткофф нар хэлэлцээний үр дүнг Оросын Ерөнхийлөгч Владимир Путинд танилцуулахаар Москва руу явах бөгөөд үүний дараа Дублинд очиж, Европын удирдагчдын албан бус уулзалтад оролцож буй Украины Ерөнхийлөгч Володимир Зеленскийтэй уулзах юм байна.\n\nҮндсэн хэлэлцээний хажуугаар Украины хэлэлцээний төлөөлөгч Рустем Умеров НАТО, Европын Комисс болон E4 бүлгийн төлөөлөгчидтэй зохицуулалтын уулзалтууд хийжээ. Талуудын байр суурийн зөрүү хэвээр байгаа ч дипломат суваг үргэлжилж байгаа нь хэлэлцээний үйл явц тасраагүйг харуулж байна.", "textEn": "Trilateral negotiations between the United States, Russia and Ukraine in Abu Dhabi concluded after two days without a resolution on territorial disputes or security guarantees, according to reports.\n\nAmerican mediators Jared Kushner and Steve Witkoff are travelling to Moscow to brief Russian President Vladimir Putin on the outcome of the discussions. They will then travel to Dublin to meet Ukrainian President Volodymyr Zelensky, who is attending an informal European leadership summit.\n\nAlongside the main talks, Ukrainian negotiator Rustem Umerov held coordination meetings with representatives from NATO, the European Commission and the E4 group. Although the parties' positions remain far apart, the continuation of the diplomatic channel shows the negotiation process has not broken down."}, {"id": 18, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/9358060%20Sea%20Cargo%20Express.jpg?width=760", "title": "Оросын дронууд Румыны эргийн ойролцоо гурван худалдааны хөлгийг онолоо", "titleEn": "Russian drones strike three commercial vessels off Romania's Black Sea coast", "time": "4 цаг", "timeEn": "4 hrs", "text": "Оросын дронууд баасан гарагт Румыны Хар тэнгисийн эргийн ойролцоо, Сулинагийн орчимд гурван худалдааны хөлөг оногдсон талаар мэдээллээ. Румыны Ерөнхийлөгч Никушор Дан уг хөлгүүдийг эзлэгдсэн Крымээс хөөргөсөн Оросын дронууд оногдсоныг баталгаажуулсан байна.\n\nХар тэнгис нь Украины экспортын чухал зам бөгөөд боомт, хөлөг онгоцууд удаа дараа цохилтод өртөж ирсэн. Германы Гадаад хэргийн яамны мэдээлснээр Герман, Франц, Их Британи, Италийн гадаад хэргийн сайд нар Берлинд Турк, Саудын Араб, Египет, Пакистаны төлөөлөгчидтэй уулзаж, үр тарианы экспортыг сэргээхийн тулд Хар тэнгист нэн даруй гал зогсоохыг уриалсан байна.\n\nНөгөө талд Оросын Гадаад хэргийн яам Украиныг тэнгист хурцадмал байдлыг нэмэгдүүлж байна гэж буруутгажээ. Баярын гал зогсоолтын хэлэлцээ үргэлжилж байгаа энэ үед тэнгис дэх аюулгүй байдал хэлэлцээний гол сэдвүүдийн нэг хэвээр байна.", "textEn": "Russian drones struck three commercial vessels off Romania's Black Sea coast near Sulina on Friday, according to reports. Romanian President Nicușor Dan confirmed that the vessels were hit by Russian drones launched from occupied Crimea.\n\nThe Black Sea is a crucial route for Ukraine's exports, and ports and ships there have repeatedly come under attack. According to Germany's foreign ministry, the foreign ministers of Germany, France, Britain and Italy met counterparts from Turkey, Saudi Arabia, Egypt and Pakistan in Berlin and issued a joint call for an immediate ceasefire in the Black Sea so that grain exports can resume.\n\nRussia's foreign ministry, for its part, accused Ukraine of escalating at sea. As holiday ceasefire discussions continue, maritime security remains one of the central topics of the negotiations."}, {"id": 19, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/OSCE%20Parliamentary%20Assembly%20Migration%20Committee%20visit%20to%20Madrid%2C%20Spain%20on%2020%20March%202025%20-%2013.jpg?width=760", "title": "Испанийн улс төрийн удирдагчид эвслийн засгийн газар байгуулах хэлэлцээгээ үргэлжлүүлж байна", "titleEn": "Spanish political leaders continue coalition talks after inconclusive election", "time": "5 цаг", "timeEn": "5 hrs", "text": "Испанийн улс төрийн удирдагчид арваннэгдүгээр сарын 29-нд болсон бүх нийтийн сонгуулийн дүн тодорхойгүй гарсны дараа засгийн эрхийг бүрдүүлэх олонхыг бий болгохоор хэлэлцээгээ үргэлжлүүлж байгаа талаар мэдээллээ.\n\nСонгуулийн дараа аль ч нам дангаараа олонх болоогүй тул эвслийн засгийн газар байгуулах нь цорын ганц бодит гарц болоод байна. Хэлэлцээний явцад намуудын хөтөлбөрийн зөрүү, бүс нутгийн асуудал зэрэг хүнд сэдвүүд хөндөгдөж байгаа юм.\n\nЭвсэл байгуулагдах хүртэл үүрэг гүйцэтгэгч засгийн газар төрийн өдөр тутмын ажлыг үргэлжлүүлэх бөгөөд хэлэлцээ сунжирвал дахин сонгууль явуулах магадлал ч яригдаж байна. Испани нь Европын Холбооны томоохон эдийн засгийн нэг тул улс төрийн тогтвортой байдал нь бүс нутгийн хэмжээнд анхаарал татаж байна.", "textEn": "Spanish political leaders are continuing negotiations to assemble a governing majority following the inconclusive general election held on November 29, according to reports.\n\nNo party won a majority on its own in the election, making a coalition government the only realistic path forward. The talks are touching on difficult topics such as differences in party programmes and regional questions.\n\nUntil a coalition is formed, a caretaker government will continue the day-to-day work of the state, and if the talks drag on, the possibility of another election is also being discussed. As one of the European Union's major economies, Spain's political stability draws attention across the region."}];

const RATES = {"date": "2026-12-20", "items": [{"code": "USD", "mnt": 3623.47, "chg": 0}, {"code": "EUR", "mnt": 3885.45, "chg": 0}, {"code": "JPY", "mnt": 22.49, "chg": 1}, {"code": "CNY", "mnt": 540.55, "chg": 0}, {"code": "KRW", "mnt": 2.7, "chg": 1}, {"code": "RUB", "mnt": 43.53, "chg": 1}, {"code": "GBP", "mnt": 4634.6, "chg": 1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -23,
    "code": 1
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 6,
    "code": 51
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -6,
    "code": 3
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -9,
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
