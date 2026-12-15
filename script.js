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

// ===== Бодит мэдээнүүд (2026-12-16) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Government%20Palace%20and%20Tamgha%20statue.jpg?width=1000", "text": "УИХ-ын Хууль зүйн байнгын хороо арванхоёрдугаар сарын 15-нд гүтгэлгийг Эрүүгийн хуульд гэмт хэрэг болгон нэмэх төсөл болон хамт өргөн мэдүүлсэн төслүүдийг хэлэлцэх нь зүйтэй гэж үзэн, асуудлыг чуулганы нэгдсэн хуралдаанд шилжүүлсэн гэж News.MN, UBN.mn мэдээлэв. Үүний зэрэгцээ хэвлэл мэдээллийн байгууллагууд эсэргүүцлийн хэлбэрээр Төрийн ордноос мэдээлэхгүй байх бойкот эхлүүлжээ.\nЗасгийн газар төслийг арванхоёрдугаар сарын 9-нд яаралтай горимоор өргөн мэдүүлсэн байна. Одоо Иргэний хуулиар зохицуулдаг гүтгэлгийг Эрүүгийн хуулийн шинэ 13.15 дугаар зүйлд оруулж, үндэсний аюулгүй байдлын эсрэг худал мэдээлэл тараах тухай 19.18 дугаар зүйл нэмэхээр тусгажээ. Торгууль, нийтэд тустай ажлаас гадна хорих ял байж болох ч дээд хэмжээ нь эх сурвалжуудад зөрүүтэй мэдээлэгдсэн тул эцсийн бичвэрээс тодрох асуудал хэвээр байна.\nӨдрийн эхээр Ерөнхий сайд Н.Учрал төслийг татах үүрэг өгсөн гэх мэдээлэл тарсан ч тэр мэдээллийг өгсөн УИХ-ын гишүүн Л.Мөнхбаясгалан хожим нь буруу байсныг News.MN-д хэлжээ. Засгийн газар төслийг татах албан ёсны шийдвэр гаргасан тухай мэдээлэл гараагүй байна.\nСэтгүүлчид Төрийн ордноос мэдээлэхгүй байх хамтын шийдвэрээ үргэлжлүүлэхээр болсныг News.MN мэдээлэв. Монголын сэтгүүлчдийн нэгдсэн эвлэл төслүүд нь үзэл бодол, үг хэлэх, хэвлэн нийтлэх болон мэдээлэл авах эрх чөлөөг үндэслэлгүй хязгаарлах эрсдэлтэй, мөн Монголын олон улсын гэрээний үүрэгтэй зөрчилдөж болзошгүй гэж үзжээ. Тэд Үндсэн хуулийн холбогдох заалт болон Иргэний болон улс төрийн эрхийн тухай олон улсын пактын 19 дүгээр зүйлийг дурдсан байна.\nУИХ-ын гишүүн Лу.Гантөмөр олон улсад гүтгэлгийг эрүүгийн хуулиас 20 жилийн өмнө хассаныг онцлон шүүмжилсэн бол Ч.Лодойсамбуу Ерөнхий сайдаас заалтыг татахыг шаардсан гэж мэдээлжээ. Чуулган пүрэв гарагт хэлэлцэж, санал хураах төлөвтэй гэсэн мэдээлэл ч гарсан байна.", "textEn": "Parliament's Standing Committee on Legal Affairs voted on 15 December that a bill making defamation a criminal offence, together with bills submitted with it, should be debated, and sent the matter to the plenary session, News.MN and UBN.mn reported. At the same time, media organisations began a boycott of reporting from the State Palace in protest.\nThe government submitted the bill under an urgent procedure on 9 December. It would move defamation, now handled under the Civil Code, into a new Article 13.15 of the Criminal Code and add Article 19.18 on spreading false information against national security. Prison terms would be possible besides fines and community service, but reports differ on the maximum, so that point still depends on the final text.\nReports spread earlier in the day that Prime Minister N. Uchral had instructed that the bill be withdrawn, but MP L. Munkhbayasgalan, who had given that information, later told News.MN it was wrong. There has been no report of a formal government decision to withdraw it.\nNews.MN reported that journalists would continue their joint decision not to report from the State Palace. The Confederation of Mongolian Journalists says the bills risk unduly restricting freedom of opinion, expression, the press and access to information, and may conflict with Mongolia's treaty obligations. It cited the Constitution and Article 19 of the International Covenant on Civil and Political Rights.\nMP Lu. Gantumur criticised the move, noting that international practice removed defamation from criminal law 20 years ago, while Ch. Lodoisambuu demanded that the Prime Minister withdraw the clause. The plenary was expected to debate and vote on Thursday, according to reports.", "time": "10 цаг", "timeEn": "10 hours", "title": "Гүтгэлгийг Эрүүгийн хуульд оруулах төслийг чуулган руу шилжүүлж, сэтгүүлчид Төрийн ордноос мэдээлэхээ зогсоов", "titleEn": "Defamation bill sent to plenary as journalists boycott State Palace reporting"},
  {"cat": "niigem", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Generic%20medicines%20with%20the%20yellow%20G%20stripe%20on%20pharmacy%20shelves%2C%20S%C3%A3o%20Paulo.jpg?width=760", "text": "Эрүүл мэндийн сайд Э.Батшугар арванхоёрдугаар сарын 15-нд мэдээлэгдсэн “Сайдаас асуу” хэлэлцүүлгийн үеэр эмийн үнийн хөнгөлөлтийн шинэчлэлийг танилцууллаа. Шинэ бодлогыг 2027 оны нэгдүгээр сарын 1-нээс хэрэгжүүлэхээр мэдээлсэн байна.\nӨмнөх жагсаалтын 669 эмийг дахин үнэлж, 132 эмийг шинээр нэмснээр нийт 591 эмийг 50 болон 70 хувийн хөнгөлөлттэй олгохоор болжээ. Мөн 289 эмийн хамтын төлбөрийг 100 хувь чөлөөлнө. Тэтгэврээс өөр тогтмол орлогогүй иргэн, 18 хүртэлх насны хүүхэд, хөгжлийн бэрхшээлтэй иргэн болон журмын зорилтот бүлгийнхэн шаардлага хангавал нэрлэсэн өвчний эмээ төлбөргүй авах боломжтой.\nҮүнээс гадна иргэний тухайн жилд хөнгөлөлттэй эмийн хамтын төлбөрт төлсөн зардал 792 мянган төгрөгт хүрвэл түүнээс хойших хамтын төлбөрийг 50 хувиар бууруулна. Өөрчлөлтүүд эмийн зардал, санхүүгийн дарамтыг багасгаж, зорилтот бүлгийн хүртээмжийг нэмэх зорилготой гэж сайд тайлбарлав.", "textEn": "Health Minister E. Batshugar presented a reform of medicine price discounts during an “Ask the Minister” discussion reported on 15 December. The new policy was reported as taking effect from 1 January 2027.\nAfter the previous list of 669 medicines was reassessed and 132 were newly added, a total of 591 medicines will be discounted by 50 or 70 percent. Co-payments for 289 medicines will also be waived in full. People with no regular income other than a pension, children up to 18, people with disabilities and other target groups named in the rules may receive medicines for specified illnesses without payment if they meet the requirements.\nIn addition, once a person has paid 792,000 tugriks in co-payments for discounted medicines in a year, later co-payments will be reduced by 50 percent. The minister said the changes aim to lower medicine costs and financial pressure while improving access for target groups.", "time": "20 цаг", "timeEn": "20 hours", "title": "Хөнгөлөлттэй эмийн жагсаалтыг шинэчилж, 289 эмийн хамтын төлбөрийг бүрэн чөлөөлнө", "titleEn": "Discounted medicine list revised, co-payments waived for 289 drugs"},
  {"cat": "ediin-zasag", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ulaanbaatar%20%2822514740867%29.jpg?width=760", "text": "Үндэсний статистикийн хороо арванхоёрдугаар сарын 15-нд 2026 оны эхний 11 сарын нийгэм, эдийн засгийн гол үзүүлэлтүүдийг танилцууллаа. Урьдчилсан гүйцэтгэлээр нэгдсэн төсвийн тэнцвэржүүлсэн орлого 28.8 их наяд төгрөг болж, өмнөх оны мөн үеэс 12.6 хувиар өсжээ. Нийт зарлага болон эргэж төлөгдөх цэвэр зээл 30.4 их наяд төгрөгт хүрч, 11.1 хувиар нэмэгдсэн байна.\nОрлогын өсөлтөд татвар голлон нөлөөлөв. Татварын орлого 26.6 их наяд төгрөг буюу 13.2 хувиар өссөн бол татварын бус орлого 2.2 их наяд төгрөг болжээ. Татварын дотор орлогын албан татвар 8.2 их наяд, нэмэгдсэн өртгийн албан татвар 6.4 их наяд, нийгмийн даатгалын орлого 5.8 их наяд төгрөг байв.\nЗардлын 39.3 хувийг урсгал шилжүүлэг, 33.3 хувийг бараа, үйлчилгээ, 19.8 хувийг хөрөнгийн зардал эзэлжээ. Орон нутгийн төсвийн орлого 7.3 их наяд, зарлага 7.5 их наяд төгрөг болж, 195 тэрбум төгрөгийн алдагдалтай гарсан байна.", "textEn": "The National Statistics Office presented the main social and economic indicators for the first 11 months of 2026 on 15 December. On preliminary figures, balanced revenue in the consolidated budget was 28.8 trillion tugriks, up 12.6 percent from a year earlier. Total spending and net repayable lending reached 30.4 trillion tugriks, an increase of 11.1 percent.\nTaxes were the main driver of revenue growth. Tax revenue rose 13.2 percent to 26.6 trillion tugriks, while non-tax revenue was 2.2 trillion. Within tax revenue, income tax accounted for 8.2 trillion tugriks, value-added tax 6.4 trillion and social insurance revenue 5.8 trillion.\nCurrent transfers made up 39.3 percent of spending, goods and services 33.3 percent and capital spending 19.8 percent. Local budget revenue was 7.3 trillion tugriks and spending 7.5 trillion, leaving a deficit of 195 billion tugriks.", "time": "18 цаг", "timeEn": "18 hours", "title": "Эхний 11 сард төсвийн орлого 28.8, зарлага 30.4 их наяд төгрөгт хүрэв", "titleEn": "Budget revenue reaches 28.8 trillion tugriks, spending 30.4 trillion in 11 months"},
  {"cat": "uls-tor", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ballot%20dropped%20into%20ballot%20box%202024%20Swedish%20EU%20election%20at%20St%C3%A5ngen%C3%A4sskolan%2C%20Brastad%202.jpg?width=760", "text": "УИХ-ын Төрийн байгуулалтын байнгын хороо арванхоёрдугаар сарын 15-нд Сонгуулийн ерөнхий хорооны гишүүнд нэр дэвшигчдийн сонсголыг зохион байгууллаа. Сонсгол 12.18 цагт 53.1 хувийн ирцтэй эхэлж, УИХ-ын гишүүн Ч.Ундрам даргалсан байна.\nЕрөнхийлөгчөөс Д.Даваа-Очир, Улсын дээд шүүхээс Д.Баяндүүрэн, байнгын хорооноос Ж.Бямбадуламыг нэр дэвшүүлжээ. Хуулиар хорооны таван гишүүнийг байнгын хороо, хоёрыг Ерөнхийлөгч, хоёрыг Дээд шүүх төрийн жинхэнэ албан хаагчдаас санал болгож, УИХ сонсголын дараа зургаан жилээр томилдог.\nСонсголоор нэр дэвшигчдийн шаардлага хангасан эсэх, мэдлэг, мэргэжил, ур чадвар, ёс зүй болон томилогдвол хийх ажлыг нь тодрууллаа. Оролцсон гишүүд хоёр өдрийн дотор хаалттай хуралдаж, олонхын саналаар сонсголын тайлан гаргах хуулийн зохицуулалттай тул хуралдааныг хаалттай горимд шилжүүлсэн гэж УИХ мэдээлэв.", "textEn": "Parliament's Standing Committee on State Structure held a hearing on 15 December for nominees to the General Election Commission. The hearing began at 12:18 with 53.1 percent attendance and was chaired by MP Ch. Undram.\nD. Davaa-Ochir was nominated by the President, D. Bayanduuren by the Supreme Court and J. Byambadulam by the standing committee. Under the law, the committee proposes five members of the commission, the President two and the Supreme Court two from among core civil servants, and parliament appoints them for six years after a hearing.\nThe hearing examined whether the nominees meet the requirements, along with their knowledge, profession, skills, ethics and the work they would do if appointed. Parliament said the sitting moved into closed session because members who took part must meet in closed session within two days and issue the hearing report by majority vote.", "time": "14 цаг", "timeEn": "14 hours", "title": "Сонгуулийн ерөнхий хорооны гишүүнд нэр дэвшигч гурван хүний сонсгол болов", "titleEn": "Hearing held for three nominees to the General Election Commission"},
  {"cat": "uls-tor", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Texel%20-%20Den%20Burg%20-%20Emmalaan%20-%20Town%20Hall%20-%20Gemeentehuis%202010%20-%20Typical%20Outlook%20of%20a%20Civil%20Servants%27%20Office.jpg?width=760", "text": "Засгийн газар арванхоёрдугаар сарын 15-нд төрийн албан хаагчдыг 41 төрлийн тайлан, мэдээлэл боловсруулахаас чөлөөлсөн гэж мэдээллээ. Ерөнхий сайд Н.Учрал оролцсон “Төрийн албаны асуудал-шийдэл” уулзалтын үеэр албан хаагчдын санал, тулгамдсан асуудлыг сонсож, Засгийн газрын бодлогыг танилцуулсан байна.\nДолоо хоногийн нэг өдөр зайнаас ажиллаж, тайлангийн ажлаас чөлөөлөх нь ачааллыг бууруулж, бүтээмжийг нэмэх зорилготой гэж мэдээлэв. 41 тайлангийн 23 нь арванхоёрдугаар сард, 18 нь зургаадугаар сард ногддог бөгөөд мэдээллийг нэг удаа гаргаж солилцох “Once-Only” зарчмыг дахин сануулжээ.\nЗасгийн газар Төрийн албаны тухай хуульд өөрчлөлт оруулах төслийг УИХ-д өргөн мэдүүлэхээр ажиллаж байна. Хууль бус томилгоог цуцлах, түр орлон гүйцэтгэх хугацааг зургаан сараас хэтрүүлэхгүй байх зэрэг өөрчлөлт яригдаж байгаа бол 13 дахь сарын цалин, орон сууцны хөтөлбөрийн квотыг 20 хувь болгох нь санал хэвээр байна.", "textEn": "The government said on 15 December that civil servants had been freed from preparing 41 types of reports and information. At a meeting on civil service problems and solutions attended by Prime Minister N. Uchral, officials heard employees' proposals and pressing concerns and presented government policy.\nWorking remotely one day a week without report work is intended to reduce workload and raise productivity, the release said. Of the 41 reports, 23 fall in December and 18 in June, and officials again stressed the “Once-Only” principle of producing information once and sharing it.\nThe government is working to submit amendments to the Law on Civil Service to parliament. Changes under discussion include cancelling unlawful appointments and limiting acting appointments to six months, while a 13th-month salary and a 20 percent housing-programme quota remain proposals.", "time": "15 цаг", "timeEn": "15 hours", "title": "Төрийн албан хаагчдыг 41 төрлийн тайлан гаргахаас чөлөөлсөн гэж Засгийн газар мэдээлэв", "titleEn": "Government says civil servants freed from 41 types of reports"},
  {"cat": "ediin-zasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%201.jpg?width=760", "text": "Үндэсний статистикийн хороо арванхоёрдугаар сарын 15-нд эхний 11 сарын үзүүлэлтүүдийг танилцуулахдаа цалингийн тоог мэдээллээ. Нэг ажилтанд ногдох сарын дундаж нэрлэсэн цалин 2026 оны гуравдугаар улиралд 3,000,000 төгрөг болж, өмнөх улирлаас 0.8 хувиар өсжээ.\nГэвч нийт ажилтны тал хувь нь 2,570,700 хүртэлх төгрөгийн голч цалин авч байгааг ҮСХ онцлов. Өөрөөр хэлбэл дундаж үзүүлэлт гурван сая төгрөгт хүрсэн ч ажилтнуудын тэн хагас нь түүнээс нэлээд доогуур түвшинд байна.\nҮнийн дарамт ч өндөр хэвээр байна. Арваннэгдүгээр сард жилийн инфляц улсын хэмжээнд 14 хувьд хүрч, Увс аймагт 18.9, Улаанбаатарт 12.9, Сүхбаатар аймагт 12 хувьтай гарсан гэж мэдээлжээ. Дотоодын барааны үнийн өөрчлөлт нийт инфляцын 4.6 нэгж хувийг, махны үнийн өсөлт 3.9 нэгж хувийг бүрдүүлсэн байна.", "textEn": "The National Statistics Office reported wage figures on 15 December while presenting indicators for the first 11 months. Average nominal monthly pay per employee was 3,000,000 tugriks in the third quarter of 2026, up 0.8 percent from the previous quarter.\nThe office stressed, however, that half of all employees receive a median wage of up to 2,570,700 tugriks. In other words, although the average has reached three million tugriks, half of workers remain well below that level.\nPrice pressure also remains high. Annual inflation reached 14 percent nationwide in November, with 18.9 percent in Uvs aimag, 12.9 percent in Ulaanbaatar and 12 percent in Sukhbaatar aimag, reports said. Changes in domestic goods prices accounted for 4.6 percentage points of total inflation, and higher meat prices for 3.9 points.", "time": "16 цаг", "timeEn": "16 hours", "title": "Дундаж цалин 3 сая төгрөг ч ажилтнуудын тал нь 2.57 сая хүртэлх цалинтай байна", "titleEn": "Average pay is 3 million tugriks, but half of workers earn up to 2.57 million"},
  {"cat": "niigem", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/River%20ice%2C%20Frozen%20Don%20River%2C%20Rostov-on-Don%2C%20Russia.jpg?width=760", "text": "Энэ жил халиа, тошин харьцангуй эрт үүсэж эхэлснийг Геодези, усны барилга байгууламжийн газар арванхоёрдугаар сарын 15-нд анхаарууллаа. Байнгын урсацтай булаг шанд, хөрсний уснаас үүсэх халиа, тошин ойр орчмын гэр, хашаа, байшинг усанд автуулж хөлдөөх өндөр эрсдэлтэй гэж мэдээлэв.\nСудалгаагаар Улаанбаатарт үерийн хамгаалалтын зурвас болон үер, ус, халиа тошинд өртөх эрсдэлтэй бүсэд 2,316 нэгж талбар, 341 хашаа, байшин байна. Иргэдийг хуурай жалга, сайр, булаг шанд, гол горхи, үерийн далан, суваг бүхий газарт суурьшихаас зайлсхийж, байгууллагуудын заавар, сэрэмжлүүлгийг мөрдөхийг уриалжээ.\nХалиа гэдэг нь мөсөн дээгүүр урссан ус, тошин нь мөсний доогуур болон завсраар гүйх ус юм. Албаныхан гэр бүлийн аюулгүй байдлыг хангахыг онцгойлон сануулсан байна.", "textEn": "The Geodesy and Water Construction Authority warned on 15 December that ice flooding known as khalia and toshin has begun relatively early this year. Formed from constantly flowing springs and groundwater, it carries a high risk of flooding and freezing nearby gers, fences and houses, the authority said.\nResearch shows 2,316 land parcels and 341 fences and houses in Ulaanbaatar lie in flood-protection strips or zones at risk from floods, water and ice flooding. Residents were urged to avoid settling near dry gullies, channels, springs, rivers, streams, flood dams and ditches, and to follow official guidance and warnings.\nKhalia is water flowing over ice, while toshin runs under or between ice. Officials particularly urged people to ensure their families' safety.", "time": "15 цаг", "timeEn": "15 hours", "title": "Халиа, тошин эрт үүсэж, нийслэлд эрсдэлтэй бүсийн 341 хашаа, байшинд анхааруулав", "titleEn": "Early ice flooding prompts warning for 341 homes in risk zones in the capital"},
  {"cat": "sport", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Asia%20Memory%20Championship%202019.jpg?width=760", "text": "Монголын баг Вьетнамын Хошимин хотод болсон ой тогтоолтын 35 дахь удаагийн дэлхийн аварга шалгаруулах тэмцээнд багийн нийлбэрээр түрүүлж, 66 медаль, дөрвөн цом хүртсэнийг МОНЦАМЭ арванхоёрдугаар сарын 15-нд мэдээллээ. Гурван өдрийн тэмцээнд 25 орны 282 тамирчин харааны болон сонсголын ой тогтоолтын 10 төрөлд өрсөлджээ.\n44 гишүүнтэй Монголын баг 90 медалийн 66-г нь буюу 23 алт, 19 мөнгө, 24 хүрэл авч, нийт 23,244 оноогоор найм дахь удаагаа багийн дэлхийн аварга болсон байна. Олон улсын их мастер О.Наранзул 10 төрлийн нийлбэрээр 8,366 оноо авч, хоёр дахь удаагаа дэлхийн аварга болов.\nГ.Эрдэнэгэрэл түүхэн огнооны төрөлд 170 үйл явдал тогтоон долоон жилийн өмнөх дээд амжилтыг эвдсэн бол Э.Үүрийнцолмон таван минутын тооны төрөлд 636 оронтой тоог алдаагүй санаж, найман жилийн өмнөх амжилтыг шинэчилжээ.", "textEn": "Mongolia won the overall team title at the 35th World Memory Championships in Ho Chi Minh City, Vietnam, taking 66 medals and four trophies, MONTSAME reported on 15 December. The three-day competition brought together 282 athletes from 25 countries across 10 disciplines testing visual and auditory memory.\nThe 44-member Mongolian squad won 66 of the 90 medals — 23 gold, 19 silver and 24 bronze — and with 23,244 points became world team champion for the eighth time. International Grandmaster O. Naranzul topped the overall standings across all 10 disciplines with 8,366 points, becoming a two-time world champion.\nG. Erdenegerel broke a seven-year-old record by memorising 170 events in the historic dates discipline, while E. Uuriintsolmon recalled 636 digits without error in the five-minute numbers event, breaking an eight-year-old record.", "time": "18 цаг", "timeEn": "18 hours", "title": "Монголын ой тогтоолтын баг дэлхийн аваргаас 66 медальтай буцав", "titleEn": "Mongolia's memory team returns from world championships with 66 medals"},
  {"cat": "sport", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/WGM%20NANDHIDHAA.P.V%20WINNING%20NATIONAL%20CHESS%20TITLE-%202024.jpg?width=760", "text": "Монголын үндэсний шигшээ багийн шатарчин, их мастер Б.Мөнгөнзул Казахстаны Алматы хотод болсон шатрын цомын финалын эмэгтэйчүүдийн ангилалд түрүүлсэнийг МОНЦАМЭ арванхоёрдугаар сарын 15-нд мэдээллээ. Тэмцээнд зургаан орны 12 шатарчин өрсөлдсөн байна.\nБ.Мөнгөнзул 11 өргөөс долоон хожиж, дөрвөн тэнцэн 9.0 оноогоор аваргын цом хүртжээ. Тэр сүүлийн өрөгт Казахстаны Жанбота Камароваг хожсон бол Сербийн Алина Бивол 8.0 оноогоор удаалж, Казахстаны Лия Курмангалиева 7.5 оноогоор гуравдугаар байр эзлэв.\nТүрүүний шагнал нь 3.5 сая тенге буюу ойролцоогоор 27 сая төгрөг байжээ. Мөн түүний гадаад чансаа 12.6 оноогоор өсөж 2426 хүрснээр дэлхийн чансааны 32 дугаар байр руу урагшилсан байна.", "textEn": "Mongolian national team chess player and grandmaster B. Mungunzul won the women's section of the chess cup final in Almaty, Kazakhstan, MONTSAME reported on 15 December. Twelve players from six countries competed.\nMungunzul won seven of her 11 games and drew four, taking the cup with 9.0 points. She beat Kazakhstan's Zhanbota Kamarova in the final round, while Serbia's Alina Bivol was second with 8.0 points and Kazakhstan's Liya Kurmangaliyeva third with 7.5.\nThe winner's prize was 3.5 million tenge, or about 27 million tugriks. Her international rating also rose by 12.6 points to 2426, moving her up to 32nd in the world rankings.", "time": "16 цаг", "timeEn": "16 hours", "title": "Их мастер Б.Мөнгөнзул Алматыд хожигдолгүй түрүүлж, дэлхийн чансааны 32-т оров", "titleEn": "Grandmaster B. Mungunzul wins unbeaten in Almaty, rises to world No. 32"},
  {"cat": "soyol", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oulan-Bator%20.-%20Rideau%20du%20Th%C3%A9%C3%A2tre%20National%20concert%20de%20Musique%20chants%20et%20danses%20mongoles.jpg?width=760", "region": "zavkhan", "text": "Театр, кино урлагийн нэрт төлөөлөгч, Гавьяат жүжигчин, найруулагч Лайхансүрэнгийн Лхаасүрэнгийн мэндэлсний 80 жилийн ойг төрөлх Завхан аймагт нь тэмдэглэж байгааг МОНЦАМЭ арванхоёрдугаар сарын 15-нд мэдээллээ. Тэр 1946 оны дөрөвдүгээр сарын 17-нд Алдархаан суманд төрсөн бөгөөд 2010 онд таалал төгссөн байна.\nОйн хүрээнд “Бид мартахгүй” гэрэл зураг, ном бүтээлийн үзэсгэлэнг гурван өдөр дэлгэж, түүний амьдрал, уран бүтээлийн замнал, тайз, дэлгэцийн дүрүүд болон театрын өвийг толилуулжээ. Жүжгийн зохиол хөгжүүлэх болон дуу хоолойн аргачлалын сургалтыг СУИС-ийн багш нар удирдан зохион байгуулсан байна.\nХүүхдэд зориулсан “Сар нуугдсан шөнө” жүжгийг арванхоёрдугаар сарын 14, 16-нд аймгийн Хөгжимт жүжгийн театрт толилуулна. Хүндэтгэлийн үйл ажиллагаа арванхоёрдугаар сарын 16-ныг хүртэл үргэлжлэх юм.", "textEn": "The 80th anniversary of the birth of noted theatre and film figure, Honoured Actor and director Laikhansuren Lkhaasuren is being marked in his native Zavkhan aimag, MONTSAME reported on 15 December. He was born on 17 April 1946 in Aldarkhaan soum and died in 2010.\nA three-day exhibition of photographs and books, “We Will Not Forget”, presents his life, creative path, stage and screen roles and theatrical legacy. Teachers from the Mongolian State University of Arts and Culture led training on developing plays and on a voice method.\nThe children's play “The Night the Moon Hid” is being staged at the aimag Music and Drama Theatre on 14 and 16 December. The commemorative events continue until 16 December.", "time": "14 цаг", "timeEn": "14 hours", "title": "Завханд жүжигчин, найруулагч Л.Лхаасүрэнгийн 80 жилийн ойг үзэсгэлэн, сургалтаар тэмдэглэж байна", "titleEn": "Zavkhan marks actor-director L. Lkhaasuren's 80th anniversary with exhibition and training"},
  {"cat": "tech", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Exterior%20of%20Cambridge%20University%20Library.jpg?width=760", "text": "Кембрижийн их сургуулийн Селвин коллежид арванхоёрдугаар сарын 15-ны 09.30-18.00 цагт “Хиймэл оюуны эрин дэх Монгол” хурал товлогдсон байв. Сэдэв нь кибер аюулгүй байдал, танин мэдэхүйн бүрэн эрх, жижиг улсуудын ирээдүй юм.\nЗохион байгуулагчдын мэдээллээр хурал Монголын бодлого тодорхойлогчид, хиймэл оюун болон кибер аюулгүй байдлын мэргэжилтнүүдийг Кембрижийн эрдэмтэдтэй уулзуулах зорилготой байжээ. Гадаадад бүтээгдсэн системд тулгуурлах нь зайлшгүй жижиг, нээлттэй орны хувьд хиймэл оюуны бүрэн эрх юу гэсэн үг болохыг хоёр хэсэгт авч үзэхээр төлөвлөсөн байна.\nХэлэлцүүлэг технологи, төрийн бодлогоос гадна монгол хэл, түүхэн ой санамж, гар бичмэл, архив, аман түүхийг хиймэл оюун хэрхэн уншиж тайлбарлах, бүс нутгийн хэний мэдлэгийг системүүд давтах вэ гэсэн асуултыг хөнджээ. Төгсгөлийн дугуй ширээний ярилцлага эрдэмтдийн хариу үйлдэл, Монгол дахь судалгаанд оруулах хувь нэмэрт чиглэсэн байна.", "textEn": "A conference titled “Mongolia in the Age of AI” was scheduled at Selwyn College, University of Cambridge, from 09:30 to 18:00 on 15 December. Its themes were cybersecurity, cognitive sovereignty and the future of small states.\nOrganisers said the conference would bring Mongolian policymakers and specialists in artificial intelligence and cybersecurity together with Cambridge scholars. Across two sessions it was to ask what AI sovereignty might mean for a small, open country whose technological development will inevitably be embedded in systems largely created elsewhere.\nBeyond technology and state policy, the discussion addressed Mongolian language, historical memory, how AI reads and interprets manuscripts, archives and oral histories, and whose knowledge of the region systems will reproduce. A closing roundtable focused on how scholars should respond and what they can contribute to AI research in Mongolia.", "time": "12 цаг", "timeEn": "12 hours", "title": "Кембрижид Монголын хиймэл оюуны бодлого, хэл, мэдлэгийн асуудлыг хэлэлцэх хурал товлогдов", "titleEn": "Cambridge conference examines Mongolia, AI policy, language and knowledge"},
  {"cat": "oron-nutag", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Herding%20sheep%2C%20Inner%20Mongolia%20Oct%202001.jpg?width=760", "region": "khovd", "text": "Ховд аймгийн Үенч сумын Цагаан түнгэ багийн нутагт малдаа яваад сураггүй болсон 47 настай малчныг 2,000 бог малтай нь эсэн мэнд олсон гэж арванхоёрдугаар сарын 15-нд мэдээллээ. Булган сумын харьяат малчин арванхоёрдугаар сарын 12-ны 16.00 цагийн орчим “Бага хавтагийн шуурдаг” гэх газраас явганаар малдаа яваад сураггүй болсон байна.\nДуудлагыг арванхоёрдугаар сарын 14-ний 12.55 цагт Онцгой байдлын байгууллага хүлээн авчээ. Булган сум дахь 38 дугаар анги, сумын мэргэжлийн анги, ар гэрийнхэн болон Хилийн цэргийн 0130 дугаар ангийн бие бүрэлдэхүүн хамтран эрэн хайсан байна.\nМөн өдрийн 21.19 цагт малчныг Үенч сумын Цагаан түнгэ багийн “Майхан хар” гэх газраас малынх нь хамт олж, ар гэрийнхэнд нь хүлээлгэн өгчээ.", "textEn": "A 47-year-old herder who went missing after going to his livestock in Tsagaan Tunge bag, Uyench soum, Khovd aimag, was found safe with 2,000 sheep and goats, it was reported on 15 December. The herder, from Bulgan soum, had set out on foot at about 16:00 on 12 December from a place called Baga Havtagiin Shuurdag.\nThe emergency services received the call at 12:55 on 14 December. Unit 38 in Bulgan soum, the soum professional unit, family members and personnel from Border Troops Unit 0130 searched together.\nAt 21:19 the same day, the herder was found with his livestock at a place called Maihan Har in Tsagaan Tunge bag, Uyench soum, and handed over to his family.", "time": "20 цаг", "timeEn": "20 hours", "title": "Ховдод сураггүй болсон 47 настай малчныг 2,000 бог малтай нь эсэн мэнд олжээ", "titleEn": "Missing 47-year-old herder found safe with 2,000 livestock in Khovd"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Belarus-Ukraine%20border%20at%20Viesialo%C5%ADka-Senkivka%20point.jpg?width=760", "text": "Орос, Украин мягмар гарагт Беларусийн хилийн бүсэд тус бүр 500 цэргийн олзлогдогчоо солилцлоо. Энэ нь дайн эхэлснээс хойших хамгийн том солилцооны эхний шат гэж талууд болон хэвлэлүүд мэдээлж байна.\nУкраины Ерөнхийлөгч Володимир Зеленский 500 украин цэрэг эх орондоо буцаж байгааг баталсан бол Оросын Батлан хамгаалах яам мөн адил тооны орос цэрэг буцаж ирснийг мэдэгдэв. Солилцоонд АНУ, Арабын Нэгдсэн Эмират зуучилсан байна.\nУкраины олзлогдогчдын асуудал хариуцсан төвийн мэдээлснээр буцаж ирсэн украин цэргүүдийн хамгийн залуу нь 27, хамгийн ахмад нь 62 настай бөгөөд энэ нь 78 дахь солилцоо болжээ. Хэлэлцээр өнгөрсөн сард Абу Дабид болсон ярианаас үүдэлтэй.\nНийт 3,404 хүн, өөрөөр хэлбэл тал тус бүрээс 1,702 хүн гэртээ харих төлөвлөгөөтэй гэж АНУ-ын Ерөнхийлөгч Дональд Трамп өмнө нь мэдэгдсэн. Дараагийн шат лхагва гарагт үргэлжлэхээр хүлээгдэж байгаа бөгөөд эцсийн тоог дараа нь зарлана гэж Оросын хүний эрхийн комиссар хэлжээ.", "textEn": "Russia and Ukraine exchanged 500 prisoners of war each in a Belarusian border region on Tuesday. The sides and news reports described it as the first stage of the largest exchange since the war began.\nUkrainian President Volodymyr Zelenskyy confirmed that 500 Ukrainian soldiers were returning home, while Russia's defence ministry said the same number of Russian troops had come back. The United States and the United Arab Emirates mediated the swap.\nUkraine's prisoner-of-war coordination headquarters said the youngest returning Ukrainian was 27 and the oldest 62, and that this was the 78th exchange. The arrangement grew out of talks held in Abu Dhabi last month.\nUS President Donald Trump had earlier said 3,404 people in total, or 1,702 from each side, were expected to go home. A further stage is expected on Wednesday, and Russia's human rights commissioner said the final number would be announced afterwards.", "time": "6 цаг", "timeEn": "6 h", "title": "Орос, Украин дайны хамгийн том олзлогдогч солилцоог эхлүүллээ", "titleEn": "Russia and Ukraine begin the war's largest prisoner exchange"},
  {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Caracas%20desde%20el%20%C3%A1vila.jpg?width=760", "text": "Венесуэлийн үүрэг гүйцэтгэгч Ерөнхийлөгч Делси Родригес даваа гарагт ерөнхийлөгчийн өршөөл зарласны дараа мягмар гаргийн өглөөний байдлаар 148 хүн суллагдсан гэж Foro Penal хүний эрхийн байгууллага мэдээлэв.\nӨршөөл нь улс төрийн хүчирхийлэл, тогтворгүй байдал үүсгэсэн хэрэгт шалгагдаж байгаа буюу ял сонссон 1,000 гаруй хүнд хамаарна гэж Родригес хэлсэн. Тэдний 300 гаруй нь хоригдож байсан бол бусад нь урьдчилан сэргийлэх арга хэмжээ эсвэл өөр төрлийн ялын зохицуулалттай байжээ.\nForo Penal-ийн тэргүүн Альфредо Ромеро суллалтыг иргэний нийгэм болон АНУ-ын шахалттай холбон тайлбарласан байна. Түүний тооцоогоор сүүлийн цагуудад гарсан хүмүүсийг оролцуулаад энэ онд суллагдсан нийт тоо 1,200 орчимд хүрчээ.\nТус байгууллагын бүртгэлээр ойролцоогоор 178 улс төрийн хоригдол цаана нь үлдсэн байна. Иймээс өршөөлийн хэрэгжилт болон үлдсэн хүмүүсийн хувь заяа хүний эрхийн бүлгүүдийн анхаарлын төвд хэвээр байна.", "textEn": "A total of 148 people had been released by Tuesday morning after Venezuela's acting President Delcy Rodriguez announced a presidential pardon on Monday, the human rights group Foro Penal said.\nRodriguez said the pardon covers more than 1,000 people prosecuted for, or convicted of, acts of political violence and destabilisation. More than 300 of them were in custody, while others were subject to precautionary measures or alternative sentencing arrangements.\nForo Penal president Alfredo Romero linked the releases to pressure from civil society and the United States. By his count, including people freed in recent hours, the total released this year has reached around 1,200.\nAbout 178 political prisoners remain detained, according to the group's records. Implementation of the pardon and the fate of those still held therefore remain a focus for rights groups.", "time": "11 цаг", "timeEn": "11 h", "title": "Венесуэлд өршөөлийн дараа 148 улс төрийн хоригдол суллагджээ", "titleEn": "148 political prisoners freed in Venezuela after pardon"},
  {"cat": "delhii", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2023-05-20%2001%20LNG%20tanker%2C%20GULF%20ENERGY%20-%20IMO%207390143.jpg?width=760", "text": "Катарын Nakilat компани даваа гарагт Ормузын хоолойгоор явж байсан Al Kharsaah шингэрүүлсэн хийн тээвэрлэгч нь үл мэдэгдэх биетэд оногдож гэмтсэнийг мягмар гарагт баталлаа. Багийн гишүүдээс хэн нь ч гэмтээгүй гэж компани мэдэгдэв.\nNakilat хөлгийн менежертэй шууд холбоотой байгаа бөгөөд хохирлын хэмжээ, бохирдол болон байгаль орчинд үзүүлэх болзошгүй нөлөөг үнэлж байна. Далайчид болон худалдааны тээврийн аюулгүй байдалд заналхийлсэн аливаа үйлдлийг хүлээн зөвшөөрөх боломжгүй гэж тус компани үзжээ.\nЭнэ нь сүүлийн долоо хоногуудад Булангийн бүсэд Катарын хийн тээвэрлэгчтэй холбоотой гурав дахь хэрэг гэж Al Jazeera мэдээлсэн. Их Британийн далайн худалдааны ажиллагааны төв мөн даваа гарагт Оманы Хасaбаас баруун тийш 11 далайн мильд шингэрүүлсэн хийн танкер үл мэдэгдэх сумд оногдож, хөдөлгүүрийн өрөөнд нь гал гарсныг бүртгэжээ.\nТэр төв хөлгийн нэрийг зарлаагүй тул хоёр мэдээлэл нэг хэрэг эсэх нь албан ёсоор батлагдаагүй байна. Хариуцлагыг хэнд ногдуулах талаар Nakilat мэдэгдэлдээ дурдаагүй.", "textEn": "Qatar's Nakilat confirmed on Tuesday that its liquefied gas carrier Al Kharsaah was damaged by an unidentified object while transiting the Strait of Hormuz on Monday. The company said none of the crew was injured.\nNakilat said it was in direct contact with the vessel's manager and was assessing the damage and any potential pollution or environmental impact. It called any action endangering seafarers and commercial shipping unacceptable.\nAl Jazeera reported this was the third incident involving a Qatari gas carrier in the Gulf region in recent weeks. The United Kingdom Maritime Trade Operations centre also recorded that an LNG tanker was hit by an unknown projectile 11 nautical miles west of Khasab, Oman, on Monday, causing an engine-room fire.\nThat centre did not name the vessel, so it has not been officially confirmed whether the two reports describe the same incident. Nakilat did not assign responsibility in its statement.", "time": "12 цаг", "timeEn": "12 h", "title": "Ормузын хоолойд Катарын хийн тээвэрлэгч хөлөг оногджээ", "titleEn": "Qatari gas carrier hit in the Strait of Hormuz"},
  {"cat": "delhii", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/FULANI%20NOMAD%20MOVING%20FROM%20KANO%20STATE%20TO%20NIGER%20COUNTRY.jpg?width=760", "text": "Аюулгүй байдлын үндэслэлээр хөрш Нигерээс хөөгдсөн нүүдэлчин нийгэмлэгийн 13,000 орчим гишүүн Нигерийн зүүн хойд нутгийн Йобе мужид хорогдож, цаашид ч хүмүүс ирэх төлөвтэй байгааг Нигерийн эрх баригчид мэдэгдэв.\nНигерийн Цагаачлалын албаны мэдээлснээр Нигерийн эрх баригчид тэдэнд арванхоёрдугаар сарын эцэс хүртэл улсаас гарах хугацаа өгсөн байна. Нигерийн өмнөд Диффа бүсийн захирагч Махамаду Багадома Махамид араб нийгэмлэгийн гишүүдийг зэвсгийн наймаа зэрэг гэмт хэрэг, энх тайванд заналхийлсэн гэх шалтгаанаар хөөсөн гэж даваа гарагт хэлжээ.\nЙобе мужийн мэдээллийн комиссар Абдуллахи Бего Нигери олон улсын эрх зүйн дагуу дүрвэгчдийг хүлээн авах үүрэгтэй ч тохиолдол бүрийг тусад нь шалгана гэв. Удаан үргэлжилж буй исламист бослогод өртсөн тус мужид зэвсэгт этгээдүүд урсгалыг ашиглаж болзошгүйд эрх баригчид санаа зовж байна.\nМужийн засгийн газрын нарийн бичгийн дарга Мохаммед Гоже хүмүүнлэгийн тусламж хүссэн бөгөөд Махамид арабууд нь Сахель даяар, ялангуяа зүүн өмнөд Нигер, Чад, Суданад амьдардаг нүүдэлчин болон хагас нүүдэлчин малчид юм.", "textEn": "Nigerian authorities said about 13,000 members of a nomadic community expelled from neighbouring Niger on security grounds were seeking refuge in northeastern Yobe state, with more people expected to arrive.\nThe Nigeria Immigration Service said Nigerien authorities had given them until the end of December to leave the country. Mahamadou Bagadoma, governor of Niger's southern Diffa region, said on Monday that members of the Mahamid Arab community were expelled over alleged criminal activities, including arms trafficking and threats to peace.\nYobe information commissioner Abdullahi Bego said Nigeria was bound by international law to accept refugees but would examine each case individually. Authorities were concerned militants could exploit the influx in a state affected by a long-running Islamist insurgency.\nMohammed Goje, secretary to the state government, appealed for humanitarian assistance. The Mahamid Arabs are nomadic and semi-nomadic pastoralists found across the Sahel, particularly in southeastern Niger, Chad and Sudan.", "time": "12 цаг", "timeEn": "12 h", "title": "Нигерээс хөөгдсөн 13 мянган нүүдэлчин Нигерид хорогдож байна", "titleEn": "13,000 nomads expelled from Niger seek refuge in Nigeria"},
  {"cat": "delhii", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gwadar%20Port%20cranes%20as%20seen%20from%20Gwadar%20Beach.jpg?width=760", "text": "Пакистаны баруун өмнөд Белужистан мужийн эргийн Пасни хотод мягмар гарагт салан тусгаарлагч зэвсэгт этгээдүүд дор хаяж 10 иргэн болон нэг цэргийг хөнөөсөн гэж арми мэдэгдэв. Энэ нь тус бүс дэх уул уурхайн төсөл рүү халдсанаас хэдхэн хоногийн дараа болсон хэрэг юм.\nЦэргийнхний мэдээлснээр зэвсэгт этгээдүүд эргийн гол зам дагуух оршин суугчид болон тээврийн хөдөлгөөнд заналхийлсний дараа аюулгүй байдлын хүчин ажиллагаа эхлүүлжээ. Дараа нь халдагчид зам дагуух иргэд рүү гал нээж, 10 хүнийг хөнөөн, гурвыг шархдуулсан бөгөөд банк болон хэд хэдэн тээврийн хэрэгсэл гэмтсэн байна.\nАюулгүй байдлын хүчин буудалцааны үеэр эмэгтэйг оролцуулаад зургаан зэвсэгт этгээдийг бүгдийг нь хөнөөсөн гэж арми мэдэгдэв. Нэг пакистан цэрэг амь үрэгдэж, офицерийг оролцуулаад дөрвөн хүн шархджээ.\nБелужын чөлөөлөх фронт халдлагын хариуцлагыг хүлээж, дайчид нь Пасни дахь Тэнгисийн цэрэг болон Эргийн хамгаалалтын төв рүү дайрсан гэж мэдэгдсэн байна. Тус бүлэг болон бусад салан тусгаарлагчид орон нутгийн нөөцөөс хүртэх хувиа олон арван жил хасуулсан гэж үзэн тусгаар эх орны төлөө тэмцэж байгаагаа хэлдэг.", "textEn": "Separatist militants killed at least 10 civilians and a soldier on Tuesday in Pasni, a coastal city in Pakistan's southwestern Balochistan province, the army said. It came days after an attack on a mining project in the region.\nThe military said security forces launched an operation after militants threatened residents and traffic along the main coastal highway. The attackers subsequently opened fire on civilians along the road, killing 10 people and wounding three, while a bank and several vehicles were damaged.\nSecurity forces killed all six militants, including a woman, in an exchange of fire, according to the army. One Pakistani soldier was killed and four others, including an officer, were wounded.\nThe Baloch Liberation Front claimed responsibility and said its fighters attacked the Navy and Coastal Guards headquarters in Pasni. The group and other separatists say they are fighting for a separate homeland after being deprived of their share of regional resources for decades.", "time": "2 цаг", "timeEn": "2 h", "title": "Пакистаны Белужистанд халдлагын улмаас 10 иргэн, нэг цэрэг амь үрэгдэв", "titleEn": "10 civilians and a soldier killed in attack in Pakistan's Balochistan"},
  {"cat": "delhii", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/G20%20South%20Africa%20leaders%20photo%20000186343.jpg?width=760", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп мягмар гарагт хиймэл оюуны болзошгүй хамгаалалтын талаар Хятадын Ерөнхийлөгч Си Жиньпин болон бусад дэлхийн удирдагчидтай ярилцана гэж мэдэгдэв. Үүний зэрэгцээ тэр хурдацтай хөгжиж буй технологид өргөн хүрээтэй олон улсын зохицуулалт тогтоох оролдлогыг няцаасан байна.\nФлоридад болсон Их 20-ийн дээд хэмжээний уулзалтад цугларсан удирдагчдад Трамп хоёр улс энэ салбарт хол түрүүлж байгаа тул хамгаалалтын хязгаар хэрэгтэй эсэхийг Ситэй ярилцана гэж хэлжээ. АНУ, Хятад хиймэл оюуныг зохицуулах чиглэлээр хамтдаа эсвэл тус тусад нь ажиллаж болохыг тэр нэмж дурдсан.\nХоёр улс нь дэлхийн хиймэл оюуны тэргүүлэх гүрнүүд бөгөөд илүү нарийн технологи бүтээхийн төлөө өрсөлдөж байна. Трамп, Си нар 2026 онд гурван удаа уулзсан ч хиймэл оюуныг хэрхэн удирдах талаар тэдний яриа бараг тохиролцоонд хүрээгүй гэж Reuters мэдээлэв.\nАНУ энэ оны эхээр Хойд Каролинад болсон технологид төвлөрсөн уулзалтын үеэр Их 20-ийн гишүүдийг хиймэл оюуны зохицуулалтад хөндлөнгөөс оролцохгүй хандлага баримталж, шинэ дүрэм үүсгэхээс зайлсхийхийг уриалж байжээ.", "textEn": "US President Donald Trump said on Tuesday that the United States would discuss potential artificial intelligence safeguards with Chinese President Xi Jinping and other world leaders. At the same time, he rejected international efforts to impose sweeping regulations on the rapidly developing technology.\nSpeaking to leaders at the Group of 20 summit in Florida, Trump said he would talk to Xi about whether guardrails would be necessary because the two countries were far ahead in the field. He added that the United States and China could work on regulating AI together, or separately.\nThe two countries are the world's leading AI powers and are competing to develop increasingly sophisticated technology. Trump and Xi have met three times in 2026, but their talks have yielded little agreement on how to govern AI, Reuters reported.\nEarlier this year, at a technology-focused gathering in North Carolina, the United States pressed G20 members to take a hands-off approach to AI regulation and avoid creating new rules for the technology.", "time": "4 цаг", "timeEn": "4 h", "title": "Трамп хиймэл оюуны хамгаалалтын талаар Си Жиньпинтэй ярилцана гэв", "titleEn": "Trump says he will discuss AI safeguards with Xi Jinping"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-16", "items": [{"code": "USD", "mnt": 3619.44, "chg": 1}, {"code": "EUR", "mnt": 3885.11, "chg": -1}, {"code": "JPY", "mnt": 22.36, "chg": -1}, {"code": "CNY", "mnt": 540.24, "chg": -1}, {"code": "KRW", "mnt": 2.7, "chg": -1}, {"code": "RUB", "mnt": 43.6, "chg": 1}, {"code": "GBP", "mnt": 4643.2, "chg": -1}]};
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
    "temp": 5,
    "code": 2
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": 4,
    "code": 2
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -9,
    "code": 3
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -7,
    "code": 2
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
