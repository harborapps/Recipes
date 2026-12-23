/* Crusts you can pick on a recipe page. A recipe opts in with a `crust` field (see recipes.js), puts
   { crust: true } in its ingredients where the crust list goes, and "{{crust}}" in its steps where the crust steps go.

   Each crust:
     name, short (one line under the button), hasTop (makes a separate solid top, for pies)
     items:   ingredient lines (same shape as recipes.js)
     pecans:  { q, unit, g, where }  amount of nuts used when nuts are picked for the crust (any kind)
     noNutBoost: [itemIndex, extra, note]  more crumbs when no nuts are picked (only for recipes with crust.noNutBoost)
     make:    steps to make and shape it; "{pan}" becomes the recipe's pan
     finish:  { cheesecake: [...], pie: [...], standalone: [...] }  steps that depend on what it's for

   A step can be a plain string, or { t: "...", when: "pecans" | "noPecans" }, or { t: "...", tp: "..." } where tp
   is the wording used when pecans are on. Ingredient lines can carry when: "pecans" too. */
const CRUSTS = {
  "nutella-biscoff": {
    noNutBoost: [0, 45, "about 26 cookies plus 45 g more (about 6 cookies), since there are no nuts"],
    name: "Nutella Biscoff", short: "Chocolate-hazelnut, no butter. Experimental ratio.",
    items: [
      { q: 200, unit: "g", item: "Lotus Biscoff cookies", note: "about 26 cookies, crushed very fine" },
      { q: 0.33, unit: "cup", item: "Nutella", note: "100 g, plus a little extra in case it's crumbly" },
      { q: 0.125, unit: "tsp", item: "salt" },
      { q: 0.25, unit: "tsp", item: "cinnamon", note: "optional" },
    ],
    pecans: { q: 0.25, unit: "cup", g: 25 },
    make: [
      "Crush the Biscoff cookies into very fine crumbs (a food processor, or a zip bag and a rolling pin).",
      { when: "pecans", t: "Chop the toasted crust pecans fine, but don't grind them to a paste; that releases their oil." },
      { t: "Microwave the Nutella 15 to 20 seconds to soften it. Mix it with the crumbs, salt and cinnamon (if using) until evenly combined.",
        tp: "Microwave the Nutella 15 to 20 seconds to soften it. Mix it with the crumbs, pecans, salt and cinnamon (if using) until evenly combined." },
      { t: "Squeeze a little between your fingers. It should hold together without being too sticky. If it's crumbly, add more Nutella 1 teaspoon at a time.",
        tp: "Squeeze a little between your fingers. It should hold together without being too sticky. The pecans add bulk, so it will likely need 1 to 2 extra tsp of Nutella; add it 1 teaspoon at a time." },
      "Press it evenly into {pan}, about 1/8 to 3/16 inch thick.",
    ],
    finish: {
      cheesecake: ["Refrigerate 2 hours (or freeze 20 to 30 minutes) while you make the filling. Don't bake it."],
      pie: ["Bake at 325°F for just 6 to 8 minutes, until lightly toasted. Don't go longer; Nutella's sugar can turn it hard. Cool completely."],
      standalone: [
        "## Finish it (pick one)",
        "No-bake (best for cheesecake): refrigerate 2 hours. It sets firm and slightly chewy.",
        "Lightly baked (best for the Bourbon Apple Pie): bake at 325°F for just 6 to 8 minutes for a slightly toasted, firmer crust. Don't go longer. Cool completely before filling.",
        "In a hurry: freeze 20 to 30 minutes, until firm enough to fill right away.",
      ],
    },
  },

  "biscoff": {
    noNutBoost: [0, 45, "plus 45 g more since there are no nuts; keep 30 to 50 g extra on hand in case it's greasy"],
    name: "Original Biscoff", short: "Browned butter, no Nutella. The first version; can turn greasy.",
    items: [
      { q: 200, unit: "g", item: "Lotus Biscoff cookies", note: "finely crushed; keep 30 to 50 g more on hand in case it's greasy" },
      { q: 6, unit: "tbsp", item: "unsalted butter (85 g)", note: "browned" },
      { q: 0.25, unit: "tsp", item: "fine salt" },
    ],
    pecans: { q: 0.5, unit: "cup", g: 55 },
    make: [
      "Brown the butter in a small pan over medium-low heat until it smells nutty and the bits on the bottom turn amber. Pour it into a bowl right away so it doesn't burn.",
      { when: "pecans", t: "Chop the toasted crust pecans fine." },
      { t: "Mix the crushed cookies and salt with the browned butter. Press firmly into {pan}.",
        tp: "Mix the crushed cookies, pecans and salt with the browned butter. Press firmly into {pan}." },
    ],
    finish: {
      cheesecake: ["Bake at 325°F for 10 to 12 minutes (aim for 10). If it looks greasy, don't keep baking it; more time won't dry out the fat. Cool, blot any pooled butter with paper towel and chill 30 to 45 minutes. If it's still soggy, mix in 30 g more crushed cookies (up to 20 g more if needed), press again and chill."],
      pie: ["Bake at 325°F for 10 to 12 minutes (aim for 10). If it looks greasy, blot any pooled butter with paper towel once it cools. Cool completely."],
    },
  },

  "graham": {
    noNutBoost: [0, 0.25, "about 12 full sheets; a little extra since there are no nuts"],
    name: "Graham cracker", short: "The classic. Reliable and simple.",
    items: [
      { q: 1.5, unit: "cup", item: "graham cracker crumbs", note: "about 10 full sheets (150 g)" },
      { q: 0.25, unit: "cup", item: "granulated sugar" },
      { q: 6, unit: "tbsp", item: "unsalted butter", note: "melted" },
      { unit: "", item: "Pinch of salt" },
    ],
    pecans: { q: 0.25, unit: "cup", g: 25 },
    make: [
      { when: "pecans", t: "Chop the toasted crust pecans fine." },
      { t: "Mix the graham crumbs, sugar and salt, then stir in the melted butter until it looks like wet sand.",
        tp: "Mix the graham crumbs, pecans, sugar and salt, then stir in the melted butter until it looks like wet sand." },
      "Press firmly into {pan}. The bottom of a flat measuring cup helps pack it evenly.",
    ],
    finish: {
      cheesecake: ["Bake at 325°F for 10 minutes, until fragrant and slightly darker. Cool completely before filling."],
      pie: ["Bake at 325°F for 10 minutes, until fragrant and slightly darker. Cool completely."],
    },
  },

  "salted-caramel-cookie": {
    name: "Salted-caramel cookie", short: "Chewy cookie dough crust plus a solid cookie top.", hasTop: true,
    items: [
      { q: 300, unit: "g", item: "all-purpose flour" },
      { q: 10, unit: "tbsp", item: "unsalted butter (142 g)" },
      { q: 140, unit: "g", item: "dark brown sugar" },
      { q: 25, unit: "g", item: "granulated sugar" },
      { q: 2, unit: "", item: "egg yolks" },
      { q: 0.25, unit: "cup", item: "thick salted caramel dessert sauce" },
      { q: 4, unit: "tsp", item: "cornstarch" },
      { q: 2, unit: "tsp", item: "vanilla extract" },
      { q: 0.5, unit: "tsp", item: "fine salt", note: "no baking soda or powder" },
    ],
    pecans: { q: 0.25, unit: "cup", g: 25, where: "bottom crust only" },
    make: [
      "Melt the butter and let it cool until warm, not hot. Mix in the brown sugar, granulated sugar and caramel sauce.",
      "Mix in the egg yolks and vanilla. In another bowl, combine the flour, cornstarch and salt, then fold it into the wet mix just until it comes together.",
      { t: "Chill the dough 45 minutes. Split it about 60% for the bottom and 40% for the top.",
        tp: "Chill the dough 45 minutes. Split it about 60% for the bottom and 40% for the top. Chop the toasted pecans fine and knead them into the bottom portion only, so the top rolls out smooth." },
      "Roll both to about 3/16 inch thick. Line {pan} with the bottom dough. Roll the top flat on parchment and cut it to the size of the pie.",
      "Chill or freeze both 15 to 20 minutes. Heat the oven to 325°F.",
    ],
    finish: {
      pie: [
        "Blind-bake the bottom with parchment and pie weights for 18 to 22 minutes. Remove the weights and bake 8 to 12 minutes more, until dry, set and golden.",
        "Bake the flat top on its own at 325°F, checking from about 8 minutes. A 3/16-inch cookie top can turn hard fast; pull it as soon as the edges set. Cool fully on the sheet before moving it, as it's fragile.",
      ],
    },
  },

  "caramel-apple-cookie": {
    name: "Caramel apple cookie", short: "Cookie dough with caramel chips and dried apple, plus a solid top.", hasTop: true,
    items: [
      { q: 300, unit: "g", item: "all-purpose flour", note: "about 2 1/2 cups" },
      { q: 4, unit: "tsp", item: "cornstarch" },
      { q: 0.5, unit: "tsp", item: "ground cinnamon" },
      { q: 0.5, unit: "tsp", item: "fine salt" },
      { q: 10, unit: "tbsp", item: "unsalted butter (142 g)", note: "softened" },
      { q: 110, unit: "g", item: "light brown sugar", note: "about 1/2 cup plus 1 tbsp" },
      { q: 25, unit: "g", item: "granulated sugar", note: "2 tbsp" },
      { q: 2, unit: "", item: "large egg yolks" },
      { q: 2, unit: "tsp", item: "vanilla extract" },
      { q: 0.25, unit: "cup", item: "thick salted caramel sauce" },
      { q: 0.25, unit: "cup", item: "caramel baking chips", note: "finely chopped; bottom crust only" },
      { q: 0.25, unit: "cup", item: "dried apples", note: "finely minced; bottom crust only" },
    ],
    pecans: { q: 0.25, unit: "cup", g: 25, where: "bottom crust only" },
    make: [
      "Whisk the flour, cornstarch, cinnamon and salt in a bowl.",
      "Beat the softened butter with both sugars for 60 to 90 seconds, just until creamy. Don't whip it fluffy.",
      "Mix in the egg yolks, vanilla and caramel sauce. Add the flour mixture and mix just until a dough forms. Don't overwork it.",
      { t: "Split the dough about 60% for the bottom and 40% for the top. Fold the caramel chips and dried apple into the bottom portion only, so the top rolls out smooth.",
        tp: "Split the dough about 60% for the bottom and 40% for the top. Chop the toasted pecans fine, then fold them, the caramel chips and the dried apple into the bottom portion only, so the top rolls out smooth." },
      "Flatten each into a disk, wrap and refrigerate at least 1 hour (overnight is fine). If chilled overnight, let it sit 30 to 45 minutes until it bends. Don't microwave it or add liquid.",
      "Roll the bottom between parchment to 3/16 inch. Fit it into {pan}, press into the corners, trim and refrigerate 20 to 30 minutes.",
      "Roll the top on parchment to 3/16 inch, cut to size and chill 15 to 20 minutes. Heat the oven to 325°F.",
    ],
    finish: {
      pie: [
        "Bottom: blind-bake with parchment and pie weights about 18 to 20 minutes, then remove the weights and bake 10 to 15 minutes more, until dry and golden (an estimate, not yet confirmed). Cool completely.",
        "Top: bake a small test piece first and check from 7 to 8 minutes. Pull it as soon as the edges set; it firms up a lot as it cools. A full top went hard after 12 minutes.",
      ],
    },
  },
};
