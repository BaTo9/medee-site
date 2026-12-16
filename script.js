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

// ===== Бодит мэдээнүүд (2026-12-17) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=1000", "text": "Олон нийтийн дунд ширүүн маргаан дагуулсан Эрүүгийн хуулийн нэмэлт, өөрчлөлтийн төслийг Засгийн газар эгүүлэн татахаар шийдвэрлэлээ. Нэн яаралтай горимоор хэлэлцэж, арванхоёрдугаар сарын 17-ны чуулганаар эцэслэхээр төлөвлөж байсан асуудал ийнхүү дахин нягтлах шат руу шилжив.\n\nТөсөлд зохион байгуулалттайгаар гүтгэх, мөн үндэсний аюулгүй байдлын эсрэг худал мэдээлэл түгээх үйлдэлд өндөр торгууль, найман жил хүртэл хорих ял оноох зохицуулалт байв. Шүүмжлэгчид эдгээр заалт нь иргэдийн үзэл бодлоо илэрхийлэх, үг хэлэх, хэвлэн нийтлэх эрхэд сөргөөр нөлөөлж болзошгүй гэж үзэж байлаа.\n\nСэтгүүлчид болон Монголын Сэтгүүлчдийн Нэгдсэн Эвлэл төслийг буцаахыг шаардаж, эсэргүүцлийн ажиллагаа зохион байгуулсан. Иргэний нийгмийн төлөөлөл ч үг хэлэх эрх чөлөөг эрүүгийн ялаар хязгаарлах эрсдэлийг онцолж, хууль санаачлагчид болон УИХ-д шаардлага хүргүүлээд байв.\n\nАрванхоёрдугаар сарын 16-ны Засгийн газрын хуралдааны дараа Хууль зүй, дотоод хэргийн сайд Г.Тэмүүлэн эхлээд төслийг татахгүй, харин хорих ялтай хэсгийг хасах санал гаргана гэж мэдэгдсэн. Үүний дараа Засгийн газрын Хэрэг эрхлэх газрын дарга Б.Бат-Эрдэнэ төслийг бүхэлд нь эгүүлэн татахаар болсныг зарлав.\n\nБ.Бат-Эрдэнийн тайлбарласнаар ялын бодлого, зүйл заалт болон нэр томьёог дахин шалгаж, засаж сайжруулах юм. Төслийг хэзээ, ямар агуулгаар дахин өргөн мэдүүлэх талаар эх сурвалжид тодорхой хугацаа дурдаагүй байна. Ийнхүү хэвлэлийн эрх чөлөө, иргэдийн үг хэлэх эрхийн талаарх хэлэлцүүлэг цаашид үргэлжлэхээр боллоо.", "textEn": "The government has decided to withdraw amendments to the Criminal Code that had prompted intense public debate. The bill had been moving under an urgent procedure and was expected to reach a final parliamentary vote on December 17, but it will now return for further review.\n\nThe draft provided for heavy fines and prison terms of up to eight years for organised defamation and for spreading false information against national security. Critics argued that those provisions could restrict citizens' rights to express opinions, speak freely and publish.\n\nJournalists and the Confederation of Mongolian Journalists had demanded that the bill be returned and organised protest action. Civil-society representatives also warned about the risk of limiting free expression through criminal penalties and submitted demands to the bill's initiators and parliament.\n\nAfter the cabinet meeting on December 16, Justice and Internal Affairs Minister G. Temuulen first said the draft would not be withdrawn, but that a proposal would be made to remove its imprisonment provisions. Cabinet Secretariat head B. Bat-Erdene subsequently announced that the whole bill would be withdrawn.\n\nBat-Erdene said the penalty policy, individual provisions and terminology would be checked again and improved. The source gave no specific date or revised content for resubmission. Debate over press freedom and citizens' freedom of speech is therefore set to continue.", "time": "14 цаг", "timeEn": "14 hrs", "title": "Гүтгэлгийн заалттай хуулийн төслийг Засгийн газар эгүүлэн татахаар боллоо", "titleEn": "Government decides to withdraw bill containing defamation provisions"},
  {"cat": "ediin-zasag", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2023.JPG?width=760", "text": "УИХ-ын Эдийн засгийн байнгын хороо арванхоёрдугаар сарын 16-нд Оюу толгойгоос 2027 онд Монголын талд ногдох үр өгөөжийг иргэдэд хүртээх хуулийн төслийг хэлэлцэхийг 59.1 хувийн саналаар дэмжлээ. Дөрвөн зүйлтэй төслийг Засгийн газар арванхоёрдугаар сарын 10-нд өргөн мэдүүлсэн бөгөөд 2027 оны эцэс хүртэл хэрэгжихээр тусгажээ.\n\nСангийн сайд З.Мэндсайханы танилцуулснаар ногдол ашиг болон түүнтэй адилтгах хөрөнгийг Монголбанкаар дамжуулан иргэдийн дансанд шууд шилжүүлнэ. Энэ мөнгийг төсвийн орлого гэж тооцохгүй, хувь хүн болон аж ахуйн нэгжийн орлогын албан татвараас чөлөөлөхөөр төлөвлөжээ.\n\nХэлэлцүүлгийн үеэр сонгуулийн өмнө бэлэн мөнгө тараахын эрсдэл, нэг удаагийн хуулиар асуудлыг шийдэх нь зөв эсэх зэрэг байр суурь гарсан. Байнгын хороо хууль зүйн зөвлөмж, дүгнэлт гаргуулах саналыг мөн дэмжиж, санал дүгнэлтээ чуулганы нэгдсэн хуралдаанд танилцуулахаар боллоо.", "textEn": "Parliament's Economic Standing Committee on December 16 backed discussion of a bill to distribute Mongolia's 2027 share of benefits from Oyu Tolgoi to citizens, with 59.1 percent support. The government submitted the four-article draft on December 10, and it is designed to remain in force until the end of 2027.\n\nFinance Minister Z. Mendsaikhan said dividends and equivalent proceeds would be transferred directly to citizens' accounts through the Bank of Mongolia. The money would not be treated as budget revenue and would be exempt from personal and corporate income tax.\n\nDuring the debate, members raised the risks of cash payments before an election and questioned whether a one-off law was the right approach. The committee also supported obtaining legal advice and conclusions, and will present its findings to a plenary session.", "time": "15 цаг", "timeEn": "15 hrs", "title": "Оюу толгойн үр өгөөжийг иргэдэд хүртээх төслийг байнгын хороо дэмжлээ", "titleEn": "Committee backs bill to share Oyu Tolgoi benefits with citizens"},
  {"cat": "uls-tor", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Thermal%20Power%20Plant%203%20Ulaanbaatar.jpg?width=760", "text": "УИХ-ын дэд дарга Б.Пүрэвдорж арванхоёрдугаар сарын 16-нд ОХУ-ын Эрчим хүчний сайд Сергей Евгеньевич Цивилёвийг хүлээн авч уулзлаа. Цивилёв Монголын эрчим хүчний систем ОХУ-ын системд холбогдсоны 50 жилийн ойн арга хэмжээнд оролцохоор Улаанбаатарт ирээд байна.\n\nТалууд түлш, шатахууны нийлүүлэлт, нөөцийн савны хүчин чадал, Асгатын мөнгөний орд, Эгийн голын усан цахилгаан станц, төмөр зам болон хийн хоолойн хамтын ажиллагааг ярилцжээ. Эгийн голын төсөл Байгаль нуурын экосистемд сөрөг нөлөөгүй гэсэн эрдэмтдийн дүгнэлтийг монголын тал онцолсон байна.\n\nОХУ түлшний экспортдоо хязгаарлалт тогтоож, түүхэндээ анх удаа гадаадаас импортолж байгаа ч Монголд нийлүүлэх хэмжээг өөрчлөхгүй гэж Цивилёв мэдэгдлээ. Тэрээр нөөцийн сав нэмэгдүүлэх, Сибирийн хүч-2 төслийн зураг төсөл, Улаанбаатарын дулааны цахилгаан станцын шинэчлэлийг эрчимжүүлэх шаардлагатайг дурдав.", "textEn": "Deputy Parliament Speaker B. Purevdorj met Russian Energy Minister Sergei Yevgenyevich Tsivilev on December 16. Tsivilev is in Ulaanbaatar for events marking 50 years since Mongolia's power system was connected to Russia's system.\n\nThe sides discussed fuel supplies, storage capacity, the Asgat silver deposit, the Eg River hydropower plant, railways and gas-pipeline cooperation. The Mongolian side highlighted scientists' conclusion that the Eg River project would not harm Lake Baikal's ecosystem.\n\nTsivilev said Russia has restricted fuel exports and is importing fuel for the first time in its history, but will not change the volume supplied to Mongolia. He also pointed to the need to expand storage, carry out design work for Power of Siberia 2 and accelerate modernisation of Ulaanbaatar's thermal power plants.", "time": "16 цаг", "timeEn": "16 hrs", "title": "ОХУ Монголд нийлүүлэх түлшний хэмжээг өөрчлөхгүй гэж мэдэгдлээ", "titleEn": "Russia says fuel supplies to Mongolia will not change"},
  {"cat": "ediin-zasag", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mango%20outlet%20in%20Ulaanbaatar.jpg?width=760", "text": "Жижиг, дунд бизнес эрхлэгч, иргэн болон аж ахуйн нэгжийн татварын өр 10 сая төгрөгөөс хэтрэхгүй бол дансыг нь хаахгүй, өрийг албадан хураахгүй байх үүргийг Ерөнхий сайд холбогдох албадад өглөө. Татвар төлөх хугацааг 24 хүртэлх сараар хойшлуулах боломж мөн дурдагдсан байна.\n\nИх хэмжээний өртэй компаниудад үйл ажиллагаагаа хэвийн үргэлжлүүлэх нөхцөл бүрдүүлж, төлбөрийн хуваарь гарган зөвлөн туслах чиглэл өгчээ. Төсвийн орлого одоогоор 94 хувийн гүйцэтгэлтэй тул энэ зохицуулалт орлого тасрах эрсдэл үүсгэхгүй гэж Сангийн сайд мэдээлсэн.\n\nИрэх оноос хэрэгжих шинэ хуулиар өртэй төлөгчийн дансыг түр битүүмжлэх аргыг халж, дансанд орж ирсэн мөнгөний 30 хувийг үлдээхээр тусгасан байна. Мөн НӨАТ-ын босго 400 сая төгрөг болж нэмэгдэх зэрэг өөрчлөлтийг албаныхан тодотголоо.", "textEn": "The prime minister has instructed the relevant authorities not to freeze accounts or forcibly collect tax debts of up to MNT 10 million owed by small and medium-sized businesses, individuals and companies. A possibility of deferring tax payments for up to 24 months was also mentioned.\n\nOfficials were told to let companies with large debts keep operating normally, prepare payment schedules and provide advice. The finance minister said budget revenue is currently at 94 percent of target, so the measure should not interrupt revenue.\n\nA new law taking effect next year will end the practice of temporarily sealing indebted taxpayers' accounts and leave 30 percent of incoming funds in the account. Officials also highlighted changes including a VAT threshold rising to MNT 400 million.", "time": "13 цаг", "timeEn": "13 hrs", "title": "10 сая төгрөгөөс хэтрэхгүй татварын өртэй бизнесийн дансыг хаахгүй", "titleEn": "Businesses owing up to MNT 10 million in tax will not have accounts frozen"},
  {"cat": "uls-tor", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=760", "text": "Засгийн газрын арванхоёрдугаар сарын 16-ны хуралдаанаар Б.Цогтгэрэлийг Зам, тээврийн дэд сайдаар, Н.Анхбаярыг Хууль зүй, дотоод хэргийн дэд сайдаар томиллоо. Д.Баасандамбыг Батлан хамгаалахын дэд сайдын албанаас чөлөөлж, Эрчим хүчний дэд сайдаар шилжүүлсэн байна.\n\nМАН-ын Удирдах зөвлөл мөн өдөр хуралдаж, зам тээвэр, эрчим хүч, хууль зүйн салбарт тулгамдсан асуудлыг яаралтай шийдвэрлэх шаардлагатай гэж үзсэн байна. Иймээс эдгээр гурван чиглэлд дэд сайд томилох санал гаргаж, Засгийн газар шийдвэрийг албажуулжээ.\n\nТомилгоо нь өвлийн улиралд тээвэр, эрчим хүчний хангамж болон хууль зүйн шинэчлэлийн асуудал анхаарлын төвд байгаа үед хийгдлээ. Шинэ дэд сайд нар салбарынхаа өдөр тутмын зохицуулалт, бодлогын хэрэгжилтийг хариуцан ажиллах юм.", "textEn": "At its December 16 meeting, the cabinet appointed B. Tsogtgerel as deputy minister of road and transport and N. Ankhbayar as deputy minister of justice and internal affairs. D. Baasandamba was relieved as deputy defence minister and moved to deputy minister of energy.\n\nThe Mongolian People's Party leadership council met the same day and concluded that urgent problems in transport, energy and justice needed attention. It therefore proposed deputy ministers for those three areas, and the cabinet formalised the decision.\n\nThe appointments come during winter, when transport, energy supply and legal reform are in focus. The new deputy ministers will be responsible for day-to-day coordination and policy implementation in their sectors.", "time": "15 цаг", "timeEn": "15 hrs", "title": "Засгийн газар гурван дэд сайдын томилгоог албажууллаа", "titleEn": "Cabinet confirms three deputy minister appointments"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/First%20Central%20Hospital%20of%20Mongolia.jpg?width=760", "text": "Засгийн газар арванхоёрдугаар сарын 16-нд «Саруул Монгол» үндэсний хөдөлгөөнийг хэрэгжүүлэх ажлын төлөвлөгөөг баталлаа. Зорилго нь согтууруулах ундааны зохисгүй хэрэглээний эрүүл мэнд, нийгмийн аюулгүй байдал, эдийн засагт үзүүлэх сөрөг нөлөөг бууруулж, донтох эмгэгийн урьдчилан сэргийлэлт, эмчилгээ, сэргээн засах үйлчилгээг өргөжүүлэх юм.\n\nНийслэлийн эрүүл мэндийн газрын харьяа Аддиктологийн төвийг энэ сард багтаан ашиглалтад оруулж, шаардлагатай тоног төхөөрөмж, санхүүжилтийг шийдвэрлэхийг хотын дарга болон Эрүүл мэндийн сайдад даалгажээ. Өндөр хатуулагтай ундаа худалдах, үйлчлэх газруудын ангилал, шаардлагыг судалж, эрх зүйн зохицуулалтыг боловсронгуй болгох ажил мөн хийгдэнэ.\n\nТөлөвлөгөөнд хамааралтай иргэдэд нийгэм, сэтгэл зүйн тусламж үзүүлэх эмч, мэргэжилтний тоог нэмэх, эрт илрүүлэг, зөвлөгөө, шаардлагатай үйлчилгээнд шилжүүлэх ур чадварыг дээшлүүлэх сургалт багтсан байна.", "textEn": "The cabinet on December 16 approved an action plan for the Saruul Mongol national campaign. Its aim is to reduce the harm caused by harmful alcohol use to health, public safety and the economy, while expanding prevention, treatment and rehabilitation for addiction.\n\nThe capital's addiction centre is to open this month, with the mayor and health minister instructed to resolve equipment and funding. Categories and requirements for outlets selling or serving high-strength alcohol will also be studied, with a view to improving regulation.\n\nThe plan includes increasing the number of doctors and specialists providing social and psychological support, and training to improve early detection, counselling and referral to appropriate services.", "time": "12 цаг", "timeEn": "12 hrs", "title": "«Саруул Монгол» хөдөлгөөний төлөвлөгөөг баталж, донтолтын төвийг энэ сард нээнэ", "titleEn": "Saruul Mongol plan approved, addiction centre to open this month"},
  {"cat": "niigem", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Vaccinations%20at%20the%20District%20Public%20Health%20Office%2C%20Immunization%20Clinic%2C%20Pokhara%2C%20Nepal.%20%2810680998474%29.jpg?width=760", "text": "Эрүүл мэндийн сайд Э.Батшугар арванхоёрдугаар сарын 16-нд НҮБ-ын Хүүхдийн Сангийн Суурин төлөөлөгч Баэте Дастелийг хүлээн авч уулзлаа. Талууд эх, нярай, хүүхдийн эрүүл мэнд, дархлаажуулалт, хоол тэжээл, эрүүл ахуйн чиглэлээр хэрэгжүүлж буй ажлын үр дүн болон цаашдын чиглэлийг хэлэлцжээ.\n\nСайд Халдварт өвчин судлалын үндэсний төвд биоаюулгүй байдлын гуравдугаар түвшний лаборатори байгуулахад оруулсан хувь нэмэр, 2026 онд 21 орчим тэрбум төгрөгийн вакцин, биологийн бэлдмэл нийлүүлснийг онцолсон байна. Хүний папиллома вирусийн вакцин, нярайн эрт илрүүлэг, хүүхдийн цусан дахь хар тугалгын өртөлтийн судалгаа ч дурдагдлаа.\n\nЦаашид эрүүл мэндийн мэдээллийн цахимжилт, орон нутгийн эмнэлгийн ус, ариун цэврийн дэд бүтэц, хүүхдийн өвчлөлийн эрт оношилгоо, өсвөр насныхны зөв хооллолтыг дэмжих чиглэлээр хамтрах сонирхлоо илэрхийлжээ.", "textEn": "Health Minister E. Batshugar met UNICEF Representative Beate Dastel on December 16. They reviewed work on maternal, newborn and child health, immunisation, nutrition and hygiene, and discussed future priorities.\n\nThe minister highlighted UNICEF's contribution to a Biosafety Level 3 laboratory at the National Center for Communicable Diseases and the supply in 2026 of vaccines and biological products worth about MNT 21 billion. Human papillomavirus vaccination, newborn screening and research into children's lead exposure were also mentioned.\n\nMongolia expressed interest in further cooperation on digital health information, water and sanitation at local facilities, early diagnosis of childhood illness and healthy eating among adolescents.", "time": "16 цаг", "timeEn": "16 hrs", "title": "Эрүүл мэндийн яам, НҮБ-ын Хүүхдийн Сан хамтын ажиллагаагаа өргөжүүлэхээр ярилцлаа", "titleEn": "Health ministry and UNICEF discuss expanding cooperation"},
  {"cat": "tech", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ulaanbaatar%20new%20buildings%20in%20Yaarmag.jpg?width=760", "text": "Барилгын төсөл хэрэгжүүлэхэд одоогоор 26 байгууллагаас дүгнэлт, акт, даалгавар, магадлал, зөвшөөрөл авах шаардлагатай бөгөөд нийт 193 баримт бичгийг давхардуулан бүрдүүлэхэд 320 хүртэл хоног зарцуулдаг тооцоог Засгийн газрын хуралдаанд танилцууллаа.\n\nЕрөнхий сайдын 157 дугаар захирамжаар байгуулагдсан ажлын хэсгийн дарга, Хууль зүй, дотоод хэргийн сайд Г.Тэмүүлэн зөвшөөрлийн үйл явцыг цахимжуулж, хүний оролцоо, шаардлагагүй шат дамжлага, хүнд суртлыг бууруулах санал гаргасан байна. Зөвхөн зөвшөөрөл олгох хэсэг бус, техникийн нөхцөл, акт, дүгнэлт зэрэг өмнөх шатны үйл ажиллагааг бүхэлд нь цахимжуулахаар төлөвлөжээ.\n\nНэгдсэн тогтолцоог 2026 онд багтаан төр, хувийн хэвшил, мэргэжлийн холбоодын оролцоотой хэрэгжүүлэхийг холбогдох сайд нарт даалгасан байна.", "textEn": "A construction project currently requires conclusions, acts, assignments, expert reviews and permits from 26 organisations, with 193 documents submitted repeatedly and up to 320 days spent on the process, the cabinet was told.\n\nJustice and Internal Affairs Minister G. Temuulen, who leads a working group set up under the prime minister's order No. 157, proposed digitising permits to reduce human involvement, unnecessary steps and bureaucracy. The plan covers not only permit issuance but also earlier technical conditions, acts and conclusions.\n\nRelevant ministers were instructed to implement the unified system within 2026 with the state, private sector and professional associations.", "time": "13 цаг", "timeEn": "13 hrs", "title": "Барилгын зөвшөөрлийн 193 баримт бичгийг нэгдсэн цахим тогтолцоонд шилжүүлнэ", "titleEn": "Construction permits involving 193 documents to move to unified digital system"},
  {"cat": "sport", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Henk%20Grol%20winning%20the%20bronze%20medal%20match%20Judo%20at%20the%202012%20Summer%20Olympics.JPG?width=760", "text": "Олон улсын жүдо бөхийн холбооны «Мастерс» тэмцээн арванхоёрдугаар сарын 18-нд Тажикистаны нийслэл Душанбед эхэлнэ. Гурван өдрийн тэмцээнд 62 орны 417 тамирчин мэдүүлгээ өгсөн бөгөөд Монгол Улсаас дөрвөн эрэгтэй, 10 эмэгтэй жүдоч оролцохоор явжээ.\n\nЭрэгтэйчүүдийн 60 кг-д Б.Сүхбат, Т.Түмэнжаргал, 66 кг-д Ё.Басхүү, 73 кг-д О.Уранбаяр өрсөлдөнө. Эмэгтэйчүүдийн бүрэлдэхүүнд Г.Наранцэцэг, Б.Баасанхүү, Ж.Анударь, Т.Ариунзаяа, Л.Энхрийлэн зэрэг тамирчид багтсан бөгөөд багийг Ч.Болдбаатар, П.Нямлхагва нар дасгалжуулж байна.\n\nЖин бүрийн дэлхийн чансааны шилдэг 36 тамирчин уригддаг тэмцээний аварга 10 мянган ам.доллар, 1800 оноо авна. Монголын жүдочид «Мастерс»-ын түүхэнд 10 алт, есөн мөнгө, 13 хүрэл, нийт 32 медаль хүртсэн байна.", "textEn": "The International Judo Federation's Masters tournament begins on December 18 in Dushanbe, Tajikistan. A total of 417 athletes from 62 countries have entered the three-day event, and Mongolia has sent four men and 10 women.\n\nB. Sukhbat and T. Tumenjargal will compete at 60 kg, Yo. Baskhuu at 66 kg and O. Uranbayar at 73 kg. The women's team includes G. Narantsetseg, B. Baasankhuu, J. Anudari, T. Ariunzaya and L. Enkhriilen, coached by Ch. Boldbaatar and P. Nyamlkhagva.\n\nChampions at the invitational event for the world's top 36 in each weight class receive USD 10,000 and 1,800 ranking points. Mongolian judoka have won 32 Masters medals in total: 10 gold, nine silver and 13 bronze.", "time": "18 цаг", "timeEn": "18 hrs", "title": "Монголын 14 жүдоч Душанбегийн «Мастерс» тэмцээнд зодоглоно", "titleEn": "Fourteen Mongolian judoka to compete at Dushanbe Masters"},
  {"cat": "soyol", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Music%20%2819606969208%29.jpg?width=760", "text": "ЮНЕСКО-гийн Яаралтай хамгаалах шаардлагатай соёлын биет бус өвийн жагсаалтад 2009 онд бүртгэгдсэн цуур хөгжмийг залуу үед өвлүүлэх шавь сургалт Баян-Өлгий аймагт эхэллээ. Сургалтыг соёл судлаач, цуурын урлагийн найм дахь үеийн өвлөн уламжлагч Б.Наранбат удирдаж байна.\n\nСоёл, спорт, аялал жуулчлал, залуучуудын яам болон Соёлын өвийн үндэсний төвийн дэмжлэгтэй сургалт Өлгий сумын Бөхийн Баастын нэрэмжит хоёрдугаар сургуульд болж байгаа юм. Нээлтэд аймгийн соёлын газрын дарга Ч.Өлзийтунгалаг, сургуулийн захирал М.Цэнд-Аюуш болон бусад төлөөлөгч оролцжээ.\n\nЦуур нь Алтайн урианхайчуудын зан үйл, ахуй, шүтлэгтэй холбоотой зэмсэг бөгөөд ангийн хишиг хүсэх, хур бороо дуудах, хурим найр мялаах зэрэг уламжлалд эгшиглүүлдэг байжээ.", "textEn": "Apprenticeship training has begun in Bayan-Ulgii to pass on the tsuur, inscribed in 2009 on UNESCO's list of intangible cultural heritage in need of urgent safeguarding. It is led by cultural researcher B. Naranbat, an eighth-generation bearer of the tsuur tradition.\n\nSupported by the culture ministry and the National Centre for Cultural Heritage, the training is being held at School No. 2 in Ulgii, named after Bukhiin Baast. Provincial culture chief Ch. Ulziitungalag, school principal M. Tsend-Ayush and other representatives attended the opening.\n\nThe tsuur is linked to the rituals, daily life and beliefs of the Altai Uriankhai and was traditionally played to seek good hunting, call rain and bless weddings.", "time": "10 цаг", "timeEn": "10 hrs", "title": "Баян-Өлгийд цуур хөгжмийн найм дахь үеийн өвлөн уламжлагч шавь сургаж байна", "titleEn": "Eighth-generation tsuur bearer trains apprentices in Bayan-Ulgii"},
  {"cat": "oron-nutag", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Zud%202.JPG?width=760", "region": "zavkhan", "text": "Завхан аймгийн 15 суманд өвөлжилт хүндэрч, Тэс суманд мөсөн зуд, есөн суманд цагаан зуд, таван суманд цагаанаар зудархуу нөхцөл үүссэнийг аймгийн Ус цаг уур, орчны шинжилгээний төв мэдээллээ. Үнэлгээг цасны зузаан, нягт, агаарын температурыг олон жилийн дундажтай харьцуулан хийсэн байна.\n\nБаянтэс, Баянхайрхан, Идэр, Их-Уул, Нөмрөг, Сонгино, Түдэвтэй, Тэлмэн, Цэцэн-Уул цагаан зудтай бол Отгон, Сантмаргац, Тосонцэнгэл, Цагаанчулуут, Шилүүстэй зудархуу байна. Сонгино, Тэст цас 30 сантиметр, Баянтэст 25 сантиметр зузаан хэмжигджээ.\n\nМэргэжилтнүүд малчдад өвс тэжээлийн нөөцөө тооцоолох, эмзэг малаа хамгаалах, дулаан хэвтэр бэлтгэх, отор нүүдлийг бэлчээрийн даац, ус, замын нөхцөлтэй уялдуулан урьдчилан зохион байгуулахыг зөвлөсөн байна.", "textEn": "Winter conditions have become severe in 15 soums of Zavkhan province, with ice dzud in Tes, white dzud in nine soums and near-dzud conditions in five, the provincial weather centre reported. The assessment compared snow depth, density and air temperature with long-term averages.\n\nBayantes, Bayankhairkhan, Ider, Ikh-Uul, Numrug, Songino, Tudevtei, Telmen and Tsetsen-Uul have white dzud, while Otgon, Santmargats, Tosontsengel, Tsagaanchuluut and Shiluustei are near dzud. Snow measured 30 centimetres in Songino and Tes and 25 centimetres in Bayantes.\n\nSpecialists advised herders to calculate fodder reserves, protect vulnerable animals, prepare warm bedding and plan movements in line with pasture capacity, water and road conditions.", "time": "14 цаг", "timeEn": "14 hrs", "title": "Завханы 15 суманд өвөлжилт хүндэрч, Тэст мөсөн зудтай байна", "titleEn": "Winter conditions severe in 15 Zavkhan soums, ice dzud in Tes"},
  {"cat": "oron-nutag", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolia%20Russia%20border%20point%20in%20Sagil%20Uvs.jpg?width=760", "region": "selenge", "text": "Сэлэнгэ аймгийн Хил хамгаалалтад туслах хүчний зөвлөгөөн арванхоёрдугаар сарын 16-нд болж, 2026 оны ажлын үр дүнг хэлэлцэн ирэх оны зорилт, төлөвлөгөөг тодорхойллоо. Түшиг, Хүдэр, Алтанбулаг, Ерөө, Сүхбаатар сумын нутаг хилийн бүсэд хамаардаг байна.\n\nХил хамгаалалтад камерын хяналт, дохиоллын систем, нисгэгчгүй нисэх төхөөрөмж ашиглаж байгаа бөгөөд долдугаар сарын мэдээллээр улсын хилд тулсан 576 малыг тогтоон эздэд нь буцааж, 1.2 тэрбум төгрөгийн болзошгүй хохирлоос сэргийлжээ. Сэлэнгийн Политехник коллеж, Хилийн цэргийн 0101 дүгээр анги 2014 оноос хойш 250 гаруй хилчнийг эрэлттэй мэргэжлээр сургасан байна.\n\n2027 онд хилчдийн нийгмийн баталгаа, эрүүл мэндийн үйлчилгээ, мөр хяналтын зурвасын арчлалт, заставуудын техник шинэчлэлийг дэмжихээр төлөвлөжээ.", "textEn": "Selenge province's border support conference on December 16 reviewed work in 2026 and set goals and plans for next year. The territories of Tushig, Khuder, Altanbulag, Yeruu and Sukhbaatar soums lie in the border zone.\n\nCameras, alarm systems and drones are used in border protection. July figures showed 576 animals that had reached the state border were stopped and returned to owners, preventing possible losses of MNT 1.2 billion. Selenge Polytechnic College and Border Unit 0101 have trained more than 250 border guards in in-demand trades since 2014.\n\nPlans for 2027 include supporting guards' social security and healthcare, maintaining tracking strips and upgrading equipment at border posts.", "time": "17 цаг", "timeEn": "17 hrs", "title": "Сэлэнгэд хил хамгаалалтын ирэх оны зорилтыг тодорхойллоо", "titleEn": "Selenge sets next year's border protection priorities"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/UNDOF%20Golan%20Heights%20vehicle.JPG?width=760", "text": "Сирийн өмнөд хэсэгт Израилийн цэргийн харвасан их бууны сум НҮБ-ын байгууламжийг онож, энхийг сахиулагч хоёр хүн амиа алдсан гэж Израилийн хэвлэлүүд лхагва гарагт мэдээлэв. Израилийн арми үйл явдал болсныг баталсан бөгөөд аюулгүй байдлын бүсэд явуулж байсан ажиллагааны үеэр сум байгууламжийг санамсаргүй оносон гэж тайлбарласан байна.\n\nАрми уг цохилтыг санаатай бус байсан гэж мэдэгдэн харамсаж байгаагаа илэрхийлж, болсон явдлын нөхцөл байдлыг нэн даруй, нарийвчлан шалгахаа амлав. Хохирогчдын талаарх мэдээллийг Израилийн хэвлэлүүд дамжуулсан гэж Reuters мэдээлсэн байна.\n\n2024 оны арванхоёрдугаар сард Сирийн удаан хугацааны удирдагч Башар аль-Асад унаснаас хойш Израиль тус улсын өмнөд хэсэгт бодит аюулгүй байдлын бүс байгуулсан. Тэндхийн цэргүүд тогтмол эргүүл хийж, шалган нэвтрүүлэх цэгүүд байрлуулан, тосгодод нэгжлэг болон дайралт хийсээр иржээ.\n\nСирийн тал Израилийн цэргийг Сирийг Израилийн эзэмшиж буй Голаны өндөрлөгөөс тусгаарладаг буфер бүс рүү ухрахыг удаа дараа шаардсан. Харин Израиль Сирийн нутаг доторх цэргийн ажиллагаагаа аюулгүй байдлын шалтгаанаар зөвтгөсөөр байна.", "textEn": "Two peacekeepers died after an artillery shell fired by Israeli forces struck a United Nations facility in southern Syria, Israeli media reported on Wednesday. Israel's military confirmed that an incident had taken place, saying a shell fired during an operation in the security zone had hit the UN site unintentionally.\n\nThe military expressed regret over what it described as an unintended strike and said the circumstances would be examined immediately and in depth. Reuters reported that Israeli media carried the information about the casualties.\n\nIsrael has maintained a de facto security zone in southern Syria since longtime Syrian leader Bashar al-Assad fell in December 2024. Its troops there regularly patrol, operate checkpoints and conduct searches and raids in villages.\n\nSyria has repeatedly demanded that Israeli forces pull back to the buffer zone separating Syria from the Israeli-occupied Golan Heights. Israel has continued to justify its military activity inside Syria by citing security concerns.", "time": "5 цаг", "timeEn": "5 hours", "title": "Сирид Израилийн их бууны сум НҮБ-ын байгууламжийг онож, хоёр энхийг сахиулагч амиа алдав", "titleEn": "Two UN peacekeepers killed after Israeli shell hits UN facility in Syria"},
  {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/United%20Nations%20Security%20Council.jpg?width=760", "text": "НҮБ-ын Аюулгүйн зөвлөл байгууллагын дараагийн тэргүүнийг тохиролцохын тулд лхагва гарагт 11 дэх албан бус санал асуулгаа явуулахаар болжээ. Ерөнхий нарийн бичгийн дарга Антонио Гутерреш арван жил ажилласны эцэст албан тушаалаа өгөхөд ердөө хоёр долоо хоног үлдсэн байна.\n\n15 гишүүнтэй Аюулгүйн зөвлөл арванхоёрдугаар сарын 31 гэхэд залгамжлагчийг нь шийдэх ёстой. Эс бөгөөс НҮБ удирдагчгүй үлдэх бөгөөд ийм тохиолдол тус байгууллагын 81 жилийн түүхэнд зөвхөн нэг удаа, 1961 онд Шведийн Даг Хаммаршельд онгоцны ослоор нас барахад гарч байжээ.\n\nӨнгөрсөн сарын сүүлчийн санал хураалтаар Арабын Нэгдсэн Эмират Улсын нэр дэвшигч Лана Нусейбе Коста Рикагийн Ребека Гринспаныг гүйцэж эхэлсэн ч энэ долоо хоногт G20-ийн дээд хэмжээний уулзалтад цугласан удирдагчдын дунд ахиц гарсан шинж ажиглагдаагүй гэж дипломатууд хэлж байна. Таван сараас дээш хугацаанд үргэлжилсэн санал асуулгууд үр дүнд хүрээгүй юм.\n\nДипломатуудын хэлснээр Судан дахь иргэний дайнд оролцогч талыг дэмжсэн гэх Эмират Улсад тавьсан буруутгалын улмаас Их Британи Нусейбег дэмжихгүй хэвээр байгаа бөгөөд Арабын Нэгдсэн Эмират Улс үүнийг үгүйсгэдэг. Шинэ тэргүүн АНУ-ын НҮБ-д оруулах хувь нэмэр буурч, дэлхийн олон мөргөлдөөнийг зогсоох чадвар нь суларч буй нөхцөлтэй нүүр тулах болно.", "textEn": "The UN Security Council was due to hold an 11th informal poll on Wednesday in an attempt to agree on the organisation's next leader. Secretary-General Antonio Guterres has only about two weeks left before he steps down after a decade in the post.\n\nThe 15-member council has until December 31 to settle on a successor. Otherwise the United Nations would be left without a leader, something that has happened only once in its 81-year history, when Sweden's Dag Hammarskjold died in a plane crash in 1961.\n\nEmirati candidate Lana Nusseibeh gained ground on Costa Rica's Rebeca Grynspan in voting at the end of last month, but diplomats saw no clear breakthrough among leaders gathered at this week's G20 summit. More than five months of polling have so far proved inconclusive.\n\nDiplomats say Britain has withheld support for Nusseibeh over allegations about her country's role in backing combatants in Sudan's civil war, which the United Arab Emirates denies. Whoever takes over will face reduced US contributions and multiple conflicts that the UN appears increasingly unable to stop.", "time": "5 цаг", "timeEn": "5 hours", "title": "НҮБ-ын шинэ тэргүүнийг сонгох асуудал мухардаж, Аюулгүйн зөвлөл 11 дэх санал асуулгаа явуулна", "titleEn": "Security Council holds 11th poll as search for new UN chief remains deadlocked"},
  {"cat": "delhii", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/El%20Capitolio%20Havana%20Cuba.jpg?width=760", "text": "АНУ сүүлийн долоо хоногуудад коммунист засаглалтай хөрш орондоо шахалтаа нэмэгдүүлсэн ч хоёр улс одоо хүртэл яриа хэлэлцээ хийгээгүй гэж Кубын АНУ-ын асуудал хариуцсан тэргүүн дипломат лхагва гарагт мэдэгдэв. Ерөнхийлөгч Дональд Трампын засаг захиргаа Кубын засгийн газрыг чадваргүй, авлигад автсан гэж нэрлэн, огцрохыг нь удаа дараа уриалж, заримдаа цэргийн оролцоогоор сүрдүүлж байсан юм.\n\nКубын Гадаад хэргийн дэд сайд Карлос Фернандес де Коссьо Хавана хэлэлцээнд нээлттэй хэвээр ч энэ нь арлын улс төрийн тогтолцоог өөрчлөх асуудлыг хөндөх ёсгүй гэж хэлжээ. Тэрбээр одоогийн байдлаар тодорхой яриа хэлэлцээ байхгүй ч хоёр улсад элчин сайдын яам, харилцаа холбооны сувгууд бий гэдгийг сэтгүүлчдэд онцолсон байна.\n\nДаваа гарагт гарсан USA Today-ийн мэдээнд Вашингтон тээврийн дэд бүтэц, далайн эргийн өмч зэрэг төрийн томоохон хөрөнгөөс татгалзахыг Кубын засгийн газраас шаардсаны дараа энэ оны эхээр хэлэлцээ нурсан гэж бичжээ. Хаван дахь АНУ-ын ЭСЯ тайлбар өгөх хүсэлтэд шууд хариулаагүй байна.\n\nАНУ энэ оны эхээр Кубын түлшний нийлүүлэлтийг тасалж, төрийн компаниуд болон албан тушаалтнуудын эсрэг хориг арга хэмжээгээ чангатгаснаас хойш хоёр орны харилцаа эрс хурцадсан. Фернандес де Коссьо Гуантанамод дахь АНУ-ын баазын орчимд цэргийн идэвх нэмэгдсэн тухай NBC News-ийн мэдээг Куба нухацтай авч үзэж байгааг мөн хэлжээ.", "textEn": "Cuba and the United States are still not holding talks, even though Washington has stepped up pressure on its Communist-run neighbour in recent weeks, Havana's top diplomat for US affairs said on Wednesday. President Donald Trump's administration has called Cuba's government inept and corrupt, repeatedly demanded its removal and at times threatened military intervention.\n\nDeputy Foreign Minister Carlos Fernandez de Cossio said Cuba remained open to dialogue, provided it did not involve changing the island's political system. He told reporters there was no specific dialogue at the moment, although both countries have embassies and channels of communication.\n\nA USA Today report on Monday said talks collapsed earlier this year after Washington demanded that Cuba's government give up major state-owned assets, including transportation infrastructure and beachfront property. The US Embassy in Havana did not immediately respond to a request for comment.\n\nRelations have deteriorated sharply since the United States cut off Cuba's fuel supply earlier this year and tightened sanctions on state businesses and officials. Fernandez de Cossio also said Cuba was taking seriously an NBC News report this week about increased military activity around the US base at Guantanamo.", "time": "4 цаг", "timeEn": "4 hours", "title": "Куба АНУ-тай хэлэлцээ хийгээгүй гэв, Вашингтоны шахалт нэмэгдсээр байна", "titleEn": "Cuba says no talks are under way with the US as Washington's pressure grows"},
  {"cat": "delhii", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Stortinget%2C%20Oslo%2C%20Norway.jpg?width=760", "text": "Норвегийн парламент лхагва гарагт Нобелийн энхтайвны шагналын хорооны тэргүүн Йорген Ватне Фриднесийг албан ёсоор огцруулж, хороонд хоёр шинэ гишүүн сонголоо. АНУ-ын Ерөнхийлөгч Дональд Трампын хүсэж буй уг шагналыг тойрсон маргаан хэдэн долоо хоногийн турш үргэлжилсний дараа энэ шийдвэр гарчээ.\n\nФриднес зургаан жилийн бүрэн эрх нь арванхоёрдугаар сарын 31-нд дуусахад хоёр дахь удаагаа ажиллахыг зорьж байсан юм. Гэвч түүнийг анх нэр дэвшүүлсэн эрх баригч Хөдөлмөрийн нам арванхоёрдугаар сарын 2-нд нэр дэвшилтийг нь сунгахгүй байх ер бусын алхам хийж, шалтгаанаа тайлбарлаагүй байна. Маргааш нь Трамп энэ шийдвэрийг шагнал улс төрийн хяналтад байдгийн нотолгоо гэж мэдэгджээ.\n\nПарламент жил бүр Нобелийн энхтайвны шагналын эзнийг тодруулдаг таван гишүүнтэй хорооны тэргүүнийг огцруулахыг санал нэгтэй дэмжсэн. Хоёр дахь бүрэн эрхээр ажиллахыг хүссэн гишүүд ихэвчлэн үргэлжлүүлдэг уламжлалтай тул тайлбаргүйгээр түүнээс хазайх нь ил тод байдлыг эрхэмлэдэг Норвегид онцгой тохиолдолд тооцогдож байна.\n\nХороонд барууны популист Дэвшилтэт намын тэтгэвэрт гарсан улс төрч Кеннет Свендсен, санваартан бөгөөд төрийн бус байгууллагын хуучин тэргүүн Стурла Стаалсет нар сонгогджээ. Стаалсет нэгдүгээр сарын 1-нээс Фриднесийг орлох бол Кристин Клемет хоёр дахь бөгөөд эцсийн бүрэн эрхээрээ дахин томилогдсон байна.", "textEn": "Norway's parliament formally removed Joergen Watne Frydnes as head of the Nobel Peace Prize committee on Wednesday and voted two new members onto the panel. The decision followed weeks of turmoil around the prize, which US President Donald Trump has coveted.\n\nFrydnes had been seeking a second term when his six years end on December 31. But the governing Labour Party, which originally nominated him, took the unusual step on December 2 of not renewing his candidacy and gave no reason. Trump said a day later that the move showed the award was politically controlled.\n\nParliament voted unanimously to oust the head of the five-member committee that chooses each year's Nobel Peace Prize winner. Members who wish to serve a second term have normally been able to do so, making an unexplained departure from that practice highly unusual in a country that values transparency.\n\nKenneth Svendsen, a retired politician from the populist right-wing Progress Party, and Sturla Staalsett, a priest and former head of a non-governmental organisation, were voted onto the committee. Staalsett will replace Frydnes on January 1, while Kristin Clemet was reappointed for a second and final term.", "time": "3 цаг", "timeEn": "3 hours", "title": "Норвегийн парламент Нобелийн энхтайвны шагналын хорооны тэргүүнийг албан ёсоор огцрууллаа", "titleEn": "Norway's parliament formally removes head of Nobel Peace Prize committee"},
  {"cat": "delhii", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20President%20of%20India%2C%20Smt.%20Droupadi%20Murmu%2C%20graced%20the%20silver%20jubilee%20function%20of%20the%20Chhattisgarh%20Legislative%20Assembly%20in%20Raipur%20on%20March%2024%2C%202025.jpg?width=760", "text": "Энэтхэгийн гол сөрөг хүчин Конгресс намын удирдагч Рахул Ганди Чхаттисгарх мужийн овог аймгийн бүлгүүдийг дэмжинэ гэж лхагва гарагт амлалаа. Өмнөх өдөр нь мянга мянган жагсагч газар болон ажлын байрны баталгаа шаардан мужийн хууль тогтоох байгууллага руу дайран орсон юм.\n\nГанди уг хөдөлгөөн эхэлсэн бөгөөд зогсохгүй, нам нь бүрэн дэмжинэ гэж хэлээд, Энэтхэгийн бусад мужийн овог аймгийн бүлгүүдийн эрхийг мөн хамгаална гэдгээ нэмжээ. Мягмар гарагт Сарва Адиваси Самаж бүлгийн мянга мянган жагсагч нийслэл Райпур дахь хууль тогтоох байгууллага руу жагссан гэж ANI агентлаг мэдээлсэн байна.\n\nANI-ийн бичлэгүүдэд хэдэн арван жагсагч сандал шидэж, уриа лоозон хашгиран, тухайн үед байгаагүй Мужийн тэргүүн Вишну Део Сайн өрөөнд орж буй нь харагдаж байжээ. Жагсагчдын нэг нь овог аймгийн иргэдэд зориулсан квот 32 хувиас 20 хувь болж буурсан тул томоохон эсэргүүцэл өрнүүлж байгаагаа хэлсэн байна.\n\nЯнз бүрийн овог аймгийн иргэдээс бүрдсэн Сарва Адиваси Самаж хөдөлмөр эрхлэлт, газрын эрх зэрэг асуудлаар мужийн тэргүүнд шаардлага хүргүүлсэн гэж Энэтхэгийн хэвлэлүүд мэдээлжээ. Засгийн газар эвдэн сүйтгэсэн нь тогтоогдсон хэнийг ч шийтгэнэ гэж мэдэгдсэн байна.", "textEn": "Rahul Gandhi, leader of India's main opposition Congress party, pledged support on Wednesday to tribal groups in Chhattisgarh state. A day earlier, thousands of protesters had stormed the state legislature while demanding safeguards for land and jobs.\n\nGandhi said the movement had begun and would not stop, adding that his party would support it fully and also back the rights of tribal groups in other Indian states. On Tuesday, thousands of protesters from the Sarva Adivasi Samaj group marched to the legislature in the capital Raipur, the ANI news agency reported.\n\nANI videos showed dozens of protesters throwing chairs and chanting slogans as they entered the office of Chief Minister Vishnu Deo Sai, who was absent. One protester said the large demonstration was being held because the reservation quota for the tribal community had been cut from 32% to 20%.\n\nThe Sarva Adivasi Samaj, made up of members of various tribal communities, has presented demands to the chief minister covering employment and land rights, Indian outlets reported. The government said anyone found guilty of vandalism would be punished.", "time": "4 цаг", "timeEn": "4 hours", "title": "Энэтхэгт овог аймгийн жагсагчид мужийн хууль тогтоох байгууллага руу дайрсны дараа Рахул Ганди дэмжлэгээ илэрхийлэв", "titleEn": "Rahul Gandhi backs Indian tribal groups after protesters storm state legislature"},
  {"cat": "delhii", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Old%20Riga%20Vecr%C4%ABga%20Town%20Hall.jpg?width=760", "text": "Латвийн Үндсэн хуулийг хамгаалах товчоо (SAB) ирэх жил Оросын эрлийз халдлагын тоо болон цар хүрээ нэмэгдэнэ гэж лхагва гарагт мэдэгдлээ. Үүний зэрэгцээ НАТО-гийн гишүүн улс руу уламжлалт цэргийн халдлага хийх эрсдэл бага хэвээр байгааг тус алба онцолсон байна.\n\nТагнуул, аюулгүй байдлын албаны үнэлгээгээр барууны орнуудад тодорхойгүй байдал, айдас түгээх, Украинд үзүүлэх цэргийн дэмжлэгийг бууруулахыг оролдох нь Орост чухал хэвээр байгаа тул ийм халдлагууд бараг гарцаагүй олшрох аж. Рига дахь Оросын ЭСЯ тайлбар өгөх хүсэлтэд шууд хариулаагүй байна.\n\nSAB ирэх жилийн илүү түрэмгий ажиллагаанууд дэд бүтцэд ихээхэн хохирол учруулж, магадгүй энгийн иргэдийн амь насанд ч хүрэх эрсдэлтэй гэж анхааруулжээ. Гэхдээ Латвид учрах Оросын цэргийн аюул 2027 онд мэдэгдэхүйц өөрчлөгдөхгүй бөгөөд Балтын орнууд болон НАТО руу уламжлалт халдлага хийх магадлал бага хэвээр байна гэж тус алба дүгнэсэн юм.\n\nЕвропын Холбоо болон НАТО-гийн гишүүн Латви нь Орос, Беларусь, Эстони, Литватай хиллэдэг.", "textEn": "Latvia's Constitution Protection Bureau, known as SAB, said on Wednesday that it expects Russian hybrid attacks to grow in both number and scale next year. At the same time, the service stressed that the risk of a conventional military attack on a NATO state remains low.\n\nIn the intelligence and security service's assessment, such attacks will almost certainly increase because spreading uncertainty and fear in Western countries and trying to reduce military support for Ukraine remain important to Russia. The Russian embassy in Riga did not immediately reply to a request for comment.\n\nSAB warned that more aggressive operations next year could cause significant damage to infrastructure and possibly civilian casualties. Even so, it concluded that the Russian military threat to Latvia will not change significantly in 2027 and that a conventional attack on the Baltic states and NATO remains unlikely.\n\nLatvia, a member of both the European Union and NATO, borders Russia, Belarus, Estonia and Lithuania.", "time": "8 цаг", "timeEn": "8 hours", "title": "Латвийн аюулгүй байдлын алба 2027 онд Оросын эрлийз халдлага олширч, цар хүрээ нь нэмэгдэнэ гэж анхаарууллаа", "titleEn": "Latvian security service expects more and larger Russian hybrid attacks in 2027"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-17", "items": [{"code": "USD", "mnt": 3621.31, "chg": 1}, {"code": "EUR", "mnt": 3888.56, "chg": 1}, {"code": "JPY", "mnt": 22.34, "chg": -1}, {"code": "CNY", "mnt": 539.59, "chg": -1}, {"code": "KRW", "mnt": 2.68, "chg": -1}, {"code": "RUB", "mnt": 43.47, "chg": -1}, {"code": "GBP", "mnt": 4628.58, "chg": -1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -26,
    "code": 3
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 6,
    "code": 2
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": 4,
    "code": 51
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -8,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -9,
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
