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

// ===== Бодит мэдээнүүд (2026-12-08) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
 {
  "cat": "edzasag",
  "id": 1,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Petrol%20pump%20mp3h0355.jpg?width=1000",
  "text": "Засгийн газрын арванхоёрдугаар сарын 2-ны хуралдааны шийдвэрийн дагуу шатахууны үнэ өчигдрөөс улсын хэмжээнд буурч, өнөөдөр хоёр дахь өдрөө хэрэгжиж байна. Аж үйлдвэр, эрдэс баялгийн яамны мэдээллээр АИ-92 автобензиний үнэ Улаанбаатарт литр тутамдаа 600 төгрөгөөр буурч 2,850 төгрөг болсон бол орон нутагт 500-600 төгрөгийн бууралт бүртгэгдэж байна.\nЕвро-3 болон түүнээс дээш стандартын автобензин 500 төгрөгөөр хямдарч, Евро-3 төрөл 3,450 төгрөг, Евро-5 төрөл 3,950 төгрөгөөр худалдаалагдаж байгаа аж. Харин дизель түлшний үнэ арванхоёрдугаар сарын 15-наас литр тутамдаа 400 төгрөгөөр буурах чиглэл хэвээр байна.\nЭнэ сард нийт 216 мянган тонн түлш, шатахуун захиалснаас АИ-92 90,500 тонн, АИ-95 2,000 тонн, дизель түлш 121,000 тонн, онгоцны түлш 2,500 тонн эзэлж байна. Улсын хэмжээнд АИ-92-ийн нөөц 38,500 тонн буюу 18 хоног, дизель түлшний нөөц 160,400 тонн буюу 40 хоногийн хэрэгцээг хангах хэмжээнд байгаа юм.\nОны эхний 11 сард 777 мянга гаруй тонн АИ-92 импортолсон нь биет хэмжээгээрээ өмнөх оны мөн үетэй бараг ижил ч үнэ нь 22.9 хувиар өссөн дүнтэй байна. Цаашид үнэ дахин буурах эсэх нь олон улсын зах зээлийн нөхцөл байдлаас шалтгаалах бөгөөд ирэх сарын үнийг энэ сарын 1-25-ны биржийн дундаж үнээр тооцоолохыг салбарын сайд тодотголоо.\nЗасгийн газар Монголбанк, Хөгжлийн банктай хамтран хөнгөлөлттэй зээлийн эх үүсвэр гаргаж, оны эхний улиралд нөөц бүрдүүлэхэд төвлөрөх бөгөөд 2026 оны эцэс гэхэд 45 хоногийн нөөц хадгалах хүчин чадалтай болох зорилт тавиад байна.",
  "textEn": "Under the government's December 2 decision, fuel prices fell nationwide from yesterday and are in their second day of implementation today. According to the Ministry of Industry and Mineral Resources, AI-92 petrol in Ulaanbaatar fell by MNT 600 per litre to MNT 2,850, while cuts of MNT 500-600 were recorded in the provinces.\nPetrol of Euro-3 standard and above fell by MNT 500, with Euro-3 at MNT 3,450 and Euro-5 at MNT 3,950. Diesel is still set to fall by MNT 400 per litre from December 15.\nOrders this month total 216,000 tonnes of fuel, including 90,500 tonnes of AI-92, 2,000 tonnes of AI-95, 121,000 tonnes of diesel and 2,500 tonnes of aviation fuel. National reserves stand at 38,500 tonnes of AI-92, or 18 days, and 160,400 tonnes of diesel, or 40 days of consumption.\nIn the first eleven months of the year, more than 777,000 tonnes of AI-92 were imported, almost the same volume as a year earlier, though its price was 22.9 percent higher. The minister noted that whether prices fall further depends on international markets, and next month's price will be calculated from the average exchange price between the 1st and 25th of this month.\nThe government, together with the central bank and the Development Bank, will provide concessional financing and focus on building reserves in the first quarter, aiming for storage capacity covering 45 days by the end of 2026.",
  "time": "15 мин",
  "timeEn": "15 min",
  "title": "Шатахууны үнэ улсын хэмжээнд буурч хэрэгжиж эхэллээ, дизель түлш 15-наас хямдарна",
  "titleEn": "Fuel price cuts take effect nationwide, diesel to fall on December 15"
 },
 {
  "cat": "ulstur",
  "id": 2,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=760",
  "text": "Монгол Улсын Ерөнхийлөгчийн тухай хуулийн шинэчилсэн найруулгын төслийг Улсын Их Хурлын 75 гишүүн санаачлан, албан ёсоор өргөн мэдүүлсэн тухай мэдээлэл гарлаа. Төслийг гишүүд Х.Тэмүүжин, Ц.Мөнхтуяа, Н.Номтойбаяр, Э.Одбаяр, Л.Энхнасан, Д.Энхтүвшин нар Улсын Их Хурлын дэд дарга Ж.Бат-Эрдэнэд гардуулсан байна.\nТөсөлд Ерөнхийлөгч асан хүмүүс улс төрийн нам байгуулах, намын удирдлагад ажиллахыг хориглох зэрэг зохицуулалт тусгагдсан гэх мэдээлэл байна. Энэ нь төрийн тэргүүний албан тушаалаас буусны дараах улс төрийн үйл ажиллагаанд тодорхой хязгаар тогтоох зорилготой гэж тайлбарлагдаж байна.\nТөслийн хэлэлцүүлэг цаашид байнгын хороо, нэгдсэн чуулганы шатаар үргэлжлэх бөгөөд гишүүд, олон нийтийн дунд нэлээд хэлэлцүүлэг өрнөх төлөвтэй байна. Ерөнхийлөгчийн ээлжит бус сонгуулийн тов гарсан энэ үед уг төсөл цаг хугацааны хувьд ч анхаарал татаж байгаа юм.\nХуулийн төсөл батлагдвал Ерөнхийлөгчийн бүрэн эрх, хариуцлага болон албан тушаалаасаа буусны дараах байдалд холбогдох эрх зүйн орчин шинэчлэгдэх юм.",
  "textEn": "A revised draft of the Law on the President, initiated by 75 members of Parliament, has been formally submitted, according to reports. Deputies Kh. Temuujin, Ts. Munkhtuya, N. Nomtoibayar, E. Odbayar, L. Enkhnasan and D. Enkhtuvshin handed the draft to Deputy Speaker J. Bat-Erdene.\nThe draft is reported to include provisions barring former presidents from founding political parties or holding party leadership posts. This is described as setting clear limits on the political activity of a head of state after leaving office.\nThe draft will now proceed through standing committees and plenary sessions, and is expected to prompt considerable debate among MPs and the public. Its timing, as the date of the extraordinary presidential election has been set, adds to the attention it is receiving.\nIf adopted, the law would renew the legal framework governing the president's powers, responsibilities and post-office status.",
  "time": "30 мин",
  "timeEn": "30 min",
  "title": "Ерөнхийлөгчийн тухай хуулийн шинэчилсэн найруулгыг 75 гишүүн өргөн мэдүүллээ",
  "titleEn": "75 MPs submit revised draft of the Law on the President"
 },
 {
  "cat": "ulstur",
  "id": 3,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Frozen%20Capital%20%2846042776311%29.jpg?width=760",
  "text": "Улсын Их Хурал дахь намуудын бүлэг өчигдөр ээлжит хуралдаанаа хийлээ. Ардчилсан намын бүлэг өнгөрсөн долоо хоногт ээлжит бусаар хуралдсан тул өчигдөр хуралдаагүй бол Монгол Ардын намын бүлэг болон Хөдөлмөрийн Үндэсний Намын зөвлөл Төрийн ордонд хуралдсан байна.\nБүлгүүдийн хуралдаанаар энэ долоо хоногт байнгын хороо, нэгдсэн чуулганаар хэлэлцэх асуудлуудад байр сууриа нэгтгэсэн байна. Төрийн ордонд мөн «Хүртээмжтэй орчин» сэдэвт хэлэлцүүлэг Улсын Их Хурлын гишүүн Ж.Баясгалан, Ардчилсан намын бүлэг, Ардчилсан нам хамтран зохион байгуулжээ.\nНөгөө талд Ерөнхийлөгчийн ээлжит бус сонгуулийн бэлтгэлийн хуваарь улам тодорхой болж байна. Нэр дэвшигчдийг нэгдүгээр сарын 16-18-нд дэвшүүлэх, гадаадад байгаа иргэдийн саналыг хоёрдугаар сарын 13-14-нд авах, давтан санал хураалт шаардлагатай бол гуравдугаар сарын 19-ний доторх хуулийн хугацааг баримтлах чиглэл яригдаж байна.\nСонгуулийн сурталчилгааны хугацааны талаар эх сурвалжуудын мэдээлэл бага зэрэг зөрүүтэй байгаа тул Сонгуулийн ерөнхий хорооны албан ёсны хуваарийг хүлээх шаардлагатай байна.",
  "textEn": "Parliamentary party caucuses held their regular meetings yesterday. The Democratic Party caucus did not meet, having held an extraordinary session last week, while the Mongolian People's Party caucus and the National Labour Party council met at the State Palace.\nThe caucuses aligned their positions on issues to be considered by standing committees and the plenary this week. A discussion on 'Accessible Environment' was also held at the State Palace, organised jointly by MP J. Bayasgalan, the Democratic Party caucus and the Democratic Party.\nMeanwhile, the timetable for the extraordinary presidential election is becoming clearer. Candidates are expected to be nominated on January 16-18, voting abroad on February 13-14, with a legal deadline of March 19 covering any runoff.\nReports differ slightly on the campaign period, so the General Election Commission's official schedule is awaited.",
  "time": "45 мин",
  "timeEn": "45 min",
  "title": "Намуудын бүлэг хуралдаж, сонгуулийн бэлтгэлийн хуваарь тодорч байна",
  "titleEn": "Party caucuses meet as election timetable takes shape"
 },
 {
  "cat": "niigem",
  "id": 4,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Landscape%20with%20Clouds%20%2823155936319%29%20%283%29.jpg?width=760",
  "text": "2026 оны мал, тэжээвэр амьтдын тооллого арванхоёрдугаар сарын 7-17-ны өдрүүдэд улсын хэмжээнд зохион байгуулагдаж, өнөөдөр хоёр дахь өдрөө үргэлжилж байна. Тооллогод малтай айл өрх, аж ахуйн нэгж, байгууллага бүрийг хамруулахыг зохион байгуулагчид уриалсаар байна.\nЖилийн эцсийн тооллого нь мал сүргийн тоо, бүтцийг нарийвчлан гаргаж, өвөлжилтийн нөхцөл байдал, зудын эрсдэлийг үнэлэх, цаашдын бодлого төлөвлөлтөд ашиглах үндсэн мэдээлэл болдог. Багийн түвшинд томилогдсон ажилтнууд өрх бүрд хүрч мэдээлэл цуглуулж байгаа юм.\nӨвөлжилт зарим нутагт хүндэрч байгаа энэ үед тооллогын дүн нь малын хорогдол, отор нүүдлийн хэрэгцээ, өвс тэжээлийн нөөцийн тооцоог бодитой гаргахад чухал ач холбогдолтой гэж мэргэжилтнүүд үзэж байна.\nТооллого арванхоёрдугаар сарын 17-нд дуусах бөгөөд дүн нь салбарын дараагийн шийдвэрүүдийн суурь болох юм. Малчид, иргэдийг тооллогын ажилтнуудтай идэвхтэй хамтран ажиллахыг хүсчээ.",
  "textEn": "The 2026 census of livestock and pets, held nationwide from December 7 to 17, continues into its second day today. Organisers continue to urge every household, business and organisation keeping animals to take part.\nThe year-end census establishes the size and structure of the national herd and provides the basic data used to assess winter conditions and dzud risk and to plan future policy. Assigned staff are visiting households at bag level to collect the information.\nWith winter conditions worsening in some areas, experts say the results will be important for realistic estimates of livestock losses, the need for otor migration, and fodder and hay reserves.\nThe census ends on December 17, and its results will underpin the sector's next decisions. Herders and citizens are asked to cooperate actively with census staff.",
  "time": "50 мин",
  "timeEn": "50 min",
  "title": "Мал, тэжээвэр амьтдын тооллого хоёр дахь өдрөө улсын хэмжээнд үргэлжилж байна",
  "titleEn": "Livestock and pet census continues into second day nationwide"
 },
 {
  "cat": "niigem",
  "id": 5,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/M%C3%BCnster%2C%20Freilichtmuseum%20M%C3%BChlenhof%2C%20Landschule%20--%202018%20--%202233.jpg?width=760",
  "text": "Нийслэлийн ерөнхий боловсролын сургуулийн сурагчдын хоёрдугаар улирлын амралт арванхоёрдугаар сарын 28-наас эхлэх хуваарь гарсан тухай мэдээлэгдлээ. Амралтын хуваарь нь өвлийн хүйтэн үе, агаарын бохирдлын оргил үетэй давхцаж байгаа нь жил бүрийн ярианы сэдэв болдог.\nАмралтын өдрүүдэд сурагчдын чөлөөт цагийг зөв боловсон өнгөрүүлэх, ном унших, спортоор хичээллэх боломжийг бүрдүүлэх нь эцэг эх, сургуулийн хамтын үүрэг гэж боловсролын салбарынхан онцолдог. Мөн халдварт өвчний улиралд хүүхдийн эрүүл мэндэд анхаарахыг зөвлөж байна.\nСургуулиуд амралтын даалгаврыг хэт ачаалалгүй, бүтээлч хэлбэрээр өгөх чиглэлийг баримталж байгаа аж. Амралт дуусч хичээл эхлэх тов нь хуваарийн дагуу дараа нь тодорхой болох юм.\nЭнэ хооронд нийслэлд агаарын температур хасах 27 хэм орчимд хүрч хүйтэрч байгаа тул эцэг эхчүүдийг хүүхдээ дулаан хувцаслах, гадаа байх хугацааг зохицуулахыг анхааруулж байна.",
  "textEn": "The second-term break for pupils at general education schools in the capital is scheduled to begin on December 28, it has been reported. The timing of the break, coinciding with the coldest period and the peak of air pollution, is a subject of discussion every year.\nEducation specialists stress that it is a shared duty of parents and schools to help children spend the break usefully, with reading and sport, and advise care for children's health during the infectious disease season.\nSchools are following guidance to set holiday assignments in creative forms without overloading pupils. The date for classes to resume will be confirmed in due course under the schedule.\nMeanwhile, temperatures in the capital have fallen to around minus 27 degrees, and parents are reminded to dress children warmly and manage the time they spend outdoors.",
  "time": "1 цаг",
  "timeEn": "1 hour",
  "title": "Нийслэлийн сурагчдын хоёрдугаар улирлын амралт арванхоёрдугаар сарын 28-наас эхэлнэ",
  "titleEn": "Capital schoolchildren's second-term break to start on December 28"
 },
 {
  "cat": "edzasag",
  "id": 6,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=760",
  "text": "Нийслэлийн 2027 оны төсвийг баталсан тухай мэдээлэгдлээ. Төсөв нь хотын дэд бүтэц, зам тээвэр, боловсрол, эрүүл мэнд зэрэг салбарын санхүүжилтийг дараагийн жилдээ чиглүүлэх үндсэн баримт бичиг юм.\nТөсвийн хэлэлцүүлгийн үеэр түгжрэлийг бууруулах, нийтийн тээврийг шинэчлэх, агаарын бохирдлыг бууруулах арга хэмжээний санхүүжилт гол сэдвүүдийн нэг байсаар ирсэн. Хотын захиргаа эдгээр чиглэлд бодит ахиц гаргах шаардлагатай тулгарч байна.\nМөн орон сууц захиалж залилуулсан иргэдийн асуудал олон нийтийн анхаарлын төвд хэвээр байна. Хохирсон 185 иргэн Засгийн газрын ажлын хэсгийн шийдвэр удааширч байгаагаас хохирлоо барагдуулж чадахгүйд хүрч, шүүхийн шийдвэрээр хохирлынхоо 50 хувийг нэмж алдах эрсдэл үүссэн талаар мэдээлэл хийсэн юм.\nТөсөв батлагдсан нь хотын ирэх оны ажлын хуваарийг тодорхой болгож байгаа ч хэрэгжилт, ил тод байдал нь иргэдийн хяналтын гол сэдэв хэвээр байх болно.",
  "textEn": "The capital's budget for 2027 has been adopted, it has been reported. The budget is the main document directing next year's funding for the city's infrastructure, roads and transport, education and health sectors.\nDuring the budget debate, funding for measures to cut congestion, renew public transport and reduce air pollution remained among the central topics. The city administration faces the need to make real progress in these areas.\nThe case of citizens defrauded over housing orders also remains in the public spotlight. Some 185 victims said delays by a government working group had left them unable to recover their losses, and that a court decision put them at risk of losing a further 50 percent of their damages.\nAdoption of the budget sets the framework for the city's work next year, though implementation and transparency will remain the main subjects of public scrutiny.",
  "time": "1 цаг",
  "timeEn": "1 hour",
  "title": "Нийслэлийн 2027 оны төсвийг баталлаа",
  "titleEn": "Capital's 2027 budget adopted"
 },
 {
  "cat": "delhii",
  "id": 7,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Knesset%20Israeli%20Parliament%20Building%20%2841404889170%29.jpg?width=760",
  "text": "Израилын сөрөг хүчний тэргүүн, цэргийн жанжин асан Гади Эйзенкот шинэ Засгийн газар байгуулснаа Ерөнхийлөгч Исаак Херцогт мэдэгдсэнээ ням гарагт зарлалаа. Тэрээр бүрэн эрхийн хугацаа дуусахаас хэдхэн цагийн өмнө мэдэгдлээ хийсэн бөгөөд Кнессет ойрын өдрүүдэд итгэл үзүүлэх санал хураалт явуулах юм.\nАравдугаар сарын 27-ны сонгуульд аль ч тал 120 суудалтай Кнессетийн олонхийг бүрдүүлж чадаагүй тул Эйзенкот цөөнхийн буюу онцгой байдлын Засгийн газар байгуулахаар зорьж байна. Түүний эвсэлд төв-баруун болон либерал чиглэлийн дөрвөн намын төлөөлөл багтаж байгаа аж.\nХэрэв Кнессет дэмжвэл Эйзенкот тус улсын хамгийн удаан ажилласан Ерөнхий сайд Беньямин Нетаньяхуг залгамжлах юм. Нетаньяхугийн Ликуд нам уг алхмыг эрс шүүмжилж, тэмцлээ үргэлжлүүлэхээ мэдэгдсэн байна.\nЭйзенкот АНУ, Израилын зүгээс Иранд дахин цохилт өгөх яаралтай шаардлагагүй гэж үзэж байгаагаа ч илэрхийлсэн нь өмнөх Засгийн газрын байр сууриас ялгаатай дохио болж байна.",
  "textEn": "Israeli opposition leader and former military chief Gadi Eisenkot announced on Sunday that he has formed a new government and informed President Isaac Herzog. He made the announcement just hours before his mandate expired, and the Knesset will hold a confidence vote in the coming days.\nNeither side won a majority in the 120-seat Knesset in the October 27 election, so Eisenkot is aiming to form a minority, or emergency, government. His coalition includes four parties spanning the centre-right and more liberal figures.\nIf the Knesset approves, Eisenkot will succeed Benjamin Netanyahu, Israel's longest-serving prime minister. Netanyahu's Likud party sharply criticised the move and said it would keep fighting.\nEisenkot has also said he sees no urgent need to resume US-Israeli attacks on Iran, which Netanyahu had been lobbying for, a signal that differs from the previous government's position.",
  "time": "25 мин",
  "timeEn": "25 min",
  "title": "Израилын сөрөг хүчний тэргүүн Эйзенкот шинэ Засгийн газар байгуулснаа зарлалаа",
  "titleEn": "Israel's opposition leader Eisenkot announces he has formed a government"
 },
 {
  "cat": "delhii",
  "id": 8,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/The%20search%20vessel%20Havila%20Harmony.%20Source%20ATSB%2C%20image%20by%20Fugro.jpg?width=760",
  "text": "Малайзын Тээврийн яам алга болсон Malaysia Airlines компанийн MH370 нислэгийн онгоцны эрлийг дахин эхлүүлснээ даваа гарагт мэдэгдлээ. Эрлийг Энэтхэгийн далайн өмнөд хэсэгт, онгоц байх магадлал хамгийн өндөр гэж тооцоолсон бүсэд гүн далайн эрлийн хөлөг онгоцоор нийт 60 хоногийн хугацаанд үе шаттайгаар явуулах юм.\nMH370 онгоц 2014 онд Куала Лумпураас Бээжин рүү нисэх замдаа алга болсон нь нисэхийн түүхэн дэх хамгийн том нууцуудын нэг хэвээр байна. Онгоцонд байсан 239 хүний ар гэрийнхэн өнөөг хүртэл хариулт хүлээсээр байгаа юм.\nХохирогчдын гэр бүлийн бүлэг эрэл дахин эхэлснийг мэдэгдэж, чухал олдвор, мэдээлэл гарвал гэр бүлүүдэд мэдэгдэхээ илэрхийлжээ. Гэр бүлүүд хариулт олдоно гэсэн итгэлээ хадгалсаар байгаагаа хэлж байна.\nЭрлийг гүн далайн судалгааны Ocean Infinity компани гүйцэтгэхээр сонгогдсон бөгөөд одоогоор тус компани болон Malaysia Airlines тайлбар хийгээгүй байна.",
  "textEn": "Malaysia's transport ministry said on Monday that the search for Malaysia Airlines Flight MH370 has resumed. The search will be carried out intermittently over a cumulative 60 days in the southern Indian Ocean, in the area identified as having the highest probability of locating the aircraft, by a deep-sea search vessel.\nFlight MH370 disappeared in 2014 on its way from Kuala Lumpur to Beijing and remains one of the greatest mysteries in aviation history. The families of the 239 people on board are still waiting for answers.\nA families' group announced that the search was resuming and said families would be notified of any significant findings or developments. Families say they remain hopeful that answers will be found.\nThe deep-sea exploration firm Ocean Infinity has been chosen to conduct the search; neither it nor Malaysia Airlines has commented yet.",
  "time": "35 мин",
  "timeEn": "35 min",
  "title": "Алга болсон MH370 онгоцны эрлийг 12 жилийн дараа дахин эхлүүллээ",
  "titleEn": "Search for missing flight MH370 resumes after 12 years"
 },
 {
  "cat": "delhii",
  "id": 9,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sample%20of%20Asteroid%20Bennu%20%28DSCN0130%29.jpg?width=760",
  "text": "Хятад улс астероидоос тоосны дээж цуглуулсан дэлхийн гурав дахь улс болсон тухай мэдээлэгдлээ. Ийм дээж нь нарны аймгийн үүсэл, гарагуудын бүрэлдэхүүнийг судлахад онцгой ач холбогдолтой ховор материал юм.\nАстероидын дээжийг судлах нь дэлхий дээрх ус, органик бодисын гарал үүслийн талаарх таамаглалыг шалгах, мөн ирээдүйд астероидын нөөцийг ашиглах боломжийг үнэлэхэд тусалдаг. Өмнө нь Япон, АНУ ийм даалгаврыг амжилттай гүйцэтгэж байсан түүхтэй.\nСансрын хөтөлбөрөө эрчимтэй өргөжүүлж байгаа Хятадын хувьд энэ амжилт нь гүн сансрын судалгаан дахь байр сууриа бэхжүүлсэн алхам гэж үнэлэгдэж байна. Энэтхэгийн сансрын байгууллага ч мөн хүнтэй нислэг болон сарны даалгаврын төлөвлөгөөгөө танилцуулж, Азийн сансрын өрсөлдөөн идэвхжиж байгааг харуулж байна.\nЭрдэмтэд дээжийн шинжилгээний дүн нь олон жилийн судалгааны суурь болно гэж үзэж байна.",
  "textEn": "China has become the third country in the world to collect dust samples from an asteroid, it has been reported. Such samples are rare material of particular importance for studying the formation of the solar system and the composition of planets.\nStudying asteroid samples helps test hypotheses about the origin of water and organic matter on Earth, and to assess the future possibility of using asteroid resources. Japan and the United States have previously completed such missions successfully.\nFor China, which is rapidly expanding its space programme, the achievement is seen as a step strengthening its position in deep-space research. India's space agency has also outlined plans for crewed flights and lunar missions, showing that Asia's space race is intensifying.\nScientists expect the analysis of the samples to underpin years of research.",
  "time": "40 мин",
  "timeEn": "40 min",
  "title": "Хятад астероидоос тоос цуглуулсан гурав дахь улс боллоо",
  "titleEn": "China becomes third nation to collect dust from an asteroid"
 },
 {
  "cat": "delhii",
  "id": 10,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/F-16%20Demo%20Team%202722.jpg?width=760",
  "text": "АНУ-ын цэргийн байгууллага Ойрх Дорнодод F-16 сөнөөгч онгоц өөр нэгэн Америкийн онгоцны «буруу онилгоо»-ны улмаас унасан болохыг мэдэгдлээ. Нисгэгч яаралтай үсэрч гарсан бөгөөд биеийн байдал нь сайн байгаа аж.\nАНУ-ын Төв командлалын урьдчилсан үнэлгээгээр хэрэг явдал нь өөр онгоцны зүгээс буруу таньж онилсонтой холбоотой гэж үзэж байна. Пентагон ийм тохиолдлыг өмнө нь хэрэглэж байсан нэр томъёоны оронд «буруу онилгоо» гэж нэрлэх болсноо мөн мэдээлжээ.\nХормузын хоолойн бүс нутагт хурцадмал байдал өндөр байгаа энэ үед гарсан уг хэрэг явдал нь бүс дэх цэргийн ажиллагааны эрсдэлийг дахин сануулж байна. Мөн энэ өдрүүдэд бүс нутгийн аюулгүй байдлын асуудал олон улсын анхаарлын төвд хэвээр байна.\nХэрэг явдлын дэлгэрэнгүй шалгалт үргэлжилж байгаа бөгөөд эцсийн дүгнэлт гараагүй байна.",
  "textEn": "The US military has said an F-16 fighter jet went down in the Middle East after 'incorrect targeting' by another American aircraft. The pilot ejected safely and is in good condition.\nA preliminary assessment by US Central Command linked the incident to mistaken identification and targeting by another aircraft. The Pentagon also said it would now use the term 'incorrect targeting' for such events instead of the terminology used previously.\nThe incident, occurring amid high tensions around the Strait of Hormuz, is a renewed reminder of the risks of military operations in the region. Regional security issues have remained at the centre of international attention in recent days.\nA detailed investigation is continuing and no final conclusion has been issued.",
  "time": "55 мин",
  "timeEn": "55 min",
  "title": "АНУ-ын F-16 онгоц Хормузын ойролцоо өөрийн онгоцны буруу онилгооноос унажээ",
  "titleEn": "US F-16 downed near Hormuz by 'incorrect targeting' from another US aircraft"
 },
 {
  "cat": "delhii",
  "id": 11,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Motorcycle%20driver%20-%2033495404013.jpg?width=760",
  "text": "Иранд эмэгтэйчүүд арванхоёрдугаар сарын 22-наас мотоцикл унах зөвшөөрөл хүсэх боломжтой болох тухай мэдээлэгдлээ. Энэ нь тус улсын эмэгтэйчүүдийн өдөр тутмын амьдралд бодитой өөрчлөлт авчрах шийдвэр гэж ажиглагчид үзэж байна.\nЦагдаагийн тэргүүн Ахмадреза Радан ихэнх эмэгтэйчүүдэд хөдөлгүүрийн багтаамж нь 70 куб см хүртэлх мотоциклоор хязгаарлах чиглэлтэй байгааг мэдэгдсэн байна. Зөвшөөрөл олгохдоо хижаб өмсөх шаардлагыг мөн дурдсан мэдээлэл гарсан байна.\nЭмэгтэйчүүдийн тээврийн хэрэгсэл жолоодох эрхийн асуудал Иранд олон жил маргаан дагуулж ирсэн. Мотоциклын зөвшөөрөл нь ажил, сургуульдаа явахад нь бодит дөхөм болох алхам гэж дэмжигчид нь үзэж байна.\nШийдвэрийн хэрэгжилтийн дэлгэрэнгүй журам ойрын өдрүүдэд тодорхой болох төлөвтэй байна.",
  "textEn": "Women in Iran will be able to apply for motorcycle licences from December 22, it has been reported. Observers see the decision as one that will bring a practical change to women's daily lives in the country.\nPolice chief Ahmadreza Radan said most women would be restricted to motorcycles with an engine capacity of up to 70cc. Reports also mentioned a requirement to wear the hijab when licences are issued.\nThe question of women's right to drive vehicles has been debated in Iran for many years. Supporters see the motorcycle licence as a practical step that will help women travel to work and study.\nDetailed rules for implementing the decision are expected to become clear in the coming days.",
  "time": "1 цаг",
  "timeEn": "1 hour",
  "title": "Иранд эмэгтэйчүүд мотоцикл унах зөвшөөрөл авах боломжтой боллоо",
  "titleEn": "Iran to allow women to apply for motorcycle licences"
 },
 {
  "cat": "delhii",
  "id": 12,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mining%20in%20Kailo%202.jpg?width=760",
  "text": "Бүгд Найрамдах Ардчилсан Конго Улс улсынхаа зүүн өмнөд хэсэгт уул уурхайн салбарт хууль бус үйл ажиллагаа, цагаачлалын зөрчил гаргасан гэх үндэслэлээр Хятадын дор хаяж 42 иргэнийг албадан гаргасан тухай цагаачлалын байгууллага нь бямба гарагт мэдэгдлээ.\nТус улс нь зэс, кобальт зэрэг стратегийн ашигт малтмалаар баялаг бөгөөд гадаадын оролцоотой уул уурхайн үйл ажиллагаанд тавих хяналтаа чангатгаж байгаа юм. Шалгалт нь хууль бус олборлолтыг таслан зогсоох зорилготой гэж тайлбарлагдаж байна.\nИйм арга хэмжээ нь орон нутгийн иргэдийн ажлын байр, байгаль орчны асуудалтай холбоотой олон нийтийн шахалттай ч давхцаж байгаа аж. Албадан гаргагдсан иргэдийн талаар Хятадын талаас одоогоор дэлгэрэнгүй тайлбар гараагүй байна.\nКонгогийн уул уурхайн бодлогын өөрчлөлт нь дэлхийн батарей, цахилгаан автомашины түүхий эдийн нийлүүлэлтэд ч нөлөөлж болзошгүй сэдэв юм.",
  "textEn": "The Democratic Republic of Congo has expelled at least 42 Chinese nationals following a crackdown on suspected illegal mining and immigration violations in the country's southeast, migration authorities said on Saturday.\nThe country is rich in strategic minerals such as copper and cobalt, and is tightening control over foreign involvement in mining. The crackdown is described as aimed at stopping illegal extraction.\nThe measures also coincide with public pressure over local jobs and environmental concerns. China has not yet issued a detailed comment on the expelled nationals.\nChanges in Congo's mining policy could also affect global supplies of raw materials for batteries and electric vehicles.",
  "time": "1 цаг",
  "timeEn": "1 hour",
  "title": "Конго улс уул уурхайн шалгалтаар Хятадын 42 иргэнийг албадан гаргалаа",
  "titleEn": "DR Congo expels 42 Chinese nationals in mining-sector crackdown"
 },
 {
  "cat": "sport",
  "id": 13,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Competitions%20in%20judo%20at%20the%202016%20Olympics%2006.jpg?width=760",
  "text": "Японы Токио хотод болсон жүдо бөхийн «Их дуулга» ангиллын тэмцээнд Монголын жүдочид нэг мөнгө, хоёр хүрэл медаль хүртэж, багийн дүнгээр IV байрт шалгарлаа гэж МОНЦАМЭ мэдээллээ. Тэмцээн нь энэ оны сүүлийн «Их дуулга» байв.\nЭмэгтэйчүүдийн 57 кг-д олон улсын хэмжээний мастер Т.Ариунзаяа мөнгөн медаль хүртсэн бол 48 кг-д Ж.Анударь, 63 кг-д гавьяат тамирчин Л.Энхрийлэн нар хүрэл медалиар энгэрээ мялаав. Энхрийлэн хүрэл медалийн төлөөх барилдаанд Канадын дэлхийн аварга Жессика Климкайтыг өрсөлдөгч нь гурван торгууль авснаар ялсан юм.\nЭнхрийлэн 2026 онд тив, дэлхийн болон «Их дуулга»-ын тэмцээнээс нийт долоон медаль хүртэж, спортын төрөл харгалзахгүйгээр Монголын тамирчдыг амжилтаараа манлайлсан байна. Ариунзаяа ч 16 хоногийн зайтай хоёр том тэмцээний финалд шалгарч, залуучуудын дэлхийн аварга болон Токиогийн мөнгөн медальтай болжээ.\nТэмцээнд 67 орны нийт 394 жүдоч оролцсон бөгөөд Монголоос гадна гурван медаль хүртсэн өөр улс байгаагүй нь манай багийн амжилтыг тодотгож байна.",
  "textEn": "Mongolia's judokas won one silver and two bronze medals at the Tokyo Grand Slam and placed fourth in the team standings, MONTSAME reported. The event was the final Grand Slam of the year.\nInternational master T. Ariunzaya took silver in the women's 57 kg, while J. Anudari at 48 kg and Honoured Athlete L. Enkhriilen at 63 kg won bronze. Enkhriilen beat Canada's world champion Jessica Klimkait for bronze after her opponent received three penalties.\nIn 2026 Enkhriilen has won seven medals at continental, world and Grand Slam events, leading all Mongolian athletes regardless of sport. Ariunzaya also reached the finals of two major tournaments within sixteen days, becoming youth world champion and Tokyo silver medallist.\nA total of 394 judokas from 67 countries took part, and no country other than Mongolia won three medals, underlining the team's achievement.",
  "time": "20 мин",
  "timeEn": "20 min",
  "title": "Монголын жүдочид Токиогийн «Их дуулга»-д нэг мөнгө, хоёр хүрэл медаль хүртэж IV байрт орлоо",
  "titleEn": "Mongolian judokas finish fourth at Tokyo Grand Slam with one silver, two bronzes"
 },
 {
  "cat": "sport",
  "id": 14,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sumo%20wrestling%20in%20Japan3.jpg?width=760",
  "text": "Монгол бөх А.Дэлгэрбат Японы Бүх Японы аварга шалгаруулах сүмо бөхийн тэмцээнд түрүүлж, сонирхогчдын ёкозүна цол хүртлээ. Тэмцээн арванхоёрдугаар сарын 6-нд Токиогийн Кокүгикан ордонд болсон юм.\nУрьдчилсан дөрвөн шатны дараа шилдэг 16 бөх цолны төлөө өрсөлдсөн бөгөөд Японы Спорт Шинжлэх Ухааны Их Сургуулийн гуравдугаар дамжааны оюутан Дэлгэрбат финалд тэмцээний хошой аварга Икэдаг ялжээ. Ингэснээр тэрээр гадаадад төрсөн хоёр дахь сонирхогчдын ёкозүна болсон бөгөөд өмнө нь 2015 онд Б.Төрболд буюу Миторюү уг цолыг хүртэж байв.\nГуравдугаар байрт ахлах сургуулийн ёкозүна Ч.Санчиргарьд шалгарсан нь 2005 оноос хойш ахлах сургуулийн сурагч шөвгийн дөрөвт үлдсэн анхны тохиолдол болжээ. Дэлгэрбат 2005 онд төрсөн, 185 см өндөр, 160 кг жинтэй бөгөөд 15 настайгаасаа сүмогоор хичээллэсэн байна.\nТэрээр хоёр мөрөндөө гэмтэл авч, сүмогоо орхих талаар хүртэл бодож байсан үеэ дурсаад, түрүүлсэндээ баяртай байгаагаа илэрхийлжээ. Мэргэжлийн сүмод орох эсэхээ хараахан шийдээгүй бөгөөд их сургуулиа төгсөх жилдээ оюутны улсын аваргад түрүүлэх зорилго тавьсан байна.",
  "textEn": "Mongolian wrestler A. Delgerbat has won the All-Japan sumo championships and earned the title of amateur yokozuna. The tournament was held on December 6 at the Kokugikan arena in Tokyo.\nAfter four preliminary rounds, the top sixteen wrestlers competed for the title, and Delgerbat, a third-year student at Nippon Sport Science University, beat two-time champion Ikeda in the final. He becomes only the second foreign-born amateur yokozuna, after B. Turbold, known as Mitoryu, in 2015.\nHigh-school yokozuna Ch. Sanchirgarid placed third, the first school pupil to reach the semi-finals since 2005. Delgerbat was born in 2005, stands 185 cm and weighs 160 kg, and has practised sumo since the age of fifteen.\nHe recalled a period when shoulder injuries made him consider quitting sumo, and said he was delighted to win. He has not yet decided whether to turn professional, and aims to win the national student title in his graduation year.",
  "time": "2 цаг",
  "timeEn": "2 hours",
  "title": "А.Дэлгэрбат Бүх Японы сүмогийн аваргад түрүүлж, сонирхогчдын ёкозүна боллоо",
  "titleEn": "A. Delgerbat wins All-Japan sumo title to become amateur yokozuna"
 },
 {
  "cat": "soyol",
  "id": 15,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Symbolic%20Offerings%20-%20Google%20Art%20Project.jpg?width=760",
  "text": "Соёлын гавьяат зүтгэлтэн, гэвш, доктор Г.Пүрэвбатын нэрэмжит «Их Монголын шүтээн урлаг» үзэсгэлэн Уран зургийн галерейд арванхоёрдугаар сарын 8-ныг хүртэл гарч, өнөөдөр өндөрлөж байна. Үзэсгэлэн нь Монголын бурхан шашны урлагийн өв, шүтээн бүтээлийн уламжлалыг олон нийтэд таниулсан юм.\nГ.Пүрэвбат нь бурханч лам, судлаачийн хувьд Монголын шашин, соёлын өвийг сэргээн дэлгэрүүлэхэд томоохон хувь нэмэр оруулсан зүтгэлтэн билээ. Түүний нэрэмжит үзэсгэлэн нь уран бүтээлчид, судлаачид, сонирхогчдын анхаарлыг татсан байна.\nНөгөө талд «Чингис хаан» үндэсний музейд «Монголчуудын ертөнц: Ил Хаант улс ба Персийн урлаг» олон улсын тусгай үзэсгэлэн арванхоёрдугаар сарын 20-ныг хүртэл үргэлжилж байгаа тул сонирхогчид үзэх боломжтой хэвээр байна.\nМөн Берлин хотод «Чингис хаан ба монголчуудын ертөнц» олон улсын тусгай үзэсгэлэн 2027 оны дөрөвдүгээр сарын 18-ныг хүртэл гарч, Монголын түүхийг гадаадад таниулсаар байна.",
  "textEn": "The 'Great Mongolian Sacred Art' exhibition, named after Honoured Cultural Figure and scholar Dr G. Purevbat, has been on display at the Art Gallery until December 8 and closes today. The exhibition introduced the public to Mongolia's Buddhist art heritage and the tradition of sacred works.\nG. Purevbat, a lama-artist and researcher, made a major contribution to reviving and spreading Mongolia's religious and cultural heritage. The exhibition named after him drew the attention of artists, researchers and enthusiasts.\nMeanwhile, the international special exhibition 'The Mongol World: The Ilkhanate and Persian Art' continues at the Chinggis Khaan National Museum until December 20, so visitors still have a chance to see it.\nIn Berlin, the international special exhibition 'Genghis Khan and the Mongol World' runs until April 18, 2027, continuing to present Mongolian history abroad.",
  "time": "3 цаг",
  "timeEn": "3 hours",
  "title": "«Их Монголын шүтээн урлаг» үзэсгэлэн өнөөдөр өндөрлөж, музейн тусгай үзэсгэлэн үргэлжилж байна",
  "titleEn": "'Great Mongolian Sacred Art' exhibition closes today as museum special show continues"
 },
 {
  "cat": "tech",
  "id": 16,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/BalticServers%20data%20center.jpg?width=760",
  "text": "Сурагч бүрийн онцлог, суралцах хурдад нийцүүлсэн хиймэл оюунд суурилсан «Туслах багш» системийг хөгжүүлж байгаа тухай мэдээлэгдлээ. Энэхүү хэрэгсэл нь багшийн ажлыг орлох бус, харин сурагч бүрд тохирсон дасгал, тайлбарыг санал болгож дэмжих зорилготой юм.\nХиймэл оюуныг боловсролд нэвтрүүлэх нь сурагчийн ойлголтын түвшинг бодит цагт үнэлж, хоцрогдлыг эрт илрүүлэх боломжийг олгодог давуу талтай. Гэхдээ мэдээллийн аюулгүй байдал, хүүхдийн хувийн мэдээллийг хамгаалах асуудал зэрэгцэн тавигддаг.\nМонголд боловсролын дижитал шилжилт идэвхжиж байгаа энэ үед ийм төслүүд нь алслагдсан нутгийн сурагчдад чанартай нэмэлт сургалт хүргэх боломжийг ч нээж болзошгүй юм.\nТөслийн хэрэгжилтийн хугацаа, хамрах сургуулиудын талаарх дэлгэрэнгүй мэдээлэл цаашид тодрох төлөвтэй байна.",
  "textEn": "An artificial-intelligence-based 'Assistant Teacher' system tailored to each pupil's characteristics and learning pace is being developed, it has been reported. The tool is intended not to replace teachers, but to support them by offering exercises and explanations suited to each learner.\nIntroducing AI into education has the advantage of assessing a pupil's level of understanding in real time and detecting falling behind early. At the same time, it raises questions of data security and protection of children's personal information.\nAs Mongolia's digital transition in education accelerates, such projects could also open a way to deliver quality supplementary learning to pupils in remote areas.\nDetails on the project's timeline and the schools it will cover are expected to become clear in due course.",
  "time": "2 цаг",
  "timeEn": "2 hours",
  "title": "Сурагч бүрийн онцлогт нийцсэн хиймэл оюунд суурилсан «Туслах багш» хөгжүүлж байна",
  "titleEn": "AI-based 'Assistant Teacher' tailored to each pupil being developed"
 },
 {
  "cat": "oronnutag",
  "id": 17,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760",
  "text": "Завхан аймагт өвөлжилт хүндэрч байгаа тухай мэдээлэгдэж, холбогдох байгууллагуудад чиглэл өгөх асуудал яригдаж байна. Өвлийн эхэн үед цас, хүйтний байдал малчдын өвөлжилтийн бэлтгэлд шууд нөлөөлж байгаа юм.\nМал, тэжээвэр амьтдын тооллого улсын хэмжээнд үргэлжилж байгаа энэ үед өвөлжилт хүндэрсэн сумдын малын тоо, өвс тэжээлийн нөөцийн бодит дүн онцгой ач холбогдолтой болж байна. Тооллогын дүн гарсны дараа дэмжлэгийн арга хэмжээг чиглүүлэх боломжтой болох юм.\nОрон нутгийн удирдлагууд отор нүүдэл, өвс тэжээлийн хангамж, зам давааны нээлттэй байдлыг хангах чиглэлээр бэлтгэлээ базааж байгаа аж. Малчдыг цаг агаарын мэдээг тогтмол авч, сэрэмжтэй байхыг анхааруулж байна.\nУс цаг уурын байгууллагын мэдээллээр ихэнх нутгаар хүйтний эрч чангарч байгаа тул өвөлжилтийн нөхцөл байдлыг цаашид анхааралтай ажиглах шаардлагатай байна.",
  "textEn": "Winter conditions are reported to be worsening in Zavkhan province, and instructions to relevant bodies are under discussion. Snow and cold at the start of winter are directly affecting herders' winter preparations.\nWith the national livestock census under way, accurate figures for the hardest-hit soums on animal numbers and fodder reserves are particularly important. Once the census results are in, support measures can be targeted accordingly.\nLocal authorities are preparing measures on otor migration, fodder supply and keeping roads and passes open. Herders are advised to follow weather information regularly and stay alert.\nWith forecasters reporting intensifying cold across most of the country, winter conditions will need to be watched closely in the period ahead.",
  "time": "40 мин",
  "timeEn": "40 min",
  "title": "Завхан аймагт өвөлжилт хүндэрч байна",
  "titleEn": "Winter conditions worsening in Zavkhan province",
  "region": "zavkhan"
 },
 {
  "cat": "oronnutag",
  "id": 18,
  "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Laser%20experiment%20-%20Photonics%20Laboratory%20-%20Physics%20Department%20-%20Ateneo%20de%20Manila%20University.jpg?width=760",
  "text": "Дорнод аймагт улсын физикийн 37 дугаар олимпиад зохион байгуулагдах тухай МОНЦАМЭ мэдээллээ. Олимпиад нь ерөнхий боловсролын сургуулийн сурагчдын физикийн мэдлэг, туршилтын ур чадварыг сорьдог уламжлалт томоохон арга хэмжээ юм.\nОрон нутагт улсын хэмжээний олимпиад зохион байгуулах нь тухайн аймгийн сурагч, багш нарт урам зориг өгөхөөс гадна шинжлэх ухааны боловсролыг түгээн дэлгэрүүлэх ач холбогдолтой. Дорнодын сурагчид ч өмнө нь галын дохио мэдрэгч бүтээх зэрэг бүтээлч ажил танилцуулж байсан туршлагатай.\nОлимпиадад аймаг, нийслэлийн шилдэг сурагчид оролцож, онол болон туршилтын даалгавраар өрсөлдөх юм. Шилдгүүд нь цаашид олон улсын олимпиадад эх орноо төлөөлөх сонгон шалгаруулалтад орох боломжтой болдог.\nЗохион байгуулагчид олимпиадын бэлтгэлийг хангаж, оролцогчдыг хүлээн авахад бэлэн болж байгаа аж.",
  "textEn": "Dornod province will host the 37th National Physics Olympiad, MONTSAME reported. The olympiad is a long-standing major event testing school pupils' physics knowledge and experimental skills.\nHolding a national olympiad in the provinces encourages local pupils and teachers and helps spread science education. Dornod pupils have previously presented creative work such as building a fire alarm sensor.\nThe best pupils from the provinces and the capital will compete in theoretical and experimental tasks. Winners gain the opportunity to enter selection for representing the country at international olympiads.\nOrganisers are completing preparations to welcome the participants.",
  "time": "1 цаг",
  "timeEn": "1 hour",
  "title": "Дорнод аймагт улсын физикийн 37 дугаар олимпиад болно",
  "titleEn": "Dornod to host the 37th National Physics Olympiad",
  "region": "dornod"
 }
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-08", "items": [{"code": "USD", "mnt": 3614.09, "chg": 1}, {"code": "EUR", "mnt": 3913.52, "chg": 1}, {"code": "JPY", "mnt": 22.5, "chg": 1}, {"code": "CNY", "mnt": 542.11, "chg": 1}, {"code": "KRW", "mnt": 2.75, "chg": 1}, {"code": "RUB", "mnt": 43.57, "chg": 1}, {"code": "GBP", "mnt": 4696.33, "chg": 1}]};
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
