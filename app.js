console.log("app.js is loaded!");

const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
const results = document.getElementById("results");

// Weights for overall eco score
const weights = {
  ghg: 0.35,
  land: 0.25,
  biodiversity: 0.15,
  acidification: 0.10,
  eutrophication: 0.08,
  scarcity_water: 0.07
};

// Thresholds for low/medium/high labels
const thresholds = {
  ghg:           { low: 3,    high: 15    },
  land_use:      { low: 4,    high: 11    },
  water_use:     { low: 300,  high: 600   },
  scarcity_water:{ low: 6000, high: 22477 },
  acidification: { low: 15,   high: 45    },
  eutrophication:{ low: 5,    high: 20    }
};

function getLabel(value, metric) {
  if (value === null) return "N/A";
  const t = thresholds[metric];
  if (value < t.low) return "Low";
  if (value < t.high) return "Medium";
  return "High";
}

function getLabelColor(label) {
  if (label === "Low") return "#2d6a4f";
  if (label === "Medium") return "#e9a800";
  if (label === "High") return "#c1121f";
  return "#888";
}

searchBtn.addEventListener("click", function() {
  const query = searchBox.value.toLowerCase();
  const matches = foodData.filter(function(food) {
    return food.keywords.some(function(keyword) {
      return keyword.includes(query);
    });
  });
  displayResults(matches);
});

function displayResults(matches) {
  if (matches.length === 0) {
    results.innerHTML = "<p>No results found. Try another search!</p>";
    return;
  }

  let html = "<h2>Results</h2>";

  matches.forEach(function(food) {
    const ghgLabel = getLabel(food.ghg, "ghg");
    const landLabel = getLabel(food.land_use, "land_use");
    const waterLabel = getLabel(food.water_use, "water_use");

    html += `
      <div class="result-card">
        <h3>${food.name}</h3>
        <div class="metrics">
          <div class="metric">
            <span>CO2e</span>
            <span style="color:${getLabelColor(ghgLabel)}">${ghgLabel}</span>
            <span>${food.ghg !== null ? food.ghg + " kg" : "N/A"}</span>
          </div>
          <div class="metric">
            <span>Land Use</span>
            <span style="color:${getLabelColor(landLabel)}">${landLabel}</span>
            <span>${food.land_use !== null ? food.land_use + " m²" : "N/A"}</span>
          </div>
          <div class="metric">
            <span>Water Use</span>
            <span style="color:${getLabelColor(waterLabel)}">${waterLabel}</span>
            <span>${food.water_use !== null ? food.water_use + " L" : "N/A"}</span>
          </div>
        </div>
      </div>
    `;
  });

  results.innerHTML = html;
}