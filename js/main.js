(function ($) {
  "use strict";

  // Get Current Year
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // Bootstrap Tooltip
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
  });
  
  // Plans
  let plans = document.querySelectorAll(".plans");

  if (plans) {
    plans.forEach((el) => {
      let plansSelectors = el.querySelectorAll(".plans-selectors input"),
          plansRows = el.querySelectorAll(".plans-feats-row");
          
      plansSelectors.forEach((el, id) => {
        el.onclick = () => {
          if (el.checked == true) {
            plansRows.forEach((el) => {
              let plansFeats = el.querySelectorAll(".plans-feats-item");
  
              plansFeats.forEach((el) => {
                el.classList.remove("active");
              });
              plansFeats[id + 1].classList.add("active");
            });
          }
        };
      });
    });
  }

  // Sidebar Menu
  let sidebarMenu = document.querySelector(".sidebar-menu"),
      sidebarMenuIcon = document.querySelector(".menu-icon"),
      sidebarMenuClose = document.querySelector(".sidebar-menu-close"),
      sidebarOverlay = document.querySelector(".sidebar-menu .overlay");

  if (sidebarMenu) {
    sidebarMenuIcon.onclick = () => {
      sidebarMenu.classList.add("active");
    };
  
    sidebarOverlay.onclick = sidebarMenuClose.onclick = () => {
      sidebarMenu.classList.remove("active");
    };
  }

  // Categories Navbar
  let navbar = document.querySelector(".categories .nav-bar");
  
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 1) {
        navbar.classList.add("active");
      } else {
        navbar.classList.remove("active");
      }
    });
  }

  // Search
  let searchBox = document.querySelector(".search-box"),
      searchBoxResults = document.querySelector(".search-results"),
      searchBoxInput = document.querySelector(".search-box .search-box-input input"),
      searchBoxIcon = document.querySelector(".search-box-input-icon");

  if (searchBox) {
    // Don't Remove This
    searchBoxIcon.onclick = () => {
      searchBox.classList.toggle("active");
  
      window.addEventListener("click", (e) => {
        if (!e.target.closest(".search-box")) {
          searchBox.classList.remove("active");
        }
      });
    };
  
    // Remove This
    searchBoxInput.addEventListener("focusin", () => {
      searchBoxResults.classList.add("show");
    });
    // Remove This
    searchBoxInput.addEventListener("focusout", () => {
      searchBoxResults.classList.remove("show");
    });
  }

  // Episodes
  let seasonSelector = document.querySelector(".episodes .season-selector select"),
      season = document.querySelectorAll(".episodes .seasons .season");

  if (seasonSelector) {

    let selectSeason = () => {
      season.forEach((el) => {
        el.classList.remove("active");
        el.classList.remove("animated");
      });
      season[seasonSelector.value].classList.add("active");
  
      setTimeout(() => {
        season[seasonSelector.value].classList.add("animated");
      }, 0);
    };
  
    seasonSelector.onchange = () => {
      selectSeason();
    };
    
    window.addEventListener("load", selectSeason);

  }

})(jQuery);