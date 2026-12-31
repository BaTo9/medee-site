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

// ===== Бодит мэдээнүүд (2027-01-01) — өдөр бүр шинэчлэгдэнэ =====
const ARTICLES = [{"cat": "uls-tor", "id": 1, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848443863161%29.jpg?width=1000", "text": "2027 оны нэгдүгээр сарын 1-нээс нийгмийн даатгалын сангаас олгодог тэтгэвэр болон цэргийн тэтгэвэр 10 хувиар нэмэгдэж эхэллээ. Засгийн газрын шийдвэрээр бүрэн тэтгэврийн болон цэргийн тэтгэврийн доод хэмжээ 769,000 төгрөгөөс 845,900 төгрөг болж, хувь тэнцүүлэн тогтоосон тэтгэврийн доод хэмжээ 652,400 төгрөгөөс 717,640 төгрөг болж өслөө.\n\nЭнэ нэмэгдэл нь тэтгэврийн зөрүүг бууруулах, ахмад настны худалдан авах чадварыг инфляцын түвшинтэй уялдуулан хамгаалах зорилготой гэж Гэр бүл, хөдөлмөр, нийгмийн хамгааллын яам мэдээллээ. Тэтгэвэр бодох цалингийн дээд хэмжээг 2.4 сая төгрөг болгон шинэчилснээр 142.3 мянган ахмадын сарын тэтгэвэр дунджаар 192,300 төгрөгөөр нэмэгдэх тооцоо гарчээ.\n\nШаардагдах нийт 994 тэрбум төгрөгийг Нийгмийн даатгалын сангийн 2027 оны төсөвт тусган баталсан бөгөөд дундаж тэтгэвэр 1 сая 335 мянган төгрөгт хүрэхээр байна. Нийгмийн даатгалын байгууллага 539 мянган тэтгэвэр авагчийн нэмэгдлийг олгох бэлтгэлийг хангасан гэж мэдээлсэн.\n\nМөн 2027 онд шинээр тэтгэвэр тогтоолгох 35.7 мянган иргэний тэтгэврийг шинэчилсэн итгэлцүүрээр тооцох бөгөөд үүнээс 13.8 мянган хүний тэтгэвэр өсөж тогтоогдоход 11.1 тэрбум төгрөг нэмж зарцуулна. Жирэмсний болон амаржсаны тэтгэмжид 26 тэрбум, ажилгүйдлийн тэтгэмжид 27 тэрбум төгрөгийн санхүүжилтийг мөн бүрэн шийдвэрлэж, нэгдүгээр сарын 1-нд олгохоор болсон байна.", "textEn": "From 1 January 2027, pensions paid from the social insurance fund and military pensions rise by 10 percent. Under the Cabinet decision, the minimum full pension and military pension increase from 769,000 tugriks to 845,900 tugriks, while the minimum pro-rata pension rises from 652,400 tugriks to 717,640 tugriks.\n\nThe Ministry of Family, Labour and Social Protection said the increase aims to narrow pension gaps and protect older people's purchasing power in line with inflation. Updating the salary ceiling used to calculate pensions to 2.4 million tugriks is expected to raise the monthly pensions of 142,300 older people by an average of 192,300 tugriks.\n\nA total of 994 billion tugriks needed for the measures has been included in the Social Insurance Fund's 2027 budget, and the average pension is expected to reach 1,335,000 tugriks. Social insurance offices said preparations were made to pay the increase to 539,000 pension recipients.\n\nPensions newly awarded to 35,700 people in 2027 will be calculated with updated coefficients, with an extra 11.1 billion tugriks raising the pensions of 13,800 of them. Funding was also fully secured for maternity benefits worth 26 billion tugriks and unemployment benefits worth 27 billion tugriks, both to be paid on 1 January.", "time": "20 мин", "timeEn": "20 min", "title": "Тэтгэвэр 10 хувиар нэмэгдэж, бүрэн тэтгэврийн доод хэмжээ 845,900 төгрөг боллоо", "titleEn": "Pensions rise 10 percent as the minimum full pension reaches 845,900 tugriks"}, {"cat": "ediin-zasag", "id": 2, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Oyu%20Tolgoi%20-%20Shaft%201%202%20and%205.JPG?width=760", "text": "Улсын Их Хурлын 2026 оны арванхоёрдугаар сарын 31-ний үдээс хойших чуулганаар Оюу толгой ордоос 2027 онд Монголын талд ногдох үр өгөөжийг иргэдэд хүртээх тухай хуулийн төслийг эцэслэн батлах санал хураалт явууллаа. Санал хураалтад 90 гишүүн оролцож, 81.1 хувь нь дэмжсэнээр хууль батлагдаж, энэ өдрөөс эхлэн дагаж мөрдөх боллоо.\n\nӨдрийн эхэнд чуулган хуулийн төслийн эцсийн хэлэлцүүлгийг хийж, гишүүдийн асуулт дууссаны дараа бэлтгэл хангуулах асуудлыг Эдийн засгийн байнгын хороонд шилжүүлж байсан юм. Ийнхүү намрын чуулганы сүүлийн өдөр энэ асуудал эцэслэн шийдэгдлээ.\n\nХууль нь Оюу толгойн ордын 2027 оны үр өгөөжийг иргэдэд хүртээх нэг удаагийн зохицуулалт гэдгээрээ онцлогтой. Төслийн хэлэлцүүлгийн явцад гишүүд ногдол ашиг хүртээх хэлбэр, хугацаа болон иргэдэд хүрэх бодит үр нөлөөний талаар байр сууриа илэрхийлж байв.\n\nМөн өдрийн чуулганаар Хүний эрхийн үндэсний комиссын даргыг томилох асуудлыг үргэлжлүүлэн хэлэлцсэн нь оны сүүлийн өдрийн парламентын ажил олон чухал шийдвэрээр үргэлжилснийг харууллаа.", "textEn": "At its afternoon plenary sitting on 31 December 2026, Parliament held the final vote on the bill to share with citizens the benefits accruing to Mongolia from the Oyu Tolgoi deposit in 2027. Ninety members took part and 81.1 percent supported it, so the law was finally adopted and takes effect from that day.\n\nEarlier in the day the plenary had held the final reading, and after members' questions it referred preparatory work to the Economic Standing Committee. The issue was thus settled on the last day of the autumn session.\n\nThe law is notable as a one-off arrangement for passing Oyu Tolgoi's 2027 benefits to citizens. During the debates, members set out views on the form and timing of any dividend-style payment and on the real effect it should have for households.\n\nThe same day's sitting also continued discussion of appointing the chair of the National Human Rights Commission, showing that Parliament's work on the final day of the year covered several major decisions.", "time": "15 мин", "timeEn": "15 min", "title": "Оюу толгойн 2027 оны үр өгөөжийг иргэдэд хүртээх тухай хуулийг эцэслэн баталлаа", "titleEn": "Parliament finally adopts law to share Oyu Tolgoi's 2027 benefits with citizens"}, {"cat": "uls-tor", "id": 3, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Parliament%20Building%2C%20Ulaanbaatar%2C%20Mongolia%20%2848443863161%29.jpg?width=760", "text": "2027 оны нэгдүгээр сарын 1-нээс Монгол Улсад нийт 11 хууль болон хуульд оруулсан нэмэлт, өөрчлөлт хүчин төгөлдөр мөрдөгдөж эхэллээ. Өөрчлөлтүүд төсөв, татвар, нийгмийн даатгал, гэр бүл, хөдөө аж ахуй болон төрийн өмчит компанийн засаглалын салбарыг хамарч байна.\n\nХувь хүний орлогын албан татварын өөрчлөлтөөр жилийн татвар ногдуулах орлогын эхний 9.504 сая төгрөгт буюу сарын 792 мянган төгрөгтэй тэнцэх хэсэгт тэг хувийн татвар ногдуулах боллоо. Энэ нь бага орлоготой иргэдийн татварын ачааллыг шууд бууруулах зохицуулалт юм.\n\nНэмэгдсэн өртгийн албан татвар төлөгчөөр заавал бүртгүүлэх борлуулалтын орлогын босго 50 сая төгрөгөөс 400 сая төгрөг болж нэмэгдлээ. Аж ахуйн нэгжийн орлогын албан татварын шатлал ч шинэчлэгдэж, 6 тэрбум төгрөг хүртэлх орлогод 10 хувь, 6-10 тэрбумын хэсэгт 15 хувь, түүнээс давсан хэсэгт 25 хувь ногдуулна.\n\nАжилгүйдлийн тэтгэмжийг өмнөх есөн сарын бус, шимтгэл төлсөн сүүлийн 12 сарын цалингийн дунджаар тооцох болсон бол Гэр бүлийн тухай хуулийг шинэчилсэн найруулгаар мөрдөж эхэллээ. Төрийн өмчит компанийн засаглалын хуулиар ТУЗ-ийн гишүүдийг нээлттэй сонгон шалгаруулалтаар томилох шаардлага ч хэрэгжиж эхэлж байна.", "textEn": "From 1 January 2027, a total of 11 laws and amendments enter into force in Mongolia. The changes cover the budget, taxation, social insurance, family relations, agriculture and the governance of state-owned companies.\n\nUnder the personal income tax change, the first 9.504 million tugriks of annual taxable income, equivalent to 792,000 tugriks a month, is now taxed at zero percent. The measure directly reduces the tax burden on low-income earners.\n\nThe sales threshold for mandatory VAT registration rises from 50 million tugriks to 400 million tugriks. Corporate income tax bands are also updated: 10 percent applies to income up to 6 billion tugriks, 15 percent to the portion between 6 and 10 billion, and 25 percent above that.\n\nUnemployment benefits will now be calculated from the average salary of the last 12 months of contributions rather than nine months, and the Family Law begins to apply in its revised form. The state company governance law's requirement for open, competitive selection of board members also starts to take effect.", "time": "18 мин", "timeEn": "18 min", "title": "Шинэ оноос 11 хууль хэрэгжиж, бага орлоготой иргэдийн орлогын татвар тэглэгдэнэ", "titleEn": "Eleven laws take effect in the new year as income tax is zeroed for low earners"}, {"cat": "niigem", "id": 4, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Bukchon-ro%2011-gil%20street%20with%20hanok%20houses%20at%20blue%20hour%20in%20Bukchon%20Hanok%20Village%20Seoul.jpg?width=760", "text": "2027 оны нэгдүгээр сарын 1-нээс БНСУ-ын визээс татгалзсан хариу авсан иргэн өмнөх шиг гурван сар хүлээхгүйгээр нэг сарын дараа дахин мэдүүлэх боломжтой боллоо. Энэ өөрчлөлтийг БНСУ-аас Монгол Улсад суугаа Элчин сайд Чой Жин Вон арванхоёрдугаар сарын 28-нд сэтгүүлчдэд танилцуулсан байна. Харин гэрлэлт цагаачлалын F-6 визийн хувьд татгалзсанаас хойш зургаан сар хүлээх нөхцөл хэвээр үлдлээ.\n\nХамгийн том хөнгөлөлт нь Солонгост ойр ойрхон зорчдог хүмүүст хамаарна. Өмнөх нэг жилд БНСУ-д хоёр ба түүнээс дээш удаа, нэг удаад 15 хоногоос, нийт 45 хоногоос хэтрэхгүй зорчиж, хууль зөрчөөгүй иргэн энгийн аяллын C-3-9 визийг хялбаршуулсан журмаар мэдүүлж болно. Ийм мэдүүлгийг тусад нь хүлээн авч, ажлын таван өдөрт хянаж, 30 хүртэл хоногийн виз олгохоор болжээ.\n\nВиз мэдүүлэх ажлыг нэгдүгээр сарын 1-нээс Солонгосын виз мэдүүлгийн төв KVAC хариуцаж, мөн бүртгэлтэй 19 байгууллагаар дамжуулан мэдүүлэх боломжтой. Эмчилгээний C-3-3 визийн шаардлага ч хөнгөлөгдөж, эмнэлгийн урилгыг хуулбараар өгөх боломжтой болсон байна.\n\nГэхдээ хуурамч баримт өгсөн нь тогтоогдвол тухайн иргэний виз мэдүүлэх эрхийг гурван жилээр хязгаарлахыг Элчин сайдын яам анхаарууллаа.", "textEn": "From 1 January 2027, a person refused a South Korean visa can reapply after one month instead of three. Ambassador Choi Jin Won presented the changes to journalists on 28 December. For the F-6 marriage migrant visa, however, the six-month wait after a refusal remains unchanged.\n\nThe biggest easing applies to frequent short-term travellers. Citizens who visited South Korea at least twice in the past year, staying no more than 15 days per trip and 45 days in total without breaking the law, can apply for the ordinary C-3-9 tourist visa under a simplified procedure. Such applications are handled separately, reviewed within five working days, and can receive a visa of up to 30 days.\n\nFrom 1 January, applications are handled by the Korea Visa Application Center, KVAC, and through 19 registered agencies. Requirements for the C-3-3 medical visa were also eased, allowing a copy rather than the original of a hospital invitation.\n\nThe embassy warned, however, that anyone found to have submitted false documents will have their right to apply for a Korean visa restricted for three years.", "time": "12 мин", "timeEn": "12 min", "title": "БНСУ-ын визээс татгалзсан иргэн нэг сарын дараа дахин мэдүүлэх боломжтой боллоо", "titleEn": "South Korea cuts visa reapplication wait to one month from January 1"}, {"cat": "niigem", "id": 5, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/National-Capitol-and-classic-cars-in-Havana-Cuba-225-031-061A.jpg?width=760", "text": "АНУ-ын Кубад өгсөн цохилтын дараа Монгол Улсын Засгийн газар тус улсад байгаа иргэд, оюутнуудаа аюулгүй, шуурхай эх оронд нь авчрах шийдвэр гаргалаа. Ерөнхий сайд Н.Учрал Гадаад харилцааны сайд Б.Батцэцэгт энэ ажлыг зохион байгуулах үүрэг өгч, зардлыг Засгийн газрын нөөц сангаас гаргахаар болсон байна.\n\nГадаад харилцааны яамны мэдээллээр Кубад нийт 21 монгол иргэн байгаа бөгөөд тэдгээрийн 15 нь оюутан, хоёр нь жуулчин, үлдсэн нь Элчин сайдын яамны ажилтнууд юм. Тэднийг Элчин сайдын яаманд байрлуулсан гэж мэдээлжээ.\n\nЦохилтын талаарх мэдээлэл олон улсын анхаарлыг татаж, Хятад зэрэг улс АНУ-ын ажиллагааг буруушаасан байр суурь илэрхийлсэн нь бүс нутгийн нөхцөл байдлыг улам хурцатгалаа. Ийм үед иргэдээ татан авах шийдвэр нь консулын хамгааллын шуурхай арга хэмжээ болж байна.\n\nИргэдийг яг хэзээ, ямар чиглэлээр авчрах талаарх дэлгэрэнгүй хуваарийг албаныхан хараахан зарлаагүй байна. Гадаад харилцааны яамнаас нэмэлт мэдээлэл өгөх хүлээлттэй байна.", "textEn": "After the United States' strike on Cuba, Mongolia's government decided to bring its citizens and students there home safely and promptly. Prime Minister N. Uchral instructed Foreign Minister B. Battsetseg to organise the operation, with costs covered from the government's reserve fund.\n\nAccording to the Foreign Ministry, 21 Mongolians are in Cuba: 15 students, two tourists and embassy staff. They were reported to have been accommodated at the embassy.\n\nNews of the strike drew international attention, with countries including China condemning the US operation, further raising tensions in the region. In that setting, the decision to evacuate citizens is a prompt consular protection measure.\n\nOfficials have not yet announced a detailed timetable or route for bringing the group home. Further information is expected from the Ministry of Foreign Affairs.", "time": "10 мин", "timeEn": "10 min", "title": "Кубад байгаа 21 монгол иргэнийг эх оронд нь авчрахаар шийдвэрлэлээ", "titleEn": "Government decides to bring home 21 Mongolians from Cuba"}, {"cat": "delhii", "id": 6, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Solomianska%20Street%20in%20winter%2C%20Kyiv%2C%20Ukraine.jpg?width=760", "text": "Орос, Украин хоёр тал шинэ жилийн гал зогсоох дэглэмийг зөрчсөн гэж пүрэв гарагт бие биеэ буруутгалаа. Энэ мэдэгдлүүд нь хоёр талын хооронд явагдсан хоригдол солилцооны томоохон ажиллагааны дөрөв дэх үе шат дууссаны дараа гарсан байна.\n\nӨмнө нь хоёр тал шинэ жилийн үеэр 48 цагийн гал зогсоох тохиролцоонд хүрч, арванхоёрдугаар сарын 31-нээс түр эвлэрэл хэрэгжиж эхэлсэн гэж мэдээлэгдэж байв. Гэсэн ч талууд тус бүр нөгөөгийнхөө үйлдлийг зөрчил гэж үзэж байгаагаа зарласан нь эвлэрэл ямар эмзэг болохыг харууллаа.\n\nХоригдол солилцоо үргэлжилж байгаа нь дайны нөхцөлд ч хүмүүнлэгийн сувгууд бүрэн тасраагүйг харуулж байна. Гэхдээ гал зогсоолтын талаарх зөрүүтэй мэдэгдлүүд нь цаашдын яриа хэлэлцээнд итгэлцэл дутагдаж байгааг илтгэж байна.\n\nНөхцөл байдал цаашид хэрхэх нь эвлэрлийн хугацаа дууссаны дараах талуудын үйлдлээс шалтгаална. Олон улсын ажиглагчид шинэ оны эхний өдрүүдэд фронтын шугам болон дипломат мэдэгдлүүдийг анхааралтай ажиглаж байна.", "textEn": "Russia and Ukraine accused each other on Thursday of violating a New Year ceasefire, as the warring sides completed the fourth stage of a large prisoner-of-war exchange.\n\nThe two sides had earlier been reported to have agreed a 48-hour ceasefire for the New Year, beginning on 31 December. Yet each side then described the other's actions as violations, showing how fragile the truce was.\n\nThe continuing prisoner exchange shows that humanitarian channels have not completely broken down even during the war. At the same time, the conflicting statements about the ceasefire underline the lack of trust in any further talks.\n\nWhat happens next will depend on the sides' actions after the truce period ends. International observers are watching the front lines and diplomatic statements closely in the first days of the new year.", "time": "11 мин", "timeEn": "11 min", "title": "Орос, Украин шинэ жилийн гал зогсоох хэлэлцээрийг зөрчсөн гэж бие биеэ буруутгалаа", "titleEn": "Russia and Ukraine accuse each other of breaking the New Year truce as POWs are exchanged"}, {"cat": "delhii", "id": 7, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/New%20Year%E2%80%99s%20fireworks%20at%20the%20Sydney%20Opera%20House.jpg?width=760", "text": "Дэлхийн улс орнууд 2026 оныг үдэж, 2027 оныг салют, хөгжим, олон нийтийн баярын арга хэмжээгээр угтлаа. Шинэ он цагийн бүсийн дарааллаар хамгийн түрүүнд Олон улсын огноо солигдох шугамын ойролцоох Кирибати болон Номхон далайн арлын орнуудад гарч, дараа нь Самоа, Тонга, Шинэ Зеланд угтсан байна.\n\nТомоохон хотуудад олон мянган хүн төв талбай, гудамжинд цуглан тооллогыг хамтдаа угтсан бол аюулгүй байдлын арга хэмжээг ч чангатгажээ. Нью-Йорк хотын Таймс талбайд болох уламжлалт арга хэмжээнд ойролцоогоор нэг сая хүн оролцоно гэж тооцоолж, олон мянган цагдаа ажилласан байна.\n\nУлс орнуудын удирдагчид шинэ жилийн мэндчилгээ дэвшүүлж, энх тайван, хөгжил цэцэглэлтийг хүслээ. Хятадын дарга Ши Жиньпин, Оросын Ерөнхийлөгч Владимир Путин нар мэндчилгээ солилцож, 2027 онд хоёр талын харилцаагаа бэхжүүлэхээ илэрхийлсэн байна.\n\nБаярын уур амьсгалын цаана дайн, эдийн засгийн сорилтууд хэвээр байгаа ч шинэ оны эхний өдөр дэлхий даяар итгэл найдварын мессеж давамгайллаа.", "textEn": "Countries around the world bid farewell to 2026 and welcomed 2027 with fireworks, music and public celebrations. The new year arrived first, by time zone, in Kiritimati and neighbouring Pacific island nations just west of the International Date Line, followed by Samoa, Tonga and New Zealand.\n\nIn major cities, thousands gathered in central squares and streets for the countdown, while security measures were also stepped up. An estimated one million people were expected at New York's traditional Times Square celebration, policed by thousands of officers.\n\nWorld leaders issued New Year greetings wishing for peace and prosperity. Chinese President Xi Jinping and Russian President Vladimir Putin exchanged greetings and expressed their commitment to strengthening bilateral relations in 2027.\n\nBehind the festive mood, wars and economic challenges remain, but messages of hope dominated across the world on the first day of the new year.", "time": "9 мин", "timeEn": "9 min", "title": "Дэлхий 2027 оныг салют, баярын цэнгүүнээр угтлаа", "titleEn": "World welcomes 2027 with fireworks and hopes for peace"}, {"cat": "delhii", "id": 8, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Boat%20passing%20United%20Nations%20Headquarters%20and%20surrounds%2C%20seen%20from%20the%20East%20River.jpg?width=760", "text": "Нэгдүгээр сарын 1-нээс Нэгдсэн Үндэстний Байгууллагыг хоёр сарын хугацаанд түр тэргүүлэхээр Кэтрин Поллард томилогдохоор болсон тухай мэдээлэгдлээ. Тэрээр энэ албыг түр хариуцах анхны эмэгтэй болж байгаа нь онцлог гэж эх сурвалжууд онцолж байна.\n\nЭнэ шилжилт нь Ерөнхий нарийн бичгийн дарга Антониу Гутерришийн арван жилийн бүрэн эрхийн хугацаа дуусч буй үетэй давхцаж байна. Шинэ тэргүүнийг сонгох үйл явц үргэлжилж байх хооронд байгууллагын өдөр тутмын удирдлагыг тасралтгүй хангах нь түр удирдлагын гол үүрэг юм.\n\nНҮБ дэлхийн энх тайван, аюулгүй байдал, хүмүүнлэгийн тусламж зэрэг олон салбарт зэрэг ажилладаг тул удирдлагын шилжилтийн үеийн тогтвортой байдал гишүүн орнуудын хувьд чухал ач холбогдолтой.\n\nТүр тэргүүний ажиллах хугацаанд Аюулгүйн зөвлөлийн хуралдаанууд болон олон улсын хямралын асуудлууд ердийн журмаар үргэлжлэх төлөвтэй байна.", "textEn": "Catherine Pollard of Guyana is due to take over temporarily to lead the United Nations for two months from 1 January, reports said. Sources noted that she would be the first woman to hold the organisation's top role in a caretaker capacity.\n\nThe transition coincides with the end of Secretary-General Antonio Guterres's ten-year tenure. While the process of choosing a new chief continues, the caretaker leadership's main task is to keep the organisation's day-to-day management running without interruption.\n\nBecause the UN works simultaneously on peace and security, humanitarian aid and many other fields, stability during a leadership transition matters to member states.\n\nDuring the caretaker period, Security Council meetings and work on international crises are expected to continue under normal procedures.", "time": "8 мин", "timeEn": "8 min", "title": "НҮБ-ыг хоёр сарын хугацаанд түр тэргүүлэх хүн томилогдлоо", "titleEn": "Caretaker due to lead the United Nations for two months"}, {"cat": "delhii", "id": 9, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Attica%2006-13%20Athens%2050%20View%20from%20Philopappos%20-%20Acropolis%20Hill.jpg?width=760", "text": "2027 оны нэгдүгээр сарын 1-нээс Грек улсад 15-аас доош насны хүүхдүүд сошиал сүлжээний хаягтай байхыг хориглолоо. Шинэ журмаар платформууд хэрэглэгчийн насыг шалгах үүрэгтэй болж, шаардлагыг биелүүлээгүй тохиолдолд торгууль ногдуулах боломжтой болсон байна.\n\nЭнэ шийдвэр нь хүүхдийг цахим орчны сөрөг нөлөө, донтолт болон зохисгүй агуулгаас хамгаалах зорилготой гэж тайлбарлагдаж байна. Европын бусад оронд ч хүүхдийн сошиал хэрэглээнд хязгаар тогтоох эсэх талаар хэлэлцүүлэг өрнөж байгаа энэ үед Грекийн алхам анхаарал татаж байна.\n\nНөгөө талаас нас шалгах механизмыг хэрхэн хэрэгжүүлэх, эцэг эхийн зөвшөөрөл болон хувийн мэдээллийн хамгаалалт ямар байх талаарх асуултууд нээлттэй хэвээр байна. Платформуудын хувьд техникийн шийдэл гаргах нь гол сорилт болно.\n\nЖурам хэрэгжиж эхэлснээр бусад улс орнууд ч өөрийн зохицуулалтад энэ туршлагыг харгалзах эсэхийг ажиглагчид сонирхож байна.", "textEn": "From 1 January 2027, children under 15 in Greece may no longer hold social media accounts. Under the new rules, platforms must check users' ages and can be fined if they fail to comply.\n\nThe decision is explained as a measure to protect children from harmful online influences, addiction and inappropriate content. It draws attention at a time when other European countries are also debating limits on children's social media use.\n\nAt the same time, questions remain open about how age checking will work in practice, and about parental consent and the protection of personal data. For platforms, finding a technical solution will be the main challenge.\n\nAs the rules take effect, observers are watching whether other countries will take this experience into account in their own regulation.", "time": "8 мин", "timeEn": "8 min", "title": "Грек улсад 15-аас доош насны хүүхдүүд сошиал хаягтай байхыг хориглолоо", "titleEn": "Greece bans social media accounts for children under 15"}, {"cat": "delhii", "id": 10, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Baikal%20ice%20on%20sunset.jpg?width=760", "text": "Энэтхэгийн Кашмирын бүс нутагт болсон томоохон цасан нуралтын улмаас дор хаяж 65 хүн амиа алдаж, олон хүн сураггүй болсон тухай Энэтхэгийн эрх баригчид мэдээллээ. Осол хэдэн арван жилийн турш тохиогоогүй их цас орсны дараа алслагдсан тосгонд болсон байна.\n\nАврах ажиллагааны талаарх мэдээлэл пүрэв гарагт амьд үлдсэн хүмүүс сүлжээний дохиотой газарт хүрч, тусламж дуудаж чадсаны дараа олон нийтэд хүрчээ. Арми болон гамшгаас хамгаалах байгууллагын багууд ослын газарт ажиллаж, эрэн хайх ажиллагааг үргэлжлүүлж байна.\n\nГималайн бүс нутагт өвлийн улиралд цасан нуралт байнга тохиолддог аюулын нэг бөгөөд их цас, огцом дулаарал зэрэг нь эрсдэлийг нэмэгдүүлдэг. Энэ удаагийн цас сүүлийн хэдэн арван жилд тохиогоогүй их хэмжээтэй байсан гэж мэдээлэгдлээ.\n\nЭрх баригчид иргэдийг цаг агаарын анхааруулгыг дагаж, эрсдэлтэй бүс нутгаар зорчихдоо болгоомжтой байхыг уриалж байна. Сураггүй болсон хүмүүсийг эрэн хайх ажиллагаа үргэлжилж байна.", "textEn": "At least 65 people have been killed and many remain missing after a massive avalanche struck a remote village in Indian Kashmir, Indian authorities said. The disaster followed the heaviest snowfall in decades.\n\nNews of the rescue operation reached the public on Thursday, after survivors managed to reach a place with a network signal and call for help. Army and disaster response teams are working at the site and searches are continuing.\n\nAvalanches are a recurring winter danger in the Himalayan region, with heavy snow and sudden warming increasing the risk. The recent snowfall was reported to be the heaviest in several decades.\n\nAuthorities urged residents to follow weather warnings and take care when travelling through risk areas. The search for missing people is continuing.", "time": "9 мин", "timeEn": "9 min", "title": "Энэтхэгийн Кашмирт цасан нуралтын улмаас олон хүн амиа алдлаа", "titleEn": "Deadly avalanche in Indian Kashmir amid heaviest snowfall in decades"}, {"cat": "sport", "id": 11, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Integrated%20circuit%20on%20microchip.jpg?width=760", "text": "Норвегийн их мастер Магнус Карлсен Истанбул хотноо болсон 2026 оны түргэн тоглолтын дэлхийн аварга шалгаруулах тэмцээнд түрүүлж, энэ төрөлд 10 дахь цолоо хүртлээ. Тэрээр финалд эзэн орны 18 настай их мастер Эдиз Гүрелийг 2.5-0.5 харьцаагаар хожсон байна.\n\nКарлсен эхний өргийг хожиж, хоёр дахь өрөгт өрсөлдөгчийнхөө алдааг ашиглан давуу байдлаа нэмэгдүүлсэн бол гурав дахь өрөгт тэнцсэнээр дөрөв дэх өрөг шаардлагагүй болж, аваргын цол шийдэгджээ. Энэ нь түүний түргэн тоглолтын тав дахь дараалсан түрүү бөгөөд гурван төрөл нийлсэн дэлхийн аваргын цолын тоо нь 21-д хүрлээ.\n\nХагас шигшээд тэрээр Хятадын Юй Янъи-тэй дөрвөн өрөг дараалан тэнцсэний эцэст гэнэтийн ялалтын тоглолтоор ялж, финалд шалгарсан юм. Тэмцээн арванхоёрдугаар сарын 29-30-нд үргэлжилж, нээлттэй ангилалд 19 өргийн швейцарь системээр өрсөлдсөн байна.\n\nЭмэгтэйчүүдийн ангилалд Хятадын Жү Жинэр Английн Бодхана Сивананданыг 3-1 харьцаагаар хожиж, анхны түргэн тоглолтын дэлхийн аварга цолоо хүртлээ.", "textEn": "Norwegian grandmaster Magnus Carlsen won the 2026 World Blitz Chess Championship in Istanbul, claiming the title in this format for a record-extending 10th time. He defeated home favourite Ediz Gurel, 18, by 2.5-0.5 in the final.\n\nCarlsen won the opening game, capitalised on a mistake in the second, and drew the third, making a fourth game unnecessary and sealing the championship. It was his fifth successive blitz title, taking his total of world championship titles across the three formats to 21.\n\nIn the semifinal he beat China's Yu Yangyi in a sudden-death tiebreak after all four regulation games ended in draws. The championship ran on 29-30 December, with a 19-round Swiss stage in the open section.\n\nIn the women's event, China's Zhu Jiner defeated England's Bodhana Sivanandan 3-1 in the final to win her first world blitz title.", "time": "10 мин", "timeEn": "10 min", "title": "Магнус Карлсен түргэн тоглолтын дэлхийн аварга цолыг 10 дахь удаагаа хүртлээ", "titleEn": "Magnus Carlsen wins World Blitz Chess Championship for a record 10th time"}, {"cat": "sport", "id": 12, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Panorama%20Ulan%20Bator%2037.JPG?width=760", "text": "Индонез, Вьетнамд болсон ой тогтоолтын спортын дэлхийн аварга шалгаруулах хоёр тэмцээнд Монголын шигшээ баг өндөр амжилт үзүүлж, нийт 133 медаль, долоон цом хүртлээ. Тамирчид мөн дэлхийн таван дээд амжилтыг шинэчлэн тогтоосон байна.\n\nИндонез дахь тэмцээнээс баг 67 медаль, гурван цом хүртсэн бол Вьетнамд болсон 35 дахь удаагийн дэлхийн аварга шалгаруулах тэмцээнээс 66 медаль, дөрвөн цом нэмж, үнэмлэхүй ялалт байгуулжээ. О.Наранзул хоёр холбооны дэлхийн аварга болсон анхны тамирчнаар тодорсон нь онцлог амжилт болов.\n\nМонголын оюун ухааны академи Х.Хатанбаатарын удирдлага дор 16 жилийн хугацаанд олон улсын 81 тэмцээнд оролцож, нийт 1,917 медаль, 170 цом хүртсэн түүхтэй. Энэ удаагийн үр дүн тэрхүү тогтвортой хөгжлийн үргэлжлэл болж байна.\n\nЕрөнхий сайд Н.Учрал шигшээ багийн тамирчдад баяр хүргэж, талархал гардуулсан байна. Залуу тамирчдын олон улсын өрсөлдөх итгэлийг энэ амжилт нэмэгдүүлнэ гэж академи онцолжээ.", "textEn": "Mongolia's national memory sports team performed strongly at two world championships in Indonesia and Vietnam, winning a total of 133 medals and seven trophies. The athletes also set five new world records.\n\nIn Indonesia the team won 67 medals and three trophies, while at the 35th world championship in Vietnam it added 66 medals and four trophies for an overall victory. O. Naranzul became the first athlete to become world champion under two federations, a notable achievement.\n\nUnder Kh. Khatanbaatar, the Mongolian Intellectual Academy has taken part in 81 international competitions over 16 years, winning 1,917 medals and 170 trophies in total. This latest result continues that steady development.\n\nPrime Minister N. Uchral congratulated the team members and presented them with thanks. The academy said the success will boost young athletes' confidence to compete internationally.", "time": "9 мин", "timeEn": "9 min", "title": "Монголын ой тогтоолтын шигшээ баг дэлхийн хоёр тэмцээнээс 133 медаль хүртлээ", "titleEn": "Mongolian memory team wins 133 medals at two world championships"}, {"cat": "sport", "id": 13, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Mongolian%20Naadam%20Wrestlers%20-%202010.jpg?width=760", "text": "Зэвсэгт хүчний Агаарын цэргийн Төв командын байрны радиотелеграфчин, дэд ахлагч А.Номинчимэг БНХАУ-ын ӨМӨЗО-ы Шилийн гол аймагт арванхоёрдугаар сарын 22-29-нд болсон олон улсын самбо бөхийн тэмцээнд амжилттай оролцож, аваргын алтан медаль хүртлээ гэж МОНЦАМЭ мэдээллээ.\n\nТүүний спортын амжилтыг албаны үүрэгтэйгээ хослуулж байгаа нь онцлог бөгөөд Агаарын цэргийн командлалаас түүнийг ажил, мэргэжлийн ур чадвараар нь үнэлж, 2026 оны «Тэргүүний гүйцэтгэх албан тушаалын ахлагч»-аар шалгаруулсан байна.\n\nИйнхүү оны сүүлийн өдрүүдэд монгол тамирчин олон улсын дэвжээнээс алтан медаль хүртсэн нь спортын жилийн онцлох мэдээний нэг боллоо.\n\nЦэргийн алба хаагчдын спортын амжилт нь залууст эх оронч үзэл, тэсвэр хатуужлын үлгэр болдог гэж командлал онцолжээ.", "textEn": "Sergeant A. Nominchimeg, a radio telegraph operator at the Air Force Central Command post of the Armed Forces, won the gold medal at an international sambo tournament held in Xilingol League, Inner Mongolia, China, on 22-29 December, MONTSAME reported.\n\nHer sporting success alongside her service duties is notable, and the Air Force Command also named her its best executive non-commissioned officer of 2026 in recognition of her work and professional skill.\n\nA Mongolian athlete winning gold on the international stage in the final days of the year became one of the sporting highlights closing the year.\n\nThe command noted that service members' sporting achievements set an example of patriotism and endurance for young people.", "time": "7 мин", "timeEn": "7 min", "title": "Дэд ахлагч А.Номинчимэг олон улсын самбо бөхийн тэмцээнээс алтан медаль хүртлээ", "titleEn": "Sergeant A. Nominchimeg wins gold at international sambo tournament"}, {"cat": "tech", "id": 14, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Integrated%20circuit%20on%20microchip.jpg?width=760", "text": "БНХАУ-д болсон «Хиймэл оюун-2026» олон улсын робот, дрон, программчлалын дэлхийн аварга шалгаруулах тэмцээнд монгол сурагчид амжилттай оролцож, нийт 13 медаль хүртлээ. Баг долоон алт, таван мөнгө, нэг хүрэл медалийн эзэн болсон байна.\n\nТэмцээнд дэлхийн 81 орны 35 мянга гаруй сурагч оролцож, мэдлэг, ур чадвар, оюун ухаанаа сорьсон нь энэ жилийн өрсөлдөөн ямар өргөн цар хүрээтэй байсныг харуулж байна. Монголын багш, сурагчид болон «Монстем» компанийн төлөөллийг Боловсролын сайд Л.Энх-Амгалан хүлээн авч, баяр хүргэлээ.\n\nУулзалтын үеэр сайд технологийн хурдацтай хөгжлийн эрин үед хүүхэд, залуусыг бага наснаас нь шинжлэх ухаан, технологи, инженерчлэл, урлаг, математикийн цогц боловсролоор хөгжүүлэх нь чухал байгааг онцолсон байна.\n\nСурагчдын энэ амжилт нь сургуулийн түвшинд робот, программчлалын сургалт өргөжиж байгаагийн бодит үр дүн гэж оролцогчид үзэж байна.", "textEn": "Mongolian students won a total of 13 medals at the ENJOY AI 2026 international youth robotics, drone and coding championship in China. The team took seven gold, five silver and one bronze medal.\n\nMore than 35,000 students from 81 countries competed in the championship, testing their knowledge, skills and ingenuity, showing the scale of this year's competition. Education Minister L. Enkh-Amgalan received the Mongolian teachers, students and Monstem company representatives and congratulated them.\n\nAt the meeting, the minister stressed the importance of developing children and young people from an early age through comprehensive STEAM education — science, technology, engineering, arts and mathematics — in an era of rapid technological change.\n\nParticipants said the students' success is a tangible result of robotics and coding education expanding at school level.", "time": "8 мин", "timeEn": "8 min", "title": "«Хиймэл оюун-2026» дэлхийн тэмцээнээс монгол сурагчид 13 медаль хүртлээ", "titleEn": "Mongolian students win 13 medals at ENJOY AI 2026 world championship"}, {"cat": "tech", "id": 15, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/20250101%20Winter%20in%20Mongolia23.jpg?width=760", "text": "Засгийн газрын 2026 оны арванхоёрдугаар сарын 23-ны шийдвэрээр бүрэн цахилгаан болон гаднаас цэнэглэгддэг гибрид автомашинд ногдуулах онцгой албан татвар 2027 оны нэгдүгээр сарын 1-нээс тэг хувь боллоо. Энэ зохицуулалт 2030 оны нэгдүгээр сарын 1 хүртэл хэрэгжих бөгөөд түүнээс хойш хуулийн хувь хэмжээний 50 хувиар ногдуулах юм байна.\n\nЭнэ нь зөвхөн онцгой албан татварт хамаарах бөгөөд гаалийн татвар болон 10 хувийн нэмэгдсэн өртгийн албан татвар тусдаа тооцогдоно. Тиймээс тэг хувь гэдэг нь импортын машин бүрэн татваргүй болно гэсэн үг биш гэдгийг худалдан авагчид анхаарах хэрэгтэй.\n\nЭнгийн гибрид автомашины хувьд хөнгөлөлтийн талаарх мэдээлэл бүрэн тодорхой бус байгаа бөгөөд Toyota Aqua, энгийн Prius зэрэг загварт 50 хувийн хөнгөлөлт яригдаж байна. Тодорхой тооцоог гааль эсвэл зуучлагчаасаа бичгээр авах нь зүйтэй гэж мэргэжилтнүүд зөвлөж байна.\n\nШийдвэр нь цахилгаан тээврийн хэрэгслийн хэрэглээг дэмжих, агаарын бохирдлыг бууруулах бодлогын нэг хэсэг гэж тайлбарлагдаж байна.", "textEn": "Under a government decision of 23 December 2026, excise duty on fully electric and plug-in hybrid cars becomes zero percent from 1 January 2027. The arrangement runs until 1 January 2030, after which excise will be charged at 50 percent of the statutory rate.\n\nThis applies to excise only; customs duty and 10 percent VAT are calculated separately. Buyers should therefore note that zero excise does not mean an imported car is completely tax-free.\n\nFor ordinary hybrids, reporting on any reduction is not fully clear, with a 50 percent reduction discussed for models such as the Toyota Aqua and the regular Prius. Specialists advise obtaining a written calculation from customs or a broker.\n\nThe decision is described as part of a policy to support electric vehicle use and reduce air pollution.", "time": "9 мин", "timeEn": "9 min", "title": "Цахилгаан болон цэнэглэгддэг гибрид машинд онцгой албан татвар тэглэгдэнэ", "titleEn": "Excise set at zero for electric and plug-in hybrid cars from January 1"}, {"cat": "soyol", "id": 16, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/2018-08-11%20160336%20Ulaanbaatar%20Opera%20anagoria.jpg?width=760", "text": "Нийслэлчүүдийн шинэ оноо угтах уламжлалт «Улаанбаатарын мөнгөн шөнө-2026» баярын цэнгүүн арванхоёрдугаар сарын 31-ний 20:00 цагт Д.Сүхбаатарын талбайд эхэллээ. Нийслэлийн Засаг даргын Тамгын газраас зохион байгуулдаг энэ арга хэмжээ 2001 оноос хойш жил бүр уламжлал болон зохиогдож иржээ.\n\nЭнэ жилийн цэнгүүний онцлог нь Улаанбаатар хотын 1970-аад оноос өнөөг хүртэлх түүх, дурсамжийг шингээсэн дуу, хөгжмийн бүтээлүүдийг нэгэн тайзнаа толилуулсан явдал байв. Хөтөлбөр шууд дамжуулалт, урлагийн тоглолт, шинэ он угтах ёслол гэсэн гурван хэсгээс бүрдэж, Ардын жүжигчин Б.Сарантуяа, «Баян Монгол» чуулга, «The Lemons» зэрэг олон уран бүтээлч оролцлоо.\n\nЦэнгүүний үеэр төв талбайн дөрвөн талын авто замыг 22:00 цагаас түр хаасан бол шинэ он угтсан иргэдэд зориулж 00:30 цагаас 18 чиглэлд нийтийн тээвэр үнэ төлбөргүй үйлчиллээ. Талбайд мөсөн гулгуурын талбай, баримлууд, гэрэл зураг авахуулах хэсэг, худалдаа, хоолны цэгүүд ажиллаж, Соёлын төв өргөөнд дулаацах хэсэг гаргасан байна.", "textEn": "Ulaanbaatar's traditional New Year celebration, Silver Night 2026, began at 20:00 on 31 December in Sukhbaatar Square. Organised by the capital's Governor's Office, the event has been held every year since 2001.\n\nThis year's feature was a stage programme of songs and music reflecting Ulaanbaatar's history and memories from the 1970s to today. The programme had three parts — a live broadcast, artistic performances and the New Year ceremony — with performers including People's Artist B. Sarantuya, the Bayan Mongol ensemble and The Lemons.\n\nRoads on the four sides of the square were temporarily closed from 22:00, and from 00:30 public transport served revellers free of charge on 18 routes. The square hosted an ice rink, sculptures, a photo area, trade and food points, and a warming area in the Central Cultural Palace.", "time": "10 мин", "timeEn": "10 min", "title": "«Улаанбаатарын мөнгөн шөнө-2026» цэнгүүнд 18 чиглэлд автобус үнэ төлбөргүй үйлчиллээ", "titleEn": "Silver Night 2026 celebration served by free buses on 18 routes"}, {"cat": "soyol", "id": 17, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Musicians%20at%20Naadam%202023.jpg?width=760", "text": "Монгол Улсын Засгийн газар 2026 оны арванхоёрдугаар сарын 9-нд 2027 оны аялал жуулчлалын арга хэмжээний нэгдсэн хуанлийг баталлаа. Хуанлид нийт 193 арга хэмжээ багтсанаас 30 нь спортын, 150 нь соёл, аялал жуулчлалын, 13 нь MICE буюу хурал, үзэсгэлэнгийн чиглэлийн арга хэмжээ байна.\n\nОны эхний саруудад Өмнөд говьд «Түмэн тэмээний баяр», Хөвсгөлд «Мөсөн баяр — Хөх сувд», Баянхонгорт тэмээний баяр зэрэг өвлийн онцлог арга хэмжээнүүд төлөвлөгджээ. Гуравдугаар сард Хөвсгөл нуурын мөсөн баяр жуулчдын анхаарлыг татах гол арга хэмжээний нэг болно.\n\nИйм нэгдсэн хуанли нь гадаадын жуулчид болон дотоодын аялагчдад аяллаа эрт төлөвлөх боломж олгож, орон нутгийн бизнесүүдэд ч бэлтгэлээ хангах цаг гаргаж өгдөг давуу талтай.\n\nАрга хэмжээний огноо, нэр нь яамнаас зарласан байдлаар бөгөөд өөрчлөгдөх боломжтойг зохион байгуулагчид анхааруулж байна. Жуулчид аяллаа төлөвлөхдөө хамгийн сүүлийн мэдээллийг шалгах нь зүйтэй.", "textEn": "Mongolia's government approved the integrated calendar of tourism events for 2027 on 9 December 2026. The calendar includes 193 events in total: 30 sporting, 150 cultural and tourism, and 13 MICE events covering meetings and exhibitions.\n\nIn the first months of the year, winter events are planned including the Ten Thousand Camel Festival in the South Gobi, the Blue Pearl ice festival at Lake Khuvsgul, and a camel festival in Bayankhongor. In March, the Lake Khuvsgul ice festival will be one of the main attractions for tourists.\n\nSuch an integrated calendar lets foreign tourists and domestic travellers plan trips early, and gives local businesses time to prepare.\n\nEvent dates and names are as published by the ministry and can change, organisers warn. Travellers should check the latest information when planning a trip.", "time": "8 мин", "timeEn": "8 min", "title": "2027 оны аялал жуулчлалын нэгдсэн хуанлид 193 арга хэмжээ багтлаа", "titleEn": "Integrated tourism calendar for 2027 includes 193 events"}, {"cat": "oron-nutag", "id": 18, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Baikal%20ice%20on%20sunset.jpg?width=760", "text": "Хөвсгөл аймгийн Ханх сумын нутагт Хөвсгөл нуурын мөсөн дээгүүр зорчиж яваад арванхоёрдугаар сарын 28-ны 13:08 цагт цөмөрч живсэн суудлын автомашиныг арванхоёрдугаар сарын 30-ны 21:09 цагт татан гаргалаа гэж Онцгой байдлын ерөнхий газар мэдээллээ. Автомашин дотор байсан дөрвөн иргэний цогцсыг гаргаж, холбогдох байгууллагад хүлээлгэн өгсөн байна.\n\nОслын дуудлагын дагуу аймгийн Онцгой байдлын газрын дарга, хурандаа С.Ганболдоор ахлуулсан алба хаагчид, орон нутгийн иргэд нийт 31 хүн, зургаан автомашинтайгаар ажиллажээ. Эрлийн ажиллагаанд загасан нүдэн камер, гүний усны дрон ашиглан байршлыг тогтоож, мөсөн дээр суурилсан төхөөрөмжөөр цооног гарган, автомашины хойд хөндлөн тэнхлэгээс дэгээ холбон татан гаргах ажиллагааг зохион байгуулсан байна.\n\nӨмнө нь гурван иргэний цогцсыг олж, сумын Эрүүл мэндийн төвд хүлээлгэн өгөөд байсан юм. Осол гарсан газарт усны гүн 108 метр, мөсний зузаан 45 сантиметр байсныг хэмжилтээр тогтоожээ.\n\nУвс, Хөвсгөл нуурын мөс олон жилийн дундаж болон өнгөрсөн оныхоос 5-35 сантиметр нимгэн байгааг онцгой байдлын байгууллага анхааруулж, зам товчлох зорилгоор мөсөн дээгүүр зорчихгүй байхыг иргэдэд дахин санууллаа.", "textEn": "A passenger car that broke through the ice of Lake Khuvsgul in Khankh soum, Khuvsgul aimag, at 13:08 on 28 December was pulled out at 21:09 on 30 December, the National Emergency Management Agency said. The bodies of four people inside the car were recovered and handed to the relevant authorities.\n\nResponding to the call, a team led by the aimag emergency department head, Colonel S. Ganbold, worked with 31 people in total, including local residents, and six vehicles. Using a fish-eye camera and a deep-water drone to locate the car, rescuers cut a hole in the ice, attached a hook to the car's rear axle and hauled it out with equipment mounted on the ice.\n\nThree people's bodies had earlier been found and handed to the soum health centre. Measurements at the site found the water 108 metres deep and the ice 45 centimetres thick.\n\nEmergency officials warned that ice on Lakes Uvs and Khuvsgul is 5-35 centimetres thinner than the long-term average and last year, and again urged people not to cross ice to shorten a journey.", "time": "12 мин", "timeEn": "12 min", "title": "Хөвсгөл нуурт живсэн автомашиныг татан гаргаж, дөрвөн иргэний цогцсыг оллоо", "titleEn": "Car pulled from Lake Khuvsgul as four more bodies are recovered", "region": "khuvsgul"}, {"cat": "oron-nutag", "id": 19, "img": "https://commons.wikimedia.org/wiki/Special:FilePath/Road%20in%20Mongolia%20aimak%20Bayan%20Ulgiy%2002.jpg?width=760", "text": "2027 оны аялал жуулчлалын нэгдсэн хуанлид Ховд аймагт нэгдүгээр сарын 30-31-нд «Мөнгөн цацраг» цас, мөсний баяр зохион байгуулахаар тусгагджээ. Энэ нь оны эхний өвлийн арга хэмжээнүүдийн нэг бөгөөд баруун бүсийн аялал жуулчлалын улирлыг сунгахад чиглэсэн арга хэмжээ юм.\n\nӨвлийн баярууд нь мөсөн баримал, өвлийн спорт, орон нутгийн соёлын хөтөлбөрийг хослуулдгаараа жуулчдын сонирхлыг татдаг. Ховд аймаг нь олон үндэстний соёлын өв, уулархаг байгалиараа баруун бүсдээ онцлогтой нутаг юм.\n\nОрон нутгийн бизнес, үйлчилгээний байгууллагуудад ийм арга хэмжээ нь өвлийн улиралд зочдод хүлээн авах нэмэлт боломж болдог. Зохион байгуулагчид хөтөлбөрийн дэлгэрэнгүйг ойртох үед зарлах хүлээлттэй байна.\n\nАялагчид өвлийн зам, цаг агаарын нөхцөлийг урьдчилан шалгаж, дулаан хувцас, аюулгүй зорчих бэлтгэлээ хангахыг зөвлөж байна.", "textEn": "The integrated tourism calendar for 2027 lists the Silver Blizzard snow and ice festival in Khovd aimag on 30-31 January. It is one of the first winter events of the year, aimed at extending the tourism season in the western region.\n\nWinter festivals attract visitors by combining ice sculptures, winter sports and local cultural programmes. Khovd aimag is distinctive in the west for its multi-ethnic cultural heritage and mountainous landscape.\n\nFor local businesses and service providers, such an event is an added opportunity to receive guests in the winter season. Organisers are expected to announce the detailed programme closer to the date.\n\nTravellers are advised to check winter road and weather conditions in advance and to prepare warm clothing and safe travel arrangements.", "time": "7 мин", "timeEn": "7 min", "title": "Ховд аймагт «Мөнгөн цацраг» цас, мөсний баяр нэгдүгээр сарын сүүлээр болно", "titleEn": "Silver Blizzard snow and ice festival set for Khovd in late January", "region": "khovd"}];

const RATES = {"date": "2027-01-01", "items": [{"code": "USD", "mnt": 3631.43, "chg": 1}, {"code": "EUR", "mnt": 3839.51, "chg": -1}, {"code": "JPY", "mnt": 22.36, "chg": 1}, {"code": "CNY", "mnt": 544.75, "chg": -1}, {"code": "KRW", "mnt": 2.73, "chg": 0}, {"code": "RUB", "mnt": 42.97, "chg": -1}, {"code": "GBP", "mnt": 4603.93, "chg": -1}]};
let WEATHER = [
  {
    "city": "Улаанбаатар",
    "cityEn": "Ulaanbaatar",
    "lat": 47.9212,
    "lon": 106.9186,
    "tz": "Asia/Ulaanbaatar",
    "temp": -22,
    "code": 3
  },
  {
    "city": "Токио",
    "cityEn": "Tokyo",
    "lat": 35.6762,
    "lon": 139.6503,
    "tz": "Asia/Tokyo",
    "temp": 4,
    "code": 1
  },
  {
    "city": "Сөүл",
    "cityEn": "Seoul",
    "lat": 37.5665,
    "lon": 126.978,
    "tz": "Asia/Seoul",
    "temp": -12,
    "code": 0
  },
  {
    "city": "Бээжин",
    "cityEn": "Beijing",
    "lat": 39.9042,
    "lon": 116.4074,
    "tz": "Asia/Shanghai",
    "temp": -12,
    "code": 0
  },
  {
    "city": "Москва",
    "cityEn": "Moscow",
    "lat": 55.7558,
    "lon": 37.6173,
    "tz": "Europe/Moscow",
    "temp": 1,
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
