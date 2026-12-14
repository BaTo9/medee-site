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

// ===== Бодит мэдээнүүд (2026-12-15) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [
  {"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20Government%20Palace.jpg?width=1000", "text": "Монгол Ардын Намын Улсын Их Хурал дахь бүлэг арванхоёрдугаар сарын 14-нд гүтгэлгийг гэмт хэрэгт тооцох Эрүүгийн хуулийн нэмэлт, өөрчлөлтийн төслийг хэлэлцэхийг дэмжив. Хууль зүй, дотоод хэргийн сайд Г.Тэмүүлэн төслийг бүлгийн хуралдаанд танилцуулсан бөгөөд гишүүд хэлэлцүүлгийг үргэлжлүүлэхийг зөвшөөрч, ажлын хэсэг байгуулахаар шийдвэрлэсэн байна. Энэ шийдвэр нь парламентын эцсийн санал хураалт биш бөгөөд төсөл цаашид хууль тогтоох үйл явцын дараагийн шатанд хэлэлцэгдэнэ.\nТөслийг арванхоёрдугаар сарын 9-нд яаралтай хэлэлцүүлэхээр өргөн барьсан юм. Шинээр санал болгож буй 13.15 дугаар зүйлд бусдыг гүтгэх зорилгоор худал мэдээллийг санаатайгаар тарааж, хохирол учруулсан тохиолдолд 450-аас 5,400 нэгжтэй тэнцэх хэмжээний торгууль ногдуулах буюу 240-өөс 720 цагийн нийтэд тустай ажил хийлгэхээр тусгажээ. Хүндрүүлэх нөхцөлтэй үйлдэлд зургаан сараас гурван жил хүртэл, зохион байгуулалттай бүлэг үйлдсэн тохиолдолд нэгээс таван жил хүртэл хугацаагаар хорих ял оногдуулах саналтай байна.\nТөсөлд хиймэл оюун ухаан ашиглан хуурамч зураг, дуу хоолой, дүрс бичлэг бүтээх явдлыг ял хүндрүүлэх нөхцөлд тооцсон. Мөн 19.18 дугаар зүйлээр үндэсний аюулгүй байдлын эсрэг худал мэдээлэл тараах үйлдлийг зохицуулахаар тусгажээ. Ингэснээр санаатайгаар тараасан худал мэдээлэл, түүний учруулсан хохирол, үйлдлийн хэлбэрээс хамааран торгууль, нийтэд тустай ажил, хорих ялын аль нэгийг оногдуулах зохицуулалт санал болгож байна.\nХарин Улсын Их Хурлын гишүүн Ж.Баярмаа, О.Номинчимэг, Х.Тэмүүжин нар төслийг шүүмжилжээ. Тэд үзэл бодлоо чөлөөтэй илэрхийлэх эрхэд үзүүлэх нөлөөг анхааруулж, яаралтай журмаар хэлэлцүүлэх санал болон хиймэл оюун ухаантай холбоотой заалтын талаар эргэлзээ илэрхийлсэн байна. Бүлэг хэлэлцүүлгийг дэмжиж, ажлын хэсэг байгуулсан бөгөөд парламентын эцсийн санал хураалт болоогүй байна.", "textEn": "The Mongolian People's Party caucus on 14 December backed debate on Criminal Code amendments criminalising defamation. Justice Minister G.Temuulen presented the bill to the caucus, whose members agreed to continue discussions and decided to form a working group. The decision was not a final parliamentary vote, and the proposal will move to the next stages of the legislative process.\nThe bill was submitted on 9 December for urgent consideration. The proposed Article 13.15 would punish knowingly spreading false information in order to defame another person and causing harm with a fine equal to 450 to 5,400 units or 240 to 720 hours of community work. Aggravated offences would carry six months to three years in prison, while an offence committed by an organised group would carry one to five years.\nThe proposal treats the use of artificial intelligence to create fake images, voices or videos as an aggravating circumstance. Article 19.18 would also address false information directed against national security. The draft thus proposes a fine, community work or imprisonment, depending on the harm and form of the act.\nMembers of parliament J.Bayarmaa, O.Nominchimeg and Kh.Temuujin, however, criticised the bill. They warned about its possible effect on freedom of expression and raised doubts about both the urgent procedure and the provision concerning artificial intelligence. The caucus backed debate and formed a working group, and no final parliamentary vote has taken place.", "time": "12 цаг", "timeEn": "12 hours", "title": "Гүтгэлгийг гэмт хэрэгт тооцох төслийг МАН-ын бүлэг хэлэлцэхийг дэмжив", "titleEn": "Ruling party caucus backs debate on criminalising defamation"},
  {"cat": "niigem", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Izhevsk%20thermal%20electric%20power%20plant%202.jpg?width=760", "text": "Арванхоёрдугаар сарын 14-ний 05:13 цагаас нэмэлт усны зарцуулалт цагт 170 тоннд хүрсэн тул технологийн хамгаалалт ажиллаж, Амгалангийн дулааны станц түр зогсжээ. Гэмтэл 2Д гол шугамаас Отгонтэнгэр их сургууль руу салбарласан шугамд гарсныг тогтоож, 05:58 цагт тухайн хэсгийг тусгаарласан байна. Станцын дөрвөн зуухыг 10:45 цагт дахин сүлжээнд холбож, үйл ажиллагааг сэргээжээ.\nБоломжтой хэрэглэгчдийг Дулааны дөрөвдүгээр цахилгаан станцын сүлжээнд шилжүүлсэн бөгөөд 300 миллиметрийн хоолойн засвар үргэлжилж байв. Гэмтлийн улмаас Отгонтэнгэр их сургууль, 30 дугаар сургууль, 146 дугаар цэцэрлэг зэрэг нийт 12 барилгын халаалтыг хаасан байна.\nБаянзүрх дүүргийн хороодоос 08:00 цагаас хойш 42 дуудлага иржээ. Халаалт болон халуун ус хэвийн хэмжээндээ хүрэхэд ойролцоогоор дөрвөөс таван цаг шаардлагатай гэж албаны хүмүүс мэдээлсэн байна. Амгалангийн дулааны станцыг 2015 онд ашиглалтад оруулсан бөгөөд 2024 онд 65.6 тэрбум төгрөгийн зээлээр 116 мегаваттын зуух нэмж суурилуулсан юм.", "textEn": "Additional water use reached 170 tonnes an hour from 05:13 on 14 December, triggering technological protection and temporarily halting the Amgalan heating station. The fault was found on a branch from the 2D main pipeline towards Otgontenger University, and that section was isolated at 05:58. The station's four boilers were reconnected to the network at 10:45, restoring its operation.\nUsers who could be transferred were switched to the Thermal Power Plant No. 4 network, while repairs to the 300-millimetre pipe continued. Because of the fault, heating was cut to 12 buildings in total, including Otgontenger University, School No. 30 and Kindergarten No. 146.\nForty-two calls came in from khoroos in Bayanzurkh district after 08:00. Officials said heating and hot water would need about four to five hours to return to normal levels. The Amgalan heating station was commissioned in 2015, and a 116-megawatt boiler was added in 2024 with a loan of 65.6 billion tugriks.", "time": "18 цаг", "timeEn": "18 hours", "title": "Шугамын гэмтлээс Амгалангийн дөрвөн зуух түр зогсож, 12 барилгын халаалтыг хаав", "titleEn": "Pipeline leak halts Amgalan boilers and cuts heat to 12 buildings"},
  {"cat": "uls-tor", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2024-10-18%20Ulaanbaatar%2C%20S%C3%BCkhbaatar%20Square.jpg?width=760", "text": "Улсын Их Хурлын гишүүн Б.Жавхлан арванхоёрдугаар сарын 14-нд Монгол Ардын Намын Ерөнхийлөгчийн сонгуульд нэр дэвшигч тодруулах дотоод өрсөлдөөнд оролцохоо мэдэгдэв. Тэрээр нэр дэвшүүлэх журам тодорхой болсон гэж хэлээд, намын дарга Н.Учрал болон ерөнхий нарийн бичгийн даргад албан ёсоор хандсанаа дурджээ. Б.Жавхлан тавигдаж буй гурван шаардлагыг хангаж байгаа гэж мэдэгдсэн байна.\nУлсын Их Хурлын гишүүн Ц.Даваасүрэн мөн цахим орчинд нэрээ дэвшүүлэхээ зарлаж, Оюутолгойн асуудлыг онцолжээ. Ингэснээр эрх баригч намын дотоод өрсөлдөөнд оролцохоо мэдэгдсэн гишүүдийн тоо нэмэгдэж байна.\nЕрөнхийлөгчийн сонгууль 2027 оны хоёрдугаар сарын 25-нд болно. Парламентд суудалтай таван нам/эвсэл нэгдүгээр сарын 18-наас өмнө нэр дэвшигчээ тодруулах ёстой. Монгол Ардын Намын нэр дэвшигч заавал намын гишүүн байх албагүй бөгөөд иргэдийн санал бодол, судалгаанд тулгуурлана гэж мэдээлжээ. Улсын Их Хурлын дарга С.Бямбацогт энэ нь нэр дэвшигч дутсанаас шалтгаалаагүй гэж хэлсэн байна.", "textEn": "Member of parliament B.Javkhlan announced on 14 December that he would join the Mongolian People's Party's internal race to select its presidential candidate. He said the nomination procedure was clear and that he had formally approached party chair N.Uchral and the secretary-general. B.Javkhlan said he met the three requirements that had been set.\nMember of parliament Ts.Davaasuren also announced online that he would put his name forward, emphasising the Oyu Tolgoi issue. The number of members who have declared that they will take part in the ruling party's internal contest has therefore grown.\nThe presidential election will be held on 25 February 2027. The five parties/coalition with seats in parliament must nominate their candidates by 18 January. The Mongolian People's Party nominee need not be a party member, and the party will rely on citizen opinion and surveys. Speaker S.Byambatsogt said this was not because of a lack of candidates.", "time": "14 цаг", "timeEn": "14 hours", "title": "МАН-ын Ерөнхийлөгчийн сунгаанд Б.Жавхлан, Ц.Даваасүрэн нар нэрээ дэвшүүлэхээ зарлав", "titleEn": "Javkhlan and Davaasuren enter ruling party presidential race"},
  {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Coronavirus%20COVID-19%20face%20mask%20in%20supermarket.jpg?width=760", "text": "Нийслэлийн эрүүл мэндийн байгууллага арванхоёрдугаар сарын 14-нд Улаанбаатарт томуу болон томуу төст өвчний тархалт хэсэгчилсэн дэгдэлтийн түвшинд байгааг мэдээлэв. Өвчлөлийн дунд А хүрээний H1N1 вирус зонхилж байна. Арванхоёрдугаар сарын 8-наас 14-ний хооронд амбулаториор 122,239 хүн үйлчлүүлсний 9,523 нь томуугаар оношлогджээ.\nӨвчлөгсдийн 25.3 хувийг хоёроос дөрвөн настай, 22 хувийг 10-15 настай, 21-ээс дээш хувийг зургаагаас есөн настай хүүхдүүд эзэлж байна. Тэгээс нэг настай хүүхдүүд 18.3 хувь байна. Өвчлөл Сонгинохайрхан, Баянзүрх, Баянгол дүүрэгт хамгийн өндөр бүртгэгджээ.\nНийслэлд 1,082 ор байгаа бөгөөд 752 хүүхэд хэвтэн эмчлүүлж байна. Энэ нь өнгөрсөн оны мөн үеэс 30 гаруй хувиар бага үзүүлэлт юм. Өрхийн эрүүл мэндийн төвүүд ажлын өдөр 09:00-20:00, амралтын өдөр 10:00-17:00, баярын өдөр 10:00-16:00 цагт ажиллана. Олон нийтийн газарт амны хаалт зүүхийг зөвлөж байна.", "textEn": "The capital's health department said on 14 December that influenza and influenza-like illness in Ulaanbaatar were at a scattered outbreak level. The influenza A H1N1 virus is dominant among cases. Between 8 and 14 December, 122,239 people received outpatient care, of whom 9,523 were diagnosed with influenza.\nChildren aged two to four accounted for 25.3 per cent of cases, those aged 10 to 15 for 22 per cent, and those aged six to nine for more than 21 per cent. Children aged nought to one made up 18.3 per cent. The highest numbers were recorded in Songinokhairkhan, Bayanzurkh and Bayangol districts.\nThere are 1,082 beds in the capital, and 752 children are receiving inpatient treatment. That is more than 30 per cent lower than in the same period last year. Family clinics will work from 09:00 to 20:00 on weekdays, 10:00 to 17:00 at weekends and 10:00 to 16:00 on holidays. People are advised to wear masks in public places.", "time": "15 цаг", "timeEn": "15 hours", "title": "Нийслэлд долоо хоногт 9,523 хүн томуугаар оношлогдож, H1N1 зонхилж байна", "titleEn": "H1N1 dominates as 9,523 flu cases recorded in capital in a week"},
  {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Dombay%20cable%20car%2C%20aerial%20lift%20in%20the%20Caucasus%20Mountains%2C%20Snow%2C%20Dombay%2C%20Karachay-Cherkessia.jpg?width=760", "text": "Яармаг-Хархориныг холбох дүүжин тээврийн үндсэн бүтээн байгуулалт дуусжээ. Арванхоёрдугаар сарын 14-ний мэдээллээр улсын комисс арванхоёрдугаар сарын 16-наас ажиллахаар төлөвлөсөн байна. Ажлын хэсэг арванхоёрдугаар сарын 10-нд хоёр өртөө, инженерийн шугам сүлжээ, тоног төхөөрөмж, туршилт, баримт бичиг болон бэлэн байдлыг шалгажээ.\nУлсын комисс зураг төсөл, ачаалал, хурд, тулгуурын бэхэлгээ, салхи, мөстөлт, газар хөдлөлтөд тэсвэртэй байдлыг нягтална. Францын Poma компани Ulaanbaatar Cable Car төслийг ажилтнуудыг сургах зорилгоор 21 хоног зорчигчгүй ажиллуулахыг зөвлөсөн бөгөөд үйлчилгээ 2027 онд эхлэх төлөвтэй байна.\nНэг талын зорчих тасалбар насанд хүрэгчдэд 2,000 төгрөг, зургаагаас 18 настай зорчигчдод 500 төгрөг байна. Өдрийн тасалбар насанд хүрэгчдэд 4,500, хүүхдэд 1,000 төгрөг байна. Уг тасалбарт дүүжин тээврээр хоёр, автобусаар дөрвөн удаа зорчих эрх багтана.", "textEn": "The main construction of the cable car linking Yarmag and Kharkhorin has been completed. According to information on 14 December, a state commission is planned to begin work on 16 December. A working group on 10 December checked the two stations, engineering lines, equipment, testing, documents and overall readiness.\nThe state commission will review the design, load, speed, pylon fixing and resistance to wind, icing and earthquakes. France's Poma recommended that Ulaanbaatar Cable Car run for 21 days without passengers in order to train staff, and service is likely to begin in 2027.\nA one-way ticket is 2,000 tugriks for adults and 500 tugriks for passengers aged six to 18. A day ticket is 4,500 tugriks for adults and 1,000 tugriks for children. That ticket includes two cable car rides and four bus rides.", "time": "13 цаг", "timeEn": "13 hours", "title": "Дүүжин тээврийг комисс хүлээн авсны дараа 21 хоног зорчигчгүй туршихыг зөвлөв", "titleEn": "Cable car should run 21 days without passengers after inspection"},
  {"cat": "ediin-zasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%2007.JPG?width=760", "text": "Монгол Ардын Намын Улсын Их Хурал дахь бүлэг арванхоёрдугаар сарын 14-нд гурван асуудал хэлэлцэж, Монгол Улсад ногдох Оюутолгойн 2027 оны үр өгөөжийг иргэдэд хүртээх тухай хуулийн төслийг парламентаар яаралтай хэлэлцэхийг дэмжив. Энэ нь хууль батлагдсан гэсэн үг биш бөгөөд төсөл цаашид хэлэлцүүлгийн шатанд орно.\nСангийн сайд З.Мэндсайхан төслийг арванхоёрдугаар сарын 10-нд өргөн барьсан. Төсөлд 2027 оны арванхоёрдугаар сарын 31 хүртэл үйлчлэх тусгай зохицуулалт тусгажээ. Бүлгийн хуралдаанаар төрийн өмчит компанийн засаглалын ажлын хэсгийн мэдээллийг мөн сонссон байна.\nГишүүд хөрөнгө оруулалт төвлөрсөн хөрөнгийг төсөв рүү татахгүйгээр үр ашигтай төслүүдэд чиглүүлэх санал гаргажээ. Мөн эрчим хүчний стратегийн төрийн компаниудад төрийн эзэмшлийг 66.7 хувиас доош бууруулахгүй байх, давуу эрхийн хувьцааг тодорхой болгох, Эрдэнэтийн ногдол ашгийн 24 хувийг тэгш хуваарилах талаар санал хэлсэн байна.", "textEn": "The Mongolian People's Party caucus in parliament discussed three issues on 14 December and backed urgent parliamentary debate on a bill to distribute Mongolia's 2027 benefits from Oyu Tolgoi to citizens. This does not mean the law has been enacted, and the proposal will now enter the debate stage.\nFinance Minister Z.Mendsaikhan submitted the bill on 10 December. It contains a special regulation that would apply until 31 December 2027. The caucus meeting also heard from the working group on the governance of state-owned companies.\nMembers proposed directing investment-concentrated assets towards efficient projects rather than pulling them into the budget. They also spoke about keeping state ownership of strategic state energy companies at no less than 66.7 per cent, clarifying preferred shares, and distributing 24 per cent of Erdenet's dividend equally.", "time": "12 цаг", "timeEn": "12 hours", "title": "Оюутолгойн 2027 оны үр өгөөжийг иргэдэд хүртээх төслийг яаралтай хэлэлцэхийг дэмжив", "titleEn": "Caucus backs fast-track Oyu Tolgoi citizen payout bill"},
  {"cat": "ediin-zasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/1%20singapore%20city%20skyline%20dusk%20panorama%202011.jpg?width=760", "text": "Ерөнхий сайд Н.Учрал арванхоёрдугаар сарын 14-нд Сингапурын SGX FX компанийн удирдлагуудтай уулзаж, валютын зах зээлийн хамтын ажиллагааны асуудлыг ярилцлаа. Үүнээс өмнө, арванхоёрдугаар сарын 1-нд Монголбанк, Монголын үнэт цаасны арилжаа эрхлэгчдийн холбоо, Улаанбаатар үнэт цаасны бирж болон SGX FX хамтран ажиллах санамж бичиг байгуулсан байна.\nСанамж бичгийн зорилго нь Монголын валютын зах зээлийг олон улсын жишигт нийцүүлэх, төгрөгийн тогтвортой байдлыг дэмжих, гадаадын хөрөнгө оруулалтыг татах, валютын ханшийн эрсдэлээс хамгаалах боломжийг өргөжүүлэхэд оршино.\nМэргэжилтнүүдийн үзэж буйгаар энэхүү хамтын ажиллагаа нь төгрөгийн хөрвөх чадварыг нэмэгдүүлэх, Монголын компаниуд Сингапур болон Nasdaq зах зээлд давхар бүртгэлтэй болох боломжийг нээх ач холбогдолтой юм.\nМонгол, Сингапур хоёр улс өмнө нь 2025 оны аравдугаар сарын 6-нд Парисын хэлэлцээрийн 6 дугаар зүйлийн хүрээнд нүүрстөрөгчийн кредитийн хэлэлцээр байгуулсан. Тухайн үед Н.Учрал эдийн засгийн сайдын хувиар уг баримт бичигт гарын үсэг зурсан байна.", "textEn": "Prime Minister N. Uchral met executives of Singapore's SGX FX on December 14 to discuss cooperation in the currency market. Earlier, on December 1, the Bank of Mongolia, the Mongolian securities traders association, the Ulaanbaatar Securities Exchange and SGX FX signed a memorandum of understanding on working together.\nThe memorandum aims to align Mongolia's foreign-exchange market with international standards, support the stability of the tugrik, attract foreign investment and expand opportunities to hedge against currency risk.\nExperts say the cooperation could help increase the convertibility of the tugrik and open the way for Mongolian companies to obtain dual listings in Singapore and on Nasdaq.\nMongolia and Singapore previously concluded a carbon-credit agreement under Article 6 of the Paris Agreement on October 6, 2025. Uchral signed that document at the time in his capacity as economy minister.", "time": "3 цаг", "timeEn": "3 hours", "title": "Ерөнхий сайд Сингапурын SGX FX-ийн удирдлагуудтай валютын зах зээлийн хамтын ажиллагааг ярилцав", "titleEn": "Prime minister discusses currency-market cooperation with SGX FX"},
  {"cat": "tech", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Desktop%20with%20laptop%20and%20calculator%20%28Unsplash%29.jpg?width=760", "text": "Төсвийн хөрөнгө оруулалтыг хянах цахим систем ажиллаж эхэлснийг Сангийн дэд сайд Б.Хулан арванхоёрдугаар сарын 14-нд мэдээллээ. Систем нь гурван хэсэг, есөн дэд системээс бүрдэх бөгөөд E-Mongolia зэрэг нийт 25 системтэй холбогдон ажиллаж байна.\nСангийн яам Азийн хөгжлийн банктай хамтран хэрэгжүүлсэн уг платформ нь төсвийн хөрөнгө оруулалтын тайлагналыг ил тод болгож, төр, иргэд, аж ахуйн нэгжүүдийн хоорондын итгэлийг бэхжүүлэх зорилготой юм.\nСистемийг веб болон гар утасны хувилбараар ашиглах боломжтой. Иргэд төсвийн жилийн гуравдугаар сар гэхэд орон нутагтаа хэрэгжүүлэх барилга байгууламжийн талаар саналаа цахимаар өгөх боломжтой боллоо.\nОдоогоор 32,000 иргэн, 3,000 гаруй гүйцэтгэгч компани, 2,800 гаруй төсвийн мэргэжилтэн системийг ашиглаж байна. Ингэснээр иргэд, гүйцэтгэгчид болон төсвийн мэргэжилтнүүд нэг цахим орчинд холбогдон ажиллах нөхцөл бүрдэж байна.", "textEn": "Deputy Finance Minister B. Khulan announced on December 14 that a digital system for monitoring budget investment has begun operating. The system consists of three sections and nine subsystems and is linked to a total of 25 systems, including E-Mongolia.\nThe platform, implemented by the Ministry of Finance together with the Asian Development Bank, is intended to make reporting on budget investment transparent and to strengthen trust among the state, citizens and businesses.\nThe system can be used through web and mobile versions. Citizens can now submit proposals online for construction projects in their local areas by March of the budget year.\nAt present, 32,000 citizens, more than 3,000 contractor companies and more than 2,800 budget specialists use the system. This brings citizens, contractors and budget specialists together to work in a single digital environment.", "time": "3 цаг", "timeEn": "3 hours", "title": "Төсвийн хөрөнгө оруулалтыг хянах цахим систем 25 системтэй холбогдон ажиллаж эхлэв", "titleEn": "Budget investment platform launches, linked to 25 systems"},
  {"cat": "sport", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/A%20judo%20competition%20%28FL61746630%29.jpg?width=760", "text": "«Бөртэ чоно-2026» шагнал гардуулах ёслол арванхоёрдугаар сарын 12-нд «Чингис хаан» зочид буудалд боллоо. Ёслолд сайд Ж.Алдаржавхлан оролцсон бөгөөд шилдгүүдийг спортын сэтгүүлчдийн санал асуулга, Олимпийн хорооны гүйцэтгэх зөвлөлийн үнэлгээгээр тодруулсан байна.\nЖүдоч Л.Энхрийлэн оны шилдгийн шилдгээр тодорч, эмэгтэйчүүдийн санал асуулгад 101 оноо авлаа. Түүний дараа Т.Ариунзаяа 56, Э.Даваанасан 49 оноотой орсон бол эрэгтэйчүүдээс бөх Т.Тулга 79, К.Ёлк 74, Ш.Энхийн-ОД 73 оноо авчээ.\nЭрэгтэйчүүдийн сагсан бөмбөг шилдэг багийн спортоор шалгарсан байна. Шилдэг дасгалжуулагчаар Б.Одончимэг, Ч.Болдбаатар нар тодорч, Э.Анужин, Т.Төгсхүслэн нар шилдэг залуу тамирчны шагнал хүртлээ.\nӨвлийн спортын төрөлд уулын цаначин А.Ариунбат шилдгээр нэрлэгдсэнээр энэ жилийн «Бөртэ чоно» шагналын эзэд тодорлоо.", "textEn": "The “Borte Chono-2026” awards ceremony was held at the Chinggis Khaan Hotel on December 12. Minister J. Aldarjavkhlan attended the ceremony, and the winners were selected through a poll of sports journalists and an assessment by the Olympic committee's executive body.\nJudoka L. Enkhriilen was named the best of the best for the year, receiving 101 points in the women's poll. She was followed by T. Ariunzaya with 56 points and E. Davaanasan with 49, while among the men wrestler T. Tulga received 79 points, K. Yolk 74 and Sh. Enkhiin-Od 73.\nMen's basketball was selected as the best team sport. B. Odonchimeg and Ch. Boldbaatar were named best coaches, and E. Anujin and T. Tugskhuslen received the best young athlete awards.\nAlpine skier A. Ariunbat was named the best in winter sports, completing this year's list of “Borte Chono” award winners.", "time": "4 цаг", "timeEn": "4 hours", "title": "Л.Энхрийлэн «Бөртэ чоно-2026»-гийн шилдгийн шилдгээр тодорлоо", "titleEn": "Judoka Enkhriilen named Mongolia's athlete of the year"},
  {"cat": "sport", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Basketball%20hitting%20a%20basketball%20goal.jpg?width=760", "text": "Ш.Энхийн-Одын тоглодог «Osceola Magic» баг арванхоёрдугаар сарын 14-нд «Oklahoma City Blue» багийг 122:115 харьцаатай хожиж, улирлын арав дахь хожлоо байгууллаа. Ингэснээр тус баг Хөгжлийн лигийн өвлийн шилдэг наймын тэмцээнд шалгараад байна.\nБагууд тус бүр 14 тоглолт хийсний дараа бүсийн дөрвөн тэргүүлэгч болон дараагийн хамгийн сайн амжилттай дөрвөн баг тэмцээнд оролцох эрх авдаг журамтай.\n«Osceola Magic»-аас гадна «Greensboro», «Sioux Falls», «Austin», «San Diego», «Maine», «Windy City», «Rio Grande Valley» багууд шилдэг наймд багтжээ.\nӨвлийн шилдэг наймын тэмцээн арванхоёрдугаар сарын 19-нөөс 22-ны өдрүүдэд Флорида муж улсын Орландо хотод болно. Тэмцээнд шалгарсан нийт найман баг өрсөлдөх юм.", "textEn": "Sh. Enkhiin-Od's Osceola Magic defeated the Oklahoma City Blue 122:115 on December 14 to record their tenth win of the season. The result qualified the team for the Development League's Winter Showcase Tournament, contested by the top eight teams.\nUnder the format, after each team has played 14 games, the four conference leaders and the four other teams with the best records earn places in the tournament.\nBesides the Osceola Magic, Greensboro, Sioux Falls, Austin, San Diego, Maine, Windy City and Rio Grande Valley made the top eight.\nThe Winter Showcase Tournament will be held in Orlando, Florida, from December 19 to 22, with the eight qualified teams competing.", "time": "4 цаг", "timeEn": "4 hours", "title": "Ш.Энхийн-Одын баг Хөгжлийн лигийн өвлийн шилдэг наймын тэмцээнд шалгарлаа", "titleEn": "Enkhiin-Od's Osceola Magic reach Winter Showcase Tournament"},
  {"cat": "soyol", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Lion%20sculpture%202%20-%20Rostov%20kremlin%20museum-reserve.jpg?width=760", "region": "zavkhan", "text": "Завхан аймгийн музейн угсаатны зүйн танхимд Далай-Чойнхор ван, Баатар засаг хошууны урчуудын бүтээлүүд хадгалагдаж байгааг музейн тайлбарлагч О.Оюунцэцэг арванхоёрдугаар сарын 14-нд танилцууллаа. Тэдгээрийн дунд Идэрийн сийлбэрчин П.Санжаажамцын 1974 онд бүтээсэн хос модон арслан онцгой байр эзэлдэг.\nХос арсланг гэр бүлийн эд баялгийг хамгаалж, элбэг хангалуун байдлыг арвижуулах бэлгэдэлтэйгээр бүтээсэн байна. Ам, хэлээ нээсэн нь орлого дуудах, урд сарвуун доорх эрдэнэ нь баялгийг, унжуу сүүл нь алдагдалгүй байхыг илтгэдэг аж.\nМодон арслангуудыг шаазан мэт харагдахаар будаж өнгөлсөн нь бүтээлийн нэг онцлог юм.\nИдэрийн орон нутгийн музейд мөн Хамба гэгээн Жамбалдоржийн хуш модон тахилын ширээ хадгалагддаг. Уг ширээг хоёр заан, дөрвөн арслан, хоёр бадамлянхуагаар чимэглэн сийлсэн байна.", "textEn": "Museum guide O. Oyuntsetseg explained on December 14 that the ethnography hall of the Zavkhan provincial museum preserves works by craftsmen of the Dalai-choinkhor van and Baatar zasag khoshuu. Among them, a pair of wooden lions made in 1974 by Ider carver P. Sanjaajamts holds a special place.\nThe pair of lions was created as a symbol of protecting a family's wealth and increasing its prosperity. The open mouth and tongue are said to call in income, the jewel under the front paw signifies wealth, and the drooping tail represents freedom from loss.\nOne distinctive feature of the work is that the wooden lions were painted and finished to look like porcelain.\nThe local museum in Ider also preserves a cedar altar table of Khamba gegeen Jambaldorj. The table is carved with two elephants, four lions and two lotuses.", "time": "5 цаг", "timeEn": "5 hours", "title": "Завханы музейн хос модон арслан эд баялгийг хамгаалах бэлгэдлийг хадгалжээ", "titleEn": "Wooden lions in Zavkhan museum preserve symbols of prosperity"},
  {"cat": "oron-nutag", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolia-snow%20%28266743070%29.jpg?width=760", "region": "khovd", "text": "Ховд аймгийн нийт нутгийн 75 хувь нь цастай байгааг арванхоёрдугаар сарын 14-нд мэдээллээ. Энэ сарын эхний арав хоногт ихэнх нутагт агаарын дундаж температур -13-аас -21 хэм байжээ.\nАлтай, Үенч, Булган сумдад 4-5 удаа цас орж, 10.2-17.6 мм тунадас унасан бол Мөст, Мөнххайрхан, Чандмань сумдад нэг удаа цас орж, бусад нутагт цас ороогүй байна.\nЦасны зузаан Булганд 22 см, Алтайд 20 см, Үенчид 18 см, Манхан, Зэрэг, Чандманьд 3-5 см, Дуут, Эрдэнэбүрэн, Жаргалант, Цэцэгт 0-2 см байна. Алтайн өвөр говийн сумдад өмнөх арав хоногоос 10 см нэмэгдэж, Алтай, Үенчийн уулархаг нутгаар 30-50 см, хунгарласан газраа 50-70 см хүрчээ.\nХовд, Мянгад, Дөргөн, Мөнххайрхан, Мөст сумдын төвд цасгүй, цаг агаар тогтуун байгаа бөгөөд аймгийн хэмжээнд өвөлжилт хэвийн үргэлжилж байна.", "textEn": "Snow covers 75 percent of Khovd province, it was reported on December 14. During the first ten days of the month, average air temperatures in most areas ranged from -13 to -21 degrees.\nSnow fell four to five times in Altai, Uyench and Bulgan sums, bringing 10.2 to 17.6 mm of precipitation, while Must, Munkhkhairkhan and Chandmani had snow once and other areas had none.\nSnow depth is 22 cm in Bulgan, 20 cm in Altai, 18 cm in Uyench, 3 to 5 cm in Mankhan, Zereg and Chandmani, and 0 to 2 cm in Duut, Erdeneburen, Jargalant and Tsetseg. In the Altai Gobi sums it increased by 10 cm from the previous ten days and reaches 30 to 50 cm in the mountains of Altai and Uyench, with drifts of 50 to 70 cm.\nThe centres of Khovd, Myangad, Durgun, Munkhkhairkhan and Must have no snow, the weather is calm, and wintering across the province is continuing normally.", "time": "5 цаг", "timeEn": "5 hours", "title": "Ховдын нутгийн 75 хувь цастай ч өвөлжилт хэвийн үргэлжилж байна", "titleEn": "Snow covers 75 percent of Khovd as wintering remains normal"},
  {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Earthquake%20damage%20in%20L%27Aquila%20%2810667999425%29.jpg?width=760", "text": "Хятадын баруун хойд нутагт 12 дугаар сарын 14-ний өглөөний 05:13 цагт газар хөдөлж, эрэн хайх ажиллагаа хүйтэн нөхцөлд үргэлжилж байна. Газар хөдлөлтийн голомт Ганьсу мужийн Байинь хотын Хуйнин дүүрэгт бүртгэгджээ. Хятадын тал хүчийг нь 5.8, АНУ-ын Геологийн судалгааны газар 5.4 гэж үнэлсэн бөгөөд голомт нь 10 километрийн гүнд байжээ.\nГаньсуд 60 хүн амиа алдаж, 116 хүн гэмтсэн бол Ниншяд хоёр хүн амиа алдаж, таван хүн гэмтсэн байна. Ингэснээр амиа алдагсдын нийт тоо 62 болсон бөгөөд өмнө нь 61 гэж мэдээлж байв. Ганьсуд 6,300 гаруй байшин эвдэрсэн эсвэл нурсан байна.\nАврах ажилд 900 гаруй хүн, 202 тээврийн хэрэгсэл, 26 нохой дайчлагдаж, дараа нь хүчийг нь нэмэгдүүлжээ. Орон нутгийн гал унтраах, аврах алба хоёр удаагийн эрэлээр 73 хүнийг аварч, 455 хүнийг нүүлгэн шилжүүлсэн байна. Цас орж, үд дунд агаарын температур хасах 3 хэмийн орчим байсан бөгөөд нуранги, хөрсний гулсалт замуудыг хаажээ.\nМайамид болж буй «Их 20»-ийн уулзалтад оролцож буй Ши аврах ажиллагаа явуулж, хохирогчдыг дулаан байлгахыг үүрэг болгов. Майхан, зуух, дулаан хувцас, түр орон байр илгээжээ.", "textEn": "An earthquake struck northwestern China at 05:13 on December 14, with searching continuing in freezing conditions. Its epicentre was Huining, Baiyin, Gansu province. China measured it at 5.8 and the USGS at 5.4; its focus was 10 kilometres deep.\nSixty people died and 116 were injured in Gansu, while two people died and five were injured in Ningxia. The overall death toll therefore reached 62, after an earlier figure of 61. More than 6,300 houses were damaged or collapsed in Gansu.\nMore than 900 rescuers, 202 vehicles and 26 dogs were deployed, and the force was later increased. The local fire and rescue service rescued 73 people in two searches and evacuated 455 others. Snow fell, the midday temperature was about minus 3 degrees Celsius, and rubble and landslides blocked roads.\nXi, who was attending the G20 meeting in Miami, ordered rescue work and for victims to be kept warm. Tents, stoves, warm clothes and temporary housing were sent.", "time": "2 цаг", "timeEn": "2 hours", "title": "Хятадын баруун хойд нутагт газар хөдөлж, 62 хүн амиа алдлаа", "titleEn": "Earthquake in northwestern China kills 62 as search winds down in freezing cold"},
  {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shevchenko-Park%20in%20Kyiv%20winter.JPG?width=760", "text": "Оросын Батлан хамгаалах яам 12 дугаар сарын 14-нд Зул сарын баярыг тохиолдуулан нэмж 48 цагийн гал зогсоохыг зарлалаа. Өмнөх долоо хоногт тохирсон хоёр завсарлагатай нийлээд баяр угтсан гурван удаагийн гал зогсоолт болох юм. Эхнийх нь Москвагийн цагаар 12 дугаар сарын 24-ний 00:01 цагаас 12 дугаар сарын 26-ны 00:01 цаг хүртэл үргэлжилнэ. Дараагийнх нь 12 дугаар сарын 31-нээс нэгдүгээр сарын 2 хүртэл, гурав дахь нь нэгдүгээр сарын 6-наас 8 хүртэл байх юм.\nЭдгээр хугацаанд их бууны гал, пуужингийн болон агаарын цохилт, алсын тусгалын нарийн зэвсэг, дроны дайралтыг зогсоохоор заажээ. Оросын тал Украин мөн тохиролцоог дагах нөхцөл тавьж, зөрчил гарвал хариу арга хэмжээ авна гэж анхааруулсан байна.\nКремлийн элч Кирилл Дмитриевийн мэдээлснээр католик, протестант шашинтнуудын Зул сарын нэмэлт завсарлагыг Трампын хүсэлтээр нэмжээ. Зеленский Украин үүнд бэлэн гэдгийг баталсан байна. Трамп, Путин хоёр Шинэ жил болон үнэн алдартны Зул сарын гал зогсоолтыг хэлэлцсэн бөгөөд тал бүрээс ойролцоогоор 1,702, нийт 3,404 олзлогдогчийг солилцох асуудал ч яригджээ. Энэ тохиролцоо нь бүрэн энх тайван биш юм.", "textEn": "Russia's defence ministry announced on December 14 an additional 48-hour Christmas pause in fighting. Together with two pauses agreed the previous week, there will be three holiday truces. The first will run from 00:01 Moscow time on December 24 until 00:01 on December 26. The next will be from December 31 to January 2, and the third from January 6 to 8.\nDuring these periods, artillery fire, missile and air strikes, long-range precision weapons and drone attacks are to stop. Russia made the pauses conditional on Ukraine also following the agreement and warned that it would respond to violations.\nAccording to Kremlin envoy Kirill Dmitriev, the extra pause for Catholic and Protestant Christmas was added at Trump's request. Zelensky confirmed that Ukraine was ready for it. Trump and Putin discussed the New Year and Orthodox Christmas truces, and an exchange of about 1,702 prisoners from each side, 3,404 in total, was also discussed. The arrangement is not a full peace.", "time": "3 цаг", "timeEn": "3 hours", "title": "Орос, Украин баяр угтсан гурван удаагийн 48 цагийн гал зогсоохоор тохиров", "titleEn": "Russia and Ukraine line up three 48-hour holiday truces"},
  {"cat": "delhii", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Coal%20mine%20entrance%20-%20geograph.org.uk%20-%204341762.jpg?width=760", "text": "Энэтхэгийн Баруун Бенгал мужийн Асансолын ойролцоох Чинакуригийн гуравдугаар нүүрсний уурхайд 12 дугаар сарын 13-ны оройн 19:00-19:30 цагийн хооронд дэлбэрэлт болжээ. Хоёрдугаар ээлжийн үеэр болсон ослын үед газар доор 58 хүн байсан гэж дүүргийн албаныхан мэдээлсэн байна. Ням гарагийн шөнө таван хүнийг гаргасны хоёр нь амиа алдсан, гурав нь эрчимт эмчилгээнд байгаа аж. Гацсан уурхайчдын тоог 51, 53, 57 гэж харилцан адилгүй мэдээлж байгаа тул 50 гаруй хүн газар доор үлдсэн байна.\nОсол ойролцоогоор 340 метрийн гүнд болсон бөгөөд урьдчилсан дүгнэлтээр метан хийнээс үүдэлтэй байж болзошгүй аж. Нүүрстөрөгчийн дутуу исэл болон шатамхай хий аврах ажиллагаанд саад болсон ч агааржуулалтыг сэргээжээ. Даваа гарагт аврах багууд 19 дүгээр түвшинд хүрсэн бол дэлбэрэлт 32 дугаар түвшинд болсон тул дахин 10-14 цаг шаардлагатай байж магадгүй байна.\nАгаарын цэргийн хүчний C-130J онгоц Нагпураас 24 мэргэжилтний баг, хүчилтөрөгчийн төхөөрөмж авчирчээ. Хувийн операторын хоёр ажилтныг баривчилж, аюулгүй байдлын шалгалт эхлүүлсэн байна. 1958 онд болсон дэлбэрэлтээр дор хаяж 175 хүн амиа алдаж байжээ.", "textEn": "An explosion occurred between 19:00 and 19:30 on the evening of December 13 at the Chinakuri No 3 coal mine near Asansol in India's West Bengal state. District officials said 58 people were underground during the second shift when the accident happened. Five people were brought out on Sunday night, two of them dead and three in intensive care. Reports of the number trapped vary between 51, 53 and 57, leaving more than 50 miners underground.\nThe accident happened about 340 metres deep, and a preliminary assessment suggests methane may have been involved. Carbon monoxide and flammable gas hampered the rescue, although ventilation was restored. On Monday rescue teams had reached level 19, while the blast was at level 32, so another 10 to 14 hours may be needed.\nAn air force C-130J aircraft brought a team of 24 specialists and oxygen equipment from Nagpur. Two staff members of the private operator were arrested, and a safety investigation was opened. A blast in 1958 killed at least 175 people.", "time": "4 цаг", "timeEn": "4 hours", "title": "Энэтхэгийн нүүрсний уурхайд дэлбэрэлт болж, 50 гаруй уурхайчин газар доор гацжээ", "titleEn": "Toxic gas hampers rescue of more than 50 miners in India"},
  {"cat": "delhii", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Jerusalem%20Knesset%20Building%20%282067268685%29.jpg?width=760", "text": "Израилийн шинэ засгийн газар 12 дугаар сарын 14-нд 2023 оны аравдугаар сарын 7-ны халдлагыг шалгах төрийн комисс байгуулахыг санал нэгтэй дэмжлээ. Ерөнхий сайд Гади Айзенкотын засгийн газар албан үүргээ хүлээн авснаас хойш хэдхэн хоногийн дараа, халдлагаас 1,164 хоногийн дараа энэ шийдвэрийг гаргасан байна. Таван гишүүнтэй бие даасан комисс нэг жилийн дотор завсрын, хоёр жилийн дотор эцсийн тайлангаа гаргах юм.\nШалгалт нь 2014 оны наймдугаар сарын 26-нд Газын ажиллагаа дууссанаас 2026 оны нэгдүгээр сарын 26-нд сүүлчийн барьцаалагчийн цогцос буцаагдах хүртэлх хугацааг хамарна. Комисс ХАМАС болон Палестины засаг захиргааны талаарх бодлого, тагнуул, бэлэн байдал, улс төр, аюулгүй байдлын шийдвэрүүд, дайны удирдлагыг шалгах аж.\nШалгалтын хугацаанд Айзенкотын 2015-2019 онд армийн командлагчаар ажилласан үе ч орно. Дээд шүүхийн ерөнхийлөгч Исаак Амит комиссын гишүүдийг томилох юм. Нетаньяхугийн өмнөх засгийн газар ийм шалгалтыг удаан эсэргүүцэж байсан бол «Ликуд» нам комиссыг улс төрийн өрөөсгөл хандлагынх нь төлөө шүүмжилжээ.", "textEn": "Israel's new cabinet unanimously approved on December 14 the establishment of a state commission to investigate the attack of October 7, 2023. Prime Minister Gadi Eisenkot's government took the decision days after taking office and 1,164 days after the attack. The five-member independent commission is to produce an interim report within one year and a final report within two years.\nThe inquiry will cover the period from the end of the Gaza operation on August 26, 2014, until the last hostage's body was returned on January 26, 2026. The commission will examine policy towards Hamas and the Palestinian Authority, intelligence, readiness, political and security decisions, and the management of the war.\nThe period under review also includes Eisenkot's service as army chief from 2015 to 2019. Supreme Court President Isaac Amit will appoint the commission's members. Netanyahu's previous government long opposed such an inquiry, while Likud criticised the commission over political bias.", "time": "5 цаг", "timeEn": "5 hours", "title": "Израилийн шинэ засгийн газар 2023 оны аравдугаар сарын 7-ны халдлагыг шалгах комисс байгууллаа", "titleEn": "Israel's new cabinet sets up state inquiry into October 7 attack"},
  {"cat": "delhii", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/San-cipriano-village.JPG?width=760", "text": "Колумбийн Каука мужийн Падилья хотын ойролцоох Ярумалес тосгонд зэвсэгт этгээдүүд гэрт цугларсан хүмүүс рүү буудаж, 13 хүн амиа алдсан талаар 12 дугаар сарын 14-нд зарлалаа. Хэрэг ням гарагийн орой эсвэл даваа гарагийн үүрээр болсон гэж мэдээллүүд зөрж байна. Хоёр пикап машинаар ирсэн этгээдүүд гэр лүү гал нээжээ.\nЕрөнхийлөгч Абелардо де ла Эсприеллагийн урьдчилсан мэдээллээр 13 хүн амиа алдаж, долоон хүн шархадсан бөгөөд халдагчид болон сэдэл нь тодорхойгүй байна. Албаны хүн Кристобал Лассогийн хэлснээр залуус үдэшлэг хийж байсан бөгөөд хохирогчдын дунд зөвлөлийн гишүүний хүү байжээ. Падилья руу армийн хүч байрлуулах тухай мөн мэдээлжээ.\nЭнэ бүс нутагт хар тамхины бүлэглэлүүд болон 2016 оны энхийн хэлэлцээрээс татгалзсан Колумбийн хувьсгалт зэвсэгт хүчний салсан бүлгүүд зам, дарамталж мөнгө авах нөлөөний төлөө тэмцэлддэг. Амралтын өдрүүдэд Венесуэлийн хилийн ойролцоо тэсрэх бодистой дроны дайралтаар зургаан цэрэг амиа алдсанаар нийт хохирогчийн тоо 19 боллоо.", "textEn": "It was announced on December 14 that gunmen had fired on people gathered at a house in the rural area of Yarumales, near Padilla in Colombia's Cauca department, killing 13 people. Reports differ on whether the attack happened late on Sunday or early on Monday. The gunmen arrived in two pickup trucks and opened fire on the house.\nAccording to preliminary information from President Abelardo de la Espriella, 13 people died and seven were wounded, while the perpetrators and motive remain unknown. Official Cristobal Lasso said young people had been holding a party and that a council member's son was among the victims. An army deployment to Padilla was also reported.\nDrug gangs and FARC dissidents who rejected the 2016 peace agreement fight in the region over routes and extortion. Six soldiers also died over the weekend in an explosive drone attack near the Venezuelan border, bringing the total number of victims to 19.", "time": "6 цаг", "timeEn": "6 hours", "title": "Колумбид зэвсэгт этгээдүүд гэрт цугларсан хүмүүс рүү буудаж, 13 хүн амиа алдлаа", "titleEn": "Gunmen kill 13 at house gathering as Colombia violence surges"},
  {"cat": "delhii", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/MINISTRO%20DE%20DEFENSA%20INSPECCIONAN%20ZONAS%20AFECTADAS%20POR%20INTENSAS%20LLUVIAS%20EN%20TUMBES%2C%20PIURA%20%2C%20CHICLAYO%20Y%20TRUJILLO%20%2852741455361%29.jpg?width=760", "text": "Эль-Ниньогийн нөлөөгөөр Перу, Эквадор 90 хоногийн онц байдал зарласан талаар «Ройтерс» 12 дугаар сарын 14-нд мэдээллээ. Хоёр улс шийдвэрээ ням гарагт гаргасан байна. Перу денге халууралтын улмаас улс даяар эрүүл мэндийн онц байдал зарлажээ.\nПеруд 12 дугаар сарын 11-ний байдлаар денгегийн батлагдсан болон сэжигтэй 159,624 тохиолдол бүртгэгдэж, 252 хүн амиа алдсан нь өмнөх хоёр жилийн түвшнээс давсан байна. Урьдчилан сэргийлэх, хяналт тавих, эмнэлгийн хүчин чадалд 300.8 сая гаруй соль буюу ойролцоогоор 86.58 сая ам.доллар зориулагдсан байна. Удаан үргэлжлэх халуун нь шумуулын эрсдэлийг нэмэгдүүлж, хүчтэй бороо, үер эрүүл мэндийн үйлчилгээнд саад учруулж болзошгүй аж.\nЭквадорын онц байдлын хороо хэт аюултай цаг агаар болон дэд бүтцийн эрсдэлийн улмаас улс даяар онц байдал зарлахыг санал нэгтэй дэмжжээ. Дэд бүтцийн сайд Роберто Лукегийн мэдээлснээр 980 сая хүртэлх ам.долларын санхүүжилт боломжтой байна.", "textEn": "Reuters reported on December 14 that Peru and Ecuador had declared 90-day emergencies because of the effects of El Nino. Both countries took their decisions on Sunday. Peru declared a nationwide health emergency over dengue fever.\nBy December 11, Peru had recorded 159,624 confirmed and suspected dengue cases and 252 deaths, above the levels of the previous two years. More than 300.8 million soles, about 86.58 million dollars, is for prevention, surveillance and hospital capacity. Prolonged heat is raising the mosquito risk, while heavy rain and floods may disrupt health services.\nEcuador's emergency committee unanimously approved a nationwide emergency because of extreme weather and infrastructure risks. According to Infrastructure Minister Roberto Luque, financing of up to 980 million dollars may be available.", "time": "7 цаг", "timeEn": "7 hours", "title": "Эль-Ниньогийн улмаас Перу, Эквадор 90 хоногийн онц байдал зарлалаа", "titleEn": "Peru and Ecuador declare 90-day emergencies as El Nino bites"}
];
function aTitle(a){ return LANG === "en" ? (a.titleEn || a.title) : a.title; }
function aTime(a){ return LANG === "en" ? (a.timeEn || a.time) : a.time; }
function aText(a){ if(a.text) return LANG === "en" ? (a.textEn || a.text) : a.text; return SAMPLE_TEXT[LANG][a.id === 1 ? "long" : "short"]; }
function aRegion(a){ return a.region ? ((REGIONS[LANG] && REGIONS[LANG][a.region]) || a.region) : ""; }

// ===== Ханш · Цаг агаар (өдөр бүр шинэчлэгдэнэ; цаг агаарыг Open-Meteo-гоос шууд татна) =====
const RATES = {"date": "2026-12-15", "items": [{"code": "USD", "mnt": 3618.29, "chg": 1}, {"code": "EUR", "mnt": 3895.99, "chg": -1}, {"code": "JPY", "mnt": 22.38, "chg": -1}, {"code": "CNY", "mnt": 541.11, "chg": -1}, {"code": "KRW", "mnt": 2.74, "chg": 1}, {"code": "RUB", "mnt": 43.59, "chg": -1}, {"code": "GBP", "mnt": 4664.7, "chg": -1}]};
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
    "temp": 3,
    "code": 3
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -11,
    "code": 3
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -4,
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
  {"yt": "7151B3yHcGg", "title": "ХУВИЙН ЭМНЭЛЭГТ ДААТГАЛААР ҮЙЛЧЛҮҮЛЭХ ИРГЭД БУУРАВ", "titleEn": "Number of people receiving insured care at private hospitals has fallen", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
  {"yt": "WlYHpLWcGS4", "title": "ТӨРИЙН АЛБАНЫ МЭДЭЭЛЛИЙГ ИЛ ТОД БОЛГОВ", "titleEn": "Public-service information made transparent", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"},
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
