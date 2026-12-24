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

// ===== Бодит мэдээнүүд (2026-12-25) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"id": 1, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788752202%29.jpg?width=1000", "title": "УИХ-ын чуулган 26 асуудал хэлэлцэж, хүүхдийн цахим оролцоо болон санхүүгийн хэрэглэгчийн эрхийн төслүүдийг ахиуллаа", "titleEn": "Parliament debates 26 items, advancing child online safety and financial consumer bills", "time": "25 мин", "timeEn": "25 min", "text": "Улсын Их Хурлын 2026 оны намрын ээлжит чуулганы арванхоёрдугаар сарын 24-ний нэгдсэн хуралдаан Төрийн ордны «Их хуралдай» танхимд 52.4 хувийн ирцтэй эхэлж, нийт 26 асуудал хэлэлцсэн талаар УИХ-ын цахим хуудас мэдээллээ. Энэ өдрийн хуралдаан нь оны төгсгөлийн хамгийн ачаалалтай хуралдаануудын нэг болж, хэд хэдэн хуулийн төслийн эцсийн хэлэлцүүлэг хийгдэв.\n\nХуралдаанаар УИХ-ын гишүүн Э.Болормаа нарын 19 гишүүний өргөн мэдүүлсэн Санхүүгийн хэрэглэгчийн эрхийг хамгаалах тухай хуулийн төслийн эцсийн хэлэлцүүлгийг хийлээ. Хэлэлцүүлгийн үеэр гишүүд зээлийн хүүг бууруулах боломж, өр зээлийн хэмжээ өсөж байгаа асуудал болон төрд ойр хүмүүст давуу байдал үүсдэг хэвээр байгаа шүүмжлэлийг хөндсөн байна.\n\nМонголбанкны төлөөлөл гишүүдийн асуултад хариулахдаа төв банкны нийт актив 100 их наяд төгрөгт хүрэх дөхсөн, зээлийн хэмжээ 48 их наяд, иргэдийн хадгаламж 53 их наяд төгрөг байгааг танилцуулжээ. Энэ нь хадгаламжийн дийлэнх хэсэг зээл хэлбэрээр эргэлтэд орсныг харуулж байна гэж тайлбарласан байна.\n\nМөн өдөр УИХ-ын гишүүн П.Наранбаяр нарын есөн гишүүний өргөн мэдүүлсэн Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах тухай хуулийн төслийн эцсийн хэлэлцүүлгийг хийлээ. Хүний хөгжил, нийгмийн бодлогын байнгын хорооны санал, дүгнэлтийг гишүүн С.Зулпхар танилцуулсан байна.\n\nХууль, тогтоолын төслүүдээрх санал хураалтыг үдээс хойших хуралдаанаар явуулахаар хойшлуулсан бөгөөд чуулганы ажил арванхоёрдугаар сарын 25-нд үргэлжилнэ. Энэ долоо хоногийн хуваарьт чуулганы хуралдаанаас гадна сэтгүүлчдийн «Ган үзэг-2026» наадам, Филармонийн шинэ жилийн концерт зэрэг арга хэмжээ багтсан байна.", "textEn": "The plenary session of the autumn sitting of the State Great Khural on December 24 opened in the Great Khuraldai hall of the State Palace with 52.4 percent attendance and debated 26 items, parliament's website reported. It was one of the busiest sittings at the end of the year, with final readings of several draft laws.\n\nLawmakers held the final reading of the draft Law on Protecting the Rights of Financial Consumers, submitted by MP E. Bolormaa and 19 other members. During the debate, members raised the possibility of lowering loan interest rates, the growing volume of household debt, and criticism that people close to the state still enjoy advantages.\n\nAnswering members' questions, representatives of the central bank said its total assets were approaching 100 trillion tugriks, loans stood at 48 trillion and household deposits at 53 trillion tugriks, noting that most deposits have effectively been channelled into lending.\n\nThe same day, the chamber held the final reading of the draft law regulating children's participation in social networks, submitted by MP P. Naranbayar and nine other members. MP S. Zulpkhar presented the opinion of the Standing Committee on Human Development and Social Policy.\n\nVotes on the bills and draft resolutions were postponed to the afternoon sitting, and the plenary work continues on December 25. This week's schedule also includes the Gan Uzeg-2026 journalists' awards and the Philharmonic's New Year concert."}, {"id": 2, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Genghis%20Khan%2C%20Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848788605616%29.jpg?width=760", "title": "Цагаан сарын битүүний өдрийг нийтээр амардаг болгох төслийг Байнгын хороо дэмжлээ", "titleEn": "Committee backs making Tsagaan Sar eve a public holiday", "time": "40 мин", "timeEn": "40 min", "text": "УИХ-ын Төрийн байгуулалтын байнгын хорооны арванхоёрдугаар сарын 24-ний хуралдаанаар Цагаан сарын битүүний өдрийг бүх нийтийн амралтын өдөр болгох хуулийн төслийг хэлэлцэж, олонхын саналаар дэмжсэн байна.\n\nТөсөлд билгийн тооллын өвлийн адаг сарын сүүлийн өдөр буюу битүүний өдрийг нийтээр амрах баярын өдөрт нэмж, шинийн 1, 2, 3-ны өдрүүдийн хамт амрахаар тусгажээ. Ингэснээр гэр бүлээрээ баяраа бэлдэх, ахмад настнаа золгох уламжлалт ёс заншилд илүү цаг гарах юм.\n\nХуулийн төслийг УИХ-ын гишүүн Д.Бум-Очир нар санаачилсан байна. Байнгын хороо төслийг хэлэлцэхийг дэмжсэнээр асуудал чуулганы нэгдсэн хуралдаанаар хэлэлцүүлэх шатанд шилжлээ.\n\nЭцсийн шийдвэрийг нэгдсэн хуралдаан гаргах бөгөөд батлагдсан тохиолдолд ирэх Цагаан сараас эхлэн хэрэгжих эсэх нь төслийн шилжилтийн зохицуулалтаас хамаарна.", "textEn": "At its December 24 meeting, parliament's Standing Committee on State Structure discussed and backed by a majority a draft law that would make the eve of Tsagaan Sar, the Lunar New Year, a public holiday.\n\nThe bill would add the last day of the final winter month in the lunar calendar to the list of public holidays, so it would be observed together with the first, second and third days of the new year. Supporters say this would give families more time to prepare for the holiday and to perform the traditional greetings to elders.\n\nThe bill was initiated by MP D. Bum-Ochir and others. With the committee's backing, it now moves to a plenary session of parliament.\n\nThe final decision rests with the plenary, and whether it would apply from the coming Tsagaan Sar would depend on the bill's transitional provisions if adopted."}, {"id": 3, "cat": "uls-tor", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Parliament%201.JPG?width=760", "title": "Төсвийн байнгын хороо 18 асуудал хэлэлцэж, худалдан авах ажиллагааны хуулийн эцсийн хэлэлцүүлгийг хийлээ", "titleEn": "Budget committee debates 18 items and final reading of procurement law", "time": "1 цаг", "timeEn": "1 hour", "text": "УИХ-ын Төсвийн байнгын хорооны арванхоёрдугаар сарын 24-ний хуралдаан 09 цаг 55 минутад 30 гишүүний 16 нь оролцож, 53.3 хувийн ирцтэй эхэлж, нийт 18 асуудал хэлэлцэн шийдвэрлэсэн байна. Хуралдааныг Байнгын хорооны дарга Н.Наранбаатар даргалжээ.\n\nХуралдааны эхэнд гишүүн П.Сайнзориг нарын 28 гишүүний долоодугаар сарын 3-нд өргөн мэдүүлсэн Төрийн худалдан авах ажиллагааны тухай хуулийн шинэчилсэн найруулгын төслийн эцсийн хэлэлцүүлгийг хийлээ. Ажлын хэсгийн танилцуулгыг гишүүн Д.Үүрийнтуяа хийсэн байна.\n\nАжлын хэсэг арванхоёрдугаар сарын 22-нд хуралдаж, төслийн 20 дугаар зүйлийн зарим хэсгийг гүйцээн боловсруулах чиглэлийн дагуу зарчмын зөрүүтэй саналын томьёолол бэлтгэжээ. Санал хураалтаар холбогдох заалтыг хуралдаанд оролцсон гишүүдийн 52.6 хувь дэмжсэн байна.\n\nДараа нь уг төсөлтэй холбогдуулан боловсруулсан Авто зам, Барилга, Компани, Хог хаягдал, Хөрөнгө оруулалт, Шилэн данс зэрэг 16 хуулийн төслийн анхны хэлэлцүүлгийг хийлээ. Байнгын хорооны санал, дүгнэлтийг гишүүн Д.Үүрийнтуяа чуулганы нэгдсэн хуралдаанд танилцуулахаар тогтжээ.", "textEn": "Parliament's Budget Standing Committee met on December 24 at 09:55 with 16 of its 30 members present, a 53.3 percent quorum, and considered 18 items. The meeting was chaired by committee chair N. Naranbaatar.\n\nIt first held the final reading of the revised draft Law on Public Procurement, submitted on July 3 by MP P. Sainzorig and 28 other members. Working group head D. Uuriintuya presented the group's report.\n\nThe working group had met on December 22 and, following instructions to refine parts of Article 20 of the draft, prepared wording for points of principle disagreement. In the vote, 52.6 percent of members present supported the relevant provision.\n\nThe committee then held first readings of 16 related bills amending laws on roads, construction, companies, waste, investment and the glass account, among others. MP D. Uuriintuya will present the committee's opinion to the plenary session."}, {"id": 4, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016-03-16%20State%20Minister%20Addresses%20Mobile%20Phone%20Ceos%20Dhaka%20Biometric%20Sim%20Registration%20Meeting%20%28PID-0055381%29.jpg?width=760", "title": "Хүүхдийн аюулгүй байдлын 1,554 эрсдэлийн 44.4 хувь нь шийдэгдээгүй хэвээр байна", "titleEn": "44.4 percent of 1,554 reported child safety risks remain unresolved", "time": "2 цаг", "timeEn": "2 hours", "text": "Засгийн газрын арванхоёрдугаар сарын 23-ны ээлжит хуралдаанаар «Хүүхдийн төлөө — За бол заавал хийе» үндэсний хөдөлгөөний хэрэгжилтийг хэлэлцсэн талаар МОНЦАМЭ мэдээллээ. Иргэд, эцэг эхчүүдээс хүүхдийн аюулгүй байдалд заналхийлж буй 1,554 эрсдэлийн талаар мэдээлэл ирүүлжээ.\n\nГэвч шийдвэрлэлт 55.6 хувьтай байгаа бөгөөд нийт эрсдэлийн 44.4 хувь нь шийдэгдээгүй хэвээр байна. Иймд гудамж, тоглоомын талбай, ил цахилгаан утас, барилга байгууламж, сургууль, цэцэрлэг, дотуур байрны аюулгүй байдлыг хариуцсан байгууллага, албан тушаалтан бүрд эрсдэлийг арилгах үүрэг өгчээ.\n\nЕрөнхий сайд Н.Учрал хүүхдийн асуудал нь зөвхөн хүүхдийн байгууллага, нэг яамны ажил биш, Засгийн газрын гишүүд, бүх шатны Засаг дарга, төрийн байгууллагын удирдлага бүрийн үүрэг, хариуцлага гэдгийг онцолсон байна. Хөдөлгөөний хэрэгжилтэд хяналт тавихыг сайд Б.Бат-Эрдэнэд даалгажээ.\n\nМөн бага насны хүүхдийн цогц хөгжлийг дэмжих төлөвлөгөөг яаралтай боловсруулж танилцуулахыг Эрүүл мэнд, Боловсрол, Гэр бүл, хөдөлмөр, нийгмийн хамгааллын сайд нарт үүрэг болголоо. Хүүхдийн эрүүл мэндийн эрт илрүүлэгт 284,557 хүүхэд хамруулахаар төлөвлөснөөс гүйцэтгэл 91.5 хувьд хүрсэн бөгөөд үр дүнг ирэх долоо хоногийн хуралдаанд танилцуулна.", "textEn": "The cabinet's regular meeting on December 23 discussed implementation of the national movement 'For Children — If We Say Yes, We Must Do It', MONTSAME reported. Citizens and parents have submitted reports on 1,554 risks threatening children's safety.\n\nOnly 55.6 percent of them have been resolved, while 44.4 percent remain outstanding. Governors and officials responsible for streets, playgrounds, exposed electrical wires, buildings, schools, kindergartens and dormitories were each instructed to eliminate the risks in their areas.\n\nPrime Minister N. Uchral stressed that children's issues are not the job of a single agency or ministry, but the duty of every cabinet member, governor and head of a state body. Minister B. Bat-Erdene was tasked with monitoring implementation of the movement.\n\nThe health, education and family, labour and social protection ministers were also instructed to urgently draft a plan to support the comprehensive development of young children. Early health screening was planned for 284,557 children and has reached 91.5 percent completion; its results will be presented at next week's cabinet meeting."}, {"id": 5, "cat": "niigem", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Zud%202.JPG?width=760", "title": "Ихэнх нутгаар хүйтний эрч чангарч, зарим газар шөнөдөө -46 градус хүрнэ", "titleEn": "Cold intensifies across most regions, with night lows down to -46 degrees", "time": "3 цаг", "timeEn": "3 hours", "text": "Арванхоёрдугаар сарын 24-нөөс ихэнх нутгаар хүйтний эрч чангарахыг цаг уурын байгууллага анхааруулж байна. Урьдчилсан төлөвөөр 24-28-ны өдрүүдэд нутгийн өмнөд хагаст цас орж, цасан шуурга шуурах төлөвтэй байна.\n\nШөнөдөө Дархадын хотгор, Завхан, Заг, Байдраг голын эх, Идэр, Тэс голын хөндийгөөр -41-ээс -46 градус хүрч хүйтрэх бол бусад нутгаар ч температур эрс буурна. Өдөртөө ч хүйтэн хэвээр байх тул хол замд гарахдаа бэлтгэлээ сайтар хангахыг зөвлөж байна.\n\nСалхи ихэнх хугацаанд секундэд 5-10 метр байх бол 26, 27-нд говь, тал хээрийн нутгаар секундэд 12-14 метр хүрч ширүүсэх төлөвтэй байна. 25-ны өдөр Хөвсгөлийн баруун сумдын нутгаар цас орж, цасан шуурга шуурна гэж мэдээлжээ.\n\nИймээс малчид, тээвэрчид, хол замд зорчигчид цаг агаарын мэдээг тогтмол харж, дулаан хувцас, түлшний нөөцөө бэлдэх нь зүйтэй. Хүйтний эрч чангарах энэ өдрүүдэд бага насны хүүхэд, өндөр настнуудын эрүүл мэндэд онцгой анхаарахыг мөн сануулж байна.", "textEn": "Meteorologists warn that the cold will intensify across most of the country from December 24. The forecast for December 24-28 calls for snow and blizzards in the southern half of the country.\n\nAt night, temperatures in the Darkhad depression and the headwaters and valleys of the Zavkhan, Zag, Baidrag, Ider and Tes rivers are expected to fall to between -41 and -46 degrees, with sharp drops elsewhere as well. Daytime will also stay cold, so travellers are advised to prepare carefully before long journeys.\n\nWinds will mostly blow at 5-10 metres per second, strengthening to 12-14 metres per second in the Gobi and steppe areas on December 26 and 27. Snow and blizzards are also expected in the western soums of Khuvsgul on December 25.\n\nHerder households, drivers and long-distance travellers are urged to follow forecasts regularly and prepare warm clothing and fuel reserves. Special care for young children and the elderly is also advised during this cold spell."}, {"id": 6, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "title": "Санхүүгийн хэрэглэгчийн эрхийг хамгаалах төсөлд зээлдэгчийн төлбөрийн чадварыг заавал шалгах заалт орлоо", "titleEn": "Financial consumer bill would require lenders to check borrowers' repayment capacity", "time": "1 цаг", "timeEn": "1 hour", "text": "Чуулганы үдээс хойших хуралдаанаар Санхүүгийн хэрэглэгчийн эрхийг хамгаалах тухай хуулийн төслийн зарчмын зөрүүтэй зургаан саналаар санал хураалт явуулж, олонх тус тус дэмжсэн талаар УИХ мэдээллээ.\n\nТөслийн 25 дугаар зүйлд оруулсан нэмэлтээр зээлдүүлэгч гэрээ байгуулах, шинэчлэх, хугацаа сунгахаас өмнө зээлдэгчийн орлогыг баримтаар, бусад өр төлбөрийг зээлийн мэдээллийн сангаас шалгаж, төлбөрийн чадварын үнэлгээг баримтжуулан хадгалах үүрэгтэй болно. Нийт эргэн төлөлт нь тогтоосон хязгаараас хэтэрсэн тохиолдолд зээл олгохыг хориглоно.\n\nХэрэв зээлдүүлэгч энэ үүргээ биелүүлээгүй бол тухайн гэрээний хүү, алданги болон бусад шимтгэл шаардах эрхээ алдаж, зээлдэгч зөвхөн үндсэн төлбөрийн үлдэгдлийг хуваарийн дагуу төлөхөөр заажээ. Энэ саналыг гишүүдийн 64 хувь дэмжсэн байна.\n\nМөн өр барагдуулахдаа ажлын цагаас бусад үед дарамт учруулах, өрийн мэдээллийг гэр бүл, найз нөхдөд дамжуулах, олон нийтийн сүлжээнд ил болгохыг хориглох заалтууд орлоо. Төслийг эцэслэн батлах бэлтгэл хангуулахаар Эдийн засгийн байнгын хороонд шилжүүлжээ.", "textEn": "Parliament's afternoon sitting voted on six points of principle disagreement in the draft Law on Protecting the Rights of Financial Consumers, supporting each by a majority, parliament reported.\n\nAn addition to Article 25 would require lenders, before signing, renewing or extending a contract, to verify the borrower's income with documents and other debts through the credit database, and to keep a documented assessment of repayment capacity. Lending would be prohibited where total repayments exceed the set limit relative to income.\n\nIf a lender fails in this duty, it would lose the right to claim interest, penalties and other fees under that contract, and the borrower would repay only the remaining principal on schedule. Sixty-four percent of members supported this proposal.\n\nOther clauses would ban contacting borrowers outside working hours in a harassing way, passing debt information to family and friends, or disclosing debts on social networks. The bill was sent to the Economic Standing Committee to prepare it for final adoption."}, {"id": 7, "cat": "ediin-zasag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Autumn%20in%20Northern%20Mongolia%20%28153412%20-%20am%20oli2%2020240926%20lrg%29.jpg?width=760", "title": "ХААН Банк, Голомт, Юнител зэрэг байгууллага 2026 оны шилдэг аж ахуйн нэгжээр нэрлэгдлээ", "titleEn": "Khan Bank, Golomt and Unitel among companies named top enterprises of 2026", "time": "4 цаг", "timeEn": "4 hours", "text": "Оны төгсгөлд салбар бүрийн шилдэг аж ахуйн нэгжүүдийг тодруулах ёслолууд үргэлжилж байна. ХААН Банк «Оны онцлох аж ахуйн нэгж»-ээр 13 дахь жилдээ шалгарсан бол Голомт банк, Юнител групп, Сүү ХК зэрэг байгууллага 2026 оны шилдэг аж ахуйн нэгжээр нэрлэгдсэн байна.\n\n«Айсмарк» ХХК «Экологийн цэвэр бүтээгдэхүүн үйлдвэрлэгч Энтрепренёр»-оор шалгарсан нь хүнсний үйлдвэрлэлийн салбарын төлөөлөл боллоо. Ийнхүү банк санхүү, харилцаа холбоо, хүнс үйлдвэрлэлийн салбарын тэргүүлэгчид оны шилдгээр зэрэгцэн нэрлэгдэж байна.\n\nШалгаруулалтууд нь тухайн байгууллагын жилийн үйл ажиллагаа, зах зээл дэх байр суурь, нийгмийн хариуцлагын ажлыг үнэлэх уламжлалтай. Шагнал хүртсэн байгууллагууд ажилтнууд болон харилцагчдадаа талархал илэрхийлж, ирэх оны зорилтоо танилцуулжээ.\n\nОны шилдгүүдийг тодруулах арга хэмжээ нь бизнесийн орчны жилийн дүгнэлтийн нэг хэсэг бөгөөд ирэх өдрүүдэд салбар бүрийн оны шилдэг ажилтан, энтрепренёруудыг тодруулах ёслолууд үргэлжлэх юм.", "textEn": "Year-end ceremonies naming the best enterprises in each sector are continuing. Khan Bank was selected as a top enterprise for the 13th year, while Golomt Bank, Unitel Group and Suu JSC were also named among the best enterprises of 2026.\n\nIcermark LLC was named an entrepreneur for ecologically clean food production, representing the food manufacturing sector. Leaders from banking, telecommunications and food production thus stand side by side among this year's honorees.\n\nSuch selections traditionally assess a company's performance during the year, its market position and its social responsibility work. The awarded organisations thanked their staff and customers and presented their goals for the coming year.\n\nThe year-end awards are part of the business community's annual review, and ceremonies naming the year's best employees and entrepreneurs in each sector will continue in the coming days."}, {"id": 8, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/80-391-9014%20Kyiv%20Sofia%202%20RB%2024.jpg?width=760", "title": "Зул сарын гал зогсоох тохиролцоо хэрэгжиж эхэлсэн ч өмнөх довтолгоонд 16 хүн амиа алджээ", "titleEn": "Christmas truce begins between Russia and Ukraine after attacks kill at least 16", "time": "30 мин", "timeEn": "30 min", "text": "Орос, Украины хооронд тохиролцсон Зул сарын гал зогсоох эхний үе хэрэгжиж эхэлсэн талаар Ватиканы мэдээ мэдээллээ. 48 цагийн гал зогсоолт арванхоёрдугаар сарын 23-ны 22:01 цагаас эхэлсэн байна.\n\nГэвч гал зогсоолт эхлэхийн өмнөх цагуудад Оросын довтолгоо Украины хэд хэдэн хот, бүс нутгийг онилж, эхний мэдээгээр дор хаяж 16 хүн амиа алджээ. Киевт Олон улсын Улаан загалмайн хорооны төв байр ч өртсөн байна.\n\nТохиролцоонд цаашид дахин хоёр удаа гал зогсоохоор тусгажээ: арванхоёрдугаар сарын 30-наас нэгдүгээр сарын 1, мөн нэгдүгээр сарын 6-7-нд буюу Жулиан тооллоор Зул сарын баяр тэмдэглэх үеэр. Ромын Пап XIV Лео арванхоёрдугаар сарын 20-ны мөргөлийн үеэр талуудыг амлалтаа биелүүлэхийг уриалсан байна.\n\nПап энэ эвлэрэл нь эцсийн гал зогсоолт болон шударга, урт хугацааны энх тайванд хүрэх яриа хэлэлцээний зам болохыг хүсэж байгаагаа илэрхийлжээ. Гэсэн ч ажиглагчид эвлэрэл нь энх тайван биш, зөвхөн түр зогсолт гэдгийг онцолж байна.", "textEn": "The first phase of a Christmas truce agreed between Russia and Ukraine appears to be holding, Vatican News reported. The 48-hour ceasefire began at 22:01 on December 23, coinciding with Christmas celebrations.\n\nHowever, in the hours before it took effect, Russian attacks struck several Ukrainian cities and regions, killing at least 16 people according to initial reports. In Kyiv, the headquarters of the International Committee of the Red Cross was also hit.\n\nThe agreement provides for two further pauses: from December 30 to January 1 for the New Year, and from January 6 to 7, when Christmas is celebrated by churches following the Julian calendar. Pope Leo XIV, at the Angelus on December 20, urged both sides to honour their commitments.\n\nThe Pope said he prayed the truce would pave the way for a definitive ceasefire and dialogue leading to a just and lasting peace. Observers nevertheless stress that a truce is not peace, but only a pause in the fighting."}, {"id": 9, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Shore%20of%20the%20East%20River%20with%20Headquarters%20of%20the%20United%20Nations%2C%20New%20York%20City%2C%2020231005%201131%202224.jpg?width=760", "title": "Пап XIV Лео Зеленскийтэй утсаар ярьж, урт хугацааны энх тайвны төлөө уриаллаа", "titleEn": "Pope Leo XIV speaks with Zelenskyy and urges lasting peace", "time": "50 мин", "timeEn": "50 min", "text": "Ромын Пап XIV Лео арванхоёрдугаар сарын 23-нд Украины Ерөнхийлөгч Володимир Зеленскийтэй утсаар ярьсан талаар Гэгээн Ширээтийн хэвлэлийн алба мэдээллээ. Ярианы үеэр Украины ард түмэнтэй эв санаа нэг байгаагаа дахин илэрхийлж, шударга, урт хугацааны энх тайванд хүрэх яриа хэлэлцээг яаралтай өрнүүлэхийг онцолсон байна.\n\nХерсон мужийн Оросын эзэмшилд байгаа Олешки хотод явуулсан хүмүүнлэгийн ажиллагаанд талархал илэрхийлж, үүнтэй төстэй бусад нөхцөл байдал, иргэдийн зовлонг багасгах арга замыг хэлэлцжээ. Энэ ажиллагаа нь аравдугаар сард зуучлалаар хэрэгжиж, олон зуун иргэнийг нүүлгэн шилжүүлэх, тусламж хүргэх боломж олгосон юм.\n\nМөн саяхан хэрэгжсэн томоохон хоригдол солилцоонд сэтгэл хангалуун байгаагаа илэрхийлж, ийм алхам дахин хэрэгжихийг хүсжээ. Солилцоонд 3,000 хоригдол хамрагдсан нь одоогоор тохиролцсон хамгийн том дүн гэж мэдээлсэн байна.\n\nЯрианы төгсгөлд ойртож буй Зул сар, шинэ жилийн баярын үеэрх гал зогсоолтын талаар дурдаж, энэ нь эцсийн гал зогсоолт руу хөтлөх зам болохыг хүсэж байгаагаа Пап илэрхийлжээ. Зеленский Ерөнхийлөгч Оросын сүүлийн довтолгооны үр дагаврыг Папад танилцуулсан байна.", "textEn": "Pope Leo XIV spoke by telephone with Ukrainian President Volodymyr Zelenskyy on December 23, the Holy See Press Office said. He reaffirmed solidarity with the Ukrainian people and stressed the urgent need to promote dialogue for a just and lasting peace, especially as Christmas approaches.\n\nAppreciation was expressed for the humanitarian operation in Oleshky, a Russian-occupied town in Kherson region, and attention was given to similar situations and ways to ease the suffering of civilians. That operation, brokered in October, enabled aid deliveries and the evacuation of hundreds of civilians.\n\nSatisfaction was also expressed at the recent large-scale prisoner exchange, with hope that it can be repeated. The swap involved 3,000 prisoners, described as the largest agreed so far.\n\nIn conclusion, reference was made to the truce tied to the Christmas and New Year festivities, in the hope it will open the path to a definitive ceasefire. President Zelenskyy briefed the Pope on the aftermath of Russia's latest attacks."}, {"id": 10, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/El%20Capitolio%20Havana%20Cuba.jpg?width=760", "title": "Куба Зул сарын өмнө 709 хоригдолд ерөнхийлөгчийн өршөөл үзүүллээ", "titleEn": "Cuba grants Christmas pardons to 709 prisoners", "time": "2 цаг", "timeEn": "2 hours", "text": "Кубын засгийн газар Зул сарын баярын өмнө 709 хоригдолд ерөнхийлөгчийн өршөөл үзүүлэх шийдвэрээ Гэгээн Ширээтэд мэдэгдсэн талаар улсын хэвлэл мэдээлжээ. Шийдвэрийг арванхоёрдугаар сарын 15-ны орой улсын телевизийн гол мэдээгээр уншиж танилцуулсан байна.\n\nСуллагдах хүмүүсийг гэмт хэргийн шинж, шорон дахь биеэ авч явах байдал, эдэлсэн хугацаа болон эрүүл мэндийн байдлыг харгалзан сонгосон гэж төрийн хэвлэл мэдээлжээ. Гэхдээ суллах огноо болон ямар төрлийн хэрэг хамрахыг нарийвчлан дурдаагүй байна.\n\nЭрх чөлөөний төлөөх бүлгүүд улс төрийн шалтгаанаар хоригдсон зарим хүн суллагдсан гэж бүртгэж эхэлсэн байна. Энэ нь энэ онд хийгдэж буй гурав дахь удаагийн өршөөл бөгөөд Куба улс шашны баяр, Папын айлчлалын үеэр олон хүнийг өршөөдөг уламжлалтай.\n\nРомын Пап XIV Лео арванхоёрдугаар сарын 20-ны мөргөлийн үеэр Кубын шийдвэрийг талархан хүлээн авч, өөр улс орнууд ч ийм өршөөлийн санаачилгыг авч үзээсэй гэж хүссэн байна. Ватикан Кубад хоригдлуудыг суллах асуудалд олон арван жил зуучийн үүрэг гүйцэтгэж иржээ.", "textEn": "Cuba has issued presidential pardons for 709 convicts ahead of Christmas, a decision the government said it had communicated to Pope Leo XIV, state media reported. The announcement was read during the main television news broadcast on the evening of December 15.\n\nState media said those to be freed were selected based on the nature of their offences, their conduct in prison, the time already served and their health. The statement did not specify the timeline for the releases or the types of offences that would qualify.\n\nCivil rights groups began recording releases, including some people they said had been held for political reasons. This marks Cuba's third round of pardons this year, and the country has a history of granting mass pardons around religious holidays and papal visits.\n\nPope Leo XIV welcomed the decision at his December 20 Angelus and said he hoped other countries would consider similar clemency initiatives. The Vatican has mediated releases of prisoners in Cuba for decades."}, {"id": 11, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/European%20Parliament%20Library%20-%20Brussels%20Reading%20Room%209.jpg?width=760", "title": "Европын орнууд баярын гал зогсоолтыг нэгдүгээр сарын 8 хүртэл үргэлжлүүлэхийг уриаллаа", "titleEn": "European countries call for holiday ceasefire to run through January 8", "time": "3 цаг", "timeEn": "3 hours", "text": "Их Британи, Франц, Герман, Итали, Польш болон Европын Комисс, Европын Зөвлөл хамтарсан мэдэгдэл гаргаж, Орос, Украины хоорондох баярын гал зогсоолтыг тасралтгүй үргэлжлүүлэхийг уриалсан байна.\n\nМэдэгдэлд хуурай газар, агаар, далайд бүрэн бөгөөд тасралтгүй гал зогсоож, баярын бүх хугацааг хамруулахыг уриалж, үүнийг илүү байнгын энх тайван руу шилжих ховор боломж гэж үнэлжээ. Тэдний санал болгосон хугацаа нь арванхоёрдугаар сарын 24-нөөс нэгдүгээр сарын 8 хүртэл үргэлжлэх юм.\n\nЕрөнхийлөгч Зеленский ч гал зогсоолтыг Зул сараас нэгдүгээр сарын 7-ны Ортодокс Зул сар хүртэл сунгах санал гаргасан байна. Харин Оросын тал Украиныг тохиролцоог зөрчсөн гэж буруутгаж байгаа нь эвлэрлийн баталгаагүй байдлыг харуулж байна.\n\nГал зогсоолт эхлэхийн өмнөх довтолгоонд орон сууцны барилгууд болон Улаан загалмайн байр өртсөн тухай мэдээлсэн. Европын орнуудын уриалгад талууд хэрхэн хариулах нь ойрын өдрүүдэд тодорхой болно.", "textEn": "Britain, France, Germany, Italy and Poland, together with the European Commission and the European Council, issued a joint statement calling for the holiday ceasefire between Russia and Ukraine to be extended without interruption.\n\nThe statement called for a full and continuous ceasefire on land, in the sky and at sea spanning the whole holiday period, describing it as a unique opportunity to move towards a more permanent peace. Their proposed window runs from December 24 to January 8.\n\nPresident Zelenskyy also proposed extending the ceasefire from Christmas through Orthodox Christmas on January 7. Russia's accusation that Ukraine violated the agreement, however, underlines how fragile the truce remains.\n\nAttacks shortly before the ceasefire began were reported to have destroyed apartment buildings and struck Red Cross offices. How the two sides respond to the European call will become clear in the coming days."}, {"id": 12, "cat": "delhii", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Andes%20view%20from%20the%20road%20leading%20to%20the%20Maras%20salt%20mines%20-%20pools%20%286092099842%29.jpg?width=760", "title": "Украин дахин 700 орчим хоригдлоо солилцохоор ажиллаж байгаагаа мэдээллээ", "titleEn": "Ukraine says teams are working on bringing home another 700 prisoners", "time": "4 цаг", "timeEn": "4 hours", "text": "Украины Ерөнхийлөгч Володимир Зеленский Ромын Паптай утсаар ярьсны дараа АНУ-ын тусламжтайгаар хүрсэн хоригдол солилцооны тохиролцооны талаар мэдээлэл өгсөн байна. Хоёр талын багууд солилцооны жагсаалт дээр үргэлжлүүлэн ажиллаж байгаа аж.\n\nЗеленский Украин дахин 700 орчим дайны хоригдлоо эх оронд нь авчрахыг хүсэж байгаагаа илэрхийлсэн байна. Саяхан хэрэгжсэн солилцоо нь 3,000 хоригдлыг хамарсан нь одоогийн хамгийн том дүн гэж Паптай хийсэн ярианы үеэр мөн дурдагджээ.\n\nТэрээр мөн Оросын сүүлийн пуужин, нисгэгчгүй онгоцны довтолгооны үр дагаврыг Папад танилцуулсан байна. Довтолгоо нь эрчим хүч, усан хангамжийн дэд бүтэц зэрэг байгууламжийг онилсон гэж мэдээлжээ.\n\nХоригдол солилцоо болон хүмүүнлэгийн ажиллагаа нь дайн үргэлжилж байгаа ч хамтын ажиллагаа үр дүн өгч чадах цөөн чиглэлийн нэг хэвээр байна гэж Ватиканы тал онцолсон байна. Дараагийн солилцооны огноо хараахан зарлагдаагүй байна.", "textEn": "After his phone call with the Pope, Ukrainian President Volodymyr Zelenskyy gave details of prisoner exchange arrangements reached with the assistance of the United States. Teams on both sides are continuing to work on the exchange lists, he said.\n\nZelenskyy said Ukraine hoped to bring home another 700 prisoners of war. The recently completed exchange, involving 3,000 prisoners, was also mentioned in the conversation with the Pope as the largest agreed so far.\n\nHe also briefed the Pope on the aftermath of Russia's latest missile and drone attacks, which he said targeted energy and water infrastructure, among other sites, and noted that the missile threat remains ongoing.\n\nThe Vatican has noted that prisoner exchanges and humanitarian operations remain among the few areas where cooperation can still deliver results despite the war. No date has yet been announced for the next exchange."}, {"id": 13, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2025%20Skelton%20Gym%20Powerlifting%20Competition%20%289326219%29.jpg?width=760", "title": "Чөлөөт, сонгомол бөхийн улсын аварга Бөхийн өргөөнд эхэлж, шилдгүүд дэвжээнд гарлаа", "titleEn": "National freestyle and Greco-Roman wrestling championships begin in Ulaanbaatar", "time": "1 цаг", "timeEn": "1 hour", "text": "Чөлөөт болон сонгомол бөхийн 2027 оны улсын аварга шалгаруулах тэмцээн арванхоёрдугаар сарын 24-27-ны өдрүүдэд Монгол бөхийн өргөөнд үргэлжилж байна. Энэ тэмцээн нь «Лос Анжелес-2028» олимпын наадамд хүрэх замын эхлэл гэж МҮОНРТ онцолжээ.\n\nТэмцээнд 30 гаруй байгууллагын 300 орчим тамирчин оролцож, чөлөөт бөхийн 20, сонгомол бөхийн зургаан ангилалд өрсөлдөж байна. Эхний өдөр эрэгтэйчүүдийн 57, 61, 65 кг, эмэгтэйчүүдийн 53, 62, 76 кг-ын жингийн урьдчилсан болон шигшээ барилдаанууд болж, аваргуудаа тодруулна.\n\nЭмэгтэйчүүдийн 53 кг-д олимпын хүрэл медальт Б.Болортуяа, 62 кг-д дэлхийн аварга С.Цэрэнчимэд зэрэг шилдгүүд өрсөлдөж байгаа бол эрэгтэйчүүдийн жингүүдэд дэлхийн аваргын медальтнууд хүч сорьж байна.\n\nУлсын аваргад түрүүлсэн тамирчид шигшээ багт шууд багтаж, 2027 оны дэлхийн аваргад сорилгүй оролцох эрх авна. Тэмцээний үеэр допингийн зөрчил гаргасан тамирчны эрхийг шууд цуцалж, дараагийн тамирчинд шилжүүлэхээр заажээ. Барилдаануудыг MNB Спорт сувгаар шууд дамжуулж байна.", "textEn": "The 2027 national freestyle and Greco-Roman wrestling championships are running from December 24 to 27 at the Mongolian Wrestling Palace. The national broadcaster describes the event as the start of the road to the Los Angeles 2028 Olympics.\n\nAround 300 athletes from more than 30 organisations are competing in 20 freestyle and six Greco-Roman categories. On the first day, preliminary and final bouts were held in the men's 57, 61 and 65 kg and the women's 53, 62 and 76 kg classes.\n\nLeading names include Olympic bronze medallist B. Bolortuya in the women's 53 kg and world champion S. Tserenchimed in the 62 kg, while world championship medallists feature across the men's weights.\n\nWinners earn direct places in the national team and the right to compete at the 2027 world championships without trials. Any athlete committing a doping violation will lose their place to the next athlete. Bouts are being broadcast live on the MNB Sports channel."}, {"id": 14, "cat": "sport", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2016%20Invictus%20Games%20Powerlifting%20160509-D-HU462-023.jpg?width=760", "title": "2026 онд 225 тамирчин допингийн шинжилгээнд хамрагджээ", "titleEn": "225 athletes underwent doping tests in 2026", "time": "5 цаг", "timeEn": "5 hours", "text": "2026 онд улсын төсвийн санхүүжилтээр 225 тамирчин допингийн эсрэг үйл ажиллагаанд хамрагдсан байна. Үүнээс 45 нь тэмцээний үеийн болон тэмцээний бус үеийн сорьц бол 180 нь улс, аймаг, дүүргийн наадмуудаас авсан сорьц байжээ.\n\nҮндэсний их баяр наадмын тухай хуулийн дагуу 21 аймаг, гурван алслагдсан дүүргийн наадмын шөвгийн наймд шалгарсан 100 бөх, улсын наадмын 64 бөх, улсын харвааны 16 харваачаас шинжилгээ авсан байна.\n\nМонголын үндэсний допингийн эсрэг байгууллага сорьцуудыг БНСУ, Швейцар, Герман, Тайландын магадлан итгэмжлэгдсэн лабораториудад яаралтай горимоор шинжлүүлжээ. Байгууллага нь зөвхөн шинжилгээ авахаас гадна сургалт, судалгаа, зөвлөгөө мэдээллийг өргөн хүрээнд зохион байгуулдаг байна.\n\nЭнэ онд Дэлхийн допингийн эсрэг агентлагийн цахим сургалтад 38 спортын төрлийн 500 гаруй тамирчин хамрагджээ. Цэвэр спортын зарчмыг сахиулах энэ ажил нь олон улсын тэмцээнд оролцох тамирчдын хувьд зайлшгүй шаардлага хэвээр байна.", "textEn": "A total of 225 athletes were covered by anti-doping activities funded from the state budget in 2026. Of these, 45 were in-competition and out-of-competition samples, while the other 180 were samples taken at the national, provincial and district Naadam festivals.\n\nUnder the Law on the National Great Naadam, tests were taken from 100 wrestlers who reached the quarterfinal stage at the Naadam festivals of 21 provinces and three remote districts, 64 wrestlers from the national wrestling competition, and 16 archers from the national archery quarterfinals.\n\nThe Mongolian National Anti-Doping Organization had the samples analysed on an expedited basis at accredited laboratories in South Korea, Switzerland, Germany and Thailand. The organisation also runs training, research, advice and information activities on a wide scale.\n\nThis year, more than 500 athletes from 38 sports took part in the World Anti-Doping Agency's online training. Upholding clean sport remains an essential requirement for athletes competing internationally."}, {"id": 15, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Japan%20Mongolia%20Folk%20Museum%20mongolia%20exhibition%20ac%20%281%29.jpg?width=760", "title": "Маршал Ю.Цэдэнбалын 110 жилийн ойд зориулсан тусгай үзэсгэлэн Үндэсний музейд нээгдлээ", "titleEn": "Special exhibition marking Marshal Tsedenbal's 110th anniversary opens at National Museum", "time": "2 цаг", "timeEn": "2 hours", "text": "Төр, нийгэм, цэргийн нэрт зүтгэлтэн, Маршал Юмжаагийн Цэдэнбалын мэндэлсний 110 жилийн ойд зориулсан «Тусгаар тогтнол, хөгжил цэцэглэлтийн төлөө» тусгай үзэсгэлэн арванхоёрдугаар сарын 23-нд Монголын Үндэсний музейд нээлтээ хийлээ.\n\nҮзэсгэлэнг Үндэсний музей, Архивын ерөнхий газар болон холбогдох музей, архив, соёлын байгууллага, эрдэмтэн судлаачид хамтран зохион байгуулсан байна. Нээлтийн ёслолд УИХ-ын гишүүн С.Амарсайхан оролцож, Соёлын өвийн хэлтсийн дарга Б.Даваацэрэн үзэсгэлэнг нээж үг хэлжээ.\n\nҮзэсгэлэнд тухайн үеийн Монголын нийгэм, улс орны хөгжил, бүтээн байгуулалт, түүхэн үйл явдлыг харуулсан гэрэл зураг, архивын баримт, эд өлгийн зүйлс болон түүхэн эх сурвалжуудыг дэлгэн толилуулж байна.\n\nТүүхэн хүмүүсийн амьдрал, үйл ажиллагааг баримтаар харуулсан ийм үзэсгэлэн нь залуу үеийнхэнд түүхээ танин мэдэх боломж олгодог. Үзэсгэлэнгийн үргэлжлэх хугацаа болон үзэх цагийн талаарх мэдээллийг музейн цахим хуудаснаас авах боломжтой.", "textEn": "A special exhibition titled 'For Independence and Development', dedicated to the 110th anniversary of the birth of statesman and Marshal Yumjaagiin Tsedenbal, opened on December 23 at the National Museum of Mongolia.\n\nThe exhibition was organised jointly by the National Museum, the General Authority for Archives, and related museums, archives, cultural institutions and researchers. MP S. Amarsaikhan attended the opening, and B. Davaatseren, head of the Cultural Heritage Division of the ministry, delivered opening remarks.\n\nOn display are photographs, archival documents, artefacts and historical sources showing Mongolian society, national development, construction and historical events of that period.\n\nExhibitions presenting the lives of historical figures through documents give younger generations a chance to learn their history. Information on the exhibition's duration and visiting hours is available on the museum's website."}, {"id": 16, "cat": "soyol", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gorkhi-Terelj%20National%20Park%2C%20Mongolia%20%28149196365%29.jpg?width=760", "title": "Филармонийн «SNOW MELODY» шинэ жилийн концерт 11 дэх жилдээ, «Цөмөөхэй» балет тайзнаа гарна", "titleEn": "Philharmonic's Snow Melody New Year concert returns for 11th year, with The Nutcracker on stage", "time": "6 цаг", "timeEn": "6 hours", "text": "Улсын Филармонийн «SNOW MELODY 2027» шинэ жилийн баярын концерт арванхоёрдугаар сарын 26-нд 11 дэх жилдээ үзэгчдийн сонорт хүрнэ гэж МОНЦАМЭ мэдээллээ. Энэ концерт нь нийслэлийн шинэ жилийн уламжлалт арга хэмжээний нэг болсон юм.\n\nМөн өдөр Монголын балетын хөгжлийн сан П.И.Чайковскийн «Цөмөөхэй» балетыг Соёлын төв өргөөнд толилуулна. Баярын өдрүүдэд сонгодог урлагийн тоглолтууд гэр бүлээрээ үзэх сонголтыг нэмэгдүүлж байна.\n\nАрванхоёрдугаар сарын 26-нд мөн Монголын Сэтгүүлчдийн Нэгдсэн Эвлэлээс жил бүр зохион байгуулдаг хэвлэл мэдээллийн салбарын оны шилдгүүдийг тодруулах «Ган үзэг-2026» тэргүүн наадам Улаанбаатар зочид буудалд болно.\n\nШинэ жилийн баярын өдрүүдэд нийслэлд болон орон нутагт олон төрлийн соёл урлагийн арга хэмжээ төлөвлөгдсөн бөгөөд үзэгчид тасалбараа эртлэн авахыг зохион байгуулагчид зөвлөж байна.", "textEn": "The State Philharmonic's 'SNOW MELODY 2027' New Year concert will be presented on December 26 for the 11th consecutive year, MONTSAME reported. The concert has become one of the capital's traditional New Year events.\n\nOn the same day, the Mongolian Ballet Development Foundation will stage Tchaikovsky's ballet 'The Nutcracker' at the Central Cultural Palace. Classical performances over the holidays add to the choices for family audiences.\n\nAlso on December 26, the annual 'Gan Uzeg-2026' awards ceremony, organised by the Confederation of Mongolian Journalists to recognise outstanding achievements in the media sector, will take place at the Ulaanbaatar Hotel.\n\nMany cultural events are planned in the capital and the provinces over the New Year holidays, and organisers advise audiences to book tickets early."}, {"id": 17, "cat": "tech", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Circuit%20board%2C%201%2C%20Esbjerg.jpg?width=760", "title": "Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах хуулийн төслийн эцсийн хэлэлцүүлэг хийгдлээ", "titleEn": "Final reading held on bill regulating children's participation in social networks", "time": "1 цаг", "timeEn": "1 hour", "text": "Чуулганы нэгдсэн хуралдаанаар УИХ-ын гишүүн П.Наранбаяр нарын есөн гишүүний долоодугаар сарын 22-нд өргөн мэдүүлсэн Нийгмийн сүлжээнд хүүхдийн оролцоог зохицуулах тухай хуулийн төслийн эцсийн хэлэлцүүлгийг хийлээ.\n\nХүний хөгжил, нийгмийн бодлогын байнгын хорооны санал, дүгнэлтийг гишүүн С.Зулпхар танилцуулсан байна. Өмнөх хуралдаанаар хуралдаан даргалагчаас уг төсөлтэй хамт өргөн мэдүүлсэн хуулийн төслүүдийн талаар чиглэл өгсөн байжээ.\n\nТөсөл нь хүүхдийг цахим орчны эрсдэлээс хамгаалах, нийгмийн сүлжээний хэрэглээг насны онцлогт тохируулан зохицуулах зорилготой юм. Дэлхийн олон улс оронд хүүхдийн цахим аюулгүй байдлын зохицуулалт чангарч байгаа энэ үед Монгол Улс ч өөрийн хууль эрх зүйн орчныг бүрдүүлэхээр ажиллаж байна.\n\nЭцсийн хэлэлцүүлгийн дараа төслүүдийн санал хураалтыг үдээс хойших хуралдаанаар явуулахаар хойшлуулсан байна. Батлагдсан тохиолдолд хэрэгжилтийг хангах журам, хяналтын механизмыг холбогдох байгууллагууд боловсруулах юм.", "textEn": "The plenary session held the final reading of the draft law regulating children's participation in social networks, submitted on July 22 by MP P. Naranbayar and nine other members.\n\nMP S. Zulpkhar presented the opinion of the Standing Committee on Human Development and Social Policy. At a previous sitting, the chair had given directions concerning the accompanying bills submitted together with the draft.\n\nThe bill aims to protect children from online risks and to regulate social network use in line with children's ages. As many countries tighten rules on children's online safety, Mongolia is working to build its own legal framework in this area.\n\nVotes on the bills were postponed to the afternoon sitting after the final reading. If adopted, the relevant bodies will develop the implementation rules and control mechanisms."}, {"id": 18, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Landscape%20with%20Clouds%20%2823155936319%29%20%283%29.jpg?width=760", "title": "Нөмрөгийн дархан цаазат газарт зэрлэг амьтдад зориулан 3,000 боодол өвс байршуулжээ", "titleEn": "3,000 bales of hay placed for wildlife in Numrug Strictly Protected Area", "time": "3 цаг", "timeEn": "3 hours", "text": "Ой, хээрийн түймрийн улмаас өвс, тэжээлийн хомсдолд орсон зэрлэг амьтдад зориулан Нөмрөгийн дархан цаазат газарт биотехникийн арга хэмжээ хэрэгжүүлж байгаа талаар тус газрын захиргаа мэдээллээ.\n\nЗасгийн газрын 436 дугаар тогтоолын дагуу хэрэгжиж буй ажлын нэгдүгээр багцын тендерт шалгарсан «Барс-тал» ХХК өвсийг Өлзийт, Мэлхийт болон Ар сумын хоолойн урд хэсэгт хүргэж, тараан байрлуулах ажлыг гүйцэтгэж байна.\n\nАрванхоёрдугаар сарын 19-ний байдлаар 8,360 боодол өвс тээвэрлэн хүргэж, 3,000 боодол өвсийг тараан байршуулсан бол хоёрдугаар багцын өвс тээвэрлэлтийн ажил үргэлжилж байна.\n\nӨвөлжилт хүндэрч болзошгүй энэ үед зэрлэг амьтдыг тэжээлээр хангах нь тэдний амьдрах чадварыг дэмжих чухал арга хэмжээ юм. Биотехникийн арга хэмжээг өвлийн турш үргэлжлүүлэн хэрэгжүүлэхээр төлөвлөжээ.", "textEn": "Biotechnical measures are being carried out in the Numrug Strictly Protected Area for wild animals left short of forage by forest and steppe fires, the protected area's administration reported.\n\nUnder Government Resolution No. 436, the company Bars-Tal LLC, winner of the first package tender, is delivering and distributing hay in the Ulziit and Melkhiit areas and south of the Ar Sumyn Khooloi.\n\nAs of December 19, 8,360 bales of hay had been transported in and 3,000 bales distributed, while transport work for the second package is continuing.\n\nProviding forage for wild animals at a time when winter conditions may worsen is an important measure to support their survival. The biotechnical measures are planned to continue throughout the winter.", "region": "dornod"}, {"id": 19, "cat": "oron-nutag", "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Autumn%20in%20Northern%20Mongolia%20%28153412%20-%20am%20oli2%2020240926%20lrg%29.jpg?width=760", "title": "Өвөрхангайд энэ онд 80 тэмцээнд 17,805 тамирчин оролцож, шилдгүүдээ тодрууллаа", "titleEn": "Uvurkhangai honours its best after 17,805 athletes compete in 80 events this year", "time": "5 цаг", "timeEn": "5 hours", "text": "Өвөрхангай аймгийн Биеийн тамир, спортын газар 2026 онд амжилт гаргасан шилдгүүдээ тодруулж, «Алтан соёмбо» гардуулсан талаар МОНЦАМЭ мэдээллээ. Ёслолыг Арвайхээр хотноо зохион байгуулсан байна.\n\nЭнэ онд аймаг, бүс, улсын хэмжээний 80 удаагийн тэмцээн зохион байгуулж, 17,805 тамирчин ур чадвараа сорин өрсөлджээ. Өсвөр үеийн улсын аваргын 43 тэмцээнд 819 тамирчин оролцож 165 медаль хүртсэн бол насанд хүрэгчид, залуучууд, ахмадын 26 тэмцээнээс 81 медаль хүртсэн байна.\n\nОлон улсын 30 тэмцээнд 76 тамирчин оролцож 39 медаль хүртсэн бол үндэсний спортын өвөл, зуны наадамд 95 тамирчин оролцож, өвлийн наадамд тэргүүн байр, зуны наадамд гуравдугаар байр эзэлжээ.\n\nАймгийн удирдлагууд шагнал гардуулахдаа тамирчдын амжилт нь өдөр тутмын бэлтгэл, тэсвэр хатуужил болон дасгалжуулагчдын хөдөлмөрийн үр дүн болохыг онцолж, цаашдын тэмцээнүүдэд нь амжилт хүслээ.", "textEn": "Uvurkhangai province's Physical Culture and Sports Department has honoured its best performers of 2026 with Golden Soyombo awards, MONTSAME reported from Arvaikheer.\n\nThis year, 80 competitions at provincial, regional and national level were organised, with 17,805 athletes taking part. In 43 youth national championships, 819 athletes from the province won 165 medals, while 81 medals came from 26 championships for adults, youth and veterans.\n\nAt 30 international competitions, 76 athletes won 39 medals, and at the national winter and summer sports games, 95 athletes took first place in the winter games and third place in the summer games.\n\nPresenting the awards, provincial leaders noted that athletes' success is the result of daily training, endurance and coaches' work, and wished them further success in upcoming competitions.", "region": "uvurkhangai"}];

const RATES = {"date": "2026-12-25", "items": [{"code": "USD", "mnt": 3627.61, "chg": 1}, {"code": "EUR", "mnt": 3877.01, "chg": 1}, {"code": "JPY", "mnt": 22.4, "chg": -1}, {"code": "CNY", "mnt": 542.97, "chg": 1}, {"code": "KRW", "mnt": 2.71, "chg": -1}, {"code": "RUB", "mnt": 44.22, "chg": 1}, {"code": "GBP", "mnt": 4633.18, "chg": 1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -31,
    "code": 0
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 6,
    "code": 51
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -1,
    "code": 2
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -4,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -1,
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
