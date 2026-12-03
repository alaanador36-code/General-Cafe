/**
 * ============================================================================
 * GENERAL CAFÉ — CENTRAL CONFIGURATION, DATA & INTERACTIVE ENGINE
 * Location: Wadi Hof, Helwan Gardens (وادي حوف، حدائق حلوان)
 *
 * HOW TO UPDATE CONTENT:
 * 1. Edit SITE_CONFIG below to change images, videos, phone numbers, social links,
 *    addresses, or developer profile details.
 * 2. Edit MENU_CATEGORIES & MENU_ITEMS to adjust drinks, descriptions, or prices.
 * 3. Edit UI_STRINGS to customize any English or Arabic interface label.
 * ============================================================================
 */

/* ============================================================================
   1. EDITABLE SITE CONFIGURATION (IMAGES, VIDEOS, CONTACTS, LINKS, DEVELOPER)
   ============================================================================ */
const SITE_CONFIG = {
  // Phone & WhatsApp (Single place to edit)
  phoneDisplay: "201150163445",
  phoneTel: "tel:+201150163445",
  whatsappBaseUrl: "https://wa.me/201150163445",

  // Locations & Google Maps
  addressPrimary: {
    en: "2 El Qeblat Street, Wadi Hof, Helwan Gardens",
    ar: " شارع الكبلات 2، وادي حوف، حدائق حلوان"
  },
  addressAlternative: {
    en: "El Qeblat Street 2, Wadi Hof",
    ar: "شارع الكبلات 2، وادي حوف"
  },
  googleMapsUrl: "https://maps.app.goo.gl/Dj22R7gsrK7pqo298",

  // Main Café Social Media Links
  socialLinks: {
    facebook: "https://www.facebook.com/profile.php?id=100064056338355&locale=ar_AR",
    instagram: "https://www.instagram.com/nader_elbahnsawy/"
  },

  // Kids Area ("Let's Huv Fun") Social & Contact Links
  kidsAreaLinks: {
    facebook: "https://www.facebook.com/share/1A9pV349NQ/",
    // Replace placeholder Instagram link below when available
    instagram: "https://www.instagram.com/letshave6377?utm_source=ig_web_button_share_sheet&evlk=ZDNlZDc0MzIxNw==",
    // Replace placeholder WhatsApp group invite link below when available
    whatsappGroup: "https://chat.whatsapp.com/B9TIn5qSlPXFZHwLarqvpc?s=cl&p=a&iam=2",
    whatsapp: "https://wa.me/201001374194",
    phoneTel: "tel:+201001374194",
    phoneDisplay: "01001374194"
  },

  // Replaceable Media Paths (Images & Videos)
  // Note: If any local file is missing, smooth fallback handling prevents broken icons.
  media: {
    // Intro Welcome Screen Background (Night Café Image)
    welcomeNightBg: "img/[[.jpeg",
    heroBg:"img/[[.jpeg",

    // About Section: 3 Medium-Sized Media Cards
    aboutCards: [
      {
        id: "vibes-video",
        type: "video",
        featured: true,
        // Replace with your local café vibes / football match night video file path
        src:"vid/dowe.mp4",
        poster: "img/caf.jpeg",
        badge: { en: "Café Vibes & Match Nights", ar: "أجواء الكافيه والمباريات" },
        title: { en: "The best nights, with the excitement of match day.", ar: "اجود سهرات مع أجواء المباريات" },
        caption: {
          en: "Enjoy watching the matches in an exciting atmosphere...",
          ar: "استمتع بمشاهدة المباريات في اجواء حماسيه ..."
        }
      },
      {
        id: "engagement-card",
        type: "video",
        featured: false,
        src: "img/qqq.mp4",
        poster: "img/khtopa.jpeg",
        badge: { en: "Celebrations", ar: "احتفالات" },
        title: { en: "Engagement Setups", ar: "تجهيزات حفلات الخطوبة" },
        caption: {
          en: "Stylish setups designed for parties and family events.",
          ar: "تجهيزات شيك مصممة لالحفلات والمناسبات العائليه."
        }
      },
      {
  id: "kids-preview-card",
  type: "video",
  featured: false,
  src: "img/فيد.mp4",
  poster: "img/ننك.jpg",
  badge: { en: "Family Comfort", ar: "راحة العائلة" },
  title: { en: "Let's Huv Fun Kids Area", ar: "منطقة أطفال Let's Huv Fun" },
  caption: {
    en: "A clean, dedicated play zone keeping children entertained while families relax.",
    ar: "منطقة ألعاب نظيفة ومخصصة تمنح الأطفال المرح والعائلات الراحة والهدوء."
  }
}
    ],

    // "Made at General Café" — Exactly 4 Featured Drink Cards
    featuredDrinks: [
      {
        name: { en: "Latte", ar: "لاتيه" },
        caption: { en: "milk , espresso", ar: "إسبريسو , حليب" },
        image: "img/co.jpeg"
      },
      {
        name: { en: "Milkshake", ar: "ميلك شيك" },
        caption: { en: "Ice cream, milk", ar: "حليب, آيس كريم" },
        image: "img/milk.jpeg"
      },
      {
        name: { en: "Mojito", ar: "موهيتو" },
        caption: { en: "Slices of lemon, mint, ice, soda, flavour syrup", ar: "قطع (ليمون, نعناع, ثلج) مشروب غازي, سيرب طعم" },
        image: "img/mo.jpeg"
      },
      {
        name: { en: "Fruit salad", ar: "سلطة فواكه" },
        caption: { en: "Fruit pieces, a cup of mango and strawberry juice, fruit garnish", ar: "قطع فواكه , كوب عصير مانجو وفراوله ,زينة فواكه" },
        image: "img/ss.jpeg"
      }
    ],

    // Kids Area ("Let's Huv Fun") Logo, Video & 3 Photos
    kidsArea: {
      // Replace with actual Let's Huv Fun logo path if available; falls back cleanly to emblem
      logoSrc: "img/lets.jpg",
      // Replace with actual Kids Area video path
      videoSrc: "img/rabb.mp4",
      videoPoster: "img/yuyuyu.jpeg",
      photos: [
        {
          src: "img/pm.jpeg",
          label: { en: "Fun Parties in The Kids' Area", ar: "حفلات مرحه بمنطقة الاطفال" }
        },
        { 
          src: "img/popc.jpeg",
          label: { en: "An Area Where $ Popcorn And Cotton Candy Are Eaten $", ar: "منطقه بها تناول $ فشار وغزل بنات $" }
        },
        {
          src: "img/catt.jpeg",
          label: { en: "Playful Dolls", ar: "عرائس مرحه" }
        }
      ]
    },

    // Events Gallery — Exactly 4 Medium-Sized Cards
    eventsGallery: [
      {
        id: "birthday",
        image: "img/ll.jpeg",
        title: { en: "Birthday Celebrations", ar: "حفلات أعياد الميلاد" },
        caption: {
          en: "Neatly arranged tables and decorations with full drink service for birthday parties.",
          ar: "تنسيق مرتب للطاولات والزينه مع خدمة المشروبات متكاملة لأعياد الميلاد."
        }
      },
      {
        id: "engagement",
        image: "img/khtopa.jpeg",
        title: { en: "Engagement Parties", ar: "حفلات الخطوبة" },
        caption: {
          en: "Elegant décor and cosy family seating designed especially for engagement parties.",
          ar: "ديكور راقٍ وجلسات عائلية مريحة مصممة خصيصاً لحفلات الخطوبة."
        }
      },
      {
        id: "other-celebrations",
        image: "img/part.jpeg",
        title: { en: "Other Celebrations", ar: "احتفالات أخرى" },
        caption: {
          en: "Graduation parties, celebrations, and happy occasions with a special hosting tailored to your taste.",
          ar: "حفلات التخرج والاحتفالات والمناسبات السعيدة مع استضافة خاصة متوافقة مع ذوقك."
        }
      },
      {
        id: "special-occasions",
        image: "img/bir.jpeg",
        title: { en: "Special Occasions", ar: "المناسبات الخاصة" },
        caption: {
          en: "A private family celebration arranged just the way you want in an elegant setting.",
          ar: "احتفال عائلية خاصة مجهزة حسب طلبكم في أجواء راقيه."
        }
      }
    ]
  },

  // Developer Profile Popup (Easy to edit)
  developer: {
    name: "Nader Elbahnsawy",
    // Replace with personal profile photo path; falls back gracefully to "NA" monogram
    profileImage: "img/112.jpg",
    instagramUrl: "https://www.instagram.com/nader_elbahnsawy/"
  }
};

/* ============================================================================
   2. MENU DATA (STRICTLY ACCURATE ITEMS, PRICES, BADGES & BILINGUAL COPY)
   ============================================================================ */
const MENU_CATEGORIES = [
  { id: "hot-coffee", en: "Hot Coffee", ar: "القهوة الساخنة" },
  { id: "iced-coffee", en: "Iced Coffee", ar: "القهوة المثلجة" },
  { id: "hot-drinks", en: "Hot Drinks", ar: "المشاريب الساخنه" },
  {
    id: "fresh-juices", en: "Fresh Juices",  ar: "العصائر الطازجة",
    note: {   en: "Extra Option: Add yogurt to any drink for 10 EGP",
    ar: "إضافة اختيارية: إضافة زبادي لأي مشروب مقابل 10 جنيهات"  }
  },
  { id: "mojito-smoothies", en: "Mojito & Smoothies", ar: "الموهيتو والسموذي" },
  { id: "milkshakes", en: "Milkshakes", ar: "الميلك شيك" },
  { id: "extras", en: "Extras", ar: "الإضافات" },
  { id: "shisha", en: "Shisha", ar: "الشيشة" }
];

/*
 * INTERNAL OWNER REVIEW NOTE (DO NOT DISPLAY IN PUBLIC MENU):
 * Original notes included an unclear phrase: "زبادي باللبن" (Yogurt with milk).
 * Kept hidden here for the café owner to review before deciding whether to add a price and publish.
 */

const MENU_ITEMS = [
  // A. Hot Coffee
  {
    category: "hot-coffee",
    name: { en: "Coffee", ar: "قهوة سادة" },
    desc: { en: "Plain Turkish coffee, prepared over low heat..", ar: "بن تركي ساده محضره على نار هادئه." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Spiced Coffee", ar: "قهوة محوج" },
    desc: { en: "Turkish coffee, prepared with care over a low flame...", ar: "بن تركي محوج محضر على نار هادئه." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Dark Coffee", ar: "قهوة غامق" },
    desc: { en: "Dark-roast coffee prepared over a low flame.", ar: "بن غامق محضره على نار هادئه." },
    priceType: "fixed",
    price: 0
  },
{
    category: "hot-coffee",
    name: { en: "Al-Ameed Coffee", ar: "قهوة العميد" },
    desc: { en: "Bin Amid, prepared over a low flame..", ar: "بن عميد محضره على نار هادئه." },
    priceType: "fixed",
    price: 0
  },
{
    category: "hot-coffee",
    name: { en: "Double Coffee", ar: "قهوة دبل" },
    desc: { en: "A generous serving of coffee, prepared over a low flame.", ar: "جرعة كبيره من القهوة محضرة على نار هادئه." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Espresso", ar: "إسبريسو" },
    desc: { en: "One shot of ground coffee with a golden crema.", ar: "واحد شوت بن مطحون مع وجه ذهبي." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Double Espresso", ar: "دبل إسبريسو" },
    desc: { en: "Two shots of ground coffee with a golden crema.", ar: "اتنين شوت بن مطحون مع وجه ذهبي." },
    priceType: "fixed",
    price: 0
  },  
    {
    category: "hot-coffee",
    name: { en: "Nescafé", ar: "نسكافيه" },
    desc: { en: "Nescafé powder, foamed evaporated milk.”.", ar: "مسحوق النسكافيه , حليب مبخر بالفوم." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Coffee Mix", ar: "كوفي ميكس" },
    desc: { en: "Coffee-mix powder, foamed evaporated milk.”.", ar: "مسحوق الكوفي ميكس , حليب مبخر بالفوم." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Americano", ar: "أمريكانو" },
    desc: { en: "Double espresso, hot water.", ar: "دبل إسبريسو , ماء ساخن." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Cappuccino", ar: "كابتشينو" },
    desc: { en: "Double espresso, steamed milk, a rich layer of milk foam.”.", ar: "دبل اسبريسو , حليب مبخر , طبقه غنيه من فوم الحليب." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Latte", ar: "لاتيه" },
    desc: { en: "Espresso shot, steamed milk, layer of milk foam.", ar: "شوت اسبريسو , حليب مبخر , طبقه فوم الحليب." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Flat White", ar: "فلات وايت" },
    desc: { en: "Double espresso, a smooth layer of milk foam.", ar: "دبل إسبريسو , طبقه ناعمه من فوم الحليب." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Mocha", ar: "موكا" },
    desc: { en: "Espresso, chocolate sauce, milk foam.", ar: "إسبريسو, صوص شيكيولاتة, فوم حليب." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-coffee",
    name: { en: "Mecchiato", ar: "ميكاتو" },
    desc: { en: "Double espresso, a light touch of milk foam.", ar: "دبل إسبريسو , لمسة خفيفة من فوم الحليب." },
    priceType: "fixed",
    price: 0
  },
  

  // B. Iced Coffee
  {
    category: "iced-coffee",
    name: { en: "Iced Latte", ar: "آيس لاتيه" },
    desc: { en: "Cold milk, espresso, ice cubes.", ar: "حليب بارد, إسبريسو, مكعبات الثلج." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "iced-coffee",
    name: { en: "Flavored Iced Latte ", ar: "آيس لاتيه نكهات" },
    desc: { en: "Espresso, flavor of your choice, cold milk, ice cubes.", ar: "إسبريسو, نكهة من اختيارك , حليب بارد , مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "iced-coffee",
    name: { en: "Iced Mocha", ar: "آيس موكا" },
    desc: { en: "Espresso, chocolate sauce, cold milk, ice cubes.", ar: "إسبريسو, صوص الشوكولاتة, حليب بارد , مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "iced-coffee",
    name: { en: "Frappuccino", ar: "فرابتشينو" },
    desc: { en: "Espresso, frappé powder, milk, flavor of your choice, ice cubes.", ar: "إسبريسو، مسحوق الفرابي، حليب بارد، نكهة من اختيارك، مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  },

  // C. Tea & Herbal Drinks
  {
    category: "hot-drinks",
    name: { en: "Tea", ar: "شاي" },
    desc: { en: "Tea, hot water.", ar: "شاي , ماء ساخن." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Green tea.", ar: " شاي اخضر." },
    desc: { en: "Green tea, hot water.", ar: "شاي اخضر , ماء ساخن." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Mint Tea", ar: "شاي بالنعناع" },
    desc: { en: "Tea, mint leaves, hot water.", ar: "شاي , أوراق النعناع , ماء ساخن." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Anise", ar: "ينسون" },
    desc: { en: "Anise, simmered over low heat.", ar: "ينسون مغلي على نار هادئه." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Hibiscus", ar: "كركديه" },
    desc: { en: "Hibiscus simmered over low heat.", ar: "كركديه مغلي على نار هادئه." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Fenugreek", ar: "حلبة" },
    desc: { en: "Traditional warm herbal fenugreek drink.", ar: "حلبة محضره على نار هادئه." },
    priceType: "experimental" ,
    price: 0
  },
   {
    category: "hot-drinks",
    name: { en: "Vitamin C", ar: "فيتامين سي" },
    desc: { en: "Fenugreek, anise, cinnamon stick, lemon, ginger, honey.", ar: "حلبه , ينسون , قرفه عود , ليمون , زنجبيل , عسل." },
    priceType: "experimental" ,
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Apple Cider", ar: "أبل سيدر" },
    desc: { en: "Warm apple juice, apple pieces, and cinnamon sticks.", ar: "عصير تفاح دافئ مع قطع التفاح وأعواد القرفة." },
    priceType: "fixed",
    price: 0
  },

  {
    category: "hot-drinks",
    name: { en: "Vino Tea", ar: "شاي فينو" },
    desc: { en: "Tea, hot milk.", ar: "شاي , حليب ساخن." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Hot Chocolate", ar: "هوت شوكليت" },
    desc: { en: "Velvety, rich melted chocolate blended with warm milk.", ar: "مسحوق شيكولاته , حيلب مبخر به فوم." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Sahlab", ar: "سحلب" },
    desc: { en: "Traditional creamy winter milk drink topped with nuts and cinnamon.", ar: "سحلب وزمايلو المكسرات ومراتو هند." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Fruit Sahlab", ar: "سحلب فواكه" },
    desc: { en: "Warm creamy sahlab served with fresh seasonal fruit pieces.", ar: "سحلب كريمي وزمايلو الفاكهه الجارحه." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Milk with Cinnamon", ar: "حليب بالقرفة" },
    desc: { en: "Steamed milk gently spiced with aromatic cinnamon.", ar: "اعواد القرفه , حليب مغلي." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Hot Oreo", ar: "هوت أوريو" },
    desc: { en: "Warm creamy chocolate beverage blended with Oreo cookies.", ar: "بسكويت الأوريو , حليب , شيكولاته." },
    priceType: "fixed" ,
    price: 0
  },
  {
    category: "hot-drinks",
    name: { en: "Hummus El Sham", ar: "حمص الشام" },
    desc: { en: "Warm seasoned chickpeas.", ar: "حمص متبّل مهذب بالصلصه الساخنه." },
    priceType: "fixed",
    price: 0
  },

  // E. Fresh Juices
  {
    category: "fresh-juices",
    name: { en: "Orange", ar: "برتقال" },
    desc: { en: "Freshly squeezed natural orange juice.", ar: "ظلموه وقالو غشينو مع اننا اللي عصرينو." },
    priceType: "fixed",
    price: 0
  },
   {
    category: "fresh-juices",
    name: { en: "Lemon", ar: "ليمون" },
    desc: { en: "Chilled freshly squeezed lemon juice.", ar: "عصير ليمون طازج مثلج ومنعش." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "fresh-juices",
    name: { en: "Lemon Mint", ar: "ليمون بالنعناع" },
    desc: { en: "Zesty fresh lemon blended with cool green mint leaves.", ar: "ليمون ,نعناع ,لبن ,ثلج ينعنشك ويفرفشك." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "fresh-juices",
    name: { en: "Mango", ar: "مانجو" },
    desc: { en: "Thick, sweet natural mango juice.", ar: "انت بتشرب لحم مانجو مش عصير مانجو." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "fresh-juices",
    name: { en: "Strawberry", ar: "فراولة" },
    desc: { en: "Freshly blended ripe strawberries.", ar: "عصير الحب." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "fresh-juices",
    name: { en: "Guava", ar: "جوافة" },
    desc: { en: "Smooth, refreshing natural white guava juice.", ar: "عصير فريش من غير بذر احنا بتوع الممنوعات." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "fresh-juices",
    name: { en: "Fruit Cocktail", ar: "كوكتيل فواكه" },
    desc: { en: "Layered blend of fresh seasonal fruit juices.", ar: "مزيج غني من العصائر الطبيعية والفواكه الموسمية." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "fresh-juices",
    name: { en: "Kiwi", ar: "كيوي" },
    desc: { en: "Freshly blended tangy green kiwi juice.", ar: "عصير كيوي ينسيك الامك ويخفي احزانك." },
    priceType: "fixed" ,
    price: 0
  },
  {
    category: "fresh-juices",
    name: { en: "Avocado", ar: "أفوكادو" },
    desc: { en: "Rich and creamy fresh avocado blend.", ar: "عصير أفوكادو كريمي فالطرش منو." },
    priceType: "fixed",
    price: 0
  },

  // F. Mojito & Smoothies
  {
    category: "mojito-smoothies",
    name: { en: "Lemon Mint Mojito", ar: "موهيتو ليمون نعناع" },
    desc: { en: "Soda, lemon slices, mint leaves, ice cubes, mint syrup.", ar: "صودا, شرائح الليمون ,أوراق النعناع ,قطع الثلج, شراب نعناع." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Red Bull Mojito", ar:"موهيتو ريدبول" },
    desc: { en: "Red Bull soda, lemon slices, mint leaves, ice cubes, Red Bull syrup.", ar: "صودا ريدبول, شرائح الليمون ,أوراق النعناع ,قطع الثلج ,شراب الريدبول." },
    price: 0
  },
{
    category: "mojito-smoothies",
    name: { en: "Berry Mojito", ar:"موهيتو توت" },
    desc: { en: "Soda, lemon slices, mint leaves, ice cubes, berry syrup.", ar: "صودا, شرائح الليمون ,أوراق النعناع ,قطع الثلج ,شراب توت." },
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Cherry Mojito", ar:"موهيتو كرز" },
    desc: { en: "Soda, lemon slices, mint leaves, ice cubes, cherry syrup.", ar: "صودا, شرائح الليمون ,أوراق النعناع ,قطع الثلج ,شراب كرز." },
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Lemon Smoothie with Mint", ar: "سموذي ليمون بالنعناع" },
    desc: { en: "Fresh lemon and mint juice, ice cubes.", ar: "عصير الليمون بالنعناع الطازج، مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Kiwi Smoothie", ar: "سموذي كيوي" },
    desc: { en: "Fresh kiwi juice, ice cubes.", ar: "عصير كيوي طازج، مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Strawberry smoothie", ar: "سموذي فراولة" },
    desc: { en: "Fresh strawberry juice, ice cubes.", ar: "عصير فراولة طازج، مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  }, 
  {
    category: "mojito-smoothies",
    name: { en: "Guava Smoothie", ar: "سموذي جوافة" },
    desc: { en: "Fresh guava juice, ice cubes.", ar: "عصير جوافة طازج، مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Mango Smoothie", ar: "سموذي مانجو" },
    desc: { en: "Fresh mango juice, ice cubes.", ar: "عصير مانجو طازج، مكعبات ثلج." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Mango Smoothie", ar: "سموذي مانجو" },
    desc: { en: "Thick, frosty ripe mango smoothie.", ar: "سموذي مانجو مثلج غني ومنعش." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "mojito-smoothies",
    name: { en: "Cherry Smoothie", ar: "سموذي كرز" },
    desc: { en: "Vibrant mixed cherry smoothie blended with ice.", ar: "سموذي الكرز المشكل المثلج." },
    priceType: "fixed",
    price: 0
  },

  // G. Milkshakes
  {
    category: "milkshakes",
    name: { en: "Guava", ar: "جوافة" },
    desc: { en: "Milk, guava ice cream, guava pieces.", ar: "حليب , آيس كريم جوافة , قطع جوافه." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Strawberry", ar: "فراولة" },
    desc: { en: "Milk, strawberry ice cream, strawberry syrup.", ar: "حليب، آيس كريم بالفراولة، شراب الفراولة." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Vanilla", ar: "فانيليا" },
    desc: { en: "Milk, vanilla ice cream, vanilla syrup.", ar: "حليب، آيس كريم بالفانيليا." },
    priceType: "fixed",
    price: 0 
  },
  {
    category: "milkshakes",
    name: { en: "Oreo", ar: "أوريو" },
    desc: { en: "Milk, Oreo ice cream, Oreo cookies, chocolate syrup.", ar: "حليب، آيس كريم أوريو، بسكويت أوريو، شراب الشوكولاتة." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Lotus", ar: "لوتس" },
    desc: { en: "Indulgent milkshake infused with caramelized Lotus Biscoff.", ar: "ميلك شيك غني بنكهة بسكويت اللوتس المكرمل." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Caramel", ar: "كراميل" },
    desc: { en: "Milk, vanilla ice cream, caramel syrup.", ar: "حليب، آيس كريم بالفانيليا، شراب الكراميل." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Mango", ar: "مانجو" },
    desc: { en: "Milk, mango ice cream, mango syrup.", ar: "حليب , آيس كريم مانجو , شراب مانجو." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Banana", ar: "موز" },
    desc: { en: "Milk, banana ice cream, banana syrup.", ar: "حليب , آيس كريم موز , شراب موز." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Strawberry", ar: "فراولة" },
    desc: { en: "Milk, Strawberry ice cream, strawberry syrup.", ar: "حليب , آيس كريم فراولة , شراب فراولة." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "milkshakes",
    name: { en: "Chocolate", ar: "شوكولاتة" },
    desc: { en: "Milk, chocolate ice cream, chocolate syrup.", ar: "حليب , آيس كريم شوكولاتة , صوص شوكولاتة." },
    priceType: "fixed",
    price: 0
  },
   {
    category: "milkshakes",
    name: { en: "Berries (red, blue, or a mix of berries)", ar: "توت (احمر-ازرق -مزيج توت)" },
    desc: { en: "Milk, berries ice cream, berry syrup.", ar: "حليب , آيس كريم توت , شراب توت." },
    priceType: "fixed",
    price: 0
  },

  // H. Extras
  {
    category: "extras",
    name: { en: "A container of yogurt", ar: "عبوة زبادي" },
    desc: { en: "Add a container of yogurt.", ar: "إضافة علبة زبادي." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "extras",
    name: { en: "Skimmed or Plant-Based Milk", ar: "حليب خالي الدسم أو نباتي" },
    desc: { en: "Substitute with skimmed milk or plant-based milk.", ar: "استبدال الحليب بحليب خالي الدسم أو حليب نباتي." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "extras",
    name: { en: "Vanilla, Caramel, or Hazelnut Flavor", ar: "نكهة فانيليا أو كراميل أو بندق" },
    desc: { en: "Add a shot of vanilla, caramel, or hazelnut syrup.", ar: "إضافة نكهة فانيليا أو كراميل أو بندق لمشروبك." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "extras",
    name: { en: "Whipped Cream", ar: "كريمة مخفوقة" },
    desc: { en: "Light whipped cream topping.", ar: "إضافة طبقة من الكريمة المخفوقة." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "extras",
    name: { en: "Extra Espresso Shot", ar: "شوت إسبريسو إضافي" },
    desc: { en: "Add an extra shot of freshly pulled espresso.", ar: "إضافة جرعة إسبريسو إضافية." },
    priceType: "fixed",
    price: 0
  },

  // I. Shisha (Neutral, informative tone; exact Arabic names preserved)
  {
    category: "shisha",
    name: { en: "قص", ar: "قص" },
    desc: { en: "Traditional shisha.", ar: "شيشة تقليدية." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "shisha",
    name: { en: "سلوم", ar: "سلوم" },
    desc: { en: "Traditional shisha.", ar: "شيشة تقليدية." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "shisha",
    name: { en: "Mixed Fruits / فواكه مشكلة", ar: "فواكه مشكلة" },
    desc: { en: "Mixed fruit flavored shisha.", ar: "شيشة بنكهة الفواكه المشكلة." },
    priceType: "fixed",
    price: 0
  },
  {
    category: "shisha",
    name: { en: "Premium Mixed Fruits / فواكه مشكلة فاخر", ar: "فواكه مشكلة فاخر" },
    desc: { en: "Premium mixed fruit flavored shisha.", ar: "شيشة فاخرة بنكهة الفواكه المشكلة." },
    priceType: "fixed",
    price: 0
  }
];

/* Kids Area Mini Shop Items */
const KIDS_MINISHOP_ITEMS = [
  {
    name: { en: "Popcorn Suld", ar: "فشار ملح" },
    priceType: "fixed",
    price: 20
  },
  {
    name: { en: "Cheas Popcorn", ar: "فشار جبنه" },
    priceType: "fixed",
    price: 25
  },
  {
    name: { en: "Cotton Candy", ar: "غزل البنات" },
    priceType: "fixed",
    price: 20
  },
  {
    name: { en: "Play hour", ar: "ساعه ألعاب" },
    priceType: "fixed",
    price: 60
  },
  {
    name: { en: "Small Toys", ar: "تأجير عرائس نحت" },
    priceType: "fixed",
    price: 500
  },
  {
    name: { en: "Big Toys", ar: "تأجير عرائس نفخ" },
    priceType: "fixed",
    price: 800
  },
];

/* ============================================================================
   3. BILINGUAL UI DICTIONARY (COMPLETE ENGLISH & ARABIC INTERFACE COPY)
   ============================================================================ */
const UI_STRINGS = {
  en: {
    pageTitle: "General Café — Wadi Hof, Helwan Gardens | جنرال كافيه",
    metaDescription: "General Café in Wadi Hof, Helwan Gardens. A warm luxury dark-themed café offering specialty coffee, fresh juices, shisha, Kids Area (Let's Huv Fun), and private event hosting.",
    langSwitchLabel: "العربية",
    brandName: "General Café",
    locationTag: "Wadi Hof",
    locationShort: "Wadi Hof – Helwan Gardens",

    // Welcome Screen
    welcomeSub: "Welcome to",
    skipBtn: "Skip",

    // Navigation
    navAbout: "About Us",
    navMenu: "Menu",
    navKids: "Kids Area",
    navEvents: "Events",
    navContact: "Contact",

    // Hero
    heroHeadline: "Welcome to \nGeneral Café.",
    heroDescription: "Experience refined comfort, freshly roasted coffee, and open-air serenity in the heart of Wadi Hof. Crafted for relaxed evenings, family gatherings, and unforgettable celebrations.",
    heroBtnMenu: "Explore Menu",
    heroBtnKids: "Let's Have Fun",

    // About
    aboutEyebrow: "Our Story & Atmosphere",
    aboutTitle: "A Sanctuary of Warmth in Wadi Hof",
    aboutLead: "In the upscale neighborhood of Wadi Hof, with its delightful air, lies General Café—a spot that blends a passion for football and the electric atmosphere of live matches with the style of a modern café and authentic Egyptian hospitality.",
    aboutBody: "Whether you are looking for a morning cup of coffee, a place to gather with friends to watch a match, a safe space for your children, or an elegant setting to celebrate a special occasion, every corner has been designed with your comfort and privacy in mind..",
    aboutFeat1: "Specialty Coffee, Fresh Juices & Shisha",
    aboutFeat2: "Dedicated & Safe Kids Area (Let's Huv Fun)",
    aboutFeat3: "Private Space for Engagements & Birthdays",
    aboutFeat4: "Clean, Quiet & Family-Friendly Environment",
    aboutBtnMenu: "Discover Our Menu",

    // Menu
    menuEyebrow: "Crafted Beverages & More",
    menuTitle: "The General Menu",
    menuSubtitle: "From rich hot espresso and creamy milkshakes to fresh seasonal juices and traditional shisha.",
    madeAtGeneralTitle: "Made at General Café",
    menuSearchPlaceholder: "Search drinks, flavors, or categories...",
    menuAllCategories: "All Categories",
    currency: "EGP",
    priceOnRequest: "Price on request",
    experimentalPrice: "Experimental Price",
    experimentalPending: "Experimental Price (Pending Confirmation)",
    priceVariesGame: "Price varies by game.",
    menuNoResults: "No matching drinks found.",
    menuNoResultsSub: "Try searching with a different keyword or browse all categories.",
    menuResetBtn: "Clear Search & Filters",

    // Kids Area
    kidsEyebrow: "Dedicated Family & Kids Zone",
    kidsDescription: "A clean, safe, and joyful play destination right inside General Café. Designed so children can play happily while parents unwind in complete peace of mind.",
    kidsTag1: "Clean & Safe",
    kidsTag2: "Family-Friendly",
    kidsTag3: "Kid-Friendly",
    kidsTag4: "Comfortable Seating",
    kidsVideoCaption: "Inside Let's Huv Fun — Safe & Lively Play Space",
    miniShopTitle: "Kids Mini Shop",
    miniShopSub: "Fun treats and games available inside the kids zone",
    kidsConnectTitle: "Connect with Let's Huv Fun",
    kidsConnectSub: "Follow updates, inquire about playtime, or reach us directly.",
    kidsFacebook: "Facebook Page",
    kidsInstagram: "Instagram",
    kidsWhatsappGroup: "WhatsApp Group",
    kidsWhatsappDirect: "WhatsApp",
    kidsCallDirect: "Call",

    // Events
    eventsEyebrow: "Private Hosting & Gatherings",
    eventsTitle: "Events & Celebrations",
    eventsSubtitle: "General Café hosts tailored gatherings upon request — including birthday parties, engagement setups, family celebrations, and special occasions in a warm, refined setting.",
    eventBookCta: "Inquire & Book Event",

    // Contact & Booking
    contactEyebrow: "Visit or Reserve",
    contactTitle: "Find Us & Book Your Event",
    contactLead: "We welcome daily guests in Wadi Hof, Helwan Gardens. Planning a birthday, engagement, or group gathering? Send your booking details directly via WhatsApp.",
    labelAddress: "Primary Address",
    labelAltAddress: "Alternative Address",
    labelMaps: "Location Map",
    valueMaps: "Open in Google Maps",
    labelWhatsapp: "WhatsApp & Phone",
    labelFacebook: "Facebook",
    valueFacebook: "General Café Official Page",
    labelInstagram: "Instagram",
    valueInstagram: "@nader_elbahnsawy",

    bookingBadge: "WhatsApp Reservation",
    bookingTitle: "Event & Gathering Booking",
    bookingInstructions: "Click the button below to open WhatsApp with our official booking template. Simply fill in the blank fields inside your WhatsApp message and send it to our team.",
    bookingPreviewLabel: "Message Template Preview",
    bookingCtaBtn: "Book via WhatsApp",
    bookingNote: "Bookings are confirmed directly with café management via WhatsApp.",
    bookingTemplate: "Event Type: \nNumber of Guests: \nConsumables: \nPreferred Area Inside the Café: ",

    // Footer & Developer Popup
    footerDesc: "Warm luxury, fresh air, specialty beverages, family comfort, and memorable celebrations in Wadi Hof, Helwan Gardens.",
    footerQuickLinks: "Quick Links",
    footerContact: "Contact & Location",
    copyrightText: "© 2026 General Café. All rights reserved.",
    devRoleLabel: "Web Designer & Developer",
    devFollowBtn: "Follow on Instagram"
  },

  ar: {
    pageTitle: "جنرال كافيه — وادي حوف، حدائق حلوان | General Café",
    metaDescription: "جنرال كافيه في وادي حوف، حدائق حلوان. كافيه راقٍ بأجواء دافئة يقدم القهوة المختصة، العصائر الطازجة، الشيشة، منطقة أطفال (Let's Huv Fun)، وتنظيم المناسبات الخاصة.",
    langSwitchLabel: "English",
    brandName: "جنرال كافيه",
    locationTag: "وادي حوف",
    locationShort: "وادي حوف – حدائق حلوان",

    // Welcome Screen
    welcomeSub: "مرحباً بكم في",
    skipBtn: "تخطي",

    // Navigation
    navAbout: "عن المقهى",
    navMenu: "قائمة المشروبات",
    navKids: "منطقة الأطفال",
    navEvents: "المناسبات",
    navContact: "التواصل",

    // Hero
    heroHeadline: "مرحبا بكم \nفي كافيه جنيرال.",
    heroDescription: "استمتع بالراحة والهدوء والقهوة المحضرة بعناية في قلب وادي حوف. وجهة مصممة للأمسيات الهادئة، تجمعات العائلة، والاحتفالات التي لا تُنسى.",
    heroBtnMenu: "استكشف القائمة",
    heroBtnKids: "منطقة الأطفال",

    // About
    aboutEyebrow: "قصتنا وأجواء المكان",
    aboutTitle: "واحة من الدفء والهدوء في وادي حوف",
    aboutLead: "في وادي حوف الراقية وهوائها الجميل , يوجد كافيه جنيرال يجمع بين حب الكوره واجواء مباريات حماسيه والكافيهات العصريه وكرم الضيافه المصري الأصيل.",
    aboutBody: "سواء كنت تبحث عن فنجان قهوة صباحي، أو تجمع مع الأصدقاء لمشاهدة المباريات ، أو مساحة آمنة لأطفالك، أو مكان راقٍ للاحتفال بمناسبة خاصة، فقد صُمم كل ركن لراحتك وخصوصيتك.",
    aboutFeat1: "قهوة مختصة، عصائر طازجة وشيشة",
    aboutFeat2: "منطقة أطفال مخصصة وآمنة (Let's Huv Fun)",
    aboutFeat3: "مساحة مجهزة لحفلات الخطوبة وأعياد الميلاد",
    aboutFeat4: "بيئة نظيفة وهادئة ومناسبة للعائلات",
    aboutBtnMenu: "تصفح قائمة المشروبات",

    // Menu
    menuEyebrow: "مشروبات محضرة بعناية",
    menuTitle: "قائمة جنرال كافيه",
    menuSubtitle: "من الإسبريسو الساخن والميلك شيك الكريمي إلى العصائر الطازجة والشيشة.",
    madeAtGeneralTitle: "صنع الكافيه",
    menuSearchPlaceholder: "ابحث عن مشروب أو نكهة أو قسم...",
    menuAllCategories: "جميع الأقسام",
    currency: "ج.م",
    priceOnRequest: "السعر يُحدد بالكافيه",
    experimentalPrice: "سعر تجريبي",
    experimentalPending: "سعر تجريبي (قيد التحديد)",
    priceVariesGame: "السعر حسب اللعبة.",
    menuNoResults: "لا توجد مشروبات مطابقة لبحثك.",
    menuNoResultsSub: "جرّب البحث بكلمة أخرى أو تصفح جميع الأقسام.",
    menuResetBtn: "مسح البحث والفلاتر",

    // Kids Area
    kidsEyebrow: "منطقة مخصصة للأطفال والعائلة",
    kidsDescription: "وجهة ألعاب نظيفة وآمنة ومبهجة داخل جنرال كافيه. صُممت ليستمتع الأطفال باللعب والمرح بينما ينعم الأهل بالراحة والهدوء.",
    kidsTag1: "نظيفة وآمنة",
    kidsTag2: "مناسبة للعائلات",
    kidsTag3: "صديقة للأطفال",
    kidsTag4: "جلسات مريحة",
    kidsVideoCaption: "داخل Let's Huv Fun — مساحة لعب آمنة وممتعة",
    miniShopTitle: "ميني شوب الأطفال",
    miniShopSub: "تسالي وألعاب ممتعة متوفرة داخل منطقة الأطفال",
    kidsConnectTitle: "تواصل مع Let's Huv Fun",
    kidsConnectSub: "تابع أحدث الفعاليات أو تواصل معنا مباشرة للاستفسار.",
    kidsFacebook: "صفحة فيسبوك",
    kidsInstagram: "إنستغرام",
    kidsWhatsappGroup: "جروب واتساب",
    kidsWhatsappDirect: "واتساب",
    kidsCallDirect: "اتصال",

    // Events
    eventsEyebrow: "استضافة الحفلات والتجمعات",
    eventsTitle: "المناسبات والاحتفالات",
    eventsSubtitle: "يستضيف جنرال كافيه المناسبات الخاصة حسب الطلب — بما في ذلك أعياد الميلاد، حفلات الخطوبة، والتجمعات العائلية في أجواء دافئة وراقية.",
    eventBookCta: "احجز مناسبتك الآن",

    // Contact & Booking
    contactEyebrow: "زورونا أو احجزوا مناسبتكم",
    contactTitle: "الموقع وحجز المناسبات",
    contactLead: "نسعد باستقبالكم يومياً في وادي حوف، حدائق حلوان. هل تخطط لعيد ميلاد أو خطوبة أو تجمع عائلي؟ أرسل تفاصيل الحجز مباشرة عبر واتساب.",
    labelAddress: "العنوان الرئيسي",
    labelAltAddress: "عنوان بديل",
    labelMaps: "الموقع على الخريطة",
    valueMaps: "افتح في خرائط جوجل",
    labelWhatsapp: "واتساب وهاتف",
    labelFacebook: "فيسبوك",
    valueFacebook: "الصفحة الرسمية لجنرال كافيه",
    labelInstagram: "إنستغرام",
    valueInstagram: "@nader_elbahnsawy",

    bookingBadge: "الحجز عبر واتساب",
    bookingTitle: "حجز المناسبات والتجمعات",
    bookingInstructions: "اضغط على الزر أدناه لفتح واتساب مع نموذج الحجز الرسمي. كل ما عليك هو ملء البيانات الفارغة داخل رسالة واتساب وإرسالها إلى فريقنا.",
    bookingPreviewLabel: "معاينة نموذج رسالة الحجز",
    bookingCtaBtn: "احجز عبر واتساب",
    bookingNote: "يتم تأكيد الحجوزات مباشرة مع إدارة الكافيه عبر واتساب.",
    bookingTemplate: "نوع الحفلة: \nعدد الأفراد: \nالمستهلكات: \nالمكان المفضل داخل الكافيه: ",

    // Footer & Developer Popup
    footerDesc: "فخامة دافئة، هواء نقي، مشروبات مميزة، راحة للعائلة، واحتفالات لا تُنسى في وادي حوف، حدائق حلوان.",
    footerQuickLinks: "روابط سريعة",
    footerContact: "التواصل والموقع",
    copyrightText: "© 2026 جنرال كافيه (General Café). جميع الحقوق محفوظة.",
    devRoleLabel: "تصميم وتطوير الموقع",
    devFollowBtn: "تابع على إنستغرام"
  }
};

/* ============================================================================
   4. APPLICATION STATE
   ============================================================================ */
const APP_STATE = {
  lang: "en",
  activeCategory: "all",
  searchQuery: "",
  lastFocusedElement: null
};

/* ============================================================================
   5. INITIALIZATION & SAFE BOOTSTRAP
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initButterflyCursor();
  try {
    initImageLightbox();
    initSavedLanguage();
    initWelcomeScreen();
    hydrateStaticMedia();
    renderAllDynamicSections();
    initNavigation();
    initMenuControls();
    initDeveloperModal();
    initScrollObserver();
  } catch (err) {
    // Ensure welcome screen never blocks site access if an unexpected error occurs
    const welcome = document.getElementById("welcome-screen");
    if (welcome) welcome.classList.add("is-dismissed");
    console.error("General Café initialization notice:", err);
    initMenuControls();
    initDeveloperModal();
    initScrollObserver();
  }
});

/* ============================================================================
   6. BILINGUAL SYSTEM (ARABIC RTL / ENGLISH LTR)
   ============================================================================ */
function initSavedLanguage() {
  try {
    const storedLang = localStorage.getItem("general_cafe_lang");
    if (storedLang === "ar" || storedLang === "en") {
      APP_STATE.lang = storedLang;
    }
  } catch (e) {
    APP_STATE.lang = "en";
  }
  applyLanguage(APP_STATE.lang, false);
}

function toggleLanguage() {
  const nextLang = APP_STATE.lang === "en" ? "ar" : "en";
  APP_STATE.lang = nextLang;
  try {
    localStorage.setItem("general_cafe_lang", nextLang);
  } catch (e) {
    // Ignore storage restrictions
  }
  applyLanguage(nextLang, true);
}

function applyLanguage(lang, reRenderDynamic = true) {
  const dict = UI_STRINGS[lang];
  const htmlEl = document.documentElement;

  htmlEl.setAttribute("lang", lang);
  htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

  // Update SEO Title & Meta Description
  document.title = dict.pageTitle;
  const metaDesc = document.getElementById("meta-description");
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDescription);

  // Update Language Toggle Button Label
  const toggleLabel = document.getElementById("lang-toggle-label");
  if (toggleLabel) toggleLabel.textContent = dict.langSwitchLabel;

  // Update all static [data-i18n] elements
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Update Menu Search Placeholder
  const searchInput = document.getElementById("menu-search-input");
  if (searchInput) {
    searchInput.setAttribute("placeholder", dict.menuSearchPlaceholder);
  }

  // Update WhatsApp Booking Template & Link
  updateWhatsAppBooking(lang);

  if (reRenderDynamic) {
    renderAllDynamicSections();
  }
}

/* ============================================================================
   7. WELCOME / INTRO SCREEN (~2.5 SECONDS + SKIP BUTTON)
   ============================================================================ */
function initWelcomeScreen() {
  const welcomeScreen = document.getElementById("welcome-screen");
  const progressBar = document.getElementById("welcome-progress-bar");
  const skipBtn = document.getElementById("welcome-skip-btn");
  const welcomeBg = document.getElementById("welcome-bg-media");

  if (!welcomeScreen) return;

  // Preload night café background safely
  if (welcomeBg && SITE_CONFIG.media.welcomeNightBg) {
    const testImg = new Image();
    testImg.onload = () => {
      welcomeBg.style.backgroundImage = `url('${SITE_CONFIG.media.welcomeNightBg}')`;
    };
    testImg.onerror = () => {
      welcomeBg.style.backgroundImage = "none";
    };
    testImg.src = SITE_CONFIG.media.welcomeNightBg;
  }

  let dismissed = false;
  const dismissWelcome = () => {
    if (dismissed) return;
    dismissed = true;
    if (progressBar) progressBar.style.width = "100%";
    welcomeScreen.classList.add("is-dismissed");
    setTimeout(() => {
      welcomeScreen.style.display = "none";
    }, 700);
  };

  if (skipBtn) {
    skipBtn.addEventListener("click", dismissWelcome);
  }

  // Respect prefers-reduced-motion
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const totalDuration = prefersReduced ? 600 : 2500;
  const startTime = performance.now();

  function animateProgress(now) {
    if (dismissed) return;
    const elapsed = now - startTime;
    const pct = Math.min((elapsed / totalDuration) * 100, 100);
    if (progressBar) {
      progressBar.style.width = `${pct}%`;
    }
    if (elapsed < totalDuration) {
      requestAnimationFrame(animateProgress);
    } else {
      dismissWelcome();
    }
  }

  requestAnimationFrame(animateProgress);

  // Hard safety fallback timer so welcome screen can never trap users
  setTimeout(dismissWelcome, totalDuration + 400);
}

/* ============================================================================
   8. STATIC MEDIA HYDRATION & GRACEFUL ERROR HANDLING
   ============================================================================ */
function handleImageError(imgElement) {
  if (!imgElement) return;
  imgElement.style.display = "none";
}

function hydrateStaticMedia() {
  // Hero Image
  const heroImg = document.getElementById("hero-bg-img");
  if (heroImg) {
    heroImg.src = SITE_CONFIG.media.heroBg;
    heroImg.onerror = () => handleImageError(heroImg);
  }

  // Kids Area Logo (falls back cleanly to stylized emblem if local logo file not found)
  const kidsLogo = document.getElementById("kids-logo-img");
  if (kidsLogo) {
    kidsLogo.src = SITE_CONFIG.media.kidsArea.logoSrc;
    kidsLogo.onerror = () => handleImageError(kidsLogo);
  }

  // Kids Area Video
  const kidsVideo = document.getElementById("kids-area-video");
  const kidsVideoFallback = document.getElementById("kids-video-fallback");
  if (kidsVideo) {
    kidsVideo.poster = SITE_CONFIG.media.kidsArea.videoPoster;
    kidsVideo.src = SITE_CONFIG.media.kidsArea.videoSrc;
    kidsVideo.onerror = () => {
      kidsVideo.style.display = "none";
      if (kidsVideoFallback) kidsVideoFallback.classList.remove("hidden");
    };
  }

  // Developer Profile Photo (falls back cleanly to "NA" monogram)
  const devImg = document.getElementById("dev-profile-img");
  if (devImg) {
    devImg.src = SITE_CONFIG.developer.profileImage;
    devImg.onerror = () => handleImageError(devImg);
  }
}

/* ============================================================================
   9. DYNAMIC COMPONENT RENDERERS
   ============================================================================ */
function renderAllDynamicSections() {
  renderAboutMediaCards();
  renderFeaturedDrinks();
  renderMenuCategoryTabs();
  renderMenuGrid();
  renderKidsAreaComponents();
  renderEventsGallery();
  renderContactAndFooter();
}

/* 9A. About Section: 3 Medium-Sized Media Cards */
function renderAboutMediaCards() {
  const container = document.getElementById("about-media-cards");
  if (!container) return;
  const lang = APP_STATE.lang;

  container.innerHTML = "";
  SITE_CONFIG.media.aboutCards.forEach((card) => {
    const article = document.createElement("article");
    article.className = `about-media-card${card.featured ? " about-media-card--featured" : ""}`;

    const visualWrap = document.createElement("div");
    visualWrap.className = "about-media-visual";

    if (card.type === "video") {
      const video = document.createElement("video");
      video.src = card.src;
      video.poster = card.poster;
      video.controls = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("aria-label", card.title[lang]);
      video.onerror = () => {
        // Replace broken video gracefully with poster image
        const fallbackImg = document.createElement("img");
        fallbackImg.src = card.poster;
        fallbackImg.alt = card.title[lang];
        fallbackImg.onerror = () => handleImageError(fallbackImg);
        visualWrap.replaceChild(fallbackImg, video);
      };
      visualWrap.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = card.src;
      img.alt = card.title[lang];
      img.loading = "lazy";
      img.onerror = () => handleImageError(img);
      visualWrap.appendChild(img);
    }

    const badge = document.createElement("span");
    badge.className = "media-tag-badge";
    badge.textContent = card.badge[lang];
    visualWrap.appendChild(badge);

    const body = document.createElement("div");
    body.className = "about-media-body";

    const title = document.createElement("h3");
    title.className = "about-media-title";
    title.textContent = card.title[lang];

    const caption = document.createElement("p");
    caption.className = "about-media-caption";
    caption.textContent = card.caption[lang];

    body.appendChild(title);
    body.appendChild(caption);

    article.appendChild(visualWrap);
    article.appendChild(body);
    container.appendChild(article);
  });
}

/* 9B. "Made at General Café" — 4 Compact Featured Drinks */
function renderFeaturedDrinks() {
  const grid = document.getElementById("featured-drinks-grid");
  if (!grid) return;
  const lang = APP_STATE.lang;

  grid.innerHTML = "";
  SITE_CONFIG.media.featuredDrinks.forEach((drink) => {
    const card = document.createElement("div");
    card.className = "featured-drink-card";

    const thumb = document.createElement("div");
    thumb.className = "featured-drink-thumb";

    const img = document.createElement("img");
    img.src = drink.image;
    img.alt = drink.name[lang];
    img.loading = "lazy";
    img.onerror = () => handleImageError(img);
    thumb.appendChild(img);

    const info = document.createElement("div");
    info.className = "featured-drink-info";

    const name = document.createElement("h4");
    name.className = "featured-drink-name";
    name.textContent = drink.name[lang];

    const caption = document.createElement("p");
    caption.className = "featured-drink-caption";
    caption.textContent = drink.caption[lang];

    info.appendChild(name);
    info.appendChild(caption);

    card.appendChild(thumb);
    card.appendChild(info);
    grid.appendChild(card);
  });
}

/* 9C. Menu Category Filter Tabs */
function renderMenuCategoryTabs() {
  const tabsContainer = document.getElementById("menu-category-tabs");
  if (!tabsContainer) return;
  const lang = APP_STATE.lang;
  const dict = UI_STRINGS[lang];

  tabsContainer.innerHTML = "";

  const allTab = createCategoryTab("all", dict.menuAllCategories, APP_STATE.activeCategory === "all");
  tabsContainer.appendChild(allTab);

  MENU_CATEGORIES.forEach((cat) => {
    const tab = createCategoryTab(cat.id, cat[lang], APP_STATE.activeCategory === cat.id);
    tabsContainer.appendChild(tab);
  });
}

function createCategoryTab(categoryId, labelText, isActive) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `category-tab${isActive ? " active" : ""}`;
  btn.setAttribute("role", "tab");
  btn.setAttribute("aria-selected", isActive ? "true" : "false");
  btn.textContent = labelText;

  btn.addEventListener("click", () => {
    APP_STATE.activeCategory = categoryId;
    renderMenuCategoryTabs();
    renderMenuGrid();
  });

  return btn;
}

/* 9D. Interactive Menu Grid (Search + Category Filter + Strict Pricing Rules) */
function renderMenuGrid() {
  const container = document.getElementById("menu-results-container");
  const emptyState = document.getElementById("menu-empty-state");
  if (!container || !emptyState) return;

  const lang = APP_STATE.lang;
  const dict = UI_STRINGS[lang];
  const query = APP_STATE.searchQuery.trim().toLowerCase();

  container.innerHTML = "";
  let totalMatches = 0;

  MENU_CATEGORIES.forEach((cat) => {
    if (APP_STATE.activeCategory !== "all" && APP_STATE.activeCategory !== cat.id) {
      return;
    }

    const catMatches = MENU_ITEMS.filter((item) => {
      if (item.category !== cat.id) return false;
      if (!query) return true;

      const haystack = [
        item.name.en,
        item.name.ar,
        item.desc.en,
        item.desc.ar,
        cat.en,
        cat.ar
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });

    if (catMatches.length === 0) return;
    totalMatches += catMatches.length;

    const sectionGroup = document.createElement("div");
    sectionGroup.className = "menu-category-group";

    const headingRow = document.createElement("div");
    headingRow.className = "menu-category-heading";

    const title = document.createElement("h3");
    title.className = "menu-category-title";
    title.textContent = cat[lang];
    headingRow.appendChild(title);

    if (cat.note && cat.note[lang]) {
      const noteBadge = document.createElement("span");
      noteBadge.className = "menu-category-note";
      noteBadge.textContent = cat.note[lang];
      headingRow.appendChild(noteBadge);
    }

    sectionGroup.appendChild(headingRow);

    const itemsGrid = document.createElement("div");
    itemsGrid.className = "menu-items-grid";

    catMatches.forEach((item) => {
      const card = document.createElement("article");
      card.className = "menu-item-card";

      const topRow = document.createElement("div");
      topRow.className = "menu-item-top";

      const nameEl = document.createElement("h4");
      nameEl.className = "menu-item-name";
      nameEl.textContent = item?.name?.[lang] || item?.name?.en || item?.name?.ar || "Menu item";
      topRow.appendChild(nameEl);

      // Strict Pricing Rules: Fixed EGP, Experimental Price, or Price on request
      if (item.priceType === "fixed") {
        const priceEl = document.createElement("span");
        priceEl.className = "menu-item-price";
        priceEl.textContent = `${item.price} ${dict.currency}`;
        topRow.appendChild(priceEl);
      } else if (item.priceType === "experimental") {
        const badgeEl = document.createElement("span");
        badgeEl.className = "menu-item-badge badge-experimental";
        badgeEl.textContent = dict.experimentalPrice;
        topRow.appendChild(badgeEl);
      } else {
        const reqEl = document.createElement("span");
        reqEl.className = "menu-item-badge badge-request";
        reqEl.textContent = dict.priceOnRequest;
        topRow.appendChild(reqEl);
      }

      const descEl = document.createElement("p");
      descEl.className = "menu-item-desc";
      descEl.textContent = item?.desc?.[lang] || item?.desc?.en || item?.desc?.ar || "";

      card.appendChild(topRow);
      card.appendChild(descEl);
      itemsGrid.appendChild(card);
    });

    sectionGroup.appendChild(itemsGrid);
    container.appendChild(sectionGroup);
  });

  if (totalMatches === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }
}

/* 9E. Kids Area ("Let's Huv Fun") Photos, Mini Shop & Social Contacts */
function renderKidsAreaComponents() {
  const lang = APP_STATE.lang;
  const dict = UI_STRINGS[lang];

  // 3 Replaceable Photos
  const photosGrid = document.getElementById("kids-photos-grid");
  if (photosGrid) {
    photosGrid.innerHTML = "";
    SITE_CONFIG.media.kidsArea.photos.forEach((photo) => {
      const card = document.createElement("div");
      card.className = "kids-photo-card";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.label[lang];
      img.loading = "lazy";
      img.onerror = () => handleImageError(img);

      const label = document.createElement("div");
      label.className = "kids-photo-label";
      label.textContent = photo.label[lang];

      card.appendChild(img);
      card.appendChild(label);
      photosGrid.appendChild(card);
    });
  }

  // Mini Shop (Popcorn, Cotton Candy, Toys)
  const miniShopList = document.getElementById("kids-minishop-list");
  if (miniShopList) {
    miniShopList.innerHTML = "";
    KIDS_MINISHOP_ITEMS.forEach((item) => {
      const row = document.createElement("div");
      row.className = "minishop-row";

      const name = document.createElement("span");
      name.className = "minishop-item-name";
      name.textContent = item.name[lang];

      const badge = document.createElement("span");

if (item.priceType === "fixed") {
  badge.className = "menu-item-price";
  badge.textContent = `${item.price} ${dict.currency}`;
} else if (item.priceType === "experimental") {
  badge.className = "menu-item-badge badge-experimental";
  badge.textContent = dict.experimentalPending;
} else {
  badge.className = "menu-item-badge badge-request";
  badge.textContent = dict.priceVariesGame;
}

row.appendChild(name);
row.appendChild(badge);
miniShopList.appendChild(row);
    });
  }

  // Kids Area Social & Contact Links
  const linksGrid = document.getElementById("kids-social-links");
  if (linksGrid) {
    linksGrid.innerHTML = "";
    const linksData = [
      {
        label: dict.kidsFacebook,
        href: SITE_CONFIG.kidsAreaLinks.facebook,
        external: true,
        icon: `<svg class="kids-social-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`
      },
      {
        label: dict.kidsInstagram,
        href: SITE_CONFIG.kidsAreaLinks.instagram,
        external: true,
        icon: `<svg class="kids-social-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`
      },
      {
        label: dict.kidsWhatsappGroup,
        href: SITE_CONFIG.kidsAreaLinks.whatsappGroup,
        external: true,
        icon: `<svg class="kids-social-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
      },
      {
        label: `${dict.kidsWhatsappDirect}: ${SITE_CONFIG.kidsAreaLinks.phoneDisplay}`,
        href: SITE_CONFIG.kidsAreaLinks.whatsapp,
        external: true,
        icon: `<svg class="kids-social-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`
      },
      {
        label: `${dict.kidsCallDirect}: ${SITE_CONFIG.kidsAreaLinks.phoneDisplay}`,
        href: SITE_CONFIG.kidsAreaLinks.phoneTel,
        external: false,
        icon: `<svg class="kids-social-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
      }
    ];

    linksData.forEach((link) => {
      const a = document.createElement("a");
      a.className = "kids-social-btn";
      a.href = link.href;
      if (link.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.innerHTML = `${link.icon}<span>${link.label}</span>`;
      linksGrid.appendChild(a);
    });
  }
}

/* 9F. Events Gallery — 4 Medium-Sized Cards + Smooth Booking Transition */
function renderEventsGallery() {
  const grid = document.getElementById("events-grid");
  if (!grid) return;
  const lang = APP_STATE.lang;
  const dict = UI_STRINGS[lang];

  grid.innerHTML = "";
  SITE_CONFIG.media.eventsGallery.forEach((ev) => {
    const card = document.createElement("article");
    card.className = "event-card";

    const mediaWrap = document.createElement("div");
    mediaWrap.className = "event-card-media";

    const img = document.createElement("img");
    img.src = ev.image;
    img.alt = ev.title[lang];
    img.loading = "lazy";
    img.onerror = () => handleImageError(img);
    mediaWrap.appendChild(img);

    const body = document.createElement("div");
    body.className = "event-card-body";

    const title = document.createElement("h3");
    title.className = "event-card-title";
    title.textContent = ev.title[lang];

    const caption = document.createElement("p");
    caption.className = "event-card-caption";
    caption.textContent = ev.caption[lang];

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "event-book-btn";
    btn.textContent = dict.eventBookCta;
    btn.addEventListener("click", () => {
      scrollToBookingPanel();
    });

    body.appendChild(title);
    body.appendChild(caption);
    body.appendChild(btn);

    card.appendChild(mediaWrap);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

function scrollToBookingPanel() {
  const bookingPanel = document.getElementById("booking-panel");
  const contactSection = document.getElementById("contact");
  const target = bookingPanel || contactSection;
  if (!target) return;

  target.scrollIntoView({ behavior: "smooth", block: "center" });

  if (bookingPanel) {
    bookingPanel.classList.add("is-highlighted");
    setTimeout(() => {
      bookingPanel.classList.remove("is-highlighted");
    }, 1800);
  }
}

/* 9G. Contact Section, WhatsApp Booking URL Encoder & Footer */
function renderContactAndFooter() {
  const lang = APP_STATE.lang;
  const dict = UI_STRINGS[lang];

  const detailsList = document.getElementById("contact-details-list");
  if (detailsList) {
    detailsList.innerHTML = "";

    const items = [
      {
        label: dict.labelAddress,
        value: SITE_CONFIG.addressPrimary[lang],
        href: SITE_CONFIG.googleMapsUrl,
        external: true,
        icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`
      },
      {
        label: dict.labelAltAddress,
        value: SITE_CONFIG.addressAlternative[lang],
        href: null,
        external: false,
        icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`
      },
      {
        label: dict.labelMaps,
        value: dict.valueMaps,
        href: SITE_CONFIG.googleMapsUrl,
        external: true,
        icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`
      },
      {
        label: dict.labelWhatsapp,
        value: SITE_CONFIG.phoneDisplay,
        href: SITE_CONFIG.whatsappBaseUrl,
        external: true,
        icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`
      },
      {
        label: dict.labelFacebook,
        value: dict.valueFacebook,
        href: SITE_CONFIG.socialLinks.facebook,
        external: true,
        icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`
      },
      {
        label: dict.labelInstagram,
        value: dict.valueInstagram,
        href: SITE_CONFIG.socialLinks.instagram,
        external: true,
        icon: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`
      }
    ];

    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "contact-item-card";

      const iconWrap = document.createElement("div");
      iconWrap.className = "contact-item-icon";
      iconWrap.innerHTML = item.icon;

      const textWrap = document.createElement("div");
      const labelEl = document.createElement("span");
      labelEl.className = "contact-item-label";
      labelEl.textContent = item.label;

      let valueEl;
      if (item.href) {
        valueEl = document.createElement("a");
        valueEl.href = item.href;
        if (item.external) {
          valueEl.target = "_blank";
          valueEl.rel = "noopener noreferrer";
        }
      } else {
        valueEl = document.createElement("span");
      }
      valueEl.className = "contact-item-value";
      valueEl.textContent = item.value;

      textWrap.appendChild(labelEl);
      textWrap.appendChild(valueEl);

      card.appendChild(iconWrap);
      card.appendChild(textWrap);
      detailsList.appendChild(card);
    });
  }

  // Footer Contact List
  const footerList = document.getElementById("footer-contact-list");
  if (footerList) {
    footerList.innerHTML = `
      <li><a href="${SITE_CONFIG.googleMapsUrl}" target="_blank" rel="noopener noreferrer">${SITE_CONFIG.addressPrimary[lang]}</a></li>
      <li><a href="${SITE_CONFIG.whatsappBaseUrl}" target="_blank" rel="noopener noreferrer">WhatsApp: ${SITE_CONFIG.phoneDisplay}</a></li>
      <li><a href="${SITE_CONFIG.phoneTel}">Tel: ${SITE_CONFIG.phoneDisplay}</a></li>
      <li><a href="${SITE_CONFIG.socialLinks.facebook}" target="_blank" rel="noopener noreferrer">${dict.labelFacebook}</a></li>
      <li><a href="${SITE_CONFIG.socialLinks.instagram}" target="_blank" rel="noopener noreferrer">${dict.labelInstagram}</a></li>
    `;
  }
}

function updateWhatsAppBooking(lang) {
  const dict = UI_STRINGS[lang];
  const templateEl = document.getElementById("booking-template-text");
  const bookingBtn = document.getElementById("whatsapp-booking-btn");

  const blankTemplate = dict.bookingTemplate;
  if (templateEl) {
    templateEl.textContent = blankTemplate;
  }

  if (bookingBtn) {
    const encodedText = encodeURIComponent(blankTemplate);
    bookingBtn.href = `${SITE_CONFIG.whatsappBaseUrl}?text=${encodedText}`;
  }
}

/* ============================================================================
   10. NAVIGATION BAR, MOBILE DRAWER & ACTIVE SECTION HIGHLIGHTING
   ============================================================================ */
function initNavigation() {
  const header = document.getElementById("site-header");
  const langToggle = document.getElementById("lang-toggle");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (langToggle) {
    langToggle.addEventListener("click", toggleLanguage);
  }

  const closeMobileMenu = () => {
    if (!primaryNav || !mobileToggle) return;
    primaryNav.classList.remove("is-open");
    mobileToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (mobileToggle && primaryNav) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  // Sticky Header Style on Scroll
  const onScroll = () => {
    if (header) {
      if (window.scrollY > 30) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Active Navbar Link Highlighting via IntersectionObserver
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("data-section") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }
}

/* ============================================================================
   11. MENU SEARCH & RESET INTERACTIONS
   ============================================================================ */
function initMenuControls() {
  const searchInput = document.getElementById("menu-search-input");
  const clearBtn = document.getElementById("menu-search-clear");
  const resetBtn = document.getElementById("menu-reset-btn");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      APP_STATE.searchQuery = e.target.value;
      if (clearBtn) {
        clearBtn.classList.toggle("hidden", APP_STATE.searchQuery.length === 0);
      }
      renderMenuGrid();
    });
  }

  const resetAllFilters = () => {
    APP_STATE.searchQuery = "";
    APP_STATE.activeCategory = "all";
    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.classList.add("hidden");
    renderMenuCategoryTabs();
    renderMenuGrid();
  };

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      APP_STATE.searchQuery = "";
      if (searchInput) {
        searchInput.value = "";
        searchInput.focus();
      }
      clearBtn.classList.add("hidden");
      renderMenuGrid();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetAllFilters);
  }
}

/* ============================================================================
   12. DEVELOPER CREDIT POPUP MODAL (KEYBOARD & FOCUS ACCESSIBLE)
   ============================================================================ */
function initDeveloperModal() {
  const openBtn = document.getElementById("dev-credit-btn");
  const modal = document.getElementById("dev-modal");
  const closeBtn = document.getElementById("dev-modal-close");
  const nameEl = document.getElementById("dev-modal-name");
  const igLink = document.getElementById("dev-instagram-link");

  if (!openBtn || !modal || !closeBtn) return;

  // Hydrate developer details from central config
  openBtn.textContent = `Website by ${SITE_CONFIG.developer.name}`;
  if (nameEl) nameEl.textContent = SITE_CONFIG.developer.name;
  if (igLink) igLink.href = SITE_CONFIG.developer.instagramUrl;

  const openModal = () => {
    APP_STATE.lastFocusedElement = document.activeElement;
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.add("hidden");
    document.body.style.overflow = "";
    if (APP_STATE.lastFocusedElement && typeof APP_STATE.lastFocusedElement.focus === "function") {
      APP_STATE.lastFocusedElement.focus();
    }
  };

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);

  // Close when clicking backdrop outside card
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Keyboard support: Escape key & Focus Trap inside modal
  document.addEventListener("keydown", (e) => {
    if (modal.classList.contains("hidden")) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
      return;
    }

    if (e.key === "Tab") {
      const focusable = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });
}

/* ============================================================================
   13. DISCIPLINED SCROLL ENTRANCE ANIMATIONS (INTERSECTION OBSERVER)
   ============================================================================ */
function initScrollObserver() {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}
/* ============================================================================
   14. IMAGE LIGHTBOX (فتح وتكبير أي صورة عند الضغط عليها)
   ============================================================================ */
function initImageLightbox() {
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  if (!lightbox || !lightboxImg) return;

  // أي صورة جوه الكروت أو اللوجو لما يتداس عليها تفتح
  document.addEventListener("click", (e) => {
    const targetImg = e.target.closest(
      ".kids-photo-card img, .about-media-visual img, .event-card-media img, .featured-drink-thumb img, .kids-logo-img, .dev-avatar-img"
    );

    if (targetImg && targetImg.src) {
      lightboxImg.src = targetImg.src;
      lightboxImg.alt = targetImg.alt || "";
      if (lightboxCaption) {
        lightboxCaption.textContent = targetImg.alt || "";
      }
      lightbox.classList.remove("hidden");
      document.body.style.overflow = "hidden";
    }
  });

  const closeLightbox = () => {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  // يقفل لما تدوس بره الصورة
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // يقفل بزرار Esc في الكيبورد
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });
}
document.getElementById("nav-dev-credit")?.addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("dev-credit-btn")?.click();
});
/* ============================================================================
   15. BUTTERFLY CUSTOM CURSOR (DESKTOP / FINE POINTER ONLY)
   ============================================================================ */
function initButterflyCursor() {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (min-width: 769px)"
  );
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (!finePointer.matches || reducedMotion.matches) return;

  // إنشاء الفراشة بدون تعديل HTML
  const cursor = document.createElement("div");
  cursor.className = "butterfly-cursor";
  cursor.setAttribute("aria-hidden", "true");

  cursor.innerHTML = `
    <svg class="butterfly-cursor__svg"
         viewBox="0 0 64 64"
         xmlns="http://www.w3.org/2000/svg">

      <g fill="none"
         stroke="#e8c77f"
         stroke-width="1.25"
         stroke-linecap="round"
         stroke-linejoin="round">

        <g class="butterfly-wing butterfly-wing--left">
          <path d="M31.5 31.5C23 12 8 7 5 15c-3 8 5 17 21 19-11 1-16 8-11 14 5 6 13-2 17-12Z"
                fill="rgba(205,157,70,.10)"/>

          <path d="M29 31C19 21 11 17 7 16M27 34C17 36 12 41 14 47M23 32C19 27 16 23 14 20M20 35C18 39 17 42 17 45"
                opacity=".85"/>

          <path d="M24 20c-2 4-3 8-3 12M12 27c4 1 8 3 12 6"
                opacity=".55"/>
        </g>

        <g class="butterfly-wing butterfly-wing--right">
          <path d="M32.5 31.5C41 12 56 7 59 15c3 8-5 17-21 19 11 1 16 8 11 14-5 6-13-2-17-12Z"
                fill="rgba(205,157,70,.10)"/>

          <path d="M35 31c10-10 18-14 22-15M37 34c10 2 15 7 13 13M41 32c4-5 7-9 9-12M44 35c2 4 3 7 3 10"
                opacity=".85"/>

          <path d="M40 20c2 4 3 8 3 12M52 27c-4 1-8 3-12 6"
                opacity=".55"/>
        </g>

        <path d="M32 21c-2-5-5-7-8-7m8 7c2-5 5-7 8-7M32 20v31"/>

        <path d="M32 24c-3 5-4 12 0 18 4-6 3-13 0-18Z"
              fill="rgba(232,199,127,.2)"/>

        <circle cx="32" cy="20" r="1.7"
                fill="#f2d99b"
                stroke="none"/>
      </g>
    </svg>
  `;

  document.body.appendChild(cursor);
  document.documentElement.classList.add("butterfly-cursor-enabled");

  let pointerX = window.innerWidth / 2;
  let pointerY = window.innerHeight / 2;

  let currentX = pointerX;
  let currentY = pointerY;

  let hasPointer = false;
  let frameId = 0;
  let lastParticleAt = 0;

  let lastParticleX = pointerX;
  let lastParticleY = pointerY;

  const particleLimit = 40;

  // حركة الفراشة بسلاسة خلف مؤشر الماوس
  const animate = () => {
    currentX += (pointerX - currentX) * 0.45;
    currentY += (pointerY - currentY) * 0.45;

    cursor.style.transform =
      `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

    frameId = window.requestAnimationFrame(animate);
  };

  // إنشاء ذرات ذهبية خلف الفراشة
  const createParticle = (x, y) => {
    const existing = document.querySelectorAll(".butterfly-particle");

    if (existing.length >= particleLimit) {
      existing[0].remove();
    }

    const particle = document.createElement("span");
    particle.className = "butterfly-particle";

    const size = 2 + Math.random() * 2.2;

    particle.style.left =
      `${x + (Math.random() - 0.5) * 13}px`;

    particle.style.top =
      `${y + (Math.random() - 0.5) * 13}px`;

    particle.style.setProperty("--particle-size", `${size}px`);

    particle.style.setProperty(
      "--drift-x",
      `${(Math.random() - 0.5) * 24}px`
    );

    particle.style.setProperty(
      "--drift-y",
      `${8 + Math.random() * 22}px`
    );

    document.body.appendChild(particle);

    particle.addEventListener(
      "animationend",
      () => particle.remove(),
      { once: true }
    );
  };

  // تتبع حركة الماوس
  const onPointerMove = (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;

    if (!hasPointer) {
      currentX = pointerX;
      currentY = pointerY;

      hasPointer = true;

      cursor.classList.add("is-visible");

      if (!frameId) {
        frameId = window.requestAnimationFrame(animate);
      }
    }

    const now = performance.now();

    const moved = Math.hypot(
      pointerX - lastParticleX,
      pointerY - lastParticleY
    );

if (moved > 4 && now - lastParticleAt > 12) {
        createParticle(currentX, currentY);

      lastParticleX = pointerX;
      lastParticleY = pointerY;

      lastParticleAt = now;
    }
  };

  // تكبير الفراشة عند المرور فوق الأزرار والروابط
  const onPointerOver = (event) => {
    const target =
      event.target instanceof Element ? event.target : null;

    if (
      target &&
      target.closest(
        "a, button, [role='button'], input[type='button'], input[type='submit'], select, summary, label, .kids-photo-card img, .about-media-visual img, .event-card-media img, .featured-drink-thumb img, .kids-logo-img"
      )
    ) {
      cursor.classList.add("is-hovering");
    } else {
      cursor.classList.remove("is-hovering");
    }
  };

  // تأثير التوهج عند الضغط
  const onClick = (event) => {
    const glow = document.createElement("span");
    glow.className = "butterfly-click-glow";

    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;

    document.body.appendChild(glow);

    glow.addEventListener(
      "animationend",
      () => glow.remove(),
      { once: true }
    );

    cursor.classList.add("is-clicking");

    window.setTimeout(() => {
      cursor.classList.remove("is-clicking");
    }, 180);
  };

  const onPointerLeave = () => {
    cursor.classList.remove("is-visible");
  };

  const onPointerEnter = () => {
    if (hasPointer) {
      cursor.classList.add("is-visible");
    }
  };

  // تشغيل الأحداث
  window.addEventListener(
    "pointermove",
    onPointerMove,
    { passive: true }
  );

  document.addEventListener(
    "pointerover",
    onPointerOver,
    { passive: true }
  );

  document.addEventListener(
    "click",
    onClick,
    { passive: true }
  );

  document.documentElement.addEventListener(
    "pointerleave",
    onPointerLeave
  );

  document.documentElement.addEventListener(
    "pointerenter",
    onPointerEnter
  );

  // إيقاف المؤثرات عند تفعيل تقليل الحركة أو تغيير نوع المؤشر
  const disableCursor = () => {
    if (frameId) {
      window.cancelAnimationFrame(frameId);
    }

    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerover", onPointerOver);
    document.removeEventListener("click", onClick);

    document.documentElement.removeEventListener(
      "pointerleave",
      onPointerLeave
    );

    document.documentElement.removeEventListener(
      "pointerenter",
      onPointerEnter
    );

    document.documentElement.classList.remove(
      "butterfly-cursor-enabled"
    );

    cursor.remove();

    document
      .querySelectorAll(
        ".butterfly-particle, .butterfly-click-glow"
      )
      .forEach((node) => node.remove());
  };

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", (event) => {
      if (event.matches) disableCursor();
    });

    finePointer.addEventListener("change", (event) => {
      if (!event.matches) disableCursor();
    });
  }
}
