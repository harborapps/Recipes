/* Every recipe lives in this one list. index.html (the cards) and recipe.html (one page per recipe) both read it.

   To add a recipe: copy an entry, give it a new id, and drop a picture in img/ (any .svg, .jpg or .png).
   Its page is recipe.html?id=<id>.

   Fields:
     id, name, img, imgPos (optional, e.g. "70% 50%" to keep the right side of a wide photo in view), category, blurb (one line for the card), about (a sentence or two for the page),
     prep / cook / chill (minutes; chill is optional), servings (number), yields (optional text, e.g. "about 12 pancakes"),
     scale: false      (optional; marks recipes built for one pan or jar size, so the size picker adds a pan note)
     note: "..."       (optional; a highlighted heads-up near the top of the page)
     crust: { use, options, default, pecans (default crust nuts on), pan, toppingNuts (cups of topping nuts), topDefault, noNutBoost }  (optional; adds a crust picker, see crusts.js)
     ingredients: [{ group, items: [{ q, unit, item, note }] }]
        q    = amount for the listed servings (number, or leave out for "to taste" items)
        unit = "cup", "tbsp", "tsp", "lb", "oz", "can", "" ... (leave "" for counts like eggs)
     steps: ["...", "..."]   (keep one action per step; a step starting with "## " becomes a section heading)
     tips:  ["...", "..."]   (optional) */
const RECIPES = [
  {
    id: "venison-chili", name: "Venison Chili", img: "img/venison-chili.svg", category: "Dinner",
    blurb: "Thick, smoky chili that makes the most of ground venison.",
    about: "A big pot of hearty chili built for lean ground venison. A little extra oil and tomato paste keep it rich, and it tastes even better the next day.",
    prep: 20, cook: 105, servings: 6, yields: "about 3 quarts",
    ingredients: [
      { group: "Chili", items: [
        { q: 2, unit: "lb", item: "ground venison" },
        { q: 2, unit: "tbsp", item: "vegetable oil", note: "venison is lean, so don't skip it" },
        { q: 1, unit: "", item: "large yellow onion", note: "diced" },
        { q: 1, unit: "", item: "green bell pepper", note: "diced" },
        { q: 4, unit: "", item: "garlic cloves", note: "minced" },
        { q: 2, unit: "tbsp", item: "tomato paste" },
        { q: 1, unit: "", item: "can crushed tomatoes (28 oz)" },
        { q: 1, unit: "", item: "can diced tomatoes (15 oz)", note: "with juice" },
        { q: 2, unit: "", item: "cans kidney beans (15 oz)", note: "drained and rinsed" },
        { q: 1, unit: "", item: "can black beans (15 oz)", note: "drained and rinsed" },
        { q: 1, unit: "cup", item: "beef broth" },
        { q: 1, unit: "tbsp", item: "brown sugar" },
      ]},
      { group: "Spices", items: [
        { q: 3, unit: "tbsp", item: "chili powder" },
        { q: 1, unit: "tbsp", item: "ground cumin" },
        { q: 1, unit: "tsp", item: "smoked paprika" },
        { q: 1, unit: "tsp", item: "dried oregano" },
        { q: 2, unit: "tsp", item: "salt", note: "plus more to taste" },
        { q: 0.5, unit: "tsp", item: "black pepper" },
        { q: 0.25, unit: "tsp", item: "cayenne", note: "optional, for heat" },
      ]},
      { group: "To serve (optional)", items: [
        { unit: "", item: "Shredded cheddar, sour cream, sliced green onions" },
      ]},
    ],
    steps: [
      "Heat the oil in a large heavy pot or Dutch oven over medium-high heat. Add the venison and cook, breaking it up, until browned and no pink remains, about 8 minutes.",
      "Add the onion and bell pepper. Cook, stirring now and then, until soft, about 6 minutes.",
      "Stir in the garlic, tomato paste and all the spices. Cook 1 to 2 minutes, stirring, until the spices smell toasty.",
      "Pour in the crushed tomatoes, diced tomatoes, beef broth and brown sugar. Scrape up anything stuck to the bottom of the pot.",
      "Bring to a boil, then turn the heat to low. Partly cover and simmer for 1 hour, stirring every 15 minutes so it doesn't catch on the bottom.",
      "Stir in the kidney and black beans. Simmer uncovered for another 20 to 30 minutes, until thick.",
      "Taste and add more salt or cayenne if needed. Serve hot with your toppings.",
    ],
    tips: [
      "Ground venison should reach 160°F. If your grind was mixed with pork or beef fat, cut the oil to 1 tbsp.",
      "Keeps 4 days in the fridge or 3 months in the freezer.",
      "No venison? Ground beef (85/15) works the same way; skip the oil.",
    ],
  },

  {
    id: "buffalo-wings", name: "Crispy Baked Buffalo Wings", img: "img/buffalo-wings.svg", category: "Game day",
    blurb: "Oven wings that come out crispy, tossed in classic butter and hot sauce.",
    about: "Real Buffalo-style wings without a deep fryer. A little baking powder and a two-temperature bake give you crackly skin, then they're tossed in the classic hot sauce and butter.",
    prep: 15, cook: 80, servings: 4,
    ingredients: [
      { group: "Wings", items: [
        { q: 3, unit: "lb", item: "chicken wings", note: "split into flats and drums, tips removed" },
        { q: 1, unit: "tbsp", item: "baking powder", note: "aluminum-free; NOT baking soda" },
        { q: 1, unit: "tsp", item: "salt" },
      ]},
      { group: "Buffalo sauce", items: [
        { q: 0.5, unit: "cup", item: "cayenne pepper hot sauce", note: "Frank's RedHot is the classic" },
        { q: 4, unit: "tbsp", item: "unsalted butter" },
        { q: 0.5, unit: "tsp", item: "garlic powder" },
        { q: 1, unit: "tsp", item: "white vinegar", note: "optional, for tang" },
      ]},
      { group: "To serve", items: [
        { unit: "", item: "Celery sticks and blue cheese dressing" },
      ]},
    ],
    steps: [
      "Put a rack in the upper-middle of the oven and heat it to 250°F. Line a sheet pan with foil and set a wire rack on top; spray the rack.",
      "Pat the wings very dry with paper towels. Dry skin is the secret to crispy skin.",
      "In a large bowl, toss the wings with the baking powder and salt until every piece is lightly coated.",
      "Lay the wings on the rack in one layer, skin side up, not touching.",
      "Bake at 250°F for 30 minutes. This slowly renders the fat.",
      "Without taking the wings out, raise the oven to 425°F. Bake another 40 to 50 minutes, until deep golden and crisp. They should read at least 165°F inside (wings are best around 175°F to 185°F).",
      "While they bake, melt the butter in a small pot over low heat. Whisk in the hot sauce, garlic powder and vinegar. Keep warm.",
      "Put the hot wings in a big bowl, pour the sauce over and toss until coated. Serve right away with celery and blue cheese.",
    ],
    tips: [
      "Want them hotter? Add a pinch of cayenne or a splash of a hotter sauce to the butter mix.",
      "For extra-dry skin, salt the wings and leave them uncovered on the rack in the fridge overnight before step 3.",
      "Air fryer: 380°F for about 20 minutes, shake, then 400°F for 5 minutes more.",
    ],
  },

  {
    id: "buttermilk-pancakes", name: "Fluffy Buttermilk Pancakes", img: "img/buttermilk-pancakes.svg", category: "Breakfast",
    blurb: "Tall, tender diner-style pancakes in about 25 minutes.",
    about: "Thick, fluffy pancakes the diner way. The trick is to stop mixing while the batter is still lumpy.",
    prep: 10, cook: 15, servings: 4, yields: "about 12 pancakes",
    ingredients: [
      { group: "Dry", items: [
        { q: 2, unit: "cup", item: "all-purpose flour" },
        { q: 2, unit: "tbsp", item: "sugar" },
        { q: 2, unit: "tsp", item: "baking powder" },
        { q: 1, unit: "tsp", item: "baking soda" },
        { q: 0.5, unit: "tsp", item: "salt" },
      ]},
      { group: "Wet", items: [
        { q: 2, unit: "cup", item: "buttermilk" },
        { q: 2, unit: "", item: "large eggs" },
        { q: 3, unit: "tbsp", item: "unsalted butter", note: "melted, plus more for the pan" },
        { q: 1, unit: "tsp", item: "vanilla extract" },
      ]},
      { group: "To serve", items: [
        { unit: "", item: "Butter, maple syrup, berries" },
      ]},
    ],
    steps: [
      "Whisk the flour, sugar, baking powder, baking soda and salt in a large bowl.",
      "In another bowl, whisk the buttermilk, eggs, melted butter and vanilla.",
      "Pour the wet into the dry and stir gently with a spatula just until there's no dry flour. Lumps are good; don't overmix.",
      "Let the batter rest 5 minutes while the pan heats. It will puff up a little.",
      "Heat a griddle or large nonstick pan over medium heat and brush it with a little butter. It's ready when a drop of water sizzles.",
      "Pour 1/4 cup of batter per pancake. Cook until bubbles cover the top and the edges look dry, about 2 minutes.",
      "Flip once and cook another 1 to 2 minutes until golden. Keep finished pancakes warm in a 200°F oven while you cook the rest.",
    ],
    tips: [
      "No buttermilk? Stir 2 tbsp lemon juice or white vinegar into 2 cups of milk and let it sit 5 minutes.",
      "Add blueberries or chocolate chips by dropping them onto each pancake right after you pour it.",
      "Freeze leftovers in a bag with paper between them; toast straight from frozen.",
    ],
  },

  {
    id: "lemon-garlic-chicken", name: "One-Pan Lemon Garlic Chicken", img: "img/lemon-garlic-chicken.svg", category: "Dinner",
    blurb: "Crispy chicken thighs and potatoes roasted together on one pan.",
    about: "Bone-in chicken thighs roast right on top of the potatoes, so the potatoes soak up the lemony, garlicky juices. One pan, almost no cleanup.",
    prep: 15, cook: 45, servings: 4,
    ingredients: [
      { group: "Main", items: [
        { q: 8, unit: "", item: "bone-in, skin-on chicken thighs", note: "about 3 lb" },
        { q: 1.5, unit: "lb", item: "baby potatoes", note: "halved" },
        { q: 3, unit: "tbsp", item: "olive oil", note: "divided" },
        { q: 6, unit: "", item: "garlic cloves", note: "smashed" },
        { q: 2, unit: "", item: "lemons", note: "1 sliced thin, 1 juiced" },
      ]},
      { group: "Seasoning", items: [
        { q: 1.5, unit: "tsp", item: "salt", note: "divided" },
        { q: 0.5, unit: "tsp", item: "black pepper" },
        { q: 1, unit: "tsp", item: "dried oregano" },
        { q: 1, unit: "tsp", item: "dried thyme" },
        { q: 0.5, unit: "tsp", item: "garlic powder" },
        { unit: "", item: "Chopped fresh parsley, to finish" },
      ]},
    ],
    steps: [
      "Heat the oven to 425°F with a rack in the middle.",
      "On a large rimmed sheet pan, toss the potatoes with 1 tbsp olive oil and 1/2 tsp salt. Spread them out cut side down.",
      "Pat the chicken thighs dry. Mix the remaining salt, pepper, oregano, thyme and garlic powder, then rub it all over the chicken.",
      "Set the thighs skin side up on top of and between the potatoes. Tuck the smashed garlic and lemon slices around them.",
      "Mix the lemon juice with the remaining 2 tbsp olive oil and drizzle it over the potatoes (not the skin, so it stays crisp).",
      "Roast 40 to 45 minutes, until the skin is golden and crisp and the thickest thigh reads 175°F (165°F is the safe minimum; thighs are juicier higher).",
      "Let rest 5 minutes. Spoon the pan juices over the potatoes, sprinkle with parsley and serve.",
    ],
    tips: [
      "Want crispier skin? Switch the oven to broil for the last 2 to 3 minutes and watch closely.",
      "Add green beans or broccoli to the pan for the last 15 minutes for a full meal.",
    ],
  },
  {
    id: "bourbon-cheesecake", name: "Evan Williams 1783 Bourbon Cheesecake", img: "img/bourbon-cheesecake.jpg", imgPos: "95% 50%", category: "Dessert",
    blurb: "No-bake bourbon cheesecake with your choice of crust and a salted maple-bourbon topping, nuts optional.",
    about: "A no-bake cheesecake flavored with Evan Williams 1783 (90 proof), on your choice of three crusts, with or without toasted nuts. It's finished with a salted maple-bourbon topping (pecans, walnuts, macadamias, almonds, hazelnuts or no nuts at all) and a boozy bourbon mascarpone whipped cream with 4.5 to 5 fl oz of 1783 folded right in.",
    prep: 45, cook: 20, chill: 600, servings: 8, yields: "one 9-inch cheesecake, 8 slices", scale: false,
    note: "Too much bourbon in the filling can keep the gelatin from setting, so the filling uses the safer 1 to 2 fl oz. The big bourbon hit goes in the gelatin-set mascarpone cream instead (4.5 to 5 fl oz). That cream is experimental and may set as a soft mousse rather than stiff peaks.",
    crust: { use: "cheesecake", options: ["nutella-biscoff", "biscoff", "graham"], default: "nutella-biscoff", pecans: true, toppingNuts: 0.5, topDefault: "pecans", noNutBoost: true,
             pan: "the bottom of a parchment-lined 9-inch springform pan" },
    ingredients: [
      { crust: true },
      { group: "Filling", items: [
        { q: 24, unit: "oz", item: "full-fat block cream cheese", note: "three 8-oz blocks, softened" },
        { q: 8, unit: "oz", item: "mascarpone" },
        { q: 0.75, unit: "cup", item: "powdered sugar", note: "90 g" },
        { q: 0.25, unit: "cup", item: "full-fat sour cream" },
        { q: 2, unit: "tsp", item: "vanilla bean paste" },
        { q: 0.25, unit: "tsp", item: "fine salt" },
        { q: 2.5, unit: "tsp", item: "unflavored gelatin", note: "about 8 g" },
        { q: 3, unit: "tbsp", item: "cold water", note: "for the gelatin" },
        { q: 1, unit: "cup", item: "heavy cream, cold" },
        { q: 2, unit: "fl oz", item: "Evan Williams 1783 bourbon", note: "1 to 2 fl oz; more can stop it setting" },
        { q: 2, unit: "tbsp", item: "Nutella", note: "optional, for a swirl" },
      ]},
      { group: "Salted maple-bourbon topping", items: [
        { q: 0.33, unit: "cup", item: "pure maple syrup" },
        { q: 0.25, unit: "cup", item: "dark brown sugar", note: "packed" },
        { q: 0.25, unit: "cup", item: "heavy cream", when: "topNut" },
        { q: 0.33, unit: "cup", item: "heavy cream", note: "a little extra since there are no nuts", when: "noTopNut" },
        { q: 2, unit: "tbsp", item: "unsalted butter", when: "topNut" },
        { q: 3, unit: "tbsp", item: "unsalted butter", note: "a little extra since there are no nuts", when: "noTopNut" },
        { unit: "", item: "Toasted {topNut} from above (1/2 cup)", when: "topNut" },
        { q: 0.5, unit: "tsp", item: "vanilla extract" },
        { q: 0.25, unit: "tsp", item: "fine salt" },
        { q: 1.75, unit: "fl oz", item: "bourbon", note: "up to; added after cooling" },
      ]},
      { group: "Bourbon mascarpone whipped cream", items: [
        { q: 16, unit: "oz", item: "mascarpone", note: "cold" },
        { q: 1, unit: "cup", item: "heavy whipping cream, cold", note: null },
        { q: 0.33, unit: "cup", item: "powdered sugar" },
        { q: 4.5, unit: "fl oz", item: "Evan Williams 1783 bourbon", note: "start here; add up to about 10% more only if it stays smooth" },
        { q: 1, unit: "tsp", item: "vanilla extract" },
        { q: 2, unit: "tsp", item: "unflavored gelatin", note: "for the cream" },
        { q: 3, unit: "tbsp", item: "cold water", note: "for the cream's gelatin" },
        { q: 0.125, unit: "tsp", item: "xanthan gum", note: "optional" },
      ]},
    ],
    steps: [
      "{{crust}}",
      "## Filling",
      "Sprinkle the gelatin over the 3 tbsp cold water and let it bloom 5 to 10 minutes.",
      "Beat the softened cream cheese until smooth. Beat in the powdered sugar a little at a time, then the mascarpone, sour cream, vanilla paste, salt and 1 to 2 fl oz bourbon.",
      "Warm the gelatin gently (a few seconds in the microwave) until fully melted. Don't boil it.",
      "Whisk a few spoonfuls of the cheese mixture into the warm gelatin to temper it, then beat that into the main bowl on low. This stops rubbery lumps.",
      "Whip 1 cup cold cream to medium-firm peaks. Fold one-third into the filling, then gently fold in the rest.",
      "Spread the filling over the cooled, firm crust. For a Nutella swirl, dot up to 2 tbsp softened Nutella on top and drag a knife through lightly.",
      "Smooth the top, cover and refrigerate at least 8 to 12 hours, ideally overnight. Make sure it holds a clean slice before unmolding.",
      "## Bourbon mascarpone whipped cream (make it the same day as the filling)",
      "Sprinkle the 2 tsp gelatin over the 3 tbsp cold water for the cream. Let it bloom 5 to 10 minutes, then warm gently until dissolved. Don't boil it.",
      "Mix the powdered sugar with the xanthan gum, if using, so it doesn't clump.",
      "Beat the cold mascarpone, sugar mixture and vanilla briefly on low until smooth. Don't overbeat; mascarpone turns grainy fast.",
      "Add the bourbon 1 tablespoon at a time, mixing gently on low. Stop at 4.5 fl oz, and add the last 0.5 fl oz only if it still looks smooth. Stop early if it turns grainy or separates.",
      "Whisk a few tablespoons of the mascarpone mixture into the warm gelatin to temper it, then gradually mix it into the rest.",
      "Whip the cup of cold cream to medium-firm peaks. Fold it into the mascarpone mixture in three additions.",
      "Cover and chill 6 to 8 hours, ideally overnight. If it sets too firm, stir it gently before serving; don't whip it hard.",
      "## Topping",
      "Heat the maple syrup and brown sugar in a small pot until the sugar dissolves. Add the cream and butter and simmer gently 3 to 5 minutes.",
      { when: "topNut", t: "Take it off the heat and stir in the salt, vanilla and the 1/2 cup toasted {topNut}. Cool completely, then stir in the bourbon a little at a time, stopping if it starts getting thin." },
      { when: "noTopNut", t: "Take it off the heat and stir in the salt and vanilla. Without nuts it's a smooth salted maple-bourbon caramel; simmer a minute longer if you want it thicker. Cool completely, then stir in the bourbon a little at a time, stopping if it starts getting thin." },
      "## Serve",
      "Unmold the cheesecake. Spoon the maple-bourbon topping on shortly before serving and add a dollop of bourbon mascarpone cream to each slice (or spread it over the top). Cut into 8 slices with a hot knife, wiping it between cuts.",
    ],
    tips: [
      "The Nutella Biscoff crust firms up a lot in the fridge. Let the cheesecake sit out 10 minutes before slicing so the crust cuts cleanly.",
      "The Original Biscoff crust (browned butter, plus the original 55 g pecans) came out very greasy the first time. The Nutella version has no butter and fewer pecans, so it should stay drier.",
      "Don't add extra butter to the filling. If it ever looks oily or separated, stop and let it come together before adding the gelatin.",
      "Don't add more bourbon to the filling; the extra bourbon lives in the mascarpone cream. Gelatin and xanthan help it, but at this much bourbon it may stay a soft mousse instead of holding piping peaks.",
      "With 5 fl oz of 90-proof bourbon, the cream holds about 3.75 U.S. standard drinks in total, roughly 0.47 per slice when split 8 ways, on top of the bourbon in the filling and topping.",
      "The cream also has its own page: Bourbon Mascarpone Whipped Cream.",
      "Want just the topping? It has its own page: Salted Maple-Bourbon Topping.",
      "This is an adults-only dessert. Let guests know it has bourbon in it, much of it uncooked.",
      "Keep the cheesecake and toppings in the fridge and eat within 3 to 4 days. Don't leave them out more than 2 hours.",
    ],
  },

  {
    id: "bourbon-apple-pie", name: "Bourbon Apple Pie", img: "img/bourbon-apple-pie.svg", category: "Dessert",
    blurb: "Bourbon apple filling in your choice of crust, with bourbon mascarpone.",
    about: "A bourbon-heavy deep-dish apple pie. Pick a crust below: the original chewy salted-caramel cookie dough (with a solid cookie top), a caramel apple cookie dough, or a crumb crust. A thin white chocolate layer keeps the crust crisp, and it's served with a strong bourbon mascarpone topping.",
    prep: 75, cook: 45, chill: 240, servings: 8, yields: "one 9-inch deep-dish pie", scale: false,
    crust: { use: "pie", options: ["salted-caramel-cookie", "caramel-apple-cookie", "nutella-biscoff", "graham", "biscoff"], default: "salted-caramel-cookie", pecans: false,
             pan: "a 9-inch deep-dish pie pan (bottom and up the sides)" },
    note: "The mascarpone topping uses 10 fl oz of uncooked bourbon and is still an experiment, so make a small test batch first (see the tips). The crust is baked ahead and the pie is filled cold.",
    ingredients: [
      { group: "Apple filling", items: [
        { q: 2, unit: "lb", item: "Granny Smith apples" },
        { q: 1.25, unit: "lb", item: "Honeycrisp apples" },
        { q: 0.75, unit: "lb", item: "Cosmic Crisp apples", note: "or Pink Lady; 4 lb apples total before coring" },
        { q: 105, unit: "g", item: "dark brown sugar" },
        { q: 40, unit: "g", item: "granulated sugar" },
        { q: 4, unit: "tbsp", item: "unsalted butter" },
        { q: 0.25, unit: "cup", item: "nonalcoholic apple cider" },
        { q: 1.5, unit: "tbsp", item: "lemon juice", note: "fresh or reconstituted bottled" },
        { q: 2, unit: "tsp", item: "cinnamon" },
        { q: 0.25, unit: "tsp", item: "nutmeg" },
        { q: 0.125, unit: "tsp", item: "allspice" },
        { q: 2, unit: "tsp", item: "vanilla extract" },
        { q: 0.25, unit: "tsp", item: "fine salt" },
        { q: 0.25, unit: "cup", item: "cornstarch" },
        { q: 4, unit: "fl oz", item: "bourbon" },
      ]},
      { crust: true },
      { group: "Moisture barrier", items: [
        { q: 3, unit: "oz", item: "real white chocolate (85 g)", note: "with cocoa butter; a little food-grade cocoa butter makes it easier to brush" },
      ]},
      { group: "Bourbon mascarpone topping (strong, experimental)", items: [
        { q: 16, unit: "oz", item: "mascarpone, cold" },
        { q: 8, unit: "oz", item: "full-fat cream cheese", note: "softened" },
        { q: 40, unit: "g", item: "powdered sugar" },
        { q: 1, unit: "tsp", item: "vanilla extract" },
        { q: 0.125, unit: "tsp", item: "fine salt" },
        { q: 10, unit: "fl oz", item: "bourbon" },
        { q: 0.5, unit: "tsp", item: "xanthan gum", note: "start here; too much turns gummy" },
      ]},
    ],
    steps: [
      "{{crust}}",
      "## Moisture barrier",
      "Melt the white chocolate gently and brush a thin, complete coat over the cooled bottom crust. Let it set.",
      "## Apple filling",
      "Core the apples (skins on is fine) and dice into about 1/2-inch cubes. Mix with both sugars, the lemon juice, cider, spices, vanilla, salt, cornstarch, bourbon and butter.",
      "Let it stand 15 to 20 minutes, stirring so the cornstarch spreads evenly. Don't drain it.",
      "Pour everything, liquid included, into a wide heavy pot. Cook over medium-low, stirring and scraping the bottom often.",
      "Once the sauce bubbles gently, cook 1 to 2 minutes more (about 8 to 15 minutes total), just until the apples are tender but still hold their shape and the sauce is thick and glossy.",
      "Spread it in a shallow container to cool quickly, then refrigerate until fully cold.",
      "## Bourbon mascarpone topping",
      "Beat the cream cheese with the powdered sugar, vanilla and salt until smooth. Gently mix in the cold mascarpone.",
      "In a tall container, sprinkle the xanthan gum slowly into the bourbon while running an immersion blender. Let it sit 10 to 15 minutes to thicken.",
      "Add the thickened bourbon to the cheese mixture a little at a time, mixing gently. Stop if it starts to split or go runny.",
      "Refrigerate 2 to 4 hours, then check the texture.",
      "## Assemble",
      { when: "top", t: "Spoon the cold filling into the chocolate-coated crust and refrigerate. Set the cookie top on just before serving so it stays crisp. Serve with the mascarpone topping." },
      { when: "noTop", t: "Spoon the cold filling into the chocolate-coated crust and refrigerate until serving. Serve with the mascarpone topping." },
    ],
    tips: [
      "Test the topping first: make one-fifth of it (2 fl oz bourbon with one-fifth of everything else) before you commit the whole bottle.",
      "Alcohol: the topping alone holds nearly 7 standard drinks of uncooked bourbon, and the filling starts with about 2 1/2 more before cooking (assuming 80 proof). Adults only, and tell guests.",
      "Make-ahead plan for the cookie-dough crusts: Sunday, make and shape the dough and freeze it. Wednesday, bake the crust and top and cook the filling. Thursday, coat the crust, fill and add the top right before serving.",
      "If you freeze the raw apples ahead, leave out the cornstarch and bourbon until you cook them.",
      "Keep the pie and topping refrigerated and don't leave them out more than 2 hours.",
    ],
  },

  {
    id: "caramel-apple-crust", name: "Caramel Apple Cookie Pie Crust", img: "img/caramel-apple-crust.svg", category: "Dessert",
    blurb: "A chewy, no-rise caramel cookie crust with caramel chips and dried apple.",
    about: "A pie crust made from caramel apple cookie dough, inspired by Aldi's Specially Selected caramel apple cookies. There's no leavening, so it stays flat. It's a variation of the Bourbon Apple Pie crust with caramel chips and dried apple folded into the bottom.",
    prep: 30, cook: 35, chill: 90, servings: 8, yields: "bottom and solid top for a 9-inch pie", scale: false,
    crust: { use: "pie", options: ["caramel-apple-cookie"], pecans: false, pan: "a lightly greased 9-inch pie plate" },
    note: "Still being worked out: a 3/16-inch solid top baked hard after only 12 minutes at 325°F. Bake a small test piece before doing a full top.",
    ingredients: [{ crust: true }],
    steps: ["{{crust}}"],
    tips: [
      "Top came out hard? Microwave it on a microwave-safe plate at 50% power in 5 to 10 second bursts with a cup of water beside it. Or set it on the moist filling and let it soften from underneath. Both work only for a while.",
      "Ideas to test for a softer top: less caramel sauce, one whole egg instead of two yolks, and a little more butter for the flour.",
      "Makes about 700 g of dough, which may be tight for a deep-dish pie with a full solid lid.",
      "It's one of the crust choices on the Bourbon Apple Pie page.",
    ],
  },

  {
    id: "blue-cheese-dip", name: "Thick Blue Cheese Wing Dip", img: "img/blue-cheese-dip.svg", category: "Game day",
    blurb: "Chunky, thick blue cheese dip in the style of a Buffalo wing bar.",
    about: "A thick, chunky blue cheese dip for wings, the way a good Buffalo wing bar serves it (think Bar-Bill in East Aurora, which makes its own fresh daily). This is a home version, not their recipe.",
    prep: 10, cook: 0, chill: 180, servings: 6, yields: "about 1 1/3 cups",
    ingredients: [
      { group: "Dip", items: [
        { q: 0.5, unit: "cup", item: "mayonnaise" },
        { q: 0.5, unit: "cup", item: "sour cream" },
        { q: 4, unit: "oz", item: "blue cheese, crumbled", note: "3 to 4 oz" },
        { q: 1, unit: "tsp", item: "lemon juice or white vinegar", note: "up to 2 tsp" },
        { unit: "", item: "Pinch of garlic powder" },
        { unit: "", item: "Pinch of black pepper" },
        { unit: "", item: "Milk or buttermilk, only if needed to thin" },
      ]},
    ],
    steps: [
      "Stir the mayonnaise and sour cream together in a bowl.",
      "Add about half the blue cheese and mash it into the base with a fork.",
      "Stir in the rest of the cheese, leaving it chunky.",
      "Mix in 1 tsp lemon juice or vinegar, the garlic powder and pepper. Taste and add the second tsp of acid if you like.",
      "Leave it thick for wings. If you want it thinner, stir in milk or buttermilk a little at a time.",
      "Cover and refrigerate a few hours so the flavor spreads through. Stir before serving.",
    ],
    tips: [
      "A mild, creamy blue cheese gives a gentler dip; a sharper aged one gives more bite.",
      "Goes with any of the Bar-Bill style wings (Mild, Medium, Hot, Extra Hot or Honey Butter BBQ), or the Crispy Baked Buffalo Wings.",
      "Keeps about 5 days in the fridge.",
    ],
  },

  {
    id: "nutella-biscoff-crust", name: "Nutella Biscoff Pie Crust", img: "img/nutella-biscoff-crust.svg", category: "Dessert",
    blurb: "A rich chocolate-hazelnut cookie crust with no butter and no added sugar.",
    about: "Lotus Biscoff crumbs held together with Nutella instead of butter. You get chocolate-hazelnut richness with caramelized, lightly spiced undertones. It's denser than a butter crust and firms up more in the fridge.",
    prep: 15, cook: 0, chill: 120, servings: 8, yields: "one 9-inch pie crust", scale: false,
    crust: { use: "standalone", options: ["nutella-biscoff"], pecans: false, pan: "a 9-inch pie pan (bottom and up the sides)" },
    note: "An experimental ratio, not yet tested. Check the texture before you press it into the pan. Nutella is high in sugar, so don't bake it long; your caramel cookie crust went hard fast for the same reason.",
    ingredients: [{ crust: true }],
    steps: ["{{crust}}"],
    tips: [
      "It's the default crust on the Evan Williams 1783 Bourbon Cheesecake (no-bake) and a choice on the Bourbon Apple Pie (lightly baked).",
      "It firms up a lot in the fridge. Let a chilled pie sit out 10 minutes before slicing so the crust cuts cleanly.",
      "No butter or extra sugar is needed; the Nutella does both jobs.",
    ],
  },
];

/* ---------- Bar-Bill style wings ----------
   Five pages that share the same frying method; only the sauce changes.
   Home versions built from the ingredient labels on Bar-Bill's bottled sauces. Amounts are estimates, not their kitchen recipe. */
(function () {
  const WINGS = { q: 20, unit: "", item: "chicken wing pieces (flats and drumettes)", note: "about 2 to 3 lb" };
  const OIL = { unit: "", item: "Neutral frying oil (canola or peanut), as needed" };
  const NOTE = "A home version built from the ingredient labels on Bar-Bill's bottled sauces. Not yet kitchen-tested, and the amounts are estimates, not Bar-Bill's own recipe.";
  const FRY = [
    "## Fry the wings",
    "Pat the wings completely dry. For extra-crisp skin, refrigerate them uncovered on a rack over a tray for 4 to 12 hours first, then pat dry again.",
    "Heat the oil to 350°F in a fryer or a deep, heavy pot. Never fill a pot more than half full, and fry in small batches.",
    "Fry until deep golden and crisp, about 10 to 15 minutes. Check a few wings away from the bone: they must be at least 165°F, and about 175°F makes them more tender. Go by temperature and crispness, not just the timer.",
    "## Sauce them Bar-Bill style",
    "Drain on a rack about 1 minute. Brush warm sauce onto both sides of each wing instead of tossing them, starting with about 3 tbsp per 10 pieces. Add more to taste.",
    "Serve right away with the Thick Blue Cheese Wing Dip and celery. You may have some sauce left over.",
  ];
  const TIPS = [
    "Brushing the sauce on keeps the skin crisp. Tossing wings in a bowl of sauce softens them.",
    "No fryer? Bake them the way the Crispy Baked Buffalo Wings recipe does, then brush on this sauce.",
    "Margarine is what the bottled sauce lists. Butter works too but tastes a little richer.",
  ];

  function buffalo(id, heat, frank, marg, cayenne, blurb, about, extraTip) {
    const sauce = [
      { q: frank, unit: "cup", item: "Frank's RedHot Original cayenne pepper sauce" },
      { q: marg, unit: "tbsp", item: "regular stick margarine", note: "about 80% fat" },
      { q: 2, unit: "tbsp", item: "ketchup" },
      { q: 2, unit: "tsp", item: "distilled white vinegar" },
      { q: 1, unit: "tsp", item: "Worcestershire sauce" },
      { q: 1, unit: "tsp", item: "dark brown sugar", note: "packed" },
      { q: 1, unit: "tsp", item: "onion, grated very fine", note: "with its juice" },
      { q: 0.25, unit: "tsp", item: "garlic, minced or grated very fine" },
      { q: 0.25, unit: "tsp", item: "lemon juice" },
      { unit: "", item: "Tiny pinch of ground nutmeg", note: "barely 1/64 tsp" },
    ];
    if (cayenne) sauce.push({ q: cayenne, unit: "tsp", item: "ground cayenne pepper" });
    return {
      id, name: heat + " Wings (Bar-Bill Style)", img: "img/wings-" + id.replace("barbill-", "") + ".svg", category: "Game day",
      blurb, about, note: NOTE,
      prep: 15, cook: 30, servings: 4, yields: "20 wing pieces, about 3/4 to 1 cup sauce",
      ingredients: [
        { group: "Wings", items: [WINGS, OIL] },
        { group: heat + " sauce", items: sauce },
        { group: "To serve", items: [{ unit: "", item: "Blue cheese dip and celery" }] },
      ],
      steps: [
        "## Make the sauce",
        "Put everything for the sauce except the margarine in a small saucepan." + (cayenne ? "" : " (No cayenne in the mild version.)"),
        "Bring to a gentle simmer over low heat and cook 5 to 7 minutes, stirring, to soften the onion and garlic.",
        "Take it off the heat. Once it stops bubbling, whisk in the margarine a tablespoon at a time. Blend briefly if you want it smooth. Keep it warm but don't let it boil.",
        "Taste it on a cooked wing before adjusting. The nutmeg should be barely noticeable.",
        ...FRY,
      ],
      tips: extraTip ? [extraTip, ...TIPS] : TIPS,
    };
  }

  RECIPES.push(
    buffalo("barbill-mild", "Mild", 0.25, 6, 0,
      "The gentlest Bar-Bill style sauce, heavy on the butter.",
      "Crispy fried wings brushed with a mild, buttery cayenne sauce. The most margarine and the least heat of the four levels.",
      "Want a touch more heat? Move up to the Medium amounts of hot sauce."),
    buffalo("barbill-medium", "Medium", 0.5, 4, 0.125,
      "The classic Bar-Bill style sauce, closest to the bottled medium.",
      "Crispy fried wings brushed with a medium cayenne-butter sauce. This is the base formula, worked out from the bottled medium sauce's ingredient list."),
    buffalo("barbill-hot", "Hot", 0.5, 2, 0.75,
      "A stronger cayenne bite with less butter to soften it.",
      "Crispy fried wings brushed with a hot cayenne sauce. It's the medium recipe with less margarine and more ground cayenne."),
    buffalo("barbill-extra-hot", "Extra Hot", 0.5, 1, 1.5,
      "The hottest home version, with lots of cayenne.",
      "Crispy fried wings brushed with the hottest sauce of the four. Very little margarine and a big dose of ground cayenne.",
      "Cayenne strength varies by brand, so start with 1 tsp and work up to 1 1/2. Keep the cayenne dust away from your eyes."),
    {
      id: "barbill-honey-bbq", name: "Honey Butter BBQ Wings (Bar-Bill Style)", img: "img/wings-honey-bbq.svg", category: "Game day",
      blurb: "Sweet, honey-forward BBQ with a rich finish and almost no heat.",
      about: "Crispy fried wings brushed with a honey butter BBQ sauce: strong honey flavor, a rich finish, gentle smoke and very little heat. This is the plain version, with no Cajun seasoning.",
      note: NOTE,
      prep: 15, cook: 30, servings: 4, yields: "20 wing pieces, about 1 cup sauce",
      ingredients: [
        { group: "Wings", items: [WINGS, OIL] },
        { group: "Honey butter BBQ sauce", items: [
          { q: 0.5, unit: "cup", item: "Sweet Baby Ray's Original BBQ sauce" },
          { q: 0.25, unit: "cup", item: "mild honey", note: "such as clover" },
          { q: 3, unit: "tbsp", item: "regular stick margarine", note: "about 80% fat" },
          { q: 1, unit: "tsp", item: "onion, grated very fine", note: "with its juice" },
          { unit: "", item: "Small pinch of ground cayenne", note: "about 1/32 tsp" },
          { unit: "", item: "1 to 2 drops liquid smoke", note: "optional; taste first" },
        ]},
        { group: "To serve", items: [{ unit: "", item: "Blue cheese dip and celery" }] },
      ],
      steps: [
        "## Make the sauce",
        "Put the BBQ sauce, honey, grated onion and cayenne in a small saucepan.",
        "Warm over low heat and simmer gently 5 minutes, stirring often.",
        "Take it off the heat and whisk in the margarine until smooth.",
        "Taste before adding any liquid smoke, since the BBQ sauce already has smoke flavor. Keep warm for brushing.",
        ...FRY,
      ],
      tips: [
        "Why Sweet Baby Ray's? Its ingredient list closely matches the BBQ sauce listed in Bar-Bill's bottled Honey Butter BBQ. It's a good guess, not proof of what they use.",
        "The bottled sauce lists margarine even though it's called honey butter.",
        ...TIPS,
      ],
    }
  );
})();

/* Just the topping from the Evan Williams 1783 Bourbon Cheesecake, with a nut picker. */
(function () {
  const NUT = [
    ["pecans", "Pecans", "The original", "pecans", "6 to 9 minutes, checking at 6"],
    ["walnuts", "Walnuts", "Earthy", "walnuts", "6 to 8 minutes"],
    ["macadamias", "Macadamias", "Buttery", "macadamia nuts", "8 to 10 minutes, until light golden"],
    ["almonds", "Almonds", "Toasty", "almonds", "7 to 9 minutes"],
    ["hazelnuts", "Hazelnuts", "Nutella vibes", "hazelnuts", "10 to 12 minutes, then rub off the loose skins in a towel"],
    ["none", "No nuts", "Smooth caramel"],
  ];
  const ing = (nut, name) => [{ group: "Salted maple-bourbon topping", items: [
    { q: 0.33, unit: "cup", item: "pure maple syrup" },
    { q: 0.25, unit: "cup", item: "dark brown sugar", note: "packed" },
    nut ? { q: 0.25, unit: "cup", item: "heavy cream" } : { q: 0.33, unit: "cup", item: "heavy cream", note: "a little extra since there are no nuts" },
    nut ? { q: 2, unit: "tbsp", item: "unsalted butter" } : { q: 3, unit: "tbsp", item: "unsalted butter", note: "a little extra since there are no nuts" },
    ...(nut ? [{ q: 0.5, unit: "cup", item: name, note: "chopped" }] : []),
    { q: 0.5, unit: "tsp", item: "vanilla extract" },
    { q: 0.25, unit: "tsp", item: "fine salt" },
    { q: 1.75, unit: "fl oz", item: "Evan Williams 1783 bourbon", note: "up to; added after cooling" },
  ]}];
  const steps = (nut, name, toast) => [
    ...(nut ? ["Toast the chopped " + name + " on a sheet pan at 350°F for " + toast + ". Cool."] : []),
    "Heat the maple syrup and brown sugar in a small pot over medium until the sugar dissolves.",
    "Add the cream and butter and simmer gently 3 to 5 minutes, stirring, until it thickens slightly and coats a spoon.",
    nut ? "Take it off the heat and stir in the salt, vanilla and toasted " + name + "."
        : "Take it off the heat and stir in the salt and vanilla. Without nuts it's a smooth salted maple-bourbon caramel; simmer a minute longer if you want it thicker.",
    "Cool completely; it thickens as it cools.",
    "Stir in the bourbon a little at a time, tasting as you go, and stop if it starts getting too thin.",
    "Spoon over cheesecake shortly before serving, or over ice cream, pancakes, bread pudding or apple pie.",
  ];
  RECIPES.push({
    id: "maple-bourbon-topping", name: "Salted Maple-Bourbon Topping", img: "img/maple-bourbon-topping.svg", category: "Sauces & dips",
    family: "cheesecakes",
    source: "The topping from the Evan Williams 1783 Bourbon Cheesecake on this site",
    blurb: "The caramelized maple-bourbon topping from the 1783 cheesecake, on its own, with your choice of nuts or none.",
    about: "The sticky, salted maple and brown sugar caramel that tops the Evan Williams 1783 Bourbon Cheesecake, made on its own. Pick your nuts (or none) below. It's great on cheesecake, ice cream, pancakes, bread pudding or apple pie.",
    note: "Most of the bourbon is stirred in after cooking, so it stays boozy. This is an adults-only topping.",
    prep: 5, cook: 15, servings: 8, yields: "about 1 cup",
    versionTitle: "Choose your nuts", versionDefault: "pecans",
    ingredients: [], steps: [],
    versions: NUT.map(([key, label, short, name, toast]) => ({ key, label, short,
      name: key === "none" ? "Salted Maple-Bourbon Caramel" : "Salted Maple-Bourbon " + { pecans: "Pecan", walnuts: "Walnut", macadamias: "Macadamia", almonds: "Almond", hazelnuts: "Hazelnut" }[key] + " Topping",
      ingredients: ing(key !== "none", name), steps: steps(key !== "none", name, toast) })),
    tips: [
      "Keep it in a jar in the fridge up to 1 week. Warm gently, or let it sit out 20 minutes, to loosen it.",
      "Double it easily with the size picker; the simmer time stays about the same.",
      "For a booze-free version, skip the bourbon and add 1/4 tsp more vanilla.",
    ],
  });
})();

/* The bourbon mascarpone whipped cream from the cheesecake, as its own recipe. */
RECIPES.push({
  id: "bourbon-mascarpone-whipped-cream", name: "Bourbon Mascarpone Whipped Cream", img: "img/bourbon-mascarpone-cream.svg", category: "Dessert",
  source: "The cream from the Evan Williams 1783 Bourbon Cheesecake on this site",
  blurb: "A boozy, gelatin-stabilized mascarpone cream with 4.5 to 5 fl oz of Evan Williams 1783 folded in.",
  about: "Thick mascarpone and a full cup of whipped cream carrying a serious dose of Evan Williams 1783, stabilized with gelatin (and xanthan gum if you have it). It's made for the bourbon cheesecake and is great on pie, bread pudding, berries or brownies.",
  note: "This is an experimental, high-alcohol cream. It may set as a soft mousse rather than hold stiff piping peaks. Adults only.",
  prep: 25, cook: 0, chill: 420, chillLabel: "Chill", servings: 8, yields: "about 4 cups",
  ingredients: [
    { group: "Cream", items: [
      { q: 16, unit: "oz", item: "mascarpone", note: "cold" },
      { q: 1, unit: "cup", item: "heavy whipping cream, cold", note: null },
      { q: 0.33, unit: "cup", item: "powdered sugar" },
      { q: 4.5, unit: "fl oz", item: "Evan Williams 1783 bourbon", note: "start here; add up to about 10% more only if it stays smooth" },
      { q: 1, unit: "tsp", item: "vanilla extract" },
    ]},
    { group: "Stabilizer", items: [
      { q: 2, unit: "tsp", item: "unflavored gelatin" },
      { q: 3, unit: "tbsp", item: "cold water" },
      { q: 0.125, unit: "tsp", item: "xanthan gum", note: "optional" },
    ]},
  ],
  steps: [
    "Bloom the gelatin: sprinkle it over the cold water and wait 5 to 10 minutes, then warm gently until dissolved. Don't boil it.",
    "Mix the powdered sugar with the xanthan gum, if using, so it doesn't clump.",
    "Beat the cold mascarpone, sugar mixture and vanilla briefly on low until smooth. Don't overbeat; mascarpone turns grainy fast.",
    "Add the bourbon 1 tablespoon at a time, mixing gently on low. Stop at 4.5 fl oz, and add the last 0.5 fl oz only if it still looks smooth. Stop early if it turns grainy or separates.",
    "Temper the gelatin: whisk a few tablespoons of the mascarpone mixture into the warm gelatin, then gradually mix it into the rest.",
    "Whip the cold cream to medium-firm peaks in a separate bowl.",
    "Fold the whipped cream into the mascarpone mixture in three additions.",
    "Cover and chill 6 to 8 hours, ideally overnight.",
    "If it sets too firm, stir it gently before serving rather than whipping it hard.",
  ],
  tips: [
    "Gelatin and xanthan gum help it hold, but neither guarantees pipeable cream at this much bourbon. Plan on spooning it.",
    "5 fl oz of 90-proof (45%) bourbon is about 3.75 U.S. standard drinks in total, or about 0.47 per serving when split 8 ways.",
    "Keep it in the fridge and use within 3 days. Don't leave it out more than 2 hours.",
    "Gelatin isn't vegetarian. Agar doesn't swap in one-for-one here, so test a small batch if you try it.",
  ],
});

/* Homemade fresh mozzarella with Evan Williams 1783 worked in at three stages. Experimental, not yet kitchen-tested. */
RECIPES.push({
  id: "bourbon-mozzarella", name: "Evan Williams 1783 Bourbon Mozzarella", img: "img/bourbon-mozzarella.svg", category: "Sides",
  family: "bourbon-cheese",
  source: "Saved recipe (experimental formula, not yet kitchen-tested)",
  blurb: "Fresh mozzarella made from scratch, with bourbon in the milk, folded in while stretching and in a cold whey soak.",
  about: "A classic 30-minute fresh mozzarella with Evan Williams 1783 added in three stages: a little in the milk, more worked in during the final stretch and fold, and the rest in a cold bourbon-whey soak. The 1783's caramel, vanilla and oak should go well with the sweet, milky cheese. Much of the bourbon in the milk leaves with the whey, so the stretch and the soak carry most of the flavor.",
  note: "This is a proposed formula, not a kitchen-tested recipe. For the first try, make a plain batch alongside it so you can compare texture and flavor.",
  prep: 20, cook: 60, chill: 240, chillLabel: "Soak", servings: 6, yields: "12 to 16 oz of mozzarella",
  ingredients: [
    { group: "Cheese", items: [
      { q: 1, unit: "gal", item: "whole milk", note: "not ultra-pasteurized (it won't form curds)" },
      { q: 1.5, unit: "tsp", item: "citric acid" },
      { q: 1, unit: "cup", item: "cool non-chlorinated water", note: "for the citric acid" },
      { q: 0.25, unit: "tsp", item: "liquid single-strength rennet" },
      { q: 0.25, unit: "cup", item: "cool non-chlorinated water", note: "for the rennet" },
      { q: 1.5, unit: "tsp", item: "non-iodized cheese salt" },
    ]},
    { group: "Evan Williams 1783 bourbon", items: [
      { q: 1, unit: "fl oz", item: "bourbon", note: "into the milk" },
      { q: 0.75, unit: "fl oz", item: "bourbon", note: "worked in while stretching; use a bit less or more as the cheese allows" },
      { q: 2.25, unit: "fl oz", item: "bourbon", note: "the rest, for the soak" },
      { q: 0.5, unit: "cup", item: "whey", note: "saved from the cheese, cooled" },
    ]},
    { group: "Equipment", items: [
      { unit: "", item: "Large stainless steel pot (not aluminum)" },
      { unit: "", item: "Instant-read thermometer, long knife, slotted spoon" },
      { unit: "", item: "Heatproof gloves, and a bowl of ice water" },
    ]},
  ],
  steps: [
    "## 1. Infuse the milk",
    "Pour the milk into the stainless steel pot.",
    "Dissolve the citric acid in the 1 cup of cool water and stir it into the cold milk.",
    "Stir in 1 fl oz bourbon gently.",
    "Heat slowly over medium-low to 90°F, stirring gently.",
    "## 2. Form the curds",
    "Dilute the rennet in the 1/4 cup of water.",
    "Take the pot off the heat and stir in the rennet with an up-and-down motion for about 30 seconds. Stop stirring.",
    "Cover and leave it alone 5 to 15 minutes, until you get a clean break: a knife slipped in and lifted splits the curd cleanly, with clear yellowish whey in the gap.",
    "## 3. Separate the curds",
    "Cut the curd into about 1-inch cubes with a long knife.",
    "Heat slowly to 105°F, stirring very gently so the curds don't shatter.",
    "Take it off the heat and keep stirring gently 3 to 5 minutes.",
    "Lift the curds out with a slotted spoon into a colander or bowl. Save the whey.",
    "## 4. Stretch and infuse",
    "Heat a few quarts of the whey to about 175°F.",
    "Dip the curds in the hot whey (in a slotted spoon or ladle) until their center reaches about 135°F and they turn shiny and stretchy. Wear gloves.",
    "Stretch and fold the cheese gently, dipping it back in the hot whey whenever it stiffens.",
    "Sprinkle in the cheese salt as you fold.",
    "In the final folds, work in 1/2 to 1 fl oz bourbon a little at a time. Stop if the cheese gets very wet or starts losing cohesion.",
    "Shape into 2 or 3 smooth balls, tucking the seams underneath.",
    "## 5. Cold bourbon soak",
    "Chill the balls in ice water 5 to 10 minutes so they hold their shape.",
    "Mix the remaining bourbon with 1/2 cup cooled whey.",
    "Put the cheese and the bourbon whey in a sealed container and refrigerate 4 to 12 hours, turning now and then.",
  ],
  tips: [
    "Keep it at 40°F or below and eat within 2 to 3 days. Bourbon doesn't make fresh cheese shelf-stable.",
    "If the curd never firms up, the milk was probably ultra-pasteurized. Look for milk labeled just 'pasteurized'; local dairy milk often works best.",
    "Mozzarella doesn't hold much alcohol; it's best for a subtle bourbon flavor. Burrata (a mozzarella shell filled with cream and shredded cheese) or mascarpone can carry much more.",
    "Great on a caprese plate with tomato, basil and a drizzle of maple-bourbon topping or balsamic.",
  ],
});

/* Bourbon Barrel Gouda: experimental washed-curd Gouda with Evan Williams 1783, from Jay's PDF formula.
   Versions: the full 2-gallon batch, three 1-lb trial wheels (mild, balanced, bold) and an uninfused control. */
(function () {
  const make = (gal, milkB, curdB, rindB) => {
    const k = gal / 2, total = milkB + curdB + rindB;
    const bourbon = total ? [
      ...(milkB ? [{ q: milkB, unit: "fl oz", item: "Evan Williams 1783 bourbon", note: "into the milk, before the rennet" }] : []),
      { q: curdB, unit: "fl oz", item: "Evan Williams 1783 bourbon", note: "for the curds" },
      { q: rindB, unit: "fl oz", item: "Evan Williams 1783 bourbon", note: "budget for light rind washes" },
    ] : [{ unit: "", item: "No bourbon (this is the control wheel to compare against)" }];
    return {
      ingredients: [
        { group: "Cheese", items: [
          { q: gal, unit: "gal", item: "whole pasteurized milk", note: "not ultra-pasteurized" },
          { q: 0.25 * k, unit: "tsp", item: "mesophilic culture", note: "such as MA4001, or the maker's dose for this much milk" },
          { q: 0.5 * k, unit: "tsp", item: "calcium chloride solution", note: "diluted in a little cool non-chlorinated water" },
          { q: 0.5 * k, unit: "tsp", item: "single-strength liquid rennet" },
          { q: 4 * k, unit: "tbsp", item: "cool non-chlorinated water", note: "for the rennet" },
          { unit: "", item: "Hot non-chlorinated water", note: "for washing the curds" },
          { unit: "", item: "Annatto", note: "optional, about " + (k >= 1 ? "2 drops" : "1 drop") + " for color" },
        ]},
        { group: "Evan Williams 1783 bourbon", items: bourbon },
        { group: "Brine", items: [
          { unit: "", item: "20% cheese brine", note: "salt by weight in water, with calcium and acidity set per a validated Gouda recipe" },
          { unit: "", item: "Non-iodized cheese salt" },
        ]},
        { group: "Equipment", items: [
          { unit: "", item: "Stainless pot, thermometer, curd knife, ladle" },
          { unit: "", item: k >= 1 ? "About 6-inch cheese mold and follower, cheesecloth" : "Small cheese mold (about 4 to 5 inches) and follower, cheesecloth" },
          { unit: "", item: "Cheese press (up to 40 lb)" },
          { unit: "", item: "Calibrated pH meter" },
          { unit: "", item: "Aging space holding 50 to 54°F (wine fridge or cheese cave), vacuum sealer" },
        ]},
      ],
      steps: [
        "## 1. Prepare the milk",
        "Heat the milk to 90°F. Stir in the diluted calcium chloride.",
        "Sprinkle the culture over the surface, let it rehydrate 2 minutes, stir it in and ripen 30 minutes at 90°F.",
        milkB ? "Stir in " + milkB + " fl oz bourbon just before the rennet." : "No bourbon goes into the milk for this wheel.",
        "## 2. Form the curds",
        "Dilute the rennet in the cool water, stir it in for 30 seconds, then leave it undisturbed 40 to 60 minutes, until you get a clean break.",
        "Cut the curd into 3/8-inch cubes. Rest 5 minutes, then stir gently 15 minutes.",
        "## 3. Wash the curds",
        "Remove about one-third of the whey. Gradually add hot water until the curds reach 100 to 102°F.",
        "Stir gently 30 minutes. Washing lowers the lactose and keeps the flavor mild and sweet.",
        "## 4. Infuse the curds",
        total ? "Drain the whey, keeping the curds warm. Gradually add " + curdB + " fl oz bourbon, turning the curds gently to spread it. Give it about 10 minutes of contact, then drain off any excess liquid."
              : "Drain the whey, keeping the curds warm, and let them rest about 10 minutes, the same as the infused wheels.",
        "Pack the curds into the cheesecloth-lined mold.",
        "## 5. Press",
        "Press at 10 lb for 30 minutes. Flip and redress the cloth.",
        "Press at 20 lb for 1 hour. Flip and redress.",
        "Press at 30 lb for 2 hours. Flip and redress.",
        "Press at 40 lb for 8 to 12 hours.",
        "Check the pH before brining; only continue if acidification matches your validated Gouda recipe.",
        "## 6. Brine",
        k >= 1 ? "Float the wheel in the 20% brine 6 to 8 hours, flipping halfway. Adjust for the wheel's actual thickness and weight."
               : "Float the wheel in the 20% brine; a 1-lb wheel needs less time than the full batch, about 3 to 4 hours, flipping halfway. Adjust for its actual thickness and weight.",
        "## 7. Bourbon rind washes",
        total ? "Dry the wheel in the aging space. Over several days, use up to " + rindB + " fl oz bourbon for light surface washes, letting it dry between each. Don't force it all in and never leave liquid pooled on the cheese."
              : "Dry the wheel in the aging space over the same few days, without any washes.",
        "Vacuum seal only once the surface is fully dry.",
        "## 8. Age",
        "Age at 50 to 54°F, flipping weekly, only if the cheese met the acidification and safety checks. Taste at 60 to 90 days.",
      ],
    };
  };
  const V = [
    ["full", "Full batch", "2 gal, 6 fl oz", 2, 1, 2, 3, null],
    ["mild", "Trial A: Mild", "1 lb wheel, 1 fl oz", 1, 0, 0.5, 0.5, "Bourbon Barrel Gouda (Trial A: Mild)"],
    ["balanced", "Trial B: Balanced", "1 lb wheel, 2 fl oz", 1, 0.25, 1, 0.75, "Bourbon Barrel Gouda (Trial B: Balanced)"],
    ["bold", "Trial C: Bold", "1 lb wheel, 3 fl oz", 1, 0.5, 1.5, 1, "Bourbon Barrel Gouda (Trial C: Bold)"],
    ["control", "Control", "1 lb wheel, no bourbon", 1, 0, 0, 0, "Gouda Control Wheel (No Bourbon)"],
  ];
  RECIPES.push({
    id: "bourbon-barrel-gouda", name: "Evan Williams 1783 Bourbon Barrel Gouda", img: "img/bourbon-barrel-gouda.svg", category: "Sides",
    family: "bourbon-cheese",
    source: "Saved recipe (experimental formula, not yet kitchen-tested)",
    blurb: "A young, buttery washed-curd Gouda with 1783 bourbon in the milk, the curds and the rind, aged 60 to 90 days.",
    about: "A mild, semi-firm Gouda whose nutty, buttery flavor is meant to go with bourbon's caramel, vanilla and toasted oak. The bourbon goes in at three points: a little in the milk, more on the warm curds, and the rest as light rind washes before aging. Pick the full 2-gallon batch, or the 1-lb trial wheels to find how much bourbon the cheese can take (always make the control alongside).",
    note: "Experimental formula, not validated or kitchen-tested. Bourbon may interfere with the culture, rennet, curd bonding and acidification. Use a validated Gouda recipe as your control, monitor pH with a calibrated meter, and don't age a batch whose acidification failed or is uncertain. Alcohol does not preserve the cheese.",
    prep: 60, cook: 180, chill: 86400, chillLabel: "Press, brine and age (at least)", servings: 16, yields: "about 2 lb (full batch) or 1 lb (trial wheel)",
    scale: false,
    versionTitle: "Choose your batch", versionDefault: "full",
    ingredients: [], steps: [],
    versions: V.map(([key, label, short, gal, m, c, r, name]) => Object.assign({ key, label, short }, name ? { name } : {}, make(gal, m, c, r))),
    tips: [
      "How it changes with age: 30 days mild, milky and buttery; 60 days creamy, nutty and balanced; 90 days fuller and firmer; 180 days pronounced nutty and caramel notes; 365 days complex, firm and intense.",
      "Trial wheels: A (mild) 0 milk / 0.5 curds / 0.5 rind; B (balanced) 0.25 / 1.0 / 0.75; C (bold) 0.5 / 1.5 / 1.0 fl oz. Make each from its own 1-gallon batch, plus an uninfused control.",
      "Flavor ideas to try later (untested): maple bourbon, applewood-smoked bourbon, bourbon vanilla, bourbon black pepper, bourbon honey, bourbon pecan, bourbon espresso rind.",
      "The bourbon you add isn't what stays: a lot leaves with the whey, washing, pressing and evaporation. The finished alcohol content can't be worked out without testing.",
      "The size buttons scale the full batch; for a different wheel size, the trial batches are already sized for 1 gallon.",
    ],
  });
})();
