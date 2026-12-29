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

// ===== Бодит мэдээнүүд (2026-12-30) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"cat": "niigem", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Baikal%20ice%20on%20sunset.jpg?width=1000", "text": "Хөвсгөл нуурын мөсөн дээгүүр зорчиж явсан нэг гэр бүлийн долоон хүн осолд өртөж, тэдний гурвынх нь цогцсыг олсон талаар Онцгой байдлын ерөнхий газар мэдээллээ. Хоёр насанд хүрсэн хүн, таван хүүхэд сууж явсан «Приус» маркийн автомашин арванхоёрдугаар сарын 28-нд Ханх сумын төвөөс Ходон баг руу гэртээ харих замдаа сумын төвөөс 14 орчим километрийн зайд, Долоон уулын үзүүр гэдэг газарт мөс цөмөрч живсэн байна.\n\nЭрлийн явцад 33 настай эрэгтэй, 10 настай хүүгийн цогцсыг ослын газраас хойш 3 километрт, 12 настай охиныхыг 300 метрийн зайд олсон бөгөөд тэд мөсөн дээр хөлдөж нас барсан байжээ. Хөвсгөл аймгийн Онцгой байдлын газрын дарга, хурандаа С.Ганболдоор ахлуулсан 10 алба хаагч үлдсэн дөрвөн хүнийг эрэн хайх ажиллагааг арванхоёрдугаар сарын 29-ний байдлаар үргэлжлүүлж байв.\n\nМөсний зузаан, даац газар бүрд харилцан адилгүй бөгөөд цасаар хучигдсан, жигд бус хөлдсөн, урсгал устай хэсгүүдэд мөс гэнэт цөмрөх эрсдэл өндөр байдаг. Иймээс онцгой байдлын байгууллагаас иргэдийг нуурын мөсөн дээгүүр автомашинаар зорчихгүй байхыг онцгойлон анхаарууллаа.\n\nХөвсгөл нуур нь Монголын хамгийн гүн, цэнгэг устай нуур бөгөөд өвлийн улиралд мөсөн замаар зорчих явдал орон нутгийн иргэдийн дунд гардаг ч энэ нь жил бүр хүний амь настай холбоотой ослын шалтгаан болсоор ирсэн юм. Эрлийн ажиллагааны явцын талаар нэмэлт мэдээлэл гарах төлөвтэй байна.", "textEn": "Three members of a family of seven have been found dead after their car fell through the ice on Lake Khuvsgul, the National Emergency Management Agency said. The Prius, carrying two adults and five children, was travelling home to Khodon bag from the centre of Khankh soum on 28 December when it broke through the ice near Doloon Uulyn Uzuur, about 14 kilometres from the soum centre.\n\nRescuers found the bodies of a 33-year-old man and a 10-year-old boy three kilometres north of the site, and that of a 12-year-old girl 300 metres north; all three had frozen to death on the ice. Ten emergency personnel led by Colonel S. Ganbold, head of the Khuvsgul Emergency Management Department, were still searching for the other four people as of 29 December.\n\nAuthorities warned against driving on the lake, where ice thickness and load capacity vary from place to place. Snow-covered, unevenly frozen sections and areas with flowing water carry a high risk of sudden collapse.\n\nLake Khuvsgul is Mongolia's deepest and largest freshwater lake. Driving across its ice is a common winter practice among local residents, but it causes fatal accidents almost every year, which is why emergency officials renewed their warning in the strongest terms.", "time": "30 мин", "timeEn": "30 min", "title": "Хөвсгөл нуурын мөсөн дээгүүр явсан гэр бүлийн долоон хүн осолдож, гурвынх нь цогцсыг оллоо", "titleEn": "Three found dead after family car falls through Lake Khuvsgul ice; four still missing"}, {"cat": "uls-tor", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Erdenet%2C%20Mongolia%20-%20panoramio.jpg?width=760", "text": "Ерөнхий сайд Н.Учрал Эрдэнэт үйлдвэрийн өмчлөлийн бодлогын талаар байр сууриа илэрхийлж, Ардчилсан нам Эрдэнэтийн 25 хувийг нэг хүнд өгөхөөр лобби хийж байна гэж мэдэгдлээ. Тэрээр өмчлөлийн бодлогыг гацаах, хувийн ашиг сонирхолд нийцүүлэх оролдлого гарвал тэмцлийн хурц хэлбэрт шилжихэд бэлэн гэдгээ илэрхийлсэн байна.\n\nЗасгийн газраас УИХ-д өргөн мэдүүлсэн бодлогоор Эрдэнэт төрийн өмчит компани хэвээр үлдэж, иргэн бүрд жилийн ноогдол ашгийн 24 хувьтай тэнцэх давуу эрхийн хувьцаа олгох юм. Маргаан дагуулсан 49 хувийг 400 сая ам.доллараар гадаадын компанид худалдсан асуудал шүүх дээр үргэлжилж байгаа бөгөөд түүний 280 сая ам.долларыг төсвийн мөнгөөр төлсөн гэж Ерөнхий сайд дурджээ.\n\nМАН-ын бүлэг өмчлөлийн асуудлаар нээлттэй сонсгол хийх чиглэл баримтлахаар болсон байна. Сонсголоор 49 хувийн худалдааны нөхцөл, санхүүжилтийн эх үүсвэр болон өнөөгийн өмчлөлийн бүтцийг олон нийтэд ил тод хэлэлцэх төлөвтэй юм.\n\nЭрдэнэт үйлдвэр 2026 онд 6.8 их наяд төгрөгийн орлого, 1.7 их наяд төгрөгийн цэвэр ашигтай ажилласнаа танилцуулсан. Тогтоолын төсөл батлагдвал 2027 оны нэгдүгээр сарын 1-нээс хэрэгжиж, өмчлөлийн бодлогыг 2027-2030 онд үе шаттай хэрэгжүүлэхээр төлөвлөжээ.", "textEn": "Prime Minister N. Uchral has accused the Democratic Party (DP) of lobbying to give 25 percent of the Erdenet mine to a single person, saying he is ready to escalate the fight if the ownership policy is stalled or bent toward private interests. He spoke as the ruling party's parliamentary caucus opted for a public hearing on the ownership question.\n\nUnder the government policy before Parliament, Erdenet would remain a state-owned company while every citizen receives preferred shares carrying 24 percent of its annual dividends. A legal dispute continues over the sale of a 49 percent stake to a foreign company for 400 million dollars; the prime minister said public money covered 280 million dollars of that price.\n\nThe open hearing is expected to examine the terms and financing of the 49 percent sale and the company's current ownership structure in public. Erdenet reported revenue of 6.8 trillion tugriks and a net profit of 1.7 trillion tugriks for 2026.\n\nIf the draft resolution is adopted, it would take effect on 1 January 2027, with the ownership and dividend policy phased in between 2027 and 2030. Estimates suggest that distributing 24 percent of dividends from 2026 profits would give each citizen roughly 70,000 to 80,000 tugriks, though no final decision has been made.", "time": "25 мин", "timeEn": "25 min", "title": "Эрдэнэтийн өмчлөлийн асуудлаар нээлттэй сонсгол хийхээр болж, Ерөнхий сайд АН-ыг шүүмжлэв", "titleEn": "Open hearing set on Erdenet ownership as PM accuses Democrats of lobbying for one person"}, {"cat": "niigem", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Gandantegchinlen%20Monastery%2002.jpg?width=760", "text": "Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээн мандуулсны 115 жилийн ойн өдөр буюу арванхоёрдугаар сарын 29-нд Аравдугаар Богд Жавзандамба хутагтыг Гандантэгчэнлин хийдэд Монголын бурхан шашны тэргүүнээр өргөмжлөх ёслол боллоо. Ёслолд улс орны өнцөг булан бүрээс 320 орчим сүм хийдийн төлөөлөл оролцсон байна.\n\n11 настай Богд ёслолын үеэр сүсэгтэн олондоо хандан итгэлийг нь дааж, сургаал номд шамдан суралцаж, шашин болон амьтны тусыг бүтээхийн төлөө хичээн зүтгэхээ илэрхийлжээ. Тэрээр 2015 онд АНУ-д төрсөн бөгөөд 2023 онд Далай лам түүнийг Энэтхэгийн Дхармасалад олон нийтэд танилцуулсан юм.\n\nЁслолын дараа БНХАУ-ын Гадаад хэргийн яамны хэвлэлийн төлөөлөгч Мао Нин гадаадын оролцоог эсэргүүцэж буй байр сууриа илэрхийлж, Монголыг энэ асуудлаарх Хятадын байр суурийг хүндэтгэхийг уриалсан байна. Төрийн өндөр албан тушаалтнууд ёслолд оролцоогүй гэж мэдээлжээ.\n\n1911 оны энэ өдөр Монголчууд Манж Чин улсаас тусгаар тогтнолоо зарлаж, Наймдугаар Богдыг төрийн тэргүүнээр өргөмжилж байсан түүхтэй. Иймээс Аравдугаар Богдыг өргөмжилсөн нь Монголын оюун санааны амьдралд шинэ хуудас нээсэн үйл явдал гэж сүсэгтнүүд үнэлж байна.", "textEn": "The Tenth Bogd Jebtsundamba Khutagt was enthroned as head of Mongolian Buddhism at Gandantegchinlen Monastery on 29 December, the 115th anniversary of the restoration of national freedom and independence. Representatives of about 320 monasteries and temples from across the country attended the ceremony.\n\nThe 11-year-old Bogd told believers he would live up to their trust, study the teachings diligently and strive for the benefit of the faith and all living beings. Born in the United States in 2015, he was publicly presented by the Dalai Lama in Dharamsala, India, in 2023.\n\nAfter the ceremony, Chinese Foreign Ministry spokesperson Mao Ning voiced opposition to outside involvement and called on Mongolia to respect China's position on the issue. Senior state officials did not take part in the ceremony, according to reports.\n\nOn the same date in 1911, Mongols declared independence from Manchu Qing rule and enthroned the Eighth Bogd as head of state. For many believers, the enthronement of the Tenth Bogd opens a new page in Mongolia's spiritual life, closing a gap that had lasted for decades.", "time": "20 мин", "timeEn": "20 min", "title": "Аравдугаар Богд Жавзандамба хутагтыг Монголын бурхан шашны тэргүүнээр өргөмжиллөө", "titleEn": "Tenth Bogd Jebtsundamba enthroned as head of Mongolian Buddhism"}, {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Traditional%20Home%20-%20Ger%20%28Yurt%29.jpg?width=760", "text": "Монгол Улс бүх төрлийн тэтгэврийг 2027 оны нэгдүгээр сарын 1-нээс 10 хувиар нэмэгдүүлж олгохоор болсныг Засгийн газар мэдэгдлээ. Гэр бүл, хөдөлмөр, нийгмийн хамгааллын сайд Х.Ганхуягийн мэдээлснээр эхчүүдийн тэтгэмжид 2,900 хүнд 26 тэрбум төгрөг, ажилгүйдлийн тэтгэмжид 10,700 хүнд 27 тэрбум төгрөгийн санхүүжилтийг шийдвэрлэж, нэгдүгээр сарын 1-нд олгохоор болжээ.\n\nУИХ арванхоёрдугаар сарын 25-нд Нийгмийн халамжийн тухай хуулийн шинэчилсэн найруулгыг баталсан бөгөөд 2027 оны нийгмийн халамжид 2.8 их наяд төгрөг төсөвлөсөн байна. Энэ нь ахмад настан, хөгжлийн бэрхшээлтэй иргэд зэрэг олон зуун мянган хүний орлогод шууд нөлөөлөх шийдвэр юм.\n\nТэтгэврийн нэмэгдэл нь инфляцын дарамтыг бууруулах, ахмадуудын амьжиргааг дэмжих бодлогын нэг хэсэг гэж эрх баригчид тайлбарлаж байна. Нөгөө талаас төсвийн зардал өсөж байгаа энэ үед санхүүжилтийн тогтвортой эх үүсвэрийг хангах нь чухал хэвээр байна.\n\nНэмэгдсэн тэтгэврийг нэгдүгээр сарын олголтоос эхлэн иргэдийн дансанд шилжүүлэх бөгөөд дэлгэрэнгүй мэдээллийг нийгмийн даатгалын байгууллагуудаас авах боломжтой.", "textEn": "Mongolia will pay all types of pension 10 percent higher from 1 January 2027, the government has announced. Family, Labour and Social Protection Minister Kh. Gankhuyag said funding had also been secured for maternity benefits worth 26 billion tugriks for 2,900 people and unemployment benefits worth 27 billion tugriks for 10,700 people, both payable on 1 January.\n\nParliament adopted a renewed Social Welfare Law on 25 December, with 2.8 trillion tugriks budgeted for social welfare in 2027. The pension rise will directly affect the incomes of several hundred thousand older people and other beneficiaries across the country.\n\nOfficials describe the increase as part of efforts to ease the pressure of inflation and support pensioners' living standards. At the same time, with budget spending rising, keeping the funding sources sustainable remains an important question for the coming years.\n\nThe higher pensions will be paid starting with the January disbursement. Beneficiaries can obtain details from social insurance offices and official channels.", "time": "15 мин", "timeEn": "15 min", "title": "Бүх төрлийн тэтгэвэр 2027 оны нэгдүгээр сарын 1-нээс 10 хувиар нэмэгдэнэ", "titleEn": "All pensions to rise by 10 percent from 1 January 2027"}, {"cat": "uls-tor", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848443863161%29.jpg?width=760", "text": "УИХ арванхоёрдугаар сарын 24-нд Хүүхдийн нийгмийн сүлжээний оролцоог зохицуулах тухай хуулийг баталлаа. Хуулийг Цахим хөгжил, инновац, харилцаа холбооны сайд Ч.Номин, П.Наранбаяр нарын есөн гишүүн санаачилсан бөгөөд хүүхдийг хортой агуулга, цахим дээрэлхэл, хүчирхийлэл болон бусад онлайн эрсдэлээс хамгаалах зорилготой юм.\n\nХуулиар үүрэн холбооны операторууд хэрэглэгчийн насны ангиллыг баталгаажуулах техникийн боломжийг бүрдүүлэх үүрэг хүлээжээ. Операторууд хүүхдийн хэрэглэдэг дугаарын бүртгэлийг шалгаж, шинэ дугаар олгохдоо хүүхэд болон эцэг эх, асран хамгаалагчийн мэдээллийг нягталж, өндөр эрсдэлтэй платформуудтай нас баталгаажуулалтын чиглэлээр хамтран ажиллах юм.\n\nБаталгаажуулалтын тогтолцоо нь нэр, регистрийн дугаар, төрсөн он сар өдөр зэрэг мэдээллийг дамжуулахгүйгээр зөвхөн насны бүлгийг баталгаажуулах «тэг мэдлэг» зарчимд суурилах ажээ. Энэ нь хүүхдийн аюулгүй байдлыг хангахын зэрэгцээ хувийн мэдээллийг хамгаалах зорилготой.\n\nЭцэг эх, асран хамгаалагчдад хүүхдийнхээ утасны бүртгэлийг шалгаж, шаардлагатай бол операторуудын албан ёсны сувгаар шинэчлэхийг уриалж байна. Хууль хэрэгжиж эхлэхтэй холбоотой журмуудыг холбогдох байгууллагууд гаргах юм.", "textEn": "Parliament passed the Law on Regulating Children's Participation in Social Networks on 24 December. Initiated by nine lawmakers, including Digital Development, Innovation and Communications Minister Ch. Nomin and P. Naranbayar, the law aims to protect children from harmful content, cyberbullying, violence and other online risks while creating an age-appropriate digital environment.\n\nThe law obliges mobile operators to provide the technical means to verify users' age categories and sets out related liability. Operators will check registrations for numbers used by children, verify child and parent or guardian details for new numbers, and work with high-risk platforms on age verification.\n\nThe verification system is intended to use a zero-knowledge proof principle, confirming a user's age group without transmitting names, civil registration numbers or birth dates. This is meant to protect children's safety while also safeguarding personal data.\n\nParents and guardians are urged to check phone registrations and, where necessary, update them through operators' official channels. Implementing regulations will be issued by the relevant authorities as the law comes into force.", "time": "15 мин", "timeEn": "15 min", "title": "Хүүхдийн нийгмийн сүлжээний оролцоог зохицуулах хууль батлагдлаа", "titleEn": "Parliament passes law regulating children's participation in social networks"}, {"cat": "ediin-zasag", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bishkek%2003-2016%20img21%20Akhunbaev%20Street%20petrol%20station.jpg?width=760", "text": "Хоёр улсын төлөөлөгчдийн Улаанбаатарт хийсэн хэлэлцээний дүнд ОХУ Монголд нийлүүлэх түлшний хэмжээг 12 хувиар нэмэгдүүлэх саналыг дэмжлээ. Монгол Улс 2027 онд ОХУ-аас 3.5 сая тонн нефтийн бүтээгдэхүүн худалдан авахаар төлөвлөж байгаа бөгөөд сарын худалдан авалт 280-300 мянган тонн байх ажээ.\n\nОХУ нь Монголын нефтийн бүтээгдэхүүний хэрэгцээний 95 орчим хувийг хангадаг. 2026 оны эхний 11 сард худалдан авалт 3.1 сая тонн, 2.8 тэрбум ам.долларт хүрсэн байна. Тохиролцсон хүргэлтийн хуваарь нь арванхоёрдугаар сард шатахуун түгээх станцуудад үүссэн АИ-92 бензиний хомсдол шиг тасалдлаас сэргийлэх зорилготой.\n\nХадгалалтын хүчин чадал ч өргөжиж байна. Дархан-Уул аймагт баригдаж буй «Тэс Петролиум»-ын төсөл багтаамжийг 4,400-ээс 14,400 куб метр болгон нэмэгдүүлэх бол «Шунхлай» компани 2027 оны сүүлчээр ашиглалтад орох 100,000 куб метрийн агуулах барьж байна. Засгийн газар 2028 он гэхэд гурван сарын улсын нөөц бүрдүүлэх зорилт тавьжээ.\n\nТалууд мөн баригдаж буй газрын тос боловсруулах үйлдвэрийн хангамж, агуулах, боловсон хүчний сургалтын асуудлаар тохиролцсон байна.", "textEn": "Russia has backed Mongolia's proposal to increase fuel supplies by 12 percent, following talks between the two countries' delegations in Ulaanbaatar. Mongolia plans to buy 3.5 million tonnes of petroleum products from Russia in 2027, with monthly purchases of 280,000 to 300,000 tonnes.\n\nRussia provides about 95 percent of Mongolia's petroleum products. Purchases reached 3.1 million tonnes worth 2.8 billion dollars in January-November 2026. An agreed delivery schedule aims to prevent disruptions such as the December shortage of AI-92 gasoline at filling stations.\n\nStorage capacity is also expanding. A nearly completed Tes Petroleum project in Darkhan-Uul will raise capacity from 4,400 to 14,400 cubic metres, while Shunkhlai is building 100,000 cubic metres of storage due around late 2027. The government targets a three-month national reserve by 2028.\n\nThe two sides also agreed on supply, storage and staff training for the oil refinery currently under construction in Mongolia, a project expected to change the country's fuel security once completed.", "time": "18 мин", "timeEn": "18 min", "title": "ОХУ түлшний нийлүүлэлтээ 12 хувиар нэмэгдүүлэхийг дэмжиж, 2027 онд 3.5 сая тонн авахаар төлөвлөжээ", "titleEn": "Russia backs 12% fuel supply increase; 3.5 million tonnes planned for 2027"}, {"cat": "ediin-zasag", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%201000%20tugrik%20banknote%20reverse.jpg?width=760", "text": "Ерөнхий сайд Н.Учрал 2027 оны нэгдүгээр сарын 1-нээс иргэн бүрд Хуримтлалын сангаас 200 мянган төгрөг олгохоор бэлтгэж байгааг мэдэгдлээ. Баялгийн сангийн бүрэлдэхүүн гурван сангийн нэг болох Хуримтлалын санд одоогоор 1.4 их наяд төгрөг төвлөрч байгаа бөгөөд олголтод 700 гаруй тэрбум төгрөг зарцуулагдах тооцоо гарчээ.\n\nБаялгийн санг анх 2030 оноос өмнө ашиглахгүй байхаар төлөвлөж байсан ч олголтыг боломжтой болгохын тулд дүрэмд өөрчлөлт оруулах юм байна. Сангийн хөрөнгийг хуулиар эрүүл мэнд, боловсролд зориулдаг тул мөнгө нь Төрийн банкаар дамжин эрүүл мэндийн үйлчилгээ, түлш зэрэгт зарцуулах боломжтой картаар олгогдох төлөвтэй байна.\n\nЕрөнхий сайд энэ байр сууриа арванхоёрдугаар сарын 28-нд илэрхийлж, Эрдэнэтийг иргэдэд өгөх зарчмаасаа ухрахгүй гэдгээ мөн онцолжээ. Олголтын бэлтгэл ажлын хүрээнд иргэдийн бүртгэл, картын системийг бэлэн болгох шаардлагатай.\n\nЭдийн засагчдын дунд сангийн хөрөнгийг эрт зарцуулах нь урт хугацааны хуримтлалын зорилгод хэрхэн нөлөөлөх талаар хэлэлцүүлэг өрнөж байна. Засгийн газар олголтыг хугацаанд нь эхлүүлэхээр ажиллаж байгаа юм.", "textEn": "Prime Minister N. Uchral is preparing to give every citizen 200,000 tugriks from the Savings Fund on 1 January 2027. The Savings Fund, one of three funds within the national Wealth Fund alongside the Future Heritage and Development funds, currently holds 1.4 trillion tugriks, and more than 700 billion tugriks would be distributed.\n\nThe Wealth Fund was originally not to be touched until 2030, but the rules are to be amended to allow the payment. Because the law earmarks Savings Fund assets for health and education, the money will apparently be issued through State Bank on a card usable for purposes such as medical care and fuel.\n\nUchral stated his position on 28 December, adding that he would not back down from the principle of giving Erdenet to citizens. Preparations require citizen registration and the card system to be ready in time.\n\nEconomists are debating how spending the fund's assets early would affect its long-term savings purpose. The government says work is under way to start the payments on schedule.", "time": "15 мин", "timeEn": "15 min", "title": "Хуримтлалын сангаас иргэн бүрд 200 мянган төгрөг олгохоор бэлтгэж байна", "titleEn": "Government prepares MNT 200,000 per citizen from the Savings Fund"}, {"cat": "ediin-zasag", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Combine%20unloads%20grain%20-%20Wheat%20harvesting%20in%20Eastern%20Washington%20near%20the%20town%20of%20Steptoe.jpg?width=760", "text": "Гурил үйлдвэрлэгчид 2026 оны ургацаас 329,000 тонн хүнсний улаан буудай хүлээн авч, 246,700 тонн гурил үйлдвэрлэх тооцоо гарчээ. Энэ нь дотоодын хэрэгцээг бүрэн хангаад зогсохгүй 16,700 тонн гурилыг экспортлох боломжтой хэмжээ юм.\n\nМонголын хүн амын жилийн гурилын хэрэгцээ 230,000 тонн бөгөөд үүнд 306,700 тонн хүнсний улаан буудай шаардлагатай байдаг. Үндэсний хүнсний аюулгүй байдлын зөвлөл 2027 онд хүнсний улаан буудай импортлохгүй байхыг зөвлөсөн бөгөөд Хүнс, хөдөө аж ахуй, хөнгөн үйлдвэрийн сайд Ц.Идэрбатад баяжуулсан гурил болон савласан усны импорт, улаан буудай, гурилын экспортод тоон хязгаар тавихгүй байхыг санал болгожээ.\n\nХаврын тариалалтад шаардлагатай үрийн буудайн хэмжээ 6,000 тонн гэж тооцоолсон байна. Харин 2025 онд цэвэр усны импорт 569 тонн болж өмнөх оноос 2.6 дахин, рашаан болон хийжүүлсэн усных 10,500 тонн болж 51.3 хувиар өссөн нь хүнсний зах зээлийн өөр нэгэн дүр зургийг харуулж байна.\n\nГурилын үйлдвэрлэл дотоодын хэрэгцээг давж байгаа нь хүнсний аюулгүй байдлын хувьд эерэг үзүүлэлт бөгөөд үнэ тогтвортой байх нөхцөлийг бүрдүүлэх юм.", "textEn": "Flour mills are slated to receive 329,000 tonnes of food wheat from the 2026 harvest, enough to produce 246,700 tonnes of flour — meeting domestic demand and leaving 16,700 tonnes available for possible export, according to sector estimates.\n\nMongolia's population needs 230,000 tonnes of flour a year, which requires 306,700 tonnes of food wheat. The National Food Security Council advised against importing food wheat in 2027 and recommended that Food, Agriculture and Light Industry Minister Ts. Iderbat set no quantity limits on imports of fortified wheat flour and bottled water, or on exports of wheat, flour and bottled water.\n\nSpring seed wheat requirements were put at 6,000 tonnes. Meanwhile, imports of pure water totalled 569 tonnes in 2025, up 2.6-fold from 2024, while mineral and carbonated water imports rose 51.3 percent to 10,500 tonnes.\n\nFlour production exceeding domestic demand is a positive sign for food security and should help keep prices of this staple product stable for households.", "time": "12 мин", "timeEn": "12 min", "title": "2027 онд 246,700 тонн гурил үйлдвэрлэж, дотоодын хэрэгцээг бүрэн хангах тооцоо гарчээ", "titleEn": "Flour output projected to fully cover domestic demand in 2027"}, {"cat": "niigem", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/04%20Boeing%20airplane%20company%20livery%20-%20Ryanair%20Boeing%20737-800%20%28Boeing%20737NG%29.jpg?width=760", "text": "Үндэсний агаарын тээвэрлэгч МИАТ компани 2026 онд нийт 1,247,944 зорчигч тээвэрлэж, тээвэрлэлтийн түүхэн дээд амжилтаа тогтоолоо. Энэ нь Монголын агаарын тээврийн зах зээл цар тахлын дараах сэргэлтээс давж, тогтвортой өсөлтийн шатанд орсныг харуулж байна.\n\nЗорчигчдын тоо өсөхөд олон улсын чиглэлүүдийн эрэлт, аялал жуулчлалын урсгал нөлөөлжээ. Монгол Улс энэ онд анх удаа гадаадын нэг сая жуулчин хүлээн авсан нь агаарын тээврийн эрэлтийг мөн дэмжсэн юм.\n\nНөгөө талд Чингис хаан олон улсын нисэх буудал жилд 1.6 сая зорчигчид зориулагдсан ч одоо 2.5 сая орчим зорчигчдод үйлчилж, ачаалал нь хэтэрч байна. Иймээс нисэх буудлыг өргөтгөх Японы зээлийн хэлэлцээрийг соёрхон батлах хуулийн төслийг УИХ-д өргөн мэдүүлээд байгаа юм.\n\nАгаарын тээврийн өсөлт нь аялал жуулчлал, худалдаа, үйлчилгээний салбарт эерэг нөлөө үзүүлэх ч дэд бүтцийн багтаамжийг нэмэгдүүлэх шаардлага улам тод болж байна.", "textEn": "National carrier MIAT Mongolian Airlines carried a total of 1,247,944 passengers in 2026, setting an all-time record in its history. The figure shows Mongolia's air transport market has moved beyond its post-pandemic recovery into a phase of steady growth.\n\nGrowth was driven by demand on international routes and rising tourist flows. Mongolia welcomed one million foreign visitors this year for the first time, which also supported demand for air travel.\n\nAt the same time, Chinggis Khaan International Airport, designed for 1.6 million passengers a year, now handles about 2.5 million, straining check-in and baggage services. A draft law to ratify Japanese loan arrangements for expanding the airport has therefore been submitted to Parliament.\n\nWhile aviation growth benefits tourism, trade and services, it makes expanding infrastructure capacity an increasingly urgent task for the years ahead.", "time": "12 мин", "timeEn": "12 min", "title": "МИАТ 2026 онд 1,247,944 зорчигч тээвэрлэж, түүхэн дээд амжилт тогтоолоо", "titleEn": "MIAT carries record 1,247,944 passengers in 2026"}, {"cat": "niigem", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Saiga%20antelope%201.jpg?width=760", "text": "Хятад руу хууль бусаар тээвэрлэхээр бэлтгэсэн 3,260 ширхэг бөхөнгийн эвэр, нийт 670 килограмм ачааг хууль сахиулах байгууллагууд хураан авлаа. Энэ ажиллагаа нь хил дамнасан зэрлэг амьтан, ургамал болон байгаль орчны гэмт хэрэгтэй тэмцэх олон улсын «Thunder 2026» тусгай ажиллагааны хүрээнд явагдсан байна.\n\nМонгол дахь ажиллагааны явцад үүнээс гадна таван гэмт хэрэг, зөрчил илэрсэн бөгөөд тэдгээрийн гурав нь хууль бус уул уурхай, нэг нь хууль бус ан, нэг нь зэрлэг ургамлыг хууль бусаар бэлтгэсэн хэрэг байжээ. Бөхөн нь ховордсон амьтны жагсаалтад ордог бөгөөд түүний эврийг уламжлалт анагаах ухаанд хэрэглэдэг гэх шалтгаанаар хууль бус худалдаа үргэлжилсээр байна.\n\nТусгай ажиллагааг Интерполын байгаль орчны гэмт хэрэгтэй тэмцэх нэгж болон Дэлхийн гаалийн байгууллага, Байгаль орчны гэмт хэрэгтэй тэмцэх олон улсын консорциумын дэмжлэгтэйгээр зохион байгуулсан байна. Арав дахь жилдээ явагдаж буй энэ ажиллагаа 139 улсыг хамарч, 60,000 гаруй зэрлэг амьтан, ургамлын эд зүйлийг хурааж, 1,000 гаруй сэжигтнийг тогтоожээ.\n\nЭрх баригчид олон улсын хамтын ажиллагаа, мэдээлэл солилцоог бэхжүүлэх нь хил дамнасан байгаль орчны гэмт хэрэгтэй тэмцэхэд чухал ач холбогдолтойг онцолж байна.", "textEn": "Authorities have seized 3,260 saiga antelope horns weighing 670 kilograms that had been prepared for illegal transport to China. The action came under Operation Thunder 2026, an international crackdown on cross-border wildlife, plant and environmental crime.\n\nWork under the operation in Mongolia also uncovered five other crimes and violations: three involving illegal mining, one illegal hunting and one the unlawful harvesting of wild plants. The saiga is an endangered species, and illegal trade in its horns continues because of demand for use in traditional medicine.\n\nInterpol's environmental crime unit and the World Customs Organization organised the operation with support from the International Consortium on Combating Wildlife Crime. Now in its tenth edition, it covered 139 countries, resulting in the seizure of more than 60,000 wildlife and plant items and the identification of over 1,000 suspects.\n\nParticipation is expected to help strengthen international cooperation and information sharing against environmental crime, officials said, as Mongolia works to protect its fragile steppe wildlife.", "time": "15 мин", "timeEn": "15 min", "title": "Хятад руу хууль бусаар гаргахаар бэлтгэсэн 3,260 ширхэг бөхөнгийн эврийг хураан авлаа", "titleEn": "3,260 saiga antelope horns bound for China seized"}, {"cat": "delhii", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/National-Capitol-and-classic-cars-in-Havana-Cuba-225-031-061A.jpg?width=760", "text": "АНУ-ын агаарын цохилтын дараа Куба улс АНУ-тай дипломат харилцаагаа тасалж, НҮБ-д яаралтай хандах болсноо мэдэгдлээ. Хаванагийн боомт дахь цэргийн байгууламж болон тэнгисийн цэргийн усан онгоцны үйлдвэрт өгсөн цохилт нь бүс нутгийн хурцадмал байдлыг огцом нэмэгдүүлж, олон улсын хамтын нийгэмлэгийн санааг зовоож байна.\n\nБразил, Канад, Мексик улсууд хамтран АНУ-ыг Кубын эсрэг цаашид цэргийн ажиллагаа явуулахгүй байх, тусгаар тогтнолыг нь хүндэтгэхийг уриалсан бол Европын холбоо хурцадмал байдлыг намжааж, олон улсын хуулийг дагаж мөрдөхийг уриалжээ. Австралийн Ерөнхий сайд Энтони Албаниз ч цохилтыг эсэргүүцэж, дипломат яриа хэлэлцээ хийхийг уриалсан байна.\n\nХаванад мянга мянган хүн жагсаж, АНУ-ын цэргийн ажиллагааг эсэргүүцэн Кубын тусгаар тогтнолыг хамгаалахыг шаардлаа. Энэтхэг улс ч цэргийн ажиллагаанд гүнээ санаа зовж буйгаа илэрхийлж, тэвчээртэй байж яриа хэлэлцээ хийхийг уриалсан байна.\n\nМонгол Улсын Гадаад харилцааны яам Кубад байгаа 21 иргэнийхээ аюулгүй байдлыг хангах бэлтгэлийг хангасан бөгөөд тэдний 15 нь оюутан, хоёр нь жуулчин юм. Иргэдийг нөхцөл байдал тогтворжих хүртэл тус бүс нутаг руу зорчихгүй байхыг зөвлөжээ.", "textEn": "Cuba has severed diplomatic relations with the United States and sought emergency United Nations intervention following US airstrikes on military targets in Havana. The strikes on a military facility and naval shipyard at the Port of Havana sharply raised regional tensions and drew concern from the international community.\n\nBrazil, Canada and Mexico jointly urged the United States to avoid further military action against Cuba and to respect its sovereignty, while the European Union called for de-escalation and respect for international law. Australian Prime Minister Anthony Albanese also opposed the strikes and called for diplomatic dialogue, and India expressed deep concern, urging restraint.\n\nThousands of people marched in Havana to protest against the US military action and demand protection of Cuba's sovereignty. The confrontation marks one of the most serious crises in US-Cuba relations in decades.\n\nMongolia's Foreign Ministry said preparations were in place to evacuate its 21 nationals from Cuba if necessary; 15 are students and two are tourists. Citizens were advised not to travel to Cuba or the region until the situation stabilises.", "time": "20 мин", "timeEn": "20 min", "title": "Куба АНУ-тай дипломат харилцаагаа тасалж, НҮБ-д хандлаа", "titleEn": "Cuba severs diplomatic ties with the US and appeals to the UN"}, {"cat": "delhii", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2008%20Israel%E2%80%93Hezbollah%20prisoner%20exchange%20III.jpg?width=760", "text": "Орос, Украин хоёр тал арванхоёрдугаар сарын 30, 31-нд Беларусьт тус бүр 700 дайны хоригдол солилцохоор тохиролцсон талаар Украины хэлэлцээч Давид Арахамия, Оросын хэлэлцээч Владимир Мединский болон Ерөнхийлөгч Трамп мэдээллээ. Энэ нь сүүлийн саруудын хамгийн том солилцооны нэг болох юм.\n\nСолилцоо нь удаан үргэлжилж буй дайны дунд хүмүүнлэгийн чиглэлээр хийгдэж буй цөөн тохиролцооны нэг бөгөөд хоёр талын олон зуун гэр бүлд баярт мэдээ авчрах төлөвтэй байна. Хоригдлуудын нэрсийн жагсаалтыг талууд эцэслэн тохиролцож байгаа ажээ.\n\nҮүний зэрэгцээ байлдааны ажиллагаа үргэлжилж, Украины Харьков мужид Оросын дроны цохилтын улмаас дөрвөн хүн амиа алдсан талаар мужийн прокурор мэдээлсэн байна. Энэ нь энх тайвны хэлэлцээ болон фронтын бодит байдал зэрэгцэн оршсоор буйг харуулж байна.\n\nАжиглагчид хоригдол солилцоо нь итгэлцлийг сэргээх жижиг алхам байж болох ч гал зогсоох хэлэлцээнд дорвитой ахиц гараагүй хэвээр байгааг тэмдэглэж байна.", "textEn": "Russia and Ukraine are set to exchange 700 prisoners of war each in Belarus on 30 and 31 December, according to Ukrainian negotiator Davyd Arakhamia, Russian negotiator Vladimir Medinsky and President Trump. It would be one of the largest prisoner swaps of recent months.\n\nThe exchange is one of the few humanitarian agreements reached amid the long-running war and is expected to bring long-awaited news to hundreds of families on both sides. The two sides were finalising the lists of prisoners to be released.\n\nAt the same time, fighting continued: Russian drone attacks in Ukraine's Kharkiv region killed four people, according to regional prosecutors. The contrast underlines how diplomacy and battlefield realities continue side by side.\n\nObservers note that prisoner exchanges can serve as a small step toward rebuilding trust, but no significant progress has yet been made toward a ceasefire agreement between the two countries.", "time": "15 мин", "timeEn": "15 min", "title": "Орос, Украин хоёр тал тус бүр 700 хоригдол солилцохоор тохиролцжээ", "titleEn": "Russia and Ukraine agree to exchange 700 prisoners of war each"}, {"cat": "delhii", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/9358060%20Sea%20Cargo%20Express%20in%20Bergen.jpg?width=760", "text": "Хормузын хоолойгоор дамжин өнгөрч байсан хоёр танкер Оманы ойролцоо халдлагад өртсөн талаар Их Британийн тэнгисийн худалдааны ажиллагааны төв мэдээллээ. АНУ-ын цэргийнхэн мина тавихыг завдсан байж болзошгүй Ираны тэнгисийн дроныг устгаснаа мэдэгдсэн байна.\n\nХоолой нь дэлхийн нефтийн тээвэрлэлтийн хамгийн чухал зангилаа бөгөөд өдөр бүр дэлхийн газрын тосны хэрэглээний тавны нэг орчим нь энэ нарийн усан замаар дамждаг. Аюулгүй байдлын эрсдэл өссөн нь нефтийн үнийг баррель нь 90 ам.долларын орчимд барьж байна.\n\nНям гарагт Оманы Хасабаас зүүн хойш 18 далайн милийн зайд үл мэдэгдэх сум танкерт оногдсон ч багийн гишүүд бүгд аюулгүй байсныг Британийн тэнгисийн аюулгүй байдлын агентлаг мэдээлжээ. Тээвэрлэгч компаниуд бүс нутагт хамгаалалтаа чангатгаж, зарим нь маршрутаа эргэн харж байна.\n\nЭрчим хүчний зах зээлийн шинжээчид халдлага үргэлжилбэл үнэ цаашид өсөж, дэлхийн эдийн засагт инфляцын дарамт нэмэгдэх эрсдэлтэйг анхааруулж байна.", "textEn": "Two tankers were struck near Oman while passing through the Strait of Hormuz, according to the UK Maritime Trade Operations centre, and the US military said it destroyed an Iranian sea drone suspected of trying to lay mines in the waterway.\n\nThe strait is the world's most important oil transit chokepoint, carrying roughly a fifth of global petroleum consumption every day. Rising security risks have kept oil prices near 90 dollars a barrel.\n\nBritain's maritime security agency said an unidentified projectile struck a tanker about 18 nautical miles northeast of Khasab, Oman, on Sunday, with all crew safe. Shipping companies have tightened security in the area, and some are reviewing their routes.\n\nEnergy market analysts warn that continued attacks could push prices higher and add inflationary pressure to the global economy, while any disruption to flows through the strait would be felt far beyond the region.", "time": "15 мин", "timeEn": "15 min", "title": "Хормузын хоолойд танкерууд халдлагад өртөж, нефтийн үнэ 90 ам.долларын орчимд хадгалагдаж байна", "titleEn": "Tanker attacks in the Strait of Hormuz keep oil near 90 dollars"}, {"cat": "delhii", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/20130218%20094614%20Bangladesh%20Street%20-%20Dhaka.jpg?width=760", "text": "Бангладешийн Ерөнхий сайд асан Шейх Хасина Энэтхэгээс эх орондоо хилээр нэвтрэх гэж оролдсон ч нэвтрүүлсэнгүй буцаагдсан байна. Тэрээр 2024 онд албан тушаалаасаа огцорсноос хойш Энэтхэгт амьдарч байсан юм.\n\nХасина даваа гарагт Баруун Бенгалийн Петраполе боомтоос Бенгаполе руу нэвтрэх гэж оролдсон бөгөөд түүний дэмжигчид оролцсон мөргөлдөөний улмаас Гопалганж хотын орчимд дор хаяж долоон хүн амиа алдаж, 60 гаруй хүн шархадсан талаар цагдаа болон эмнэлгийн албаныхан мэдээлжээ. Нөхцөл байдал хилийн бүсэд хурцадмал хэвээр байна.\n\nХасинагийн эргэн ирэх оролдлого нь Бангладешийн улс төрийн тогтворгүй байдлыг дахин сөхөж, түүний намын дэмжигчид болон эрх баригчдын хоорондын зөрчлийг гүнзгийрүүлж болзошгүй байна. Түүний эсрэг эх орондоо эрүүгийн хэрэг үүсгэсэн байдаг.\n\nОлон улсын ажиглагчид Бангладешийн талуудыг хүчирхийллээс татгалзаж, улс төрийн яриа хэлэлцээ хийх замаар хямралыг шийдвэрлэхийг уриалж байна.", "textEn": "Former Bangladeshi Prime Minister Sheikh Hasina was not allowed to cross back into her country from India, where she has lived since she was ousted in 2024. She said she was turned back at the Petrapole crossing in West Bengal as she tried to enter through Benapole on Monday.\n\nAt least seven people were killed and more than 60 injured in clashes involving her supporters near Gopalganj, according to police and hospital officials. Tensions remain high in the border area.\n\nHasina's attempted return has reopened questions about Bangladesh's political stability and risks deepening the divide between her party's supporters and the current authorities. Criminal cases against her are pending in Bangladesh.\n\nInternational observers have urged all sides in Bangladesh to refrain from violence and resolve the political crisis through dialogue, as the country continues its uneasy transition.", "time": "12 мин", "timeEn": "12 min", "title": "Шейх Хасина Бангладешийн хилээр нэвтрэх гэж оролдсон ч буцаагдлаа", "titleEn": "Sheikh Hasina turned back at the Bangladesh border"}, {"cat": "delhii", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Dhaulagiri%2C%20Snowstorm%2C%20Himalaya%2C%20Nepal.jpg?width=760", "text": "Энэтхэгийн Жамму, Кашмир болон Ладакх нутгаар бямба гарагаас хойш сүүлийн арван жилд тохиогоогүй их цас орж, цасан нуранги, хөрсний гулгалт, чулуу нурсан тохиолдлууд олон газарт гарлаа. Цасны улмаас уулын зам, даваанууд хаагдаж, олон тосгон гадаад ертөнцөөс тусгаарлагдаад байна.\n\nАврах албад хаагдсан замд гацсан зорчигчдыг нүүлгэн шилжүүлэх, цахилгаан хангамжийг сэргээхээр ажиллаж байгаа ч цаг агаарын байдал хүнд хэвээр байна. Зарим нутгаар цасны зузаан ердийн хэмжээнээс хол давж, байшин барилгын дээвэрт ачаалал үүсгэжээ.\n\nНутгийн эрх баригчид иргэдийг шаардлагагүй тохиолдолд аялахгүй байхыг уриалж, цасан нуранги үүсэх эрсдэлтэй бүсүүдэд онцгой анхаарал хандуулж байна. Сургуулиудыг түр хааж, нислэгүүд ч саатаад байна.\n\nЦаг уурчид ойрын өдрүүдэд дахин цас орох төлөвтэйг мэдээлж байгаа бөгөөд сэргээн босголтын ажил цаг агаар сайжирсны дараа эрчимжих төлөвтэй байна.", "textEn": "Kashmir's heaviest December snowfall in about a decade has triggered avalanches, landslides and rockfalls across Jammu and Kashmir and Ladakh since Saturday. Mountain roads and passes have been closed, leaving many villages cut off from the outside world.\n\nRescue services are working to evacuate travellers stranded on blocked roads and restore power supplies, but conditions remain severe. In some areas snow depth has far exceeded normal levels, putting heavy loads on rooftops.\n\nLocal authorities have urged residents not to travel unless necessary and to be especially careful in avalanche-prone zones. Schools have been temporarily closed and flights disrupted.\n\nForecasters say more snow is expected in the coming days, and recovery work is likely to intensify once the weather improves. The extreme snowfall caps a year of increasingly volatile weather across the Himalayan region.", "time": "12 мин", "timeEn": "12 min", "title": "Кашмирт сүүлийн арваад жилийн хамгийн их цас орж, цасан нуранги үүслээ", "titleEn": "Deadly snowfall cuts off Kashmir in heaviest December snow for a decade"}, {"cat": "sport", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Naadam%20Wrestlers%20-%202010.jpg?width=760", "text": "Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээн мандуулсны 115 жилийн ойд зориулсан «Ерөнхийлөгчийн цом»-ын барилдаанд Улсын аварга О.Хангай долоо давж түрүүллээ. Ховд аймгийн харьяат тэрээр 2018 онд анх энэ цомыг өргөж байсан бөгөөд найман жилийн дараа дахин түрүүлсэн тав дахь бөх боллоо.\n\nШинээр Улсын начин цол хүртсэн Н.Амгаланбаатар зургаагийн даваанд Улсын гарди М.Лхагвагэрэлийг давж, үзүүрлэсэн нь энэ удаагийн барилдааны гэнэтийн үр дүн байв. Хангай хагас шигшээд Улсын арслан Б.Бат-Өлзийг давж, шийдвэрлэх даваанд шалгарсан байна. Цомыг Ерөнхийлөгчийн үүрэг гүйцэтгэгч, УИХ-ын дарга С.Бямбацогт гардуулжээ.\n\nДөрвөн жилийн допингийн шийтгэлийн дараа эргэн ирсэн Улсын гарди М.Бадарч эхний даваанд унасан нь мөн анхаарал татсан үйл явдал байв.\n\nМөн энэ өдөр чөлөөт бөхийн дасгалжуулагч Ц.Гантөгс Монгол Улсын Гавьяат дасгалжуулагч, бөхчүүд Э.Даваанасан, Э.Сумъяа, З.Занабазар нар Гавьяат тамирчин цол хүртсэн байна.", "textEn": "State Champion O. Khangai won the President's Cup on 29 December, taking seven rounds in the ranked wrestling tournament marking 115 years since independence was restored. The Khovd native, who first won the cup in 2018, became the fifth wrestler to claim it twice.\n\nNewly titled State Falcon N. Amgalanbaatar finished as the surprise runner-up after defeating State Garuda M. Lkhagvagerel in round six. Khangai eliminated State Lion B. Bat-Ulzii in the semifinals. Acting President and Speaker S. Byambatsogt presented the cup to the winner.\n\nState Garuda M. Badarch, returning after a four-year doping suspension, lost in the opening round — another talking point of the tournament.\n\nThe day also brought state honours for freestyle wrestling: coach Ts. Gantugs was named Merited Coach of Mongolia, while wrestlers E. Davaanasan, E. Sumiya and Z. Zanabazar received the title of Merited Athlete.", "time": "15 мин", "timeEn": "15 min", "title": "Улсын аварга О.Хангай «Ерөнхийлөгчийн цом»-ыг найман жилийн дараа дахин өргөлөө", "titleEn": "State Champion O. Khangai reclaims the President's Cup after eight years"}, {"cat": "soyol", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2018-08-11%20160336%20Ulaanbaatar%20Opera%20anagoria.jpg?width=760", "text": "Үндэсний эрх чөлөө, тусгаар тогтнолоо сэргээн мандуулсны 115 жилийн ойг тохиолдуулан соёл урлагийн салбарынханд төрийн дээд цол, шагнал гардууллаа. Дуурийн дуучин Өнөшихбаярын Уянга Монгол Улсын Ардын жүжигчин, жүжигчин М.Саранцэцэг Гавьяат жүжигчин цол хүртсэн байна.\n\nУлсын дуурь, бүжгийн эрдмийн театрын гоцлол дуучин Уянга нь дэлхийн болон үндэсний түүхэн дууриудад бүтээсэн дүрүүдээрээ сонгодог урлагт оруулсан хувь нэмрийг нь үнэлэн энэхүү цолыг хүртжээ. Тэрээр 2002 онд Соёл урлагийн их сургуулийг төгсөж, дараа нь Новосибирскийн Глинкагийн нэрэмжит консерватори болон Италид суралцсан бөгөөд Тоска, Мими, Виолетта, Аида зэрэг алдартай дүрүүдийг бүтээсэн юм.\n\n«Хэцүү анги» киноны Сүнжид багшийн дүрээр олонд танигдсан Саранцэцэг 1985 онд кино, драмын чиглэлээр суралцаж төгссөн бөгөөд 1987 оноос дэлгэцийн уран бүтээлд оролцож, арав орчим бүтээлд дүр бүтээн, продакшны менежерээр ч ажилладаг байна.\n\nТөрийн шагнал гардуулах ёслол нь жил бүрийн онцлох үйл явдлын нэг бөгөөд энэ удаа урлаг, соёлын олон зүтгэлтэн хөдөлмөрөө үнэлүүллээ.", "textEn": "Opera soloist Unushikhbayar Uyanga received the title of People's Artist of Mongolia, and actress M. Sarantsetseg was named Merited Actor, as state honours went to arts and culture figures on 29 December, marking 115 years since the restoration of independence.\n\nUyanga, of the State Academic Theatre of Opera and Ballet, was recognised for her contribution to classical art and her roles in world and national historical operas. She graduated from the University of Culture and Arts in 2002, then studied at Novosibirsk's Glinka Conservatory and in Italy. Her roles include Tosca, Mimi, Violetta and Aida.\n\nSarantsetseg, widely known as teacher Sunjid in the film 'Difficult Class', completed film and drama studies in 1985. She began her screen career in 1987, has appeared in about ten productions and also works as a production manager.\n\nThe state awards ceremony is one of the year's highlights, and this year many cultural figures saw their work recognised.", "time": "12 мин", "timeEn": "12 min", "title": "Дуурийн дуучин У.Уянга Ардын жүжигчин, жүжигчин М.Саранцэцэг Гавьяат жүжигчин боллоо", "titleEn": "Opera soloist Uyanga named People's Artist; actress Sarantsetseg honoured"}, {"cat": "tech", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Integrated%20circuit%20on%20microchip.jpg?width=760", "text": "АНУ-ын Ерөнхийлөгч Дональд Трамп дэвшилтэт хиймэл оюуны чип болон чип үйлдвэрлэлийн тоног төхөөрөмжийг Хятадад борлуулах хязгаарлалтыг чангатгасан Экспортын хяналтыг шинэчлэх тухай хуулийг гарын үсэг зурахгүй, мөн хориг тавихгүй гэж мэдэгдлээ. Ингэснээр хууль нэгдүгээр сарын 1-нээс түүний гарын үсэггүйгээр хүчин төгөлдөр болох юм.\n\nХуулийн төслийг Төлөөлөгчдийн танхим 331-0 саналаар, Сенат санал нэгтэй баталсан нь хоёр намын ховорхон нэгдмэл байр суурийг харуулж байна. Трамп хуулийг шаардлагагүй гэж үзэж, АНУ-Хятадын харилцаанд ноцтой хохирол учруулж болзошгүй хэмээн шүүмжилсэн ч Конгрессын дийлэнх олонхийн өмнө хориг тавих нь үр дүнгүй гэж тооцоолсон бололтой.\n\nТайваний Гадаад хэргийн яам Трампын хуулийн талаар байр суурь илэрхийлэхдээ Тайвань нь Хятадын нэг хэсэг гэсэн түүний үгийг няцаажээ. Энэ нь чипийн асуудал нь геополитикийн өргөн хүрээний маргаантай салшгүй холбоотойг харуулж байна.\n\nХязгаарлалт нь Nvidia зэрэг чип үйлдвэрлэгчдийн Хятадын зах зээлд нэвтрэх боломжид нөлөөлж, дэлхийн хагас дамжуулагчийн нийлүүлэлтийн сүлжээг цаашид ч хэлбэржүүлэх төлөвтэй байна.", "textEn": "US President Donald Trump says he will neither sign nor veto the Export Controls Modernization Act, which tightens limits on sales of advanced AI chips and chipmaking equipment to China. The bill passed the House 331-0 and the Senate unanimously, and will become law on 1 January without his signature.\n\nThe unanimous votes show rare bipartisan unity on technology competition with China. Trump called the bill unnecessary and likely to do serious damage to US-China relations, but appears to have calculated that a veto would be overridden by Congress's overwhelming majorities.\n\nTaiwan's foreign ministry rejected comments by Trump, made while criticising the chip bill, that Taiwan is part of China — underlining how the chip question is inseparable from wider geopolitical disputes.\n\nThe curbs will affect chipmakers such as Nvidia and their access to the Chinese market, and are set to keep shaping the global semiconductor supply chain in the years ahead.", "time": "15 мин", "timeEn": "15 min", "title": "АНУ-ын хиймэл оюуны чипийн экспортын хязгаарлалт Трампын гарын үсэггүйгээр хууль болох нь", "titleEn": "US chip export curbs on China to become law without Trump's signature"}, {"cat": "oron-nutag", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Khokh%20Nuur%20Dornod%20Mongolia.jpg?width=760", "text": "Түймэрт өртсөн Дорнод аймгийн Халхгол сумын нутаг дахь Нөмрөгийн дархан цаазат газарт тавьсан өвсөн дээр зэрлэг амьтад олноороо цугларч байгааг камерын бичлэгээр баталгаажууллаа. Засгийн газрын шийдвэрийн дагуу Байгаль орчин, уур амьсгалын өөрчлөлтийн яам болон Дорнод аймгийн Засаг даргын Тамгын газар арванхоёрдугаар сарын 19-нөөс тэжээл тавьж эхэлсэн байна.\n\n«Барс Тал» компани их цас орсон ч найман өдрийн турш дөрвөн байршлын 25 цэгт 15,000 боодол өвс байршуулжээ. Цаашид төв хэсгээс зүүн зах руу чиглэн тэжээл тавих ажил үргэлжлэх юм. Сайд Ц.Сандаг-Очир арванхоёрдугаар сарын 26-27-нд ажлын хэсгийг ахлан газар дээр нь ажиллаж, суурьшлын бүс рүү дөхсөн амьтдыг үймүүлэх, хууль бусаар агнахаас хамгаалахыг уриалсан байна.\n\nНөмрөгийн түймэр байгаль орчинд 3.6 их наяд төгрөгийн хохирол учруулсан нь тогтоогдсон бөгөөд өвлийн хүнд нөхцөлд амьтдын амьд үлдэх боломжийг нэмэгдүүлэх нь тэжээл тавих ажлын гол зорилго юм.\n\nБайгаль хамгаалагчид түймрийн дараах сэргээн босголт олон жил шаардах тул амьтдыг хамгаалах, тэжээх ажлыг тогтмол үргэлжлүүлэх шаардлагатайг онцолж байна.", "textEn": "Wild animals are feeding in large numbers at hay sites in the fire-hit Nomrog Strictly Protected Area in Khalkhgol soum, Dornod province, with camera footage confirming their presence. The environment ministry and the Dornod Governor's Office began the government-ordered feeding on 19 December.\n\nBars Tal LLC placed 15,000 bales at 25 points in four locations over eight days despite heavy snow. Further feeding is planned from the central area toward the eastern edge of the reserve. Environment and Climate Change Minister Ts. Sandag-Ochir, who led a working group there on 26-27 December, also urged protecting animals that stray toward settlements from disturbance and poaching.\n\nThe Nomrog fire was found to have caused 3.6 trillion tugriks in environmental damage, and the feeding programme aims to improve animals' chances of surviving the harsh winter.\n\nConservationists stress that post-fire recovery will take many years, so protecting and feeding wildlife must continue on a regular basis.", "time": "15 мин", "timeEn": "15 min", "title": "Дорнод: Түймэрт өртсөн Нөмрөгийн дархан цаазат газарт зэрлэг амьтад өвсөнд цугларч байна", "titleEn": "Dornod: Wildlife flock to hay sites in fire-hit Nomrog protected area", "region": "dornod"}];

const RATES = {"date": "2026-12-30", "items": [{"code": "USD", "mnt": 3629.48, "chg": 0}, {"code": "EUR", "mnt": 3876.47, "chg": 0}, {"code": "JPY", "mnt": 22.31, "chg": 0}, {"code": "CNY", "mnt": 543.06, "chg": 0}, {"code": "KRW", "mnt": 2.71, "chg": 0}, {"code": "RUB", "mnt": 44.23, "chg": 0}, {"code": "GBP", "mnt": 4631.58, "chg": 0}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -18,
    "code": 2
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 2,
    "code": 0
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -5,
    "code": 0
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -6,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": -2,
    "code": 71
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
