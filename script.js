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

// ===== Бодит мэдээнүүд (2026-12-14) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "niigem", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/X-ray%20scanner%20truck%20at%20Nuijamaa%20border%20crossing.jpg?width=1000", "text": "Архи, мансууруулах бодис, дэлгэц болон цахим мөрийтэй тоглоомын донтолттой тэмцэх «Саруул Монгол» үндэсний аяныг Засгийн газар хил, гаалиас эхлүүллээ. Ерөнхий сайд Н.Учрал арванхоёрдугаар сарын 12-нд Алтанбулаг чөлөөт бүсэд ажиллах үеэр тэнд зарагдаж байсан архины 17 дээжийн тав нь лабораторийн шинжилгээгээр шаардлага хангаагүй нь илэрсэн байна. Энэ нь нийт дээжийн 29.4 хувь бөгөөд метанол, альдегидийн үзүүлэлт асуудалтай гарчээ.\nШадар сайд Н.Номтойбаяр чөлөөт бүсийн бүх архийг 72 цагийн дотор шалгаж, шаардлага хангаагүй бүтээгдэхүүнийг худалдаанаас татах, гарал үүсэл, нийлүүлэлтийн гинжин хэлхээ болон импортлогчийг тогтоох, дүнг олон нийтэд мэдээлэх үүрэг өгөв. Ерөнхий сайд мөн таван бүтээгдэхүүний нэр, гарал үүсэл, импортлогч, цувралыг тодорхойлж, худалдааг нь зогсоон лацдахыг даалгалаа.\nАлтанбулаг болон Замын-Үүдийн архи худалдаалдаг бүх цэгийг шалгах бөгөөд өндөр эрсдэлтэй архийг лабораторийн баталгаагүйгээр хил нэвтрүүлэхгүй байхаар болов. Чөлөөт бүсийн архины дэлгүүрийн 70 орчим хувь нь Алтанбулагт байрладаг аж.\nАлбаныхан чөлөөт бүс нь хуурамч архины худалдаа бус үйлдвэрлэл, экспорт, хөрөнгө оруулалт, ажлын байрыг дэмжих ёстойг онцолсон. Гаалийн лаборатори шинэ барилгатай болсон ч архины нарийвчлал өндөртэй шинжилгээнд одоогоор итгэмжлэгдсэн гадны лабораторид тулгуурлаж байгаа нь хяналтын нэг сул тал хэвээр байна. Шалгалтын эцсийн дүн хараахан гараагүй тул татагдсан бүтээгдэхүүний бүрэн жагсаалт хүлээгдэж байна.", "textEn": "The government has launched the national “Saruul Mongol” campaign against alcohol, drugs, screen and online-gambling addiction at the border and customs. When Prime Minister N. Uchral worked in the Altanbulag free zone on December 12, five of 17 alcohol samples sold there were found not to meet laboratory standards. That is 29.4 percent of the samples, with methanol and aldehyde indicators cited.\nDeputy Prime Minister N. Nomtoibayar ordered all free-zone alcohol checked within 72 hours, non-compliant products withdrawn, their origin, supply chain and importers identified, and the results made public. The prime minister also instructed officials to identify the five products' names, origin, importers and batches, stop sales and seal stocks.\nEvery alcohol sales point in Altanbulag and Zamyn-Uud will be inspected, and high-risk alcohol is not to cross the border without laboratory confirmation. About 70 percent of free-zone alcohol shops are in Altanbulag.\nOfficials stressed that free zones should support production, exports, investment and jobs, not counterfeit-alcohol trade. Although the customs laboratory has a new building, it still relies on accredited external laboratories for high-precision alcohol testing, leaving a weakness in control. The final inspection results have not yet been released, so the full list of withdrawn products is still awaited.", "time": "2 цаг", "timeEn": "2 hours", "title": "Чөлөөт бүсийн архины дээжийн гуравны нэг орчим нь шаардлага хангаагүй тул шалгалт эхлэв", "titleEn": "Inspections begin after a third of free-zone alcohol samples fail tests"},
  {"cat": "uls-tor", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=760", "text": "Ардчилсан нам орон даяар өрнүүлэх «Ард түмний Ерөнхийлөгчөө хамтдаа тодруулъя» асуулга, хэлэлцүүлгээ арванхоёрдугаар сарын 13-нд Баянзүрх дүүргээс эхлүүллээ. Намын дарга О.Цогтгэрэл дараагийн Ерөнхийлөгч ямар хүн байхыг дарга нар бус олон нийт шийдэх ёстой, авлигын сүлжээнээс хол хүнийг тодруулах шаардлага бий гэж онцолсон байна.\nАрванхоёрдугаар сарын 10-нд танилцуулсан журмаар 50-иас дээш насны, шалгуур хангасан намын гишүүд нэгдүгээр сарын 15 хүртэл сонирхлоо илэрхийлж болно. Арван асуулттай цахим асуулгад гурван хүртэл сонголт хийж, чөлөөт санал бичих боломжтой бөгөөд зөвхөн намын гишүүдээр хязгаарлагдахгүй.\nДотоод өрсөлдөгчид 378 гишүүнтэй Үндэсний бодлогын хорооны 10 орчим хувь буюу 38 орчим хүний гарын үсэг цуглуулах шаардлагатай. Намын нэр дэвшигч нэгдүгээр сарын 18-нд тодрох хуваарьтай, Ерөнхийлөгчийн ээлжит бус сонгууль хоёрдугаар сарын 25-нд болно.", "textEn": "The Democratic Party began its nationwide questionnaire and discussion on choosing a presidential candidate in Bayanzurkh district on December 13. Party chair O. Tsogtgerel said the public, not party leaders, should decide what kind of next president Mongolia needs, and stressed the need for someone distant from corrupt networks.\nUnder rules announced on December 10, eligible party members aged over 50 may express interest until January 15. The 10-question online questionnaire allows up to three choices plus free-text suggestions and is not limited to party members.\nInternal aspirants need signatures from about 10 percent of the 378-member National Policy Committee, roughly 38 people. The party candidate is scheduled to emerge on January 18, ahead of the extraordinary presidential election on February 25.", "time": "3 цаг", "timeEn": "3 hours", "title": "АН Ерөнхийлөгчид нэр дэвшигчээ тодруулах асуулгаа Баянзүрхээс эхлүүлэв", "titleEn": "Democratic Party begins presidential candidate consultation in Bayanzurkh"},
  {"cat": "ediin-zasag", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2020.JPG?width=760", "text": "Оросын хувийн «Селена-М» компани Rio Tinto бүлгийн хэд хэдэн компаниас 1.279 тэрбум ам.доллар нэхэмжлэх эрхийг арилжааны хэлцлээр RUSAL-аас авснаа арванхоёрдугаар сарын 13-нд мэдэгдлээ. Энэ нь компанийн өөрийн мэдэгдэл бөгөөд Монголын эрх бүхий байгууллагууд баталгаажуулаагүйг анхаарах хэрэгтэй.\nТус компанийн хэлснээр Оросын Баруун хойд дүүргийн Арбитрын шүүх аравдугаар сарын 20-нд өмнөх шийдвэрийг хэвээр үлдээж, уг дүнг бүлгийн «Оюу толгой» ХХК-ийн дүрмийн санд эзэмшдэг 66 хувийн хувьцааны нэхэмжлэлтэй дүйцэх хэсгээс гаргуулах боломжтой гэж үзсэн байна. Шүүх мөн хэргийн эрх залгамжлалыг зөвшөөрч, «Селена-М»-ийг нэхэмжлэлийг хэрэгжүүлэх эрхтэй гэж хүлээн зөвшөөрчээ.\n«Селена-М» нь асуудалтай хөрөнгө, төвөгтэй өр барагдуулах болон дахин зохион байгуулалтаар мэргэшсэн гэж өөрийгөө танилцуулдаг. Мэдэгдэл нь Оюу толгойн ногдол ашгийг иргэдэд хуваарилах хуулийн төслөөс тусдаа, өмчлөлтэй холбоотой шинэ нөхцөл байдлыг харуулж байна.", "textEn": "The Russian private firm Selena-M said on December 13 that it had acquired, through a commercial transaction from RUSAL, rights to claim $1.279 billion from several Rio Tinto group companies. This is the company's own announcement and has not been confirmed by Mongolian authorities.\nIt said Russia's North-West District Arbitration Court on October 20 upheld an earlier decision awarding that amount and allowing recovery from a portion, equivalent to the claim, of the group's 66 percent holding in Oyu Tolgoi LLC's charter capital. The court also granted succession in the case and recognised Selena-M as entitled to enforce the claim.\nSelena-M describes itself as specialising in distressed assets, complex debt recovery and restructuring. The announcement is separate from the bill on sharing Oyu Tolgoi dividends with citizens, but adds a new ownership-related development.", "time": "4 цаг", "timeEn": "4 hours", "title": "«Селена-М» Rio Tinto-гоос 1.279 тэрбум ам.доллар нэхэмжлэх эрхээ зарлав", "titleEn": "Selena-M announces claim rights against Rio Tinto worth $1.279 billion"},
  {"cat": "uls-tor", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Palace%20of%20Nations%20Geneva%2020102014%2002.jpg?width=760", "text": "Гадаад харилцааны яамны Төрийн нарийн бичгийн даргаар ахлуулсан төлөөлөгчид арванхоёрдугаар сарын 9-11-нд Женевт болсон Олон улсын шилжилт хөдөлгөөний байгууллагын Зөвлөлийн 117 дугаар чуулган болон шилжилтийн засаглалын өндөр түвшний хэлэлцүүлэгт оролцлоо. Тэд Монголын байр суурь, урт хугацааны тэргүүлэх чиглэл, дотоод болон олон улсын шилжилтийн арга хэмжээг танилцуулсан байна.\nБайгууллагын дэд ерөнхий захирал Ugochi Daniels-тай хийсэн уулзалтаар хамтын ажиллагаа, цаашдын төслүүд, гадаад дахь монголчуудад чиглэсэн бодлого, диаспорагийн хөгжилд оруулах хувь нэмрийг хэлэлцжээ. Энэ жил тус байгууллага 75 жилийн ойгоо тэмдэглэж байна.\nМонгол 2008 онд гишүүн болсон бөгөөд хамтарсан төслүүдийн дүн 1.5 сая орчим ам.доллар аж. Тэдгээрийн хүрээнд 7,000 гаруй иргэний сайн дурын буцалт, дахин нэгдэл, хүн худалдаалах гэмт хэргийн 170 гаруй хохирогчид тусламж, цахим гэмт хэргээс урьдчилан сэргийлэх, уур амьсгалаас үүдэлтэй дотоод шилжилтийн асуудлыг хамруулжээ. Цар тахлын үед 3.3 тэрбум төгрөгийн хамтын ажиллагаа 900 гаруй иргэнийг эх оронд нь авчрахад тусалсан байна.", "textEn": "A delegation led by the Foreign Ministry's state secretary attended the 117th session of the International Organization for Migration Council and a high-level migration-governance panel in Geneva from December 9 to 11. It presented Mongolia's position, long-term priorities and internal and international migration measures.\nA sideline meeting with IOM Deputy Director General Ugochi Daniels covered cooperation, upcoming projects, policies for Mongolians abroad and the diaspora's contribution to development. The organisation is marking its 75th anniversary this year.\nMongolia joined in 2008, and joint projects total about $1.5 million. They include voluntary return and reintegration of more than 7,000 nationals, help to over 170 trafficking victims, cybercrime prevention and climate-induced internal migration. During the pandemic, 3.3 billion tugrik in cooperation helped repatriate more than 900 citizens.", "time": "5 цаг", "timeEn": "5 hours", "title": "Монголын төлөөлөгчид Женевт шилжилт хөдөлгөөний бодлогоо танилцуулав", "titleEn": "Mongolian delegation presents migration policy in Geneva"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ger%20district%20of%20Ulaanbaatar.jpg?width=760", "text": "Нийслэл НҮБ-ын Хүүхдийн сантай хамтран гэр хорооллын 7,800 өрхөд дулаан хуримтлууртай, эрчим хүчний хэмнэлттэй халаалт нэвтрүүлж, агаарын бохирдлыг бууруулахаар төлөвлөж байна. Хотын дарга Б.Пүрэвдагва Чингэлтэй дүүргийн 22 дугаар хорооны шилжсэн өрхөөр орж, шийдлийг танилцуулжээ.\nЦэвэр халаалтын иж бүрэн багцыг урт хугацааны, нэн хөнгөлөлттэй зээлээр санал болгох бөгөөд өрхүүд сард 50,000-60,000 орчим төгрөг төлөх тооцоотой. Энэ нь анхны зардлыг нэг дор гаргах боломжгүй айл өрхүүдэд чиглэсэн зохицуулалт юм.\nМөн НҮБ-ын Хөгжлийн хөтөлбөртэй гэр хороололд зай хуримтлууртай, нийлбэр 2.4 мегаваттын нарны станц байгуулахаар төлөвлөсөн байна. Бүх 7,800 өрхөд 2027 оны өвлөөс өмнө систем суурилуулах зорилт тавьжээ.", "textEn": "Ulaanbaatar, working with UNICEF, plans energy-efficient heating with heat storage for 7,800 ger-area households to cut air pollution. Mayor B. Purevdagva visited a converted household in Chingeltei district's 22nd khoroo to present the solution.\nComplete clean-heating packages will be offered on long-term, highly concessional loans, with households paying about 50,000 to 60,000 tugrik a month. The arrangement is aimed at families unable to meet the initial cost at once.\nA combined 2.4-megawatt solar plant with battery storage is also planned in ger areas with UNDP. The target is to install systems in all 7,800 homes by winter 2027.", "time": "6 цаг", "timeEn": "6 hours", "title": "Гэр хорооллын 7,800 өрхөд цэвэр халаалт суурилуулахаар төлөвлөжээ", "titleEn": "Clean heating planned for 7,800 ger-area households"},
  {"cat": "ediin-zasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Frankfurt%20Stock%20Exchange%20%28Ank%20Kumar%29%2003.jpg?width=760", "text": "Ерөнхий сайд Н.Учрал Монголын хөрөнгийн биржийн 35 жилийн ойд зориулсан «IPO Mongolia 2027» арга хэмжээнд «Хувьцаа эзэмшигч Монгол 2027-2030» бодлогыг танилцууллаа. Төрийн өмчит 33 компанийн хувьцааг олон нийтийн өмчлөл рүү шилжүүлэх, 29 компанийн хувьцааг хөрөнгө оруулалтын багцад оруулах, Эрдэнэт, Эрдэнэс Таван толгой зэрэгт IPO хийх санал тусжээ.\nЭдийн засагт төрийн эзлэх хувь 2019 онд ДНБ-ий 51 хувь байсан бол 2024 онд 61 хувь болсныг албаныхан дурдсан. 2030 он гэхэд зах зээлийн үнэлгээг 16.7 их наядаас 50 их наяд төгрөгөөс дээш, ДНБ-д эзлэх хувийг 18.6-аас 35 хувиас дээш болгох, 20-иос олон IPO хийх, хувь хөрөнгө оруулагчийг 650,000-аас нэг саяд хүргэх зорилттай.\nИргэдийн Эрдэнэс Таван толгойн 1,072 хувьцааг өвлүүлэх, бэлэглэх, хоёрдогч зах зээлд арилжих эрх зүйн боломжийг нээхээр мөн төлөвлөсөн байна.", "textEn": "Prime Minister N. Uchral presented the “Shareholding Mongolia 2027–2030” policy at IPO Mongolia 2027, marking the Mongolian Stock Exchange's 35th anniversary. It proposes moving shares in 33 state-owned enterprises toward public ownership, placing 29 companies' shares in an investment portfolio and holding IPOs including Erdenet and Erdenes Tavan Tolgoi.\nOfficials cited the state share of the economy as rising from 51 percent of GDP in 2019 to 61 percent in 2024. By 2030, targets are market capitalisation above 50 trillion tugrik from 16.7 trillion, over 35 percent of GDP from 18.6 percent, more than 20 IPOs and one million individual investors, up from 650,000.\nCitizens' 1,072 Erdenes Tavan Tolgoi shares are also to be legally unlocked for inheritance, gifting and secondary trading.", "time": "8 цаг", "timeEn": "8 hours", "title": "Хөрөнгийн зах зээлийг 50 их наяд төгрөгөөс давуулах зорилт тавив", "titleEn": "Target set to lift capital market above 50 trillion tugrik"},
  {"cat": "tech", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Keep%20in%20touch%20%2835168590506%29.jpg?width=760", "text": "УИХ-ын Хүний хөгжил, нийгмийн бодлогын байнгын хороо хүүхдийн нийгмийн сүлжээний оролцоог зохицуулах, долдугаар сарын 22-нд өргөн барьсан хуулийн төслийг хэлэлцлээ. Төсөл хараахан батлагдаагүй бөгөөд 13-аас доош насныханд нийгмийн сүлжээ хэрэглэх, бүртгэл нээхийг хориглох, 13-16 насныханд зохисгүй агуулгаас хамгаалах тохиргоо тавих саналтай.\nЭцэг эх, сургууль, платформ, хэрэглэгч болон төрийн байгууллагын үүргийг мөн тодорхойлохоор бичжээ. Цагдаагийн хурандаа Д.Будзааны мэдээлснээр 2026 оны эхний арван сард хүүхдийн эсрэг цахим гэмт хэрэг 193 бүртгэгдсэн бөгөөд ихэнх нь заналхийлэл, ялгаварлан гадуурхалт, зохисгүй үйлдэлд албадах явдал байжээ.\nЦахим гэмт хэрэг нийт гэмт хэргийн 2021 онд 18.9 хувь байсан бол 2026 онд 32.2 хувь болж өссөн байна. Хэлэлцүүлэгт 54 хүүхэд албаныхан, нийгмийн ажилтнуудын хамт оролцжээ.", "textEn": "Parliament's Human Development and Social Policy Standing Committee discussed a draft law, submitted on July 22, regulating children's social-media participation. Not yet adopted, it would prohibit social-media use and accounts under age 13 and require protective settings against inappropriate content for ages 13 to 16.\nIt would also define duties of parents, schools, platforms, users and state bodies. Police Colonel D. Budzaan said 193 online crimes against children were recorded in the first ten months of 2026, mostly threats, discrimination and exclusion, and coercion into inappropriate acts.\nOnline crime rose from 18.9 percent of all offences in 2021 to 32.2 percent in 2026. Fifty-four children joined the discussion with officials and social workers.", "time": "9 цаг", "timeEn": "9 hours", "title": "13-аас доош насныхныг нийгмийн сүлжээнээс хамгаалах төслийг хэлэлцэв", "titleEn": "Bill to protect under-13s from social media discussed"},
  {"cat": "sport", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ukrainian%20competitor%20on%20World%20Memory%20Championships%202014.jpg?width=760", "text": "Монголын шигшээ багийн тамирчин, дэлхийн аварга, олон улсын их мастер Э.Үүрийнцолмон ой тогтоолтын 35 дугаар дэлхийн аварга шалгаруулах тэмцээний таван минутын тоо цээжлэх төрөлд 636 оронтой тоог алдаагүй тогтоож, найман жил эвдэгдээгүй дээд амжилтыг шинэчиллээ.\nТэмцээн арванхоёрдугаар сарын 11-13-нд Вьетнамын Хо Ши Мин хотод болж, 25 улс, нутаг дэвсгэрийн оролцогчид, зочид цугларсан байна. Ой тогтоолт, оюун ухааны зураглал болон хурдан уншлагын дэлхийн арга хэмжээнүүд хамт зохион байгуулагджээ.\nМонгол улс том бүрэлдэхүүнтэй оролцсон бөгөөд ой тогтоолтын төрөлд 46 тамирчин нэрлэгдсэн байна. Шинэ амжилт нь монгол тамирчдын оюуны спортын олон улсын байр суурийг дахин харууллаа.", "textEn": "Mongolian national-team athlete, world champion and International Grand Master E. Uuriintsolmon memorised 636 digits without error in the five-minute speed-numbers event at the 35th World Memory Championships, breaking a record unbroken for eight years.\nThe championships were held in Ho Chi Minh City, Vietnam, from December 11 to 13, with competitors and guests from 25 countries and territories. Memory, mind-mapping and speed-reading world events ran together.\nMongolia sent a large squad, with 46 athletes cited for the memory event. The new record again underlined Mongolian athletes' international standing in mind sports.", "time": "3 цаг", "timeEn": "3 hours", "title": "Э.Үүрийнцолмон ой тогтоолтын найман жилийн дэлхийн дээд амжилтыг эвдэв", "titleEn": "E. Uuriintsolmon breaks eight-year memory world record"},
  {"cat": "sport", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Japan%20Cup%20Cycle%20Road%20Race%202025%20PA190102.jpg?width=760", "text": "Хятадын Хайнань аралд болж буй «UCI Gran Fondo World Series 2026» тэмцээний эхний өдрийн уралдаан Лингао хотоос Даньжоу хотын Янпу хүртэл 110.4 километрийн зайд боллоо. Олон улсын хэмжээний мастер Г.Солонго 35-39 насны ангилалд нэгдүгээр байр эзэлсэн байна.\nМонголын бусад дугуйчдаас Г.Анхбаяр 60-аас дээш насны ангилалд гуравдугаар байрт орж, Г.Жаргалсайхан 55-60 насны ангилалд амжилттай оролцжээ. Эх сурвалжид уралдааны хугацаа болон нийт оролцогчийн тоог дурдаагүй байна.\nНасны ангилалтай олон улсын цуврал тэмцээнд гаргасан энэ үр дүн монгол дугуйчид холын зайн замд өрсөлдөх чадвартайг харууллаа.", "textEn": "The opening-day race of the UCI Gran Fondo World Series 2026 in Hainan, China, covered 110.4 kilometres from Lingao to Yangpu in Danzhou. International Master G. Solongo placed first in the 35–39 age group.\nAmong other Mongolian cyclists, G. Ankhbayar was third in the over-60 category and G. Jargalsaikhan competed successfully in the 55–60 group. The source did not give race times or the size of the field.\nThe result in an international age-group series showed Mongolian cyclists can compete over long road distances.", "time": "7 цаг", "timeEn": "7 hours", "title": "Г.Солонго Хайнаньд 110.4 километрийн уралдаанд түрүүлэв", "titleEn": "G. Solongo wins 110.4-kilometre race in Hainan"},
  {"cat": "soyol", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Horse%20in%20Kh%C3%B6vsg%C3%B6l.jpg?width=760", "text": "Чингис хаан үндэсний музейд арванхоёрдугаар сарын 12-нд нээгдсэн «Монгол морь» үзэсгэлэн 22-ныг хүртэл үргэлжилнэ. Энэ нь 2016 онд дүрслэх урлагийн сургуулийн арьсан урлагийн ангийн төгсөгчдийн байгуулсан «Хүрэл буга» нийгэмлэгийн арван жилийн ойд зориулагджээ.\nХорин орчим уран бүтээлч товойлгон урлах, сийлбэр, баримал, хүүхэлдэй, сүлжмэл зэрэг 30-аас олон арга барилаар бүтээсэн, «Монгол ба морь» сэдэвтэй ажлуудаа дэлгэсэн байна. Оюутнууд талийгаач Р.Ариунболдын Эрхүүгийн музейд хадгалагддаг «Монголын түүх» товойлгон урласан бүтээлийг 300×100 сантиметр хэмжээгээр хамтран дахин бүтээсэн нь онцлох ажил аж.\nЖ.Доржсүрэн Эстонид суралцсаны дараа 100 гаруй оюутан сургасан бол Р.Ариунболд 1990-2022 онд багшилж, 200 гаруй мэргэжилтэн бэлтгэжээ.", "textEn": "The “Mongolian Horse” exhibition, opened on December 12 at the Chinggis Khaan National Museum, runs until December 22. It marks ten years of the Khurel Buga leather-art society, founded in 2016 by graduates of the fine-arts university's leather-art class.\nAbout 20 artists are showing works on a “Mongolia and the Horse” theme using more than 30 techniques, including embossed leather, carving, sculpture, dolls and weaving. A highlight is students' joint recreation, at 300 by 100 centimetres, of the late R. Ariunbold's embossed leather “History of Mongolia”, held in Irkutsk.\nJ. Dorjsuren taught more than 100 students after studying in Estonia, while R. Ariunbold taught from 1990 to 2022 and trained over 200 specialists.", "time": "10 цаг", "timeEn": "10 hours", "title": "Арьсан урлагийн «Монгол морь» үзэсгэлэн нээгдэв", "titleEn": "Leather-art exhibition “Mongolian Horse” opens"},
  {"cat": "oron-nutag", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Simferopol%20thermal%20power%20plant%2002.jpg?width=760", "region": "selenge", "text": "Ерөнхий сайд Н.Учрал арванхоёрдугаар сарын 12-нд Сэлэнгэ аймгийн Сүхбаатар суман дахь дулааны цахилгаан станцын талбайд ажиллалаа. Нэгдүгээр блокийн барилга, угсралт, туршилт өнгөрсөн сард дуусч төвийн сүлжээнд холбогдсон бол хоёрдугаар блокийн барилга 96, туршилт, ашиглалтад оруулах ажил 75 хувьтай байна. Тоног төхөөрөмж, материал бүрэн нийлүүлэгджээ.\n70 мегаваттын станц Хятадаас нийлүүлэх 80 мегаватттай нийлээд 150 мегаваттын нэмэлт хүчин чадал болно гэж албаныхан тооцоолж байна. Техникийн гэмтэл гарахгүй бол хязгаарлалт хийх шаардлагагүй байж болох ч энэ нь баталгаа биш юм.\nАнх өнгөрсөн долдугаар сард дуусгах байсан төслийг эрчимжүүлж, 2026 ондоо бүрэн ажиллуулахыг Ерөнхий сайд үүрэг болгов. Станц Сэлэнгэ, Дархан-Уулын үйлдвэр, уул уурхай, хөдөө аж ахуй болон хэрэглэгчдийг хангаж, Сүхбаатар хотын дулааны хэрэгцээг бүрэн хангах ёстой.", "textEn": "Prime Minister N. Uchral visited the thermal power plant site in Selenge's Sukhbaatar soum on December 12. Construction, installation and testing of the first unit finished last month and it is connected to the central grid; second-unit construction is 96 percent complete and testing and commissioning 75 percent. Equipment and materials have been fully supplied.\nOfficials project the 70-megawatt plant, with 80 megawatts supplied from China, will add 150 megawatts of capacity. Restrictions might not be needed if there are no technical failures, though that is not a guarantee.\nOriginally due last July, the project was ordered accelerated and fully operational within 2026. It should supply industry, mining, agriculture and consumers in Selenge and Darkhan-Uul and fully meet Sukhbaatar city's heating demand.", "time": "5 цаг", "timeEn": "5 hours", "title": "Сүхбаатарын дулааны цахилгаан станцыг ондоо багтаж бүрэн ажиллуулах үүрэг өгөв", "titleEn": "Sukhbaatar power plant ordered fully operational within the year"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ada%20Bridge%20pylon%20%28Sava%20river%2C%20Belgrade%29.jpg?width=760", "text": "Белградаас баруун өмнө зүгт 20 орчим километрт орших Барич дахь төрийн холбоотой «Prva Iskra» тэсрэх бодисын үйлдвэрт бямба гаргийн үүрээр гарсан дэлбэрэлтийн улмаас амь үрэгдэгсдийн тоо ням гарагт 11-ээс 14 болж өслөө. Гурван цогцос нэмж олдсон бөгөөд 1,700 гаруй хүн гэмтэж, 240 орчим нь эмнэлэгт хэвээр байна.\nАмь үрэгдэгсдийн дунд гал сөнөөгч, эмэгтэй цагдаа байсан бөгөөд олон зуун байшин ноцтой эвдэрчээ. 300 гаруй нүүлгэн шилжүүлсэн иргэн Обреновацын сургуулиудад байрлаж, Белградын үзэсгэлэнгийн танхимуудыг бэлтгэж байна. Гурван өдрийн гашуудал ням гарагт эхэллээ.\nҮүрэг гүйцэтгэгч Ерөнхийлөгч Александар Чупич Үндэсний аюулгүй байдлын зөвлөлийн хурлын дараа батлан хамгаалахын байгууламж болон эрчим хүчний системийн хамгаалалтыг чангатгахыг үүрэг болгов. Шалтгаан тодорхойгүй, хорлон сүйтгэхийг үгүйсгээгүй бөгөөд зохион байгуулалттай гэмт хэргийн прокурорууд шалгалтыг авчээ.", "textEn": "Deaths from early-Saturday explosions at the state-linked Prva Iskra explosives plant in Baric, about 20 kilometres southwest of Belgrade, rose on Sunday from 11 to 14. Three more bodies were found; more than 1,700 people were injured and about 240 remain in hospital.\nA firefighter and policewoman were among the dead, and hundreds of homes were badly damaged. More than 300 evacuees were in elementary schools in Obrenovac, with Belgrade fairground halls being prepared. Three days of mourning began on Sunday.\nActing President Aleksandar Cupic ordered tighter security at defence sites and the power system after a National Security Council meeting. The cause is unknown, sabotage has not been ruled out, and organised-crime prosecutors have taken over the investigation.", "time": "6 цаг", "timeEn": "6 hours", "title": "Сербийн үйлдвэрийн дэлбэрэлтийн хохирогчид 14 болж, гашуудал зарлав", "titleEn": "Serbia factory blast deaths rise to 14 as mourning begins"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oil%20tanker%20off%20of%20the%20Yemen%20coast%20%28oil-tanker-yemen-coast%29.jpg?width=760", "text": "Ираны Хувьсгалт гвардийн тэнгисийн цэрэг ням гарагт хоёр мэдэгдэл гаргаж, таван танкер тэнгисийн минад өртөн шатсан гэж мэдээллээ. Эхний мэдэгдэлд нэг нь хоолойн зүүн хэсэгт, хоёр нь Оманы Мусандам хойгийн ойролцоох Ганнам арлын хойно, Тегеран зөвшөөрөгдөөгүй гэж үздэг замд явж байсан гэжээ.\nДараагийн мэдэгдэлд Кешм арлын хойно нэг, зүүн хэсэгт дахин нэг танкер өртсөн гэсэн байна. Гварди зарим хөлгийг АНУ-ын цэргийн нисэх онгоц дагалдаж байсан, мөн АНУ-ын MQ-9 нисгэгчгүй онгоц шөнө алдагдсан гэж мэдэгджээ.\nReuters танкер болон нисгэгчгүй онгоцны тухай мэдээллийг бие даан баталгаажуулж чадаагүй бөгөөд хохирогч, хөлгийн нэрийг дурдаагүй байна. Тиймээс эдгээрийг Ираны талын мэдэгдэл гэж үзэх хэрэгтэй.", "textEn": "Iran's Revolutionary Guards navy said in two statements on Sunday that five tankers struck naval mines and caught fire. The first said one was in the eastern strait and two north of Ghannam Island off Oman's Musandam Peninsula, on routes Tehran calls unauthorised.\nA later statement added two more, one north of Qeshm Island and one in the eastern strait. The Guards claimed some vessels had a US military aircraft escort and separately claimed a US MQ-9 drone was lost overnight.\nReuters could not independently verify either the tanker reports or the drone claim, and no casualties or vessel names were given. They should therefore be treated strictly as Iranian claims.", "time": "7 цаг", "timeEn": "7 hours", "title": "Иран Ормузын хоолойд таван танкер минад өртсөн гэж мэдэгдэв", "titleEn": "Iran says five tankers hit mines in Strait of Hormuz"},
  {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Miami%2C%20Florida%20skyline.jpg?width=760", "text": "G20-ийн дээд хэмжээний уулзалт арванхоёрдугаар сарын 14-15-нд Флоридагийн өмнөд хэсэг дэх «Trump National Doral Miami» цогцолборт болно. Ерөнхийлөгч Дональд Трамп Владимир Путин цахимаар оролцоно, Гадаад хэргийн сайд Сергей Лавров биечлэн ирнэ гэж хэлсэн ч Москвагаас нэн даруй баталгаа ирээгүй байна. Путин биечлэн оролцох урилгыг хүлээж аваагүй аж.\nВолодимир Зеленский уригдаагүйгээ шүүмжилж, Трамптай 50 минут ярьсан, баярын гал зогсоох саналыг хүлээж авсан, томоохон олзлогдогч солилцоог бэлтгэж байгааг мэдэгджээ. Хэлэлцэх асуудалд Украины дайн, худалдаа, эрчим хүч, өсөлт, зохицуулалтыг бууруулах сэдэв багтсан бөгөөд Ираны дайн ч сүүдэрлэх төлөвтэй.\nСаудын угсаа залгамжлах хунтайж Мохаммед бин Салман хуситуудын бараг өдөр тутмын довтолгооны дунд аяллаа цуцалжээ. Трамп, Си Жиньпин нарын оройн зоог мягмар гарагт уулзалтыг өндөрлүүлэх бөгөөд АНУ-ын албаныхан томоохон ахиц хүлээхгүй байхыг анхааруулсан байна.", "textEn": "The G20 summit takes place on December 14–15 at Trump National Doral Miami in southern Florida. President Donald Trump said Vladimir Putin would join by video and Foreign Minister Sergey Lavrov attend in person, though there was no immediate Moscow confirmation. Putin had declined an in-person invitation.\nVolodymyr Zelenskyy, who was not invited, criticised his exclusion and said a 50-minute Trump call covered holiday truces he accepted and preparation of a large prisoner exchange. The agenda includes the Ukraine war, trade, energy, growth and deregulation, with the Iran war also expected to shadow talks.\nSaudi Crown Prince Mohammed bin Salman cancelled travel amid near-daily Houthi attacks. A Trump–Xi dinner closes the summit on Tuesday, while US officials downplayed breakthroughs.", "time": "1 цаг", "timeEn": "1 hour", "title": "G20 Флоридад эхэлж, Путин цахимаар оролцохоор болов", "titleEn": "G20 opens in Florida with Putin to join by video"},
  {"cat": "delhii", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Centre%20Block%20-%20Parliament%20Hill.jpg?width=760", "text": "Ерөнхий сайд Нарендра Моди, Марк Карни нар Модигийн Канад дахь хоёр өдрийн айлчлалын үеэр эдийн засгийн иж бүрэн түншлэлийн хэлэлцээрийг эцэслэж, ирэх жил гарын үсэг зурахаар төлөвлөлөө. Хоёр талын худалдааны 95-аас дээш хувийн саадыг бууруулах буюу арилгаж, 2030 он гэхэд худалдааг 50 тэрбум ам.долларт хүргэх зорилт тавьжээ.\nКанад Энэтхэгийн бүтээгдэхүүний ангиллын 97.77 хувийн татварыг арилгах бөгөөд нэхмэл, гутал, үнэт эдлэл зэрэг ихэнх нь шууд татваргүй болно. Энэтхэг тарифын мөрний 84 хувьд хөнгөлөлттэй нэвтрэх боломж олгож, поташ, модон материал татваргүй, бусад бууралт 5-10 жилд шат дараалан хэрэгжинэ.\nАйлчлалын үеэр долоон тэрбум ам.долларын 27 арилжааны хэлэлцээр, батлан хамгаалах, эрчим хүч, хөдөө аж ахуй, технологи, боловсролын 12 санамж бичиг байгуулжээ. Өнгөрсөн жилийн барааны худалдаа 9.7 тэрбум орчим ам.доллар байсан бөгөөд Энэтхэг сүү, шувууны аж ахуй, үр тариагаа хамгаалснаа мэдэгдсэн байна.", "textEn": "Prime Ministers Narendra Modi and Mark Carney finalised a comprehensive economic partnership during Modi's two-day Canada visit, with signing expected next year. Barriers will be reduced or eliminated on more than 95 percent of bilateral commerce, targeting $50 billion in trade by 2030.\nCanada will eliminate duties on 97.77 percent of Indian product categories, most immediately duty-free including textiles, footwear and jewellery. India gives preferential access on 84 percent of tariff lines, with potash and timber at zero duty and other cuts phased over five to ten years.\nThe visit produced 27 commercial agreements worth $7 billion and 12 memoranda on defence, energy, agriculture, technology and education. Last year's merchandise trade was about $9.7 billion, and India says dairy, poultry and cereals are protected.", "time": "9 цаг", "timeEn": "9 hours", "title": "Энэтхэг, Канад ихэнх худалдааны саадыг бууруулах хэлэлцээрээ эцэслэв", "titleEn": "India and Canada finalise deal cutting most trade barriers"},
  {"cat": "delhii", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Solomianska%20Street%20in%20winter%2C%20Kyiv%2C%20Ukraine.jpg?width=760", "text": "Володимир Зеленский ням гарагт шилжих шөнийн цохилт зургаан бүсийн чухал дэд бүтцийг гэмтээсэн гэж G20-ийн өмнөхөн мэдэгдлээ. Түүний хэлснээр өнгөрсөн долоо хоногт 1,740 орчим довтолгооны нисгэгчгүй онгоц, бараг 1,500 бөмбөг, 80-аас олон пуужин цахилгааны сүлжээ, гүүр, усны байгууламжид чиглэсэн байна.\nТөвийн Житомир хот ням гарагт бүхэлдээ цахилгаангүй болж, өөр найман бүсэд хэсэгчилсэн тасалдал гарсныг орон нутгийн эрх баригчид болон эрчим хүчний яам мэдээлжээ. Оросын Батлан хамгаалах яам цэргийн зориулалтаар ашигладаг эрчим хүч, тээврийн дэд бүтэц, нисгэгчгүй онгоцны байгууламж, нисэх буудал, цэргийн байрлал болон Одессын ойролцоох гурван ачааны хөлгийг цохисон гэж мэдэгдсэн байна.\nReuters эдгээр мэдэгдлийг бие даан баталгаажуулж чадаагүй. НҮБ-ын хүний эрхийн алба есдүгээр сарын сүүлээс эрчим хүчний байгууламжууд бараг өдөр бүр цохилтод өртөж, 2026 оны тасалдал эрт, илүү хүнд болсныг тэмдэглэжээ.", "textEn": "Volodymyr Zelenskyy said overnight strikes into Sunday damaged critical infrastructure in six regions, on the eve of the G20. He put the past week at about 1,740 attack drones, nearly 1,500 bombs and more than 80 missiles targeting the power grid, bridges and water.\nThe entire central city of Zhytomyr was blacked out on Sunday and eight other regions had localised outages, local authorities and the energy ministry said. Russia's Defence Ministry said it hit military-used energy and transport infrastructure, drone facilities, airfields, troop positions and three cargo ships near Odesa.\nReuters could not independently verify the claims. The UN human rights office said energy facilities had been struck near-daily since late September, causing earlier and more severe 2026 outages.", "time": "8 цаг", "timeEn": "8 hours", "title": "Украины зургаан бүсэд дэд бүтэц гэмтэж, Житомир цахилгаангүй болов", "titleEn": "Infrastructure damaged in six Ukrainian regions as Zhytomyr loses power"},
  {"cat": "sport", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/London%20Emirates%20Stadium%20arsenal.jpg?width=760", "text": "«Арсенал» ням гарагт «Эмирейтс» цэнгэлдэхэд «Борнмутыг» 4:1-ээр ялж, өмнөх өдөр нь «Манчестер Сити» «Челситэй» 3:3-аар тэнцсэний дараа тэргүүллээ зургаан оноо болгон өргөтгөлөө. Лондонгийн баг 15 тоглолтоос 34 оноотой болж, лигийн таван тоглолтын дараах анхны ялалтаа авсан бол «Борнмут» 22 оноотой есдүгээр байрт байна.\nКай Хаверц есдүгээр минутад торгуулийн цохилтоор тоог нээж, Жеймс Хилл мөргөлтөөр тэнцүүлсэн нь түүний клубийн анхны гоол байв. Зочдын баг эхний үед 11 цохилт хийсэн нь 2023 оны дөрөвдүгээр сараас хойш «Арсеналын» эсрэг лигийн эхний үед хамгийн олон нь аж.\nАхлагч Мартин Эдегор 52 дугаар минутад торгуулийн цохилтоор дахин тэргүүлэл авчирч, Бруно Гимарайнш дөрвөн минутын дараа гоолдлоо. Эдегор дараа нь «Арсеналын» төлөө 50 дугаар гоолоо оруулж, давхар гоолоо гүйцээсэн байна.", "textEn": "Arsenal beat Bournemouth 4-1 at the Emirates on Sunday, extending their lead to six points after Manchester City's 3-3 draw with Chelsea a day earlier. Arsenal have 34 points from 15 games and a first win in five league games; Bournemouth are ninth with 22 points.\nKai Havertz opened the scoring with a ninth-minute penalty before James Hill's diving header, his first club goal, equalised. Bournemouth had 11 first-half shots, the most Arsenal had faced in a league first half since April 2023.\nCaptain Martin Odegaard restored the lead from the spot in the 52nd minute and Bruno Guimaraes scored four minutes later. Odegaard then completed his brace with his 50th Arsenal goal.", "time": "10 цаг", "timeEn": "10 hours", "title": "«Арсенал» «Борнмутыг» 4:1-ээр ялж, тэргүүллээ зургаан оноо болгов", "titleEn": "Arsenal beat Bournemouth 4-1 to stretch lead to six points"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-14", "items": [{"code": "USD", "mnt": 3617.93, "chg": 0}, {"code": "EUR", "mnt": 3910.62, "chg": 0}, {"code": "JPY", "mnt": 22.44, "chg": 0}, {"code": "CNY", "mnt": 541.72, "chg": 0}, {"code": "KRW", "mnt": 2.73, "chg": 0}, {"code": "RUB", "mnt": 43.82, "chg": 0}, {"code": "GBP", "mnt": 4683.23, "chg": 0}]};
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
