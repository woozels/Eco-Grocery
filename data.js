const foodData = [
  {
    "category": "Apples",
    "name": "Apples",
    "keywords": [
      "apple",
      "apples",
      "granny smith",
      "gala apple"
    ],
    "ghg": 0.39,
    "land_use": 0.51,
    "water_use": 90.6,
    "eco_score": 10.0
  },
  {
    "category": "Bananas",
    "name": "Bananas",
    "keywords": [
      "banana",
      "bananas"
    ],
    "ghg": 0.84,
    "land_use": 3.64,
    "water_use": 124.96,
    "eco_score": 9.9
  },
  {
    "category": "Barley (Beer)",
    "name": "Barley (Beer)",
    "keywords": [
      "barley (beer)"
    ],
    "ghg": 1.08,
    "land_use": 0.62,
    "water_use": 24.31,
    "eco_score": 9.9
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
    "ghg": 1.35,
    "land_use": 8.84,
    "water_use": 726.47,
    "eco_score": 9.9
  },
  {
    "category": "Bovine Meat (beef herd)",
    "name": "Beef",
    "keywords": [
      "beef",
      "steak",
      "ground beef",
      "mince",
      "burger",
      "roast beef",
      "brisket"
    ],
    "ghg": 85.74,
    "land_use": 235.62,
    "water_use": 658.14,
    "eco_score": 1.0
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
    "ghg": 46.24,
    "land_use": 81.53,
    "water_use": 4183.22,
    "eco_score": 5.2
  },
  {
    "category": "Beet Sugar",
    "name": "Beet Sugar",
    "keywords": [
      "beet sugar"
    ],
    "ghg": 1.95,
    "land_use": 1.98,
    "water_use": 348.67,
    "eco_score": 9.8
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
      "blackberry",
      "cranberry"
    ],
    "ghg": 3.43,
    "land_use": 1.71,
    "water_use": 251.91,
    "eco_score": 9.7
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
      "crackers",
      "rye"
    ],
    "ghg": 1.21,
    "land_use": 3.28,
    "water_use": 217.31,
    "eco_score": 9.9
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
    "ghg": 0.73,
    "land_use": 1.06,
    "water_use": 188.41,
    "eco_score": 10.0
  },
  {
    "category": "Cane Sugar",
    "name": "Cane Sugar",
    "keywords": [
      "cane sugar"
    ],
    "ghg": 1.93,
    "land_use": 2.0,
    "water_use": 669.1,
    "eco_score": 9.8
  },
  {
    "category": "Cassava",
    "name": "Cassava",
    "keywords": [
      "cassava"
    ],
    "ghg": 0.32,
    "land_use": 0.94,
    "water_use": 0.0,
    "eco_score": 10.0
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
    "ghg": 25.11,
    "land_use": 28.35,
    "water_use": 4630.77,
    "eco_score": 7.4
  },
  {
    "category": "Poultry Meat",
    "name": "Chicken & Turkey",
    "keywords": [
      "chicken",
      "turkey",
      "poultry",
      "chicken breast",
      "chicken thigh",
      "roast chicken"
    ],
    "ghg": 11.35,
    "land_use": 14.35,
    "water_use": 1758.36,
    "eco_score": 8.8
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
      "clementine",
      "citrus"
    ],
    "ghg": 0.45,
    "land_use": 0.58,
    "water_use": 169.89,
    "eco_score": 10.0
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
    "ghg": 22.3,
    "land_use": 17.26,
    "water_use": 16.65,
    "eco_score": 7.7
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
    "ghg": 1.06,
    "land_use": 2.33,
    "water_use": 370.05,
    "eco_score": 9.9
  },
  {
    "category": "Dark Chocolate",
    "name": "Dark Chocolate / Cocoa",
    "keywords": [
      "chocolate",
      "cocoa",
      "dark chocolate",
      "cacao"
    ],
    "ghg": 46.07,
    "land_use": 75.6,
    "water_use": 63.1,
    "eco_score": 5.2
  },
  {
    "category": "Eggs",
    "name": "Eggs",
    "keywords": [
      "eggs",
      "egg",
      "free range eggs",
      "chicken eggs"
    ],
    "ghg": 4.22,
    "land_use": 7.73,
    "water_use": 921.81,
    "eco_score": 9.6
  },
  {
    "category": "Fish (farmed)",
    "name": "Farmed Fish",
    "keywords": [
      "fish",
      "salmon",
      "trout",
      "tilapia",
      "sea bass",
      "farmed fish"
    ],
    "ghg": 24.12,
    "land_use": 23.82,
    "water_use": 15063.36,
    "eco_score": 7.5
  },
  {
    "category": "Lamb & Mutton",
    "name": "Lamb & Mutton",
    "keywords": [
      "lamb",
      "mutton",
      "lamb chop",
      "leg of lamb"
    ],
    "ghg": 30.9,
    "land_use": 43.66,
    "water_use": 86.27,
    "eco_score": 6.8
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
      "skimmed milk",
      "full fat milk"
    ],
    "ghg": 3.11,
    "land_use": 3.01,
    "water_use": 490.1,
    "eco_score": 9.7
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
      "nut",
      "mixed nuts"
    ],
    "ghg": 2.16,
    "land_use": 14.12,
    "water_use": 4576.44,
    "eco_score": 9.8
  },
  {
    "category": "Oatmeal",
    "name": "Oat Milk / Oats",
    "keywords": [
      "oat milk",
      "oats",
      "oatmeal",
      "porridge",
      "rolled oats",
      "milk"
    ],
    "ghg": 1.84,
    "land_use": 5.32,
    "water_use": 307.32,
    "eco_score": 9.8
  },
  {
    "category": "Olive Oil",
    "name": "Olive Oil",
    "keywords": [
      "olive oil",
      "extra virgin",
      "olives"
    ],
    "ghg": 4.63,
    "land_use": 17.43,
    "water_use": 1520.6,
    "eco_score": 9.5
  },
  {
    "category": "Onions & Leeks",
    "name": "Onions & Leeks",
    "keywords": [
      "onion",
      "leek",
      "shallot",
      "spring onion",
      "scallion"
    ],
    "ghg": 0.43,
    "land_use": 0.33,
    "water_use": 31.98,
    "eco_score": 10.0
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
    "ghg": 0.81,
    "land_use": 0.87,
    "water_use": 465.15,
    "eco_score": 9.9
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
    "ghg": 1.95,
    "land_use": 0.69,
    "water_use": 181.11,
    "eco_score": 9.8
  },
  {
    "category": "Palm Oil",
    "name": "Palm Oil",
    "keywords": [
      "palm oil"
    ],
    "ghg": 4.61,
    "land_use": 2.79,
    "water_use": 6.5,
    "eco_score": 9.5
  },
  {
    "category": "Groundnuts",
    "name": "Peanuts",
    "keywords": [
      "peanut",
      "groundnut",
      "peanut butter"
    ],
    "ghg": 2.4,
    "land_use": 7.43,
    "water_use": 885.78,
    "eco_score": 9.8
  },
  {
    "category": "Peas",
    "name": "Peas",
    "keywords": [
      "peas"
    ],
    "ghg": 0.87,
    "land_use": 4.21,
    "water_use": 189.71,
    "eco_score": 9.9
  },
  {
    "category": "Pig Meat",
    "name": "Pork",
    "keywords": [
      "pork",
      "bacon",
      "ham",
      "sausage",
      "pork chop",
      "pulled pork"
    ],
    "ghg": 13.06,
    "land_use": 34.39,
    "water_use": 2151.08,
    "eco_score": 8.7
  },
  {
    "category": "Potatoes",
    "name": "Potatoes",
    "keywords": [
      "potato",
      "potatoes",
      "chips",
      "mashed potato",
      "sweet potato"
    ],
    "ghg": 0.4,
    "land_use": 0.81,
    "water_use": 96.72,
    "eco_score": 10.0
  },
  {
    "category": "Rapeseed Oil",
    "name": "Rapeseed / Canola Oil",
    "keywords": [
      "rapeseed oil",
      "canola oil",
      "vegetable oil"
    ],
    "ghg": 4.2,
    "land_use": 12.31,
    "water_use": 422.59,
    "eco_score": 9.6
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
    "ghg": 4.06,
    "land_use": 3.23,
    "water_use": 3368.24,
    "eco_score": 9.6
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
    "ghg": 0.44,
    "land_use": 0.46,
    "water_use": 16.4,
    "eco_score": 10.0
  },
  {
    "category": "Crustaceans (farmed)",
    "name": "Shrimp & Prawns",
    "keywords": [
      "shrimp",
      "prawn",
      "crayfish",
      "crustacean"
    ],
    "ghg": 37.02,
    "land_use": 5.27,
    "water_use": 7032.12,
    "eco_score": 6.1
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
    "ghg": 0.92,
    "land_use": 0.53,
    "water_use": 41.43,
    "eco_score": 9.9
  },
  {
    "category": "Soybean Oil",
    "name": "Soybean Oil",
    "keywords": [
      "soybean oil"
    ],
    "ghg": 5.91,
    "land_use": 13.46,
    "water_use": 681.38,
    "eco_score": 9.4
  },
  {
    "category": "Sunflower Oil",
    "name": "Sunflower Oil",
    "keywords": [
      "sunflower oil",
      "sunflower seeds"
    ],
    "ghg": 3.42,
    "land_use": 15.61,
    "water_use": 466.98,
    "eco_score": 9.7
  },
  {
    "category": "Tofu",
    "name": "Tofu",
    "keywords": [
      "tofu",
      "bean curd",
      "soy protein"
    ],
    "ghg": 2.88,
    "land_use": 2.85,
    "water_use": 222.52,
    "eco_score": 9.7
  },
  {
    "category": "Tomatoes",
    "name": "Tomatoes",
    "keywords": [
      "tomato",
      "tomatoes",
      "cherry tomato",
      "plum tomato",
      "vine tomato"
    ],
    "ghg": 4.08,
    "land_use": 1.33,
    "water_use": 437.56,
    "eco_score": 9.6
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
    "ghg": 1.65,
    "land_use": 2.13,
    "water_use": 34.41,
    "eco_score": 9.9
  }
];