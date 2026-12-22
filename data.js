const foodData = [
  {
    "category": "Apples",
    "name": "Apples",
    "keywords": [
      "apple",
      "apples",
      "granny smith"
    ],
    "ghg": 0.3937,
    "land_use": 0.5098,
    "water_use": 90.5969,
    "scarcity_water": 1806.2975,
    "acidification": 2.533,
    "eutrophication": 0.7386,
    "biodiversity": 10.4482
  },
  {
    "category": "Bananas",
    "name": "Bananas",
    "keywords": [
      "banana",
      "bananas"
    ],
    "ghg": 0.8442,
    "land_use": 3.6425,
    "water_use": 124.9608,
    "scarcity_water": 174.3292,
    "acidification": 6.8827,
    "eutrophication": 6.5742,
    "biodiversity": 465.6758
  },
  {
    "category": "Barley (Beer)",
    "name": "Barley (Beer)",
    "keywords": [
      "barley (beer)"
    ],
    "ghg": 1.0823,
    "land_use": 0.6244,
    "water_use": 24.3066,
    "scarcity_water": 1123.3344,
    "acidification": 6.7586,
    "eutrophication": 2.9348,
    "biodiversity": 4.1446
  },
  {
    "category": "Other Pulses",
    "name": "Beans & Lentils",
    "keywords": [
      "lentil",
      "bean",
      "chickpea",
      "pea",
      "legume",
      "dal",
      "hummus"
    ],
    "ghg": 1.3533,
    "land_use": 8.8446,
    "water_use": 726.47,
    "scarcity_water": 34996.9279,
    "acidification": 11.4184,
    "eutrophication": 8.9429,
    "biodiversity": 104.6108
  },
  {
    "category": "Bovine Meat (beef herd)",
    "name": "Beef (beef herd)",
    "keywords": [
      "beef",
      "steak",
      "ground beef",
      "mince",
      "burger",
      "roast beef"
    ],
    "ghg": 85.7425,
    "land_use": 235.6225,
    "water_use": 658.1371,
    "scarcity_water": 15068.1658,
    "acidification": 280.619,
    "eutrophication": 187.3675,
    "biodiversity": 1621.1617
  },
  {
    "category": "Bovine Meat (dairy herd)",
    "name": "Beef (dairy herd)",
    "keywords": [
      "beef",
      "steak",
      "mince",
      "burger"
    ],
    "ghg": 46.2355,
    "land_use": 81.5291,
    "water_use": 4183.2182,
    "scarcity_water": 97936.41,
    "acidification": 399.4718,
    "eutrophication": 496.6627,
    "biodiversity": 1203.3409
  },
  {
    "category": "Beet Sugar",
    "name": "Beet Sugar",
    "keywords": [
      "beet sugar"
    ],
    "ghg": 1.9493,
    "land_use": 1.9843,
    "water_use": 348.6693,
    "scarcity_water": 15659.8136,
    "acidification": 17.1425,
    "eutrophication": 5.4771,
    "biodiversity": 15.3736
  },
  {
    "category": "Berries & Grapes",
    "name": "Berries & Grapes",
    "keywords": [
      "berries",
      "strawberry",
      "blueberry",
      "raspberry",
      "grape",
      "blackberry"
    ],
    "ghg": 3.4343,
    "land_use": 1.7143,
    "water_use": 251.9143,
    "scarcity_water": 8443.9529,
    "acidification": 6.9157,
    "eutrophication": 4.7229,
    "biodiversity": 33.9314
  },
  {
    "category": "Wheat & Rye (Bread)",
    "name": "Bread, Pasta & Wheat",
    "keywords": [
      "bread",
      "pasta",
      "flour",
      "wheat",
      "noodles",
      "spaghetti",
      "cereal",
      "rye"
    ],
    "ghg": 1.2137,
    "land_use": 3.2774,
    "water_use": 217.311,
    "scarcity_water": 14333.8982,
    "acidification": 11.5389,
    "eutrophication": 9.3886,
    "biodiversity": 34.9814
  },
  {
    "category": "Brassicas",
    "name": "Broccoli & Cabbage",
    "keywords": [
      "broccoli",
      "cauliflower",
      "cabbage",
      "brussels sprouts",
      "kale"
    ],
    "ghg": 0.7331,
    "land_use": 1.0569,
    "water_use": 188.4144,
    "scarcity_water": 14386.2556,
    "acidification": 5.08,
    "eutrophication": 2.34,
    "biodiversity": 9.9412
  },
  {
    "category": "Cane Sugar",
    "name": "Cane Sugar",
    "keywords": [
      "cane sugar"
    ],
    "ghg": 1.9323,
    "land_use": 2.0036,
    "water_use": 669.1014,
    "scarcity_water": 5191.6341,
    "acidification": 17.399,
    "eutrophication": 16.9673,
    "biodiversity": 127.5918
  },
  {
    "category": "Cassava",
    "name": "Cassava",
    "keywords": [
      "cassava"
    ],
    "ghg": 0.315,
    "land_use": 0.935,
    "water_use": 0.0,
    "scarcity_water": 0.0,
    "acidification": 2.93,
    "eutrophication": 0.66,
    "biodiversity": 21.93
  },
  {
    "category": "Cheese",
    "name": "Cheese",
    "keywords": [
      "cheese",
      "cheddar",
      "mozzarella",
      "brie",
      "parmesan",
      "gouda",
      "feta"
    ],
    "ghg": 25.1086,
    "land_use": 28.351,
    "water_use": 4630.771,
    "scarcity_water": 129117.6069,
    "acidification": 162.9093,
    "eutrophication": 89.0569,
    "biodiversity": 1280.979
  },
  {
    "category": "Poultry Meat",
    "name": "Chicken & Turkey",
    "keywords": [
      "chicken",
      "turkey",
      "poultry",
      "chicken breast"
    ],
    "ghg": 11.3472,
    "land_use": 14.3468,
    "water_use": 1758.3564,
    "scarcity_water": 66861.4956,
    "acidification": 106.1224,
    "eutrophication": 45.7492,
    "biodiversity": 241.9188
  },
  {
    "category": "Citrus Fruit",
    "name": "Citrus Fruit",
    "keywords": [
      "orange",
      "lemon",
      "lime",
      "grapefruit",
      "mandarin",
      "citrus"
    ],
    "ghg": 0.4467,
    "land_use": 0.5814,
    "water_use": 169.8886,
    "scarcity_water": 13485.6467,
    "acidification": 3.7381,
    "eutrophication": 1.7743,
    "biodiversity": 18.7319
  },
  {
    "category": "Coffee",
    "name": "Coffee",
    "keywords": [
      "coffee",
      "espresso",
      "latte",
      "cappuccino",
      "instant coffee"
    ],
    "ghg": 22.3017,
    "land_use": 17.26,
    "water_use": 16.65,
    "scarcity_water": 128.5308,
    "acidification": 77.2725,
    "eutrophication": 95.8367,
    "biodiversity": 3400.2983
  },
  {
    "category": "Maize (Meal)",
    "name": "Corn / Maize",
    "keywords": [
      "corn",
      "maize",
      "polenta",
      "cornmeal",
      "sweetcorn"
    ],
    "ghg": 1.064,
    "land_use": 2.3262,
    "water_use": 370.0512,
    "scarcity_water": 16825.9868,
    "acidification": 11.2228,
    "eutrophication": 5.9402,
    "biodiversity": 19.9149
  },
  {
    "category": "Dark Chocolate",
    "name": "Dark Chocolate",
    "keywords": [
      "chocolate",
      "cocoa",
      "dark chocolate",
      "cacao"
    ],
    "ghg": 46.0678,
    "land_use": 75.5967,
    "water_use": 63.0956,
    "scarcity_water": 1095.1178,
    "acidification": 53.5333,
    "eutrophication": 64.9189,
    "biodiversity": 12027.8411
  },
  {
    "category": "Eggs",
    "name": "Eggs",
    "keywords": [
      "eggs",
      "egg",
      "free range eggs"
    ],
    "ghg": 4.2242,
    "land_use": 7.7283,
    "water_use": 921.8058,
    "scarcity_water": 35153.4358,
    "acidification": 50.775,
    "eutrophication": 19.8242,
    "biodiversity": 88.0017
  },
  {
    "category": "Fish (farmed)",
    "name": "Farmed Fish",
    "keywords": [
      "fish",
      "salmon",
      "trout",
      "tilapia",
      "farmed fish"
    ],
    "ghg": 24.1224,
    "land_use": 23.8206,
    "water_use": 15063.3561,
    "scarcity_water": 57065.22,
    "acidification": 94.483,
    "eutrophication": 332.5976,
    "biodiversity": 578.1094
  },
  {
    "category": "Lamb & Mutton",
    "name": "Lamb & Mutton",
    "keywords": [
      "lamb",
      "mutton",
      "lamb chop"
    ],
    "ghg": 30.905,
    "land_use": 43.66,
    "water_use": 86.27,
    "scarcity_water": 995.28,
    "acidification": 140.245,
    "eutrophication": 23.505,
    "biodiversity": 558.23
  },
  {
    "category": "Milk",
    "name": "Milk (Cow's)",
    "keywords": [
      "milk",
      "cow milk",
      "dairy milk",
      "whole milk",
      "semi skimmed",
      "skimmed milk"
    ],
    "ghg": 3.1146,
    "land_use": 3.0071,
    "water_use": 490.0989,
    "scarcity_water": 13939.8664,
    "acidification": 19.4826,
    "eutrophication": 9.4921,
    "biodiversity": 109.3268
  },
  {
    "category": "Nuts",
    "name": "Nuts",
    "keywords": [
      "almond",
      "walnut",
      "cashew",
      "pistachio",
      "hazelnut",
      "pecan",
      "nut"
    ],
    "ghg": 2.1584,
    "land_use": 14.1184,
    "water_use": 4576.4437,
    "scarcity_water": 221551.9226,
    "acidification": 40.4241,
    "eutrophication": 21.8874,
    "biodiversity": 405.8858
  },
  {
    "category": "Oatmeal",
    "name": "Oat Milk / Oats",
    "keywords": [
      "oat milk",
      "oats",
      "oatmeal",
      "porridge",
      "milk"
    ],
    "ghg": 1.836,
    "land_use": 5.315,
    "water_use": 307.324,
    "scarcity_water": 14983.703,
    "acidification": 9.4189,
    "eutrophication": 9.095,
    "biodiversity": 60.573
  },
  {
    "category": "Olive Oil",
    "name": "Olive Oil",
    "keywords": [
      "olive oil",
      "extra virgin",
      "olives"
    ],
    "ghg": 4.6307,
    "land_use": 17.4286,
    "water_use": 1520.6036,
    "scarcity_water": 112989.9414,
    "acidification": 45.5577,
    "eutrophication": 32.6936,
    "biodiversity": 731.8686
  },
  {
    "category": "Onions & Leeks",
    "name": "Onions & Leeks",
    "keywords": [
      "onion",
      "leek",
      "shallot",
      "spring onion"
    ],
    "ghg": 0.4333,
    "land_use": 0.3333,
    "water_use": 31.9842,
    "scarcity_water": 911.0717,
    "acidification": 3.3392,
    "eutrophication": 2.4683,
    "biodiversity": 2.9217
  },
  {
    "category": "Other Fruit",
    "name": "Other Fruit",
    "keywords": [
      "avocado",
      "mango",
      "kiwi",
      "peach",
      "pear",
      "melon",
      "pineapple"
    ],
    "ghg": 0.8121,
    "land_use": 0.8704,
    "water_use": 465.1454,
    "scarcity_water": 22679.0171,
    "acidification": 7.5567,
    "eutrophication": 5.3621,
    "biodiversity": 24.3962
  },
  {
    "category": "Other Vegetables",
    "name": "Other Vegetables",
    "keywords": [
      "mushroom",
      "pepper",
      "courgette",
      "cucumber",
      "spinach",
      "lettuce",
      "asparagus",
      "celery",
      "corn"
    ],
    "ghg": 1.9465,
    "land_use": 0.6913,
    "water_use": 181.1091,
    "scarcity_water": 8390.5035,
    "acidification": 8.9555,
    "eutrophication": 2.6159,
    "biodiversity": 8.4722
  },
  {
    "category": "Palm Oil",
    "name": "Palm Oil",
    "keywords": [
      "palm oil"
    ],
    "ghg": 4.61,
    "land_use": 2.794,
    "water_use": 6.5,
    "scarcity_water": 23.238,
    "acidification": 13.173,
    "eutrophication": 7.726,
    "biodiversity": 263.744
  },
  {
    "category": "Groundnuts",
    "name": "Peanuts",
    "keywords": [
      "peanut",
      "groundnut",
      "peanut butter"
    ],
    "ghg": 2.4046,
    "land_use": 7.4254,
    "water_use": 885.7815,
    "scarcity_water": 31969.9015,
    "acidification": 20.4162,
    "eutrophication": 9.2931,
    "biodiversity": 54.1677
  },
  {
    "category": "Peas",
    "name": "Peas",
    "keywords": [
      "peas"
    ],
    "ghg": 0.8736,
    "land_use": 4.2072,
    "water_use": 189.7112,
    "scarcity_water": 12246.5448,
    "acidification": 4.5617,
    "eutrophication": 8.9988,
    "biodiversity": 22.5376
  },
  {
    "category": "Pig Meat",
    "name": "Pork",
    "keywords": [
      "pork",
      "bacon",
      "ham",
      "sausage",
      "pork chop"
    ],
    "ghg": 13.0576,
    "land_use": 34.3865,
    "water_use": 2151.0784,
    "scarcity_water": 62458.637,
    "acidification": 114.1205,
    "eutrophication": 67.5649,
    "biodiversity": 336.9578
  },
  {
    "category": "Potatoes",
    "name": "Potatoes",
    "keywords": [
      "potato",
      "potatoes",
      "chips",
      "mashed potato"
    ],
    "ghg": 0.3966,
    "land_use": 0.8067,
    "water_use": 96.7245,
    "scarcity_water": 6491.0138,
    "acidification": 4.7149,
    "eutrophication": 2.5727,
    "biodiversity": 7.958
  },
  {
    "category": "Rapeseed Oil",
    "name": "Rapeseed / Canola Oil",
    "keywords": [
      "rapeseed oil",
      "canola oil",
      "vegetable oil"
    ],
    "ghg": 4.1982,
    "land_use": 12.3108,
    "water_use": 422.5912,
    "scarcity_water": 30443.6049,
    "acidification": 33.1851,
    "eutrophication": 21.799,
    "biodiversity": 225.8571
  },
  {
    "category": "Rice",
    "name": "Rice",
    "keywords": [
      "rice",
      "white rice",
      "brown rice",
      "jasmine rice",
      "basmati"
    ],
    "ghg": 4.0617,
    "land_use": 3.2277,
    "water_use": 3368.2387,
    "scarcity_water": 118841.5666,
    "acidification": 23.9602,
    "eutrophication": 21.8219,
    "biodiversity": 27.3117
  },
  {
    "category": "Root Vegetables",
    "name": "Root Vegetables",
    "keywords": [
      "carrot",
      "parsnip",
      "turnip",
      "beetroot",
      "radish"
    ],
    "ghg": 0.4379,
    "land_use": 0.4586,
    "water_use": 16.3971,
    "scarcity_water": 66.4857,
    "acidification": 3.2917,
    "eutrophication": 2.0714,
    "biodiversity": 0.9643
  },
  {
    "category": "Crustaceans (farmed)",
    "name": "Shrimp & Prawns",
    "keywords": [
      "shrimp",
      "prawn",
      "crayfish"
    ],
    "ghg": 37.0189,
    "land_use": 5.2695,
    "water_use": 7032.1189,
    "scarcity_water": 186927.5389,
    "acidification": 181.8947,
    "eutrophication": 321.3089,
    "biodiversity": 147.8184
  },
  {
    "category": "Soymilk",
    "name": "Soy Milk",
    "keywords": [
      "soy milk",
      "soymilk",
      "soya milk",
      "plant milk",
      "milk"
    ],
    "ghg": 0.9243,
    "land_use": 0.5296,
    "water_use": 41.4257,
    "scarcity_water": 3032.5991,
    "acidification": 3.6687,
    "eutrophication": 1.4561,
    "biodiversity": 6.2487
  },
  {
    "category": "Soybean Oil",
    "name": "Soybean Oil",
    "keywords": [
      "soybean oil"
    ],
    "ghg": 5.9054,
    "land_use": 13.4569,
    "water_use": 681.3758,
    "scarcity_water": 53311.7073,
    "acidification": 19.1581,
    "eutrophication": 16.6435,
    "biodiversity": 776.9192
  },
  {
    "category": "Sunflower Oil",
    "name": "Sunflower Oil",
    "keywords": [
      "sunflower oil",
      "sunflower seeds"
    ],
    "ghg": 3.4204,
    "land_use": 15.6062,
    "water_use": 466.975,
    "scarcity_water": 30680.0342,
    "acidification": 22.545,
    "eutrophication": 29.0596,
    "biodiversity": 642.7619
  },
  {
    "category": "Tofu",
    "name": "Tofu",
    "keywords": [
      "tofu",
      "bean curd",
      "soy protein"
    ],
    "ghg": 2.883,
    "land_use": 2.8478,
    "water_use": 222.5209,
    "scarcity_water": 16303.3074,
    "acidification": 11.4583,
    "eutrophication": 7.9648,
    "biodiversity": 33.5965
  },
  {
    "category": "Tomatoes",
    "name": "Tomatoes",
    "keywords": [
      "tomato",
      "tomatoes",
      "cherry tomato"
    ],
    "ghg": 4.0822,
    "land_use": 1.3341,
    "water_use": 437.5609,
    "scarcity_water": 4282.2143,
    "acidification": 22.7267,
    "eutrophication": 9.9217,
    "biodiversity": 9.6337
  },
  {
    "category": "Wine",
    "name": "Wine",
    "keywords": [
      "wine",
      "red wine",
      "white wine",
      "rose",
      "champagne"
    ],
    "ghg": 1.6516,
    "land_use": 2.1347,
    "water_use": 34.4122,
    "scarcity_water": 658.7212,
    "acidification": 11.0794,
    "eutrophication": 4.8543,
    "biodiversity": 30.5945
  },
  {
    name: "Yogurt (Regular)",
    category: "Dairy",
    keywords: ["yogurt", "yoghurt", "kefir", "go-gurt", "yoplait", "dannon", "activia"],
    ghg: 3.8,
    eutrophication: 12.8,
    scarcity_water: 23500,
    land_use: 10.5,
    acidification: 24.0
  },
  {
    name: "Greek Yogurt (Strained)",
    category: "Dairy",
    keywords: ["greek yogurt", "skyr", "chobani", "fage", "oikos", "siggi", "strained yogurt"],
    ghg: 7.2,
    eutrophication: 24.5,
    scarcity_water: 44000,
    land_use: 19.5,
    acidification: 45.0
  },
  {
    name: "Cookies & Baked Sweets",
    category: "Snacks & Sweets",
    keywords: ["cookie", "cookies", "biscuit", "oreo", "chips ahoy", "brownie", "pastry", "cake", "donut", "muffin"],
    ghg: 4.6,
    eutrophication: 11.2,
    scarcity_water: 9800,
    land_use: 6.8,
    acidification: 16.5
  },
  {
    name: "Sugar Candy & Gummies",
    category: "Snacks & Sweets",
    keywords: ["candy", "gummy", "gummies", "skittles", "starburst", "sour patch", "lollipop", "hard candy", "sweets"],
    ghg: 3.2,
    eutrophication: 16.5,
    scarcity_water: 18500,
    land_use: 2.4,
    acidification: 18.0
  },
  {
    name: "Milk Chocolate Candy",
    category: "Snacks & Sweets",
    keywords: ["chocolate bar", "hershey", "snickers", "reese", "m&m", "kit kat", "twix", "milk chocolate", "candy bar"],
    ghg: 19.5,
    eutrophication: 48.0,
    scarcity_water: 14500,
    land_use: 36.0,
    acidification: 32.0
  }
];

