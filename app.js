// ============================================================================
// Eco-Score Methodology: Non-Relative Smooth Decay Curve + EU PEF 3.1 Weights
// Hybrid Local (Poore & Nemecek 2018) + USDA Branded Foods + OFF v2 + Offline
// ============================================================================

const USDA_API_KEY = "nmdQPq8fhccrRPLGrRDfwznrTbbGpz9mmrz8BmGC";

const METRIC_CONFIG = {
  ghg: {
    label: "Carbon footprint",
    unit: "kg CO₂e",
    low: 3.0,
    high: 15.0,
    defaultWeight: 40
  },
  eutrophication: {
    label: "Eutrophication",
    unit: "g PO₄e",
    low: 5.0,
    high: 20.0,
    defaultWeight: 18
  },
  scarcity_water: {
    label: "Water scarcity",
    unit: "L eq",
    low: 6000.0,
    high: 22477.0,
    defaultWeight: 16
  },
  land_use: {
    label: "Land use",
    unit: "m²·yr",
    low: 4.0,
    high: 11.0,
    defaultWeight: 15
  },
  acidification: {
    label: "Acidification",
    unit: "g SO₂e",
    low: 15.0,
    high: 45.0,
    defaultWeight: 11
  }
};

// ─── Matching words (whole words only) ──────────────────────────────────
// "ham" must not match "graham" or "champagne", so text is split into words.
function toWords(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);
}

// "bean"/"beans", "dish"/"dishes" and "berry"/"berries" count as the same word
function sameWord(a, b) {
  if (a === b || a === b + "s" || b === a + "s" || a === b + "es" || b === a + "es") return true;
  if (a.endsWith("ies") && a.slice(0, -3) + "y" === b) return true;
  if (b.endsWith("ies") && b.slice(0, -3) + "y" === a) return true;
  return false;
}

// Does this list of words contain the whole phrase? e.g. "soy sauce" in "kikkoman soy sauce"
function hasPhrase(words, phrase) {
  const p = toWords(phrase);
  if (p.length === 0) return false;
  for (let i = 0; i + p.length <= words.length; i++) {
    if (p.every((w, j) => sameWord(words[i + j], w))) return true;
  }
  return false;
}

// ─── Which food a branded product counts as (category average) ─────────
// Checked from top to bottom; the first rule that matches wins.
// "not" lists stop wrong matches (turkey bacon is not pork, almond milk is not milk).
// target: null means "don't guess": the product is left without a category.
const CATEGORY_MAP = [
  // Meat alternatives first, so a plant-based burger is never scored as beef
  { match: ["plant based", "veggie", "vegan", "meatless", "meat free", "meat analogue"], target: null },

  { match: ["chicken", "turkey", "poultry"], target: "Chicken & Turkey" },
  { match: ["shrimp", "prawn", "lobster", "crab", "crayfish"], not: ["imitation crab"], target: "Shrimp & Prawns" },
  { match: ["salmon", "tuna", "cod", "fish", "tilapia", "trout", "seafood"], not: ["swedish fish"], target: "Farmed Fish" },
  { match: ["beef", "steak", "burger", "veal"], not: ["salmon steak", "tuna steak", "cauliflower steak"], target: "Beef (beef herd)" },
  { match: ["lamb", "mutton"], target: "Lamb & Mutton" },
  { match: ["pork", "bacon", "ham", "sausage"], target: "Pork" },

  // Grain foods before cheese and eggs: crackers, mac and cheese and egg noodles are mostly flour
  { match: ["cracker", "pretzel", "bagel", "bread", "pasta", "spaghetti", "macaroni", "noodle", "wheat", "flour"],
    not: ["rice noodle", "rice cracker", "almond flour", "coconut flour", "rice flour", "corn flour", "cassava flour", "chickpea flour"],
    target: "Bread, Pasta & Wheat" },
  { match: ["corn", "maize", "cornmeal", "polenta", "popcorn", "tortilla chips", "corn chips", "corn flakes"],
    not: ["candy corn", "corn syrup"], target: "Corn / Maize" },
  { match: ["potato", "fries", "chips", "crisps"],
    not: ["sweet potato", "chocolate chip", "tortilla", "pita", "kale", "banana"], target: "Potatoes" },
  { match: ["rice", "risotto"], target: "Rice" },
  { match: ["oat", "oatmeal", "granola", "muesli", "porridge"], not: ["oat milk", "oat drink"], target: "Oats" },

  { match: ["peanut", "groundnut"], target: "Peanuts" },
  { match: ["almond", "walnut", "cashew", "pistachio", "pecan", "hazelnut", "macadamia", "nuts", "nut butter"],
    not: ["almond milk", "almondmilk", "cashew milk", "almond drink", "hazelnut spread"], target: "Nuts" },
  { match: ["soy milk", "soymilk", "soya milk", "soy drink"], target: "Soy Milk" },
  { match: ["tofu", "tempeh", "edamame"], target: "Tofu" },
  { match: ["lentil", "chickpea", "hummus", "bean", "pulse", "legume"],
    not: ["green bean", "string bean", "coffee", "jelly", "vanilla", "cocoa", "soybean"], target: "Beans & Lentils" },

  { match: ["cheese", "cheddar", "mozzarella", "parmesan", "brie", "feta", "gouda"], target: "Cheese" },
  { match: ["egg"], not: ["egg free"], target: "Eggs" },
  // Plain milk only. Butter, cream and ice cream are concentrated, so they get no category.
  { match: ["milk"],
    not: ["almond", "oat", "coconut", "rice", "cashew", "soy", "soya", "plant", "condensed", "evaporated",
          "powder", "powdered", "milk chocolate"], target: "Milk (Cow's)" },
  { match: ["dark chocolate", "cocoa", "cacao", "chocolate"],
    not: ["milk chocolate", "white chocolate", "hot chocolate", "chocolate milk", "chocolate chip", "cookie", "spread"],
    target: "Dark Chocolate" },

  { match: ["tomato", "ketchup", "marinara", "salsa"], target: "Tomatoes" },
  { match: ["apple"], not: ["juice"], target: "Apples" },
  { match: ["banana"], not: ["juice"], target: "Bananas" },
  { match: ["berry", "strawberry", "blueberry", "raspberry", "grape"], not: ["juice", "jam", "jelly"], target: "Berries & Grapes" },
  { match: ["orange", "lemon", "lime", "citrus", "grapefruit", "mandarin", "clementine"], not: ["juice"], target: "Citrus Fruit" },
  { match: ["broccoli", "cauliflower", "cabbage", "kale", "brussels sprouts"], not: ["chips"], target: "Broccoli & Cabbage" },
  { match: ["carrot", "beet", "radish", "turnip", "parsnip"], not: ["beet sugar"], target: "Root Vegetables" },
  { match: ["onion", "leek", "shallot", "scallion"], not: ["onion rings"], target: "Onions & Leeks" },
  { match: ["coffee", "espresso"], not: ["creamer"], target: "Coffee" },

  { match: ["olive oil"], target: "Olive Oil" },
  { match: ["palm oil"], target: "Palm Oil" },
  { match: ["sunflower oil"], target: "Sunflower Oil" },
  { match: ["soybean oil"], target: "Soybean Oil" },
  { match: ["canola", "rapeseed oil", "vegetable oil"], target: "Rapeseed / Canola Oil" },
  { match: ["wine"], not: ["vinegar"], target: "Wine" },
  { match: ["beer"], target: "Barley (Beer)" }
];

// ─── Words that stop a food matching a search ───────────────────────────
// e.g. searching "almond milk" should not show cow's milk.
// A food still matches if the search contains one of its two-word keywords ("soy milk").
const FOOD_EXCLUDES = {
  "Milk (Cow's)": ["almond milk", "oat milk", "coconut milk", "rice milk", "cashew milk", "soy milk", "soya milk",
                   "plant milk", "milk chocolate", "condensed milk", "evaporated milk", "milk powder", "powdered milk"],
  "Soy Milk": ["almond milk", "oat milk", "coconut milk", "rice milk", "cashew milk", "cow milk", "whole milk",
               "skim milk", "dairy milk", "chocolate milk", "milk chocolate", "condensed milk", "evaporated milk"],
  "Dark Chocolate": ["milk chocolate", "white chocolate", "hot chocolate", "chocolate milk"],
  "Beef (beef herd)": ["veggie", "vegan", "plant based", "meatless", "turkey burger", "chicken burger",
                       "salmon steak", "tuna steak", "cauliflower steak", "mince pie"],
  "Beef (dairy herd)": ["veggie", "vegan", "plant based", "meatless", "turkey burger", "chicken burger",
                        "salmon steak", "tuna steak", "cauliflower steak", "mince pie"],
  "Pork": ["veggie", "vegan", "plant based", "turkey bacon", "turkey ham", "chicken sausage", "turkey sausage"],
  "Chicken & Turkey": ["veggie", "vegan", "plant based"],
  "Potatoes": ["sweet potato", "tortilla chip", "chocolate chip", "pita chip", "kale chip", "banana chip"],
  "Bread, Pasta & Wheat": ["rice noodle", "almond flour", "coconut flour", "rice flour", "corn flour",
                           "cassava flour", "chickpea flour", "oat flour"],
  "Beans & Lentils": ["green bean", "string bean", "coffee bean", "jelly bean", "vanilla bean", "cocoa bean"],
  "Eggs": ["egg noodle", "egg roll", "egg free"],
  "Cheese": ["mac and cheese", "macaroni"],
  "Citrus Fruit": ["juice"],
  "Apples": ["juice"],
  "Berries & Grapes": ["juice", "jam", "jelly"],
  "Bananas": ["banana bread"],
  "Other Vegetables": ["black pepper"],
  "Nuts": ["almond milk", "almondmilk", "cashew milk", "coconut"]
};

// Which foods match a search (used for the "Food categories" tab)
function categorySearch(query) {
  const words = toWords(query);

  // If the search contains a specific two-word keyword ("olive oil", "peanut butter"),
  // show only the foods that have it, not every food that shares one word ("oil").
  const specific = foodData.filter((food) =>
    (food.keywords || []).concat(food.name).some((t) => toWords(t).length >= 2 && hasPhrase(words, t))
  );
  if (specific.length > 0) return specific;

  return foodData.filter((food) => {
    const terms = [food.name].concat(food.keywords || []);
    if (!terms.some((t) => hasPhrase(words, t))) return false;

    // A two-word keyword in the search ("soy milk") always counts
    const strong = terms.some((t) => toWords(t).length >= 2 && hasPhrase(words, t));
    if (strong) return true;

    const excludes = FOOD_EXCLUDES[food.name] || [];
    return !excludes.some((e) => hasPhrase(words, e));
  });
}

// Which data.js food each Open Food Facts ingredient counts as.
// Keys are OFF ingredient ids; values are names exactly as they appear in data.js.
// These are judgement calls - list them on the About page.
const INGREDIENT_MAP = {
  "en:water":                     "ZERO",          // counted as no impact
  "en:flour":                     "Bread, Pasta & Wheat",
  "en:wheat-flour":               "Bread, Pasta & Wheat",
  "en:sugar":                     "Cane Sugar",
  "en:cane-sugar":                "Cane Sugar",
  "en:beet-sugar":                "Beet Sugar",
  "en:palm":                      "Palm Oil",
  "en:palm-oil":                  "Palm Oil",
  "en:canola-oil":                "Rapeseed / Canola Oil",
  "en:rapeseed-oil":              "Rapeseed / Canola Oil",
  "en:sunflower-oil":             "Sunflower Oil",
  "en:soybean-oil":               "Soybean Oil",
  "en:olive-oil":                 "Olive Oil",
  "en:cocoa":                     "Dark Chocolate",
  "en:high-fructose-corn-syrup":  "Corn / Maize",
  "en:corn-syrup":                "Corn / Maize",
  "en:oat":                       "Oats",
  "en:oat-flakes":                "Oats",
  "en:rice":                      "Rice",
  "en:milk":                      "Milk (Cow's)",
  "en:skimmed-milk":              "Milk (Cow's)",
  "en:whole-milk":                "Milk (Cow's)",
  "en:peanuts":                   "Peanuts",
  "en:almonds":                   "Nuts",
  "en:tomato":                    "Tomatoes",
  "en:potato":                    "Potatoes",
  "en:egg":                       "Eggs",
  "en:beef":                      "Beef (beef herd)",
  "en:chicken":                   "Chicken & Turkey",
  "en:pork":                      "Pork",
  "en:cheese":                    "Cheese",

  // Added after testing (step 5)
  "en:cocoa-butter":              "Dark Chocolate",
  "en:cocoa-paste":               "Dark Chocolate",
  "en:cocoa-powder":              "Dark Chocolate",
  "en:cocoa-processed-with-alkali": "Dark Chocolate",
  "en:chocolate":                 "Dark Chocolate",
  "en:chocolate-chunk":           "Dark Chocolate",
  "en:semi-sweet-chocolate":      "Dark Chocolate",
  "en:almond":                    "Nuts",
  "en:almond-flour":              "Nuts",
  "en:pecan-nut":                 "Nuts",
  "en:hazelnut":                  "Nuts",
  "en:hazelnuts":                 "Nuts",
  "en:nut":                       "Nuts",
  "en:cashew-nut-paste":          "Nuts",
  "en:tapioca":                   "Cassava",
  "en:tapioca-flour":             "Cassava",
  "en:cassava-flour":             "Cassava",
  "en:chickpea-flour":            "Beans & Lentils",
  "en:rice-flour":                "Rice",
  "en:brown-rice-syrup":          "Rice",
  "en:whole-egg":                 "Eggs",
  "en:palm-kernel-oil":           "Palm Oil",
  "en:brown-sugar":               "Cane Sugar",
  "en:brown-cane-sugar":          "Cane Sugar",
  "en:icing-sugar":               "Cane Sugar",
  "en:invert-sugar":              "Cane Sugar",
  "en:dextrose":                  "Corn / Maize",
  "en:soluble-corn-fiber":        "Corn / Maize",

  // Added after testing milk and yogurt
  "en:filtered-water":            "ZERO",
  "en:grade-a-milk":              "Milk (Cow's)",
  "en:grade-a-nonfat-milk":       "Milk (Cow's)",
  "en:soured-milk":               "Milk (Cow's)",
  "en:soymilk":                   "Soy Milk"
};

// Ingredients used in tiny amounts (salt, raising agents, vitamins, flavourings,
// emulsifiers, E-number additives). They are left out of the recipe entirely,
// because Open Food Facts' estimate often gives them far too big a share.
// Judgement call - list it on the About page.
const MINOR_INGREDIENTS = new Set([
  "en:salt", "en:sea-salt", "en:raising-agent", "en:leavening",
  "en:reduced-iron", "en:thiamin", "en:thiamin-mononitrate", "en:folic-acid", "en:ribflavin",
  "en:natural-flavouring", "en:artificial-flavouring", "en:natural-and-artificial-flavouring",
  "en:natural-vanilla-flavouring", "en:vanilla", "en:vanilla-extract", "en:vanilla-pod",
  "en:soya-lecithin", "en:sunflower-lecithin", "en:emulsifier",
  "en:cinnamon", "en:microbial-culture",
  "en:cider-vinegar", "en:orange-zest",
  "en:mexican vanilla extract", "en:jasmine tea extract", "en:jasmine-tea-extract",
  // vitamins and enzymes added to milk and yogurt
  "en:vitamins", "en:vitamin-and-mineral-blend", "en:vitamin-b12",
  "en:retinyl-palmitate", "en:cholecalciferol", "en:ergocalciferol", "en:lactase"
]);

// Some E-numbers are used in LARGE amounts (sugar alcohols, fibres, glycerol,
// modified starches), so they are NOT treated as minor.
const BULK_E_NUMBERS = new Set([
  "en:e420", "en:e421", "en:e953", "en:e965", "en:e966", "en:e967", "en:e968",
  "en:e1200", "en:e422",
  "en:e1404", "en:e1410", "en:e1412", "en:e1414", "en:e1420", "en:e1422",
  "en:e1440", "en:e1442", "en:e1450"
]);

// Live yogurt cultures have many names, so we match parts of the name instead
const MINOR_NAME_PARTS = ["lactobacillus", "bifid", "streptococcus", "cultures"];

function isMinorIngredient(id) {
  if (MINOR_INGREDIENTS.has(id)) return true;
  if (MINOR_NAME_PARTS.some((part) => id.includes(part))) return true;

  // E-numbers look like "en:e500ii": "en:e" followed by a digit
  if (/^en:e[0-9]/.test(id)) {
    const base = id.replace(/i+$/, ""); // "en:e420ii" -> "en:e420"
    return !BULK_E_NUMBERS.has(base);   // minor, unless it's a bulk one
  }
  return false;
}

// ─── Ingredient-based impact (method of Clark et al. 2022, simplified) ───
const MIN_KNOWN_PERCENT = 80;
const unknownIngredients = {}; // tally of unrecognised ingredient ids, to improve INGREDIENT_MAP

function impactFromIngredients(ingredients) {
  if (!Array.isArray(ingredients) || ingredients.length === 0) return null;

  const metricKeys = Object.keys(METRIC_CONFIG);
  const totals = {};
  for (const key of metricKeys) totals[key] = 0;

  let knownPercent = 0;
  let allPercent = 0;
  let waterPercent = 0;
  const parts = [];

  // Top level only: nested ingredients are parts of their parent.
  for (const ing of ingredients) {
    const pct = ing.percent_estimate;
    const id = String(ing.id || "").toLowerCase(); // "en:Soymilk" and "en:soymilk" count as the same
    if (typeof pct !== "number" || pct <= 0) continue;
    if (isMinorIngredient(id)) continue; // tiny amounts: leave out
    allPercent += pct;

    const target = INGREDIENT_MAP[id];
    if (!target) {
      unknownIngredients[id] = (unknownIngredients[id] || 0) + 1;
      continue;
    }

    if (target === "ZERO") {
      knownPercent += pct;
      waterPercent += pct;
      parts.push({ text: ing.text, percent: pct, food: "no impact" });
      continue;
    }

    const food = foodData.find((f) => f.name === target);
    if (!food) continue;

    for (const key of metricKeys) {
      totals[key] += (pct / 100) * food[key];
    }
    knownPercent += pct;
    parts.push({ text: ing.text, percent: pct, food: food.name });
  }

  // Water has no impact, so it doesn't count towards the 80% rule.
  // Otherwise a drink that is 90% water would "pass" even if its one real
  // ingredient (e.g. soybeans) were unknown.
  const nonWater = allPercent - waterPercent;
  if (nonWater <= 0) return null; // nothing but water (or nothing at all)

  const knownNonWater = knownPercent - waterPercent;
  const knownShare = (knownNonWater / nonWater) * 100;
  if (knownShare < MIN_KNOWN_PERCENT) return null;

  // Assume the unknown leftovers are like the known non-water ingredients,
  // and turn the totals into "per kg of product".
  const scale = (100 * nonWater) / (knownNonWater * allPercent);
  for (const key of metricKeys) {
    totals[key] = totals[key] * scale;
  }

  totals.knownPercent = knownShare;
  totals.parts = parts;
  return totals;
}

const OFFLINE_US_BRANDS = [
  { name: "Horizon Organic Whole Milk", brand: "Horizon Organic", keywords: ["milk", "dairy", "horizon"] },
  { name: "Organic Valley 2% Milk", brand: "Organic Valley", keywords: ["milk", "dairy", "organic valley"] },
  { name: "Fairlife Ultra-Filtered Milk", brand: "Fairlife", keywords: ["milk", "dairy", "fairlife"] },
  { name: "Silk Unsweetened Soymilk", brand: "Silk", keywords: ["soy milk", "milk", "soy", "silk"] },
  { name: "Tillamook Sharp Cheddar Cheese", brand: "Tillamook", keywords: ["cheese", "cheddar", "dairy", "tillamook"] },
  { name: "Sargento Shredded Mozzarella", brand: "Sargento", keywords: ["cheese", "mozzarella", "dairy", "sargento"] },
  { name: "Vital Farms Pasture-Raised Eggs", brand: "Vital Farms", keywords: ["egg", "eggs", "vital farms"] },
  { name: "Perdue Harvestland Chicken Breast", brand: "Perdue", keywords: ["chicken", "poultry", "meat", "perdue"] },
  { name: "Laura's Lean Ground Beef", brand: "Laura's Lean", keywords: ["beef", "burger", "steak", "meat"] },
  { name: "Applegate Natural Uncured Bacon", brand: "Applegate", keywords: ["pork", "bacon", "meat", "applegate"] },
  { name: "Nasoya Extra Firm Organic Tofu", brand: "Nasoya", keywords: ["tofu", "soy", "plant", "nasoya"] },
  { name: "Dave's Killer Bread 21 Whole Grains", brand: "Dave's Killer Bread", keywords: ["bread", "wheat", "grain"] },
  { name: "Barilla Classic Spaghetti", brand: "Barilla", keywords: ["pasta", "wheat", "grain", "barilla"] },
  { name: "Quaker Old Fashioned Oats", brand: "Quaker", keywords: ["oat", "oatmeal", "cereal", "quaker"] },
  { name: "Lindt Excellence 70% Dark Chocolate", brand: "Lindt", keywords: ["chocolate", "dark chocolate", "cocoa", "lindt"] },
  { name: "Starbucks Pike Place Coffee", brand: "Starbucks", keywords: ["coffee", "espresso", "starbucks"] }
];

// The score always uses the default weights (EU PEF-based, see METRIC_CONFIG)
const activeWeights = {};
for (const key of Object.keys(METRIC_CONFIG)) {
  activeWeights[key] = METRIC_CONFIG[key].defaultWeight;
}

function scoreMetric(value, metricKey) {
  if (value === null || value === undefined || value <= 0) return 100;
  const { low, high } = METRIC_CONFIG[metricKey];
  const M = Math.sqrt(low * high);                          // midpoint: scores 50
  const k = (2 * Math.log(4)) / Math.log(high / low);       // steepness: low -> 80, high -> 20
  return 100 / (1 + Math.pow(value / M, k));
}

function calculateFoodScore(food) {
  const metricKeys = Object.keys(METRIC_CONFIG);
  const weightSum = metricKeys.reduce((sum, key) => sum + activeWeights[key], 0);
  if (weightSum <= 0) return { total: 0, rawTotal: 0, subScores: {} };

  let weightedTotal = 0;
  const subScores = {};

  for (const key of metricKeys) {
    const sub = scoreMetric(food[key], key);
    subScores[key] = Math.round(sub);
    weightedTotal += sub * (activeWeights[key] / weightSum);
  }

  return {
    total: Math.round(weightedTotal),
    rawTotal: weightedTotal,
    subScores
  };
}

function getScoreColor(score) {
  if (score >= 80) return "#2e7d32"; // dark green
  if (score >= 60) return "#5c8a1e"; // light green
  if (score >= 40) return "#8a7a00"; // mustard yellow (dark enough for white text)
  if (score >= 20) return "#a85f00"; // orange
  return "#b71c1c";                  // red
}

function getImpactInfo(value, metricKey) {
  const { low, high } = METRIC_CONFIG[metricKey];
  if (value <= low) return { label: "Low", color: "var(--impact-low)" };
  if (value <= high) return { label: "Medium", color: "var(--impact-med)" };
  return { label: "High", color: "var(--impact-high)" };
}

function formatValue(num) {
  if (num >= 1000) return Math.round(num).toLocaleString();
  if (num >= 10) return num.toFixed(1);
  return num.toFixed(2);
}

function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function findBaselineForProduct(product) {
  if (typeof foodData === "undefined" || !foodData.length) return null;

  // The product's name and store categories (not the brand: "Chips Ahoy" isn't potato chips)
  const words = toWords([product.product_name || ""].concat(product.categories_tags || []).join(" "));

  for (const rule of CATEGORY_MAP) {
    const matches = rule.match.some((m) => hasPhrase(words, m));
    const blocked = (rule.not || []).some((n) => hasPhrase(words, n));
    if (matches && !blocked) {
      if (!rule.target) return null; // e.g. plant-based meat: don't guess
      return foodData.find((f) => f.name === rule.target) || null;
    }
  }
  return null;
}

// ─── Tidying product names ──────────────────────────────────────────────
// Turns "OREO DOUBLE STUF" or "oreo double stuf" into "Oreo Double Stuf"
function titleCase(text) {
  return text
    .toLowerCase()
    .replace(/(^|[\s\-\/(])([a-z])/g, (match, before, letter) => before + letter.toUpperCase());
}

function tidyName(name, brand) {
  let clean = String(name || "").replace(/\s+/g, " ").trim(); // tabs and double spaces -> one space

  // Only re-case names that are ALL CAPS or all lowercase; leave mixed case alone
  if (clean === clean.toUpperCase() || clean === clean.toLowerCase()) {
    clean = titleCase(clean);
  }
  clean = clean.replace(/'S\b/g, "'s"); // "Reese'S" -> "Reese's"

  // Drop a long brand (2+ words, like "Dave's Killer Bread") from the start of the
  // name, since it's shown underneath anyway. Short brands like "Oreo" stay,
  // because they're often part of the product's name ("Oreo Thins").
  const b = String(brand || "").replace(" (Offline Snapshot)", "").toLowerCase();
  const longBrand = b.split(" ").length >= 2;
  if (longBrand && clean.toLowerCase().startsWith(b + " ") && clean.length - b.length > 3) {
    clean = clean.slice(b.length + 1);
  }
  return clean;
}

function buildCardHTML(item) {
  const { total } = item.scoring;
  const circleColor = getScoreColor(total);

  const metricsHTML = Object.keys(METRIC_CONFIG)
    .map((key) => {
      const cfg = METRIC_CONFIG[key];
      const rawVal = item[key];
      const impact = getImpactInfo(rawVal, key);
      return (
        '<div class="metric">' +
          '<span class="metric-name">' + cfg.label + '</span>' +
          '<span class="metric-value">' + formatValue(rawVal) + ' ' + cfg.unit + '</span>' +
          '<span class="metric-label" style="color: ' + impact.color + ';">' + impact.label + '</span>' +
        '</div>'
      );
    })
    .join("");

  let noteHTML = "";
  if (item.method === "ingredients") {
    noteHTML = '<div class="baseline-note">Estimated from ingredients (' +
      Math.round(item.knownPercent) + '% of ingredients recognised)</div>';
  } else if (item.baselineName) {
    noteHTML = '<div class="baseline-note">Category average: ' +
      escapeHTML(item.baselineName) + '</div>';
  }

  // Food categories get no picture. Brands try a logo from Brandfetch, guessed from a
  // one-word brand name (e.g. "Oreo" -> oreo.com). Anything else, or a logo that fails
  // to load, shows the Honeybee bee instead.
  const isBrandItem = item.brand && item.brand !== "Core Food Category";
  let thumbHTML = "";
  if (isBrandItem) {
    const plainBrand = item.brand.replace(" (Offline Snapshot)", "");
    const domain = plainBrand.toLowerCase().replace(/['’]/g, "");
    const canGuess = /^[a-z0-9-]+$/.test(domain) && plainBrand !== "US Brand";
    const logoURL = canGuess ? "https://cdn.brandfetch.io/" + domain + ".com/w/96/h/96" : "bee.svg";
    thumbHTML =
      '<img class="product-thumb" src="' + logoURL + '" alt="" width="40" height="40" loading="lazy" ' +
      'onerror="this.onerror=null; this.src=\'bee.svg\'" />';
  }

  const displayName = isBrandItem ? tidyName(item.name, item.brand) : item.name;
  const displayBrand = isBrandItem ? tidyName(item.brand.replace(" (Offline Snapshot)", ""), "") : "";

  const brandHTML = isBrandItem
    ? '<span class="brand-subtitle">' + escapeHTML(displayBrand) + '</span>'
    : "";

  return (
    '<div class="result-card">' +
      '<div class="card-top">' +
        '<div class="product-info">' +
          thumbHTML +
          '<div class="product-text">' +
            '<h3>' + escapeHTML(displayName) + '</h3>' +
            brandHTML +
          '</div>' +
        '</div>' +
        '<div class="score-area">' +
          '<div class="score-circle" style="background-color: ' + circleColor + ';">' +
            '<span class="score-number">' + total + '</span>' +
            '<span class="score-label">/ 100</span>' +
          '</div>' +
          '<div class="info-wrapper">' +
            '<button class="info-btn" type="button" aria-expanded="false" aria-label="Show impact details" onclick="toggleMetrics(this)"><span aria-hidden="true">i</span></button>' +
            '<div class="metrics-panel">' +
              noteHTML +
              metricsHTML +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function getOfflineUSBrandMatches(query) {
  const qLower = query.trim().toLowerCase();
  const matches = OFFLINE_US_BRANDS.filter(
    (item) =>
      item.name.toLowerCase().includes(qLower) ||
      item.brand.toLowerCase().includes(qLower) ||
      item.keywords.some((kw) => kw.includes(qLower))
  );

  const results = [];
  for (const item of matches) {
    const baseline = findBaselineForProduct({
      product_name: item.name,
      brands: item.brand,
      categories_tags: item.keywords
    });
    if (!baseline) continue;

    const scoredItem = {
      name: item.name,
      brand: item.brand + " (Offline Snapshot)",
      baselineName: baseline.name,
      isBrandMatch: item.brand.toLowerCase().includes(qLower),
      ghg: baseline.ghg,
      eutrophication: baseline.eutrophication,
      scarcity_water: baseline.scarcity_water,
      land_use: baseline.land_use,
      acidification: baseline.acidification
    };
    scoredItem.scoring = calculateFoodScore(scoredItem);
    results.push(scoredItem);
  }

  return { products: results, hasMore: false, source: "offline" };
}

// ─── Fetch with one retry if the server is busy ─────────────────────────
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, retries = 1, waitMs = 1500) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      // Only retry server errors (500+), e.g. 503 "Service Unavailable"
      if (res.status < 500 || attempt === retries) return res;
      console.warn("Server busy (" + res.status + "), retrying in " + waitMs + " ms...");
    } catch (e) {
      if (attempt === retries) throw e;
      console.warn("Network error, retrying in " + waitMs + " ms...");
    }
    await wait(waitMs);
  }
}

// ─── Score one Open Food Facts product ──────────────────────────────────
// 1st choice: estimate from the ingredient list. 2nd choice: category average.
// Returns null if there's no name or nothing to score it with.
function scoreOFFProduct(p) {
  const name = (p.product_name || "").trim();
  const brand = (p.brands || "").split(",")[0].trim();
  if (!name) return null;

  const recipe = impactFromIngredients(p.ingredients);
  const baseline = recipe ? null : findBaselineForProduct(p);
  if (!recipe && !baseline) return null;
  const source = recipe || baseline;

  const scoredItem = {
    name,
    brand: brand || "US Brand",
    method: recipe ? "ingredients" : "category",
    knownPercent: recipe ? recipe.knownPercent : null,
    baselineName: baseline ? baseline.name : null,
    isBrandMatch: false,
    ghg: source.ghg,
    eutrophication: source.eutrophication,
    scarcity_water: source.scarcity_water,
    land_use: source.land_use,
    acidification: source.acidification
  };
  scoredItem.scoring = calculateFoodScore(scoredItem);
  return scoredItem;
}

// ─── Look up one product by its barcode (Open Food Facts) ───────────────
// Answers with a status: "found", "no-data", "not-found", "invalid" or "error".
async function fetchProductByBarcode(barcode) {
  const code = String(barcode).replace(/\D/g, ""); // keep digits only
  if (code.length < 8 || code.length > 14) return { status: "invalid" };

  // US barcodes have 12 digits, but Open Food Facts often stores them
  // with a 0 in front (13 digits), so try both.
  const tries = code.length === 12 ? [code, "0" + code] : [code];
  const fields = "product_name,brands,categories_tags,code,ingredients";

  for (const c of tries) {
    let res;
    try {
      res = await fetchWithRetry(
        "https://world.openfoodfacts.org/api/v2/product/" + c + "?fields=" + fields
      );
    } catch (e) {
      return { status: "error" };
    }
    if (res.status === 404) continue; // not under this number
    if (!res.ok) return { status: "error" };

    const data = await res.json();
    if (data.status !== 1 || !data.product) continue;

    const item = scoreOFFProduct(data.product);
    if (item) return { status: "found", item };

    // Open Food Facts has it but can't score it: see if USDA can
    const usdaItem = await fetchUSDAByBarcode(code);
    if (usdaItem) return { status: "found", item: usdaItem };
    return { status: "no-data", name: data.product.product_name || "" };
  }

  // Not in Open Food Facts: next best is USDA's list of US branded foods
  const usdaItem = await fetchUSDAByBarcode(code);
  if (usdaItem) return { status: "found", item: usdaItem };
  return { status: "not-found" };
}

// ─── Look up a barcode in USDA FoodData Central ─────────────────────────
// USDA has no ingredient percentages, so these always get the category average.
async function fetchUSDAByBarcode(code) {
  try {
    const url =
      "https://api.nal.usda.gov/fdc/v1/foods/search?api_key=" + encodeURIComponent(USDA_API_KEY) +
      "&query=" + code + "&dataType=Branded&pageSize=10";
    const res = await fetchWithRetry(url);
    if (!res.ok) return null;
    const data = await res.json();

    // Compare barcodes without leading zeros ("044000032029" = "0044000032029")
    const noZeros = (value) => String(value || "").replace(/^0+/, "");
    const food = (data.foods || []).find((f) => noZeros(f.gtinUpc) === noZeros(code));
    if (!food) return null;

    return scoreOFFProduct({
      product_name: titleCase(food.description || ""),
      brands: food.brandName || food.brandOwner || "",
      categories_tags: [food.foodCategory || ""]
    });
  } catch (e) {
    return null;
  }
}

async function fetchOFFUSFallback(query, page = 1) {
  const PAGE_SIZE = 50;
  try {
    const qLower = query.trim().toLowerCase();
    const url =
      "https://world.openfoodfacts.org/cgi/search.pl?search_simple=1&json=1" +
      "&search_terms=" + encodeURIComponent(query) +
      "&tagtype_0=countries&tag_contains_0=contains&tag_0=united-states" +
      "&page=" + page +
      "&page_size=" + PAGE_SIZE +
      "&fields=product_name,brands,categories_tags,code,ingredients";

    const res = await fetchWithRetry(url);
    if (!res.ok) {
      console.warn("OFF search error:", res.status);
      return page === 1 ? getOfflineUSBrandMatches(query) : { products: [], hasMore: false, source: "off" };
    }

    const data = await res.json();
    const items = data.products || [];

    const seen = new Set();
    const results = [];
    let fromIngredients = 0;
    let fromCategory = 0;
    let unscored = 0; // products that match the search but have too little data to score

    for (const p of items) {
      // Rough rule: US/Canada barcodes are 12 digits, or 13 digits starting with 0
      const code = String(p.code || "");
      if (!(code.length === 12 || (code.length === 13 && code.startsWith("0")))) continue;

      const name = (p.product_name || "").trim();
      const brand = (p.brands || "").split(",")[0].trim();
      if (!name) continue;

      const key = (brand + "|" + name).toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      const matchesQuery =
        name.toLowerCase().includes(qLower) ||
        brand.toLowerCase().includes(qLower);
      if (!matchesQuery) continue;

      const scoredItem = scoreOFFProduct(p);
      if (!scoredItem) {
        unscored++;
        continue;
      }
      scoredItem.isBrandMatch = brand.toLowerCase().includes(qLower);

      if (scoredItem.method === "ingredients") fromIngredients++;
      else fromCategory++;

      results.push(scoredItem);
    }

    console.log(
      "OFF page " + page + ": " + items.length + " products received, " +
      fromIngredients + " scored from ingredients, " +
      fromCategory + " used the category average, " +
      unscored + " matched but couldn't be scored"
    );

    return {
      products: results,
      hasMore: items.length === PAGE_SIZE,
      source: "off",
      unscored
    };
  } catch (e) {
    console.warn("OFF search failed:", e);
    return page === 1 ? getOfflineUSBrandMatches(query) : { products: [], hasMore: false, source: "off" };
  }
}

async function fetchUSDBrandedProducts(query, page = 1) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  try {
    const qLower = query.trim().toLowerCase();
    const url =
      "https://api.nal.usda.gov/fdc/v1/foods/search?api_key=" +
      encodeURIComponent(USDA_API_KEY) +
      "&query=" +
      encodeURIComponent(query) +
      "&dataType=Branded&pageSize=200&pageNumber=" + page;

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errText = await response.text();
      console.warn("USDA API error, using OFF US fallback:", response.status, errText);
      return page === 1 ? getOfflineUSBrandMatches(query) : { products: [], hasMore: false, source: "usda" };
    }

    const data = await response.json();
    const foods = data.foods || [];
    console.log("USDA raw foods (page " + page + "):", foods.length);

    const seenTitles = new Set();
    const candidates = [];

    for (const item of foods) {
      if (item.marketCountry && !item.marketCountry.toLowerCase().includes("united states")) continue;

      const rawName = (item.description || "").trim();
      const brand = (item.brandName || item.brandOwner || "").trim();
      if (!rawName) continue;

      const cleanName = rawName
        .toLowerCase()
        .replace(/\b\w/g, (ch) => ch.toUpperCase());
      const cleanBrand = brand
        .toLowerCase()
        .replace(/\b\w/g, (ch) => ch.toUpperCase());

      const dedupeKey = (cleanBrand + "|" + cleanName).toLowerCase();
      if (seenTitles.has(dedupeKey)) continue;
      seenTitles.add(dedupeKey);

      const baseline = findBaselineForProduct({
        product_name: cleanName,
        brands: cleanBrand,
        categories_tags: [item.foodCategory || ""]
      });
      if (!baseline) continue;

      const matchesQuery =
        cleanName.toLowerCase().includes(qLower) ||
        cleanBrand.toLowerCase().includes(qLower);
      if (!matchesQuery) continue;

      const isBrandMatch =
        cleanBrand.toLowerCase().includes(qLower) ||
        (item.brandOwner || "").toLowerCase().includes(qLower);

      candidates.push({
        name: cleanName,
        brand: cleanBrand || "US Brand",
        isBrandMatch,
        baseline
      });
    }

    if (candidates.length === 0) {
      return { products: [], hasMore: false, source: "usda" };
    }

    candidates.sort((a, b) => Number(b.isBrandMatch) - Number(a.isBrandMatch));

    // Calculate score immediately without waiting for images
    const results = candidates.map((c) => {
      const scoredItem = {
        name: c.name,
        brand: c.brand,
        baselineName: c.baseline.name,
        isBrandMatch: c.isBrandMatch,
        ghg: c.baseline.ghg,
        eutrophication: c.baseline.eutrophication,
        scarcity_water: c.baseline.scarcity_water,
        land_use: c.baseline.land_use,
        acidification: c.baseline.acidification
      };
      scoredItem.scoring = calculateFoodScore(scoredItem);
      return scoredItem;
    });

    const totalPages = data.totalPages || 1;
    return {
      products: results,
      hasMore: page < totalPages,
      source: "usda"
    };
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn("USDA fetch failed, using OFF US fallback:", err);
    return page === 1 ? getOfflineUSBrandMatches(query) : { products: [], hasMore: false, source: "usda" };
  }
}

// ─── Which source to use for brands, in order ───────────────────────────
// 1. Open Food Facts (can score from ingredients)
// 2. USDA (category averages only)
// 3. Offline list (USDA falls back to it by itself)
async function fetchBrandProducts(query, page = 1) {
  const off = await fetchOFFUSFallback(query, page);
  if (off.source === "off" && off.products.length > 0) return off;

  console.log("Open Food Facts gave nothing usable, trying USDA...");
  const usda = await fetchUSDBrandedProducts(query, page);
  usda.unscored = off.unscored || 0;
  return usda;
}

// ─── How well a product matches the search (for "Sort by: Relevance") ───
// The points are a ranking rule of thumb, not science.
function relevanceScore(item, query) {
  const q = query.toLowerCase().trim();
  const name = String(item.name || "").toLowerCase();
  const brand = String(item.brand || "").toLowerCase().replace(" (offline snapshot)", "");
  const words = name.split(/[^a-z0-9']+/);
  let score = 0;

  // The brand matches the search
  if (brand === q) score += 50;
  else if (brand.includes(q)) score += 30;

  // The name matches the search ("cookie" and "cookies" count as the same word)
  const wordMatch = words.some((w) => w === q || w === q + "s" || w + "s" === q);
  if (name.startsWith(q)) score += 40;
  else if (wordMatch) score += 30;
  else if (name.includes(q)) score += 10; // only part of a word, e.g. "pea" in "peanut"

  // Shorter names are usually the plain product rather than a variety or a combo
  score -= Math.min(name.length, 60) / 6;
  return score;
}

// ─── Barcode reader for the camera ──────────────────────────────────────
// Chrome on Android has a built-in barcode reader. iPhones don't, so there we
// load a free library (barcode-detector, which uses ZXing) the first time
// someone taps "Scan a barcode". Nobody else downloads it.
const BARCODE_FORMATS = ["ean_13", "upc_a", "ean_8", "upc_e"];
const BARCODE_LIBRARY = "https://fastly.jsdelivr.net/npm/barcode-detector@3.2.6/dist/es/ponyfill.js";
let detectorPromise = null;

function getBarcodeDetector() {
  if (!detectorPromise) {
    detectorPromise = (async () => {
      // 1. The browser's own reader, if it can read shop barcodes
      if ("BarcodeDetector" in window) {
        try {
          const supported = await window.BarcodeDetector.getSupportedFormats();
          const usable = BARCODE_FORMATS.filter((f) => supported.includes(f));
          if (usable.length > 0) return new window.BarcodeDetector({ formats: usable });
        } catch (e) {
          // fall through to the library
        }
      }
      // 2. Otherwise, the library
      const lib = await import(BARCODE_LIBRARY);
      return new lib.BarcodeDetector({ formats: BARCODE_FORMATS });
    })();
    // If loading failed, let the next tap try again
    detectorPromise.catch(() => { detectorPromise = null; });
  }
  return detectorPromise;
}

document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.getElementById("searchBox");
  const searchBtn = document.getElementById("searchBtn");
  const resultsContainer = document.getElementById("results");
  const tabsBar = document.getElementById("results-tabs");
  const tabCategories = document.getElementById("tab-categories");
  const tabBrands = document.getElementById("tab-brands");

  const setActiveTab = (tabName) => {
    const catPanel = document.getElementById("categories-panel");
    const brandPanel = document.getElementById("brand-results-section");
    if (!tabCategories || !tabBrands) return;

    const showCategories = tabName === "categories";
    tabCategories.classList.toggle("active", showCategories);
    tabBrands.classList.toggle("active", !showCategories);

    if (catPanel) catPanel.classList.toggle("active", showCategories);
    if (brandPanel) brandPanel.classList.toggle("active", !showCategories);
  };

  if (tabCategories) {
    tabCategories.addEventListener("click", () => setActiveTab("categories"));
  }
  if (tabBrands) {
    tabBrands.addEventListener("click", () => setActiveTab("brands"));
  }

  if (resultsContainer && typeof foodData !== "undefined") {
    let activeSearchId = 0;
    let currentQuery = "";
    let currentPage = 1;
    let allBrandMatches = [];
    let brandKeys = new Set();
    let hasMoreBrands = false;
    const SHOW_AT_ONCE = 10;      // how many brand cards to show before "Show more"
    let visibleCount = SHOW_AT_ONCE;
    let sortMode = "relevance";   // or "score"
    let unscoredCount = 0;        // products found but without enough data to score

    const renderBrandsPanel = () => {
      const brandSection = document.getElementById("brand-results-section");
      if (tabBrands) tabBrands.textContent = "Brands (" + allBrandMatches.length + ")";
      if (!brandSection) return;

      if (allBrandMatches.length === 0) {
        brandSection.innerHTML = unscoredCount > 0
          ? "<p>Found " + unscoredCount + " US product" + (unscoredCount === 1 ? "" : "s") +
            ' matching "' + escapeHTML(currentQuery) +
            '", but none have enough ingredient or category information to score yet.</p>'
          : '<p>No US branded products found for "' + escapeHTML(currentQuery) + '".</p>';
        return;
      }

      // Sort: by relevance (best matches first, greenest first among equals) or by eco score
      const sorted = [...allBrandMatches].sort((a, b) => {
        if (sortMode === "score") return b.scoring.rawTotal - a.scoring.rawTotal;
        return (
          relevanceScore(b, currentQuery) - relevanceScore(a, currentQuery) ||
          b.scoring.rawTotal - a.scoring.rawTotal
        );
      });

      // Only show some at a time
      const shown = sorted.slice(0, visibleCount);
      const canShowMore = visibleCount < sorted.length || hasMoreBrands;

      const sortHTML =
        '<div class="sort-bar">Sort by ' +
          '<button type="button" class="sort-btn' + (sortMode === "relevance" ? " active" : "") + '" data-sort="relevance">Relevance</button>' +
          '<button type="button" class="sort-btn' + (sortMode === "score" ? " active" : "") + '" data-sort="score">Eco score</button>' +
        '</div>';

      const title =
        "Showing " + shown.length + " of " + sorted.length + (hasMoreBrands ? "+" : "") + " US products";

      const moreHTML = canShowMore
        ? '<button id="showMoreBtn" class="tab-btn" type="button" style="display:block; margin:20px auto 0;">Show more</button>'
        : "";

      // Say so when live product data couldn't be reached
      const isOffline = allBrandMatches.some((item) => String(item.brand).includes("(Offline Snapshot)"));
      const offlineHTML = isOffline
        ? '<p class="results-note">Live product data could not be reached, so these come from a saved list of common US products.</p>'
        : "";

      brandSection.innerHTML =
        "<h2>" + title + "</h2>" +
        offlineHTML +
        sortHTML +
        shown.map(buildCardHTML).join("") +
        moreHTML;

      // Sort buttons
      brandSection.querySelectorAll(".sort-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          sortMode = btn.dataset.sort;
          visibleCount = SHOW_AT_ONCE;
          renderBrandsPanel();
        });
      });

      // "Show more": first reveal products we already have, then fetch the next page
      const showMoreBtn = document.getElementById("showMoreBtn");
      if (showMoreBtn) {
        showMoreBtn.addEventListener("click", async () => {
          if (visibleCount < sorted.length) {
            visibleCount += SHOW_AT_ONCE;
            renderBrandsPanel();
            return;
          }

          const searchId = activeSearchId;
          showMoreBtn.disabled = true;
          showMoreBtn.textContent = "Loading...";
          currentPage += 1;

          const { products: moreMatches, hasMore } = await fetchBrandProducts(currentQuery, currentPage);
          if (searchId !== activeSearchId) return;

          for (const item of moreMatches) {
            const key = (item.brand + "|" + item.name).toLowerCase();
            if (!brandKeys.has(key)) {
              brandKeys.add(key);
              allBrandMatches.push(item);
            }
          }

          hasMoreBrands = hasMore && moreMatches.length > 0;
          visibleCount += SHOW_AT_ONCE;
          renderBrandsPanel();
        });
      }
    };

    // queryOverride and originalQuery are only used when we retry a shorter search
    const runSearch = async (queryOverride, originalQuery) => {
      const typed = typeof queryOverride === "string" ? queryOverride : (searchBox ? searchBox.value : "");
      const query = typed.trim().toLowerCase().replace(/\s+/g, " ");
      activeSearchId += 1;
      const currentId = activeSearchId;

      currentQuery = query;
      currentPage = 1;
      allBrandMatches = [];
      brandKeys = new Set();
      hasMoreBrands = false;
      visibleCount = SHOW_AT_ONCE;
      unscoredCount = 0;

      if (!query) {
        resultsContainer.innerHTML = "<p>Type a food or a brand, for example milk or Oreo.</p>";
        if (tabsBar) tabsBar.style.display = "none";
        return;
      }

      const localMatches = categorySearch(query)
        .map((food) => ({
          ...food,
          brand: "Core Food Category",
          scoring: calculateFoodScore(food)
        }))
        .sort((a, b) => b.scoring.rawTotal - a.scoring.rawTotal);

      if (tabsBar) tabsBar.style.display = "flex";
      // No matching food categories: hide that tab, so the page opens on Brands
      if (tabCategories) tabCategories.style.display = localMatches.length > 0 ? "" : "none";
      if (tabCategories) tabCategories.textContent = "Food categories (" + localMatches.length + ")";
      if (tabBrands) tabBrands.textContent = "Brands";

      let categoriesHTML = "";
      if (localMatches.length > 0) {
        const localTitle =
          localMatches.length === 1 ? "1 food category" : localMatches.length + " food categories";
        categoriesHTML = "<h2>" + localTitle + "</h2>" + localMatches.map(buildCardHTML).join("");
      } else {
        categoriesHTML = "<p>No foods match that search. Try a simpler word such as cheese or bread.</p>";
      }

      // Say so when these are results for a shorter version of the search
      const retryNoteHTML = originalQuery
        ? '<p class="results-note">No results for "' + escapeHTML(originalQuery) +
          '". Showing results for "' + escapeHTML(query) + '".</p>'
        : "";

      resultsContainer.innerHTML =
        retryNoteHTML +
        '<div id="categories-panel" class="tab-panel">' + categoriesHTML + "</div>" +
        '<div id="brand-results-section" class="tab-panel">' +
          '<div class="result-card skeleton" aria-hidden="true"></div>'.repeat(3) +
          '<p class="visually-hidden">Searching brands</p>' +
        "</div>";

      // Brands first; the food averages are one tap away
      setActiveTab("brands");

      const { products: brandMatches, hasMore, unscored } = await fetchBrandProducts(query, 1);
      if (currentId !== activeSearchId) return;

      for (const item of brandMatches) {
        const key = (item.brand + "|" + item.name).toLowerCase();
        if (!brandKeys.has(key)) {
          brandKeys.add(key);
          allBrandMatches.push(item);
        }
      }

      hasMoreBrands = hasMore;
      unscoredCount = unscored || 0;

      // No brands at all, but there are food averages: show those instead
      if (allBrandMatches.length === 0 && unscoredCount === 0 && localMatches.length > 0) {
        setActiveTab("categories");
      }

      // Nothing at all, and nothing that merely lacked data? Try a shorter search:
      // "sweet soy sauce" -> "soy sauce" -> "sauce" (at most two shorter tries)
      const words = query.split(" ");
      const triesLeft = 2 - (originalQuery ? originalQuery.split(" ").length - words.length : 0);
      if (localMatches.length === 0 && allBrandMatches.length === 0 && unscoredCount === 0 &&
          words.length > 1 && triesLeft > 0) {
        runSearch(words.slice(1).join(" "), originalQuery || query);
        return;
      }

      renderBrandsPanel();
    };

    // ─── Barcode lookup ───────────────────────────────────────────
    const barcodeForm = document.getElementById("barcodeForm");
    const barcodeBox = document.getElementById("barcodeBox");

    const showBarcodeResult = async (barcode) => {
      activeSearchId += 1; // cancels any text search still loading
      const currentId = activeSearchId;
      if (tabsBar) tabsBar.style.display = "none";

      // Skeleton card while we wait
      resultsContainer.innerHTML =
        "<h2>Barcode " + escapeHTML(barcode) + "</h2>" +
        '<div class="result-card skeleton" aria-hidden="true"></div>' +
        '<p class="visually-hidden">Looking up the barcode</p>';

      const result = await fetchProductByBarcode(barcode);
      if (currentId !== activeSearchId) return;

      const messages = {
        "not-found": "This barcode isn't in Open Food Facts yet. Try searching for the product by name.",
        "invalid": "Barcodes are 8 to 13 digits. Check the number and try again.",
        "error": "Product data could not be reached. Check your connection and try again.",
        "no-data": "We found " + escapeHTML(result.name || "this product") +
          ", but it doesn't have enough ingredient or category information to score."
      };

      if (result.status === "found") {
        resultsContainer.innerHTML = "<h2>Barcode " + escapeHTML(barcode) + "</h2>" + buildCardHTML(result.item);
      } else {
        resultsContainer.innerHTML = "<h2>Barcode " + escapeHTML(barcode) + "</h2><p>" + messages[result.status] + "</p>";
      }
    };

    if (barcodeForm) {
      barcodeForm.addEventListener("submit", (e) => {
        e.preventDefault(); // stop the page reloading
        const value = barcodeBox.value.trim();
        if (!value) {
          resultsContainer.innerHTML = "<p>Type the numbers under the barcode, for example 044000032029.</p>";
          return;
        }
        showBarcodeResult(value);
      });
    }

    // ─── Camera scanning ──────────────────────────────────────────
    const scanBtn = document.getElementById("scanBtn");
    const scanner = document.getElementById("scanner");
    const scanVideo = document.getElementById("scanVideo");
    const scannerStatus = document.getElementById("scannerStatus");
    const scanCancel = document.getElementById("scanCancel");
    let scanStream = null;
    let scanTimer = null;
    let scanning = false;

    const stopScanner = () => {
      scanning = false;
      clearTimeout(scanTimer);
      if (scanStream) {
        scanStream.getTracks().forEach((track) => track.stop()); // turns the camera off
        scanStream = null;
      }
      scanVideo.srcObject = null;
      scanner.hidden = true;
      if (scanBtn) scanBtn.focus();
    };

    const scanFailed = (message) => {
      stopScanner();
      if (tabsBar) tabsBar.style.display = "none";
      resultsContainer.innerHTML = "<p>" + message + "</p>";
    };

    // Look at the video about 4 times a second until a barcode is found
    const scanLoop = async (detector) => {
      if (!scanning) return;
      try {
        if (scanVideo.readyState >= 2) {
          const codes = await detector.detect(scanVideo);
          if (!scanning) return;
          if (codes.length > 0) {
            const value = codes[0].rawValue;
            stopScanner();
            barcodeBox.value = value;
            showBarcodeResult(value);
            return;
          }
        }
      } catch (e) {
        // one unreadable frame: keep trying
      }
      scanTimer = setTimeout(() => scanLoop(detector), 250);
    };

    const startScanner = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        scanFailed("This browser can't use the camera. Type the barcode number instead.");
        return;
      }

      scanner.hidden = false;
      scanning = true;
      scannerStatus.textContent = "Starting the camera";
      scanCancel.focus();

      try {
        scanStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } }, // the back camera
          audio: false
        });
      } catch (e) {
        if (!scanning) return;
        if (e.name === "NotAllowedError") {
          scanFailed("Camera access is turned off. You can allow it in your browser settings, or type the barcode number instead.");
        } else if (e.name === "NotFoundError") {
          scanFailed("No camera was found. Type the barcode number instead.");
        } else {
          scanFailed("The camera couldn't start. Type the barcode number instead.");
        }
        return;
      }

      if (!scanning) { // Cancel was tapped while the camera was starting
        scanStream.getTracks().forEach((track) => track.stop());
        scanStream = null;
        return;
      }

      scanVideo.srcObject = scanStream;
      try {
        await scanVideo.play();
      } catch (e) {
        // some browsers start the video by themselves
      }

      scannerStatus.textContent = "Getting the barcode reader ready";
      let detector;
      try {
        detector = await getBarcodeDetector();
      } catch (e) {
        if (scanning) scanFailed("The barcode reader couldn't load. Check your connection, or type the barcode number instead.");
        return;
      }
      if (!scanning) return;

      scannerStatus.textContent = "Point the camera at the barcode";
      scanLoop(detector);
    };

    if (scanBtn && scanner) {
      scanBtn.addEventListener("click", startScanner);
      scanCancel.addEventListener("click", stopScanner);

      // Escape closes the scanner
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !scanner.hidden) stopScanner();
      });

      // Switching apps or tabs turns the camera off
      document.addEventListener("visibilitychange", () => {
        if (document.hidden && scanning) stopScanner();
      });
    }

    if (searchBtn) {
      searchBtn.addEventListener("click", () => runSearch());
    }
    if (searchBox) {
      searchBox.addEventListener("keydown", (e) => {
        if (e.key === "Enter") runSearch();
      });
    }
  }
});

function closePanel(panel) {
  panel.classList.remove("faded-in", "visible");
  const btn = panel.parentElement.querySelector(".info-btn");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

function toggleMetrics(btn) {
  const wrapper = btn.closest(".info-wrapper");
  const panel = wrapper ? wrapper.querySelector(".metrics-panel") : null;
  if (!panel) return;

  // Only one panel open at a time
  document.querySelectorAll(".metrics-panel.visible").forEach((other) => {
    if (other !== panel) closePanel(other);
  });

  if (panel.classList.contains("visible")) {
    closePanel(panel);
  } else {
    panel.classList.add("visible");
    btn.setAttribute("aria-expanded", "true");
    requestAnimationFrame(() => panel.classList.add("faded-in"));
  }
}

// Escape closes an open panel and puts focus back on its button
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".metrics-panel.visible").forEach((panel) => {
    closePanel(panel);
    const btn = panel.parentElement.querySelector(".info-btn");
    if (btn) btn.focus();
  });
});
