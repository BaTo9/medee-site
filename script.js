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

// ===== Бодит мэдээнүүд (2026-12-12) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=1000", "text": "Монгол Ардын Намын Удирдах зөвлөл арванхоёрдугаар сарын 11-нд хуралдаж, Ерөнхийлөгчийн ээлжит бус сонгуульд оролцох бэлтгэл болон нэр дэвшигч тодруулах журмыг хэлэлцлээ. Намын дарга, Ерөнхий сайд Н.Учрал сонгуулийн төв штабыг байгуулж, ард түмнээс санал авах аяныг албан ёсоор эхлүүлснээ мэдэгдэв.\nСанал асуулгад намын 317 мянган гишүүн оролцох боломжтой бөгөөд 21 аймаг, 330 сум, нийслэлийн есөн дүүрэг дэх нийт 2,810 байгууллагаас санал авна. Анхан шатны нэг байгууллага гурваас илүүгүй хүний нэр дэвшүүлж, гишүүд enam.mn платформ, гар утасны аппликэйшн болон үүрүүдэд байрлуулсан киоскоор саналаа өгнө.\nҮүнтэй зэрэгцэн 117 төрийн бус байгууллага, мэргэжлийн холбоодод нэр дэвшүүлэх хүнийхээ нэрийг илгээх хүсэлт хүргүүлэхээр болжээ. Нэр дэвшигч заавал МАН-ын гишүүн байх шаардлагагүйг Н.Учрал онцолсон байна.\nНам нэр дэвшигчид гурван үндсэн шаардлага тавьжээ. Тухайлбал гишүүд болон иргэний нийгмийн дэмжлэгийг хүлээсэн, авлига болон албан тушаалын хэрэгт холбогдоогүй, Үндсэн хуульд зааснаас бусад эрхээс татгалзаж тогтолцооны шинэчлэлийг дэмждэг байх ёстой.\nСанал авах ажиллагаа 14 хоног үргэлжилж, нэгдсэн дүнг намын хяналтын болон ёс зүйн хороогоор хэлэлцүүлсний дараа Бага хуралд танилцуулна. Нэр дэвшигчтэй албан ёсны гэрээ байгуулахаар төлөвлөжээ.", "textEn": "The Mongolian People's Party leadership council met on December 11 to discuss preparations for the extraordinary presidential election and the procedure for selecting its nominee. Party leader and Prime Minister N. Uchral said a central election headquarters had been established and a public consultation campaign officially launched.\nThe party's 317,000 members may take part, with views collected from 2,810 organisations across 21 provinces, 330 soums and Ulaanbaatar's nine districts. Each primary organisation may propose no more than three people, while members can vote through enam.mn, a mobile application or kiosks at party cells.\nRequests will also be sent to 117 non-governmental organisations and professional associations to submit names. Uchral stressed that the nominee does not have to be an MPP member.\nThe party set three main requirements: support from members and civil society, no involvement in corruption or official misconduct cases, and willingness to renounce powers beyond those in the Constitution while supporting systemic reform.\nConsultation will last 14 days. Results will be reviewed by the party's control and ethics committees before presentation to its Little Khural, and a formal agreement is planned with the nominee.", "time": "1 цаг", "timeEn": "1 hour", "title": "МАН Ерөнхийлөгчид нэр дэвшигчээ гишүүд болон иргэний нийгмийн саналаар тодруулна", "titleEn": "MPP to select presidential nominee through members and civil society"},
  {"cat": "ediin-zasag", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Hang%20Seng%20Bank%20Headquarters%20Building%2027-12-2023.jpg?width=760", "text": "Улсын Их Хурлын арванхоёрдугаар сарын 11-ний нэгдсэн хуралдаанаар Банкны тухай хуульд нэмэлт, өөрчлөлт оруулах төслийг үзэл баримтлалын хүрээнд хэлэлцэхийг санал хураалтад оролцсон гишүүдийн 70 гаруй хувь дэмжлээ. Хамт өргөн мэдүүлсэн дагаж мөрдөх журмын болон Төв банкны тухай хуулийн төслүүдийг ч дэмжсэн байна.\nТөслөөр гадаадын банк, түүний салбар болон төлөөлөгчийн газар Монголд байгуулах эрх зүйн үндсийг шинээр тогтооно. Гадаад банкны салбар хадгаламж татахаас бусад үйл ажиллагааг Монголбанкны зөвшөөрөлтэйгээр эрхлэхээр хязгаарлажээ.\nБанкны хувьцааны дээд хязгаарыг системд нөлөө бүхий банкинд 34 хувь, бусад банкинд 51 хувь болгон ялгавартай тогтоохоор тусгасан. Олон улсын хориг арга хэмжээний жагсаалтад орсон этгээд банк үүсгэн байгуулахыг хориглоно.\nХууль санаачлагчид өрсөлдөөн нэмэгдэж, урт хугацааны эх үүсвэр болон засаглалын стандарт сайжрах боломжтой гэж үзэж байна.", "textEn": "At its December 11 plenary session, parliament supported debating Banking Law amendments in concept, with more than 70 percent of participating members in favour. Related implementation and central bank bills were also supported.\nThe draft would create a legal basis for foreign banks, branches and representative offices in Mongolia. A foreign branch could conduct activities other than taking deposits, subject to Bank of Mongolia approval.\nSingle-shareholder caps would be 34 percent for systemically important banks and 51 percent for others. Persons on international sanctions lists would be barred from founding banks.\nSponsors say competition, long-term funding and governance standards could improve.", "time": "2 цаг", "timeEn": "2 hours", "title": "УИХ гадаадын банкны салбар нээх хуулийн төслийг хэлэлцэхийг дэмжлээ", "titleEn": "Parliament backs debate on foreign bank branches"},
  {"cat": "ediin-zasag", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Frankfurt%20Stock%20Exchange%20%28Ank%20Kumar%2C%20Infosys%29%2001.jpg?width=760", "text": "Засгийн газар арванхоёрдугаар сарын 11-нд хөрөнгийн зах зээлийг дэмжих 2027-2030 оны бодлогоо танилцууллаа. Ерөнхий сайд Н.Учрал санхүүгийн салбарыг банк болон хөрөнгийн зах зээл гэсэн хоёр тулгууртай болгох зорилтыг онцолсон байна.\nОдоогоор санхүүгийн салбарын 78.5 хувийг банк эзэлж, хөрөнгийн зах зээл, даатгал болон бусад байгууллагын нийлбэр 21.5 хувь байна. Монголын дотоодын нийт бүтээгдэхүүн 89.9 их наяд төгрөгт хүрсэн гэж тэр мэдэгдэв.\nБодлогын хүрээнд Монголын хөрөнгийн биржийг олон улсын зах зээлтэй холбож, ангиллыг ахиулах, давхар бүртгэл болон хадгаламжийн бичиг гаргах ажлыг эхлүүлнэ. Биржийн арилжааны шимтгэлийг 0.30 хувиас 0.10 хувь болгож, иргэний нийт зардлыг 20 хувиар бууруулахаар төлөвлөжээ.\nЗорилт биелбэл зах зээлийн үнэлгээ 16.7 их наядаас 50 гаруй их наяд төгрөгт хүрч, 20-иос дээш компани IPO хийж, оролцогч иргэд нэг саяд хүрэх тооцоотой байна.", "textEn": "The government presented its 2027-2030 capital market policy on December 11. Prime Minister N. Uchral said the financial sector should rest on two pillars: banks and capital markets.\nBanks currently account for 78.5 percent of the sector, while capital markets, insurance and other institutions make up 21.5 percent. He said GDP had reached 89.9 trillion tugrik.\nPlans include linking the Mongolian Stock Exchange to international markets, improving its classification, dual listings and depositary receipts. Trading commission would fall from 0.30 to 0.10 percent, reducing citizens' total costs by 20 percent.\nTargets include raising market value from 16.7 trillion to over 50 trillion tugrik, more than 20 IPOs and one million participating citizens.", "time": "3 цаг", "timeEn": "3 hours", "title": "Хөрөнгийн зах зээлийн үнэлгээг 50 их наяд төгрөгөөс давуулах бодлого зарлалаа", "titleEn": "Government unveils plan to lift capital market above 50 trillion tugrik"},
  {"cat": "uls-tor", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20General%20Budget%202017-18%20documents%20brought%20in%20the%20Parliament%20House%20premises%20under%20security%2C%20in%20New%20Delhi%20on%20February%2001%2C%202017.jpg?width=760", "text": "Улсын төсвийн төлөвлөгөөний дэлгэрэнгүй задаргааг олон нийтэд ил болгох нийтийн өргөдлийг 100,096 хүн дэмжиж гарын үсэг зурсныг УИХ-ын арванхоёрдугаар сарын 11-ний хуралдаанд танилцууллаа. Өргөдлийг иргэн Н.Амаржин арваннэгдүгээр сарын 23-нд цахим системд санаачилсан байна.\nӨргөдөлд төсөвт тусгасан төсөл, арга хэмжээ, хөтөлбөр болон урсгал зардлын төлөвлөгөөг дэлгэрэнгүй задгай файл хэлбэрээр нийтлэх зохицуулалтыг Төсвийн тухай хуульд оруулахыг санал болгожээ.\nХуулиар 100 мянгаас дээш иргэн дэмжсэн өргөдлийг УИХ авч хэлэлцдэг. УИХ-ын дарга С.Бямбацогт өргөдлийг холбогдох Байнгын хороонд шилжүүлж, санал дүгнэлтээ цаг алдалгүй танилцуулах чиглэл өгөв.", "textEn": "A public petition seeking detailed disclosure of the state budget plan has been signed by 100,096 people, parliament was told on December 11. Citizen N. Amarjin launched it online on November 23.\nIt proposes amending the Budget Law so projects, measures, programmes and current expenditure plans are published in detailed open files.\nParliament considers petitions supported by at least 100,000 citizens. Speaker S. Byambatsogt referred it to the relevant standing committee and instructed it to present conclusions without delay.", "time": "4 цаг", "timeEn": "4 hours", "title": "Төсвийн задаргааг ил болгох өргөдлийг 100,096 иргэн дэмжжээ", "titleEn": "100,096 citizens back petition for detailed budget disclosure"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Red%20and%20Blue%20Lights%20-%20BLM%204th%20Precinct%20Minneapolis%20Police%20%2823493416345%29.jpg?width=760", "text": "Цагдаагийн байгууллага энэ оны эхний 11 сард мансууруулах эм, сэтгэцэд нөлөөт бодистой холбоотой 469 гэмт хэрэг илрүүлж, 567 холбогдогчийг тогтоон шалгаж байгааг мэдээллээ. Нийт 136,984 хүний нэг удаа хэрэглэх хэмжээний 16 төрлийн бодисын хууль бус эргэлтийг таслан зогсоосон байна.\nБүртгэгдсэн хэргийн 261-ийг шүүхэд шилжүүлэх саналтайгаар прокурорт хүргүүлжээ. Илрүүлсэн хэрэг өмнөх оны мөн үеэс 182 нэгж буюу 1.6 дахин өссөн дүнтэй байна.\nИнтерполын шугамаар эрэн сурвалжилсан 40 этгээдээс 20-ыг нь олж тогтоон Монголд авчирч мөрдөн шалгах ажиллагааг үргэлжлүүлжээ. Энэ онд шүүхээр эцэслэн шийдвэрлэгдсэн 109 хэргийн 616 ширхэг эд мөрийн баримтыг устгасан байна.", "textEn": "Police said they uncovered 469 narcotics and psychotropic-substance crimes in the first 11 months of the year and identified 567 suspects. Illegal circulation of 16 types of substances, enough for 136,984 single uses, was stopped.\nOf the recorded cases, 261 were sent to prosecutors with a proposal for trial. Detected crimes rose by 182, or 1.6 times, from a year earlier.\nTwenty of 40 people sought through Interpol were located, brought to Mongolia and remain under investigation. This year 616 items of evidence from 109 finally adjudicated cases were destroyed.", "time": "5 цаг", "timeEn": "5 hours", "title": "Мансууруулах бодистой холбоотой 469 гэмт хэрэг илрүүлжээ", "titleEn": "Police uncover 469 drug-related crimes"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Skyline%20view%20from%20Seoul%20City%20%28South%20Korea%29.jpg?width=760", "text": "Нийгмийн даатгалын ерөнхий газар болон БНСУ-ын Үндэсний тэтгэврийн алба арванхоёрдугаар сарын 11-нд санамж бичиг байгууллаа. Баримт бичиг нь монгол иргэн Солонгосоос тэтгэвэр авах явцыг хялбарчилж, хувийн мэдээллийг баталгаажуулах болон төрийн байгууллага хооронд албан ёсны мэдээлэл солилцох тогтолцоо бүрдүүлэхэд чиглэжээ.\nХоёр улсын 2006 оны нийгмийн хамгааллын хэлэлцээрийн дагуу 2007-2026 онд Монголын Нийгмийн даатгалын санд 40.9 тэрбум төгрөгийн шимтгэл төвлөрсөн байна. Солонгост шимтгэл төлсөн 7,234 хүнд есөн тэрбум вон буцаан олгожээ.\nӨнгөрсөн хугацаанд БНСУ-д ажиллаж, амьдарч байсан 23.9 мянган монгол иргэн тэтгэврийн даатгалд даатгуулсан гэж Нийгмийн даатгалын ерөнхий газар мэдээлэв.", "textEn": "Mongolia's Social Insurance General Office and South Korea's National Pension Service signed a memorandum on December 11. It aims to simplify Mongolians receiving Korean pensions, verify personal information and establish official inter-agency data exchange.\nUnder the countries' 2006 social protection agreement, 40.9 billion tugrik in contributions entered Mongolia's social insurance fund from 2007 to 2026. Nine billion won was refunded to 7,234 people who paid contributions in Korea.\nThe office said 23,900 Mongolians who had worked and lived in South Korea were covered by pension insurance.", "time": "6 цаг", "timeEn": "6 hours", "title": "Монгол, Солонгосын тэтгэврийн байгууллагууд мэдээлэл солилцоно", "titleEn": "Mongolian and Korean pension agencies to exchange information"},
  {"cat": "niigem", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tuin%20River%20%28Mongolia%29%202012%2004.jpg?width=760", "text": "Монгол Улс Freshwater Challenge санаачилгад нэгдсэнээ арванхоёрдугаар сарын 11-нд албан ёсоор зарлалаа. Байгаль орчин, уур амьсгалын өөрчлөлтийн сайд Ц.Сандаг-Очир НҮБ-ын Усны бага хурлын хүрээнд болсон уулзалтын үеэр энэ тухай мэдэгдэж, хөгжлийн түншүүд болон хувийн хэвшлийг хамтран ажиллахыг уриалжээ.\nМонгол 2030 он гэхэд голын эх бүрдэх тусгай хамгаалалттай газрын хувийг 49.9-өөс 60 хувьд хүргэж, нэмэлт 1.46 сая га газрыг хамгаалалтад авах зорилт тавьсан байна.\n333 нуур санаачилгын хүрээнд ус хуримтлуулах байгууламж, цөөрөм, жижиг усан сан 250 орчмыг байгуулж, нуур болон намгархаг газрын 12 экосистемийг нөхөн сэргээхээр төлөвлөжээ. Голын сав бүрд ус хамгаалах бүсийн хилийг тогтоож мөрдүүлнэ.", "textEn": "Mongolia officially announced on December 11 that it has joined the Freshwater Challenge. Environment and Climate Change Minister Ts. Sandag-Ochir made the announcement at a meeting during the UN Water Conference and called on development partners and business to cooperate.\nMongolia aims by 2030 to raise specially protected river headwater areas from 49.9 to 60 percent, adding 1.46 million hectares.\nUnder the 333 Lakes initiative, around 250 water-retention structures, ponds and small reservoirs are planned, along with restoration of 12 lake and wetland ecosystems. Water protection boundaries will be set and enforced in every river basin.", "time": "7 цаг", "timeEn": "7 hours", "title": "Монгол Улс цэнгэг усны экосистем хамгаалах олон улсын санаачилгад нэгдлээ", "titleEn": "Mongolia joins international freshwater protection initiative"},
  {"cat": "ediin-zasag", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Soda%20bottles%20at%20the%20ALDI%20supermarket%2C%20Oude%20Pekela%20%282019%29.jpg?width=760", "text": "Чихэр, чихэр орлуулагч агуулсан ундааны онцгой албан татварыг 2027 оны нэгдүгээр сарын 1-нээс хэрэгжүүлэх бэлэн байдлыг үнэлэх салбар хоорондын зөвлөлдөх уулзалт арванхоёрдугаар сарын 11-нд боллоо. Уулзалтыг Эрүүл мэндийн яам, Татварын ерөнхий газар болон судалгааны институт Дэлхийн эрүүл мэндийн байгууллагын дэмжлэгтэй зохион байгуулжээ.\nОролцогчид олон улсын нотолгоо, ДЭМБ-ын зөвлөмж, Монголд татвар хэрэгжүүлэх бодлогын үндэслэл болон байгууллагуудын бэлтгэлийг хэлэлцсэн байна. Савласан ус, ундаа, шүүсний үйлдвэрүүдэд хийсэн хяналт, татвар болон гаалийн байгууллагын ажил, стандарт, лабораторийн үйл ажиллагааг мөн танилцуулжээ.\nУулзалтын төгсгөлд энэ сараас 2027 оны гуравдугаар сар хүртэлх зохицуулалт, хариуцах ажил болон бэлэн байдлын шалгах хуудсыг нэгтгэхээр болжээ.", "textEn": "An intersectoral consultation on December 11 assessed readiness to introduce an excise tax on drinks containing sugar or sweeteners from January 1, 2027. The health ministry, tax authority and a research institute organised it with World Health Organization support.\nParticipants discussed international evidence, WHO recommendations, Mongolia's policy rationale and agency preparations. Inspections of bottled water, drink and juice producers, tax and customs work, standards and laboratory operations were also presented.\nThey agreed to consolidate coordination, responsibilities and a readiness checklist through March 2027.", "time": "8 цаг", "timeEn": "8 hours", "title": "Чихэрлэг ундааны татварыг хэрэгжүүлэх бэлтгэлийг хэлэлцлээ", "titleEn": "Preparations discussed for sugary drinks tax"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Vladimir%20Putin%20%26%20Donald%20Trump%20in%20Helsinki%2C%2016%20July%202018%20%282%29.jpg?width=760", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп баасан гарагт Оросын Ерөнхийлөгч Владимир Путинтэй утсаар ярьсны дараа Украины дайныг баярын өдрүүдэд хоёр удаа түр зогсоохоор тохирсон гэж мэдэгдэв. Түүний хэлснээр эхний завсарлага 12 дугаар сарын 31-нээс 1 дүгээр сарын 2 хүртэл, хоёр дахь нь 1 дүгээр сарын 6-наас 8 хүртэл үргэлжилж, тус бүр шөнө дундын дараа нэг минутын үед эхэлнэ.\nВашингтон мөн 12 дугаар сарын 24, 25, 26-нд гал зогсоох санал тавьсан бөгөөд талууд үүнийг хэлэлцэж байгаа гэж Трамп нийгмийн сүлжээндээ бичжээ. Орост үнэн алдартны Зул сарыг 1 дүгээр сарын 7-нд тэмдэглэдэг бол Украин 12 дугаар сарын 25-нд тэмдэглэдэг.\nУдирдагчид мөн Абу-Дабид тохирсон олзлогдогсод солилцох ажлыг эцэслэсэн байна. Нийт 3,404 хүн гэртээ харих бөгөөд тэдгээрийн тал нь Орос, тал нь Украины иргэд байх аж.\nГал зогсоох мэдэгдлийг Украины тал тухайн үед хараахан баталгаажуулаагүй байв. Кремлийн зөвлөх Юрий Ушаковын хэлснээр Путин хүмүүнлэгийн хүчин чармайлтын хүрээнд хоёр завсарлагыг санал болгосон байна.", "textEn": "US President Donald Trump said on Friday, after a phone call with Russian President Vladimir Putin, that fighting in Ukraine would pause twice over the holidays. According to Trump, the first break will run from December 31 through January 2 and the second from January 6 through January 8, each beginning one minute after midnight.\nWashington has also proposed a ceasefire on December 24, 25 and 26, and Trump wrote on social media that the sides are considering it. Orthodox Christmas is marked in Russia on January 7, while Ukraine celebrates Christmas on December 25.\nThe leaders also finalized a prisoner exchange agreed during negotiations in Abu Dhabi. A total of 3,404 people are to return home, half of them Russian and half Ukrainian.\nThe ceasefire announcement had not yet been confirmed by the Ukrainian side at the time. Kremlin adviser Yuri Ushakov said Putin had proposed the two pauses as part of humanitarian efforts.", "time": "3 цаг", "timeEn": "3 hours", "title": "Трамп: Путин шинэ жил, үнэн алдартны Зул сараар гал зогсоохыг зөвшөөрсөн", "titleEn": "Trump says Putin agreed to New Year and Orthodox Christmas ceasefires"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kyiv%20-%20Khreshchatyk%20near%20Maidan%20Nezaleznosti.jpg?width=760", "text": "Киев хотын төвийн Шевченкивский дүүргийн Велика Житомирска гудамжинд баасан гаргийн үд дундын өмнөхөн автомашин дэлбэрч, дөрвөн хүн амь үрэгдэж, нэг хүн шархдав. Дэлбэрэлтийн улмаас хоёр автомашин шатсан гэж цагдаа мэдээлжээ.\nХууль сахиулах байгууллагын эх сурвалжуудын мэдээлснээр амь үрэгдэгсдийн дунд Хойд ажиллагааны командлалын орлогч командлагч, бригадын генерал Серхий Сирченко, дэд хурандаа Богдан Калинюк, хошууч Виктор Романюк нар байв. Дөрөв дэх хүнийг 2025 оны зургаадугаар сар хүртэл Үндэсний гвардид алба хааж байсан Серхий Охий гэж эх сурвалж нэрлэжээ.\n51 настай Сирченко 2024 оноос 2026 оны дөрөвдүгээр сар хүртэл 11 дүгээр армийн корпусыг удирдаж байсан бөгөөд 2022 онд Орос довтлох үед 56 дугаар тусдаа мотобуудлагын бригадын командлагч байв. Түүнд Украины баатар цол олгосон байжээ.\nЕрөнхий прокурорын газар хэргийг террорист халдлага гэж ангилан мөрдөн шалгаж байна. Украины Аюулгүй байдлын алба халдлагыг Оросын тогтворгүй байдал үүсгэх хүчин чармайлтын нэг хэсэг гэж үзэж байгаагаа мэдэгдсэн ч гүйцэтгэгчдийн талаар дэлгэрэнгүй мэдээлэл өгөөгүй байна.", "textEn": "A car exploded shortly before noon on Friday on Velyka Zhytomyrska Street in Kyiv's central Shevchenkivskyi District, killing four people and injuring one. Police said two cars caught fire as a result of the blast.\nLaw enforcement sources said those killed included Brigadier General Serhii Sirchenko, deputy commander of Operational Command North, Lieutenant Colonel Bohdan Kalyniuk and Major Viktor Romaniuk. A source identified the fourth victim as Serhii Ohii, who had served in the National Guard until June 2025.\nSirchenko, 51, commanded the 11th Army Corps from 2024 until April 2026 and was in command of the 56th Separate Motorised Brigade when Russia invaded in 2022. He had been awarded the title Hero of Ukraine.\nThe Prosecutor General's Office classified the incident as a terrorist attack and opened an investigation. The Security Service of Ukraine said it viewed the attack as part of Russia's destabilization efforts, but gave no further details about the perpetrators.", "time": "7 цаг", "timeEn": "7 hours", "title": "Киевийн төвд автомашин дэлбэрч, Украины генерал тэргүүтэй дөрвөн хүн амь үрэгдэв", "titleEn": "Car bomb in central Kyiv kills four, including a Ukrainian general"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Tehran%20shemiranat%20snow%2013.jpg?width=760", "text": "Иран улс хийн хэрэглээг бууруулж, томууны тархалтыг хязгаарлахын тулд бямба гарагт төрийн байгууллага, сургуулиудаа хаахаар боллоо. Лхагва гарагт мөн адил хаалт хийсний дараа энэ нь долоо хоногийн хоёр дахь ийм арга хэмжээ болж байна.\nЗасгийн газрын төлөөлөгч Фатимех Мохажерани ялангуяа тус улсын хойд хэсэгт нийлүүлэлт тасалдахаас сэргийлэхийн тулд эрчим хүчний хэрэглээг 20 хувиар бууруулах шаардлагатай гэж мэдэгдсэнийг төрийн хэвлэлүүд дамжуулав. Нийслэл Тегеран болон ихэнх мужийн сургуулиуд Ираны одоогийн сар дуусах 12 дугаар сарын 21 хүртэл хаалттай байж, хичээлээ цахимаар явуулах аж.\nИраны үндэсний хийн компани хомсдол даамжирсныг АНУ, Израилтай хийсэн дайны үед дөрвөн боловсруулах үйлдвэр гэмтсэнтэй холбон тайлбарлаж, тэдгээрийг засварлахыг оролдож байгаа гэжээ. АНУ-ын хориг арга хэмжээ ч нөхцөл байдлыг хүндрүүлсэн гэж Reuters мэдээлэв.\nИран өмнөх жилүүдэд ч хүйтний эрч чангарах үед ийм хаалт хийж байсан байна.", "textEn": "Iran will close public institutions and schools on Saturday to curb gas consumption and try to control the spread of influenza. It is the second such shutdown this week, following similar closures on Wednesday.\nGovernment spokesperson Fatemeh Mohajerani said a 20 percent cut in energy consumption was needed to prevent supply disruptions, especially in northern Iran, state media reported. Schools in the capital Tehran and most provinces will remain closed and hold online learning until December 21, the end of the current Iranian month.\nIran's national gas company has blamed the worsening shortage on damage to four processing plants in the war with the US and Israel, which it says it is trying to repair. US sanctions have also made the shortages worse, Reuters reported.\nIran has held similar closures during cold spells in previous years.", "time": "8 цаг", "timeEn": "8 hours", "title": "Иран хийн хомсдол, томууны тархалтын улмаас сургууль, төрийн байгууллагуудаа дахин хаана", "titleEn": "Iran to close schools and public institutions again amid gas shortages and flu"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Male%20City%20Aerial%2C%20The%20Capital%20city%20of%20Maldives%20-%20panoramio.jpg?width=760", "text": "«Каани» циклон баасан гарагт Мальдивын арлуудад хүрч, аадар бороо, хүчтэй салхи, далайн түвшний өсөлтийг авчирлаа. Үндэсний цаг уурын байгууллагын мэдээлснээр тус улсад 1878 оноос хойш томоохон шуурга шууд цохиж байгаагүй тул энэ нь бараг 150 жилийн дараах анхны тохиолдол болж байна.\nЦиклон шөнө дундын дараахан арлын гинжин хэлхээнд орж, салхины хурд цагт 128 километрт хүрсэн гэж Мальдивын Цаг уурын алба мэдээлэв. Төв хэсгийн Таа атоллд барилгуудын дээвэр хийссэн тухай орон нутгийн хэвлэлүүд мэдээлсэн бөгөөд нам дор арлууд руу далайн ус түрж оржээ.\nЕрөнхийлөгч Мохамед Муиззу пүрэв гарагт үндэсний гамшгийн байдал зарлаж, эрх баригчид иргэдийг хоол хүнс, ус, эм бэлдэхийг уриалсан байна. Нийслэл Мале шуурганы шууд замд байгаагүй ч хүчтэй салхины улмаас олон улсын 11 нислэгийг өөр чиглэлд шилжүүлжээ.\nҮндэсний гамшгийг удирдах байгууллагын албан тушаалтан тухайн үед хүний амь эрсэдсэн мэдээлэл гараагүй гэж хэлэв. «Каани» экваторын хойд талд үүссэн бол «Бертран» хэмээх ижил төстэй шуурга экваторын өмнөд талд хөгжиж, хоёулаа баруун тийш хөдөлж байв.", "textEn": "Cyclone Kaani struck the Maldives on Friday, bringing torrential rain, strong winds and rising seas. According to the national weather agency, no major storm had made a direct landfall there since 1878, making this the first such event in nearly 150 years.\nThe cyclone entered the archipelago shortly after midnight, with winds reaching up to 128 kilometres an hour, the Maldives Meteorological Service said. Local media reported roofs torn off buildings in the central Thaa Atoll, while seawater pushed ashore on low-lying islands.\nPresident Mohamed Muizzu declared a state of national disaster on Thursday, and authorities urged people to stock up on food, water and medicines. Although the capital Male was not directly in Kaani's path, 11 international flights were diverted because strong winds made landing unsafe.\nAn official at the National Disaster Management Authority said no casualties had been reported so far. Kaani formed just north of the equator, while a similar system, Cyclone Bertrand, developed south of it, with both moving westwards.", "time": "10 цаг", "timeEn": "10 hours", "title": "Мальдивт бараг 150 жилийн дараах анхны циклон цохиж, үндэсний гамшиг зарлав", "titleEn": "Maldives declares national disaster as first cyclone in nearly 150 years hits"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Macaca%20fuscata%20juvenile%20yawning.jpg?width=760", "text": "Токиогийн ойролцоох Ичикава хотын амьтны хүрээлэнд амьдарч байсан Японы бяцхан макака сармагчин «Панч» баасан гарагт 16 сартайдаа үхлээ. Хотын дарга Ко Танака түүнийг орон нутгийн цагаар 12 цаг 10 минутад амьтны хүрээлэнгийн эмнэлэгт нас барсныг дүрс бичлэгээр мэдэгдэв.\nПанч лхагва гарагаас сульдаж, хоолны дуршил нь буурсан байна. Шинжилгээгээр гэдэсний халдвар болох балантидиаз оношлогдож, пүрэв гарагт хоёр удаа дуслаар эмчилгээ хийжээ. Баасан гарагт зүрхний цохилт нь суларч, малын эмч нар зүрхний иллэг хийж, зүрх дэмжих эм өгсөн ч аварч чадаагүй бөгөөд үхлийн яг шалтгааныг шалгаж байна.\n2025 оны долоодугаар сард төрсөн Панчийг эх нь орхисон тул тэр ганцаардлаа давахын тулд чихмэл орангутан тоглоомыг байнга тэвэрч явдаг байв. Зочдын хуваалцсан дүрс бичлэгүүд энэ онд дэлхий даяар тарж, амьтны хүрээлэнгийн зочдын тоо эрс нэмэгджээ.\nТэр долоодугаар сард нэг нас хүрэхдээ 2,500 гаруй төрсөн өдрийн мэндчилгээ хүлээн авсан гэж хэвлэлүүд мэдээлсэн байна.", "textEn": "Punch, a baby Japanese macaque living at a zoo in Ichikawa near Tokyo, died on Friday at 16 months old. Mayor Ko Tanaka announced in a video that he had died at 12:10 p.m. local time in the zoo's animal hospital.\nPunch had become lethargic and lost his appetite on Wednesday. Examinations indicated balantidiasis, an intestinal infection, and he received intravenous treatment twice on Thursday. His heartbeat weakened on Friday, and veterinarians gave him heart massage and a cardiotonic but could not save him; the exact cause of death is still being investigated.\nBorn in July 2025 and abandoned by his mother, Punch constantly clutched a stuffed orangutan toy for comfort. Videos shared by visitors spread around the world this year, bringing a surge of visitors to the zoo.\nWhen he turned one in July, he received more than 2,500 birthday cards, media reports said.", "time": "12 цаг", "timeEn": "12 hours", "title": "Зөөлөн тоглоомоо тэврэн дэлхий даяар алдаршсан Японы «Панч» сармагчин үхэв", "titleEn": "Punch, the Japanese monkey famed for clutching a stuffed toy, dies"},
  {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sawao%20Kato%27s%20Gold%20Medals.jpg?width=760", "text": "Монголын үндэсний олимпын хорооны жил бүр зохион байгуулдаг спортын тэргүүн дээд шагнал гардуулах Бөртэ чоно-2026 наадам арванхоёрдугаар сарын 12-нд болно. Шилдэг эрэгтэй болон эмэгтэй тамирчны ангилал тус бүрээс гурван тамирчин шалгаруулж, хамгийн өндөр оноо авсан нь шилжин явах цом хүртэнэ.\nЗохион байгуулагчдын мэдээлснээр эрэгтэйчүүдийн төрөлд есөн, эмэгтэйчүүдийн төрөлд 11, багийн төрөлд гурван нэр дэвшигч өрсөлдөж байна. Нэр дэвшигчдийн дунд жүдо, чөлөөт бөх, бокс, шатар, даам болон мотоспортын тамирчид багтжээ.\nБагийн шагналд волейбол, сагсан бөмбөг болон 20 хүртэлх насны хөлбөмбөгийн шигшээ багууд нэр дэвшсэн байна.", "textEn": "The Mongolian National Olympic Committee's annual Burte Chono-2026 top sports awards will be held on December 12. Three athletes will be selected in each of the best male and female categories, with the highest scorer receiving the challenge cup.\nOrganisers said nine men, 11 women and three teams are nominated. Athletes include competitors in judo, freestyle wrestling, boxing, chess, draughts and motorsport.\nVolleyball, basketball and under-20 football national teams are nominated for the team award.", "time": "30 мин", "timeEn": "30 min", "title": "Спортын оны шилдгүүдийг тодруулах Бөртэ чоно наадам өнөөдөр болно", "titleEn": "Burte Chono awards to name Mongolia's sporting best today"},
  {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2019-05-30%20Fussball%2C%20Frauen%20L%C3%A4nderspiel%2C%20Deutschland%20-%20Chile%20StP%201045%20by%20Stepro.jpg?width=760", "text": "Ирэх зун Бразилд болох 2027 оны эмэгтэйчүүдийн хөлбөмбөгийн дэлхийн аварга шалгаруулах тэмцээний сугалаа баасан гарагт гарлаа. Тэмцээнд 32 баг оролцох бөгөөд 29 нь аль хэдийн эрхээ авсан, үлдсэн гурван багийг хоёрдугаар сард болох тив хоорондын плей-оффоор тодруулна.\nДөрвөн удаагийн аварга АНУ-ын баг H хэсэгт Филиппин, Ирланд, Шведтэй таарсан бол аварга цолоо хамгаалж буй Испани C хэсэгт Австрали, Аргентин, Малавитай нэг хэсэгт орлоо. Япон G хэсэгт Нидерланд, Мексик, Алжиртай өрсөлдөнө.\nЗохион байгуулагч Бразил A хэсэгт Хойд Солонгос, Шинэ Зеланд болон Австри, Эль-Сальвадорын аль нэг плей-оффын ялагчтай тоглоно. Нээлтийн тоглолт 6 дугаар сарын 24-нд Рио-де-Жанейрод Бразил, Шинэ Зеландын хооронд болно.\nБусад хэсгүүдэд Англи Дани, Колумби, Мароккотой, Герман Норвеги, Өмнөд Солонгостой, Франц Исланд, Ямайка, Камерунтай таарчээ. АНУ, Швед хоёр ДАШТ-ы түүхэнд арван тэмцээний наймд нь хоорондоо таарч байгаа аж.", "textEn": "The draw for the 2027 Women's World Cup, to be held in Brazil next summer, took place on Friday. Thirty-two teams will take part; 29 have already qualified, while the final three will be confirmed in an intercontinental playoff in February.\nFour-time champions the United States will face the Philippines, Ireland and Sweden in Group H, while defending champion Spain was drawn against Australia, Argentina and Malawi in Group C. Japan will compete in Group G with the Netherlands, Mexico and Algeria.\nHosts Brazil are in Group A with North Korea, New Zealand and a playoff winner, either Austria or El Salvador. The opening match is confirmed as Brazil against New Zealand on June 24 in Rio de Janeiro.\nElsewhere, England drew Denmark, Colombia and Morocco, Germany will meet Norway and South Korea, and France faces Iceland, Jamaica and Cameroon. The United States and Sweden will meet for the eighth time in ten World Cups.", "time": "4 цаг", "timeEn": "4 hours", "title": "2027 оны эмэгтэйчүүдийн хөлбөмбөгийн ДАШТ-ы сугалаа гарч, Япон Мексик, Нидерландтай нэг хэсэгт орлоо", "titleEn": "2027 Women's World Cup draw puts Japan with Mexico and Netherlands"},
  {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Exhibition%20views%20with%20visitors%20%E2%80%93%20ART%20FUSION%20BASEL%202022%2009.jpg?width=760", "text": "Уран бүтээлч Ц.Баттуяагийн Шивнээ бие даасан үзэсгэлэн Г.Занабазарын нэрэмжит Дүрслэх урлагийн музейд олны хүртээл болж байна. МОНЦАМЭ арванхоёрдугаар сарын 11-нд энэ тухай мэдээлжээ.\nҮзэсгэлэнд монгол зургийн уламжлалт сэтгэлгээ, байгалийн судалбар болон хийсвэр дүрслэлийг хослуулсан 80 гаруй бүтээл дэлгэсэн байна. Уран бүтээлч дотоод мэдрэмж болон өнгөний илэрхийллээр дамжуулан үзэгч бүрийн төсөөлөлд чөлөөт орон зай үлдээхийг зорьжээ.\nҮзэсгэлэн энэ сарын 14-нийг хүртэл үргэлжилнэ. Ингэснээр үзэгчид амралтын өдрүүдэд бүтээлүүдтэй танилцах боломжтой юм.", "textEn": "Artist Ts. Battuya's solo exhibition Whisper is open at the G. Zanabazar Museum of Fine Arts, MONTSAME reported on December 11.\nMore than 80 works combine traditional Mongolian painting thought, nature studies and abstract imagery. Through inner feeling and colour, the artist seeks to leave free space for each viewer's imagination.\nThe exhibition continues until December 14, giving visitors the weekend to see the works.", "time": "9 цаг", "timeEn": "9 hours", "title": "Зураач Ц.Баттуяагийн 80 гаруй бүтээлийг дэлгэжээ", "titleEn": "More than 80 works by artist Ts. Battuya on display"},
  {"cat": "tech", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/NVIDIA%20H100%20%28%E6%9E%81%E5%AE%A2%E6%B9%BEGeekerwan%29%20014.png?width=760", "text": "Nvidia компани гадаадын үүлэн үйлчилгээ үзүүлэгчдэд нийлүүлдэг компьютерын системүүдийнхээ өмчлөлийг өөртөө үлдээж, хиймэл оюуны чипийг зарахын оронд түрээслэх төлөвлөгөөгөө танилцууллаа. Гүйцэтгэх захирал Женсен Хуан пүрэв гарагт энэ алхмыг Хятад руу чип хууль бусаар нэвтрүүлэх явдалтай тэмцэх зорилготой гэж тайлбарлав.\nШинэ тогтолцоонд тогтмол биет үзлэг, чип болон системийн таних тэмдэг, байршлыг баталгаажуулах технологи багтана. Үйлчилгээ үзүүлэгчид эцсийн хэрэглэгчдээ ил болгож, нэвтрэх эрх олгохоос өмнө АНУ-ын экспортын шаардлагатай зөвшөөрлийг авах ёстой бөгөөд Nvidia зөвшөөрөлгүй хэрэглээг илрүүлэхэд туслах мэдээллийг эрх баригчидтай хуваалцах аж.\nКомпани бөөнөөр үйлдвэрлэгдэж эхэлсэн хамгийн сүүлийн үеийн «Vera Rubin» чипийг гадаадын үйлчилгээ үзүүлэгчдэд зөвхөн ийм нөхцөлөөр санал болгоно гэж Хуан хэлэв. Шинжээчдийн үзэж байгаагаар энэ нь нэг удаагийн борлуулалтыг давтамжтай орлогоор солих ч үнэтэй, хуучирч буй тоног төхөөрөмжийн эрсдэлийг Nvidia-д шилжүүлнэ.\nNvidia орлогынхоо ойролцоогоор 40 хувийг гадаадын үйлчлүүлэгчдээс олдог. Тус компани аравдугаар сарын улирлын эцэст 97.7 тэрбум ам.долларын бэлэн мөнгө болон үнэт цаастай байсан гэж Reuters мэдээлэв.", "textEn": "Nvidia has unveiled a plan to retain ownership of the computer systems it supplies to overseas cloud providers, renting out AI chips rather than selling them. Chief Executive Jensen Huang said on Thursday the move was aimed at tackling chip smuggling to China.\nThe new framework will include regular physical inspections and technology to verify the identity and location of chips and systems. Cloud providers will have to disclose their end users and secure necessary US export licences before granting access, while Nvidia will share intelligence with authorities to help detect unauthorised use.\nHuang said the company would offer its latest Vera Rubin chips, already in mass production, to cloud providers abroad exclusively under these arrangements. Analysts said the shift trades upfront sales for recurring revenue but transfers the risk of owning expensive, ageing hardware to Nvidia.\nNvidia gets about 40 percent of its revenue from overseas customers. It had about $97.7 billion in cash and marketable securities at the end of the October quarter, Reuters reported.", "time": "1 цаг", "timeEn": "1 hour", "title": "Nvidia гадаадын үүлэн үйлчилгээ үзүүлэгчдэд хиймэл оюуны чипийг зарахын оронд түрээслүүлнэ", "titleEn": "Nvidia to rent AI chips to overseas cloud providers instead of selling them"},
  {"cat": "oron-nutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Camelus%20bactrianus%20in%20western%20Mongolia%2006.jpg?width=760", "region": "khovd", "text": "Ховд аймгийн урд бүсийн аварга шалгаруулах тэмээчдийн баярыг энэ сарын 18-нд Дарви суманд зохион байгуулна. Зэрэг, Дарви, Манхан, Цэцэг, Чандмань, Мөст сумын малчид, тэмээчид болон иргэдийг өргөнөөр оролцохыг уриалжээ.\nОролцогчдыг арванхоёрдугаар сарын 17-ны 09:00 цагаас бүртгэж мандат олгоно. Дараа өдөр нь атан тэмээний уралдаанаар баяр эхэлж, шилмэл буур, ингэ болон үндэсний хувцсаар гоёсон тэмээтэй сайхан хосыг шалгаруулна.\nБаярыг Дарви сумын Засаг даргын Тамгын газар болон Сутайн хүрэн тэмээчдийн холбоо хамтран зохион байгуулж байгаа бөгөөд Баянхонгор, Өмнөговь зэрэг газраас тэмээчид оролцох хүсэлтээ илэрхийлжээ.", "textEn": "Khovd province's southern regional camel herders' championship festival will be held in Darvi soum on December 18. Herders and residents of Zereg, Darvi, Mankhan, Tsetseg, Chandmani and Must are invited.\nRegistration begins at 9 a.m. on December 17. The next day starts with a camel race, followed by selection of the best male and female camels and a traditionally dressed couple with a camel.\nDarvi's governor's office and the Sutain Khuren camel herders' association are organising it, with interest also expressed from Bayankhongor and Umnugovi.", "time": "10 цаг", "timeEn": "10 hours", "title": "Ховдын урд бүсийн тэмээчдийн баяр Дарви суманд болно", "titleEn": "Khovd southern camel herders' festival set for Darvi"},
  {"cat": "oron-nutag", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Uzbek%20chess%20players%20Omonova%20Umida%20Muminova%20Nafisa%20Karimova%20Guldona.jpg?width=760", "text": "Сүхбаатар аймагт Шатар сонирхогчдын улсын аварга шалгаруулах XV тэмцээнд оролцох тамирчдыг сонгох хагас шигшээ арванхоёрдугаар сарын 11-нд эхэллээ. Тэмцээнийг аймгийн Шатрын холбоо болон Оюунлаг шатар клуб ФИДЕ болон Монголын шатрын холбооны дүрмийн дагуу зохион байгуулж байна.\nЭхний шатыг 10 суманд явуулахад 159 сонирхогч оролцсоны 53 нь эмэгтэй, 106 нь эрэгтэй байжээ. Сумдаас шалгарсан тоглогчид аймгийн хагас шигшээд өрсөлдөж байна.\nЭнэ шатанд найман сумын есөн эрэгтэй, зургаан эмэгтэй нийт 15 тамирчин оролцжээ. Хоёр эрэгтэй, нэг эмэгтэй шатарчин 2027 оны нэгдүгээр сарын 9, 10-нд Улаанбаатарт болох улсын шигшээд орох эрх авна.", "textEn": "Sukhbaatar province's semifinal to select players for the 15th national amateur chess championship began on December 11. The provincial chess federation and Oyunlag Chess Club are holding it under FIDE and Mongolian Chess Federation rules.\nThe first stage in 10 soums drew 159 amateurs, 53 women and 106 men. Qualifiers are now competing in the provincial semifinal.\nFifteen players from eight soums, nine men and six women, are taking part. Two men and one woman will qualify for the national final in Ulaanbaatar on January 9-10, 2027.", "time": "11 цаг", "timeEn": "11 hours", "title": "Сүхбаатарт шатар сонирхогчдын аймгийн хагас шигшээ эхэллээ", "titleEn": "Sukhbaatar amateur chess semifinal begins"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-12", "items": [{"code": "USD", "mnt": 3617.93, "chg": 1}, {"code": "EUR", "mnt": 3910.62, "chg": -1}, {"code": "JPY", "mnt": 22.44, "chg": -1}, {"code": "CNY", "mnt": 541.72, "chg": -1}, {"code": "KRW", "mnt": 2.73, "chg": -1}, {"code": "RUB", "mnt": 43.82, "chg": 0}, {"code": "GBP", "mnt": 4683.23, "chg": -1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -27,
    "code": 2
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 9,
    "code": 2
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -1,
    "code": 0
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
    "temp": -10,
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
