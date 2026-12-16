# Recipes

Simple recipe pages: a picture, check-off ingredients with a servings dial, numbered steps you tap as you finish them, and a "keep screen on" button for cooking. Linked from [Harbor](https://harborapps.github.io/Harbor/).

Live at `https://harborapps.github.io/Recipes/` once GitHub Pages is on (**Settings → Pages → Deploy from a branch → `main` / root**).

## Add a recipe from your phone

Open `add.html` (bookmark it). The first time, it asks for a GitHub fine-grained token for this repo only, with **Contents: Read and write**; the token stays in that browser. Fill in the form (ingredients one per line, amount first; steps one per line), check the preview and save. The form commits the recipe to `submitted.js` and the photo to `img/`, and the site updates once GitHub Pages rebuilds (a minute or two). Recipes added this way can be edited or removed from the same page. Once the token is saved, an "Add a recipe" link also shows at the bottom of the home page on that device.

## Add a recipe in code

1. Put a picture in `img/` (`.svg`, `.jpg` or `.png`, about 4:3).
2. Open `recipes.js` (or one of the `more-*.js` files: sauces, mains, sweets, drinks), copy an existing entry, give it a new `id`, and fill in the fields (the comment at the top explains each one).
3. For a pie or cheesecake, add a `crust` field to offer the crusts in `crusts.js` (pecans are an optional toggle on every crust).
4. Commit. It shows up on the home page automatically, and its own page is `recipe.html?id=<id>`.

Optional fields: `source` (credit line under the description) and `family` (links recipes together under "More like this").
