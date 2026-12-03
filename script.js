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

// ===== Бодит мэдээнүүд (2026-12-04) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "ulstur", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=1000", "text": "Ерөнхий сайд Н.Учрал төрийн өмчит 107 компанийн өмчлөл, бүтэц зохион байгуулалтыг шинэчлэх төлөвлөгөөг Улсын Их Хуралд өргөн барилаа. Энэ нь түүний арванхоёрдугаар сарын 1-нд өргөн барьсан төрийн өмчит компанийн талаар баримтлах өмчлөлийн бодлогын баримт бичгийн үргэлжлэл бөгөөд төрийн өмчийн компанийн засаглал, үр ашгийг дээшлүүлэх зорилготой юм.\nТөрийн өмчит компаниуд нь уул уурхай, эрчим хүч, тээвэр, дэд бүтэц зэрэг эдийн засгийн гол салбаруудад үйл ажиллагаа явуулдаг ч тэдгээрийн олонх нь алдагдалтай ажиллаж, удирдлагын томилгоо нь улс төрийн нөлөөнд автдаг гэсэн шүүмжлэл олон жил үргэлжилж ирсэн. Шинэ төлөвлөгөө нь эдгээр компанийг ангилж, заримыг нь хувьчлах, нэгтгэх, заримынх нь засаглалыг олон улсын жишигт нийцүүлэх чиглэлийг агуулж байгаа талаар мэдээлж байна.\nУИХ дахь хэлэлцүүлгийн үеэр гишүүд төрийн өмчийн компанийн ил тод байдал, аудит, удирдлагын хариуцлагын асуудлыг онцгой анхаарах шаардлагатайг хэлж байна. Өмчлөлийн бодлого батлагдвал 107 компанийн цаашдын хувь заяаг тодорхойлох эрх зүйн үндэс бүрдэх юм.\nЭнэ шинэчлэл нь Ерөнхийлөгчийн ээлжит бус сонгуулийн тов хэлэлцэгдэж буй энэ үед Засгийн газрын эдийн засгийн гол амлалтуудын нэг болж байна. Төлөвлөгөөг УИХ-ын холбогдох байнгын хороод хэлэлцэж эхлэх төлөвтэй байна.", "textEn": "Prime Minister N. Uchral has submitted to parliament a plan to restructure the ownership and organisation of 107 state-owned enterprises. It follows the state-owned company ownership policy document he submitted on December 1 and is aimed at improving the governance and efficiency of state-owned companies.\nState-owned companies operate in key sectors such as mining, energy, transport and infrastructure, yet many of them have long been criticised for running at a loss and for management appointments subject to political influence. The new plan is reported to classify the companies, privatising or merging some of them and bringing the governance of others into line with international practice.\nDuring the parliamentary debate, members have stressed that the transparency, auditing and accountability of state-owned companies need particular attention. If the ownership policy is adopted, it will create the legal basis for deciding the future of the 107 companies.\nThe reform is becoming one of the government's main economic pledges at a time when the date of the early presidential election is under discussion. The plan is expected to go before the relevant standing committees of parliament.", "time": "15 мин", "timeEn": "15 min", "title": "Ерөнхий сайд Н.Учрал төрийн өмчит 107 компанийг шинэчлэн зохион байгуулах төлөвлөгөөг УИХ-д өргөн барилаа", "titleEn": "PM Uchral submits plan to restructure 107 state-owned enterprises"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=760", "text": "Ардчилсан намын “4:11 мэдээллийн цаг” хэвлэлийн бага хурал арванхоёрдугаар сарын 3-нд болж, УИХ-ын гишүүн Н.Алтанхуяг, Л.Гантөмөр нар Ерөнхийлөгчийн тухай хуульд нэмэлт, өөрчлөлт оруулах хуулийн төслийн талаар мэдээлэл өглөө. Төслөөр Ерөнхийлөгч бүрэн эрх нь дуусгавар болсноос хойш багшлах, эрдэм шинжилгээ, судалгааны ажлаас бусад ажил, албан тушаал эрхлэхийг хориглохоор тусгажээ.\nЛ.Гантөмөр Ерөнхийлөгчид нэр дэвшигчид тодрохоос өмнө дүрмээ тодорхой болгохыг уриалж, Ерөнхийлөгч, Ерөнхий сайдын асуудлаар улс төрийн намууд хуваагдаж, хууль хяналтын байгууллагууд ч дагаж хуваагддаг байдлыг яаралтай таслан зогсоох санал гаргав.\nХуулийн төслийг УИХ-ын гишүүн Х.Тэмүүжин, Д.Энхтүвшин, А.Ариунзаяа нарын санаачилсан, 70 гишүүний гарын үсэгтэй Ерөнхийлөгчийн тухай хуулийн өөрчлөлтийн төсөлтэй хамт хэлэлцэх асуудал ч яригдаж байна. Тэрхүү төсөл нь амьд сэрүүн байгаа бүх Ерөнхийлөгч асан нарт ялгаваргүй үйлчилнэ гэж санаачлагчид нь мэдэгдсэн юм.\nЕрөнхийлөгчийн ээлжит бус сонгуулийн тов хоёрдугаар сарын 25-нд тогтоогдоод байгаа энэ үед Ерөнхийлөгчийн эрх хэмжээ, бүрэн эрхийн дараах хязгаарлалтын тухай маргаан улам ширүүсэх төлөвтэй байна.", "textEn": "At the Democratic Party's '4:11 briefing' on December 3, MPs N. Altankhuyag and L. Gantumur presented a bill amending the Law on the President. The draft would bar a president, after their term ends, from holding any job or post other than teaching and academic research.\nL. Gantumur called for the rules to be made clear before presidential candidates are named, proposing an urgent end to the pattern in which political parties split over the president and prime minister and law-enforcement bodies split along with them.\nThe bill may be debated alongside another amendment to the Law on the President initiated by MPs Kh. Temuujin, D. Enkhtuvshin and A. Ariunzaya and backed by 70 signatories. Its initiators have said it will apply to all living former presidents without distinction.\nWith the early presidential election now set for February 25, debate over presidential powers and post-term restrictions is expected to intensify.", "time": "30 мин", "timeEn": "30 min", "title": "Л.Гантөмөр: Ерөнхийлөгчид нэр дэвшигчид тодрохоос өмнө дүрмээ тодорхой болго", "titleEn": "L. Gantumur: Set the rules clear before presidential candidates are named"},
  {"cat": "ulstur", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Wheelchair%20users%20Wynnum%20Pier%20Wynnum%20P1400521.jpg?width=760", "text": "Улсын Их Хурлын чуулганы нэгдсэн хуралдаан арванхоёрдугаар сарын 3-ны 14:00 цагт хуралдаж, Саадгүй орчин, хүртээмжтэй үйлчилгээний тухай анхдагч хуулийн төслийг хэлэлцлээ. Төслийн санал хураалтыг маргааш явуулахаар болов.\nУИХ-ын гишүүн О.Саранчулуун хүртээмжтэй орчин гэдэг нь зөвхөн хөгжлийн бэрхшээлтэй иргэдэд зориулсан тусгай нөхцөл бус, хүн бүрийн амьдралын бүхий л үе шатанд тулгарч болох чадварын хязгаарлалтыг харгалзсан нийгмийн хөгжлийн суурь нөхцөл гэдгийг онцлов. Төсөлд барилга байгууламж, зам талбай, ногоон байгууламж, нийтийн тээвэр, мэдээлэл харилцааны үйлчилгээг хүн бүрд хүртээмжтэй болгох шаардлагыг тусгажээ.\nМөн төрийн болон хувийн хэвшлийн цахим үйлчилгээ, вэб сайт, хэвлэл мэдээлэл, сурах бичгийг хүртээмжтэй хэлбэрээр хүргэх, телевизийн мэдээг дохионы хэл, хадмал орчуулга, дуун тайлбартайгаар хүргэх зохицуулалтыг төсөлд оруулсан байна. Нэг байгууллагын цахим хаягийн хүртээмжийг сайжруулахад дунджаар 300 мянган төгрөгөөс эхлэх зардал гарах тооцоо гарчээ.\nХуралдааны үеэр Ерөнхийлөгчийн сонгуулийн товыг тогтоох тогтоолын төслийн эрх зүйн үндэслэлийг нягтлах шаардлагатай гэсэн байр суурийг зарим гишүүн илэрхийлсэн байна.", "textEn": "Parliament's plenary session met at 14:00 on December 3 to debate the first-ever bill on a barrier-free environment and accessible services. The vote on the bill will be held tomorrow.\nMP O. Saranchuluun stressed that an accessible environment is not a special condition only for persons with disabilities, but a basic condition of social development that takes into account the limitations anyone may face at any stage of life. The bill requires buildings, roads and public spaces, green areas, public transport and information and communication services to be accessible to everyone.\nIt also provides for state and private digital services, websites, media and textbooks to be delivered in accessible formats, and for television news to carry sign-language interpretation, subtitles and audio description. Improving the accessibility of one organisation's website is estimated to cost from around 300,000 tugriks.\nDuring the session, some members also said the legal basis of the resolution setting the presidential election date needs to be examined carefully.", "time": "45 мин", "timeEn": "45 min", "title": "Саадгүй орчин, хүртээмжтэй үйлчилгээний тухай хуулийн төслийн санал хураалт маргааш болно", "titleEn": "Vote on barrier-free environment and accessible services bill set for tomorrow"},
  {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Occupational%20therapy%20for%20drugs%20addicted%20in%20Rehabilitation%20Hospital%20Parus.jpg?width=760", "text": "Засгийн газар архи, согтууруулах ундаа, хар тамхи, мансууруулах бодис, сэтгэцэд нөлөөтэй эм бэлдмэл, дэлгэц болон цахим мөрийтэй тоглоомын донтолттой тэмцэх “Саруул Монгол” үндэсний хөтөлбөр хэрэгжүүлэхээр боллоо. Эрүүл мэндийн яам, Хууль зүй, дотоод хэргийн яам зэрэг байгууллагын төлөөлөл хэрэгжүүлэх арга хэмжээний төлөвлөгөөний төслийг Ерөнхий сайд Н.Учралд арванхоёрдугаар сарын 1-нд танилцуулсан юм.\nСогтууруулах ундааны хэрэглээнээс үүдэлтэй эрүүл мэнд, хөгжилд учирч буй сөрөг нөлөөлөл Монгол Улсад өндөр хэвээр байгаа нь хөтөлбөр хэрэгжүүлэх гол үндэслэл болж байна. МОНЦАМЭ агентлагийн мэдээлснээр Засгийн газар донтолттой тэмцэх үндэсний хөтөлбөрийг хэрэгжүүлэхээр шийдвэрлэсэн байна.\nТөлөвлөгөөний төсөл болон уулзалтаар гарсан саналыг Засгийн газрын хуралдаанаар хэлэлцүүлэн, шуурхай ажил хэрэг болгохыг Ерөнхий сайд үүрэг болголоо. Хөтөлбөр нь урьдчилан сэргийлэх, эмчилгээ, нөхөн сэргээлт болон олон нийтийн мэдлэг, хандлагыг өөрчлөх цогц арга хэмжээг хамарна.\nДонтолт нь зөвхөн хувь хүний бус, гэр бүл, нийгмийн асуудал болж байгаа тул төрийн байгууллагууд, иргэний нийгэм, хэвлэл мэдээллийн хамтын оролцоо чухал гэдгийг мэргэжилтнүүд онцолж байна.", "textEn": "The government will implement the 'Saruul Mongol' (Sober Mongolia) national programme to combat addiction to alcohol, narcotics and psychotropic substances, screens and online gambling. Representatives of the Ministry of Health, the Ministry of Justice and Home Affairs and other bodies presented the draft action plan to Prime Minister N. Uchral on December 1.\nThe high level of harm that alcohol use causes to health and development in Mongolia is the main reason for the programme. MONTSAME reports that the government has decided to implement a national programme to combat addiction.\nThe prime minister instructed that the draft plan and the proposals from the meeting be discussed at a cabinet meeting and put into practice without delay. The programme will cover prevention, treatment, rehabilitation and measures to change public knowledge and attitudes.\nExperts stress that addiction is not only an individual problem but a family and social one, so the joint involvement of state bodies, civil society and the media is essential.", "time": "1 цаг", "timeEn": "1 hour", "title": "Засгийн газар донтолттой тэмцэх “Саруул Монгол” үндэсний хөтөлбөр хэрэгжүүлнэ", "titleEn": "Government to implement 'Saruul Mongol' national programme to combat addiction"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Apartment%20building%20%287156075873%29.jpg?width=760", "text": "Засгийн газрын “100 мянган айлын орон сууц” үндэсний хөтөлбөрийн хүрээнд газраа чөлөөлж, орон сууцаар солих “Ногоон нуур-1008” төсөлд хамрагдсан иргэдийг орон сууцанд нь оруулах үйл ажиллагаа арванхоёрдугаар сарын 3-нд боллоо. Иргэд шинэ байрны түлхүүрээ гардан авч, өвлийн хүйтнээс өмнө шинэ гэртээ орох боломж бүрдлээ.\nТөсөл нь гэр хорооллын газрыг орон сууцаар солих замаар агаарын бохирдлыг бууруулах, иргэдийн амьдрах нөхцөлийг сайжруулах зорилготой. Багийн Засаг дарга нарын улсын зөвлөгөөн дээр Ерөнхий сайд Н.Учрал “50 мянган яндан буулгах, 100 мянган айлын орон сууц” хөтөлбөрийн хүрээнд энэ долоо хоногт анхны айлууд орон сууцандаа орно гэж мэдэгдсэн юм.\nШинэ орон сууцанд орсон айлууд төвлөрсөн дулаан, цэвэр, бохир усны шугамд холбогдсон, орчин үеийн тохилог орчинд амьдрах нөхцөл бүрдэж байна. Энэ нь утааг бууруулах урт хугацааны бодлогын бодит үр дүнгийн нэг гэж албаныхан үзэж байна.\nХөтөлбөрийн дараагийн ээлжийн барилга, хамрагдах иргэдийн бүртгэлийн талаарх мэдээллийг нийслэлээс удахгүй зарлах төлөвтэй байна.", "textEn": "Residents covered by the 'Nogoon Nuur-1008' project, who gave up their land in exchange for apartments under the government's '100,000 Homes' national programme, were handed their new homes on December 3. Families received their keys and can move into their new homes before the winter cold deepens.\nThe project aims to cut air pollution and improve living conditions by exchanging ger-district land for apartments. At the national meeting of bag governors, Prime Minister N. Uchral had said the first families under the '50,000 chimneys removed, 100,000 homes' programme would move in this week.\nThe new apartments are connected to central heating and clean and waste water systems, giving families a modern, comfortable living environment. Officials see this as one of the tangible results of the long-term policy to reduce smog.\nThe capital is expected to announce details soon about the next phase of construction and registration of residents to be covered.", "time": "1 цаг", "timeEn": "1 hour", "title": "“Ногоон нуур-1008” төслийн иргэд орон сууцныхаа түлхүүрийг гардан авлаа", "titleEn": "Residents receive keys under the 'Nogoon Nuur-1008' housing project"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Blizzard%20CYCB.jpg?width=760", "text": "Арванхоёрдугаар сарын 4-нөөс ихэнх нутгаар хүйтний эрч чангарахыг цаг уурын байгууллага мэдээллээ. Арванхоёрдугаар сарын 3-нд нутгийн хойд хэсгээр, 4-нд нутгийн баруун хагаст, 5-нд нутгийн зүүн хагаст цас орж, цасан шуурга шуурна.\nСалхи ихэнх нутгаар секундэд 6-11 метр, говь, тал, хээрийн нутгаар секундэд 12-14 метр хүрч ширүүснэ. Шөнөдөө Дархадын хотгор, Завхан, Заг, Байдраг голын эхээр 30-35 хэм, Алтай, Хангай, Хөвсгөл, Хэнтийн уулархаг нутаг, Идэр, Тэс, Туул, Тэрэлж голын хөндийгөөр 23-28 хэм, бусад нутгаар 16-21 хэм хүйтэн байна. Өдөртөө уулархаг нутгаар 16-21 хэм, бусад нутгаар 8-13 хэм хүйтэн байх төлөвтэй байна.\nУлаанбаатар хот орчимд арванхоёрдугаар сарын 3, 5-нд цас орж, явган шуурга шуурна. Салхи ихэнх хугацаанд секундэд 5-10 метр, 3, 5-нд секундэд 12-14 метр хүрч ширүүснэ. Нийслэлд шөнөдөө 17-22 хэм, өдөртөө 8-13 хэм хүйтэн байна.\nМалчид, тээвэрчид, иргэд хол замд гарахаасаа өмнө цаг агаарын мэдээ, сэрэмжлүүлгийг тогтмол авч, дулаан хувцас, түлш, хүнсээ базаахыг мэргэжилтнүүд зөвлөж байна.", "textEn": "The cold will intensify across most of the country from December 4, the meteorological agency said. Snow and blizzards are expected in the north on December 3, in the western half on the 4th and in the eastern half on the 5th.\nWind will reach 6-11 metres per second in most areas and 12-14 metres per second in the Gobi and steppe. At night, temperatures will fall to minus 30-35 degrees in the Darkhad valley and at the sources of the Zavkhan, Zag and Baidrag rivers, minus 23-28 in the Altai, Khangai, Khuvsgul and Khentii mountains and the Ider, Tes, Tuul and Terelj valleys, and minus 16-21 elsewhere. Daytime temperatures will be minus 16-21 in mountain areas and minus 8-13 elsewhere.\nAround Ulaanbaatar, snow and ground blizzards are expected on December 3 and 5, with wind strengthening to 12-14 metres per second on those days. In the capital, night temperatures will be minus 17-22 and daytime minus 8-13 degrees.\nExperts advise herders, drivers and residents to check weather forecasts and warnings regularly before long journeys and to prepare warm clothing, fuel and food.", "time": "1 цаг", "timeEn": "1 hour", "title": "Өнөөдрөөс ихэнх нутгаар хүйтний эрч чангарч, зарим газраар цасан шуурга шуурна", "titleEn": "Cold intensifies across most of the country from today, with blizzards in places"},
  {"cat": "edzasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2007.JPG?width=760", "text": "УИХ-ын Өргөдлийн болон Эдийн засгийн байнгын хороодын хамтарсан хуралдаанаар Оюу толгойн ногдол ашиг болох 3 их наяд төгрөгийг иргэн бүрд дансаар нь шилжүүлэн өгөх тухай нийтийн өргөдлийг судалж, хуулийн төсөл санаачлах боломжийг хэлэлцлээ. Ажлын хэсэг арваннэгдүгээр сарын 25-нд хоёр удаа уулзсан бөгөөд ондоо багтаан уулзалтаа дуусгах төлөвлөгөөтэй ажиллаж байна.\nУИХ-ын гишүүн Б.Жавхлан Оюу толгой төсөл хэрэгжээд 17 дахь жилдээ орж байгаа ч иргэд нэг ч удаа ногдол ашиг хүртээгүйг онцолж, ногдол ашгийг үтэр түргэн, бэлэн мөнгөөр хуваарилах хэрэгтэй гэж мэдэгдэв. Тэрбээр ногдол ашгийг бэлнээр нь өгч, эдийн засгийн сөрөг үр дагаврыг саармагжуулах ажлыг Засгийн газар хийх ёстой гэсэн байр суурь илэрхийлэв.\nХарин Монголбанкны судалгаагаар 3 их наядыг тараах нь инфляцыг 1.8 хувиар өсгөх тооцоо гарсан байна. Ногдол ашгийн хэмжээ нь татвар, хураамжаас тусдаа дүн бөгөөд хөрөнгө оруулагч тал 2027 онд төлөхөөр хэлэлцээ үргэлжилж байгаа юм. Төслийн анхны санхүүгийн загвараар ногдол ашиг 2039 онд хуваарилагдах байсан нь хэлэлцээрийн дүнд наашилсан байна.\nМөнгийг Цагаан сарын өмнө тараах эсэх нь одоогоор тодорхойгүй хэвээр байгаа бөгөөд гишүүд энэ асуудлаар саналаа нэгтгээгүй байна.", "textEn": "A joint meeting of parliament's Petitions and Economic standing committees discussed the public petition to transfer Oyu Tolgoi's 3 trillion tugriks in dividends to every citizen's account and the possibility of initiating a bill. The working group met twice on November 25 and plans to finish its meetings within the year.\nMP B. Javkhlan noted that the Oyu Tolgoi project is in its 17th year yet citizens have never received a dividend, and said the dividend should be distributed as soon as possible, in cash. He argued that the dividend should be paid properly in cash and that the government should do the work of neutralising any negative economic consequences.\nA Bank of Mongolia study, however, estimates that distributing 3 trillion tugriks would raise inflation by 1.8 percent. The dividend is separate from taxes and fees, and talks continue on the investor side paying it in 2027. Under the project's original financial model, dividends would have been paid in 2039; negotiations have brought that forward.\nWhether the money will be distributed before Tsagaan Sar remains unclear, and members have not yet unified their positions.", "time": "2 цаг", "timeEn": "2 hours", "title": "Б.Жавхлан: Оюу толгойн ногдол ашгийг иргэддээ бэлнээр олгох хэрэгтэй", "titleEn": "B. Javkhlan: Oyu Tolgoi dividends should be paid to citizens in cash"},
  {"cat": "edzasag", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Petrol%20pump%20mp3h0354.jpg?width=760", "text": "Монголбанк болон Санхүүгийн зохицуулах хороо активын ангиллын журмаа шинэчилж, хөдөлмөрийн хөлсний доод хэмжээг хоёр дахин нэмэгдүүлсэнтэй тэнцэх буюу 1.5 сая төгрөг хүртэлх хугацаа хэтэрсэн зээлээ бүрэн төлсөн зээлдэгчид зээлийн ангиллаа хэвийн болгох боломжтой боллоо.\nШинэ зохицуулалт нь санхүүгийн хүндрэлээс болж зээл нь хугацаа хэтэрсэн ч өрөө бүрэн барагдуулсан иргэдийг дэмжих зорилготой. Өмнө нь хугацаа хэтэрсэн түүх нь иргэдийг урт хугацаанд дахин зээл авах боломжгүй болгодог байсан юм.\nЭдийн засагчид энэ алхам нь өрхийн санхүүгийн идэвхийг сэргээхэд эерэг нөлөөтэй ч зээлийн сахилга батыг сулруулахгүй байх нь чухал гэж үзэж байна. Банк, санхүүгийн байгууллагууд шинэ журмыг хэрэгжүүлж эхэлжээ.\nИргэд өөрийн зээлийн ангиллын талаарх мэдээллийг зээл авсан байгууллагаасаа болон зээлийн мэдээллийн сангаас тодруулах боломжтой.", "textEn": "The Bank of Mongolia and the Financial Regulatory Commission have revised their asset classification rules so that borrowers who fully repay overdue loans of up to 1.5 million tugriks — twice the minimum wage — can have their credit classification restored to normal.\nThe new rule is aimed at supporting people whose loans became overdue because of financial difficulty but who have now settled their debts in full. Previously, a record of overdue debt could leave people unable to borrow again for a long time.\nEconomists say the step should help revive household financial activity, but stress that it is important not to weaken credit discipline. Banks and financial institutions have begun applying the new rules.\nCitizens can check their credit classification with the institution they borrowed from and through the credit information database.", "time": "2 цаг", "timeEn": "2 hours", "title": "Хугацаа хэтэрсэн зээлээ бүрэн төлсөн иргэдийн зээлийн ангилал хэвийн болно", "titleEn": "Borrowers who fully repay overdue loans can regain normal credit status"},
  {"cat": "edzasag", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/UB%20Suburbs%20%283692772519%29.jpg?width=760", "text": "Улаанбаатар хот 2027 онд авто замын дэд бүтцэд 352.8 тэрбум төгрөг зарцуулахаар төлөвлөжээ. Энэ тухай МОНЦАМЭ агентлаг мэдээлсэн бөгөөд хөрөнгө нь замын засвар, шинэчлэл, өргөтгөлийн ажилд чиглэх юм.\nНийслэлийн авто замын ачаалал жилээс жилд нэмэгдэж, түгжрэл нь иргэдийн өдөр тутмын амьдрал, эдийн засгийн идэвхэд сөргөөр нөлөөлж байгаа. Замын санхүүжилтийг нэмэгдүүлэх нь түгжрэлийг бууруулах, замын чанарыг сайжруулах бодлогын нэг хэсэг болж байна.\nМөн нийслэл ирэх онд нийтийн тээвэрт 463.9 тэрбум төгрөг зарцуулж, 156 шинэ автобус худалдаж авахаар төсөвлөсөн талаар хотын дарга өмнө нь мэдэгдсэн. Автобусны үйлчилгээний үнэ ирэх онд нэмэгдэхгүй гэж тэрбээр хэлсэн юм.\nЗам, тээврийн хөрөнгө оруулалт нь хотын 2027 оны төсвийн гол чиглэлүүдийн нэг болж байгаа бөгөөд ажлын гүйцэтгэл, тендерийн ил тод байдлыг иргэд анхааралтай ажиглаж байна.", "textEn": "Ulaanbaatar plans to spend 352.8 billion tugriks on road infrastructure in 2027, MONTSAME reports. The funding will go to road repair, renewal and expansion works.\nTraffic loads in the capital grow every year, and congestion harms residents' daily lives and economic activity. Increasing road funding is part of the policy to reduce congestion and improve road quality.\nThe mayor has also said the capital has budgeted 463.9 billion tugriks for public transport next year and will buy 156 new buses. He said bus fares will not rise next year.\nRoad and transport investment is one of the main directions of the city's 2027 budget, and residents are watching the quality of the work and the transparency of tenders closely.", "time": "2 цаг", "timeEn": "2 hours", "title": "Улаанбаатар 2027 онд авто замын дэд бүтцэд 352.8 тэрбум төгрөг зарцуулна", "titleEn": "Ulaanbaatar to allocate MNT 352.8 billion for road infrastructure in 2027"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Beijing%20China%20Tiananmen-Square-01.jpg?width=760", "text": "БНАСАУ-ын удирдагч Ким Жон Уны БНХАУ-д хийж буй төрийн айлчлал өндөрлөх шатандаа орлоо. Ким Жон Ун Ши Жиньпиний урилгаар Бээжинд хүрэлцэн ирсэн бөгөөд энэ нь түүний анхны төрийн айлчлал, БНАСАУ-ын удирдагчийн 1982 онд Ким Ир Сен айлчилснаас хойших анхны төрийн айлчлал юм.\nШи Жиньпин Ким Жон Унд Хятадын “бат бөх дэмжлэг”-ийг амлаж, хоёр улс харилцаагаа улам нягтруулахаар тохиролцлоо. Ким Жон Ун арваннэгдүгээр сарын 30-нд Пхеньянаас тусгай галт тэргээр хөдөлж, арванхоёрдугаар сарын 1-ний үүрээр Дандунаар дамжин Бээжинд хүрсэн юм. Айлчлалын үеэр угтах ёслол, хэлэлцээ, хүлээн авалт зохион байгуулагдлаа.\nХэлэлцээний гол сэдэв нь эдийн засгийн хамтын ажиллагааг өргөжүүлэх, АНУ-тай хийх яриа хэлэлцээний өмнө байр сууриа уялдуулах явдал гэж ажиглагчид үзэж байна. Айлчлал нь АНУ, Хятад, Оросын гурван талт дээд хэмжээний уулзалтын дараа, арванхоёрдугаар сарын дунд Майамид болох “Их 20”-ийн уулзалтын өмнө болж байгаа нь онцгой анхаарал татаж байна.\nЭнэ жил БНАСАУ, БНХАУ-ын найрамдлын гэрээний 65 жилийн ой тохиож байгаа юм.", "textEn": "North Korean leader Kim Jong Un's state visit to China is nearing its close. Kim came to Beijing at the invitation of President Xi Jinping; it is his first state visit and the first state visit by a North Korean leader since Kim Il Sung visited in 1982.\nXi Jinping pledged China's 'steadfast support' to Kim, and the two countries agreed to tighten their ties. Kim left Pyongyang by special train on November 30 and reached Beijing early on December 1 via Dandong. A welcome ceremony, talks and a banquet were held during the visit.\nObservers say the main topics were expanding economic cooperation and coordinating positions ahead of talks with the United States. The visit comes after a trilateral summit of the United States, China and Russia and ahead of the G20 summit in Miami in mid-December, drawing particular attention.\nThis year also marks the 65th anniversary of the North Korea-China friendship treaty.", "time": "3 цаг", "timeEn": "3 hours", "title": "Ши Жиньпин Ким Жон Унд Хятадын “бат бөх дэмжлэг”-ийг амласан айлчлал өндөрлөх шатандаа орлоо", "titleEn": "Xi's pledge of 'steadfast support' to Kim Jong Un as state visit nears its close"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kyiv%20skyline%20%2815688086793%29.jpg?width=760", "text": "Орос улс Украин руу гурав дахь өдрөө дараалан агаарын довтолгоо хийж, нийслэл Киевт дөрвөн хүн амиа алдсан гэж Украины албаныхан мэдээллээ. Сүүлийн довтолгоо нь өмнөх өдөр нь Оросын цохилтоор хоёр арав гаруй энгийн иргэн амиа алдсаны дараа болсон байна.\nДовтолгооны улмаас Киев дэх Британийн элчин сайдын өргөө гэмтсэн талаар өмнө нь мэдээлж байсан. Эрчим хүчний дэд бүтэц нь дайны гол бай болж, өвлийн хүйтэнд сая сая иргэнийг цахилгаан, дулаангүй болгох эрсдэл үүсгэж байна гэж Киев үзэж байна.\nОрос-Украины дайн 2022 оны хоёрдугаар сараас хойш үргэлжилж байгаа бөгөөд хоёр тал дипломат шийдэлд хүрэх оролдлогын зэрэгцээ фронтын шугам дээр ширүүн тулалдаж байна. Орос улс атомын цахилгаан станцын эрчим хүчний шугамыг засахын тулд орон нутгийн хэмжээнд гал зогсоох талаар ярилцаж байгаа гэж мэдээлж байна.\nОлон улсын хамтын нийгэмлэг дайныг зогсоох, энхийн хэлэлцээг сэргээх хүчин чармайлтаа үргэлжлүүлж байна.", "textEn": "Russia has launched aerial attacks on Ukraine for a third consecutive day, killing four people in Kyiv, Ukrainian officials said. The latest strikes came a day after Russian attacks killed more than two dozen civilians.\nThe residence of the British ambassador in Kyiv was earlier reported damaged in the attacks. Kyiv says energy infrastructure has become a main target of the war, risking leaving millions of people without electricity and heating in the winter cold.\nThe Russia-Ukraine war has continued since February 2022, with both sides fighting fiercely on the front line while diplomatic efforts to reach a settlement continue. Russia is reported to be discussing a local ceasefire to repair a power line at a nuclear power plant.\nThe international community is continuing its efforts to stop the war and revive peace talks.", "time": "3 цаг", "timeEn": "3 hours", "title": "Оросын довтолгоо гурав дахь өдрөө үргэлжилж, Киевт дөрвөн хүн амиа алдлаа", "titleEn": "Russian attacks continue for a third day, killing four in Kyiv"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sansad%20Bhavan%2C%20Delhi%2C%20BNK.jpg?width=760", "text": "Энэтхэгийн парламентын хоёр танхим тойрог хуваарилалт болон эмэгтэйчүүдийн төлөөлөлтэй холбоотой гурван хуулийн төслийг баталлаа. Дээд танхим Ражя Сабха арванхоёрдугаар сарын 3-нд хуулиудыг баталснаар төслүүд эцсийн шатаа давлаа.\nХуулиудад доод танхим Лок Сабхагийн суудлын тоог 790-өөс 850 болгож нэмэгдүүлэх, эмэгтэйчүүдэд 33 хувийн квот олгох зохицуулалт орсон. Доод танхимд төслийн төлөө 363 гишүүн санал өгч, 166 гишүүн эсрэг санал өгсөн байна. Ерөнхий сайд Нарендра Моди бүх намуудад хандан төслүүдийг санал нэгтэй батлахыг уриалж, үүнийг эмэгтэйчүүдэд зохих улс төрийн төлөөлөл олгох боломж гэж нэрлэсэн юм.\nХарин сөрөг хүчний удирдагч Малликаржун Харге 850 суудалтай болох төлөвлөгөөг “саналын хулгай” гэж нэрлэн шүүмжилж, Дотоод хэргийн сайд Амит Шах сөрөг хүчний Конгресс намыг “эмэгтэйчүүдийн эсрэг” гэж буруутгасан байна.\nХууль хэрэгжиж эхэлбэл Энэтхэгийн хууль тогтоох байгууллагууд дахь эмэгтэйчүүдийн төлөөлөл эрс нэмэгдэх төлөвтэй байна.", "textEn": "Both houses of India's parliament have passed three bills linked to delimitation and women's reservation. The upper house, the Rajya Sabha, cleared the legislation on December 3, completing its passage.\nThe bills raise the number of seats in the lower house, the Lok Sabha, from 790 to 850 and grant women a 33 percent quota. In the lower house, 363 members voted in favour and 166 against. Prime Minister Narendra Modi appealed to all parties to pass the bills unanimously, calling it an opportunity to ensure women get their due political representation.\nOpposition leader Mallikarjun Kharge, however, criticised the 850-seat plan as 'vote theft', while Home Minister Amit Shah accused the opposition Congress party of being 'anti-women' over its opposition to the quota bill.\nOnce implemented, the laws are expected to sharply increase women's representation in India's legislatures.", "time": "4 цаг", "timeEn": "4 hours", "title": "Энэтхэгийн парламент эмэгтэйчүүдийн квотын гурван хуулийг эцэслэн баталлаа", "titleEn": "Indian parliament gives final passage to three women's reservation bills"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Al%20Barari%2C%20Khartoum%2C%20Sudan%20-%20panoramio.jpg?width=760", "text": "Арабын Нэгдсэн Эмират улс Суданы мөргөлдөөнийг зохицуулахаар ажиллаж буй олон улсын “Дөрвөл” бүлгээс гарч буйгаа зарлалаа. Тус улс энх тайванд хүрэх арга барилын талаарх санал зөрөлдөөнийг шалтгаан болгожээ.\nСуданы мөргөлдөөн нь сая сая хүнийг орон гэрээсээ дүрвэхэд хүргэж, бүс нутгийн хүмүүнлэгийн хямралыг гүнзгийрүүлсээр байна. Олон улсын зуучлалын бүтэц өөрчлөгдөж байгаа нь энхийн үйл явцад хэрхэн нөлөөлөх нь анхаарал татаж байна.\nҮүний зэрэгцээ НҮБ-ын Ерөнхий нарийн бичгийн дарга Антониу Гутерриш Африкийн эвэрт өлсгөлөн, хоол тэжээлийн дутагдлын эрсдэл нэмэгдэж байгаатай холбогдуулан 2.8 тэрбум ам.долларын тусламж уриаллаа. Ган, мөргөлдөөн, эдийн засгийн хямрал нь бүс нутгийн хүнсний аюулгүй байдлыг доройтуулж байна.\nТусламжийн байгууллагууд санхүүжилт цаг алдалгүй ирэхгүй бол хүмүүнлэгийн нөхцөл байдал улам хүндрэх болно гэж анхааруулж байна.", "textEn": "The United Arab Emirates has announced its withdrawal from the international 'Quad' grouping working on the Sudan conflict, citing differences over the approach to achieving peace.\nSudan's conflict has driven millions of people from their homes and continues to deepen the region's humanitarian crisis. How the change in the international mediation structure will affect the peace process is drawing attention.\nAt the same time, UN Secretary-General António Guterres has appealed for $2.8 billion in assistance to tackle the growing risk of famine and malnutrition in the Horn of Africa. Drought, conflict and economic crisis are worsening food security in the region.\nAid agencies warn that without funding arriving in time, the humanitarian situation will become still more severe.", "time": "4 цаг", "timeEn": "4 hours", "title": "АНЭУ Суданы асуудлаарх “Дөрвөл” бүлгээс гарч, НҮБ Африкийн өлсгөлөнд 2.8 тэрбум доллар уриаллаа", "titleEn": "UAE quits Sudan Quad as UN appeals for $2.8 billion to fight hunger in Africa"},
  {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Flood%20in%20River%20Bagmati.jpg?width=760", "text": "Балба улс наймдугаар сард Тришули-Бхотекоши голын сав газарт болсон гэнэтийн үерийн үеэр сураггүй болсон 3,915 хүнийг, түүний дотор Энэтхэгийн 213 иргэнийг албан ёсоор нас барсанд тооцлоо. Энэ тухай тус улсын гамшгийн удирдлагын байгууллага мэдээлсэн байна.\nҮер нь уулархаг нутгийн голуудын ус огцом нэмэгдэж, зам, гүүр, суурин газруудад ихээхэн хохирол учруулсан юм. Сураггүй болсон хүмүүсийг эрэн хайх ажиллагаа сар гаруй үргэлжилсэн ч олонхыг нь олоогүй байна.\nАлбан ёсны шийдвэр нь хохирогчдын гэр бүлд нөхөн олговор, эрх зүйн асуудлаа шийдвэрлэх боломж олгох ач холбогдолтой. Гэвч гэр бүлүүдийн хувьд энэ нь хүнд хэцүү мэдээ хэвээр байна.\nУур амьсгалын өөрчлөлтөөс үүдэлтэй хэт хур тунадас, гэнэтийн үер Гималайн бүс нутагт улам ойр ойрхон тохиолдох болсон нь гамшгаас хамгаалах бэлтгэлийг сайжруулах шаардлагыг нэмэгдүүлж байна.", "textEn": "Nepal has officially declared dead 3,915 people, including 213 Indian nationals, who went missing in devastating flash floods in the Trishuli-Bhotekoshi river system in August, the country's disaster authority said.\nThe floods sent mountain rivers surging and caused extensive damage to roads, bridges and settlements. Search operations for the missing continued for more than a month, but most were never found.\nThe official declaration matters because it allows victims' families to resolve compensation and legal matters. For the families, however, it remains painful news.\nExtreme rainfall and flash floods driven by climate change have become more frequent in the Himalayan region, increasing the need to improve disaster preparedness.", "time": "5 цаг", "timeEn": "5 hours", "title": "Балба улс наймдугаар сарын үерт сураггүй болсон 3,915 хүнийг нас барсанд тооцлоо", "titleEn": "Nepal declares 3,915 people missing in August floods dead"},
  {"cat": "tech", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Artificial%20Intelligence%2C%20AI.jpg?width=760", "text": "НАСА-гийн судлаачид дэлхийн нам орбитын хиймэл дагуулуудын гэрэл сансрын дурангуудын зургийг улам ихээр гажуудуулж байгааг бүртгэжээ. Зарим тойрог замын ажиглалтын дурангийн зургийн 96 хүртэлх хувь нь хиймэл дагуулын гэрлийн нөлөөнд өртөж болзошгүй байна.\nХиймэл дагуулын тоо сүүлийн жилүүдэд огцом нэмэгдэж, харилцаа холбоо, интернэтийн сүлжээний олон мянган аппарат дэлхийг тойрон эргэх болсон. Тэдгээрийн нарны гэрлийг ойлгох гадаргуу нь одон орон судлаачдын урт хугацааны экспозицтой зургуудад тод зураас үлдээдэг.\nЭнэ нь зөвхөн гоо зүйн асуудал бус, шинжлэх ухааны хэмжилтийн нарийвчлалд нөлөөлж, ховор үзэгдлийг бүртгэх боломжийг бууруулдаг гэж судлаачид анхааруулж байна. Сансрын ажиглалтын төвүүд хиймэл дагуулын операторуудтай хамтран гэрлийн бохирдлыг бууруулах арга замыг хайж байна.\nОдон орон судлалын нийгэмлэг хиймэл дагуулын тод байдлыг хязгаарлах, тойрог замын зохицуулалтыг сайжруулах шаардлагатай гэж үзэж байгаа бөгөөд асуудал цаашид улам хурцдах төлөвтэй байна.", "textEn": "NASA researchers have recorded that light from satellites in low Earth orbit is increasingly distorting images from space telescopes. Up to 96 percent of images from some orbital observatories can be affected by satellite light.\nThe number of satellites has grown sharply in recent years, with many thousands of communications and internet spacecraft now circling the Earth. Their sun-reflecting surfaces leave bright trails in astronomers' long-exposure images.\nResearchers warn that this is not only an aesthetic problem: it affects the accuracy of scientific measurements and reduces the chance of recording rare phenomena. Space observatories are working with satellite operators to find ways to reduce the light pollution.\nThe astronomy community says the brightness of satellites needs to be limited and orbital coordination improved, and the problem is expected to become more acute.", "time": "5 цаг", "timeEn": "5 hours", "title": "НАСА: Хиймэл дагуулын гэрлийн бохирдол сансрын дурангийн зургийн 96 хүртэлх хувийг гажуудуулж байна", "titleEn": "NASA: Satellite light pollution distorts up to 96% of some space telescope images"},
  {"cat": "sport", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016%20Invictus%20Games%20Powerlifting%20160509-D-HU462-023.jpg?width=760", "text": "Монгол Улсын Хөдөлмөрийн баатар, гавьяат тамирчин Э.Содномпилжээ пара пауэрлифтингийн дэлхийн аварга шалгаруулах тэмцээнд түрүүлж, дэлхийн аварга цолоо хоёр дахь удаагаа хүртлээ гэж МОНЦАМЭ агентлаг мэдээллээ.\nЭ.Содномпилжээ нь Рио-2016 паралимпын хүрэл медальт, дэлхийн аварга, Гиннесийн дээд амжилтын эзэн бөгөөд түүний 2019 онд Нур-Султанд 247 кг өргөсөн амжилт нь Гиннесийн номонд бүртгэгдсэн юм. Тэрбээр аравдугаар сард Нагояд болсон Азийн пара наадамд эрэгтэйчүүдийн 107 кг-д 246 кг өргөж, хоёр дахь удаагаа Азийн пара наадмын аварга болсон билээ.\nЭнэ удаагийн дэлхийн аварга цол нь түүний олон жилийн тууштай бэлтгэл, Монголын пара спортын хөгжлийн үр дүн гэж спортын хүрээнийхэн үнэлж байна. Монголын баг Азийн пара наадмаас нийт 10 медаль хүртэж, түүхэн амжилт үзүүлсэн юм.\nЭ.Содномпилжээгийн амжилт нь пара спортыг сонирхох залуу тамирчдад урам зориг өгч, хөгжлийн бэрхшээлтэй тамирчдын боломжийг олон нийтэд харуулсан үйл явдал боллоо.", "textEn": "Mongolia's Hero of Labour and Honoured Athlete E. Sodnompiljee has won the World Para Powerlifting Championships, claiming his second world title, MONTSAME reports.\nSodnompiljee is a Rio 2016 Paralympic bronze medallist, a world champion and a Guinness World Records holder; his lift of 247 kg in Nur-Sultan in 2019 was entered in the Guinness book. In October, at the Asian Para Games in Nagoya, he lifted 246 kg in the men's 107 kg category to become Asian Para Games champion for a second time.\nThe sporting community sees this world title as the result of his many years of dedicated training and of the development of Mongolian para sport. Mongolia's team won a record 10 medals at the Asian Para Games.\nSodnompiljee's success inspires young athletes interested in para sport and shows the public what athletes with disabilities can achieve.", "time": "6 цаг", "timeEn": "6 hours", "title": "Э.Содномпилжээ пара пауэрлифтингийн дэлхийн аварга цолоо хоёр дахь удаагаа хүртлээ", "titleEn": "Sodnompiljee wins his second para powerlifting world title"},
  {"cat": "sport", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Department%20of%20Defense%20Warrior%20Games%20Powerlifting%20%284454311%29.jpg?width=760", "text": "Монголын пауэрлифтингийн тамирчин Б.Одон Улаанбаатар хотноо зохион байгуулагдаж буй Азийн нээлттэй болон мастерс ангиллын тоноглолтой пауэрлифтингийн аварга шалгаруулах тэмцээний хоёр дахь өдөр түрүүлж, тивийн аварга цолоо гурав дахь удаагаа хүртлээ гэж МОНЦАМЭ мэдээллээ.\nТэмцээн нь Азийн олон орны тамирчдыг Улаанбаатарт цуглуулж, пауэрлифтингийн спортын хөгжлийг харуулсан арга хэмжээ болж байна. Тамирчид суулт, шахалт, таталтын нийлбэр дүнгээр өрсөлддөг.\nБ.Одoнгийн гурав дахь тивийн цол нь Монголын хүчний спортын тамирчдын бэлтгэлийн түвшин өсөж буйн илрэл гэж холбооныхон үнэлж байна. Тэмцээн цаашид үргэлжилж, бусад жин, ангиллын аваргууд тодорно.\nГэрийн дэвжээн дээрээ амжилт гаргах нь тамирчдын хувьд онцгой ач холбогдолтой бөгөөд үзэгч, дэмжигчдийн дэмжлэг ч их байлаа.", "textEn": "Mongolian powerlifter Odon Bayaraa won on the second day of the Asian Open and Masters Equipped Powerlifting Championships, currently underway in Ulaanbaatar, claiming his third continental title, MONTSAME reports.\nThe championships have brought athletes from many Asian countries to Ulaanbaatar and showcase the development of powerlifting. Athletes compete on the combined total of squat, bench press and deadlift.\nThe federation says Odon's third continental title shows the rising standard of preparation among Mongolia's strength athletes. The championships continue, with champions in other weight and age categories still to be decided.\nSucceeding on home soil carries special meaning for the athletes, and the support of spectators and fans has been strong.", "time": "6 цаг", "timeEn": "6 hours", "title": "Тамирчин Б.Одoн пауэрлифтингийн Азийн аварга болж, гурав дахь удаагаа тивийн цол хүртлээ", "titleEn": "Powerlifter Odon Bayaraa crowned Asian champion for a third time"},
  {"cat": "soyol", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Christopher%20Le%20Brun%20works%20at%20his%20solo%20exhibition%20%22New%20Painting%22%20at%20Lisson%20Gallery%2C%202018.jpg?width=760", "text": "Олны нэрлэж заншсанаар “Зулын 25” буюу Богд Зонховын их дүйчэн өдөр арванхоёрдугаар сарын 3-нд тохиолоо. Дүйчэн гэдэг нь сайн цаг гэсэн утгатай бөгөөд бурхны шашинтнуудын онцгой тэмдэглэлт өдрүүдийг ийнхүү нэрийддэг. Монгол Улсад жилд зургаан их дүйчэн өдрийг тэмдэглэдэг.\nЗургаан дүйчэн өдрийн дөрөв нь Бурхан багшийн амьдрал, сургаалтай холбоотой бол хоёр нь монголчуудын үүх түүх, өв соёлтой салшгүй холбоотой аж. Богд Зонхов нь судар, тарнийн ёсыг ойлгомжтойгоор нэгтгэж өгсөн их лам бөгөөд билиг оюуны бэлгэ тэмдэг Манзушир бурхны хувилгаан хэмээн алдаршсан юм.\nЭнэ өдөр зул өргөхийг эрхэмлэж, буян үйлдэхэд зориулдаг уламжлалтай. Зулын гэрэл нь мунхгийн харанхуйг арилгах бэлгэдэл болдог. Монголын бурхны шашны их сургуулийн багш, доктор Б.Жамбал “Зулын 25” бол сайн сайхны төлөө зул өргөж, буян үйлдэхэд шамддаг чухал өдөр гэж тайлбарлалаа.\nБусад дүйчэн өдрүүдэд Бурхан багшийн их дүйчэн, эцэг эхийн ачийг санах дүйчэн, Цагаан сар, Чойнхорын дүйчэн болон Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээн мандуулсан өдөр багтдаг.", "textEn": "The day popularly known as 'Zulyn 25', the great duichen day of Bogd Zonkhov, fell on December 3. 'Duichen' means an auspicious time, and the special observance days of Buddhists are called by this name. Six great duichen days are marked in Mongolia each year.\nFour of the six are connected with the life and teachings of the Buddha, while two are inseparably linked with Mongolian history and heritage. Bogd Zonkhov was the great lama who brought together the sutra and tantra traditions in an accessible way and is revered as an emanation of Manjushri, the symbol of wisdom.\nOn this day, offering butter lamps and performing good deeds are especially valued. The light of the lamp symbolises dispelling the darkness of ignorance. Dr B. Jambal, a teacher at the Mongolian Buddhist University, explained that 'Zulyn 25' is an important day for offering lamps and striving to do good for the sake of wellbeing.\nThe other duichen days include the Buddha's great duichen, the day of remembering parents' kindness, Tsagaan Sar, the Choinkhor duichen and the day of restoring national freedom and independence.", "time": "7 цаг", "timeEn": "7 hours", "title": "“Зулын 25” буюу Богд Зонховын их дүйчэн өдөр тохиолоо", "titleEn": "'Zulyn 25', the great duichen day of Bogd Zonkhov, marked"},
  {"cat": "oronnutag", "id": 19, "region": "khovd", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Altai%20landscape%20-%20panoramio.jpg?width=760", "text": "Ховд аймгийн нутгаар цас орж, цасан шуурга шуурч, Алтайн салбар уулсаар салхи шуургатай байна. Өнгөрсөн хоногт Ховд аймгийн гурван суманд 6 мм цас орсон бөгөөд өнөөдөр Баян-Өлгий, Ховд, Увсын баруун сумдын нутгаар цас орж, цасан шуурга шуурна гэж цаг уурын байгууллага мэдээллээ.\nСалхи Алтайн уулархаг нутгаар секундэд 15-17 метр хүрч ширүүсэх төлөвтэй байна. Арванхоёрдугаар сарын 4-нөөс ихэнх нутгаар хүйтний эрч чангарч, уулархаг нутаг, голын хөндийгөөр шөнөдөө 34-39 хэм хүрч хүйтрэх төлөвтэй байгаа тул малчид өвөлжилтийн бэлтгэлээ сайтар хангах шаардлагатай байна.\nОрон нутгийн онцгой байдал, авто замын байгууллагууд хол замд гарах иргэдэд цаг агаарын сэрэмжлүүлгийг тогтмол авч, тээврийн хэрэгслийн бэлэн байдлыг хангахыг зөвлөж байна. Цасан шуурганы үеэр үзэгдэх орчин хязгаарлагдаж, зам даваа хаагдах эрсдэлтэйг анхааруулж байна.\nХовд аймаг нь Монгол Алтайн нурууны бүсэд оршдог бөгөөд өвлийн улиралд цаг агаарын эрс тэс нөхцөл байнга тулгардаг бүс нутгийн нэг юм.", "textEn": "Snow and blizzards are sweeping Khovd Province, with strong winds in the Altai ranges. Six millimetres of snow fell in three sums of Khovd in the past day, and snow and blizzards are forecast today in Bayan-Ulgii, Khovd and western Uvs, the meteorological agency said.\nWind is expected to strengthen to 15-17 metres per second in the Altai mountains. From December 4 the cold will intensify across most of the country, with night temperatures of minus 34-39 degrees possible in mountain areas and river valleys, so herders need to ensure their winter preparations are complete.\nLocal emergency and road authorities advise people travelling long distances to check weather warnings regularly and to make sure their vehicles are ready. They warn that visibility will be limited during blizzards and that roads and passes may be closed.\nKhovd Province lies in the Mongolian Altai range and is one of the regions that regularly faces severe winter weather.", "time": "7 цаг", "timeEn": "7 hours", "title": "ХОВД: Баруун аймгуудаар цас орж, цасан шуурга шуурч байна", "titleEn": "KHOVD: Snow and blizzards sweep the western provinces"}
];



function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-04", "items": [{"code": "USD", "mnt": 3613.61, "chg": 1}, {"code": "EUR", "mnt": 3909.2, "chg": -1}, {"code": "JPY", "mnt": 22.47, "chg": 1}, {"code": "CNY", "mnt": 542.48, "chg": 1}, {"code": "KRW", "mnt": 2.73, "chg": 1}, {"code": "RUB", "mnt": 43.57, "chg": -1}, {"code": "GBP", "mnt": 4688.84, "chg": -1}]};
let WEATHER = [
  {"city": "Улаанбаатар", "cityEn": "Ulaanbaatar", "lat": 47.9212, "lon": 106.9186, "tz": "Asia/Ulaanbaatar", "temp": -19, "code": 2},
  {"city": "Токио", "cityEn": "Tokyo", "lat": 35.6762, "lon": 139.6503, "tz": "Asia/Tokyo", "temp": 9, "code": 0},
  {"city": "Сөүл", "cityEn": "Seoul", "lat": 37.5665, "lon": 126.978, "tz": "Asia/Seoul", "temp": 0, "code": 0},
  {"city": "Бээжин", "cityEn": "Beijing", "lat": 39.9042, "lon": 116.4074, "tz": "Asia/Shanghai", "temp": 0, "code": 0},
  {"city": "Москва", "cityEn": "Moscow", "lat": 55.7558, "lon": 37.6173, "tz": "Europe/Moscow", "temp": -5, "code": 71}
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
