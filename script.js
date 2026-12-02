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

// ===== Бодит мэдээнүүд (2026-12-03) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "ulstur", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Government%20Palace%20of%20Mongolia%20in%20May%202025%20%281%29.jpg?width=1000", "text": "Улсын Их Хурал Ерөнхийлөгчийн ээлжит бус сонгуулийн санал авах өдрийг 2027 оны хоёрдугаар сарын 25-ны пүрэв гарагт товлолоо. Сонгуулийн сурталчилгаа хоёрдугаар сарын 10-наас буюу шинийн 4-нөөс эхлэх юм. УИХ-ын дарга, Ерөнхийлөгчийн үүрэг гүйцэтгэгч С.Бямбацогт сонгуулийн товыг энэ долоо хоногт зарлахаар төлөвлөж буйгаа мэдэгдсэн бөгөөд Ерөнхий сайд Н.Учрал ч үүнийг дэмжихээ илэрхийлээд байв.\nХуульд зааснаар сонгуулийн товыг санал авах өдрөөс 70-аас доошгүй хоногийн өмнө зарлах ёстой бөгөөд УИХ сонгуулийн нөхцөл байдал үүссэнээс хойш ажлын 20 өдрийн дотор товыг тогтоох ёстой. Энэ хугацаа арванхоёрдугаар сарын 18-нд дуусна. Ерөнхийлөгч асан У.Хүрэлсүх арваннэгдүгээр сарын 19-нд өөрийн хүсэлтээр албан тушаалаасаа чөлөөлөгдсөн бөгөөд одоо УИХ-ын дарга С.Бямбацогт Ерөнхийлөгчийн үүргийг түр орлон гүйцэтгэж байна.\nНамууд нэр дэвшигчээ тодруулах ажилдаа оржээ. УИХ-ын гишүүн С.Амарсайхан нэр дэвшихээ мэдэгдсэн бол Ардчилсан намаас О.Цогтгэрэл, Б.Пүрэвдорж нарын нэр, МАН-аас Б.Жавхлан, С.Бямбацогт нарын нэр яригдаж байна. Харин ХҮН намын дарга Т.Доржханд сонгуулийг 2027 оны зургадугаар сард явуулахыг шаардаж, Үндсэн хуулийн цэцэд хандахаар төлөвлөж байна. Энэ удаагийн сонгуульд парламентад суудалтай таван нам, эвсэл нэр дэвшигч гаргах эрхтэй.\nҮндсэн хуульд Ерөнхийлөгчийн бүрэн эрх хугацаанаасаа өмнө дуусгавар болсон тохиолдолд дөрвөн сарын дотор ээлжит бус сонгууль явуулахаар заасан байдаг. Иймд хоёрдугаар сарын 25-нд товлогдсон санал хураалт нь Үндсэн хуулийн шаардлагыг хангаж байгаа юм.", "textEn": "Parliament has set February 25, 2027 — a Thursday — as polling day for the early presidential election. Campaigning will begin on February 10, the fourth day of the Lunar New Year. Speaker S. Byambatsogt, who is acting as president, had said he planned to announce the date this week, and Prime Minister N. Uchral had also said he supported doing so.\nBy law, the election date must be announced at least 70 days before polling day, and parliament must set the date within 20 working days of the circumstances arising. That deadline expires on December 18. Former President U. Khurelsukh stepped down at his own request on November 19, and Parliament Speaker S. Byambatsogt is now temporarily exercising presidential powers.\nThe parties have begun identifying their candidates. MP S. Amarsaihan has announced he will run, while the names of O. Tsogtgerel and B. Purevdorj are being mentioned for the Democratic Party and those of B. Javkhlan and S. Byambatsogt for the MPP. HUN Party leader T. Dorjkhand is demanding the election be held in June 2027 and plans to petition the Constitutional Court. Five parties and coalitions with seats in parliament are entitled to nominate a candidate in this election.\nThe Constitution requires an early election to be held within four months when a president's powers end before term. The February 25 polling day therefore meets the constitutional requirement.", "time": "15 мин", "timeEn": "15 min", "title": "Ерөнхийлөгчийн ээлжит бус сонгуулийн санал авах өдрийг 2027 оны хоёрдугаар сарын 25-нд товлолоо", "titleEn": "Early presidential election set for February 25, 2027"},
  {"cat": "ulstur", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/UBTZ%202TE116UM-022%20Cagaan%20Had%20-%20Sumangijn%20Zoo.jpg?width=760", "text": "Гашуунсухайтын төмөр замын гэрээтэй холбоотой тухайн үеийн Үндэсний аюулгүй байдлын зөвлөлийн зөвлөмжийг энэ долоо хоногт багтаан олон нийтэд ил болгохоор Засгийн газар шийдвэрлэлээ. Энэ тухай Засгийн газрын хэрэг эрхлэх газрын дарга Б.Бат-Эрдэнэ Засгийн газрын арванхоёрдугаар сарын 2-ны ээлжит хуралдаанаас гарсан шийдвэрийг танилцуулахдаа мэдэгдэв.\n2019 оны 05/05 дугаар зөвлөмж дэх төмөр замын дэд бүтцийн төслүүд болон нүүрс урьдчилан борлуулах гэрээтэй холбоотой асуудлыг албаны нууцаас гаргаж ил болгоно. Өнөөдрийн байдлаар тус компанид төрийн болон албаны нууцад хамруулсан гэрээ байхгүй бөгөөд Засгийн газрын шийдвэрийн дагуу ил болгосон гэрээг байгууллагын цахим сайтад байршуулж, нийтийн ил тод байдлыг хангасан байна.\nМөн Засгийн газрын хуралдаанаар “Шинэ цагийн малчин” аяныг өрнүүлэх асуудлыг хэлэлцлээ. Хүнс, хөдөө аж ахуй, хөнгөн үйлдвэрийн сайд Ц.Идэрбатын танилцуулснаар мал аж ахуйн салбарын гол суурь болсон уламжлалт бэлчээрийн мал аж ахуй эрхлэгчдийг дэмжихэд чиглэсэн уг аян өрнөх юм.", "textEn": "The government has decided to make public this week the National Security Council recommendation of the time concerning the Gashuunsukhait railway agreement. Chief of Staff B. Bat-Erdene announced this when presenting the decisions of the cabinet's regular meeting on December 2.\nThe matters in recommendation 05/05 of 2019 concerning railway infrastructure projects and coal pre-sale contracts will be removed from official secrecy and disclosed. As of today, the company has no contracts covered by state or official secrecy, and contracts disclosed under the government decision have been posted on the organisation's website to ensure public transparency.\nThe cabinet also discussed launching the \"New-Era Herder\" campaign. According to Food, Agriculture and Light Industry Minister Ts. Iderbat, the campaign is aimed at supporting traditional pastoral herders, who are the main foundation of the livestock sector.", "time": "30 мин", "timeEn": "30 min", "title": "Гашуунсухайтын гэрээтэй холбоотой ҮАБЗ-ийн зөвлөмжийг энэ долоо хоногт ил болгоно", "titleEn": "Security council recommendation on Gashuunsukhait railway deal to be made public this week"},
  {"cat": "ulstur", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2007.JPG?width=760", "text": "“Оюу толгой”-н ногдол ашгийг иргэдэд бэлнээр олгох эсэх асуудлыг Улсын Их Хурал шийдвэрлэнэ. Ерөнхийлөгч асан У.Хүрэлсүх энэ оны арваннэгдүгээр сарын 3-нд “Оюу толгой”-н ногдол ашгийг хэрхэн зарцуулах талаар Ерөнхий сайд Н.Учрал, Сангийн сайд З.Мэндсайхан нарыг хүлээн авч уулзан, чиглэл өгсөн юм.\nТэрбээр “Оюу толгой”-н анхны ногдол ашгийг хэрхэн зарцуулах асуудал олон нийтийн анхаарлын төвд орж, нийтийн өргөдлийн системд 100 мянга гаруй иргэн ногдол ашгаа шууд хүртэх саналыг ирүүлээд байна. Иймд баялгийн өгөөжийг иргэн бүрд хүртээх нь цаг үеийн шаардлагад нийцсэн шийдвэр болно гэж үзэж, өөрийн байр сууриа Ерөнхий сайдад илэрхийлсэн байна.\nУ.Хүрэлсүхийн чиглэлийн дагуу “Оюу толгойн ногдол ашгийг иргэдэд бэлнээр олгох” өргөдлийг Эдийн засаг, Өргөдлийн байнгын хорооны хамтарсан хуралдаанаар хэлэлцэж, хуулийн төсөл санаачлах боломжийг судлах ажлын хэсэг байгуулаад байгаа юм. Сангийн сайд З.Мэндсайхан арваннэгдүгээр сарын 12-нд ногдол ашгийн хугацааг 2027 он руу урагшлуулсан бөгөөд тэр жилдээ монголын талд 3 их наяд төгрөгийн төлбөр хийх асуудлыг хэлэлцсэн гэж мэдэгдсэн байна. Ерөнхийлөгч асан албан тушаалаасаа чөлөөлөгдсөн ч энэ асуудал УИХ-ын түвшинд хэлэлцэгдэж байгаа тул зогсохгүй юм.", "textEn": "Parliament will decide whether the Oyu Tolgoi dividend is paid to citizens in cash. On November 3 this year, former President U. Khurelsukh met Prime Minister N. Uchral and Finance Minister Z. Mendsaikhan and gave them direction on how the Oyu Tolgoi dividend should be spent.\nHe said the question of how to spend Oyu Tolgoi's first dividend had become a focus of public attention, with more than 100,000 citizens submitting proposals through the public petitions system to receive their dividend directly. He therefore told the prime minister that sharing the benefits of the country's mineral wealth with every citizen would be a decision fitting the times.\nFollowing Khurelsukh's direction, the petition to \"pay the Oyu Tolgoi dividend to citizens in cash\" was debated at a joint meeting of the Economic and Petitions standing committees, and a working group was set up to study the possibility of initiating a bill. Finance Minister Z. Mendsaikhan said on November 12 that the dividend timetable had been brought forward to 2027 and that a payment of 3 trillion tugriks to the Mongolian side that year had been discussed. Although the former president has stepped down, the matter is being debated at parliamentary level and will not stop.", "time": "45 мин", "timeEn": "45 min", "title": "“Оюу толгой”-н ногдол ашгийг иргэдэд бэлнээр олгох эсэхийг УИХ шийдвэрлэнэ", "titleEn": "Parliament to decide whether Oyu Tolgoi dividends go to citizens in cash"},
  {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Wheelchair%20users%20Wynnum%20Pier%20Wynnum%20P1400521.jpg?width=760", "text": "Өнөөдөр буюу арванхоёрдугаар сарын 3-нд Хөгжлийн бэрхшээлтэй хүний эрхийг хамгаалах олон улсын өдөр тохиож байна. Энэ өдрийг тохиолдуулан Засгийн газар хөгжлийн бэрхшээлтэй иргэдэд нийгмийн халамжийн сангаас олгох протез, ортопед болон тусгай хэрэгслийн жагсаалтын жишиг үнийг шинэчилж, тусламж, хөнгөлөлт олгох журмыг баталлаа.\nГэр бүл, хөдөлмөр, нийгмийн хамгааллын сайд Т.Аубакирын танилцуулснаар ахмад настан, хөгжлийн бэрхшээлтэй хүнд олгох протез, ортопед, туслах хэрэгслийн нэр төрлийг нэмэгдүүлсэн байна. Хүүхдийн өсөлт, хөгжилд уялдуулан хиймэл эрхтэн, туслах хэрэгслийг жил тутам шинэчлэхээр тусгажээ. Хиймэл эд эрхтэн, протез, ортопедийн хэрэглээ жилээс жилд өсөж байгаа юм.\nЕрөнхий сайд Н.Учрал энэ сарын 25-ны дотор Хөгжлийн бэрхшээлтэй хүний эрхийн тухай хуулийг дахин сайжруулж, УИХ-д өргөн барих чиглэл өгсөн байна. Засгийн газрын хуралдаанаар өнөөдрөөс эхлэн дараа жилийн энэ өдөр хүртэл хөгжлийн бэрхшээлтэй иргэдэд зориулж ямар ажил хэрэгжүүлэх талаар хэлэлцсэн юм.", "textEn": "Today, December 3, marks the International Day of Persons with Disabilities. On this occasion, the government approved an updated list and reference prices for prostheses, orthopaedic devices and assistive equipment provided to persons with disabilities from the social welfare fund, along with the procedure for granting assistance and benefits.\nAccording to Family, Labour and Social Protection Minister T. Aubakir, the range of prostheses, orthopaedic and assistive devices provided to older people and persons with disabilities has been expanded. Artificial limbs and assistive devices for children will be renewed every year in line with their growth and development. Demand for prostheses and orthopaedic devices is growing year by year.\nPrime Minister N. Uchral instructed that an improved Law on the Rights of Persons with Disabilities be submitted to parliament by December 25. The cabinet meeting also discussed what work will be carried out for persons with disabilities from today until the same day next year.", "time": "1 цаг", "timeEn": "1 hour", "title": "Өнөөдөр Хөгжлийн бэрхшээлтэй хүний эрхийг хамгаалах олон улсын өдөр тохиож байна", "titleEn": "International Day of Persons with Disabilities marked today"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Buses%20at%20Sansar%2C%20Ulaanbaatar.jpg?width=760", "text": "Ирэх онд нийтийн тээврийн автобусны үйлчилгээний үнэ нэмэгдэхгүй гэж хотын дарга Б.Пүрэвдагва мэдэгдлээ. 2027 онд нийтийн тээврийн салбарт нийслэлийн төсвөөс 463.9 тэрбум төгрөгийг зарцуулахаар төсөвлөсөн байна.\nЭнэхүү хөрөнгөөр 156 шинэ автобус худалдаж авах юм байна. Ингэснээр 15 бүсэд шинэ чиглэл нэмж, 28 чиглэлд автобусны хүртээмжийг нэмэгдүүлнэ гэж хотын дарга танилцуулав. Өнгөрсөн оны хоёрдугаар сарын 1-нээс автобусаар зорчих үнэ 500 төгрөг байсныг 1,000 төгрөг болгож, нэмсэн билээ.\nИрэх жил Хан-Уул дүүрэгт 13.2 км их багтаамжийн тээврийн шугам байгуулж, ART буюу орчин үеийн трамвайг Архивын ерөнхий газраас Тэмээтэй хөшөө хүртэл, BYD компанитай хамтран “Sky Shuttle” гүүрэн тээврийг Зунжингаас 7 буудал, 32-ын тойрог хүртэл явуулахаар төлөвлөжээ. Өнөөдрийн байдлаар нийслэлд 1,100 гаруй автобус иргэдэд үйлчилж байгаа ч хүйтний улиралтай зэрэгцээд иргэдийг удаан хүлээлгэдэг нь үргэлжилсээр байна.", "textEn": "City bus fares will not rise next year, Mayor B. Purevdagva said. The city budget for 2027 allocates 463.9 billion tugriks to the public transport sector.\nThe funding will be used to buy 156 new buses. This will add new routes in 15 zones and improve bus coverage on 28 routes, the mayor said. On February 1 last year, the bus fare was raised from 500 to 1,000 tugriks.\nNext year, a 13.2 km high-capacity transport line will be built in Khan-Uul district, with ART — a modern tram — running from the General Archives to the Camel Statue, and a \"Sky Shuttle\" elevated transport system with seven stops from Zunjin to the 32nd roundabout, built with BYD. Today more than 1,100 buses serve the capital, but long waits for passengers continue into the cold season.", "time": "1 цаг", "timeEn": "1 hour", "title": "Ирэх онд нийтийн тээврийн автобусны үйлчилгээний үнэ нэмэгдэхгүй", "titleEn": "City bus fares will not rise next year"},
  {"cat": "niigem", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Blizzard%20CYCB.jpg?width=760", "text": "Арванхоёрдугаар сарын 3-ны өдөр Монгол-Алтайн уулархаг нутгаар цас орж, цасан шуурга шуурч, Алтайн салбар уулсаар салхи шуургатай байхыг Цаг уур, орчны шинжилгээний газраас анхаарууллаа. Өнгөрсөн хоногт Өмнөговь аймгийн 6 суманд 0.9 мм, Увс аймгийн 3 суманд 1 см, Ховд аймгийн 3 суманд 6 мм цас орсон байна.\nӨнөөдөр Баян-Өлгийн зарим, Ховд, Увсын баруун сумдын нутгаар 0.0-3.0 мм цас орж, цасан шуурга шуурна. Салхи нутгийн баруун хагаст баруунаас, бусад нутгаар баруун хойноос секундэд 6-11 метр, Алтайн уулархаг нутгаар секундэд 15-17 метр хүрч ширүүснэ. Улаанбаатар хотод багавтар үүлтэй, цас орохгүй, өдөртөө 13-15 хэм хүйтэн байна.\nАрванхоёрдугаар сарын 2-3-нд шилжих шөнө Баян-Өлгий, Ховд, Увс, Говь-Алтай, Завханы зарим, Хөвсгөл, Архангайн баруун сумдын нутгаар 0.1-8.0 мм цас орох төлөвтэй байна. Арванхоёрдугаар сарын 4-нөөс ихэнх нутгаар хүйтний эрч чангарч, Дархадын хотгор, Завхан, Заг-Байдраг голын эх, Хүрэнбэлчир орчим, Идэр, Тэс голын хөндийгөөр шөнөдөө 34-39 хэм хүрч хүйтрэх төлөвтэй байна. Малчид, тээвэрчид, иргэд хол замд гарахаас өмнө цаг агаарын сэрэмжлүүлгийг тогтмол авч ашиглахыг мэргэжилтнүүд зөвлөж байна.", "textEn": "Snow and blizzards are expected in the Mongolian Altai mountains on December 3, with strong winds in the Altai ranges, the National Agency for Meteorology and Environmental Monitoring warned. In the past day, 0.9 mm of snow fell in six sums of Umnugovi, 1 cm in three sums of Uvs and 6 mm in three sums of Khovd.\nToday, 0.0-3.0 mm of snow and blizzards are forecast in parts of Bayan-Ulgii, Khovd and western Uvs. Wind will be from the west in the western half of the country and from the northwest elsewhere at 6-11 metres per second, strengthening to 15-17 metres per second in the Altai mountains. In Ulaanbaatar it will be slightly cloudy with no snow and daytime temperatures of minus 13 to 15 degrees.\nOn the night of December 2-3, 0.1-8.0 mm of snow is forecast in parts of Bayan-Ulgii, Khovd, Uvs, Gobi-Altai and Zavkhan and in western Khuvsgul and Arkhangai. From December 4 the cold will intensify across most of the country, with night temperatures of minus 34 to 39 degrees in the Darkhad valley, at the sources of the Zavkhan and Zag-Baidrag rivers, around Khurenbelchir and in the Ider and Tes valleys. Experts advise herders, drivers and residents to check weather warnings regularly before long journeys.", "time": "1 цаг", "timeEn": "1 hour", "title": "Баруун аймгуудаар цасан шуурга шуурч, арванхоёрдугаар сарын 4-нөөс ихэнх нутгаар хүйтний эрч чангарна", "titleEn": "Blizzards in western provinces as cold intensifies across most of the country from December 4"},
  {"cat": "edzasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Petrol%20pump%20mp3h0354.jpg?width=760", "text": "АИ-92 автобензиний үнэ ирэх даваа гараг буюу энэ сарын 7-ноос литр тутамдаа 600 төгрөгөөр буурч 2,850 төгрөг болно гэж Аж үйлдвэр, эрдэс баялгийн сайд Г.Дамдинням мэдэгдлээ. Татварын хөнгөлөлт, хөнгөлөлттэй зээл зэргийг хэрэгжүүлсний үр дүнд шатахууны үнэ ахин буурч байгаа юм.\nБусад шатахууны үнэ ч адилхан буурна. Тухайлбал, АИ-92 евро-3, 4, 5 төрөл 500 төгрөгөөр, дизель түлш энэ сарын 15-наас эхлэн 400 төгрөгөөр буурна. Өнөөдрөөс эхлэн аж ахуйн нэгжүүдтэй хэлэлцээ хийж, Үнийн зөвлөлийг хуралдуулж, үнэ бууруулах ажлаа хэрэгжүүлнэ.\nӨнгөрсөн арваннэгдүгээр сард нийт 85 мянган тонн шатахуун импортоор авсан бөгөөд хүлээгдэл, дараалалгүй байна. Шатахууны үнэ буурч байгаа тул бараа бүтээгдэхүүний үнээ дагаж бууруулахыг аж ахуйн нэгжүүдэд уриалж байна. Газрын тосны үйлдвэр барих ажил маш эрчимтэй явж байгаа бөгөөд өдөрт гурван ээлжээр ажиллаж, 2026 оны төгсгөл гэхэд гүйцэтгэл 60-70 хувьд хүрэхээр байна.", "textEn": "The price of AI-92 petrol will fall by 600 tugriks per litre to 2,850 tugriks from next Monday, December 7, Industry and Mineral Resources Minister G. Damdinnyam said. Fuel prices are falling again as a result of tax relief and preferential loans.\nOther fuel prices will also fall. AI-92 Euro-3, 4 and 5 grades will fall by 500 tugriks, and diesel will fall by 400 tugriks from December 15. From today, talks will be held with businesses and the Price Council will meet to carry out the price cuts.\nA total of 85,000 tonnes of fuel were imported in November, with no queues or backlogs. As fuel prices fall, businesses are being urged to cut the prices of consumer goods as well. Construction of the oil refinery is proceeding intensively, with three shifts a day, and completion is expected to reach 60-70 percent by the end of 2026.", "time": "2 цаг", "timeEn": "2 hours", "title": "АИ-92 автобензиний үнэ ирэх даваа гарагаас 600 төгрөгөөр буурч 2,850 төгрөг болно", "titleEn": "AI-92 petrol to fall by 600 tugriks to 2,850 from Monday"},
  {"cat": "edzasag", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Preston%20Bus%20Station%2020200226.jpg?width=760", "text": "Хот хоорондын зорчигч тээврийн тариф 10-30 мянган төгрөгөөр нэмэгджээ. Улаанбаатар хот болон аймгийн төвүүдийг холбосон чиглэлүүдэд зорчих үнэ нэмэгдсэн нь орон нутаг руу байнга зорчдог иргэдийн зардалд шууд нөлөөлж байна.\nТариф нэмэгдсэн нь шатахууны үнэ буурч байгаа үед гарч байгаа нь анхаарал татаж байна. АИ-92 автобензиний үнэ ирэх даваа гарагаас 600 төгрөгөөр буурч 2,850 төгрөг болохоор байгаа бөгөөд дизель түлш ч энэ сарын 15-наас 400 төгрөгөөр буурна.\nХот хоорондын тээврийн үйлчилгээ нь орон нутгийн иргэд, оюутан, бизнес эрхлэгчдийн өдөр тутмын хөдөлгөөнд чухал үүрэгтэй. Тарифын өөрчлөлтийн шалтгаан, хамрах чиглэлийн талаарх дэлгэрэнгүй мэдээллийг холбогдох байгууллагуудаас тодруулж байгаа бөгөөд шинэ мэдээлэл гармагц хүргэх болно.", "textEn": "Intercity passenger fares have risen by 10,000-30,000 tugriks. Higher fares on routes linking Ulaanbaatar with provincial centres directly affect the costs of people who travel regularly to the regions.\nThe increase is notable because it comes as fuel prices are falling. AI-92 petrol is set to fall by 600 tugriks to 2,850 tugriks from next Monday, and diesel will also fall by 400 tugriks from December 15.\nIntercity transport plays an important role in the daily movement of local residents, students and businesspeople. Details about the reasons for the fare change and the routes covered are being clarified with the relevant authorities, and updates will follow as new information becomes available.", "time": "2 цаг", "timeEn": "2 hours", "title": "Хот хоорондын зорчигч тээврийн тариф 10-30 мянган төгрөгөөр нэмэгджээ", "titleEn": "Intercity passenger fares rise by 10,000-30,000 tugriks"},
  {"cat": "edzasag", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Meat%20market%20at%20New%20Market%2C%20Kolkata%2001.jpg?width=760", "text": "“Өвлийн идэш-2026” өргөтгөсөн худалдаагаар 6.5 тэрбум төгрөгийн борлуулалт хийжээ. Өвлийн хүнсээ бэлтгэх зорилготой нэгдсэн худалдаа энэ оны арваннэгдүгээр сарын 25-нд Төв цэнгэлдэхэд эхэлсэн юм.\nӨвлийн идэш нь монгол өрх бүрийн өвлийн бэлтгэлийн хамгийн чухал хэсэг бөгөөд мах, махан бүтээгдэхүүн, сүүн бүтээгдэхүүнийг өргөтгөсөн худалдаагаар худалдан авдаг уламжлалтай. Худалдаанд оролцсон үйлдвэрлэгчид, худалдаачид бүтээгдэхүүнээ шууд хэрэглэгчдэд хүргэж байна.\n6.5 тэрбум төгрөгийн борлуулалт нь өвлийн идээний худалдаа иргэдийн дунд эрэлт өндөртэй байгааг харуулж байна. Хүйтний улирал эхэлж буй энэ үед айл өрхүүд өвлийн хүнсээ бэлтгэх ажилдаа идэвхтэй оролцож байна.", "textEn": "The \"Winter Food-2026\" expanded trade fair recorded 6.5 billion tugriks in sales. The fair, aimed at helping households prepare food for winter, began on November 25 this year at the Central Stadium.\nWinter food is the most important part of every Mongolian household's winter preparations, and families traditionally buy meat, meat products and dairy products at the expanded fair. Producers and traders taking part in the fair sell their products directly to consumers.\nSales of 6.5 billion tugriks show that demand for winter food at the fair is high. As the cold season begins, households are actively preparing their winter food supplies.", "time": "2 цаг", "timeEn": "2 hours", "title": "“Өвлийн идэш-2026” өргөтгөсөн худалдаагаар 6.5 тэрбум төгрөгийн борлуулалт хийжээ", "titleEn": "'Winter Food-2026' fair records 6.5 billion tugriks in sales"},
  {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Beijing%20China%20Tiananmen-Square-01.jpg?width=760", "text": "БНАСАУ-ын удирдагч Ким Жон Ун БНХАУ-ын дарга Ши Жиньпиний урилгаар Хятадад төрийн айлчлал хийж, Бээжинд хүрлээ. Хоёр улс арваннэгдүгээр сарын 30-нд айлчлалыг албан ёсоор зарласан бөгөөд энэ нь Ким Жон Уны анхны төрийн айлчлал, БНАСАУ-ын удирдагчийн 1982 онд Ким Ир Сен айлчилснаас хойших анхны төрийн айлчлал болж байна.\nШи Жиньпин Ким Жон Унд Хятадын “бат бөх дэмжлэг”-ийг амлаж, хоёр улс харилцаагаа улам нягтруулахаар тохиролцлоо. Өмнөд Солонгосын тагнуулын байгууллагын мэдээлснээр Ким Жон Ун арваннэгдүгээр сарын 30-ны үдээс хойш Пхеньянаас тусгай галт тэргээр хөдөлж, арванхоёрдугаар сарын 1-ний үүрээр Хятадын Дандун хотоор дамжин Бээжинд хүрчээ. Ши Жиньпинь Ким Жон Уныг угтах ёслол, хэлэлцээ, хүлээн авалт зохион байгууллаа.\nХэлэлцээний гол сэдэв нь эдийн засгийн хамтын ажиллагааг өргөжүүлэх, АНУ-тай хийх яриа хэлэлцээний өмнө байр сууриа уялдуулах явдал гэж үзэж байна. Ким Жон Ун арванхоёрдугаар сарын 3-нд эх орондоо буцах төлөвтэй байна. Айлчлал нь АНУ, Хятад, Оросын гурван талт дээд хэмжээний уулзалтын дараа, арванхоёрдугаар сарын дунд Майамид болох “Их 20”-ийн дээд хэмжээний уулзалтын өмнө болж байгаа нь онцгой анхаарал татаж байна. Энэ жил БНАСАУ-Хятадын найрамдлын гэрээний 65 жилийн ой тохиож байгаа юм.", "textEn": "North Korean leader Kim Jong Un has arrived in Beijing on a state visit to China at the invitation of Chinese President Xi Jinping. The two countries officially announced the visit on November 30; it is Kim's first state visit and the first state visit by a North Korean leader since Kim Il Sung visited in 1982.\nXi Jinping pledged China's \"steadfast support\" to Kim Jong Un, and the two countries agreed to tighten their ties. According to South Korea's intelligence service, Kim left Pyongyang by special train on the afternoon of November 30 and reached Beijing early on December 1 via the Chinese city of Dandong. Xi hosted a welcome ceremony, talks and a banquet for Kim.\nThe main topics are expected to be expanding economic cooperation and coordinating positions ahead of talks with the United States. Kim is expected to return home on December 3. The visit comes after a trilateral summit of the United States, China and Russia and ahead of the G20 summit in Miami in mid-December, drawing particular attention. This year also marks the 65th anniversary of the North Korea-China friendship treaty.", "time": "3 цаг", "timeEn": "3 hours", "title": "Ши Жиньпин Ким Жон Унд Хятадын “бат бөх дэмжлэг”-ийг амлав", "titleEn": "Xi pledges China's 'steadfast support' to Kim Jong Un"},
  {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Warren%20Buffett%20at%20the%202015%20SelectUSA%20Investment%20Summit.jpg?width=760", "text": "Домогт хөрөнгө оруулагч, Berkshire Hathaway компанийн тэргүүн Уоррен Баффет 96 насандаа таалал төгсөв. Дэлхийн санхүүгийн салбарын удирдагчид түүнд хүндэтгэл үзүүлж, эмгэнэл илэрхийлж байна.\nБаффет нь хэдэн арван жилийн турш Berkshire Hathaway компанийг удирдаж, дэлхийн хамгийн алдартай, нөлөө бүхий хөрөнгө оруулагчдын нэг болсон юм. Түүнийг “Омахагийн мэргэн” хэмээн нэрлэдэг бөгөөд үнэ цэнийн хөрөнгө оруулалтын зарчмаар баялаг бүтээсэн нь олон сая хүнд үлгэр дуурайлал болсон билээ.\nТүүний үхэл дэлхийн санхүүгийн зах зээлд гүнзгий цочрол үүсгэж, хөрөнгө оруулагчид, эдийн засагчид түүний өв, сургамжийн талаар дурсан ярьж байна. Баффет 96 насандаа таалал төгссөн нь нэгэн эрин үеийн төгсгөл боллоо гэж ажиглагчид үзэж байна.", "textEn": "Legendary investor and Berkshire Hathaway chairman Warren Buffett has died at the age of 96. Leaders of the global financial world are paying tribute and expressing their condolences.\nBuffett led Berkshire Hathaway for decades and became one of the world's most famous and influential investors. Known as the \"Oracle of Omaha\", he built his fortune on the principles of value investing, setting an example for millions of people.\nHis death has deeply shaken global financial markets, with investors and economists recalling his legacy and lessons. Observers say that Buffett's death at 96 marks the end of an era.", "time": "3 цаг", "timeEn": "3 hours", "title": "Домогт хөрөнгө оруулагч Уоррен Баффет 96 насандаа таалал төгсөв", "titleEn": "Legendary investor Warren Buffett dies at 96"},
  {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Michael-Caine-1967-Helsinki-b.jpg?width=760", "text": "Хоёр удаагийн Оскарын шагналт, нэрт Британийн жүжигчин Майкл Кейн 93 насандаа таалал төгсөв. Түүний олон арван жилийн турш үргэлжилсэн кино урлагийн замнал дэлхийн кино урлагт гүнзгий мөрөө үлдээсэн юм.\nКейн “Зулу”, “Алфи”, “Италийн ажил”, “Харанхуй баатар” зэрэг олон алдартай кинонд тоглож, хоёр удаа Оскарын шагнал хүртсэн билээ. Түүний дүрүүд үеийн үед үзэгчдийн сэтгэлд хоногшсон бөгөөд Британийн кино урлагийн бэлгэ тэмдэг болсон юм.\nКино урлагийнхан болон дэлхийн өнцөг булан бүрийн шүтэн бишрэгчид түүнд хүндэтгэл үзүүлж байна. Майкл Кейн 93 насандаа таалал төгссөн нь кино урлагийн нэгэн агуу эрин үеийн төгсгөл боллоо гэж шүүмжлэгчид үзэж байна.", "textEn": "Acclaimed British actor and two-time Academy Award winner Michael Caine has died at the age of 93. His film career, spanning many decades, left a deep mark on world cinema.\nCaine starred in many celebrated films, including \"Zulu\", \"Alfie\", \"The Italian Job\" and \"The Dark Knight\", and won two Academy Awards. His performances stayed in audiences' hearts across generations, and he became a symbol of British cinema.\nFilmmakers and fans around the world are paying tribute to him. Critics say that Michael Caine's death at 93 marks the end of a great era in cinema.", "time": "3 цаг", "timeEn": "3 hours", "title": "Хоёр удаагийн Оскарын шагналт жүжигчин Майкл Кейн 93 насандаа таалал төгсөв", "titleEn": "Two-time Oscar winner Michael Caine dies at 93"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Sansad%20Bhavan%2C%20Delhi%2C%20BNK.jpg?width=760", "text": "Энэтхэгийн парламентын доод танхим Лок Сабха суудлын тоог 790-өөс 850 болгож, эмэгтэйчүүдэд 33 хувийн квот олгох тухай хуулийн төслийг баталлаа. Төслийн төлөө 363 гишүүн санал өгч, 166 гишүүн эсрэг санал өгсөн байна.\nЕрөнхий сайд Нарендра Моди бүх улс төрийн намуудад хандан эмэгтэйчүүдийн төлөөллийг хангах гурван хуулийн төслийг санал нэгтэй батлахыг уриалсан бөгөөд энэ нь эмэгтэйчүүдэд зохих улс төрийн төлөөлөл олгох боломж гэж нэрлэсэн юм. Хууль батлагдсанаар Энэтхэгийн парламент дахь эмэгтэйчүүдийн төлөөлөл эрс нэмэгдэх төлөвтэй байна.\nХарин сөрөг хүчний удирдагч Малликаржун Харге 850 суудалтай болох төлөвлөгөөг “саналын хулгай” гэж нэрлэн шүүмжилжээ. Мөн баримт бичгүүдээс сөрөг хүчний есөн гишүүн квотын хуулийн төлөө санал өгсөн нь илэрсэн байна. Хуулийн төслийн хэлэлцүүлэг Энэтхэгийн улс төрийн хүрээнд хурц маргаан дагуулсаар байна.", "textEn": "India's lower house of parliament, the Lok Sabha, has passed a bill raising the number of seats from 790 to 850 and granting women a 33 percent quota. A total of 363 members voted in favour and 166 against.\nPrime Minister Narendra Modi appealed to all political parties to pass unanimously the three bills implementing women's reservation, calling it an opportunity to ensure women get their due political representation. Once the law takes effect, women's representation in India's parliament is expected to increase sharply.\nOpposition leader Mallikarjun Kharge, however, criticised the 850-seat plan as \"vote theft\". Documents have also shown that nine opposition MPs voted in favour of the quota bill. Debate on the bill continues to stir sharp controversy in Indian politics.", "time": "4 цаг", "timeEn": "4 hours", "title": "Энэтхэгийн парламент суудлын тоог 850 болгож, эмэгтэйчүүдэд 33 хувийн квот олгох хуулийг баталлаа", "titleEn": "Indian parliament approves bill raising seats to 850 with 33% women's quota"},
  {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Kyiv%20skyline%20%2815688086793%29.jpg?width=760", "text": "Оросын пуужин, нисгэгчгүй онгоцны довтолгооны улмаас Киев хот дахь Британийн элчин сайдын өргөө гэмтсэн байна. Довтолгоо нь Украины нийслэлийн аюулгүй байдлын талаарх санаа зовнилыг дахин нэмэгдүүлжээ.\nОрос улс Украинтай орон нутгийн хэмжээнд гал зогсоох талаар ярилцаж, атомын цахилгаан станцын эрчим хүчний шугамыг засах асуудлыг хэлэлцэж байгаа гэж мэдээлж байна. Эрчим хүчний дэд бүтэц нь дайны гол бай болж, өвлийн хүйтний улиралд сая сая иргэнийг цахилгаан, дулаангүй болгох эрсдэл үүсгэж байна гэж Киев үзэж байна.\nОрос-Украины дайн 2022 оны хоёрдугаар сараас хойш үргэлжилж байгаа бөгөөд хоёр тал дипломат шийдэлд хүрэх оролдлогын зэрэгцээ фронтын шугам дээр ширүүн тулалдаж байна. Олон улсын хамтын нийгэмлэг дайныг зогсоох, энхийн хэлэлцээг сэргээхэд чиглэсэн хүчин чармайлтаа үргэлжлүүлж байна.", "textEn": "Russian missile and drone attacks on Kyiv have damaged the residence of the British ambassador in the Ukrainian capital. The strikes have renewed concerns about security in Kyiv.\nRussia is reported to be discussing a local ceasefire with Ukraine to repair a power line at a nuclear power plant. Kyiv says energy infrastructure has become a main target of the war and risks leaving millions of people without electricity and heating in the winter cold.\nThe Russia-Ukraine war has continued since February 2022, with both sides fighting fiercely on the front line while diplomatic efforts to reach a settlement continue. The international community is continuing its efforts to stop the war and revive peace talks.", "time": "4 цаг", "timeEn": "4 hours", "title": "Оросын довтолгоо Киев дэх Британийн элчин сайдын өргөөг гэмтээжээ", "titleEn": "Russian strikes damage British ambassador's residence in Kyiv"},
  {"cat": "sport", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A%20judo%20competition%20%28FL61746722%29.jpg?width=760", "text": "Жүдо бөхийн өсвөрийн шигшээ баг Дэлхийн шилдэг багуудын аварга шалгаруулах цомын төлөөх тэмцээнд оролцохоор ОХУ-ын Москва хотноо хүрэлцэн очлоо. Тэмцээн арванхоёрдугаар сарын 2-18-ны хооронд зохион байгуулагдаж байна.\nМонгол Улсын баг тамирчид 2 дугаар хэсгийн сугалаа татсан бөгөөд хэсгийн эхний барилдаанаа Беларусын Минск багтай арванхоёрдугаар сарын 3-нд орон нутгийн цагаар 15:00 цагт хийнэ. Тус тэмцээнд хот болгоноос урьдчилсан шатны сонгон шалгаруултанд шалгарсан шилдэг 32 баг өрсөлдөж байна.\nТэмцээнд оролцоход чухал үүрэг гүйцэтгэж, сонгон шалгаруулалтын тэмцээнийг Монголдоо зохион байгуулсан Монголын жүдо бөхийн холбооны ерөнхийлөгч Х.Баттулга, ерөнхий нарийн бичгийн дарга Б.Батгэрэл нарт Монголын жүдочид талархал илэрхийлсэн байна. Өсвөрийн жүдочид Москвад амжилттай барилдаж, медаль хүртэхийг хөгжөөн дэмжигчид хүлээж байна.", "textEn": "Mongolia's junior judo team has arrived in Moscow, Russia, to compete for the World Best Teams Cup. The tournament is being held from December 2 to 18.\nThe Mongolian team drew Group 2 and will play its first match against Minsk of Belarus on December 3 at 15:00 local time. The tournament features the 32 best teams that qualified through preliminary selections in their cities.\nMongolian judoka expressed their thanks to Mongolian Judo Association president Kh. Battulga and general secretary B. Batgerel, who played an important role in the team's participation and organised the selection tournament in Mongolia. Fans are hoping the junior judoka will perform well and win medals in Moscow.", "time": "5 цаг", "timeEn": "5 hours", "title": "Өсвөрийн жүдочид Дэлхийн шилдэг багуудын цомын төлөөх тэмцээнд хүчээ сорино", "titleEn": "Junior judoka to compete for World Best Teams Cup"},
  {"cat": "sport", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Phil%20Heath%20Kai%20Greene.JPG?width=760", "text": "Бодибилдинг, бялдаржуулах урлагийн 17 дахь удаагийн дэлхийн аварга шалгаруулах тэмцээн өнөөдөр БНАЛАУ-ын нийслэл Вьентьян хотноо эхэлнэ. Тэмцээнд олон орны шилдэг бодибилдингчид хүч, биеийн галбираа сорин өрсөлдөх юм.\nДэлхийн аварга шалгаруулах тэмцээн нь бодибилдинг, фитнесийн спортын хамгийн нэр хүндтэй тэмцээнүүдийн нэг бөгөөд тамирчид жин, насны ангиллаар өрсөлддөг. Тэмцээний үеэр биеийн галбир, булчингийн хөгжил, тайзны үзүүлбэр зэргийг шүүгчид үнэлдэг байна.\nВьентьян хотноо болох энэ удаагийн дэлхийн аварга шалгаруулах тэмцээн нь Азийн бүс нутагт бодибилдингийн спортыг хөгжүүлэхэд чухал ач холбогдолтой гэж зохион байгуулагчид үзэж байна. Тэмцээний үр дүн, медальтнуудын талаарх мэдээллийг ойрын өдрүүдэд зарлах төлөвтэй байна.", "textEn": "The 17th World Bodybuilding and Fitness Championship opens today in Vientiane, the capital of Laos. Top bodybuilders from many countries will compete, testing their strength and physiques.\nThe world championship is one of the most prestigious events in bodybuilding and fitness, with athletes competing by weight and age category. During the competition, judges assess physique, muscle development and stage presentation.\nOrganisers say this championship in Vientiane is important for developing bodybuilding in Asia. Results and medallists are expected to be announced in the coming days.", "time": "5 цаг", "timeEn": "5 hours", "title": "Бодибилдинг, бялдаржуулах урлагийн ДАШТ өнөөдөр Вьентьян хотноо эхэлнэ", "titleEn": "World bodybuilding championship opens today in Vientiane"},
  {"cat": "soyol", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Christopher%20Le%20Brun%20works%20at%20his%20solo%20exhibition%20%22New%20Painting%22%20at%20Lisson%20Gallery%2C%202018.jpg?width=760", "text": "Монгол Улсын гавьяат багш Д.Батбаярын “Зургийн увидас” үзэсгэлэн, номын нээлт өнөөдөр Монголын Урчуудын эвлэлийн үзэсгэлэнгийн танхимд болно. Үзэсгэлэнд уран бүтээлчийн уран зургийн бүтээлүүд дэлгэгдэнэ.\nД.Батбаяр нь Монголын дүрслэх урлагийн салбарт олон жил ажиллаж, багш, уран бүтээлчийн хувиар олон шавь төрүүлсэн нэрт уран бүтээлч юм. Түүний бүтээлүүд Монголын уран зургийн хөгжилд өөрийн хувь нэмрийг оруулсан билээ.\n“Зургийн увидас” үзэсгэлэн, номын нээлт нь арванхоёрдугаар сарын соёлын амьдралыг баяжуулж, уран зураг сонирхогчдод онцгой үйл явдал болох төлөвтэй байна. Үзэсгэлэнгийн талаарх дэлгэрэнгүй мэдээллийг Монголын Урчуудын эвлэлийн үзэсгэлэнгийн танхимаас авах боломжтой.", "textEn": "The \"Charm of Painting\" exhibition and book launch by Merited Teacher of Mongolia D. Batbayar takes place today at the Mongolian Artists' Union gallery. The exhibition will display the artist's paintings.\nD. Batbayar has worked for many years in Mongolia's fine arts sector and, as a teacher and artist, has trained many students. His works have made their own contribution to the development of Mongolian painting.\nThe \"Charm of Painting\" exhibition and book launch are expected to enrich December's cultural life and be a special event for painting lovers. Further details about the exhibition are available from the Mongolian Artists' Union gallery.", "time": "6 цаг", "timeEn": "6 hours", "title": "Гавьяат багш Д.Батбаярын “Зургийн увидас” үзэсгэлэн өнөөдөр нээлтээ хийнэ", "titleEn": "Merited Teacher D. Batbayar's 'Charm of Painting' exhibition opens today"},
  {"cat": "tech", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Artificial%20Intelligence%2C%20AI.jpg?width=760", "text": "OpenAI компанийн загварууд Их Британийн хамгийн хүнд кибер аюулгүй байдлын шалгалтыг давжээ. Энэ нь хиймэл оюун ухааны чадавх хурдацтай хөгжиж буйн илрэл болж байна.\nХиймэл оюун ухааны тусламжтай халдлага дэлхий даяар эрс нэмэгдэж байгаа үед энэ мэдээ гарсан байна. Канадын засгийн газар хиймэл оюун ухааны тусламжтай гэж сэжиглэгдэж буй кибер халдлагыг илрүүлсэн бөгөөд төрийн цахим сүлжээнд зөвшөөрөлгүй нэвтрэх оролдлого илэрсэн юм.\nКибер аюулгүй байдлын мэргэжилтнүүд хиймэл оюун ухааны тусламжтай халдлага улам боловсронгуй болж, илрүүлэхэд хүндрэлтэй болж байгааг анхааруулж байна. Иймд төрийн байгууллагууд болон хувийн компаниуд аюулгүй байдлын системээ шинэчилж, хамгаалалтаа бэхжүүлэх шаардлагатай гэж үзэж байна.", "textEn": "OpenAI's models have passed the UK's hardest cybersecurity test. The result is a sign of how fast artificial intelligence capabilities are advancing.\nThe news comes as AI-assisted attacks are surging around the world. The Canadian government has detected a suspected AI-assisted cyberattack, with unauthorised activity found on state digital networks.\nCybersecurity experts warn that AI-assisted attacks are becoming ever more sophisticated and harder to detect. Government bodies and private companies therefore need to update their security systems and strengthen their defences, they say.", "time": "6 цаг", "timeEn": "6 hours", "title": "OpenAI-ийн загварууд Их Британийн хамгийн хүнд кибер аюулгүй байдлын шалгалтыг давжээ", "titleEn": "OpenAI models pass UK's 'hardest' cybersecurity test"},
  {"cat": "oronnutag", "id": 19, "region": "selenge", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Landscape%20near%20Jargalant%20in%20northern%20Mongolia%202018%2002.jpg?width=760", "text": "Сэлэнгэ аймгийн Сүхбаатар суманд Олон улсын хөгжлийн бэрхшээлтэй иргэдийн өдрийг тохиолдуулан нээлттэй арга хэмжээ зохион байгууллаа. Арга хэмжээ арваннэгдүгээр сарын 30-нд болж, хөгжлийн бэрхшээлтэй иргэд, тэдний гэр бүл, орон нутгийн иргэд оролцсон байна.\nАрга хэмжээний зорилго нь хөгжлийн бэрхшээлтэй иргэдийн эрх, оролцоог дэмжих, олон нийтийн ойлголтыг нэмэгдүүлэх явдал юм. Орон нутагт ийм арга хэмжээ зохион байгуулах нь хөгжлийн бэрхшээлтэй иргэдийг нийгмийн амьдралд бүрэн оролцуулах, тэдэнд чиглэсэн үйлчилгээг сайжруулахад чухал ач холбогдолтой.\nЭнэ өдөр улсын хэмжээнд хөгжлийн бэрхшээлтэй иргэдэд олгох протез, ортопед, туслах хэрэгслийн жагсаалтыг шинэчилж, хүүхдийн хиймэл эрхтэнг жил тутам шинэчлэхээр шийдвэрлэсэн байна. Сэлэнгэ аймгийн арга хэмжээ нь энэ чиглэлийн ажлын орон нутгийн нэгэн илрэл боллоо.", "textEn": "An open event was held in Sukhbaatar sum, Selenge Province, to mark the International Day of Persons with Disabilities. The event took place on November 30 and was attended by persons with disabilities, their families and local residents.\nThe aim of the event was to support the rights and participation of persons with disabilities and to raise public awareness. Holding such events in the regions is important for the full inclusion of persons with disabilities in social life and for improving services for them.\nOn this day, the list of prostheses, orthopaedic devices and assistive equipment provided to persons with disabilities was updated nationwide, and it was decided to renew children's artificial limbs every year. The Selenge event was a local expression of this work.", "time": "7 цаг", "timeEn": "7 hours", "title": "СЭЛЭНГЭ: Хөгжлийн бэрхшээлтэй иргэдийн өдрийг тохиолдуулан Сүхбаатар суманд нээлттэй арга хэмжээ зохион байгууллаа", "titleEn": "SELENGE: Open event held in Sukhbaatar sum for Day of Persons with Disabilities"}
];



function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-03", "items": [{"code": "USD", "mnt": 3611.5, "chg": 1}, {"code": "EUR", "mnt": 3923.35, "chg": -1}, {"code": "JPY", "mnt": 22.45, "chg": -1}, {"code": "CNY", "mnt": 542.45, "chg": -1}, {"code": "KRW", "mnt": 2.72, "chg": 0}, {"code": "RUB", "mnt": 43.65, "chg": -1}, {"code": "GBP", "mnt": 4701.99, "chg": -1}]};
let WEATHER = [
  {"city": "Улаанбаатар", "cityEn": "Ulaanbaatar", "lat": 47.9212, "lon": 106.9186, "tz": "Asia/Ulaanbaatar", "temp": -19, "code": 3},
  {"city": "Токио", "cityEn": "Tokyo", "lat": 35.6762, "lon": 139.6503, "tz": "Asia/Tokyo", "temp": 10, "code": 2},
  {"city": "Сөүл", "cityEn": "Seoul", "lat": 37.5665, "lon": 126.978, "tz": "Asia/Seoul", "temp": 9, "code": 53},
  {"city": "Бээжин", "cityEn": "Beijing", "lat": 39.9042, "lon": 116.4074, "tz": "Asia/Shanghai", "temp": 2, "code": 0},
  {"city": "Москва", "cityEn": "Moscow", "lat": 55.7558, "lon": 37.6173, "tz": "Europe/Moscow", "temp": -4, "code": 3}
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
