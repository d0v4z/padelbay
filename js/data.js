/* Padelbay data. Same format the admin panel saves, so the owner edits it all from /admin.
   Court prices are empty until the owner adds them in /admin (Courts category). Café menu = Sip menu, prices in USD. */
window.D = {
 "cats": [
  {
   "id": "courts",
   "en": "Courts",
   "ar": "الملاعب"
  },
  {
   "id": "coaching",
   "en": "Lessons",
   "ar": "دروس"
  },
  {
   "id": "best",
   "en": "What we do best",
   "ar": "أكتر شي منتقنه"
  },
  {
   "id": "coffee",
   "en": "Coffee",
   "ar": "قهوة"
  },
  {
   "id": "latte",
   "en": "Lattes",
   "ar": "لاتيه"
  },
  {
   "id": "iced",
   "en": "Iced coffee",
   "ar": "قهوة باردة"
  },
  {
   "id": "tea",
   "en": "Tea",
   "ar": "شاي"
  },
  {
   "id": "smoothies",
   "en": "Smoothies & juices",
   "ar": "سموذي وعصير"
  },
  {
   "id": "frappes",
   "en": "Frappes & soft serve",
   "ar": "فرابيه وآيس كريم"
  },
  {
   "id": "morning",
   "en": "Morning table",
   "ar": "طاولة الصبح"
  },
  {
   "id": "good",
   "en": "The good stuff",
   "ar": "الأكل المفيد"
  },
  {
   "id": "toasts",
   "en": "Open toasts & mains",
   "ar": "توست ووجبات"
  },
  {
   "id": "sandwiches",
   "en": "Sandwiches & burgers",
   "ar": "ساندويشات وبرغر"
  },
  {
   "id": "addons",
   "en": "Add-ons",
   "ar": "إضافات"
  }
 ],
 "menu": [
  {
   "id": "court-indoor",
   "cat": "courts",
   "name": {
    "en": "Indoor court",
    "ar": "ملعب داخلي"
   },
   "desc": {
    "en": "Covered and lit, any weather.",
    "ar": "مسكّر ومضوّى، بكل الطقس."
   },
   "opts": [
    {
     "en": "60 min",
     "ar": "٦٠ دقيقة",
     "price": null
    },
    {
     "en": "90 min",
     "ar": "٩٠ دقيقة",
     "price": null
    },
    {
     "en": "120 min",
     "ar": "ساعتين",
     "price": null
    }
   ]
  },
  {
   "id": "court-outdoor",
   "cat": "courts",
   "name": {
    "en": "Outdoor court",
    "ar": "ملعب خارجي"
   },
   "desc": {
    "en": "Open air.",
    "ar": "بالهوا."
   },
   "opts": [
    {
     "en": "60 min",
     "ar": "٦٠ دقيقة",
     "price": null
    },
    {
     "en": "90 min",
     "ar": "٩٠ دقيقة",
     "price": null
    },
    {
     "en": "120 min",
     "ar": "ساعتين",
     "price": null
    }
   ]
  },
  {
   "id": "lesson-private",
   "cat": "coaching",
   "name": {
    "en": "Private lesson",
    "ar": "درس خاص"
   },
   "desc": {
    "en": "One-on-one with our coach.",
    "ar": "مع المدرّب لوحدك."
   },
   "price": null
  },
  {
   "id": "mont-blanc",
   "cat": "best",
   "name": {
    "en": "Mont Blanc",
    "ar": "مون بلان"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6
  },
  {
   "id": "aerocano",
   "cat": "best",
   "name": {
    "en": "Aerocano",
    "ar": "إيروكانو"
   },
   "desc": {
    "en": "Espresso and water shaken into a silky, foamy americano.",
    "ar": "إسبريسو ومي مخفوقين لأمريكانو ناعم برغوة."
   },
   "price": 5.5
  },
  {
   "id": "freddo-cap",
   "cat": "best",
   "name": {
    "en": "Freddo Cappuccino",
    "ar": "فريدو كابتشينو"
   },
   "desc": {
    "en": "Iced double espresso under cold milk foam.",
    "ar": "دبل إسبريسو مثلّج مع رغوة حليب باردة."
   },
   "price": 6.5
  },
  {
   "id": "freddo-fw",
   "cat": "best",
   "name": {
    "en": "Freddo Flat White",
    "ar": "فريدو فلات وايت"
   },
   "desc": {
    "en": "Iced, stronger and smoother than a latte.",
    "ar": "مثلّج، أقوى وأنعم من اللاتيه."
   },
   "price": 6.5
  },
  {
   "id": "espresso",
   "cat": "coffee",
   "name": {
    "en": "Espresso",
    "ar": "إسبريسو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3.5
  },
  {
   "id": "doppio",
   "cat": "coffee",
   "name": {
    "en": "Doppio",
    "ar": "دوبيو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5
  },
  {
   "id": "americano",
   "cat": "coffee",
   "name": {
    "en": "Americano",
    "ar": "أمريكانو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 4.5
  },
  {
   "id": "macchiato",
   "cat": "coffee",
   "name": {
    "en": "Macchiato",
    "ar": "ماكياتو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5
  },
  {
   "id": "cappuccino",
   "cat": "coffee",
   "name": {
    "en": "Cappuccino",
    "ar": "كابتشينو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5.5
  },
  {
   "id": "flat-white",
   "cat": "coffee",
   "name": {
    "en": "Flat White",
    "ar": "فلات وايت"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5.5
  },
  {
   "id": "mocha",
   "cat": "coffee",
   "name": {
    "en": "Mocha",
    "ar": "موكا"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5.5
  },
  {
   "id": "long-black",
   "cat": "coffee",
   "name": {
    "en": "Long Black",
    "ar": "لونغ بلاك"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5.5
  },
  {
   "id": "hot-choc",
   "cat": "coffee",
   "name": {
    "en": "Hot Chocolate",
    "ar": "هوت شوكولا"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7
  },
  {
   "id": "cortado",
   "cat": "coffee",
   "name": {
    "en": "Cortado",
    "ar": "كورتادو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5.5
  },
  {
   "id": "chemex",
   "cat": "coffee",
   "name": {
    "en": "Chemex",
    "ar": "كيمكس"
   },
   "desc": {
    "en": "Today's specialty beans, slow-brewed for a clean cup.",
    "ar": "حبوب اليوم المختصّة، مخمّرة على مهل."
   },
   "price": 6.5
  },
  {
   "id": "french-press",
   "cat": "coffee",
   "name": {
    "en": "French Press",
    "ar": "فرنش برس"
   },
   "desc": {
    "en": "Full-bodied, brewed with today's specialty beans.",
    "ar": "قهوة غنية بحبوب اليوم المختصّة."
   },
   "price": 6.5
  },
  {
   "id": "v60",
   "cat": "coffee",
   "name": {
    "en": "V60",
    "ar": "V60"
   },
   "desc": {
    "en": "Pour-over, bright and light. Ask about today's beans.",
    "ar": "تقطير يدوي، خفيف وواضح. اسألنا عن حبوب اليوم."
   },
   "price": 6.5
  },
  {
   "id": "latte",
   "cat": "latte",
   "name": {
    "en": "Latte",
    "ar": "لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "chai-latte",
   "cat": "latte",
   "name": {
    "en": "Chai Latte",
    "ar": "تشاي لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "matcha-latte",
   "cat": "latte",
   "name": {
    "en": "Matcha Latte",
    "ar": "ماتشا لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7.5
  },
  {
   "id": "charcoal-latte",
   "cat": "latte",
   "name": {
    "en": "Charcoal Latte",
    "ar": "تشاركول لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7.5
  },
  {
   "id": "spanish-latte",
   "cat": "latte",
   "name": {
    "en": "Spanish Latte",
    "ar": "سبانيش لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "piccolo",
   "cat": "latte",
   "name": {
    "en": "Piccolo Latte",
    "ar": "بيكولو لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 4.5
  },
  {
   "id": "cold-brew",
   "cat": "iced",
   "name": {
    "en": "Cold Brew",
    "ar": "كولد برو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "iced-latte",
   "cat": "iced",
   "name": {
    "en": "Iced Latte",
    "ar": "آيس لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "iced-mocha",
   "cat": "iced",
   "name": {
    "en": "Iced Mocha",
    "ar": "آيس موكا"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7
  },
  {
   "id": "iced-matcha",
   "cat": "iced",
   "name": {
    "en": "Iced Matcha Latte",
    "ar": "آيس ماتشا لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 8
  },
  {
   "id": "iced-spanish",
   "cat": "iced",
   "name": {
    "en": "Iced Spanish Latte",
    "ar": "آيس سبانيش لاتيه"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7
  },
  {
   "id": "jasmine",
   "cat": "tea",
   "name": {
    "en": "Jasmine Green",
    "ar": "شاي أخضر بالياسمين"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "earl-grey",
   "cat": "tea",
   "name": {
    "en": "Blue Flower Earl Grey",
    "ar": "إيرل غراي بالزهر الأزرق"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "chamomile",
   "cat": "tea",
   "name": {
    "en": "Chamomile",
    "ar": "بابونج"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "matcha-berries",
   "cat": "tea",
   "name": {
    "en": "Matcha Berries",
    "ar": "ماتشا بالتوت"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "turmeric",
   "cat": "tea",
   "name": {
    "en": "Turmeric",
    "ar": "كركم"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "kombucha",
   "cat": "tea",
   "name": {
    "en": "Flavored Kombucha",
    "ar": "كومبوتشا بنكهات"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 6.5
  },
  {
   "id": "berry-dangerous",
   "cat": "smoothies",
   "name": {
    "en": "Berry Dangerous",
    "ar": "Berry Dangerous"
   },
   "desc": {
    "en": "Mixed berries, banana, milk.",
    "ar": "توت مشكّل، موز، حليب."
   },
   "price": 16
  },
  {
   "id": "green-envy",
   "cat": "smoothies",
   "name": {
    "en": "Feeling Green with Envy",
    "ar": "Feeling Green with Envy"
   },
   "desc": {
    "en": "Avocado, spinach, ginger, dates, water.",
    "ar": "أفوكادو، سبانخ، زنجبيل، تمر، مي."
   },
   "price": 13
  },
  {
   "id": "mangoes-missing",
   "cat": "smoothies",
   "name": {
    "en": "Mangoes Missing",
    "ar": "Mangoes Missing"
   },
   "desc": {
    "en": "Mango, almond milk, banana, dates.",
    "ar": "مانغو، حليب لوز، موز، تمر."
   },
   "price": 13
  },
  {
   "id": "greek-tragedy",
   "cat": "smoothies",
   "name": {
    "en": "Greek Tragedy",
    "ar": "Greek Tragedy"
   },
   "desc": {
    "en": "Greek yogurt, almond milk, dates, strawberry, banana.",
    "ar": "لبن يوناني، حليب لوز، تمر، فريز، موز."
   },
   "price": 13
  },
  {
   "id": "the-hulk",
   "cat": "smoothies",
   "name": {
    "en": "The Hulk",
    "ar": "The Hulk"
   },
   "desc": {
    "en": "Peanut butter, protein powder, banana, dates, milk.",
    "ar": "زبدة فستق، بروتين، موز، تمر، حليب."
   },
   "price": 13
  },
  {
   "id": "ginger-ale",
   "cat": "smoothies",
   "name": {
    "en": "Homemade Ginger Ale",
    "ar": "جينجر إيل بيتي"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7
  },
  {
   "id": "juice-day",
   "cat": "smoothies",
   "name": {
    "en": "Fresh Juice of the Day",
    "ar": "عصير اليوم الطازج"
   },
   "desc": {
    "en": "Ask what we pressed today.",
    "ar": "اسألنا شو عصرنا اليوم."
   },
   "price": 7
  },
  {
   "id": "coffee-frappe",
   "cat": "frappes",
   "name": {
    "en": "Coffee Frappe",
    "ar": "فرابيه قهوة"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7.5
  },
  {
   "id": "mocha-frappe",
   "cat": "frappes",
   "name": {
    "en": "Mocha Frappe",
    "ar": "فرابيه موكا"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7.5
  },
  {
   "id": "matcha-frappe",
   "cat": "frappes",
   "name": {
    "en": "Matcha Frappe",
    "ar": "فرابيه ماتشا"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7.5
  },
  {
   "id": "vanilla-frappe",
   "cat": "frappes",
   "name": {
    "en": "Vanilla Frappe",
    "ar": "فرابيه فانيلا"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7.5
  },
  {
   "id": "soft-serve",
   "cat": "frappes",
   "name": {
    "en": "Soft Serve",
    "ar": "آيس كريم سوفت"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5.5
  },
  {
   "id": "water",
   "cat": "frappes",
   "name": {
    "en": "Small Mineral Water",
    "ar": "مي صغيرة"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3.5
  },
  {
   "id": "sparkling",
   "cat": "frappes",
   "name": {
    "en": "Sparkling Water",
    "ar": "مي غازية"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3.5
  },
  {
   "id": "labneh-toast",
   "cat": "morning",
   "name": {
    "en": "Labneh Za'atar Sourdough Open Toast",
    "ar": "توست لبنة وزعتر عالساوردو"
   },
   "desc": {
    "en": "Labneh, arugula, za'atar with olive oil, nigella and sunflower seeds, dried cranberries.",
    "ar": "لبنة، روكا، زعتر وزيت زيتون، حبة البركة وبزر دوار الشمس، كرانبيري مجفّف."
   },
   "price": 9,
   "kcal": 290
  },
  {
   "id": "eggs-toast",
   "cat": "morning",
   "name": {
    "en": "Eggs Your Way Sourdough Open Toast",
    "ar": "بيض متل ما بتحب عالساوردو"
   },
   "desc": {
    "en": "Your eggs your way, parmesan, with a sucrine side salad.",
    "ar": "البيض متل ما بتحبّه، بارميزان، مع سلطة سوكرين."
   },
   "price": 9,
   "img": "img/breakfast.webp",
   "kcal": 540
  },
  {
   "id": "fritters",
   "cat": "morning",
   "name": {
    "en": "Zucchini Edamame Fritters",
    "ar": "فطائر كوسا وإدامامي"
   },
   "desc": {
    "en": "Grated zucchini, edamame, eggs, sautéed onion and mixed herbs.",
    "ar": "كوسا مبشورة، إدامامي، بيض، بصل مقلّى وأعشاب."
   },
   "price": 10,
   "kcal": 280
  },
  {
   "id": "ex-eats",
   "cat": "morning",
   "name": {
    "en": "What My Ex Eats",
    "ar": "What My Ex Eats"
   },
   "desc": {
    "en": "Yoghurt, granola, seasonal fruits and honey.",
    "ar": "لبن، غرانولا، فواكه الموسم وعسل."
   },
   "price": 14,
   "kcal": 320
  },
  {
   "id": "pancake",
   "cat": "morning",
   "name": {
    "en": "Pancake",
    "ar": "بانكيك"
   },
   "desc": {
    "en": "Pancakes, mixed berries, maple syrup and butter.",
    "ar": "بانكيك، توت مشكّل، شراب القيقب وزبدة."
   },
   "price": 12,
   "kcal": 490
  },
  {
   "id": "poke",
   "cat": "good",
   "name": {
    "en": "The Poke Bowl",
    "ar": "بوكي بول"
   },
   "desc": {
    "en": "Marinated salmon, black rice, avocado, mango, edamame, cabbage, daikon, cucumber, carrots, ginger pickles, baby spinach, fried shallots, fried quinoa, kewpie sriracha.",
    "ar": "سلمون متبّل، رز أسود، أفوكادو، مانغو، إدامامي، ملفوف، فجل دايكون، خيار، جزر، كبيس زنجبيل، سبانخ، بصل مقلي، كينوا مقلية، صوص كيوبي سريراتشا."
   },
   "price": 19,
   "kcal": 630
  },
  {
   "id": "power-chicken",
   "cat": "good",
   "name": {
    "en": "Power Chicken",
    "ar": "باور تشيكن"
   },
   "desc": {
    "en": "Chicken, baby spinach, sweet potato, kale, mint, carrots, beets, radish, grilled halloumi, roasted chickpeas, avocado, almond and pumpkin seeds, citrus dressing.",
    "ar": "دجاج، سبانخ، بطاطا حلوة، كايل، نعنع، جزر، شمندر، فجل، حلوم مشوي، حمّص محمّص، أفوكادو، لوز وبزر يقطين، صوص حمضيات."
   },
   "price": 17,
   "kcal": 570
  },
  {
   "id": "tuna-pasta",
   "cat": "good",
   "name": {
    "en": "Tuna Pasta",
    "ar": "سلطة باستا تونة"
   },
   "desc": {
    "en": "Ortiz tuna, fried capers, lollo rosso, mesclun, boiled egg, pasta, roasted red peppers, cherry tomatoes, olives, dill, parsley, parmesan and avocado, herbed vinaigrette.",
    "ar": "تونة أورتيز، قبّار مقلي، خس، بيض مسلوق، باستا، فليفلة مشوية، بندورة كرزية، زيتون، شبت، بقدونس، بارميزان وأفوكادو، صلصة أعشاب."
   },
   "price": 17,
   "kcal": 630
  },
  {
   "id": "chicken-platter",
   "cat": "toasts",
   "name": {
    "en": "Grilled Chicken Platter",
    "ar": "صحن دجاج مشوي"
   },
   "desc": {
    "en": "Grilled chicken, roasted sweet potato, grilled zucchini and honey mustard sauce.",
    "ar": "دجاج مشوي، بطاطا حلوة بالفرن، كوسا مشوية وصوص خردل وعسل."
   },
   "price": 18
  },
  {
   "id": "avo-toast",
   "cat": "toasts",
   "name": {
    "en": "Avo Open Toast",
    "ar": "توست أفوكادو"
   },
   "desc": {
    "en": "Avo mix, egg, lemon segments and capers. With a sucrine side salad.",
    "ar": "أفوكادو، بيض، حامض وقبّار. مع سلطة سوكرين."
   },
   "price": 10
  },
  {
   "id": "avo-salmon",
   "cat": "toasts",
   "name": {
    "en": "Avo Salmon Open Toast",
    "ar": "توست أفوكادو وسلمون"
   },
   "desc": {
    "en": "Avo mix, egg, smoked salmon and lemon segments. With a sucrine side salad.",
    "ar": "أفوكادو، بيض، سلمون مدخّن وحامض. مع سلطة سوكرين."
   },
   "price": 16,
   "img": "img/salmon-toast.webp"
  },
  {
   "id": "club",
   "cat": "sandwiches",
   "name": {
    "en": "Club Sandwich",
    "ar": "كلوب ساندويش"
   },
   "desc": {
    "en": "Chicken mix, turkey, emmental, avocado, boiled egg, cherry tomatoes, dill pickle, lollo rosso, dijon and mayo. With a sucrine side salad.",
    "ar": "دجاج، حبش، إمنتال، أفوكادو، بيض، بندورة كرزية، كبيس، خس، خردل ومايونيز. مع سلطة سوكرين."
   },
   "price": 17
  },
  {
   "id": "roast-beef",
   "cat": "sandwiches",
   "name": {
    "en": "Roast Beef Chimichurri Sandwich",
    "ar": "ساندويش روستو بيف تشيميتشوري"
   },
   "desc": {
    "en": "Chimichurri mayo, roast beef, cherry tomatoes, lollo rosso and cornichons.",
    "ar": "مايونيز تشيميتشوري، روستو بيف، بندورة كرزية، خس وكبيس."
   },
   "price": 15
  },
  {
   "id": "turkey-cheese",
   "cat": "sandwiches",
   "name": {
    "en": "Turkey and Cheese Sandwich",
    "ar": "ساندويش حبش وجبنة"
   },
   "desc": {
    "en": "Turkey, emmental, dijon, mayo, blackberry jam, cornichons, cherry tomatoes and lollo rosso.",
    "ar": "حبش، إمنتال، خردل، مايونيز، مربى توت، كبيس، بندورة كرزية وخس."
   },
   "price": 15
  },
  {
   "id": "crispy-burger",
   "cat": "sandwiches",
   "name": {
    "en": "Crispy Chicken Burger",
    "ar": "برغر دجاج كرسبي"
   },
   "desc": {
    "en": "Crispy chicken burger, served with fries.",
    "ar": "برغر دجاج مقرمش، مع بطاطا."
   },
   "price": 17
  },
  {
   "id": "cafe-burger",
   "cat": "sandwiches",
   "name": {
    "en": "Café Burger",
    "ar": "كافيه برغر"
   },
   "desc": {
    "en": "Beef patty in a brioche bun with avocado and cheddar, served with fries.",
    "ar": "لحمة بخبز بريوش مع أفوكادو وشيدر، مع بطاطا."
   },
   "price": 19
  },
  {
   "id": "add-egg",
   "cat": "addons",
   "name": {
    "en": "Egg",
    "ar": "بيضة"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 2
  },
  {
   "id": "add-salmon",
   "cat": "addons",
   "name": {
    "en": "Smoked Salmon",
    "ar": "سلمون مدخّن"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 7
  },
  {
   "id": "add-sucrine",
   "cat": "addons",
   "name": {
    "en": "Sucrine Salad",
    "ar": "سلطة سوكرين"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 4
  },
  {
   "id": "add-fries",
   "cat": "addons",
   "name": {
    "en": "Fries",
    "ar": "بطاطا"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 5
  },
  {
   "id": "add-avocado",
   "cat": "addons",
   "name": {
    "en": "Avocado",
    "ar": "أفوكادو"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3
  },
  {
   "id": "add-sweet-potato",
   "cat": "addons",
   "name": {
    "en": "Baked Sweet Potato",
    "ar": "بطاطا حلوة بالفرن"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 4
  },
  {
   "id": "add-oatly",
   "cat": "addons",
   "name": {
    "en": "Oatly Milk",
    "ar": "حليب أوتلي"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3
  },
  {
   "id": "add-coconut",
   "cat": "addons",
   "name": {
    "en": "Organic Coconut Milk",
    "ar": "حليب جوز هند عضوي"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3.5
  },
  {
   "id": "add-almond",
   "cat": "addons",
   "name": {
    "en": "Organic Almond Milk",
    "ar": "حليب لوز عضوي"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3.5
  },
  {
   "id": "add-shot",
   "cat": "addons",
   "name": {
    "en": "Extra Shot",
    "ar": "شوت إضافي"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3
  },
  {
   "id": "add-syrup",
   "cat": "addons",
   "name": {
    "en": "Homemade Syrup",
    "ar": "سيروب بيتي"
   },
   "desc": {
    "en": "Banana bread, caramel, strawberry, vanilla or hazelnut.",
    "ar": "بنانا بريد، كراميل، فريز، فانيلا أو بندق."
   },
   "price": 3.5
  },
  {
   "id": "add-protein",
   "cat": "addons",
   "name": {
    "en": "Pea Protein Scoop",
    "ar": "سكوب بروتين"
   },
   "desc": {
    "en": "",
    "ar": ""
   },
   "price": 3.5
  }
 ],
 "offers": [],
 "info": {
  "wa": "96171418997",
  "phone": "71 418 997",
  "insta": "padelbaycourts",
  "announce": {
   "on": false,
   "en": "",
   "ar": ""
  },
  "closed": {
   "on": false,
   "en": "",
   "ar": ""
  },
  "delivery": {
   "en": "",
   "ar": ""
  },
  "branches": [
   {
    "id": "padelbay",
    "name": {
     "en": "Padelbay",
     "ar": "Padelbay"
    },
    "open": null,
    "close": null
   }
  ]
 }
};
