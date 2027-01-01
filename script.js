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

// ===== Бодит мэдээнүүд (2027-01-02) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"cat": "niigem", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%284843863161%29.jpg?width=1000", "text": "2027 оны нэгдүгээр сарын 1-нээс иргэд, аж ахуйн нэгжүүдэд шууд хамаарах хэд хэдэн хууль, шийдвэр хэрэгжиж эхэллээ. Хөдөлмөрийн хөлсний доод хэмжээ 792 мянган төгрөгөөс 26.3 хувиар нэмэгдэж сард 1 сая төгрөг, нэг цагт 5,952.3 төгрөг болсон нь тэдгээрийн хамгийн өргөн хүрээтэй нь юм.\n\nНийгмийн даатгалын сангаас олгодог тэтгэвэр 10 хувиар нэмэгдэж, нийт 562 мянган ахмад настан хамрагдаж байна. Хөгжлийн бэрхшээлтэй иргэдийн тэтгэвэр, тэтгэмж болон ахмад настны халамжийн тэтгэвэр тус бүр 600 мянган төгрөг болж, асаргааны тэтгэмж 370 мянга, хүнд хэлбэрийн хөгжлийн бэрхшээлтэй хүүхдээ асарч буй иргэний тэтгэмж 524 мянган төгрөг болжээ.\n\nМөн 2026 оны зургаадугаар сард баталсан татварын багц хуулийн өөрчлөлтүүд хэрэгжиж, чихэртэй ундаанд онцгой албан татвар ногдуулж эхэллээ. Шинэ зохицуулалтууд нь бага, дунд орлоготой өрхийн ачааллыг бууруулах, нийгмийн хамгааллыг бэхжүүлэх зорилготой гэж танилцуулагдсан.\n\nЭдгээр өөрчлөлт нь оны эхний өдрөөс цалин, тэтгэвэр, тэтгэмжийн бодит олголтод тусч эхлэх бөгөөд иргэд нэгдүгээр сарын олголтоо авахдаа шинэ дүнгээр тооцогдсон эсэхийг нягтлах боломжтой.", "textEn": "Several laws and decisions directly affecting citizens and businesses took effect in Mongolia on 1 January 2027. The widest-reaching is the minimum wage, which rose by 26.3 percent from 792,000 tugriks to 1 million tugriks a month, or 5,952.3 tugriks an hour.\n\nPensions paid from the social insurance fund rose by 10 percent, covering 562,000 older people in total. Pensions and benefits for people with disabilities and welfare pensions for older people both reached 600,000 tugriks, while the caregiver allowance became 370,000 tugriks and the allowance for parents caring for a child with a severe disability became 524,000 tugriks.\n\nChanges from the tax package adopted in June 2026 also entered into force, and an excise tax on sugary drinks began to apply. The new rules were presented as a way to ease the burden on low- and middle-income households and to strengthen social protection.\n\nThe changes will show up in real payments of wages, pensions and benefits from the first days of the year, and recipients can check whether their January payments were calculated at the new amounts.", "time": "25 мин", "timeEn": "25 min", "title": "Шинэ онтой хамт шинэ хуулиуд хэрэгжиж эхэллээ: хөдөлмөрийн хөлсний доод хэмжээ 1 сая төгрөг боллоо", "titleEn": "New laws take effect with the new year as the minimum wage reaches 1 million tugriks"}, {"cat": "uls-tor", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%284843863161%29.jpg?width=760", "text": "Монгол Улсын Ерөнхийлөгчийн эрт сонгууль 2027 оны хоёрдугаар сарын 25-нд товлогдсон бөгөөд улс төрийн намууд нэр дэвшигчээ тодруулах ажилдаа ороод байна. Сонгуулийн бэлтгэл шинэ оны эхний өдрүүдээс эрчимжиж, намуудын дотоод сонголт олон нийтийн анхаарлын төвд орлоо.\n\nЭнэ хооронд Засгийн газар тэтгэврийн нэмэгдэл зэрэг нийгмийн бодлогын шийдвэрүүдээ хэрэгжүүлж эхэлсэн нь сонгуулийн өмнөх уур амьсгалд ч нөлөөлөх төлөвтэй байна. Парламент өнгөрсөн оны сүүлчээр нийгмийн халамжийн шинэчилсэн хуулийг баталж, 2027 онд энэ салбарт 2.8 их наяд төгрөг зарцуулахаар төсөвт тусгасан юм.\n\nНэр дэвшигчид албан ёсоор тодорч, сонгуулийн байгууллагад бүртгүүлсний дараа сурталчилгааны албан ёсны хугацаа эхэлнэ. Иргэдийн хувьд нэр дэвшигчдийн мөрийн хөтөлбөр, ялангуяа үнэ, орлогын талаарх байр суурийг харьцуулан судлах цаг гарч байна.\n\nСонгуулийн товыг албан ёсны эх сурвалжууд баталсан бөгөөд бэлтгэл ажлын явцыг сонгуулийн байгууллага шат дараатай мэдээлэх юм.", "textEn": "Mongolia's early presidential election is scheduled for 25 February 2027, and political parties are moving to choose their candidates. Election preparations are gathering pace in the first days of the new year, and the parties' internal selections have become a focus of public attention.\n\nIn the meantime, the government has begun implementing social policy decisions such as the pension increase, which is also likely to shape the mood ahead of the vote. In late December Parliament adopted a renewed Social Welfare Law, with 2.8 trillion tugriks budgeted for social welfare in 2027.\n\nOnce candidates are formally chosen and registered with the election authority, the official campaign period will begin. For voters, there is time to compare the candidates' programmes, especially their positions on prices and incomes.\n\nThe election date has been confirmed by official sources, and the election authority is expected to report on preparations step by step.", "time": "40 мин", "timeEn": "40 min", "title": "Ерөнхийлөгчийн эрт сонгууль хоёрдугаар сарын 25-нд болно, намууд нэр дэвшигчээ тодруулж байна", "titleEn": "Early presidential election set for 25 February as parties choose their candidates"}, {"cat": "ediin-zasag", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Frozen%20Capital%20%2846042776311%29.jpg?width=760", "text": "2027 оны эхнээс татварын багц хуулийн өөрчлөлтүүд хэрэгжиж, хувь хүн болон аж ахуйн нэгжийн татварын ачаалалд мэдэгдэхүйц өөрчлөлт орлоо. Хувь хүний орлогын албан татварт жилийн орлогын эхний 9.504 сая төгрөг буюу сарын 792 мянган төгрөгтэй тэнцэх хэсэгт 0 хувийн татвар ногдуулахаар болсон байна.\n\nНэмэгдсэн өртгийн албан татвар төлөгчөөр заавал бүртгүүлэх борлуулалтын орлогын босго 50 сая төгрөгөөс 400 сая төгрөг болж нэмэгдсэн нь жижиг бизнес эрхлэгчдэд шууд хамаарах өөрчлөлт юм. Ингэснээр олон жижиг аж ахуйн нэгж НӨАТ суутган төлөгчийн бүртгэлээс чөлөөлөгдөх боломжтой боллоо.\n\nАжилгүйдлийн тэтгэмж тооцох аргачлал ч шинэчлэгдэж, өмнөх есөн сарын бус, шимтгэл төлсөн сүүлийн 12 сарын дараалсан цалингийн дунджаар тооцдог болсон. Тэтгэмжийн хэмжээ шимтгэл төлсөн хугацаанаас хамаарч дундаж цалингийн 50-70 хувь байх юм.\n\nЭдгээр өөрчлөлтийг бага орлоготой иргэд болон жижиг бизнесийн үйл ажиллагааг дэмжих алхам гэж танилцуулж байгаа бөгөөд хэрэгжилтийг татварын байгууллага хангах юм.", "textEn": "Changes from the tax package took effect at the start of 2027, bringing noticeable changes to the tax burden on individuals and businesses. Under the personal income tax changes, the first 9.504 million tugriks of annual income, equivalent to 792,000 tugriks a month, is now taxed at zero percent.\n\nThe sales threshold for mandatory registration as a VAT payer rose from 50 million tugriks to 400 million tugriks, a change that directly affects small businesses. Many small enterprises will now be able to stay outside the VAT withholding registration system.\n\nThe method for calculating unemployment benefits was also updated: benefits are now based on the average salary over the last 12 consecutive months of contributions, rather than the previous nine months. The benefit will equal 50 to 70 percent of the average salary, depending on the contribution record.\n\nThe changes were presented as support for low-income citizens and small businesses, and the tax authority is responsible for implementing them.", "time": "35 мин", "timeEn": "35 min", "title": "Татварын шинэ зохицуулалт: НӨАТ-ын босго 400 сая төгрөг болж, бага орлогын татвар тэглэгдлээ", "titleEn": "New tax rules: VAT threshold rises to 400 million tugriks and low incomes are taxed at zero percent"}, {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Medicines%202.jpg?width=760", "text": "2027 оны улсын төсвийн хүрээнд хөнгөлөлттэй эмийн жагсаалтыг шинэчилснээр зарим бүлгийн иргэд түгээмэл хэрэглэдэг эмээ үнэ төлбөргүй авах боломжтой боллоо. Эрүүл мэндийн анхан шатны байгууллагын эмчийн хяналтад байгаа, тэтгэврээс өөр орлогогүй ахмад настан, хүүхэд, хөгжлийн бэрхшээлтэй иргэн, нийгмийн халамжийн дэмжлэг зайлшгүй шаардлагатай өрхийн гишүүн болон хүүхдээ асарч буй эцэг эх үүнд хамрагдана.\n\nҮнэ төлбөргүй олгох эмэнд зүрх судас, чихрийн шижин болон даралтын эмүүд багтаж байна. Эдгээр нь ахмад настан, архаг өвчтэй иргэдийн сар бүр тогтмол хэрэглэдэг, зардал нь өрхийн төсөвт мэдэгдэхүйц дарамт болдог эмүүд юм.\n\nИргэд өөрийн харьяа өрхийн эмнэлэг, анхан шатны байгууллагадаа хандаж, хяналтад байгаа эсэхээ нягтлан, жороо бичүүлэх боломжтой. Жагсаалтад орсон эмийн нэр, олгох нөхцөлийн дэлгэрэнгүйг эрүүл мэндийн байгууллагууд мэдээлэх юм.\n\nШинэ зохицуулалт нь тэтгэврийн нэмэгдэл, халамжийн тэтгэмжийн өсөлттэй хамт хэрэгжиж байгаа нийгмийн хамгааллын багц арга хэмжээний нэг хэсэг гэж танилцуулагдлаа.", "textEn": "Under the updated list of discounted medicines adopted as part of the 2027 state budget, some groups of citizens can now receive commonly used medicines free of charge. Those covered include older people whose only income is a pension, children, people with disabilities, members of households that need social welfare support, and parents caring for children, provided they are under the care of a primary health care doctor.\n\nThe free medicines include drugs for heart and cardiovascular conditions, diabetes and blood pressure. These are medicines that older people and people with chronic conditions use regularly every month, and whose cost has been a noticeable burden on household budgets.\n\nCitizens can contact their family clinic or primary care provider to confirm that they are registered for follow-up care and to have a prescription issued. Health institutions are expected to publish the detailed list of medicines and the conditions for receiving them.\n\nThe new rule was presented as part of a package of social protection measures taking effect together with the pension increase and higher welfare benefits.", "time": "50 мин", "timeEn": "50 min", "title": "Хөнгөлөлттэй эмийн жагсаалт шинэчлэгдэж, зүрх, чихрийн шижин, даралтын эмийг үнэ төлбөргүй олгоно", "titleEn": "Discounted medicine list updated as heart, diabetes and blood-pressure drugs become free for eligible groups"}, {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/20250101%20Winter%20in%20Mongolia23.jpg?width=760", "text": "Цаг уур, орчны шинжилгээний газрын мэдээллээр 2027 оны нэгдүгээр сарын эхний өдрүүдэд хүйтний эрч чангарсан хэвээр байна. Улаанбаатар хот орчмоор шөнөдөө Яармаг, Сонгины орчмоор 26-28 хэм, бусад хэсгээр 23-25 хэм хүйтэн, өдөртөө 9-11 хэм хүйтэн байх төлөвтэй байна.\n\nНэгдүгээр сарын 1-5-нд Хангай, Хэнтийн уулархаг нутгаар ялимгүй цас орж, явган шуурга шуурна. Харин 2-6-ныг хүртэлх төлөвөөр 2-нд Төв аймгийн зүүн хойд, Хэнтийн баруун хойд, Дорнодын зарим сумдын нутгаар, 3, 4-нд Хөвсгөл, Завхан, Архангай, Өвөрхангай зэрэг аймгийн зарим нутгаар 0.0-1.0 мм цас орж, явган шуурга шуурч болзошгүй байна.\n\nШөнөдөө Дархадын хотгор, Завхан, Заг, Байдраг голын эх, Идэр, Тэс голын хөндийгөөр 37-42 хэм хүрч хүйтрэх бол говийн бүс нутгийн өмнөд хэсгээр 14-19 хэм хүйтэн байх нь харьцангуй дулаан байх төлөвтэй.\n\nМалчид, иргэд, тээвэрчид хол замд гарахдаа цаг агаарын мэдээг урьдчилан нягталж, дулаан хувцас, түлшний нөөцөө хангахыг анхааруулж байна.", "textEn": "According to the meteorological agency, the cold spell continues in the first days of January 2027. Around Ulaanbaatar, night temperatures are expected to reach minus 26 to 28 degrees near Yarmag and Songino and minus 23 to 25 degrees elsewhere, with daytime temperatures of minus 9 to 11 degrees.\n\nOn 1-5 January, light snow and ground blizzards are expected in the Khangai and Khentii mountain areas. For 2-6 January, snow of 0.0 to 1.0 millimetres is forecast on the 2nd in the northeast of Tuv aimag, the northwest of Khentii and some soums of Dornod, and on the 3rd and 4th in parts of Khuvsgul, Zavkhan, Arkhangai and Uvurkhangai, with possible ground blizzards.\n\nAt night, temperatures may fall to minus 37 to 42 degrees in the Darkhad depression and along the Zavkhan, Zag, Baidrag, Ider and Tes river valleys, while the southern Gobi will be relatively milder at minus 14 to 19 degrees.\n\nHerders, residents and drivers planning long journeys are advised to check the forecast in advance and to prepare warm clothing and enough fuel.", "time": "1 цаг", "timeEn": "1 hour", "title": "Цаг агаар: Улаанбаатарт шөнөдөө 25 хэм хүрч хүйтэрч, нэгдүгээр сарын 2-6-нд нутгийн зарим хэсгээр цас орно", "titleEn": "Weather: Night frost reaches minus 25 in Ulaanbaatar as snow is forecast in places on 2-6 January"}, {"cat": "ediin-zasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%20-%20Shaft%201%202%20and%205.JPG?width=760", "text": "Улсын Их Хурлаас 2024 оны зургаадугаар сарын 5-нд баталсан Онцгой албан татварын тухай хуульд нэмэлт оруулах тухай хууль 2027 оны нэгдүгээр сарын 1-нээс мөрдөгдөж, чихэртэй ундаанд онцгой албан татвар ногдуулж эхэллээ.\n\nЭнэ төрлийн татварыг олон улсад хүн амын сахарын хэрэглээг бууруулах, эрүүл мэндийг хамгаалах хэрэгсэл болгон ашигладаг. Чихэртэй ундааны хэт хэрэглээ нь таргалалт, чихрийн шижин зэрэг өвчний эрсдэлийг нэмэгдүүлдэг болохыг эрүүл мэндийн байгууллагууд тогтмол анхааруулдаг.\n\nТатвар хэрэгжиж эхэлснээр импортлогч, үйлдвэрлэгч аж ахуйн нэгжүүд бүтээгдэхүүнийхээ үнэ, шошгын мэдээлэлд шинэ зохицуулалтыг тусгах шаардлагатай болж байна. Харин дэлгүүр, худалдааны газруудад үнийн өөрчлөлт шат дараатай нөлөөлөх төлөвтэй.\n\nХууль батлагдсанаасаа хойш хэрэгжих хүртэл хугацаа өгсөн нь зах зээлд бэлтгэл хангах боломж олгосон гэж танилцуулагдсан бөгөөд цаашид хэрэглээ, үнийн өөрчлөлтийг холбогдох байгууллагууд ажиглах юм.", "textEn": "An amendment to the Law on Excise Tax, passed by Parliament on 5 June 2024, took effect on 1 January 2027, introducing an excise tax on sugary drinks.\n\nTaxes of this kind are used internationally as a tool to reduce sugar consumption and protect public health. Health organisations regularly warn that excessive consumption of sugary drinks raises the risk of obesity, diabetes and other conditions.\n\nWith the tax now in force, importers and producers need to reflect the new rules in their product prices and labelling. Price changes in shops and retail outlets are expected to appear gradually.\n\nThe period between the law's adoption and its entry into force was presented as time for the market to prepare, and the relevant authorities are expected to monitor consumption and price changes from here on.", "time": "1 цаг 10 мин", "timeEn": "1 hour 10 min", "title": "Чихэртэй ундаанд онцгой албан татвар ногдуулж эхэллээ", "titleEn": "Excise tax on sugary drinks begins to apply"}, {"cat": "delhii", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2004-11-22%20Tehran-Nord.jpg?width=760", "text": "Ираны Гадаад хэргийн яам ирэх долоо хоногийн эхээр Саудын Араб, Египет, Турк, Катар, Пакистан зэрэг улсын гадаад хэргийн сайд нарыг Тегеранд хүлээн авч, бүс нутгийн аюулгүй байдлын асуудлыг хэлэлцэхээ мэдэгдлээ гэж Al Jazeera мэдээллээ.\n\nИраны Гадаад хэргийн сайд Аббас Арагчи улс нь дайнд урьдынхаасаа илүү бэлэн байгаа бөгөөд шинэ халдлага гарвал бүс нутаг бүхэлдээ хохирно гэж анхааруулсан. Харин АНУ-ын Ерөнхийлөгч Дональд Трамп шинэ цохилтын талаар шийдвэр хараахан гараагүй гэж мэдэгдсэн байна.\n\nУулзалт нь бүс нутгийн гол тоглогчдыг нэг ширээний ард суулгаж, хурцадмал байдлыг бууруулах суваг нээх оролдлого гэж ажиглагчид үзэж байна. Талуудын байр суурь эрс зөрүүтэй хэвээр байгаа ч яриа хэлэлцээний суваг нээлттэй байх нь өөрөө чухал алхамд тооцогдож байна.\n\nУулзалтын тодорхой өдөр, хэлэлцэх асуудлын жагсаалтыг талууд удахгүй зарлах төлөвтэй бөгөөд үр дүнг олон улсын хэвлэлүүд анхааралтай ажиглах юм.", "textEn": "Iran's Foreign Ministry said it will host the foreign ministers of Saudi Arabia, Egypt, Turkey, Qatar and Pakistan in Tehran early next week to discuss regional security, Al Jazeera reported.\n\nForeign Minister Abbas Araqchi said Iran was ready for war, more ready than ever before, warning that any new attack would threaten the whole region. US President Donald Trump, for his part, said no decision had yet been made on new strikes.\n\nObservers see the meeting as an attempt to bring the region's main players to one table and open a channel for reducing tensions. The sides' positions remain far apart, but keeping a channel of dialogue open is itself considered an important step.\n\nThe exact date of the meeting and its agenda are expected to be announced soon, and international media will be watching the outcome closely.", "time": "45 мин", "timeEn": "45 min", "title": "Иран бүс нутгийн гадаад хэргийн сайд нарыг Тегеранд урьж, хурцадмал байдлыг хэлэлцэнэ", "titleEn": "Iran invites regional foreign ministers to Tehran as tensions rise"}, {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/National-Capitol-and-classic-cars-in-Havana-Cuba-225-031-061A.jpg?width=760", "text": "АНУ Хавана дахь тэнгисийн цэргийн байгууламжид цохилт өгсний дараа Кубын тал яриа хэлэлцээ хийх боломжтой гэсэн дохио өгч эхэллээ. Кубын хуучин удирдагч, 95 настай Рауль Кастро төрийн телевизээр уншсан шинэ жилийн илгээлтдээ улс нь «бүх саад бэрхшээлийг давна» гэж мэдэгдсэн нь цохилтын дараах түүний анхны байр суурь байлаа.\n\nРомын пап АНУ, Куба хоёр яаралтай хэлэлцээ хийж, Кубын бүрэн эрхт байдлыг хүндэтгэхийг уриалсан. Мөн Кубын тал АНУ-ын цохилтын дараа баривчлагдсан сөрөг хүчний идэвхтнийг суллаж, гэрийн хорионд оруулсан тухай мэдээллээ.\n\nГэсэн хэдий ч АНУ-ын тагнуулын үнэлгээгээр Трамп Ерөнхийлөгчийн дурдсан пуужингийн хөтөлбөрийг Куба боловсруулж байгаа гэх нотолгоо олдоогүй гэж Reuters мэдээлсэн нь нөхцөл байдлыг улам ээдрээтэй болгож байна. Хавана хотод зэвсэгт цэргийн техник, цэргүүд стратегийн цэгүүдэд байрласан нь ажиглагджээ.\n\nТалуудын дараагийн алхам бүс нутгийн тогтвортой байдалд шууд нөлөөлөх тул олон улсын хамтын нийгэмлэг хэлэлцээний замыг дэмжиж байна.", "textEn": "After a US strike on a naval facility in Havana, Cuba has begun signalling a potential for dialogue. Former leader Raul Castro, 95, said in a New Year's message read on state television that his country would 'overcome all obstacles' — his first comments since the strike, the BBC reported.\n\nThe Pope called for urgent US-Cuba talks and respect for Cuban sovereignty. Cuba also released an opposition activist detained after the US strike, placing him under house arrest instead.\n\nHowever, Reuters reported that US intelligence assessments have not found evidence of the missile programme in Cuba cited by President Trump, complicating the picture further. Armed military vehicles and soldiers were separately seen posted at strategic points across Havana.\n\nBecause the sides' next steps will directly affect regional stability, the international community is backing the path of talks.", "time": "55 мин", "timeEn": "55 min", "title": "АНУ-ын цохилтын дараа Куба яриа хэлэлцээний дохио өгч, Ромын пап хэлэлцээ хийхийг уриаллаа", "titleEn": "Cuba signals openness to dialogue after US strike as the Pope urges talks"}, {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Boulevard%20du%2030%20juin%2C%20Kinshasa.jpg?width=760", "text": "Бүгд Найрамдах Ардчилсан Конго Улсын засгийн газар болон зэвсэгт бүлэглэлүүд тус улсын зүүн хэсэгт хүмүүнлэгийн тусламж хүргэх, Эболагийн дэгдэлттэй тэмцэх боломж олгохын тулд нэг сарын хугацаатай гал зогсоох тохиролцоонд хүрлээ.\n\nХойд Киву, Өмнөд Киву мужуудад үргэлжилж буй мөргөлдөөн олон мянган иргэнийг орон гэрээ орхиход хүргэсэн бөгөөд тусламжийн байгууллагууд тэдэнд хүрч ажиллахад хүндрэлтэй байсаар ирсэн. Гал зогсоох хугацаа нь тусламжийн цуваа аюулгүй нэвтрэх, эмнэлгийн багууд ажиллах боломжийг нээх зорилготой.\n\nТалууд өмнө нь байгуулсан түр эвлэрлүүд удаа дараа зөрчигдөж байсан тул энэ удаагийн тохиролцооны хэрэгжилтийг олон улсын ажиглагчид анхааралтай хянах юм. Тогтвортой байдал хангагдах эсэх нь ирэх өдрүүдийн нөхцөлөөс хамаарна.\n\nХүмүүнлэгийн байгууллагууд гал зогсоох хугацааг үр дүнтэй ашиглахын тулд бэлтгэлээ базааж, хамгийн их хэрэгцээтэй бүсүүд рүү тусламж хүргэх хуваарь гаргажээ.", "textEn": "The government of the Democratic Republic of the Congo and rebel groups have agreed to a one-month ceasefire in the east of the country to allow humanitarian aid deliveries and work against an Ebola outbreak.\n\nFighting in North Kivu and South Kivu provinces has forced many thousands of people from their homes, and aid agencies have struggled to reach them. The pause is intended to let aid convoys pass safely and medical teams do their work.\n\nPrevious truces between the sides have repeatedly broken down, so international observers will monitor the implementation of this agreement closely. Whether stability holds will depend on conditions in the coming days.\n\nHumanitarian organisations are preparing to make effective use of the pause and have drawn up schedules to deliver aid to the areas in greatest need.", "time": "1 цаг 20 мин", "timeEn": "1 hour 20 min", "title": "Конгод хүмүүнлэгийн тусламж хүргэхийн тулд нэг сарын гал зогсоох тохиролцоонд хүрлээ", "titleEn": "Congo and rebel groups agree to a one-month fighting pause for humanitarian aid"}, {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Ankara-Istanbul%20Highway%2005740.jpg?width=760", "text": "Туркийн зүүн хэсгийн хурдны замд автобус осолдож, 23 хүн амиа алдаж, 26 хүн гэмтсэн тухай тус улсын төрийн хэвлэл мэдээллээ. Осол шинэ жилийн баярын өдрүүдэд гарсан бөгөөд аврах багууд газар дээр нь ажиллаж, гэмтсэн хүмүүсийг эмнэлэгт хүргэсэн байна.\n\nОслын шалтгааныг холбогдох байгууллагууд шалгаж байгаа бөгөөд замын нөхцөл, цаг агаар болон тээврийн хэрэгслийн техникийн байдал зэрэг хүчин зүйлсийг нягталж байгаа аж. Баярын өдрүүдэд замын хөдөлгөөн эрс нэмэгддэг тул эрх баригчид жолооч нарыг анхаарал болгоомжтой байхыг уриалсан.\n\nТуркт зам тээврийн томоохон осол үе үе гардаг бөгөөд аюулгүй байдлын арга хэмжээг чангатгах асуудал олон нийтийн хэлэлцүүлэгт тогтмол ордог. Энэ удаагийн ослын дараа ч ийм яриа өрнөх төлөвтэй байна.\n\nАмиа алдсан хүмүүсийн ар гэрийнхэнд тусламж үзүүлэх, гэмтсэн хүмүүсийн эмчилгээний явцын талаар орон нутгийн удирдлагууд мэдээлэл өгөх юм.", "textEn": "A bus crash on a highway in eastern Turkey has killed 23 people and injured 26, the country's state media reported. The crash happened during the New Year holiday period, and rescue teams worked at the scene while the injured were taken to hospital.\n\nAuthorities are investigating the cause of the crash, examining factors including road conditions, weather and the technical state of the vehicle. With holiday traffic sharply higher, officials urged drivers to take extra care.\n\nMajor road accidents occur periodically in Turkey, and tightening safety measures is a regular subject of public debate. Discussion of that kind is expected to follow this crash as well.\n\nLocal authorities are expected to provide support to the families of those killed and updates on the treatment of the injured.", "time": "1 цаг 30 мин", "timeEn": "1 hour 30 min", "title": "Туркийн зүүн хэсэгт автобус осолдож 23 хүн амиа алдаж, 26 хүн гэмтлээ", "titleEn": "Bus crash on a highway in eastern Turkey kills 23 people and injures 26"}, {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Taipei%20101%20sunset%20skyline%202015.jpg?width=760", "text": "Тайванийн удирдагч Лай Чиндэ шинэ жилийн илгээлтдээ Хятадтай энх тайвнаар зэрэгцэн оршихыг уриалсан бол Хятадын удирдагч Ши Жиньпин шинэ жилийн мэндчилгээндээ Тайванийг эх газартай нэгдэх үйлсэд илүү олон хүн нэгдэхийг уриалсан нь хоёр талын байр суурийн зөрүүг дахин харууллаа.\n\nБээжин Тайванийг өөрийн нутаг дэвсгэрийн салшгүй хэсэг гэж үздэг бол Тайванийн удирдлага арлын ирээдүйг зөвхөн Тайванийн ард түмэн шийдэх ёстой гэж мэдэгддэг. Энэ зөрүү нь бүс нутгийн аюулгүй байдлын хамгийн эмзэг асуудлын нэг хэвээр байна.\n\nШинэ жилийн илгээлтүүд нь хоёр талын хувьд жилийн эхэнд байр сууриа олон улсад дахин баталгаажуулах уламжлалт боломж болдог. Энэ удаа ч талууд тус тусын үндсэн байр сууриа давтан илэрхийллээ.\n\nАжиглагчид ирэх саруудад хоёр эргийн харилцаанд гарах өөрчлөлтийг, ялангуяа эдийн засаг, худалдааны салбар дахь харилцааг анхааралтай ажиглах юм.", "textEn": "Taiwan's leader Lai Ching-te used his New Year message to call for peaceful coexistence with China, while Chinese leader Xi Jinping used his New Year address to call on more people in Taiwan to join the cause of reunification, underlining the gap between the two sides' positions.\n\nBeijing regards Taiwan as an inseparable part of its territory, while Taiwan's leadership says the island's future must be decided only by the people of Taiwan. The dispute remains one of the most sensitive security issues in the region.\n\nNew Year messages are a traditional opportunity for both sides to restate their positions to an international audience at the start of the year, and this year both sides repeated their core stances.\n\nObservers will watch cross-strait relations closely in the coming months, especially economic and trade ties.", "time": "1 цаг 40 мин", "timeEn": "1 hour 40 min", "title": "Тайванийн удирдагч Хятадтай энх тайвнаар зэрэгцэн оршихыг уриалж, Ши Жиньпин нэгдэхийг уриаллаа", "titleEn": "Taiwan's Lai calls for peace with China as Xi urges reunification"}, {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%20-%20Shaft%201%202%20and%205.JPG?width=760", "text": "АНУ-ын Ерөнхийлөгч Дональд Трампын шийдвэрээр 2027 оны нэгдүгээр сарын 1-нээс цэвэршүүлсэн зэсийн импортод 15 хувийн татвар ногдуулж эхэллээ. Татвар нэг жилийн дараа 30 хувь болж хоёр дахин нэмэгдэх бөгөөд энэ нь саруудаар үргэлжилсэн таамаглалыг эцэс болголоо гэж Reuters мэдээллээ.\n\nЗэс нь барилга, эрчим хүч, цахилгаан тээврийн хэрэгсэл болон дата төв зэрэг өргөн хүрээний салбарт хэрэглэгддэг стратегийн түүхий эд юм. Татвар нэмэгдэх нь импортын үнэ, улмаар зарим бүтээгдэхүүний өртөгт нөлөөлөх магадлалтай гэж зах зээлийн шинжээчид үзэж байна.\n\nМонгол Улсын хувьд зэс нь экспортын гол бүтээгдэхүүний нэг тул дэлхийн зэсийн үнэ, худалдааны бодлогын өөрчлөлт нь манай эдийн засагт ч шууд бусаар нөлөөлдөг. Оюу толгой зэрэг томоохон ордын бүтээгдэхүүн дэлхийн зах зээлд гардаг.\n\nОны сүүлийн арилжааны өдөр дэлхийн хувьцааны ханш бага зэрэг буурч, доллар чанга байр сууриа хадгалсан нь худалдааны бодлогын тодорхойгүй байдал зах зээлд нөлөөлж буйн илрэл гэж шинжээчид тайлбарлалаа.", "textEn": "A 15 percent US tariff on refined copper imports ordered by President Donald Trump took effect on 1 January 2027, and it will double to 30 percent a year later, ending months of speculation, Reuters reported.\n\nCopper is a strategic raw material used across construction, energy, electric vehicles and data centres. Market analysts say the higher tariff could affect import prices and, in turn, the cost of some products.\n\nFor Mongolia, copper is one of the main export products, so changes in world copper prices and trade policy also affect the domestic economy indirectly. Output from major deposits such as Oyu Tolgoi reaches world markets.\n\nOn the final trading day of the year, global stocks dipped slightly while the dollar held firm, which analysts described as a sign that trade policy uncertainty is weighing on markets.", "time": "1 цаг 50 мин", "timeEn": "1 hour 50 min", "title": "АНУ цэвэршүүлсэн зэсийн импортод 15 хувийн татвар ногдуулж эхэллээ", "titleEn": "US tariff of 15 percent on refined copper imports takes effect"}, {"cat": "sport", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Naadam%20Wrestlers%20-%202010.jpg?width=760", "text": "Чөлөөт бөхийн тамирчид Э.Даваанасан, Э.Сумъяа нарт Монгол Улсын гавьяат тамирчин цол хүртээсэн тухай eagle.mn мэдээллээ. Шинэ жилийн өмнөхөн олгогдсон энэ цол нь тэдний олон улсын тэмцээнүүдэд гаргасан амжилтыг үнэлсэн хэрэг юм.\n\nМонголын чөлөөт бөх нь олон улсын дэвжээнд тогтмол амжилт үзүүлдэг спортын төрлүүдийн нэг бөгөөд эмэгтэй бөхчүүдийн амжилт сүүлийн жилүүдэд онцгойлон өсөж байгаа. Гавьяат тамирчин цол нь спортын салбарын төрийн дээд шагналын нэгт тооцогддог.\n\nТамирчид шагналаа гардан авахдаа дасгалжуулагч, гэр бүл, дэмжигчиддээ талархал илэрхийлсэн бөгөөд цаашид олон улсын тэмцээнүүдэд улсаа төлөөлөн оролцох зорилгоо хуваалцсан байна.\n\nШинэ онд монгол тамирчдыг тив, дэлхийн аварга шалгаруулах тэмцээнүүд хүлээж байгаа бөгөөд бэлтгэл ажил оны эхнээс үргэлжилж байна.", "textEn": "Freestyle wrestlers E. Davaanasan and E. Sumiya have been awarded the title of Merited Athlete of Mongolia, eagle.mn reported. The title, conferred shortly before the new year, recognises their results at international competitions.\n\nMongolian freestyle wrestling is one of the sports in which the country regularly succeeds on the international stage, and the results of women wrestlers have grown especially strongly in recent years. The Merited Athlete title is among the highest state honours in sport.\n\nReceiving the award, the athletes thanked their coaches, families and supporters, and shared their aim of continuing to represent their country at international competitions.\n\nContinental and world championships await Mongolian athletes in the new year, and preparations are continuing from the start of the year.", "time": "2 цаг", "timeEn": "2 hours", "title": "Бөхчүүд Э.Даваанасан, Э.Сумъяа нар Монгол Улсын гавьяат тамирчин цол хүртлээ", "titleEn": "Wrestlers E. Davaanasan and E. Sumiya receive the title of Merited Athlete of Mongolia"}, {"cat": "tech", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Integrated%20circuit%20on%20microchip.jpg?width=760", "text": "Хятад улс хиймэл оюуны хөгжлийн «онцгой эрсдэлийг» хязгаарлах зорилгоор хатуу хяналт тогтоох хуулийн төслийг танилцууллаа. Төсөл нь хиймэл оюуны системүүдийн аюулгүй байдлын үнэлгээ, хариуцлагын тогтолцоог чангатгах чиглэлтэй гэж мэдээллээ.\n\nДэлхийн томоохон улс орнууд хиймэл оюуны зохицуулалтын өөрийн загварыг боловсруулж байгаа энэ үед Хятадын төсөл нь төрийн хяналтыг онцолсон хандлагаараа ялгарч байна. Европын Холбоо эрсдэлд суурилсан зохицуулалтыг хэрэгжүүлж эхэлсэн бол АНУ зах зээлийн хандлагыг илүүд үзсээр ирсэн.\n\nТехнологийн компаниудын хувьд шинэ шаардлага нь бүтээгдэхүүнээ зах зээлд гаргахаасаа өмнө нэмэлт шалгалт, бүртгэлийн шат давах шаардлагатай болно гэсэн үг юм. Энэ нь хөгжүүлэлтийн хурдад нөлөөлж болзошгүй гэж шинжээчид үзэж байна.\n\nХуулийн төслийн хэлэлцүүлэг цаашид үргэлжлэх бөгөөд эцсийн хувилбарт ямар зохицуулалтууд үлдэх нь технологийн салбарын анхаарлын төвд байна.", "textEn": "China has presented a draft law calling for strict controls on artificial intelligence to curb what it calls 'extreme risks'. The draft is aimed at tightening safety assessments and accountability systems for AI systems, according to reports.\n\nAs major countries develop their own models of AI regulation, China's draft stands out for its emphasis on state control. The European Union has begun implementing risk-based regulation, while the United States has so far favoured a market-led approach.\n\nFor technology companies, the new requirements would mean additional testing and registration steps before products can reach the market. Analysts say this could affect the pace of development.\n\nDiscussion of the draft law will continue, and which rules remain in the final version is a focus of attention for the technology sector.", "time": "2 цаг 10 мин", "timeEn": "2 hours 10 min", "title": "Хятад хиймэл оюуны «онцгой эрсдэлийг» хязгаарлах хатуу хяналтын хуулийн төсөл танилцууллаа", "titleEn": "China calls for strict controls on AI to curb 'extreme risks' in a new draft law"}, {"cat": "soyol", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Musicians%20at%20Naadam%202023.jpg?width=760", "text": "Арванхоёрдугаар сарын 29-нд буюу Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээсний 115 жилийн ойн өдөр 11 настай X Богд Жавзандамба хутагтыг Гандантэгчэнлин хийдэд Монголын буддын шашны тэргүүнээр залах ёслол боллоо.\n\nБогд ёслолын үеэр «Та бүхний итгэлийг дааж, сургаал номд шамдан суралцаж, шашин болон амьтны тусын тулд хичээн зүтгэх болно» гэж айлдсан нь сүсэгтэн олны сэтгэлийг хөдөлгөсөн юм. Ёслолд лам хуврагууд, сүсэгтэн олон өргөнөөр оролцлоо.\n\nЭнэ үйл явдал нь Монголын шашин, соёлын амьдралд түүхэн ач холбогдолтой бөгөөд олон улсын хэвлэлүүд ч анхааран мэдээлсэн. Хятадын тал гадны хөндлөнгийн оролцоог эсэргүүцэх байр суурь илэрхийлсэн нь үйл явдлыг тойрсон анхаарлыг нэмэгдүүлсэн.\n\nГандантэгчэнлин хийд нь Монголын буддын шашны төв бөгөөд Богдыг залах ёслол нь тус хийдийн түүхэн дэх онцгой үйл явдлын нэг боллоо.", "textEn": "On 29 December, the 115th anniversary of the restoration of national freedom and independence, the 11-year-old Tenth Bogd Jebtsundamba Khutagt was enthroned at Gandantegchenlin Monastery as head of Mongolian Buddhism.\n\nDuring the ceremony the Bogd said, 'I will live up to your trust, study the teachings diligently, and strive for the benefit of the faith and all living beings,' words that moved the faithful gathered there. Monks and large numbers of believers took part in the ceremony.\n\nThe event is of historic significance for Mongolia's religious and cultural life, and international media also reported it with attention. China's expression of opposition to outside interference added to the attention surrounding the event.\n\nGandantegchenlin Monastery is the centre of Mongolian Buddhism, and the enthronement ceremony became one of the special events in its history.", "time": "2 цаг 20 мин", "timeEn": "2 hours 20 min", "title": "X Богд Жавзандамба хутагтыг Монголын буддын шашны тэргүүнээр заллаа", "titleEn": "Tenth Bogd Jebtsundamba enthroned as head of Mongolian Buddhism"}, {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2018-08-11%20160336%20Ulaanbaatar%20Opera%20anagoria.jpg?width=760", "text": "Дуурийн дуучин У.Уянгад Монгол Улсын ардын жүжигчин цол хүртээсэн тухай eagle.mn мэдээллээ. Энэ нь сонгодог урлагийн салбарт олон жил зүтгэсэн уран бүтээлчийн хөдөлмөрийг үнэлсэн төрийн дээд шагнал юм.\n\nАрдын жүжигчин цол нь соёл, урлагийн салбарын хамгийн нэр хүндтэй цолнуудын нэг бөгөөд тайз, дэлгэцийн урлагт онцгой хувь нэмэр оруулсан уран бүтээлчдэд олгодог. Дуурийн урлаг нь энэ салбарын сонгодог чиглэлийг төлөөлдөг.\n\nШинэ жилийн баярын үеэр төрийн шагнал, цол хүртээх нь уламжлал болсон бөгөөд энэ жил спортын салбарын төлөөлөгчид ч мөн гавьяат тамирчин цол хүртсэн юм. Шагнал гардуулах ёслолууд салбар бүрд зохион байгуулагдлаа.\n\nУран бүтээлч шагналаа гардан авахдаа хамт олон, үзэгчиддээ талархал илэрхийлж, цаашид залуу уран бүтээлчдийг дэмжин ажиллах хүслээ хуваалцсан байна.", "textEn": "Opera soloist U. Uyanga has been awarded the title of People's Artist of Mongolia, eagle.mn reported. It is a high state honour recognising the work of an artist who has served classical art for many years.\n\nThe People's Artist title is one of the most prestigious honours in culture and the arts, given to artists who have made an outstanding contribution to stage and screen. Opera represents the classical branch of that field.\n\nPresenting state awards and titles around the New Year holiday is a tradition, and this year figures from sport also received Merited Athlete titles. Award ceremonies were held across different fields.\n\nReceiving the award, the artist thanked colleagues and audiences and shared a wish to keep supporting young artists in the future.", "time": "2 цаг 30 мин", "timeEn": "2 hours 30 min", "title": "Дуурийн дуучин У.Уянгад Монгол Улсын ардын жүжигчин цол хүртээлээ", "titleEn": "Opera soloist U. Uyanga awarded the title of People's Artist of Mongolia"}, {"cat": "oron-nutag", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Road%20in%20Mongolia%20aimak%20Bayan%20Ulgiy%2002.jpg?width=760", "text": "Өвлийн хүйтний оргил үе үргэлжилж, шөнөдөө Дархадын хотгор, Завхан, Заг, Байдраг голын эх, Идэр, Тэс голын хөндийгөөр 37-42 хэм хүрч хүйтэрч байна гэж цаг уурын байгууллага мэдээллээ. Эдгээр нь Монголын хамгийн хүйтэн бүс нутгуудад тооцогддог.\n\nӨдөртөө ч эдгээр нутгаар 23-28 хэм хүйтэн байх төлөвтэй бөгөөд малчид өвөлжилтийн бэлтгэлээ сайтар хангах, малын хашаа хороогоо дулаалах, тэжээлийн нөөцөө нягтлах шаардлагатай байна. Нэгдүгээр сарын 3, 4-нд Завханы зарим нутгаар ялимгүй цас орж, явган шуурга шуурч болзошгүй.\n\nУвс нуурын хотгор, Алтай, Хангай, Хөвсгөл, Хэнтийн уулархаг нутгаар ч шөнөдөө 30-35 хэм хүйтэн байх нь мал аж ахуйд хүндрэл учруулж болзошгүй нөхцөл юм. Орон нутгийн онцгой байдлын байгууллагууд өвөлжилтийн нөхцөл байдлыг тогтмол хянаж байна.\n\nИргэд хол замд гарахдаа тээврийн хэрэгслийн бүрэн бүтэн байдлыг шалгаж, дулаан хувцас, хоол хүнсний нөөцтэй явахыг анхааруулж байна.", "textEn": "Winter cold is at its peak, with night temperatures falling to minus 37 to 42 degrees in the Darkhad depression and along the Zavkhan, Zag, Baidrag, Ider and Tes river valleys, the meteorological agency said. These are among the coldest areas of Mongolia.\n\nDaytime temperatures in these areas are also expected to stay at minus 23 to 28 degrees, and herders need to keep winter preparations in place, insulate livestock shelters and check fodder reserves. Light snow and ground blizzards are possible in parts of Zavkhan on 3 and 4 January.\n\nNight temperatures of minus 30 to 35 degrees are also expected around the Uvs Lake depression and in the Altai, Khangai, Khuvsgul and Khentii mountain areas, conditions that can make livestock herding difficult. Local emergency agencies are monitoring the winter situation regularly.\n\nResidents travelling long distances are advised to check their vehicles and to carry warm clothing and supplies of food.", "time": "2 цаг 40 мин", "timeEn": "2 hours 40 min", "title": "Завхан, Дархадын хотгороор шөнөдөө 37-42 хэм хүрч хүйтэрч байна", "titleEn": "Night temperatures fall to minus 37-42 degrees in Zavkhan and the Darkhad depression", "region": "zavkhan"}, {"cat": "oron-nutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Baikal%20ice%20on%20sunset.jpg?width=760", "text": "Нэгдүгээр сарын эхний өдрүүдэд нутгийн зүүн хэсгээр солигдмол үүлтэй байх бөгөөд Сэлэнгийн зүүн, Төв аймгийн зүүн хойд, Хэнтий, Дорнод, Сүхбаатарын зарим сумдын нутгаар ялимгүй цас орж, явган шуурга шуурах төлөвтэй байна гэж цаг уурын байгууллага мэдээллээ.\n\nСалхи ихэнх нутгаар баруун хойноос секундэд 5-10 метр, нутгийн зүүн хагаст секундэд 13-15 метр хүрч ширүүсэх тул замд гарах иргэд үзэгдэх орчин хязгаарлагдаж болзошгүйг анхаарах хэрэгтэй. Ялангуяа тал хээрийн бүсэд явган шуурга замын нөхцөлийг түргэн хүндрүүлдэг.\n\nШөнөдөө Халх голын хөндийгөөр 20-25 хэм хүйтэн байх бол өдөртөө Эг, Үүр, Орхон, Сэлэнгийн сав газар, Хэрлэн, Онон, Улз голын хөндийгөөр 8-13 хэм хүйтэн байх төлөвтэй.\n\n5-нд Сэлэнгэ, Төв, Дорноговь, Хэнтий, Дорнод, Сүхбаатарын зарим сумдын нутгаар дахин 0.0-1.0 мм цас орох төлөвтэй байгаа тул тээвэрчид аяллын төлөвлөгөөгөө цаг агаарын мэдээтэй уялдуулахыг зөвлөж байна.", "textEn": "In the first days of January, the east of the country will be partly cloudy, with light snow and ground blizzards expected in eastern Selenge, the northeast of Tuv aimag, and some soums of Khentii, Dornod and Sukhbaatar, the meteorological agency said.\n\nWind will blow from the northwest at 5 to 10 metres per second in most areas, strengthening to 13 to 15 metres per second in the eastern half, so travellers should be aware that visibility may be reduced. On the open steppe, ground blizzards can worsen road conditions quickly.\n\nAt night, temperatures along the Khalkh river valley will be minus 20 to 25 degrees, while daytime temperatures along the Eg, Uur, Orkhon and Selenge basins and the Kherlen, Onon and Ulz river valleys are expected to be minus 8 to 13 degrees.\n\nSnow of 0.0 to 1.0 millimetres is forecast again on the 5th in some soums of Selenge, Tuv, Dornogovi, Khentii, Dornod and Sukhbaatar, and drivers are advised to align their travel plans with the forecast.", "time": "2 цаг 50 мин", "timeEn": "2 hours 50 min", "title": "Дорнод, Сэлэнгийн нутгаар ялимгүй цас орж, явган шуурга шуурна", "titleEn": "Light snow and ground blizzards expected in Dornod and Selenge areas", "region": "dornod"}];

const RATES = {"date": "2027-01-02", "items": [{"code": "USD", "mnt": 3631.43, "chg": 0}, {"code": "EUR", "mnt": 3839.51, "chg": 0}, {"code": "JPY", "mnt": 22.36, "chg": 0}, {"code": "CNY", "mnt": 544.75, "chg": 0}, {"code": "KRW", "mnt": 2.73, "chg": 0}, {"code": "RUB", "mnt": 42.97, "chg": 0}, {"code": "GBP", "mnt": 4603.93, "chg": 0}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -12,
    "code": 2
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": -1,
    "code": 0
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -9,
    "code": 0
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -5,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": 0,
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

const VIDEOS = [{"yt": "3SUIQ_L-yfU", "title": "14 АЙМАГТ ӨВӨЛЖИЛТ ХҮНДРЭХ ЭРСДЭЛТЭЙ", "titleEn": "Winter conditions at risk of worsening in 14 aimags", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"}, {"yt": "KZIXUTfOmRw", "title": "ӨДӨРТ 2,365 ТОНН ТҮЛШ ХУДАЛДААЛАГДДАГ", "titleEn": "2,365 tonnes of fuel sold per day", "src": "МҮОНТ", "srcEn": "MNB", "srcFull": "МҮОНТ (Монголын үндэсний олон нийтийн телевиз)", "srcFullEn": "MNB (Mongolian National Broadcaster)"}, {"yt": "uxD1zjwICUA", "title": "Тусгай сурвалжилга: ТӨЛӨӨЛӨГЧДИЙН ДАВХАР ДЭЭЛ-II", "titleEn": "Special report: The double deel of deputies II", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"}, {"yt": "7bzAnhcH0QI", "title": "ТООН ТОЙМ: БИЗНЕСИЙН ОРЧИН 2026", "titleEn": "Data review: Business environment 2026", "src": "Eagle TV", "srcEn": "Eagle TV", "srcFull": "Eagle TV (Ийгл телевиз)", "srcFullEn": "Eagle TV"}];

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
