fetch("nav.html")
  .then(function(response) {
    return response.text();
  })
  .then(function(html) {
    document.getElementById("nav-container").innerHTML = html;

    document.getElementById("hamburger-btn").addEventListener("click", function() {
      document.getElementById("side-menu").classList.add("open");
      document.getElementById("menu-overlay").classList.add("open");
    });

    document.getElementById("close-btn").addEventListener("click", function() {
      document.getElementById("side-menu").classList.remove("open");
      document.getElementById("menu-overlay").classList.remove("open");
    });

    document.getElementById("menu-overlay").addEventListener("click", function() {
      document.getElementById("side-menu").classList.remove("open");
      document.getElementById("menu-overlay").classList.remove("open");
    });
  });