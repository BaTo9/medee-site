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

// ===== Бодит мэдээнүүд (2026-12-09) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "edzasag", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Petrol%20pump%20mp3h0355.jpg?width=1000", "text": "Шатахууны шуурхай штабын ээлжит хурал Аж үйлдвэр, эрдэс баялгийн яаманд болж, дэд сайд Б.Мөнхтамир импорт, нөөц, түгээлт болон жижиглэнгийн үнийн бууралтын хэрэгжилттэй холбоотойгоор холбогдох албаныханд тодорхой үүрэг чиглэл өглөө. Засгийн газрын шийдвэрээр АИ-92 автобензиний үнэ Улаанбаатарт литр тутамдаа 600 төгрөгөөр буурсан билээ.\nАшигт малтмал, газрын тосны газар нийслэлийн зургаан дүүргийн шатахуун түгээх станцуудад шалгалт хийхэд станцуудын 92 хувь нь үнийн самбараа шинэчилсэн байжээ. Зарим станц самбар нь эвдэрсэн, саатал гарсан шалтгаанаар мэдээллээ шинэчилж амжаагүй ч шатахууныг буурсан үнээр худалдаалж байгаа нь шалгалтаар тогтоогдсон байна.\nХарин орон нутагт зарим импортлогч, борлуулагч АИ-92-ийн үнийг 500 төгрөгөөр бууруулсан, үнийн самбараа шинэчлээгүй зэрэг зөрчил илэрчээ. Ашигт малтмал, газрын тосны газраас орон нутгийн станцуудад хандан үнийг тогтоосон хэмжээнд хүргэж бууруулах шаардлагыг өнөөдрийн дотор биелүүлэхийг анхааруулсан байна.\nИргэдийн санал гомдлын дагуу энгийн АИ-92-ийн үлдэгдэлтэй атлаа түгээлт хийхгүй байна гэх асуудлаар Монополын эсрэг газраар ахлуулсан хамтарсан ажлын хэсэг аж ахуйн нэгжүүдэд шуурхай шалгалт явуулахаар болжээ. Зохиомол хомсдол үүсгэсэн тохиолдолд газар дээр нь арга хэмжээ авахаа албаныхан онцолсон байна.\nЭнэ сард нийт 216 мянган тонн түлш, шатахуун захиалснаас АИ-92 90,500 тонн, дизель түлш 121,000 тонн эзэлж байгаа бол улсын нөөц АИ-92-ийн хувьд 18 хоног, дизель түлшний хувьд 40 хоногийн хэрэгцээг хангах хэмжээнд байна. Дизель түлшний үнэ арванхоёрдугаар сарын 15-наас литр тутамдаа 400 төгрөгөөр буурах чиглэл хэвээр байгаа юм.", "textEn": "The fuel task force held its regular meeting at the Ministry of Industry and Mineral Resources, where Deputy Minister B. Munkhtamir gave specific instructions on imports, reserves, distribution and implementation of the retail price cuts. Under the government decision, AI-92 petrol in Ulaanbaatar has fallen by MNT 600 per litre.\nThe Mineral Resources and Petroleum Authority inspected filling stations across the capital's six districts and found that 92 percent had updated their price boards. Some stations had not yet updated their displays because of damaged boards or delays, but inspections confirmed they were selling fuel at the reduced prices.\nIn the provinces, however, some importers and sellers had cut AI-92 prices by only MNT 500 or had not updated their boards. The authority warned provincial stations to bring prices down to the prescribed level within the day.\nFollowing public complaints that some sellers were holding regular AI-92 stocks without distributing them, a joint working group led by the antimonopoly agency will carry out urgent inspections of businesses. Officials stressed that measures will be taken on the spot where artificial shortages are created.\nOrders this month total 216,000 tonnes of fuel, including 90,500 tonnes of AI-92 and 121,000 tonnes of diesel, while national reserves cover 18 days of AI-92 and 40 days of diesel consumption. Diesel is still set to fall by MNT 400 per litre from December 15.", "time": "15 мин", "timeEn": "15 min", "title": "Шатахууны үнийн бууралтад тавих хяналтыг эрчимжүүлж, нийслэлийн ШТС-уудын 92 хувь самбараа шинэчилжээ", "titleEn": "Fuel price cut enforcement stepped up as 92 percent of capital stations update price boards"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=760", "text": "Монгол Улсын Ерөнхийлөгч асан У.Хүрэлсүх нэр хүндэд нь халдсан гэх мэдээллүүдийн үнэн зөвийг тогтоолгохоор шүүхэд хандсанаа нийгмийн сүлжээний хуудсаараа мэдэгдсэн тухай МОНЦАМЭ мэдээллээ. Тэрээр арваннэгдүгээр сарын 17-нд төрийн тэргүүний нэр хүндэд халдсан давтагдсан мэдээллүүдийг дурдан, албан тушаалаасаа чөлөөлөгдөхөө зарласан билээ.\nУлсын Их Хурал түүний хүсэлтийг арваннэгдүгээр сарын 19-нд хэлэлцэж, хуралдаанд оролцсон 104 гишүүний 96 нь дэмжсэнээр баталсан юм. Маргааш нь буюу арваннэгдүгээр сарын 20-нд Сүхбаатарын талбайд түүнийг хүндэтгэлтэйгээр үдэх ёслол болсон байна.\nЕрөнхийлөгчийн бүрэн эрхийг одоо Улсын Их Хурлын дарга С.Бямбацогт хэрэгжүүлж байгаа бөгөөд ээлжит бус Ерөнхийлөгчийн сонгууль хоёрдугаар сарын 25-нд болохоор товлогдоод байгаа тухай мэдээлэл гарч байна. Энэ нь Монголын ардчиллын түүхэн дэх анхны ээлжит бус Ерөнхийлөгчийн сонгууль болох юм.\nШүүхэд хандсан нь огцрох шалтгаан болсон гэх мэдээллүүдийн үнэн зөвийг хуулийн замаар тогтоолгох оролдлого гэж тайлбарлагдаж байна. Хэргийн явц, шүүхийн шийдвэрийн талаарх мэдээлэл цаашид тодорхой болох төлөвтэй байна.", "textEn": "Former President Ukhnaa Khurelsukh has filed a request with the court to establish the truth about the allegations that led to his resignation, MONTSAME reported, citing his announcement on social media. On November 17 he announced he would step down, citing repeated reports that he said had damaged the reputation of the head of state.\nParliament approved his request on November 19, with 96 of the 104 members present voting in favour. He was bid farewell with honours at a ceremony at Sukhbaatar Square on November 20.\nThe powers of the President are now being exercised by Parliament Speaker S. Byambatsogt, and an extraordinary presidential election is reported to be scheduled for February 25. It will be the first early presidential election in Mongolia's democratic history.\nThe court filing is described as an attempt to establish, through legal means, the truth of the reports said to have prompted the resignation. Details of the proceedings and any court decision are expected to become clear in due course.", "time": "30 мин", "timeEn": "30 min", "title": "Ерөнхийлөгч асан У.Хүрэлсүх нэр төрд нь халдсан гэх асуудлаар шүүхэд хандлаа", "titleEn": "Former President Khurelsukh takes his case to court"},
  {"cat": "ulstur", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=760", "text": "Өнөөдөр буюу арванхоёрдугаар сарын 9-нд Засгийн газрын ээлжит хуралдаан Төрийн ордонд болно. Мөн энэ өдөр Авлигын эсрэг олон улсын өдөр тохиож байгаа нь авлигатай тэмцэх бодлого, ил тод байдлын асуудлыг олон нийтийн анхаарлын төвд дахин оруулж байна.\nЭнэ долоо хоногт Улсын Их Хурлын байнгын хороод арванхоёрдугаар сарын 8, 9-нд хуралдаж байгаа бол нэгдсэн чуулганы хуралдаан 10, 11-нд болох хуваарьтай байна. Хуралдаануудаар хэлэлцэх асуудлуудад намуудын бүлэг даваа гарагт байр сууриа нэгтгэсэн билээ.\nМөн өнөөдөр Монгол, Оросын хооронд дипломат харилцаа тогтоосны 105 жилийн ойн хүрээнд яруу найрагч Ц.Хулангийн «Хулангийн үдэш» яруу найргийн цэнгүүн Оросын шинжлэх ухаан, соёлын төвд зохион байгуулагдана.\nМаргааш буюу арванхоёрдугаар сарын 10-нд Олон улсын хүний эрхийн өдөр, Ардчилал, хүний эрхийн өдөр тохиож, ардчилсан хувьсгалын ойд зориулсан уламжлалт барилдаан Монгол бөхийн өргөөнд болох хуваарьтай байна.", "textEn": "Today, December 9, the Cabinet will hold its regular meeting at the State Palace. The day is also International Anti-Corruption Day, bringing anti-corruption policy and transparency back into the centre of public attention.\nThis week Parliament's standing committees are meeting on December 8 and 9, while plenary sessions are scheduled for December 10 and 11. Party caucuses aligned their positions on the week's agenda at their meetings on Monday.\nAlso today, as part of the 105th anniversary of diplomatic relations between Mongolia and Russia, poet Ts. Khulan's poetry evening, 'Khulan's Evening', will be held at the Russian Centre of Science and Culture.\nTomorrow, December 10, marks International Human Rights Day and Democracy and Human Rights Day, and a traditional wrestling tournament dedicated to the anniversary of the Democratic Revolution is scheduled at the Mongolian Wrestling Palace.", "time": "45 мин", "timeEn": "45 min", "title": "Өнөөдөр Засгийн газрын ээлжит хуралдаан болж, Авлигын эсрэг олон улсын өдөр тохиож байна", "titleEn": "Cabinet meets today as International Anti-Corruption Day is marked"},
  {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Arranging%20capsules.jpg?width=760", "text": "Эрүүл мэндийн даатгалын сангаас хөнгөлөлттэй үнээр олгох эмийн жагсаалтыг шинэчлэн баталлаа. 2022 оноос хойш шинэчлэгдээгүй байсан жагсаалтаас хэрэглээ, ач холбогдол багатай 210 эмийг хасч, өргөн хэрэглээний 132 эмийг нэмж оруулсан бөгөөд шийдвэрийг Ерөнхий сайд Н.Учрал арванхоёрдугаар сарын 4-нд эм зүйн ажилтны их хурлын үеэр танилцуулсан байна.\nШинэ жагсаалтад даралт бууруулах, зүрхний дутагдал болон хэм алдагдлыг эмчлэх, холестерин бууруулах, цус шингэлэх зориулалттай амлодипин, лизиноприл, лозартан, бисопролол, аторвастатин, розувастатин, клопидогрел, ривароксабан зэрэг эмүүд багтжээ. Нийт жагсаалтад 591 төрлийн эм багтаж, үүнээс худалдааны нэршлийн 289 эмийн үнийг сангаас 100 хувь хариуцахаар болсон байна.\nШинэ зохицуулалтаар зүрх судасны эмгэг, чихрийн шижин, хорт хавдар зэрэг архаг өвчний эмийг 70 хувийн хөнгөлөлттэй үнээр авах боломжтой болж, нөхцөл хангасан иргэд хамтын төлбөрөөс бүрэн чөлөөлөгдөх юм. Шийдвэр ирэх оны нэгдүгээр сарын 1-нээс хэрэгжинэ.\n2025 оны байдлаар 874 мянган иргэн буюу хүн амын 24.3 хувь нь хөнгөлөлттэй үнээр эм авсан бол хөнгөлөлттэй эмийн төсөв 2027 онд 248 тэрбум төгрөгт хүрэхээр батлагджээ. Даатгуулагчид 1818.mn сайтаас эмийн нөөцтэй эмийн санг хайх боломжтой болсон байна.", "textEn": "The list of medicines supplied at subsidised prices through the Health Insurance Fund has been renewed and approved. From the list, unchanged since 2022, 210 drugs of low use and importance were removed and 132 widely used medicines added; Prime Minister N. Uchral presented the decision on December 4 at the congress of pharmaceutical workers.\nThe new list includes amlodipine, lisinopril, losartan, bisoprolol, atorvastatin, rosuvastatin, clopidogrel and rivaroxaban, used to lower blood pressure, treat heart failure and rhythm disorders, reduce cholesterol and thin the blood. The list now covers 591 types of medicine, of which the fund will cover 100 percent of the price of 289 products under their trade names.\nUnder the new rules, medicines for chronic conditions such as cardiovascular disease, diabetes and cancer will be available at a 70 percent discount, and eligible citizens will be fully exempt from co-payments. The decision takes effect on January 1 next year.\nIn 2025, some 874,000 citizens, or 24.3 percent of the population, bought medicines at subsidised prices, and the budget for subsidised medicines will reach MNT 248 billion in 2027. Insured people can now search the 1818.mn website for pharmacies holding a medicine in stock.", "time": "50 мин", "timeEn": "50 min", "title": "Хөнгөлөлттэй эмийн жагсаалтыг шинэчиллээ: 210 эмийг хасч, өргөн хэрэглээний 132 эмийг нэмлээ", "titleEn": "Subsidised medicines list renewed: 210 drugs removed, 132 widely used ones added"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Building%20Exterior%20SD%2C%20AMC%20Hospital%20Shanghai.jpg?width=760", "text": "Нийслэлийн 2027 оны төсвийг «Иргэн төвтэй байх» зарчмаар боловсруулж батлуулсан бөгөөд ирэх онд эрүүл мэнд, нийгмийн дэд бүтцийн хүртээмжийг нэмэх зорилгоор 192.3 тэрбум төгрөгийн 61 төсөл хэрэгжүүлэхээр болсон тухай МОНЦАМЭ мэдээллээ. Үүнээс эрүүл мэндийн салбарт 86 тэрбум төгрөг зарцуулахаар төсөвлөжээ.\nЭрүүл мэндийн салбарт нийт 21 төсөл хэрэгжих бөгөөд эмнэлгүүдэд их болон урсгал засвар хийж, тоног төхөөрөмжийг шинэчлэх юм байна. Эрүүл мэндийн хоёр цогцолбор, Аддиктологийн төв, Баянзүрхийн 50 ортой эмнэлэг, Баянгол дүүргийн Хүүхдийн эмнэлгийн барилгыг 2027 онд эхлүүлэх бөгөөд нийт долоон эмнэлэг барихаар төлөвлөжээ.\nТөрсний дараах эх, нярайн сэргээн засах төвийн барилгыг үргэлжлүүлэх бол хороо, өрхийн эмнэлэг, цагдаагийн хэсэг нэг дор байрлах гурван цогцолбор барилгыг ирэх онд ашиглалтад оруулах юм байна.\nИнгэснээр эмнэлгийн хүртээмж, эх, хүүхдийн эрүүл мэндийн тусламж, оношилгооны чадавх нэмэгдэж, төрийн болон анхан шатны эрүүл мэндийн үйлчилгээ нэг цэгт, гэрт ойр болохыг хотын удирдлага тооцож байна. Нийгэм, соёл, спортод 32.9, төрийн үйлчилгээнд 54.8, онцгой байдалд 18.6 тэрбум төгрөг тус тус төсөвлөгджээ.", "textEn": "Ulaanbaatar's 2027 budget was drafted and approved on a 'citizen-centred' principle, and next year 61 projects worth MNT 192.3 billion will be implemented to improve access to health and social infrastructure, MONTSAME reported. Of this, MNT 86 billion is budgeted for the health sector.\nA total of 21 health projects will be carried out, with major and routine repairs to hospitals and renewal of equipment. Two health complexes, the Addictology Centre, a 50-bed hospital in Bayanzurkh and the Bayangol district Children's Hospital will be started in 2027, with seven hospitals to be built in all.\nConstruction of the postnatal mother-and-newborn rehabilitation centre will continue, while three complex buildings housing a khoroo clinic, family health centre and police unit together will be commissioned next year.\nThe city expects this to improve hospital access, maternal and child healthcare and diagnostic capacity, bringing state and primary healthcare services together at one point, closer to home. A further MNT 32.9 billion is budgeted for society, culture and sport, MNT 54.8 billion for public services and MNT 18.6 billion for emergency services.", "time": "1 цаг", "timeEn": "1 hour", "title": "Нийслэл 2027 онд эрүүл мэндийн салбарт 86 тэрбум төгрөг зарцуулж, долоон эмнэлэг барина", "titleEn": "Capital to spend MNT 86 billion on health in 2027 and build seven hospitals"},
  {"cat": "edzasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Green%20space%2C%20Hainburn%20Park%20-%20geograph.org.uk%20-%208249457.jpg?width=760", "text": "Нийслэл 2027 онд хотын төв болон захын дүүргүүдэд 12 ногоон байгууламж байгуулж, нийтийн эзэмшлийн талбайг тохижуулахад 16.6 тэрбум төгрөг зарцуулахаар төсөвт тусгалаа. Ногоон байгууламж, нийтийн эзэмшлийн талбайн долоон төслөөс дөрвийг нь ирэх онд дуусгахаар төлөвлөсөн байна.\nТодруулбал, Налайх, Шинэ Хан-Уул, Үндэсний цэцэрлэгт хүрээлэнг тохижуулж, дөрвөн дүүргийн ногоон байгууламж, нийтийн эзэмшлийн талбайг шинэчлэх бол Баянхошуунд хөлбөмбөгийн талбай бүхий спорт цогцолбор барих юм байна. Мөн дөрвөн дүүргийн зургаан байршилд хөв, цөөрөм байгуулж, үерийн усыг хуримтлуулан ногоон байгууламжийн усалгаанд ашиглахаар төлөвлөжээ.\n2027 онд ногоон байгууламжийн арчилгааны зардлыг 200 сая төгрөгөөс 2.3 тэрбум төгрөг болгож нэмэгдүүлснээр нэг хүнд ногдох ногоон байгууламжийн талбайг 5.9 ам метрээс 10 ам метр хүргэх зорилт тавьсан байна. Жуковын талбайн тохижилт дуусаж, ирэх хавар иргэд чөлөөт цагаа өнгөрүүлэх шинэ орчин бүрдэх аж.\nТөр, хувийн хэвшлийн түншлэлээр «Рио Тинто» компани хотын хоёр байршилд ногоон байгууламж хийхээс гадна «Ногоон нуур» орчимд 5.7 га талбайг хамарсан томоохон цэцэрлэгт хүрээлэнгийн бүтээн байгуулалтыг 2027 онд эхлүүлэх юм байна.", "textEn": "The capital has budgeted MNT 16.6 billion to create 12 green spaces in central and outlying districts in 2027 and to improve public areas. Four of the seven green-space and public-area projects are scheduled for completion next year.\nNalaikh, New Khan-Uul and the National Garden Park will be improved, green spaces and public areas in four districts renewed, and a sports complex with a football pitch built in Bayankhoshuu. Reservoirs and ponds will also be created at six locations in four districts to collect floodwater for irrigating green spaces.\nGreen-space maintenance funding will rise from MNT 200 million to MNT 2.3 billion in 2027, with the aim of increasing green space per person from 5.9 to 10 square metres. Landscaping of Zhukov Square has been completed, and a new leisure environment will be ready for residents next spring.\nUnder a public-private partnership, Rio Tinto will create green spaces at two locations in the city, while construction of a large 5.7-hectare park near Green Lake will begin in 2027.", "time": "1 цаг", "timeEn": "1 hour", "title": "Нийслэл 2027 онд 12 ногоон байгууламж байгуулахад 16.6 тэрбум төгрөг зарцуулна", "titleEn": "Capital to spend MNT 16.6 billion on 12 green spaces in 2027"},
  {"cat": "delhii", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/CMA%20CGM%20Kerguelen%2C%20Container%20Terminal%20Burchardkai%2C%20Hamburg%20%28P1080471%29.jpg?width=760", "text": "Хятадын худалдааны ашиг энэ оны эхний 11 сард 1.16 их наяд ам.долларт хүрч, дээд хэмжээ тогтоосон тухай тус улсын гаалийн байгууллагын мягмар гарагт танилцуулсан мэдээлэлд дурджээ. Ингэснээр 2025 онд тогтоосон 1.18 их наяд ам.долларын жилийн дээд амжилтыг давах нь бараг тодорхой болоод байна.\nАрваннэгдүгээр сард экспорт өмнөх оны мөн үеэс 30.2 хувиар өсөж 429.7 тэрбум ам.долларт хүрсэн бол импорт 41.8 хувиар өсчээ. Сарын худалдааны ашиг 117.5 тэрбум ам.доллар болж, аравдугаар сарын 105.3 тэрбум ам.доллараас өссөн байна.\nӨсөлтийг хиймэл оюуны өсөлттэй холбоотой хагас дамжуулагч болон цахилгаан автомашин зэрэг өндөр технологийн бүтээгдэхүүний эрэлт дэмжсэн гэж шинжээчид тайлбарлаж байна. Эхний 11 сард хагас дамжуулагчийн экспорт үнийн дүнгээр 112 хувиар, автомашины экспорт 52 хувиар өссөн бол Европын Холбоо руу чиглэсэн экспорт арваннэгдүгээр сард 24.6 хувь, АНУ руу чиглэсэн экспорт 40.2 хувиар өсчээ.\nГэвч их хэмжээний ашиг нь худалдааны түншүүдтэй үүсэх маргааныг дахин өдөөж болзошгүйг ажиглагчид анхааруулж байна. Зарим улс тэнцвэргүй байдлыг бууруулахын тулд тариф, импортын квот тогтоогоод байгаа юм.", "textEn": "China's trade surplus reached a record USD 1.16 trillion in the first 11 months of the year, according to customs data released on Tuesday. The figure puts the country on course to beat the 2025 full-year record of USD 1.18 trillion.\nExports in November rose 30.2 percent from a year earlier to USD 429.7 billion, while imports increased 41.8 percent. The monthly surplus widened to USD 117.5 billion, from USD 105.3 billion in October.\nAnalysts say growth was supported by demand for high-tech goods such as semiconductors linked to the artificial intelligence boom, and electric vehicles. In the first 11 months, semiconductor exports rose 112 percent in value and automotive exports 52 percent, while November exports to the European Union rose 24.6 percent and those to the United States 40.2 percent.\nObservers warn, however, that the large surplus risks renewed friction with trade partners. Some countries have already introduced tariffs or import quotas to reduce the imbalance and protect domestic industries.", "time": "25 мин", "timeEn": "25 min", "title": "Хятадын худалдааны ашиг эхний 11 сард 1.16 их наяд ам.долларт хүрч дээд хэмжээ тогтоолоо", "titleEn": "China's trade surplus hits record USD 1.16 trillion in first 11 months"},
  {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Samsung%20Focus%20and%20Google%20Nexus%20S.jpg?width=760", "text": "Их Британийн Засгийн газар 16-гаас доош насны хүүхдүүдэд нийгмийн сүлжээний хаяг нээхийг 2027 оны тавдугаар сарын 26-наас хориглох журмыг парламентад өргөн барихаа зарлалаа. Шинэ журмаар хамрагдах үйлчилгээ нь өндөр үр дүнтэй нас шалгах аргыг хэрэглэж, 16-гаас доош насныхныг платформоосоо хасах үүрэгтэй болох юм.\nХоригт YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Threads, Twitch болон анх удаа нэрлэгдсэн Discord, Pinterest зэрэг платформ багтах төлөвтэй байна. Харин мессежний апп, боловсролын үйлчилгээ, Spotify, Duolingo, Strava зэрэг үйлчилгээ хамрагдахгүй аж.\nЕрөнхий сайд Энди Бёрнем «Хүүхэд бүр хортой агуулга, цахим махчин, нийгмийн сүлжээний байнгын дарамтад өртөлгүйгээр хүүхэд насаа эдлэх эрхтэй» гэж мэдэгдсэн бол Соёл, хэвлэл, спортын сайд Лиза Нанди технологийн аваргуудын ашгаас хүүхдийг түрүүнд тавьж байгаагаа онцоллоо.\nЖурам зөрчсөн компаниудад 18 сая фунт стерлинг буюу дэлхийн орлогынх нь 10 хувь хүртэлх торгууль ногдуулах бөгөөд хяналтыг Ofcom хэрэгжүүлж, хамрагдах платформуудын эцсийн жагсаалтыг тавдугаар сарын 7-нд зарлах юм. Мөн 16-гаас доош насныхны танихгүй хүнтэй харилцах, шууд дамжуулалт хийхийг хязгаарлах нэмэлт журам гарахаар болжээ.", "textEn": "The UK government has announced regulations, to be laid before Parliament, banning children under 16 from holding social media accounts from 26 May 2027. Services in scope will have to use highly effective age checks to stop under-16s from using their platforms.\nThe ban is expected to cover YouTube, X, Facebook, Instagram, Snapchat, TikTok, Reddit, Threads and Twitch, as well as Discord and Pinterest, named for the first time. Messaging apps, educational services and platforms such as Spotify, Duolingo and Strava will be spared.\nPrime Minister Andy Burnham said every child deserved to enjoy childhood without harmful content, online predators or the constant pressure of social media, while Culture Secretary Lisa Nandy stressed that children were being put before the profits of tech giants.\nCompanies that fail to comply face fines of up to GBP 18 million or 10 percent of qualifying worldwide revenue, enforced by Ofcom, which will publish the final list of affected platforms on May 7. Further regulations will also restrict under-16s from communicating with strangers and livestreaming themselves.", "time": "35 мин", "timeEn": "35 min", "title": "Их Британи 16-гаас доош насныханд нийгмийн сүлжээг 2027 оны тавдугаар сараас хориглоно", "titleEn": "UK to ban social media for under-16s from May 2027"},
  {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kyiv%20city%20view%2024%20October%202016.jpg?width=760", "text": "Украины Ерөнхийлөгч Володимир Зеленський АНУ-ын Ерөнхийлөгч Дональд Трамп Засгийн газрын санхүүжилт зогсвол Украинд үзүүлэх тусламжаа танана гэж анхааруулсны хариуд Вашингтоныг Киевт бус Москвад дарамт үзүүлэхийг уриаллаа. Тэрээр Финландын Ерөнхий сайд Петтери Орпотай Хельсинкид хамтарсан хэвлэлийн бага хурал хийх үеэрээ байр сууриа илэрхийлсэн байна.\nЗеленський «Бидэнд дарамт үзүүлэх нь үр дүнгүй, учир нь бид энх тайвныг дэмждэг, энх тайвныг хүсдэг. Бид хохирогч, Орос бол түрэмгийлэгч» гэж хэлээд, Оросын эсрэг шинэ хориг арга хэмжээ авахыг уриалжээ. Тэрээр мөн зарим холбоотныг Москватай яриа хэлэлцээ эрэлхийлж байна гэж шүүмжилж, дарамтын стратегийг бүх түнш дэмжих эсэхт эргэлзэж байгаагаа илэрхийлсэн байна.\nЗеленський Финландад болсон Украины иргэний хамгаалалтын хоргодох байрны эвслийн дээд хэмжээний уулзалтад оролцсон бөгөөд 25 улс, олон улсын байгууллагын эвсэл Украинд хоргодох байр барих, нүүдлийн хоргодох байр нийлүүлэхэд 115 сая евро амласан тухай мэдэгдлээ.\nТрамп даваа гарагт хэрэв Конгресс санхүүжилтийг зогсоохоос сэргийлж чадахгүй бол засаг захиргаа нь Европ, Ази, Африкаас цэргээ татах, Украинд үзүүлэх тусламжаа зогсооход хүрнэ гэж мэдэгдсэн билээ. Оросын цохилт Украины эрчим хүчний сүлжээг гэмтээж, өвлийн бэлтгэл нь Киевт тулгамдсан асуудал хэвээр байна.", "textEn": "Ukrainian President Volodymyr Zelenskyy has urged Washington to pressure Moscow instead of Kyiv, after US President Donald Trump threatened to cut aid to Ukraine if Congress fails to prevent a government shutdown. He spoke at a joint news conference with Finnish Prime Minister Petteri Orpo in Helsinki.\nZelenskyy said it was time to pressure Russia, adding that pressuring Ukraine did not work because it supported peace and wanted peace, that Ukraine was the victim and Russia the aggressor, and called for new sanctions on Russia. He also criticised some allies for seeking dialogue with Moscow and questioned whether all partners would pursue a strategy of pressure.\nZelenskyy was in Finland for a Civil Protection Shelter Coalition summit, where a group of 25 European countries and international organisations pledged 115 million euros to build bunkers and supply mobile shelters to Ukraine, he said.\nTrump said on Monday that if Congress failed to avert a shutdown, his administration would be forced to move troops from Europe, Asia and Africa and suspend aid, including to Ukraine. Russian strikes continue to damage Ukraine's energy grid, making winter preparations an urgent issue for Kyiv.", "time": "40 мин", "timeEn": "40 min", "title": "Зеленський АНУ-ыг Украинд бус Орост дарамт үзүүлэхийг уриаллаа", "titleEn": "Zelenskyy urges US to pressure Russia, not Ukraine"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ebola%20lab%20visit%20150123-A-QE750-004.jpg?width=760", "text": "Нигерийн Эрүүл мэндийн яам шинэ тохиолдол бүртгэгдэлгүй 42 хоног өнгөрсний дараа тус улсыг Эбола вирусийн халдвараас ангид болсныг зарлалаа. Дэлхийн эрүүл мэндийн байгууллагын журмаар халдварын дэгдэлт дууссаныг зарлахад сүүлчийн тохиолдлоос хойш 42 хоног буюу хоёр дахин 21 хоногийн инкубацийн хугацаа өнгөрсөн байх шаардлагатай байдаг.\nЭнэ удаагийн тохиолдол нь аравдугаар сарын 20-нд нийслэл Абужад бүртгэгдсэн, Угандагаар дамжин ирсэн 42 настай эмэгтэйн зөөвөрлөгдсөн Бундибугё омгийн халдвар байв. Өвчтөнийг аравдугаар сарын 26-нд эмнэлгийн нүүлгэн шилжүүлэлтээр шилжүүлсэн бөгөөд түүнээс хойш шинэ тохиолдол гараагүй байна.\nХалдвартай хүний ойрын хавьтал болсон 62 хүн бүгд 21 хоногийн хяналтын хугацааг дуусгасан бөгөөд хоёрдогч халдвар, эмнэлгийн ажилтны халдвар, нас баралт бүртгэгдээгүй гэж Нигерийн Өвчин хяналт, сэргийлэлтийн төв мэдээллээ. Сэжигтэй долоон тохиолдлын шинжилгээ ч сөрөг гарсан байна.\nАфрикийн Өвчин хяналт, сэргийлэлтийн төв Нигерийг халдварыг амжилттай таслан зогсоосонд баяр хүргэж, тус улсын бэлэн байдал, шуурхай зохицуулалттай хариу арга хэмжээг онцоллоо. Зарлалыг Эрүүл мэндийн сайд Мухаммад Али Пате Абужад болсон нянгийн эсрэг тэсвэржилтийн сайд нарын бага хурлын нээлтийн үеэр хийсэн байна.", "textEn": "Nigeria's Ministry of Health has declared the country Ebola-free after 42 days without a new case. Under World Health Organization protocols, an outbreak can be declared over after 42 days, twice the 21-day incubation period, without a new confirmed infection.\nThe case in question was an imported Bundibugyo strain infection confirmed in Abuja on October 20, involving a 42-year-old woman who had travelled from Uganda. The patient was medically evacuated on October 26, and no new case has been recorded since.\nAll 62 identified contacts completed the required 21-day monitoring period, with no secondary transmission, no infections among healthcare workers and no deaths, the Nigeria Centre for Disease Control and Prevention said. Seven suspected cases also tested negative.\nThe Africa Centres for Disease Control and Prevention congratulated Nigeria on successfully containing the virus, commending its preparedness and swift, coordinated response. Health Minister Muhammad Ali Pate made the announcement in Abuja at the opening of a ministerial conference on antimicrobial resistance.", "time": "55 мин", "timeEn": "55 min", "title": "Нигери улс 42 хоног шинэ тохиолдол бүртгэгдээгүй тул Эболагаас ангид болсноо зарлалаа", "titleEn": "Nigeria declares itself Ebola-free after 42 days without a new case"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20search%20vessel%20Havila%20Harmony.%20Source%20ATSB%2C%20image%20by%20Fugro.jpg?width=760", "text": "Малайзын Тээврийн яам алга болсон Malaysia Airlines компанийн MH370 нислэгийн онгоцны эрлийг дахин эхлүүлснээ даваа гарагт мэдэгдлээ. Эрлийг Энэтхэгийн далайн өмнөд хэсэгт, онгоц байх магадлал хамгийн өндөр гэж тооцоолсон бүсэд гүн далайн эрлийн хөлөг онгоцоор нийт 60 хоногийн хугацаанд үе шаттайгаар явуулах юм.\nMH370 онгоц 2014 онд Куала Лумпураас Бээжин рүү нисэх замдаа 239 хүнтэй алга болсон нь нисэхийн түүхэн дэх хамгийн том нууцуудын нэг хэвээр байна. Онгоцонд байсан хүмүүсийн ар гэрийнхэн өнөөг хүртэл хариулт хүлээсээр байгаа юм.\nХохирогчдын гэр бүлийн бүлэг эрэл дахин эхэлснийг мэдэгдэж, чухал олдвор, мэдээлэл гарвал гэр бүлүүдэд мэдэгдэхээ илэрхийлжээ. Гэр бүлүүд хариулт олдоно гэсэн итгэлээ хадгалсаар байгаагаа хэлж байна.\nЭрлийг гүн далайн судалгааны Ocean Infinity компани гүйцэтгэхээр сонгогдсон бөгөөд одоогоор тус компани болон Malaysia Airlines тайлбар хийгээгүй байна.", "textEn": "Malaysia's transport ministry said on Monday that the search for Malaysia Airlines Flight MH370 has resumed. The search will be carried out intermittently over a cumulative 60 days in the southern Indian Ocean, in the area identified as having the highest probability of locating the aircraft, by a deep-sea search vessel.\nFlight MH370 disappeared in 2014 on its way from Kuala Lumpur to Beijing with 239 people on board and remains one of the greatest mysteries in aviation history. The families of those on board are still waiting for answers.\nA families' group announced that the search was resuming and said families would be notified of any significant findings or developments. Families say they remain hopeful that answers will be found.\nThe deep-sea exploration firm Ocean Infinity has been chosen to conduct the search; neither it nor Malaysia Airlines has commented yet.", "time": "1 цаг", "timeEn": "1 hour", "title": "Алга болсон MH370 онгоцны эрлийг дахин эхлүүллээ", "titleEn": "Search for missing flight MH370 resumes"},
  {"cat": "soyol", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Alexander%20Seteykin%20at%20BUBBLE%20comic%20book%20store%20in%20Moscow%202025.jpg?width=760", "text": "«Batman: The Dark Knight Returns», «Sin City», «300» зэрэг алдарт бүтээлээрээ дэлхийд танигдсан Америкийн комикс бүтээгч Фрэнк Миллер ням гарагт Нью-Йорк хотын эмнэлэгт 69 насандаа таалал төгссөн тухай түүний ах Стив Миллер мягмар гарагт мэдэгдлээ. Үхлийн шалтгааныг атеросклерозын зүрх судасны өвчин гэж мэдээлсэн байна.\nМиллер 1957 онд Мэрилэнд мужид төрж, Вермонтод өссөн бөгөөд 1979 оноос «Daredevil» комиксыг зурж нэрд гарсан юм. 1986 онд гарсан «The Dark Knight Returns» нь Бэтмэний дүр төрхийг эрс шинэчилж, комиксын урлагт шинэ чиглэл нээсэн бүтээлд тооцогддог.\nТүүний «Sin City» нь Роберт Родригестай хамтран найруулсан киногоороо, «300» нь Спартын дайчдын тухай түүхээрээ Зак Снайдерын найруулсан кино болж дэлгэцнээ гарч, өргөн үзэгчдэд хүрсэн билээ. Тэрээр мөн «RoboCop 2», «RoboCop 3» киноны зохиолыг бичилцсэн байна.\nФрэнк Миллер Инк компанийн гүйцэтгэх захирал Силенн Томас «Тэрээр аливаа нэг хэрэгслээс давсан цорын ганц урлагийн хараатай байсан бөгөөд дэлхийн уран бүтээлчдэд арилшгүй ул мөр үлдээлээ» гэж мэдэгдэлдээ дурджээ. Түүний намтар ном «Push the Wall» энэ онд хэвлэгдсэн байна.", "textEn": "American comic book creator Frank Miller, known worldwide for 'Batman: The Dark Knight Returns', 'Sin City' and '300', died on Sunday at a New York hospital at the age of 69, his brother Steve Miller said on Tuesday. The cause of death was given as atherosclerotic cardiovascular disease.\nMiller was born in Maryland in 1957 and raised in Vermont, rising to prominence drawing 'Daredevil' from 1979. His 1986 work 'The Dark Knight Returns' radically reimagined Batman and is regarded as a work that opened a new direction in comic art.\nHis 'Sin City' reached wide audiences through the films he co-directed with Robert Rodriguez, while '300', his story of Spartan warriors, was adapted for the screen by Zack Snyder. He also co-wrote the scripts for 'RoboCop 2' and 'RoboCop 3'.\nSilenn Thomas, chief executive of Frank Miller Ink, said he possessed a singular artistic vision that transcended any one medium and left an indelible mark on artists around the world. His autobiography, 'Push the Wall', was published this year.", "time": "2 цаг", "timeEn": "2 hours", "title": "«300», «Sin City»-ийн зохиогч, комиксын нэрт бүтээгч Фрэнк Миллер 69 насандаа таалал төгслөө", "titleEn": "Frank Miller, creator of '300' and 'Sin City', dies at 69"},
  {"cat": "sport", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Female%20Tennis%20Player%20About%20to%20Serve%20%286736686675%29.jpg?width=760", "text": "Монголын талбайн теннисний тамирчид олон улсын тэмцээнээс нийт 24 медаль хүртсэн амжилт үзүүллээ. Тамирчид гурван алт, долоон мөнгө, 14 хүрэл медаль хүртсэн тухай мэдээлэгдэж байна.\nТалбайн теннис нь Монголд сүүлийн жилүүдэд хүүхэд, залуусын дунд сонирхол нь өсч байгаа спортын нэг бөгөөд дотоодын тамирчид олон улсын тэмцээнд тогтмол оролцох нь туршлага хуримтлуулах, чансаагаа ахиулахад чухал ач холбогдолтой юм.\nОлон улсын тэмцээнээс нэг дор 24 медаль хүртсэн нь багийн бэлтгэл, дасгалжуулалтын ажлын үр дүнг харуулж байна. Ялангуяа өсвөрийн тамирчдын амжилт нь спортын ирээдүйн залгамж халааг бэлтгэхэд чухал дохио болдог.\nТэмцээний дэлгэрэнгүй дүн, медаль хүртсэн тамирчдын нэрсийг холбооноос цаашид тодруулж мэдээлэх төлөвтэй байна. Тамирчид эх орондоо ирсний дараа дараагийн тэмцээний бэлтгэлдээ орох юм.", "textEn": "Mongolia's tennis players have won a total of 24 medals at an international tournament, taking three gold, seven silver and fourteen bronze medals, it has been reported.\nTennis is a sport whose popularity among children and young people in Mongolia has been growing in recent years, and regular participation in international tournaments is important for domestic players to gain experience and improve their rankings.\nWinning 24 medals at a single international event reflects the results of team preparation and coaching work. Success by junior players in particular is an important signal for preparing the sport's next generation.\nThe federation is expected to release the detailed results and the names of the medallists in due course. After returning home, the players will begin preparations for their next tournaments.", "time": "20 мин", "timeEn": "20 min", "title": "Талбайн теннисний тамирчид олон улсын тэмцээнээс 3 алт, 7 мөнгө, 14 хүрэл медаль хүртлээ", "titleEn": "Mongolian tennis players win 3 gold, 7 silver and 14 bronze medals at international event"},
  {"cat": "sport", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Competitions%20in%20judo%20at%20the%202016%20Olympics%2006.jpg?width=760", "text": "Монголын спортын салбарын оны шилдгүүдийг шалгаруулах «Бөртэ чоно-2026» тэргүүн дээд шагнал гардуулах ёслол арванхоёрдугаар сарын 12-нд «Чингис» зочид буудалд болно. Ёслол нь тухайн жилийн спортын амжилтыг дүгнэж, шилдэг тамирчин, дасгалжуулагч, багийг алдаршуулдаг уламжлалт арга хэмжээ юм.\nЭнэ жил Монголын тамирчид тив, дэлхийн тэмцээнүүдэд олон амжилт үзүүлсэн бөгөөд жүдочид оны сүүлийн «Их дуулга» тэмцээнээс нэг мөнгө, хоёр хүрэл медаль хүртэж, багийн дүнгээр дөрөвдүгээр байрт шалгарсан нь сүүлийн тод амжилтуудын нэг боллоо. Сүмогийн талбарт ч монгол бөх сонирхогчдын ёкозүна цол хүртсэн амжилт гарсан билээ.\n«Бөртэ чоно» шагнал нь спортын салбарын хамгийн нэр хүндтэй шагналуудын нэг бөгөөд ёслолд тамирчид, дасгалжуулагчид, спортын байгууллагын төлөөлөл оролцдог. Шагналын эздийг салбарын мэргэжилтнүүдийн үнэлгээгээр тодруулдаг.\nМөн арванхоёрдугаар сарын 12-нд Монгол бөхийн өргөөнд Монголын үндэсний бөхийн холбооны «Алтан цом» барилдаан болох хуваарьтай байгаа нь спортын баярын өдрийг улам өргөн болгох юм.", "textEn": "The 'Burte Chono 2026' top awards ceremony, honouring the best of Mongolia's sports sector for the year, will be held on December 12 at the Chinggis Khaan Hotel. The ceremony is a traditional event that sums up the year's sporting achievements and celebrates the best athletes, coaches and teams.\nMongolian athletes have achieved much at continental and world events this year, and the judokas' one silver and two bronze medals and fourth place in the team standings at the year's final Grand Slam are among the latest highlights. In sumo, too, a Mongolian wrestler earned the title of amateur yokozuna.\nThe Burte Chono award is one of the most prestigious honours in Mongolian sport, and the ceremony brings together athletes, coaches and representatives of sports organisations. Winners are selected on the assessment of specialists in the field.\nAlso on December 12, the Mongolian National Wrestling Federation's 'Golden Cup' tournament is scheduled at the Mongolian Wrestling Palace, adding to the day's sporting celebrations.", "time": "2 цаг", "timeEn": "2 hours", "title": "Спортын оны шилдгүүдийг тодруулах «Бөртэ чоно-2026» ёслол арванхоёрдугаар сарын 12-нд болно", "titleEn": "'Burte Chono 2026' awards to honour the year's best in Mongolian sport on December 12"},
  {"cat": "soyol", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Japan%20Mongolia%20Folk%20Museum%20Tanto%20exhibition%20ac%20%281%29.jpg?width=760", "text": "Монгол Улсын төр, нийгмийн нэрт зүтгэлтэн, Ерөнхий сайд асан Ж.Батмөнхийн мэндэлсний 100 жилийн ойд зориулсан «Жамбын Батмөнх-100 жил» тусгай үзэсгэлэн Монголын Үндэсний музейд арванхоёрдугаар сарын 8-нд нээгдлээ. Үзэсгэлэн Засгийн газрын 2026 оны 15 дугаар тогтоолын хүрээнд зохион байгуулагдаж байна.\nҮзэсгэлэнгээр түүний амьдрал, ажил үйлс, төр нийгмийн зүтгэлтний замнал болон XX зууны Монголын түүхэнд оруулсан хувь нэмрийг эд өлгийн зүйлс, гэрэл зураг, архивын баримтаар дамжуулан толилуулж байгаа юм. Үндэсний музейн сан хөмрөгөөс 80 гаруй биет үзмэр, 10 гэрэл зураг, Архивын ерөнхий газраас 32 түүхэн гэрэл зураг, архивын баримт, Увс аймгийн музейгээс 20 биет үзмэр, Батмөнх сангаас таван биет үзмэр, 10 гаруй гэрэл зураг дэлгэгджээ.\nНээлтийн үеэр Улсын Их Хурлын гишүүн Б.Заяабал Ж.Батмөнх агсан тухайн үед эрх мэдлээсээ татгалзаж, ард түмний эрх чөлөө, ардчилсан нийгмийн төлөөх өөрчлөлтийг дэмжсэнийг онцолсон бол музейн захирал Д.Отгонсүрэн музейн үүрэг, ач холбогдлын талаар үг хэллээ.\nЖ.Батмөнх 1926 онд одоогийн Увс аймгийн Хяргас суманд мэндэлсэн бөгөөд 1990 оны ардчилсан хувьсгалын үед хүч хэрэглэхгүй байх хатуу байр суурь баримталсан нь шилжилт тайван замаар өрнөх боломжийг нээсэн гэж түүхчид үздэг. Үзэсгэлэн энэ сарын 18-ныг хүртэл үргэлжилнэ.", "textEn": "The special exhibition 'Jambyn Batmunkh – 100 Years', dedicated to the 100th anniversary of the birth of the prominent statesman and former Prime Minister J. Batmunkh, opened at the National Museum of Mongolia on December 8. The exhibition is organised under Government Resolution No. 15 of 2026.\nIt presents his life, work and path as a statesman, and his contribution to Mongolia's twentieth-century history, through artefacts, photographs and archival documents. On display are more than 80 artefacts and 10 photographs from the National Museum's collection, 32 historical photographs and archival documents from the General Archives Authority, 20 artefacts from the Uvs Province Museum, and five artefacts and more than 10 photographs from the Batmunkh Foundation.\nAt the opening, MP B. Zayaabal noted that Batmunkh relinquished power and supported change toward a free, democratic society, while museum director D. Otgonsuren spoke about the museum's role and importance.\nBatmunkh was born in 1926 in what is now Khyargas soum, Uvs Province, and historians credit his firm stance against the use of force during the 1990 democratic revolution with opening the way for a peaceful transition. The exhibition runs until December 18.", "time": "3 цаг", "timeEn": "3 hours", "title": "«Жамбын Батмөнх-100 жил» тусгай үзэсгэлэн Үндэсний музейд нээгдэж, энэ сарын 18 хүртэл үргэлжилнэ", "titleEn": "'Jambyn Batmunkh – 100 Years' special exhibition opens at the National Museum"},
  {"cat": "tech", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Carina%20Nebula%20Complex%20from%20Roman%20Space%20Telescope%20%28APOD%202026-12-08%29.jpg?width=760", "text": "АНУ-ын сансар судлалын NASA агентлаг «Нэнси Грейс Роман» сансрын дурангийн авсан анхны зургуудыг арванхоёрдугаар сарын 7-нд Сан-Францискод болсон Америкийн геофизикийн холбооны хурлын үеэр танилцууллаа. Дуран энэ оны наймдугаар сарын сүүлээр хөөрсөн бөгөөд Дэлхийгээс нэг сая милийн зайд байрлах цэгт ажиллаж байна.\nАнхны багцад Карина мананцар, Том Магелланы үүл, Орион мананцар болон Сүүн замын төвийн зургууд багтжээ. Сүүн замын зүрхийг харуулсан зураг нь 10 тэрбум гаруй пикселээс бүрдэж, 300 сая одыг агуулсан бол Том Магелланы үүлний зураг 4,600 гэрлийн жилийн өргөнтэй хэсгийг хамарсан байна.\n«Роман» дурангийн харах талбай нь 36 жил ажиллаж байгаа «Хаббл» дурангийнхаас 100 дахин том бөгөөд 2.4 метрийн гол тольтой. Туршилтын коронограф багаж нь оддын хурц гэрлийг дарж, тойрог гарагуудын тусгалыг барих чадвараа Бета Карина одны зургаар харуулсан байна.\nДурангийн тохируулгын ажил дуусч, шинжлэх ухааны үндсэн ажиглалт 2027 оны нэгдүгээр сараас эхлэх төлөвтэй байна. Эрхэм зорилгодоо дуран нь хар энерги, хар материйг судлах, нарны аймгаас гаднах 100 мянга орчим шинэ гарагийг нээх зорилт тавьжээ. NASA-гийн захирагч Жаред Айзекман зургуудыг «шидэт гэмээр» хэмээн тодорхойлсон байна.", "textEn": "NASA released the first images from its Nancy Grace Roman Space Telescope on December 7 at the American Geophysical Union meeting in San Francisco. The telescope launched in late August and is operating at a point about one million miles from Earth.\nThe first batch includes images of the Carina Nebula, the Large Magellanic Cloud, the Orion Nebula and the centre of the Milky Way. The portrait of the galactic heart is made up of more than 10 billion pixels and contains 300 million stars, while the Large Magellanic Cloud image spans a region 4,600 light-years across.\nRoman's field of view is 100 times that of the Hubble Space Telescope, which has been operating for 36 years, and it carries a 2.4-metre primary mirror. Its experimental coronagraph demonstrated its ability to suppress a star's glare to catch the light of orbiting planets in an image of Beta Carinae.\nCommissioning is nearing completion, and full science operations are expected to begin in January 2027. The mission aims to study dark energy and dark matter and to discover around 100,000 new exoplanets. NASA Administrator Jared Isaacman described the images as 'nothing short of magical'.", "time": "2 цаг", "timeEn": "2 hours", "title": "NASA «Роман» сансрын дурангийн анхны зургуудыг танилцууллаа", "titleEn": "NASA releases first images from the Roman Space Telescope"},
  {"cat": "oronnutag", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Teatro%20de%20Santa%20Isabel%2C%20Recife%2C%20Pernambuco%2C%20Brasil.jpg?width=760", "text": "Архангай аймгийн Эрдэнэбулган суманд Ардын жүжигчин Д.Ичинхорлоогийн нэрэмжит Хөгжимт драмын театрын шинэ барилгын нээлт арванхоёрдугаар сарын 7-нд боллоо. Театр нь аймгийн соёл, урлагийн ууган байгууллагуудын нэг бөгөөд шинэ байртай болсон нь орон нутгийн уран бүтээлч, үзэгчдийн олон жилийн хүлээлт байв.\nШинэ барилгын ажил 2013 оноос эхэлсэн бөгөөд улсын төсвийн хөрөнгө оруулалтаар баригдсан байна. Барилгын нийт ашиглалтын талбай 11,080 ам метр бөгөөд өмнөх мэдээллээр ажлын явц эрчимтэй өрнөж, энэ онд багтаан ашиглалтад оруулахаар төлөвлөж байсан юм.\nТеатр 600 үзэгчийн суудалтай бөгөөд 44 ажилтнаас 35 нь уран бүтээлч байдаг. Шинэ танхимд жүжиг, концерт, бүжгийн тоглолт болон олон нийтийн соёлын арга хэмжээг орчин үеийн нөхцөлд зохион байгуулах боломж бүрдэж байна.\nОрон нутагт соёлын дэд бүтэц шинэчлэгдэх нь залуу уран бүтээлчдийг дэмжих, иргэдийн соёлын хэрэгцээг хангах, аймгийн аялал жуулчлалын сонирхлыг нэмэгдүүлэх ач холбогдолтой гэж орон нутгийн удирдлага үзэж байна.", "textEn": "The new building of the Music and Drama Theatre named after People's Artist D. Ichinkhorloo opened on December 7 in Erdenebulgan soum, Arkhangai Province. The theatre is one of the province's oldest arts institutions, and its new home had long been awaited by local artists and audiences.\nConstruction of the new building began in 2013 and was funded from the state budget. Its total usable area is 11,080 square metres, and earlier reports said work was being intensified with the aim of commissioning it within this year.\nThe theatre has 600 seats and employs 44 people, 35 of them artists. The new hall makes it possible to stage plays, concerts, dance performances and public cultural events in modern conditions.\nLocal authorities say that renewing cultural infrastructure in the provinces supports young artists, meets residents' cultural needs and adds to the province's appeal for visitors.", "time": "40 мин", "timeEn": "40 min", "title": "АРХАНГАЙ: Д.Ичинхорлоогийн нэрэмжит Хөгжимт драмын театрын шинэ барилга нээгдлээ", "titleEn": "ARKHANGAI: New building of the Ichinkhorloo Music and Drama Theatre opens", "region": "arkhangai"},
  {"cat": "oronnutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bella%20Concert%20Hall%20entrance%2C%20Mount%20Royal%20University%2C%20Calgary%2C%20Alberta%2C%202025-07-11.jpg?width=760", "text": "Дорноговь аймгийн Дэлгэрэх сумынхан 320 хүний суудалтай шинэ Соёлын төвтэй боллоо гэж МОНЦАМЭ мэдээллээ. Барилгыг улсын төсвийн 4.1 тэрбум төгрөгийн хөрөнгө оруулалтаар «Элит Конкрет» компани 2024-2026 онд зураг төсөл, стандарт, шаардлагын дагуу гүйцэтгэж, арванхоёрдугаар сарын 5-нд хүлээлгэн өгсөн байна.\nНээлтийн үеэр «Саран хөхөө» театрын уран бүтээлчид болон Дэлгэрэх сумын Соёлын төвийн хамт олон урлагийн тоглолтоо толилуулж, баярын мэндчилгээ дэвшүүлжээ. Шинэ төв нь сумын иргэдийн соёл, чөлөөт цагийн гол талбар болох юм.\nСоёлын төвүүд нь хөдөө орон нутагт кино, концерт, номын сан, дугуйлан зэрэг үйлчилгээг нэг дороос хүргэх чухал байгууллага бөгөөд хүүхэд, залуусын хөгжилд онцгой үүрэгтэй. Шинэ барилга нь халаалт, тайз, гэрэлтүүлгийн орчин үеийн нөхцөлийг бүрдүүлэх юм.\nСүүлийн жилүүдэд орон нутагт соёлын дэд бүтцийг шинэчлэх ажил шат дараатай хийгдэж байгаа бөгөөд сумдад шинэ соёлын төв нээгдэх нь иргэдийн амьдрах орчны чанарыг дээшлүүлэх алхам гэж үнэлэгдэж байна.", "textEn": "Residents of Delgerekh soum in Dornogovi Province have gained a new cultural centre with 320 seats, MONTSAME reported. The building was constructed by Elite Concrete LLC between 2024 and 2026 with MNT 4.1 billion of state budget investment, in line with the design and standards, and was handed over on December 5.\nAt the opening, artists of the Saran Khukhuu Theatre and the staff of the Delgerekh cultural centre presented a concert and offered their greetings. The new centre will be the main venue for culture and leisure for the soum's residents.\nCultural centres are important institutions in rural areas, providing film, concerts, library services and clubs in one place, and play a particular role in the development of children and young people. The new building provides modern heating, stage and lighting conditions.\nCultural infrastructure in the provinces has been renewed step by step in recent years, and new cultural centres in soums are seen as a step toward improving residents' quality of life.", "time": "1 цаг", "timeEn": "1 hour", "title": "ДОРНОГОВЬ: Дэлгэрэх сум 320 хүний суудалтай шинэ Соёлын төвтэй боллоо", "titleEn": "DORNOGOVI: Delgerekh soum gains a new 320-seat cultural centre", "region": "dornogovi"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-09", "items": [{"code": "USD", "mnt": 3615.59, "chg": 1}, {"code": "EUR", "mnt": 3927.25, "chg": 1}, {"code": "JPY", "mnt": 22.52, "chg": 1}, {"code": "CNY", "mnt": 541.82, "chg": -1}, {"code": "KRW", "mnt": 2.74, "chg": -1}, {"code": "RUB", "mnt": 43.22, "chg": -1}, {"code": "GBP", "mnt": 4698.28, "chg": 1}]};
let WEATHER = [
  {"city": "Улаанбаатар", "cityEn": "Ulaanbaatar", "lat": 47.9212, "lon": 106.9186, "tz": "Asia/Ulaanbaatar", "temp": -27, "code": 0},
  {"city": "Токио", "cityEn": "Tokyo", "lat": 35.6762, "lon": 139.6503, "tz": "Asia/Tokyo", "temp": 11, "code": 2},
  {"city": "Сөүл", "cityEn": "Seoul", "lat": 37.5665, "lon": 126.978, "tz": "Asia/Seoul", "temp": 7, "code": 53},
  {"city": "Бээжин", "cityEn": "Beijing", "lat": 39.9042, "lon": 116.4074, "tz": "Asia/Shanghai", "temp": -5, "code": 1},
  {"city": "Москва", "cityEn": "Moscow", "lat": 55.7558, "lon": 37.6173, "tz": "Europe/Moscow", "temp": -1, "code": 3}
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
