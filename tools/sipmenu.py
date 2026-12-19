"""Sip menu, read from the Sip Station and While You Sip boards (prices in USD).
Used by both the Sip site and the Padelbay café page. Prices to double-check with the owner: espresso, doppio, berry dangerous."""

CATS = [
    ("best", "What we do best", "أكتر شي منتقنه"),
    ("coffee", "Coffee", "قهوة"),
    ("latte", "Lattes", "لاتيه"),
    ("iced", "Iced coffee", "قهوة باردة"),
    ("tea", "Tea", "شاي"),
    ("smoothies", "Smoothies & juices", "سموذي وعصير"),
    ("frappes", "Frappes & soft serve", "فرابيه وآيس كريم"),
    ("morning", "Morning table", "طاولة الصبح"),
    ("good", "The good stuff", "الأكل المفيد"),
    ("toasts", "Open toasts & mains", "توست ووجبات"),
    ("sandwiches", "Sandwiches & burgers", "ساندويشات وبرغر"),
    ("addons", "Add-ons", "إضافات"),
]

def I(id, cat, en, ar, price, den='', dar='', best=False, img='', kcal=None):
    d = {"id": id, "cat": cat, "name": {"en": en, "ar": ar}, "desc": {"en": den, "ar": dar}, "price": price}
    if best: d["best"] = True
    if img: d["img"] = img
    if kcal: d["kcal"] = kcal
    return d

MENU = [
    # what we do best
    I("mont-blanc", "best", "Mont Blanc", "مون بلان", 6),
    I("aerocano", "best", "Aerocano", "إيروكانو", 5.5, "Espresso and water shaken into a silky, foamy americano.", "إسبريسو ومي مخفوقين لأمريكانو ناعم برغوة."),
    I("freddo-cap", "best", "Freddo Cappuccino", "فريدو كابتشينو", 6.5, "Iced double espresso under cold milk foam.", "دبل إسبريسو مثلّج مع رغوة حليب باردة."),
    I("freddo-fw", "best", "Freddo Flat White", "فريدو فلات وايت", 6.5, "Iced, stronger and smoother than a latte.", "مثلّج، أقوى وأنعم من اللاتيه."),
    # coffee
    I("espresso", "coffee", "Espresso", "إسبريسو", 3.5),
    I("doppio", "coffee", "Doppio", "دوبيو", 5),
    I("americano", "coffee", "Americano", "أمريكانو", 4.5),
    I("macchiato", "coffee", "Macchiato", "ماكياتو", 5),
    I("cappuccino", "coffee", "Cappuccino", "كابتشينو", 5.5),
    I("flat-white", "coffee", "Flat White", "فلات وايت", 5.5),
    I("mocha", "coffee", "Mocha", "موكا", 5.5),
    I("long-black", "coffee", "Long Black", "لونغ بلاك", 5.5),
    I("hot-choc", "coffee", "Hot Chocolate", "هوت شوكولا", 7),
    I("cortado", "coffee", "Cortado", "كورتادو", 5.5),
    I("chemex", "coffee", "Chemex", "كيمكس", 6.5, "Today's specialty beans, slow-brewed for a clean cup.", "حبوب اليوم المختصّة، مخمّرة على مهل."),
    I("french-press", "coffee", "French Press", "فرنش برس", 6.5, "Full-bodied, brewed with today's specialty beans.", "قهوة غنية بحبوب اليوم المختصّة."),
    I("v60", "coffee", "V60", "V60", 6.5, "Pour-over, bright and light. Ask about today's beans.", "تقطير يدوي، خفيف وواضح. اسألنا عن حبوب اليوم."),
    # lattes
    I("latte", "latte", "Latte", "لاتيه", 6.5),
    I("chai-latte", "latte", "Chai Latte", "تشاي لاتيه", 6.5),
    I("matcha-latte", "latte", "Matcha Latte", "ماتشا لاتيه", 7.5),
    I("charcoal-latte", "latte", "Charcoal Latte", "تشاركول لاتيه", 7.5),
    I("spanish-latte", "latte", "Spanish Latte", "سبانيش لاتيه", 6.5),
    I("piccolo", "latte", "Piccolo Latte", "بيكولو لاتيه", 4.5),
    # iced
    I("cold-brew", "iced", "Cold Brew", "كولد برو", 6.5),
    I("iced-latte", "iced", "Iced Latte", "آيس لاتيه", 6.5),
    I("iced-mocha", "iced", "Iced Mocha", "آيس موكا", 7),
    I("iced-matcha", "iced", "Iced Matcha Latte", "آيس ماتشا لاتيه", 8),
    I("iced-spanish", "iced", "Iced Spanish Latte", "آيس سبانيش لاتيه", 7),
    # tea
    I("jasmine", "tea", "Jasmine Green", "شاي أخضر بالياسمين", 6.5),
    I("earl-grey", "tea", "Blue Flower Earl Grey", "إيرل غراي بالزهر الأزرق", 6.5),
    I("chamomile", "tea", "Chamomile", "بابونج", 6.5),
    I("matcha-berries", "tea", "Matcha Berries", "ماتشا بالتوت", 6.5),
    I("turmeric", "tea", "Turmeric", "كركم", 6.5),
    I("kombucha", "tea", "Flavored Kombucha", "كومبوتشا بنكهات", 6.5),
    # smoothies
    I("berry-dangerous", "smoothies", "Berry Dangerous", "Berry Dangerous", 16, "Mixed berries, banana, milk.", "توت مشكّل، موز، حليب."),
    I("green-envy", "smoothies", "Feeling Green with Envy", "Feeling Green with Envy", 13, "Avocado, spinach, ginger, dates, water.", "أفوكادو، سبانخ، زنجبيل، تمر، مي."),
    I("mangoes-missing", "smoothies", "Mangoes Missing", "Mangoes Missing", 13, "Mango, almond milk, banana, dates.", "مانغو، حليب لوز، موز، تمر."),
    I("greek-tragedy", "smoothies", "Greek Tragedy", "Greek Tragedy", 13, "Greek yogurt, almond milk, dates, strawberry, banana.", "لبن يوناني، حليب لوز، تمر، فريز، موز."),
    I("the-hulk", "smoothies", "The Hulk", "The Hulk", 13, "Peanut butter, protein powder, banana, dates, milk.", "زبدة فستق، بروتين، موز، تمر، حليب."),
    I("ginger-ale", "smoothies", "Homemade Ginger Ale", "جينجر إيل بيتي", 7),
    I("juice-day", "smoothies", "Fresh Juice of the Day", "عصير اليوم الطازج", 7, "Ask what we pressed today.", "اسألنا شو عصرنا اليوم."),
    # frappes
    I("coffee-frappe", "frappes", "Coffee Frappe", "فرابيه قهوة", 7.5),
    I("mocha-frappe", "frappes", "Mocha Frappe", "فرابيه موكا", 7.5),
    I("matcha-frappe", "frappes", "Matcha Frappe", "فرابيه ماتشا", 7.5),
    I("vanilla-frappe", "frappes", "Vanilla Frappe", "فرابيه فانيلا", 7.5),
    I("soft-serve", "frappes", "Soft Serve", "آيس كريم سوفت", 5.5),
    I("water", "frappes", "Small Mineral Water", "مي صغيرة", 3.5),
    I("sparkling", "frappes", "Sparkling Water", "مي غازية", 3.5),
    # morning table
    I("labneh-toast", "morning", "Labneh Za'atar Sourdough Open Toast", "توست لبنة وزعتر عالساوردو", 9, "Labneh, arugula, za'atar with olive oil, nigella and sunflower seeds, dried cranberries.", "لبنة، روكا، زعتر وزيت زيتون، حبة البركة وبزر دوار الشمس، كرانبيري مجفّف.", kcal=290),
    I("eggs-toast", "morning", "Eggs Your Way Sourdough Open Toast", "بيض متل ما بتحب عالساوردو", 9, "Your eggs your way, parmesan, with a sucrine side salad.", "البيض متل ما بتحبّه، بارميزان، مع سلطة سوكرين.", img="img/breakfast.webp", kcal=540),
    I("fritters", "morning", "Zucchini Edamame Fritters", "فطائر كوسا وإدامامي", 10, "Grated zucchini, edamame, eggs, sautéed onion and mixed herbs.", "كوسا مبشورة، إدامامي، بيض، بصل مقلّى وأعشاب.", kcal=280),
    I("ex-eats", "morning", "What My Ex Eats", "What My Ex Eats", 14, "Yoghurt, granola, seasonal fruits and honey.", "لبن، غرانولا، فواكه الموسم وعسل.", kcal=320),
    I("pancake", "morning", "Pancake", "بانكيك", 12, "Pancakes, mixed berries, maple syrup and butter.", "بانكيك، توت مشكّل، شراب القيقب وزبدة.", kcal=490),
    # good stuff
    I("poke", "good", "The Poke Bowl", "بوكي بول", 19, "Marinated salmon, black rice, avocado, mango, edamame, cabbage, daikon, cucumber, carrots, ginger pickles, baby spinach, fried shallots, fried quinoa, kewpie sriracha.", "سلمون متبّل، رز أسود، أفوكادو، مانغو، إدامامي، ملفوف، فجل دايكون، خيار، جزر، كبيس زنجبيل، سبانخ، بصل مقلي، كينوا مقلية، صوص كيوبي سريراتشا.", kcal=630),
    I("power-chicken", "good", "Power Chicken", "باور تشيكن", 17, "Chicken, baby spinach, sweet potato, kale, mint, carrots, beets, radish, grilled halloumi, roasted chickpeas, avocado, almond and pumpkin seeds, citrus dressing.", "دجاج، سبانخ، بطاطا حلوة، كايل، نعنع، جزر، شمندر، فجل، حلوم مشوي، حمّص محمّص، أفوكادو، لوز وبزر يقطين، صوص حمضيات.", kcal=570),
    I("tuna-pasta", "good", "Tuna Pasta", "سلطة باستا تونة", 17, "Ortiz tuna, fried capers, lollo rosso, mesclun, boiled egg, pasta, roasted red peppers, cherry tomatoes, olives, dill, parsley, parmesan and avocado, herbed vinaigrette.", "تونة أورتيز، قبّار مقلي، خس، بيض مسلوق، باستا، فليفلة مشوية، بندورة كرزية، زيتون، شبت، بقدونس، بارميزان وأفوكادو، صلصة أعشاب.", kcal=630),
    # toasts & mains
    I("chicken-platter", "toasts", "Grilled Chicken Platter", "صحن دجاج مشوي", 18, "Grilled chicken, roasted sweet potato, grilled zucchini and honey mustard sauce.", "دجاج مشوي، بطاطا حلوة بالفرن، كوسا مشوية وصوص خردل وعسل."),
    I("avo-toast", "toasts", "Avo Open Toast", "توست أفوكادو", 10, "Avo mix, egg, lemon segments and capers. With a sucrine side salad.", "أفوكادو، بيض، حامض وقبّار. مع سلطة سوكرين."),
    I("avo-salmon", "toasts", "Avo Salmon Open Toast", "توست أفوكادو وسلمون", 16, "Avo mix, egg, smoked salmon and lemon segments. With a sucrine side salad.", "أفوكادو، بيض، سلمون مدخّن وحامض. مع سلطة سوكرين.", img="img/salmon-toast.webp"),
    # sandwiches & burgers
    I("club", "sandwiches", "Club Sandwich", "كلوب ساندويش", 17, "Chicken mix, turkey, emmental, avocado, boiled egg, cherry tomatoes, dill pickle, lollo rosso, dijon and mayo. With a sucrine side salad.", "دجاج، حبش، إمنتال، أفوكادو، بيض، بندورة كرزية، كبيس، خس، خردل ومايونيز. مع سلطة سوكرين."),
    I("roast-beef", "sandwiches", "Roast Beef Chimichurri Sandwich", "ساندويش روستو بيف تشيميتشوري", 15, "Chimichurri mayo, roast beef, cherry tomatoes, lollo rosso and cornichons.", "مايونيز تشيميتشوري، روستو بيف، بندورة كرزية، خس وكبيس."),
    I("turkey-cheese", "sandwiches", "Turkey and Cheese Sandwich", "ساندويش حبش وجبنة", 15, "Turkey, emmental, dijon, mayo, blackberry jam, cornichons, cherry tomatoes and lollo rosso.", "حبش، إمنتال، خردل، مايونيز، مربى توت، كبيس، بندورة كرزية وخس."),
    I("crispy-burger", "sandwiches", "Crispy Chicken Burger", "برغر دجاج كرسبي", 17, "Crispy chicken burger, served with fries.", "برغر دجاج مقرمش، مع بطاطا."),
    I("cafe-burger", "sandwiches", "Café Burger", "كافيه برغر", 19, "Beef patty in a brioche bun with avocado and cheddar, served with fries.", "لحمة بخبز بريوش مع أفوكادو وشيدر، مع بطاطا."),
    # add-ons
    I("add-egg", "addons", "Egg", "بيضة", 2),
    I("add-salmon", "addons", "Smoked Salmon", "سلمون مدخّن", 7),
    I("add-sucrine", "addons", "Sucrine Salad", "سلطة سوكرين", 4),
    I("add-fries", "addons", "Fries", "بطاطا", 5),
    I("add-avocado", "addons", "Avocado", "أفوكادو", 3),
    I("add-sweet-potato", "addons", "Baked Sweet Potato", "بطاطا حلوة بالفرن", 4),
    I("add-oatly", "addons", "Oatly Milk", "حليب أوتلي", 3),
    I("add-coconut", "addons", "Organic Coconut Milk", "حليب جوز هند عضوي", 3.5),
    I("add-almond", "addons", "Organic Almond Milk", "حليب لوز عضوي", 3.5),
    I("add-shot", "addons", "Extra Shot", "شوت إضافي", 3),
    I("add-syrup", "addons", "Homemade Syrup", "سيروب بيتي", 3.5, "Banana bread, caramel, strawberry, vanilla or hazelnut.", "بنانا بريد، كراميل، فريز، فانيلا أو بندق."),
    I("add-protein", "addons", "Pea Protein Scoop", "سكوب بروتين", 3.5),
]

def cats():
    return [{"id": i, "en": en, "ar": ar} for i, en, ar in CATS]
