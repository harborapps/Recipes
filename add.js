/* add.html: write a recipe straight into the repo through the GitHub API.
   Recipes added here live in submitted.js (the JSON between the BEGIN/END markers), pictures in img/.
   The GitHub token is kept only in this browser (localStorage). */
(() => {
  const REPO = "harborapps/Recipes", BRANCH = "main", FILE = "submitted.js";
  const TOK_KEY = "recipes:ghToken";
  const ORDER = ["Dinner", "Game day", "Wild game", "Sides", "Soups & salads", "Breakfast", "Dessert", "Sauces & dips", "Drinks", "Pickling & canning"];
  const $ = id => document.getElementById(id);
  const tok = () => { try { return localStorage.getItem(TOK_KEY) || ""; } catch (e) { return ""; } };

  /* ---------- GitHub ---------- */
  async function gh(path, opt = {}) {
    const r = await fetch("https://api.github.com/repos/" + REPO + path, {
      ...opt, headers: { Authorization: "Bearer " + tok(), Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", ...(opt.body ? { "Content-Type": "application/json" } : {}) },
      body: opt.body ? JSON.stringify(opt.body) : undefined, cache: "no-store" });
    if (r.status === 401) throw new Error("GitHub didn't accept the token. It may have expired: forget it below and add a new one.");
    if (r.status === 403 || r.status === 404) throw new Error("The token can't write to " + REPO + ". Give it access to the Recipes repo with Contents: Read and write.");
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(j.message || "GitHub error " + r.status); e.status = r.status; throw e; }
    return j;
  }
  const b64 = s => { const b = new TextEncoder().encode(s); let t = ""; for (let i = 0; i < b.length; i += 0x8000) t += String.fromCharCode(...b.subarray(i, i + 0x8000)); return btoa(t); };
  const unb64 = s => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g, "")), c => c.charCodeAt(0)));

  const HEAD = "/* Recipes added from add.html. The form rewrites the JSON between the markers; hand edits must stay valid JSON. */\n";
  const toFile = list => HEAD + "RECIPES.push(...(/*BEGIN*/" + JSON.stringify(list, null, 1) + "/*END*/));\n";
  const fromFile = txt => { const m = txt.match(/\/\*BEGIN\*\/([\s\S]*)\/\*END\*\//); return m ? JSON.parse(m[1]) : []; };

  async function readSubmitted() {
    try { return fromFile(unb64((await gh("/contents/" + FILE + "?ref=" + BRANCH)).content)); }
    catch (e) { if (e.status === 404) return []; throw e; }
  }

  /* One commit with every change: { path: text | {base64} | null (delete) } */
  async function commit(files, message) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const ref = await gh("/git/ref/heads/" + BRANCH);
      const parent = await gh("/git/commits/" + ref.object.sha);
      const tree = [];
      for (const [path, v] of Object.entries(files)) {
        if (v === null) { tree.push({ path, mode: "100644", type: "blob", sha: null }); continue; }
        const blob = await gh("/git/blobs", { method: "POST", body: typeof v === "string" ? { content: v, encoding: "utf-8" } : { content: v.base64, encoding: "base64" } });
        tree.push({ path, mode: "100644", type: "blob", sha: blob.sha });
      }
      const t = await gh("/git/trees", { method: "POST", body: { base_tree: parent.tree.sha, tree } });
      const c = await gh("/git/commits", { method: "POST", body: { message, tree: t.sha, parents: [ref.object.sha] } });
      try { await gh("/git/refs/heads/" + BRANCH, { method: "PATCH", body: { sha: c.sha } }); return; }
      catch (e) { if (e.status !== 422 || attempt) throw e; } // someone pushed meanwhile: rebuild on the new tip once
    }
  }

  /* ---------- parsing ---------- */
  const FR = { "½": .5, "⅓": 1 / 3, "⅔": 2 / 3, "¼": .25, "¾": .75, "⅛": .125, "⅜": .375, "⅝": .625, "⅞": .875 };
  const UNITS = [
    [/^(cups?|c)\b\.?/i, "cup"], [/^(tablespoons?|tbsps?|tbs|tbl|T)\b\.?/, "tbsp"], [/^(tablespoons?|tbsps?|tbs)\b\.?/i, "tbsp"],
    [/^(teaspoons?|tsps?|t)\b\.?/, "tsp"], [/^(teaspoons?|tsps?)\b\.?/i, "tsp"],
    [/^(fl\.?\s*oz|fluid\s+ounces?)\b\.?/i, "fl oz"], [/^(pounds?|lbs?)\b\.?/i, "lb"], [/^(ounces?|oz)\b\.?/i, "oz"],
    [/^(grams?|g)\b\.?/i, "g"], [/^(kilograms?|kg)\b\.?/i, "kg"], [/^(milliliters?|millilitres?|ml)\b\.?/i, "ml"], [/^(liters?|litres?|l)\b\.?/i, "l"],
  ];
  const num = s => {
    s = s.trim();
    if (FR[s] != null) return FR[s];
    let m = s.match(/^(\d+)\s+([½⅓⅔¼¾⅛⅜⅝⅞])$/); if (m) return +m[1] + FR[m[2]];
    m = s.match(/^(\d+)\s+(\d+)\/(\d+)$/); if (m) return +m[1] + m[2] / m[3];
    m = s.match(/^(\d+)\/(\d+)$/); if (m) return m[1] / m[2];
    return +s;
  };
  const AMT = "(?:\\d+\\s+\\d+\\/\\d+|\\d+\\/\\d+|\\d+\\s*[½⅓⅔¼¾⅛⅜⅝⅞]|\\d*\\.?\\d+|[½⅓⅔¼¾⅛⅜⅝⅞])";
  const AMT_RE = new RegExp("^(" + AMT + ")(?:\\s*(?:-|–|to)\\s*(" + AMT + "))?\\s*");
  const round = n => Math.round(n * 1000) / 1000;

  function parseIngredient(line) {
    let s = line.replace(/^[-•*]\s*/, "").trim(), note;
    const comma = s.indexOf(",");
    if (comma > 0) { note = s.slice(comma + 1).trim(); s = s.slice(0, comma).trim(); }
    const m = s.match(AMT_RE);
    if (!m) return { unit: "", item: s, ...(note ? { note } : {}) };
    const q = round(num(m[1].replace(/(\d)([½⅓⅔¼¾⅛⅜⅝⅞])/, "$1 $2")));
    if (m[2]) note = ["up to " + m[2].trim(), note].filter(Boolean).join("; ");
    s = s.slice(m[0].length);
    let unit = "";
    for (const [re, u] of UNITS) { const u2 = s.match(re); if (u2) { unit = u; s = s.slice(u2[0].length).replace(/^\s*of\s+/i, "").trim(); break; } }
    return { q, unit, item: s || "(item)", ...(note ? { note } : {}) };
  }
  const lines = id => $(id).value.split("\n").map(x => x.trim()).filter(Boolean);
  const isHead = l => /:$/.test(l) && l.length < 60;

  function ingredients() {
    const groups = []; let g = null;
    for (const l of lines("ing")) {
      if (isHead(l)) { g = { group: l.slice(0, -1).trim(), items: [] }; groups.push(g); continue; }
      if (!g) { g = { group: "", items: [] }; groups.push(g); }
      g.items.push(parseIngredient(l));
    }
    return groups.filter(x => x.items.length);
  }
  const steps = () => lines("steps").map(l => l.replace(/^(\d+[.)]|step\s*\d+[:.)]?)\s*/i, "")).map(l => isHead(l) ? "## " + l.slice(0, -1) : l);
  const slug = s => s.toLowerCase().replace(/['’]/g, "").normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "recipe";

  /* ---------- page ---------- */
  let submitted = [], editing = null, photo = null; // photo: { base64, url }
  const builtinIds = new Set(RECIPES.map(r => r.id));
  const cats = [...new Set([...ORDER, ...RECIPES.map(r => r.category)])];

  function fillCats(sel) {
    $("cat").innerHTML = "";
    for (const c of [...cats, "New category…"]) $("cat").append(new Option(c, c));
    $("cat").value = sel && cats.includes(sel) ? sel : (sel ? "New category…" : "Dinner");
    $("newCatL").hidden = $("cat").value !== "New category…"; if (sel && !cats.includes(sel)) $("newCat").value = sel;
  }

  function build() {
    const name = $("name").value.trim();
    const cat = $("cat").value === "New category…" ? $("newCat").value.trim() : $("cat").value;
    const r = { id: editing ? editing.id : null, name, img: editing ? editing.img : "icon.svg", category: cat || "Dinner",
      blurb: $("blurb").value.trim(), about: $("about").value.trim(),
      prep: +$("prep").value || 0, cook: +$("cook").value || 0, servings: Math.max(1, +$("servings").value || 1),
      ingredients: ingredients(), steps: steps() };
    if (+$("chill").value) r.chill = +$("chill").value;
    for (const k of ["yields", "note", "source"]) if ($(k).value.trim()) r[k] = $(k).value.trim();
    const tips = lines("tips"); if (tips.length) r.tips = tips;
    if ($("noscale").checked) r.scale = false;
    if (!r.blurb) r.blurb = r.about.split(/(?<=\.)\s/)[0] || name;
    if (!r.about) r.about = r.blurb;
    return r;
  }

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmtQ = q => { if (q == null) return ""; const w = Math.floor(q), f = q - w; const F = [[.125, "⅛"], [.25, "¼"], [1 / 3, "⅓"], [.375, "⅜"], [.5, "½"], [.625, "⅝"], [2 / 3, "⅔"], [.75, "¾"], [.875, "⅞"]].find(([v]) => Math.abs(v - f) < .01); return f < .01 ? String(w) : F ? (w ? w + " " : "") + F[1] : String(round(q)); };
  function preview() {
    const r = build();
    const ing = r.ingredients.map(g => (g.group ? `<h3>${esc(g.group)}</h3>` : "") + "<ul>" + g.items.map(i => `<li><span class="amt">${esc([fmtQ(i.q), i.unit].filter(Boolean).join(" "))}</span> ${esc(i.item)}${i.note ? ` <i>(${esc(i.note)})</i>` : ""}</li>`).join("") + "</ul>").join("");
    let n = 0; const st = r.steps.map(s => s.startsWith("## ") ? `<h3>${esc(s.slice(3))}</h3>` : `<p style="margin:4px 0">${++n}. ${esc(s)}</p>`).join("");
    $("pv").innerHTML = r.name ? `<b>${esc(r.name)}</b> · ${esc(r.category)} · serves ${r.servings}<br><span class="hint">${esc(r.blurb)}</span>${ing ? "<h3>Ingredients</h3>" + ing : ""}${st ? "<h3>Steps</h3>" + st : ""}` : `<span class="hint">Start typing and the recipe appears here, the way the site will read it.</span>`;
  }

  function load(r) {
    editing = r; photo = null; $("photo").value = "";
    $("name").value = r ? r.name : ""; fillCats(r && r.category);
    for (const k of ["blurb", "about", "yields", "note", "source"]) $(k).value = r && r[k] || "";
    $("prep").value = r ? r.prep : 15; $("cook").value = r ? r.cook : 30; $("chill").value = r && r.chill || ""; $("servings").value = r ? r.servings : 4;
    $("noscale").checked = !!(r && r.scale === false);
    $("ing").value = r ? r.ingredients.map(g => (g.group ? g.group + ":\n" : "") + g.items.map(i => [fmtQ(i.q), i.unit, i.item].filter(Boolean).join(" ") + (i.note ? ", " + i.note : "")).join("\n")).join("\n") : "";
    $("steps").value = r ? r.steps.map(s => s.startsWith("## ") ? s.slice(3) + ":" : s).join("\n") : "";
    $("tips").value = r && r.tips ? r.tips.join("\n") : "";
    $("photoPv").hidden = !(r && r.img && r.img !== "icon.svg"); if (!$("photoPv").hidden) $("photoPv").src = r.img;
    $("del").hidden = !r; $("save").textContent = r ? "Save changes" : "Save recipe";
    preview();
  }

  async function refreshList(selectId) {
    submitted = await readSubmitted();
    $("pick").innerHTML = ""; $("pick").append(new Option("New recipe", ""));
    for (const r of submitted) $("pick").append(new Option("Edit: " + r.name, r.id));
    $("pick").value = selectId || "";
  }

  async function shrink(file) {
    const url = URL.createObjectURL(file);
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("That photo couldn't be read. Try a JPG or PNG.")); i.src = url; });
    const W = 1200, H = 900, s = Math.max(W / img.naturalWidth, H / img.naturalHeight); // fill 4:3, centre crop
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    c.getContext("2d").drawImage(img, (W - img.naturalWidth * s) / 2, (H - img.naturalHeight * s) / 2, img.naturalWidth * s, img.naturalHeight * s);
    URL.revokeObjectURL(url);
    const data = c.toDataURL("image/jpeg", .82);
    return { base64: data.split(",")[1], url: data };
  }

  const say = (t, err) => { const m = $("msg"); m.hidden = false; m.className = "msg" + (err ? " err" : ""); m.innerHTML = t; };
  const busy = b => { $("save").disabled = $("del").disabled = b; };

  async function save(e) {
    e.preventDefault();
    const r = build();
    if (!r.name) return say("Give the recipe a name.", true);
    if (!r.ingredients.length || !r.steps.length) return say("Add at least one ingredient and one step.", true);
    busy(true); say("Saving…");
    try {
      const list = await readSubmitted();
      if (!r.id) { let id = slug(r.name), n = 2; while (builtinIds.has(id) || list.some(x => x.id === id)) id = slug(r.name) + "-" + n++; r.id = id; }
      const files = {};
      if (photo) {
        const path = "img/" + r.id + ".jpg";
        files[path] = { base64: photo.base64 };
        r.img = path + "?v=" + Date.now().toString(36); // new name each time so phones don't show the old cached photo
      }
      const i = list.findIndex(x => x.id === r.id);
      if (i >= 0) list[i] = r; else list.push(r);
      files[FILE] = toFile(list);
      await commit(files, (i >= 0 ? "Update recipe: " : "Add recipe: ") + r.name);
      await refreshList(r.id); load(r);
      say(`Saved. <a href="recipe.html?id=${encodeURIComponent(r.id)}">${esc(r.name)}</a> will be live in a minute or two (GitHub Pages has to rebuild first).`);
    } catch (err) { say(esc(err.message || err), true); }
    finally { busy(false); }
  }

  async function remove() {
    if (!editing || !confirm(`Remove "${editing.name}" from the site? You can't undo this from here.`)) return;
    busy(true); say("Removing…");
    try {
      const list = (await readSubmitted()).filter(x => x.id !== editing.id);
      const files = { [FILE]: toFile(list) };
      const img = (editing.img || "").split("?")[0];
      if (img === "img/" + editing.id + ".jpg") files[img] = null;
      await commit(files, "Remove recipe: " + editing.name);
      const name = editing.name; await refreshList(""); load(null);
      say(esc(name) + " was removed. The site updates in a minute or two.");
    } catch (err) { say(esc(err.message || err), true); }
    finally { busy(false); }
  }

  /* ---------- wire up ---------- */
  async function start() {
    if (!tok()) { $("setup").hidden = false; $("form").hidden = true; return; }
    $("setup").hidden = true; $("form").hidden = false; load(null);
    try { await refreshList(""); } catch (err) { say(esc(err.message || err), true); }
  }
  $("saveTok").onclick = async () => {
    const t = $("tok").value.trim(), m = $("tokMsg"); m.hidden = false; m.className = "msg";
    if (!t) { m.textContent = "Paste the token first."; return; }
    try { localStorage.setItem(TOK_KEY, t); } catch (e) { m.className = "msg err"; m.textContent = "This browser won't save it (private mode?)."; return; }
    m.textContent = "Checking…";
    try { const r = await gh(""); if (!r.permissions || !r.permissions.push) throw new Error("The token can read but not write. Set Contents to Read and write."); $("tok").value = ""; start(); }
    catch (err) { localStorage.removeItem(TOK_KEY); m.className = "msg err"; m.textContent = err.message || String(err); }
  };
  $("forget").onclick = e => { e.preventDefault(); try { localStorage.removeItem(TOK_KEY); } catch (_) {} start(); };
  $("pick").onchange = () => { load(submitted.find(r => r.id === $("pick").value) || null); $("msg").hidden = true; };
  $("cat").onchange = () => { $("newCatL").hidden = $("cat").value !== "New category…"; preview(); };
  $("photo").onchange = async () => {
    const f = $("photo").files[0]; if (!f) return;
    try { photo = await shrink(f); $("photoPv").src = photo.url; $("photoPv").hidden = false; } catch (err) { photo = null; say(esc(err.message), true); }
  };
  $("form").addEventListener("input", preview);
  $("form").addEventListener("submit", save);
  $("del").onclick = remove;
  start();
})();
