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

// ===== Бодит мэдээнүүд (2026-12-24) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=1000", "title": "Авлигын гэмт хэргээр олсон хөрөнгийг заавал хураадаг болох хуулийн төслийг Байнгын хороо дэмжлээ", "titleEn": "Committee backs bill making confiscation of corruption assets mandatory", "time": "20 мин", "timeEn": "20 min", "text": "УИХ-ын холбогдох Байнгын хороо авлигын гэмт хэргээр хууль бусаар олсон хөрөнгө, орлогыг заавал хураадаг болох хуулийн төслийг дэмжсэн талаар МОНЦАМЭ мэдээллээ. Төслийг Хууль зүй, дотоод хэргийн сайд Г.Тэмүүлэн арваннэгдүгээр сарын 30-нд УИХ-д өргөн мэдүүлсэн бөгөөд Засгийн газар өмнө нь дэмжиж байсан юм.\n\nОдоогийн зохицуулалтаар шүүх гэмт хэрэг үйлдэж олсон хөрөнгийг хураах эсэхийг нөхцөл байдлаас хамааран шийддэг бол төсөл батлагдвал хураалт нь заавал хэрэгжих үүрэг болон хувирна. Ингэснээр авлигын хэрэгтнүүд хөрөнгөө нуун дарагдуулах, бусдын нэр дээр шилжүүлэх замаар хариуцлагаас зайлсхийх боломж хумигдана гэж төсөл санаачлагчид үзэж байна.\n\nУИХ-ын дарга бөгөөд Ерөнхийлөгчийн бүрэн эрхийг хэрэгжүүлж буй С.Бямбацогт төслийг цаг алдалгүй хэлэлцэн батлахыг чуулганд уриалсан байна. Авлигатай тэмцэх нь Засгийн газрын тэргүүлэх чиглэлийн нэг бөгөөд энэ удаагийн төсөл нь төрийн албан хаагчдын хөрөнгө орлогын мэдүүлгийн хяналтыг чангатгах бодлоготой уялдаж байгаа юм.\n\nТөслийг чуулганы нэгдсэн хуралдаанаар хэлэлцэх бөгөөд батлагдсан тохиолдолд хэрэгжилтийг шүүх, прокурор, Авлигатай тэмцэх газар ханган ажиллах юм. Мэргэжилтнүүд хууль хэрэгжих механизм, хөрөнгийн гарал үүслийг тогтоох нотолгооны стандартыг тодорхой болгох нь чухал болохыг онцолж байна.", "textEn": "A parliamentary standing committee has backed a draft law that would make confiscation of assets and income obtained through corruption crimes mandatory, MONTSAME reported. Justice and Home Affairs Minister G. Temuulen submitted the bill to parliament on November 30, and the cabinet had earlier supported it.\n\nUnder current rules, courts decide whether to confiscate criminally obtained assets depending on the circumstances; if the bill passes, confiscation becomes a mandatory measure. Sponsors say this would narrow the room for corrupt officials to hide assets or transfer them to other names to escape accountability.\n\nSpeaker S. Byambatsogt, who is exercising the president's powers, urged the chamber to discuss and pass the bill without delay. Fighting corruption is one of the government's stated priorities, and the bill aligns with efforts to tighten control over officials' asset and income declarations.\n\nThe bill now goes to the plenary session. If adopted, courts, prosecutors and the anti-corruption agency would be responsible for enforcement. Experts stress that the enforcement mechanism and the standard of proof for establishing the origin of assets must be made clear."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gas%20Station%20at%20Night%20%2851118972527%29.jpg?width=760", "title": "Ерөнхий сайд ОХУ-ын Эрчим хүчний сайдтай уулзаж, түлшний тогтвортой нийлүүлэлтийг тохиролцов", "titleEn": "PM meets Russian energy minister as stable fuel supplies are agreed", "time": "35 мин", "timeEn": "35 min", "text": "Ерөнхий сайд Н.Учрал ОХУ-ын Эрчим хүчний сайдтай уулзаж, хоёр орны эрчим хүч, түлшний хамтын ажиллагааны асуудлыг хэлэлцсэн талаар МОНЦАМЭ мэдээллээ. Уулзалтын гол сэдэв нь Монгол Улсын газрын тосны бүтээгдэхүүний нийлүүлэлтийг тогтвортой, тасалдалгүй хангах явдал байв.\n\nТалууд 2027 онд ОХУ-аас 3.5 сая тонн газрын тосны бүтээгдэхүүн импортлохоор өмнө нь тохиролцсон бөгөөд сар бүр тогтмол хэмжээний нийлүүлэлт хийх хуваарийг баталгаажуулсан байна. Энэ нь өвлийн улиралд үүсдэг түлшний эрэлтийн оргил үеийн эрсдэлийг бууруулахад чиглэжээ.\n\nМөн УИХ-ын дэд дарга Оросын талтай уулзаж, нийлүүлэлтийн гэрээний хэрэгжилт болон үнийн асуудлаар санал солилцсон байна. Монгол Улс түлшний хэрэглээнийхээ дийлэнхийг хойд хөршөөс хангадаг тул нийлүүлэлтийн тогтвортой байдал нь эдийн засгийн аюулгүй байдлын чухал хэсэгт тооцогддог.\n\nЗасгийн газар дотоодын нөөц бүрдүүлэх савны барилгыг 2027 онд дуусгаж, улсын нөөцийг нэмэгдүүлэх зорилт тавиад байгаа бөгөөд энэ удаагийн тохиролцоо нь тэр зорилтыг дэмжих алхам гэж талууд үнэлж байна.", "textEn": "Prime Minister N. Uchral met Russia's energy minister to discuss energy and fuel cooperation between the two countries, MONTSAME reported. The main topic was keeping Mongolia's supply of petroleum products stable and uninterrupted.\n\nThe sides confirmed an earlier agreement under which Mongolia will import 3.5 million tonnes of petroleum products from Russia in 2027, with a schedule of steady monthly deliveries. The arrangement is aimed at reducing risks during the winter peak in fuel demand.\n\nA deputy speaker of parliament also met the Russian side to exchange views on contract implementation and pricing. Mongolia meets most of its fuel consumption from its northern neighbour, so supply stability is regarded as an important part of economic security.\n\nThe government aims to complete planned fuel storage tanks in 2027 and raise national reserves, and both sides described the agreement as a step supporting that goal."}, {"id": 3, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=760", "title": "Засгийн газрын ээлжит томилгоо үргэлжилж, хэд хэдэн дэд сайд солигдлоо", "titleEn": "Government reshuffle continues as several deputy ministers are replaced", "time": "50 мин", "timeEn": "50 min", "text": "Засгийн газрын ээлжит томилгоо үргэлжилж байгаа талаар news.mn мэдээллээ. Өнгөрсөн долоо хоногийн хуралдаанаар Эдийн засаг, хөгжлийн дэд сайд С.Даваасүрэнг чөлөөлж Ерөнхий сайдын зөвлөхөөр ажиллуулахаар болсон бол Эрчим хүчний дэд сайдаар Батлан хамгаалахын дэд сайд Д.Баасандамбыг томилжээ.\n\nМөн Зам, тээврийн дэд сайдаар Б.Цогтгэрэлийг, Хууль зүй, дотоод хэргийн дэд сайдаар Н.Анхбаярыг тус тус томилсон байна. Ингэснээр Засгийн газар 16 сайд, зургаан дэд сайдтай ажиллаж байгаа юм.\n\nТөрийн өмчит компаниудад ч томилгоо хийгдэж, «Тавантолгой түлш» ХХК-ийн гүйцэтгэх захирлын үүрэг гүйцэтгэгчээр С.Далхаасүрэнг, «Багануур нүүрс химийн үйлдвэр» ХХК-ийн гүйцэтгэх захирлын үүргийг түр орлон гүйцэтгэгчээр Б.Чойжилыг тус тус томилжээ. Б.Чойжил нь санхүүгийн хяналт шалгалтын улсын байцаагчаар ажиллаж байсан туршлагатай.\n\nТомилгоонууд нь Засгийн газрын бүтцийн шинэчлэлийн хүрээнд хийгдэж байгаа бөгөөд төрийн өмчит компаниудын өмчлөлийн бодлогыг шинэчлэх төлөвлөгөөтэй уялдаж байна гэж эх сурвалжууд мэдээлж байна.", "textEn": "The government's latest round of appointments is continuing, news.mn reported. At last week's cabinet meeting, Deputy Minister of Economy and Development S. Davaasuren was released and appointed an adviser to the prime minister, while Deputy Defence Minister D. Baasandamba became deputy minister of energy.\n\nB. Tsogtgerel was appointed deputy minister of roads and transport, and N. Ankhbayar deputy minister of justice and home affairs. The government now works with 16 ministers and six deputy ministers.\n\nAppointments were also made at state-owned companies: S. Dalkhaasuren became acting chief executive of Tavantolgoi Tulsh LLC, and B. Choijil acting head of the Baganuur coal-chemical plant company. Choijil previously worked as a state inspector for financial control and audit.\n\nSources say the appointments are part of the government's structural renewal and align with the plan to reform the ownership policy for state-owned enterprises."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016-03-16%20State%20Minister%20Addresses%20Mobile%20Phone%20Ceos%20Dhaka%20Biometric%20Sim%20Registration%20Meeting%20%28PID-0055381%29.jpg?width=760", "title": "Бага боловсролын сургалтын хөтөлбөрийн шинэчлэлийг хэлэлцлээ", "titleEn": "Basic education curriculum reform discussed", "time": "1 цаг", "timeEn": "1 hour", "text": "Бага боловсролын сургалтын хөтөлбөрийг шинэчлэх асуудлыг боловсролын салбарын төлөөлөгчид хэлэлцсэн талаар МОНЦАМЭ мэдээллээ. Хэлэлцүүлэгт багш, сургуулийн удирдлага, мэргэжилтнүүд оролцож, сурагчдын ачаалал, агуулгын давхардал, үнэлгээний тогтолцооны талаар санал солилцжээ.\n\nШинэчлэлийн зорилго нь хүүхдийн нас, сэтгэхүйн онцлогт тохирсон агуулгыг бүрдүүлж, цээжлэхээс илүү ойлгож хэрэглэх чадварыг хөгжүүлэхэд чиглэж байна. Ялангуяа монгол хэл, математикийн суурь чадварыг бэхжүүлэх, гадаад хэл болон дижитал чадварыг шат дараатай нэвтрүүлэх асуудал яригджээ.\n\nОролцогчид хөтөлбөр өөрчлөгдөх бүрд багш нарын давтан сургалт, сурах бичгийн шинэчлэл дагаж байх ёстойг онцолсон байна. Боловсролын салбарт 2027 онд таван томоохон төсөл хэрэгжүүлэхээр төлөвлөж байгаа бөгөөд хөтөлбөрийн шинэчлэл нь тэдгээрийн суурь хэсэг болох юм.\n\nХэлэлцүүлгээс гарсан саналуудыг нэгтгэн ажлын хэсэг цаашид боловсруулж, эцсийн хувилбарыг шат дараатай танилцуулахаар болсон байна.", "textEn": "Representatives of the education sector have discussed reforming the basic education curriculum, MONTSAME reported. Teachers, school administrators and specialists took part, exchanging views on pupil workload, overlapping content and the assessment system.\n\nThe reform aims to build content suited to children's age and development, focusing on understanding and applying knowledge rather than rote memorisation. Strengthening core Mongolian language and mathematics skills, and introducing foreign languages and digital skills step by step, were among the topics raised.\n\nParticipants stressed that every curriculum change must be accompanied by teacher retraining and updated textbooks. Five major projects are planned in the education sector in 2027, and the curriculum reform is expected to form their foundation.\n\nA working group will consolidate the proposals from the discussion and present the final version in stages."}, {"id": 5, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Illegal%20Drug%20Addiction%20and%20Substance%20Abuse.png?width=760", "title": "Донтолттой тэмцэх үндэсний хөтөлбөр хэрэгжүүлэхээр боллоо", "titleEn": "Government to implement national program to combat addiction", "time": "1 цаг 20 мин", "timeEn": "1 hour 20 min", "text": "Засгийн газар донтолттой тэмцэх үндэсний хөтөлбөр хэрэгжүүлэхээр болсон талаар МОНЦАМЭ мэдээллээ. Хөтөлбөр нь архи, мансууруулах бодис болон бусад төрлийн донтолтоос урьдчилан сэргийлэх, эмчлэх, нөхөн сэргээх цогц арга хэмжээг хамарна.\n\nСүүлийн жилүүдэд ялангуяа залуучуудын дунд мансууруулах бодисын хэрэглээ, цахим тоглоом болон мөрийтэй тоглоомын донтолт нэмэгдэх хандлагатай байгаа нь нийгмийн санаа зовнилыг төрүүлж байна. Иймээс хөтөлбөрт сургууль, гэр бүлд чиглэсэн урьдчилан сэргийлэх ажлыг онцгойлон тусгажээ.\n\nЭмчилгээний хувьд мэргэжлийн тусламж үйлчилгээний хүртээмжийг нэмэгдүүлж, орон нутагт донтолтын эсрэг зөвлөгөө, дэмжлэг үзүүлэх нэгжүүдийг бэхжүүлэхээр төлөвлөсөн байна. Мөн донтолтоос гарсан иргэдийг нийгэмшүүлэх, ажил эрхлэлтэд дэмжлэг үзүүлэх чиглэл ч багтжээ.\n\nХөтөлбөрийн хэрэгжилтийг холбогдох яамд хамтран хангаж, үр дүнг жил бүр үнэлэн танилцуулах юм. Мэргэжилтнүүд урьдчилан сэргийлэлтийг эрт шатанд нь хийж чадвал эмчилгээний зардал, нийгмийн хохирол эрс буурна гэж үзэж байна.", "textEn": "The government will implement a national program to combat addiction, MONTSAME reported. The program covers a comprehensive set of measures to prevent, treat and rehabilitate alcohol, drug and other forms of addiction.\n\nIn recent years, rising drug use among young people, as well as gaming and gambling addiction, has caused growing public concern. The program therefore places special emphasis on prevention work aimed at schools and families.\n\nOn treatment, it plans to expand access to professional services and strengthen local units providing addiction counselling and support. Measures to help recovered citizens reintegrate into society and find employment are also included.\n\nRelevant ministries will jointly oversee implementation, with results assessed and presented annually. Specialists say effective early prevention can sharply reduce both treatment costs and social harm."}, {"id": 6, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Zud%202.JPG?width=760", "title": "Төв талбайд өвлийн хотхон нээгдэж, баярын уур амьсгал бүрдлээ", "titleEn": "Central Square winter town opens in Ulaanbaatar", "time": "2 цаг", "timeEn": "2 hours", "text": "Нийслэлийн төв талбайд өвлийн хотхон нээгдсэн талаар МОНЦАМЭ мэдээллээ. Сүхбаатарын талбайд байгуулсан хотхон нь шинэ жилийн баярыг угтсан гэрэлтүүлэг, чимэглэл, мөсөн байгууламжуудаараа иргэдийн сонирхлыг татаж байна.\n\nХотхоны нээлтийн үеэр иргэд, жуулчид талбайд цугларч, баярын хөтөлбөрийг сонирхсон байна. Нийслэлээс жил бүр төв талбайгаа баярын өнгө төрхөөр тохижуулдаг бөгөөд энэ нь хотын оршин суугчдын чөлөөт цагаа өнгөрүүлэх дуртай газрын нэг болдог.\n\nМөн нийслэл дүүргүүдэд баярын арга хэмжээнүүд шат дараатай зохион байгуулагдаж, хүүхдүүдэд зориулсан хөтөлбөрүүд хэрэгжиж байгаа юм. Цаг агаарын хүйтнийг харгалзан иргэдийг дулаан хувцаслаж, хүүхдүүдээ хараа хяналттай авч явахыг анхааруулж байна.\n\nӨвлийн хотхон баярын өдрүүдэд нээлттэй байх бөгөөд нийслэлийн өвлийн аялал жуулчлалын нэг хэсэг болж, гадаадын жуулчдын сонирхлыг ч татах төлөвтэй байна.", "textEn": "A winter town has opened on the capital's central square, MONTSAME reported. Set up on Sukhbaatar Square, the town is drawing visitors with its New Year lighting, decorations and ice structures.\n\nResidents and tourists gathered on the square for the opening and its festive program. The capital decorates its central square every year for the season, and it has become a favourite place for city residents to spend their free time.\n\nFestive events are also being held across the districts in stages, including programs for children. Given the cold weather, residents are advised to dress warmly and keep children supervised.\n\nThe winter town will remain open through the holidays and is expected to form part of the capital's winter tourism offering, attracting foreign visitors as well."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "Үнэт цаасны зах зээлийн арилжаа 2 их наяд төгрөгт хүрлээ", "titleEn": "Securities market transactions reach MNT 2 trillion", "time": "2 цаг 30 мин", "timeEn": "2 hours 30 min", "text": "Монголын үнэт цаасны зах зээлийн арилжааны нийт дүн 2 их наяд төгрөгт хүрсэн талаар МОНЦАМЭ мэдээллээ. Энэ нь дотоодын хөрөнгийн зах зээл идэвхжиж, хөрөнгө оруулагчдын оролцоо нэмэгдэж буйн илрэл гэж салбарынхан үнэлж байна.\n\nАрилжааны өсөлтөд хувьцаа болон өрийн хэрэгслийн гүйлгээ аль аль нь нөлөөлсөн бөгөөд иргэдийн хадгаламжаасаа хөрөнгийн зах зээл рүү чиглүүлэх сонирхол нэмэгдсэн нь ажиглагдаж байна. Брокер, дилерийн компаниудын цахим үйлчилгээ өргөжсөн нь жижиг хөрөнгө оруулагчдын оролцоог хялбарчилжээ.\n\nЗасгийн газар «Хувьтай Монгол 2027-2030» хөрөнгийн зах зээлийн бодлогыг танилцуулж, төрийн өмчит компаниудын хувьцааг зах зээлд гаргах чиглэл баримталж байгаа нь цаашдын идэвхжилд түлхэц болно гэж үзэж байна. Төрийн банкны хувьцааг стратегийн хөрөнгө оруулагчдад санал болгох асуудал ч энэ хүрээнд яригдаж байгаа юм.\n\nГэсэн ч мэргэжилтнүүд зах зээлийн хөрвөх чадвар, мэдээллийн ил тод байдлыг цаашид сайжруулах, хөрөнгө оруулагчийн эрх ашгийг хамгаалах тогтолцоог бэхжүүлэх шаардлагатайг анхааруулж байна.", "textEn": "Total transactions on Mongolia's securities market have reached MNT 2 trillion, MONTSAME reported. Industry participants see this as a sign that the domestic capital market is becoming more active and investor participation is growing.\n\nBoth share and debt instrument trading contributed to the growth, and households are increasingly directing part of their savings toward the capital market. Expanded online services from brokerage firms have made participation easier for small investors.\n\nThe government's 'Shareholding Mongolia 2027-2030' capital-market policy, which envisages listing stakes in state-owned companies, is expected to support further activity. A possible offer of State Bank shares to strategic investors is also being discussed in this context.\n\nExperts nevertheless caution that market liquidity and information transparency need further improvement, and that investor protection mechanisms should be strengthened."}, {"id": 8, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Autumn%20in%20Northern%20Mongolia%20%28153412%20-%20am%20oli2%2020240926%20lrg%29.jpg?width=760", "title": "ТЭСО Групп «Оны шилдэг Энтрепренер»-ээр шалгарлаа", "titleEn": "TESO Group named Entrepreneur of the Year", "time": "3 цаг", "timeEn": "3 hours", "text": "Монголын Үндэсний Худалдаа, Аж Үйлдвэрийн Танхимаас зохион байгуулдаг «Энтрепренер-2026» арга хэмжээнээс ТЭСО Групп «Оны шилдэг Энтрепренер» шагнал хүртсэн талаар ikon.mn мэдээллээ. Шалгаруулалт энэ жил 29 дэх жилдээ зохион байгуулагдсан юм.\n\nГруппийн бүрэлдэхүүн дөрвөн компани салбартаа шилдгээр тодорсон байна. Тодруулбал, Евро Базальт ХХК хүнд үйлдвэрлэгч, ТЭСО Пропертис Групп барилга, бүтээн байгуулалтын, Милко ХХК экспортлогч, Айсмарк ХХК экологийн цэвэр бүтээгдэхүүн үйлдвэрлэгч номинацид тус тус шалгарчээ.\n\nТЭСО Групп 2026 онд үүсгэн байгуулагдсаны 30 жилийн ойгоо тэмдэглэж байгаа бөгөөд хүнсний үйлдвэрлэл, барилга, хөрөнгө оруулалтын салбарт үйл ажиллагаагаа өргөжүүлж байна. Групп ТЭСО Фүүдс үйлдвэрлэл, технологийн паркийг ашиглалтад оруулж, Францын Yoplait брэндийн таргийг Монголд албан ёсны эрхтэйгээр үйлдвэрлэж эхэлжээ.\n\nНийгмийн хариуцлагын хүрээнд групп «Нэг тэрбум» тэтгэлэгт хөтөлбөрөө хоёр дахь жилдээ хэрэгжүүлж, 1,000 гаруй оюутанд тэтгэлэг гардуулсан байна. Шагналыг үндэсний үйлдвэрлэлийн өрсөлдөх чадварыг нэмэгдүүлэх, экспортыг тэлэх чиглэлээр гаргасан амжилтын үнэлгээ гэж тус групп тайлбарлаж байна.", "textEn": "TESO Group has received the 'Entrepreneur of the Year' award at the Entrepreneur 2026 ceremony organised by the Mongolian National Chamber of Commerce and Industry, ikon.mn reported. The awards were held for the 29th year.\n\nFour companies within the group were named best in their fields: Euro Basalt LLC in heavy industry, TESO Properties Group in construction, Milko LLC as exporter, and Icermark LLC as a producer of environmentally clean products.\n\nTESO Group marks its 30th anniversary in 2026 and is expanding across food production, construction and investment. It has commissioned the TESO Foods production and technology park and begun producing France's Yoplait yoghurt in Mongolia under an official licence.\n\nUnder its social responsibility program, the group ran its 'One Billion' scholarship scheme for a second year, awarding scholarships to more than 1,000 students. The group said the award recognises its work to raise the competitiveness of national industry and expand exports."}, {"id": 9, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2025%20Skelton%20Gym%20Powerlifting%20Competition%20%289326219%29.jpg?width=760", "title": "Монголд болсон олон улсын долоон тэмцээн 20 тэрбум төгрөгийн орлого бүрдүүлжээ", "titleEn": "Seven international events in Mongolia generate MNT 20 billion in revenue", "time": "3 цаг 30 мин", "timeEn": "3 hours 30 min", "text": "Монгол Улсад 2026 онд зохион байгуулагдсан спортын олон улсын болон тивийн чанартай долоон тэмцээнээс нийт 20 тэрбум төгрөгийн эдийн засгийн орлого бүрдсэн талаар gogo.mn мэдээллээ. Эдгээр тэмцээнийг зохион байгуулахад улсын төсвөөс 3.75 тэрбум төгрөгийн дэмжлэг үзүүлсэн байна.\n\nОрлогын 12 тэрбум төгрөг үндэсний агаарын тээврийн компанид, зургаан тэрбум нь зочид буудлуудад, үлдсэн хоёр тэрбум нь хоол хүнс, аялал жуулчлал, худалдан авалт, үзвэр үйлчилгээний салбарт төвлөрчээ.\n\nТэмцээнүүдийн тоонд жүдо бөхийн «Улаанбаатар-2026» Их дуулга, боксын насанд хүрэгчдийн Азийн аварга, таеквондогийн Азийн аварга, чөлөөт бөхийн «Улаанбаатар опен», шатрын Азийн аварга, волейболын Зүүн Азийн аварга болон 3х3 сагсан бөмбөгийн гранпри багтаж байна.\n\nНийт 118 орны 2,864 тамирчин, 716 дасгалжуулагч, 245 шүүгч, 837 албаны хүн болон гадаадын 1,571 хөгжөөн дэмжигч оролцсон байна. Засгийн газар спортын аялал жуулчлалыг эдийн засгийн тэргүүлэх чиглэлийн нэг гэж үзэн цаашид ч томоохон тэмцээнүүдийг дэмжих бодлого баримталж байна.", "textEn": "Seven international and continental sporting events held in Mongolia in 2026 generated a total of MNT 20 billion in economic revenue, gogo.mn reported. The state budget provided MNT 3.75 billion in support to host the events.\n\nOf the revenue, MNT 12 billion went to the national airline, six billion to hotels, and the remaining two billion to food, tourism, shopping and entertainment services.\n\nThe events included the Ulaanbaatar 2026 Judo Grand Slam, the Asian senior boxing and taekwondo championships, the Ulaanbaatar Open freestyle wrestling tournament, the Asian senior chess championship, the East Asian men's volleyball championship and a 3x3 basketball grand prix.\n\nA total of 2,864 athletes from 118 countries took part, along with 716 coaches, 245 referees, 837 officials and 1,571 foreign fans. The government regards sports tourism as a priority economic sector and intends to keep supporting major events."}, {"id": 10, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-9014%20Kyiv%20Sofia%202%20RB%2024.jpg?width=760", "title": "Зул сарын гал зогсоох хэлэлцээрийн өмнөх шөнө Оросын довтолгоонд олон хүн амиа алдлаа", "titleEn": "Russian strikes kill many in Ukraine hours before Christmas ceasefire", "time": "4 цаг", "timeEn": "4 hours", "text": "Оросын цэргийнхэн Зул сарын гал зогсоох хэлэлцээр хэрэгжиж эхлэхийн өмнөх шөнө Украины хотууд руу өргөн хэмжээний довтолгоо хийж, хамгийн багадаа арав гаруй хүн амиа алдсан талаар олон улсын хэвлэлүүд мэдээллээ. Украины Ерөнхийлөгч Володимир Зеленскийн мэдэгдсэнээр довтолгоонд 76 пуужин, 240 дрон ашигласан байна.\n\nНийслэл Киевт хийсэн цохилтын улмаас мянга мянган өрх цахилгаангүй болж, Запорожиед нэгэн эх хоёр охиныхоо хамт амиа алдсан тухай мэдээлж байна. Хоёр тал гал зогсоох хугацаа эхлэхийн өмнө гүүрнүүд рүү хийсэн цохилтоо эрчимжүүлсэн бөгөөд Крым руу чиглэсэн гүүрний хөдөлгөөн дронгийн довтолгооны дараа түр зогсжээ.\n\nХоёр өдрийн гал зогсоох хэлэлцээр лхагва гаргийн оройноос хэрэгжиж эхлэхээр товлогдсон байсан нь сүүлийн жилүүдэд тохиосон ховор нам жим үеийн нэг болох байв. Гэсэн ч довтолгоо үргэлжилсэн нь хэлэлцээрийн тогтвортой байдалд эргэлзээ төрүүлж байна.\n\nУкраин мөн өөрийн үйлдвэрлэсэн баллистик пуужингаар анх удаа амжилттай цохилт хийснээ Зеленский мэдэгдсэн нь дайнд шинэ нөхцөл байдал үүсгэж болзошгүй гэж ажиглагчид үзэж байна.", "textEn": "Russian forces launched a large-scale overnight attack on Ukrainian cities hours before a Christmas ceasefire was due to begin, killing at least ten people, international media reported. President Volodymyr Zelensky said the barrage involved 76 missiles and 240 drones.\n\nStrikes on Kyiv cut power to thousands of households, and a mother and her two daughters were reported killed in Zaporizhzhia. Both sides intensified attacks on bridges before the truce, and traffic across a bridge to Crimea was suspended after drone strikes.\n\nThe two-day ceasefire had been scheduled to start on Wednesday evening and would have been a rare period of calm in recent years. The continued attacks have cast doubt on how firmly the truce will hold.\n\nZelensky also said Ukraine had carried out its first successful strike with a Ukrainian-made ballistic missile, which observers say could mark a new phase in the war."}, {"id": 11, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Donald%20J.%20Trump%20with%20Goya%20products%20on%20the%20Resolute%20Desk%20in%20the%20White%20House.jpg?width=760", "title": "Трамп: Ираны эсрэг шинэ цэргийн ажиллагааны ойрын төлөвлөгөө байхгүй", "titleEn": "Trump says no immediate plan for new military action against Iran", "time": "4 цаг 30 мин", "timeEn": "4 hours 30 min", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп Израилийн Ерөнхий сайд Гади Эйзенкоттой Флорида дахь Мар-а-Лаго эдлэндээ анх удаа нүүр тулж уулзсаныхаа дараа Ираны эсрэг шинэ цэргийн ажиллагаа явуулах ойрын төлөвлөгөө байхгүй гэж мэдэгдсэн талаар олон улсын хэвлэлүүд мэдээллээ.\n\nТрамп Иран нь цэрэг, эдийн засгийн хувьд суларсан байдалтай байгаа гэж үнэлж, одоогоор нэмэлт цохилт шаардлагагүй гэж үзэж байгаагаа илэрхийлсэн байна. Уулзалтын хэлэлцэх асуудалд Иран, Газа, Сири, Ливаны нөхцөл байдал багтжээ.\n\nНөгөө талд Израилийн сөрөг хүчний төлөөлөгчид цохилтыг цуцлах шийдвэрийг шүүмжилж, парламентын түвшинд хэлэлцүүлэг өрнөж байгаа талаар мэдээлж байна. Бүс нутгийн хурцадмал байдал буураагүй хэвээр байгаа юм.\n\nАНУ, Израилийн удирдагчдын уулзалтын дэлгэрэнгүй тохиролцоог албан ёсоор зарлаагүй бөгөөд цаашдын алхмуудыг талуудын дараагийн мэдэгдлүүд харуулах юм.", "textEn": "US President Donald Trump said after his first face-to-face meeting with Israeli Prime Minister Gadi Eisenkot at Mar-a-Lago in Florida that there is no immediate plan for new military action against Iran, international media reported.\n\nTrump assessed that Iran is weakened both militarily and economically and said additional strikes are not currently necessary. Iran, Gaza, Syria and Lebanon were on the meeting's agenda.\n\nMeanwhile, Israeli opposition figures have criticised the decision to cancel a strike, and a parliamentary inquiry is under way, according to reports. Tensions in the region remain high.\n\nNo detailed agreements from the meeting were officially announced, and the next steps will be shown by the sides' forthcoming statements."}, {"id": 12, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/SpaceX%20Starship%20Launch%20Tower%20at%20KSC.jpg?width=760", "title": "SpaceX Starship хөлгийг хурдасгуурын хамт анх удаа бүрэн барьж буулгалаа", "titleEn": "SpaceX catches Starship and booster in reusability milestone", "time": "5 цаг", "timeEn": "5 hours", "text": "SpaceX компани Starship хөлгийг түүний Super Heavy хурдасгуурын хамт хөөргөх талбайд амжилттай барьж буулгасан талаар олон улсын хэвлэлүүд мэдээллээ. Ингэснээр тойрог замын пуужингийн хоёр үе шатыг нэг нислэгийн хүрээнд анх удаа бүрэн эргүүлэн авсан байна.\n\nТехас дахь хөөргөх талбайд болсон энэ туршилт нь пуужинг олон дахин ашиглах технологийн томоохон ахиц гэж үнэлэгдэж байна. Хоёр үе шатыг хоёуланд нь барьж авснаар дараагийн нислэгт бэлтгэх хугацаа, зардал эрс буурах боломжтой юм.\n\nStarship нь хүн төрөлхтнийг Сар, цаашлаад Ангараг руу тээвэрлэх зорилготой бүтээгдэж байгаа бөгөөд дэлхийн хамгийн том пуужингийн системд тооцогддог. Компани туршилтын нислэгүүдийг шат дараатай үргэлжлүүлж, найдвартай байдлыг нь нэмэгдүүлж байгаа юм.\n\nАжиглагчид энэ амжилт нь сансрын тээврийн өртгийг бууруулах өрсөлдөөнийг хурдасгаж, бусад улс, компаниудын хөтөлбөрт ч нөлөөлнө гэж үзэж байна.", "textEn": "SpaceX has successfully caught both the Starship spacecraft and its Super Heavy booster back at the launch pad, international media reported. It marks the first full recovery of both stages of an orbital rocket in a single mission.\n\nThe test in Texas is being described as a major advance in rocket reusability. Recovering both stages could sharply cut the time and cost of preparing for the next flight.\n\nStarship, the largest rocket system ever built, is being developed to carry humans to the Moon and eventually Mars. The company has been running test flights in stages to improve reliability.\n\nObservers say the achievement could accelerate competition to lower the cost of space transport and influence programs of other countries and companies."}, {"id": 13, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shore%20of%20the%20East%20River%20with%20Headquarters%20of%20the%20United%20Nations%2C%20New%20York%20City%2C%2020231005%201131%202224.jpg?width=760", "title": "Кени 42 хоног шинэ тохиолдолгүй өнгөрсний дараа Эболагаас ангид болсноо зарлалаа", "titleEn": "Kenya declares itself free of Ebola after 42 days with no new cases", "time": "5 цаг 30 мин", "timeEn": "5 hours 30 min", "text": "Кени улс 42 хоногийн турш Эбола вирусийн шинэ тохиолдол бүртгэгдээгүй тул дэгдэлт дуусгавар болсныг албан ёсоор зарласан талаар олон улсын хэвлэлүүд мэдээллээ. Энэ удаагийн дэгдэлтийн хүрээнд нийт есөн тохиолдол бүртгэгдэж, хоёр хүн амиа алдсан бөгөөд бүгд анхны халдвартай холбоотой байжээ.\n\nДэлхийн эрүүл мэндийн байгууллагын шалгуураар сүүлчийн өвчтөн эдгэрч, хоёр дараалсан инкубацийн хугацаа буюу 42 хоног шинэ тохиолдолгүй өнгөрсөн тохиолдолд дэгдэлтийг дууссан гэж тооцдог. Кени улс энэ шалгуурыг хангасан байна.\n\nХалдварын хариу арга хэмжээний хүрээнд хавьтлуудыг тандан судалж, вакцинжуулалт болон хяналтын цэгүүдийг ажиллуулсан нь дэгдэлтийг эрт шатанд нь хязгаарлахад чухал үүрэг гүйцэтгэжээ. Эрүүл мэндийн ажилтнуудын шуурхай ажиллагааг олон улсын байгууллагууд үнэлсэн байна.\n\nГэсэн ч эрх баригчид хөрш бүс нутгуудад вирусийн эрсдэл хэвээр байгаа тул хилийн хяналт, тандалтыг үргэлжлүүлэн хийхийг анхааруулж байна.", "textEn": "Kenya has officially declared the end of its Ebola outbreak after 42 days with no new cases, international media reported. The outbreak recorded nine cases and two deaths in total, all linked to the first infection.\n\nUnder World Health Organization criteria, an outbreak is considered over when the last patient has recovered and two consecutive incubation periods — 42 days — pass without new cases. Kenya has now met that threshold.\n\nContact tracing, vaccination and screening points played a key role in containing the outbreak at an early stage, and international organisations praised the rapid work of health staff.\n\nAuthorities nevertheless warned that the risk remains in neighbouring regions and said border controls and surveillance will continue."}, {"id": 14, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Andes%20view%20from%20the%20road%20leading%20to%20the%20Maras%20salt%20mines%20-%20pools%20%286092099842%29.jpg?width=760", "title": "Перу улсад Эль-Ниньогийн аадар борооны улмаас хөрс гулсаж олон хүн амиа алдлаа", "titleEn": "El Niño-fuelled landslide kills many in Peru", "time": "6 цаг", "timeEn": "6 hours", "text": "Перу улсын Андын нурууны замд хүчтэй аадар борооны улмаас хөрс гулсаж, хэд хэдэн тээврийн хэрэгслийг дарснаар хамгийн багадаа 23 хүн амиа алдсан талаар олон улсын хэвлэлүүд мэдээллээ. Энэ нь нэг долоо хоногийн дотор тус улсад болсон хоёр дахь ийм осол юм.\n\nОслын газарт аврах багууд ажиллаж, сураггүй болсон хүмүүсийг эрэн хайх ажиллагаа үргэлжилж байна. Уулын зам нарийн, цаг агаар тогтворгүй байгаа нь аврах ажилд хүндрэл учруулж байгаа ажээ.\n\nЭнэ жилийн Эль-Ниньо үзэгдэл түүхэн дэх хамгийн хүчтэйд тооцогдож байгаа бөгөөд Перу зэрэг Номхон далайн эргийн улсуудад аадар бороо, үер, хөрсний гулсалтын давтамж эрс нэмэгджээ. Эрх баригчид эрсдэлтэй бүс нутгийн иргэдэд анхааруулга хүргэж, зарим замыг түр хаагаад байна.\n\nУрьдчилан сэргийлэх дэд бүтэц, эрт анхааруулах системийг сайжруулах шаардлага улам бүр нэмэгдэж байгаа талаар мэргэжилтнүүд онцолж байна.", "textEn": "A landslide triggered by heavy rain swept across a road in the Peruvian Andes, burying several vehicles and killing at least 23 people, international media reported. It is the second such disaster in the country within a week.\n\nRescue teams are working at the site and searches for missing people continue. Narrow mountain roads and unstable weather are hampering the operation.\n\nThis year's El Niño is considered among the strongest on record, sharply increasing heavy rain, flooding and landslides in Pacific coastal countries such as Peru. Authorities have issued warnings to residents of high-risk areas and temporarily closed some roads.\n\nSpecialists say the need to improve preventive infrastructure and early warning systems is becoming ever more pressing."}, {"id": 15, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Jessica%20Minh%20Anh%20at%20Runway%20on%20the%20Runway%20Fashion%20and%20Sustainability%20Show%202020.jpg?width=760", "title": "Холливудын домогт жүжигчин Клинт Иствуд 96 насандаа таалал төгслөө", "titleEn": "Hollywood titan Clint Eastwood dies at 96", "time": "6 цаг 30 мин", "timeEn": "6 hours 30 min", "text": "Холливудын домогт жүжигчин, найруулагч Клинт Иствуд 96 насандаа таалал төгссөн талаар олон улсын хэвлэлүүд мэдээллээ. Тэрбээр баруун нутгийн (вестерн) киноны төрлөөр дэлхий дахинд алдаршсан бөгөөд олон арван жилийн турш кино урлагийн нүүр царай байсаар ирсэн юм.\n\nИствуд жүжигчний замналаасаа гадна найруулагчийн хувьд ч өндөр үнэлгээ авч, түүний бүтээлүүд Оскарын шагналуудыг хүртэж байсан. Тэрбээр нас ахисан хойноо ч идэвхтэй ажиллаж, шинэ бүтээлүүдээ үзэгчдэд хүргэсээр байсан нь кино ертөнцөд ховор тохиолдол юм.\n\nТүүний бүтээсэн дүрүүд болон кинонууд нь үе үеийн үзэгчдийн сэтгэлд хоногшиж, Америкийн кино урлагийн түүхэнд тод байр суурь эзэлдэг. Соёл, урлагийн зүтгэлтнүүд түүний өв уламжлалыг хүндэтгэн дурсаж байна.\n\nИствудын нас барсан шалтгааны талаар дэлгэрэнгүй мэдээлэл хараахан зарлагдаагүй бөгөөд түүний гэр бүлээс албан ёсны мэдэгдэл гарахыг хэвлэлүүд хүлээж байна.", "textEn": "Hollywood actor and director Clint Eastwood has died at the age of 96, international media reported. He rose to worldwide fame through Western films and remained one of cinema's defining faces for decades.\n\nBeyond acting, Eastwood earned high acclaim as a director, and his films won Academy Awards. He kept working actively into old age, continuing to bring new films to audiences — a rarity in the film world.\n\nHis characters and films have left a lasting mark on generations of viewers and hold a prominent place in American cinema history. Figures from culture and the arts are paying tribute to his legacy.\n\nNo detailed information about the cause of death has yet been announced, and media are awaiting an official statement from his family."}, {"id": 16, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016%20Invictus%20Games%20Powerlifting%20160509-D-HU462-023.jpg?width=760", "title": "Э.Содномпилжээ пара пауэрлифтингийн дэлхийн аварга цолоо хоёр дахь удаагаа хүртлээ", "titleEn": "Sodnompiljee wins second para powerlifting world title", "time": "7 цаг", "timeEn": "7 hours", "text": "Монголын пара пауэрлифтингийн тамирчин Э.Содномпилжээ дэлхийн аварга шалгаруулах тэмцээнд түрүүлж, дэлхийн аварга цолоо хоёр дахь удаагаа хүртсэн талаар МОНЦАМЭ мэдээллээ. Тэрбээр жиндээ өрсөлдөгчдөө итгэл төгс ялсан байна.\n\nСодномпилжээ нь Монголын пара спортын тэргүүлэх тамирчдын нэг бөгөөд олон улсын тавцанд улсынхаа нэрийг удаа дараа өндөрт өргөж ирсэн. Түүний амжилт нь пара спортын хөгжилд чухал түлхэц болдог гэж салбарынхан үнэлдэг.\n\nПара пауэрлифтинг нь хөгжлийн бэрхшээлтэй тамирчдын хүч чадлыг сорьдог төрөл бөгөөд тамирчдаас өндөр сахилга бат, олон жилийн бэлтгэл шаарддаг. Монголын тамирчид энэ төрөлд сүүлийн жилүүдэд тогтвортой амжилт үзүүлж байгаа юм.\n\nТамирчны дараагийн зорилго нь ирэх томоохон тэмцээнүүдэд оролцож, амжилтаа бататгах явдал бөгөөд бэлтгэлээ үргэлжлүүлэн хийж байгаа талаар мэдээлж байна.", "textEn": "Mongolian para powerlifter E. Sodnompiljee has won the world championships, claiming his second world title, MONTSAME reported. He defeated his rivals in his weight class in convincing fashion.\n\nSodnompiljee is one of Mongolia's leading para athletes and has repeatedly raised the country's name on the international stage. Industry figures say his success gives an important boost to the development of para sport.\n\nPara powerlifting tests the strength of athletes with disabilities and demands high discipline and years of preparation. Mongolian athletes have achieved consistent results in the sport in recent years.\n\nThe athlete's next goal is to compete at upcoming major events and consolidate his success, and he continues his training, according to reports."}, {"id": 17, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gorkhi-Terelj%20National%20Park%2C%20Mongolia%20%28149196365%29.jpg?width=760", "title": "Берлинд «Чингис хаан ба монголчуудын ертөнц» тусгай үзэсгэлэн гарч байна", "titleEn": "Chinggis Khan exhibition runs in Berlin", "time": "8 цаг", "timeEn": "8 hours", "text": "Германы нийслэл Берлин хотын «Жеймс Симон» галерейд «Чингис хаан ба монголчуудын ертөнц» олон улсын тусгай үзэсгэлэн гарч байгаа талаар МОНЦАМЭ мэдээллээ. Үзэсгэлэн 2026 оны аравдугаар сарын 21-нээс 2027 оны дөрөвдүгээр сарын 18-ныг хүртэл үргэлжилнэ.\n\nҮзэсгэлэнд Монголын эзэнт гүрний үеийн түүх, соёлын өвийг харуулсан ховор нандин үзмэрүүд дэлгэгдсэн бөгөөд Европын үзэгчдэд монголчуудын түүх, нүүдлийн соёл иргэншлийг танилцуулах зорилготой юм.\n\nИйм хэмжээний үзэсгэлэн гадаадад гарах нь Монгол Улсын соёлын гадаад сурталчилгаанд чухал ач холбогдолтой бөгөөд хоёр орны соёлын хамтын ажиллагааг гүнзгийрүүлэхэд хувь нэмэр оруулдаг. Үзэсгэлэнг олон улсын музей, цуглуулагчдын хамтын ажиллагааны хүрээнд зохион байгуулжээ.\n\nМөн Улаанбаатарт Улсын Филармонийн «Snow Melody» шинэ жилийн концерт арванхоёрдугаар сарын 26-нд болох зэрэг баярын соёлын арга хэмжээнүүд үргэлжилж байна.", "textEn": "An international special exhibition, 'Chinggis Khan and the World of the Mongols', is on display at the James Simon Gallery in Berlin, MONTSAME reported. The exhibition runs from October 21, 2026 to April 18, 2027.\n\nIt presents rare artefacts reflecting the history and cultural heritage of the Mongol Empire period, introducing European audiences to Mongolian history and nomadic civilisation.\n\nAn exhibition of this scale abroad is significant for Mongolia's cultural promotion and contributes to deepening cultural cooperation between the two countries. It was organised with the participation of international museums and collectors.\n\nFestive cultural events also continue in Ulaanbaatar, including the State Philharmonic's 'Snow Melody' New Year concert scheduled for December 26."}, {"id": 18, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Circuit%20board%2C%201%2C%20Esbjerg.jpg?width=760", "title": "АНУ-ын Конгресс хиймэл оюуны чипийн экспортын хяналтыг чангатгасан хууль баталлаа", "titleEn": "US Congress passes bill tightening AI chip export controls", "time": "9 цаг", "timeEn": "9 hours", "text": "АНУ-ын Конгресс хиймэл оюуны чипийн экспортын хяналтыг чангатгах хуулийг баталсан талаар олон улсын хэвлэлүүд мэдээллээ. Хууль нь дэвшилтэт чипүүдийг тодорхой улсуудад нийлүүлэхэд тавигдах хязгаарлалтыг өргөжүүлж байгаа юм.\n\nХууль батлагдсаны дараа чипийн компаниудын хувьцаа унаж, технологийн салбарын индексүүд буурсан байна. Хөрөнгө оруулагчид хязгаарлалт нь томоохон үйлдвэрлэгчдийн орлогод нөлөөлнө гэж болгоомжилж байгаа юм.\n\nНөгөө талд 2027 онд АНУ-ын шүүхүүд Meta, Midjourney, Stability AI зэрэг компанийн эсрэг үүсгэсэн зохиогчийн эрхийн томоохон хэргүүдийг хэлэлцэхээр байгаа нь хиймэл оюуны салбарын эрх зүйн орчныг тодорхойлох чухал үйл явдал болно гэж үзэж байна.\n\nТехнологийн өрсөлдөөн, экспортын хяналт, зохиогчийн эрхийн маргаан зэрэг нь ирэх жилүүдэд хиймэл оюуны хөгжлийн чиг хандлагыг тодорхойлох гол хүчин зүйлсийн нэг байх төлөвтэй байна.", "textEn": "The US Congress has passed a bill tightening export controls on artificial intelligence chips, international media reported. The law expands restrictions on supplying advanced chips to certain countries.\n\nAfter the bill passed, chip company shares fell and technology indices declined. Investors are concerned the restrictions will affect the revenues of major manufacturers.\n\nMeanwhile, US courts are set in 2027 to hear major copyright cases against companies including Meta, Midjourney and Stability AI, which are expected to shape the legal environment of the AI industry.\n\nTechnology competition, export controls and copyright disputes are likely to remain among the key factors defining the direction of AI development in the coming years."}, {"id": 19, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Landscape%20with%20Clouds%20%2823155936319%29%20%283%29.jpg?width=760", "title": "Өмнөговьд уул уурхайн байгаль орчин, орон нутагт үзүүлэх нөлөөг хэлэлцлээ", "titleEn": "Mining impacts on environment and communities discussed in Umnugobi", "time": "10 цаг", "timeEn": "10 hours", "text": "Өмнөговь аймагт уул уурхайн үйл ажиллагааны байгаль орчин болон орон нутгийн иргэдэд үзүүлэх нөлөөллийн асуудлыг хэлэлцсэн талаар МОНЦАМЭ мэдээллээ. Хэлэлцүүлэгт орон нутгийн удирдлага, иргэдийн төлөөлөл, уул уурхайн компаниуд оролцжээ.\n\nГовь нутгийн усны нөөц хомс байдаг тул уурхайн ус ашиглалт, тоосжилт, бэлчээрийн доройтол зэрэг нь малчдын амьдралд шууд нөлөөлдөг гол асуудлууд юм. Иргэдийн зүгээс нөхөн сэргээлтийн ажлын чанар, ил тод мэдээлэл авах эрхийн талаар санал бодлоо илэрхийлсэн байна.\n\nТалууд уул уурхайн орлогыг орон нутгийн хөгжилд үр дүнтэй зарцуулах, байгаль орчны хяналтыг сайжруулах чиглэлээр хамтын ажиллагаагаа үргэлжлүүлэхээ илэрхийлжээ. Орон нутгийн хөгжлийн санд хуримтлагддаг хөрөнгийн зарцуулалтыг иргэдэд нээлттэй танилцуулах нь итгэлцлийг бэхжүүлдэг гэж оролцогчид онцолсон байна.\n\nХэлэлцүүлгээс гарсан саналуудыг нэгтгэн аймгийн түвшинд хэрэгжүүлэх арга хэмжээний төлөвлөгөөнд тусгахаар болсон байна.", "textEn": "The impacts of mining activity on the environment and local communities were discussed in Umnugobi aimag, MONTSAME reported. Local authorities, community representatives and mining companies took part.\n\nWater resources are scarce in the Gobi, so mine water use, dust and pasture degradation are key issues directly affecting herders' lives. Residents voiced views on the quality of rehabilitation work and their right to transparent information.\n\nThe sides expressed their intention to continue cooperation on spending mining revenues effectively on local development and improving environmental monitoring. Participants noted that openly presenting how Local Development Fund money is spent strengthens trust.\n\nProposals from the discussion will be consolidated and included in an action plan to be implemented at aimag level."}];

const RATES = {"date": "2026-12-24", "items": [{"code": "USD", "mnt": 3625.38, "chg": -1}, {"code": "EUR", "mnt": 3873.17, "chg": -1}, {"code": "JPY", "mnt": 22.41, "chg": 0}, {"code": "CNY", "mnt": 540.75, "chg": 1}, {"code": "KRW", "mnt": 2.72, "chg": 0}, {"code": "RUB", "mnt": 43.54, "chg": 0}, {"code": "GBP", "mnt": 4625.52, "chg": 0}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -23,
    "code": 3
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 6,
    "code": 53
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -1,
    "code": 1
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -3,
    "code": 3
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": 1,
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
