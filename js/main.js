(function () {
  "use strict";

  var CONFIG = {
    brand: "MVUA Spa",
    phone: {
      display: "0716 869 604",
      international: "+254716869604",
      whatsapp: "254716869604"
    },
    inSpa: {
      name: "MVUA Spa - In-House Experience",
      shortName: "At Our Spa",
      cardTitle: "At Our Spa",
      address: "Shopper's Paradise, Penthouse (Top Floor), Kenyatta Avenue, Nakuru CBD",
      addressLines: ["Shopper's Paradise, Penthouse (Top Floor)", "Kenyatta Avenue, Nakuru CBD"],
      mapQuery: "Shopper's Paradise, Kenyatta Avenue, Nakuru CBD"
    },
    mobile: {
      name: "MVUA On The Move - Mobile Spa",
      shortName: "At Your Place",
      cardTitle: "At Your Place",
      serviceArea: "Nakuru Town and surroundings",
      placeTypes: ["Home", "Hotel", "Office", "Airbnb", "Guest house"],
      description: "We come to you with towels, oils, a treatment bed and products."
    },
    services: [
      { id: "massage", name: "Massage", spaPrice: "Price on request", mobilePrice: "Price on request", mobileAvailable: true },
      { id: "facials", name: "Facials", spaPrice: "Price on request", mobilePrice: "Price on request", mobileAvailable: true },
      { id: "mani-pedi", name: "Manicure & Pedicure", spaPrice: "Price on request", mobilePrice: "Price on request", mobileAvailable: true },
      { id: "body-scrub", name: "Body Scrub", spaPrice: "Price on request", mobilePrice: "Price on request", mobileAvailable: true },
      { id: "waxing", name: "Waxing", spaPrice: "Price on request", mobilePrice: "Price on request", mobileAvailable: true },
      { id: "steam", name: "Steam", spaPrice: "Price on request", mobilePrice: null, mobileAvailable: false, note: "At Spa only · to be confirmed" }
    ],
    about: {
      motto: "Inner Peace, Outer Beauty",
      since: 2018,
      facts: ["Two VIP private rooms", "One VIP couple's room", "Relaxation lounge with free WiFi", "Hot shower"],
      products: ["D'Vine", "Jua", "Cinnabar Green"]
    },
    website: "https://mvua.co.ke"
  };

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var saveData = Boolean(connection && connection.saveData);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function renderExperiences() {
    var container = document.getElementById("experience-cards");
    if (!container) return;

    container.innerHTML = [
      '<article class="experience-card experience-spa">',
      '<div class="photo-placeholder photo-spa" role="img" aria-label="Spa room photo placeholder">',
      '<span class="placeholder-icon" aria-hidden="true">◌</span><strong>Spa room photo to be supplied</strong>',
      '</div>',
      '<div class="experience-body"><p class="card-label">IN-HOUSE EXPERIENCE</p>',
      '<h3>' + escapeHtml(CONFIG.inSpa.cardTitle) + '</h3>',
      '<p class="experience-description">' + escapeHtml(CONFIG.inSpa.address) + '</p>',
      '<p class="offer-includes">A calm visit at our Nakuru CBD spa.</p>',
      '<a class="button button-spa" href="#book" data-book="spa">Book In-Spa Visit <span aria-hidden="true">↗</span></a>',
      '</div></article>',
      '<article class="experience-card experience-mobile">',
      '<div class="photo-placeholder photo-mobile" role="img" aria-label="Mobile spa treatment photo placeholder">',
      '<span class="placeholder-icon" aria-hidden="true">⌂</span><strong>Mobile session photo to be supplied</strong>',
      '</div>',
      '<div class="experience-body"><p class="card-label">MOBILE SPA · WE COME TO YOU</p>',
      '<h3>' + escapeHtml(CONFIG.mobile.cardTitle) + '</h3>',
      '<p class="experience-description">' + escapeHtml(CONFIG.mobile.description) + '</p>',
      '<p class="offer-includes">Home, hotel, office, Airbnb or guest house in ' + escapeHtml(CONFIG.mobile.serviceArea) + '.</p>',
      '<a class="button button-mobile" href="#book" data-book="mobile">Book Mobile Spa - We Come To You <span aria-hidden="true">↗</span></a>',
      '</div></article>'
    ].join("");
  }

  function renderServices() {
    var container = document.getElementById("service-list");
    if (!container) return;

    container.innerHTML = CONFIG.services.map(function (service) {
      var mobilePrice = service.mobileAvailable ? service.mobilePrice : "Not available";
      var note = service.note ? '<p class="service-note">' + escapeHtml(service.note) + "</p>" : "";
      return [
        '<article class="service-row' + (service.mobileAvailable ? "" : " service-spa-only") + '">',
        '<div class="service-name"><h3>' + escapeHtml(service.name) + "</h3>" + note + "</div>",
        '<div class="service-price price-spa"><span>At Spa</span><strong>' + escapeHtml(service.spaPrice) + "</strong></div>",
        '<div class="service-price price-mobile"><span>On The Move</span><strong>' + escapeHtml(mobilePrice) + "</strong></div>",
        "</article>"
      ].join("");
    }).join("");
  }

  function renderAbout() {
    var since = document.getElementById("open-since");
    var facts = document.getElementById("about-facts");
    var products = document.getElementById("product-list");
    var motto = document.getElementById("about-motto");
    if (since) since.textContent = String(CONFIG.about.since);
    if (motto) motto.textContent = CONFIG.about.motto;
    if (facts) {
      facts.innerHTML = CONFIG.about.facts.map(function (fact) {
        return "<span>" + escapeHtml(fact) + "</span>";
      }).join("");
    }
    if (products) products.textContent = CONFIG.about.products.join(", ");
    var spaChoice = document.getElementById("where-spa-label");
    if (spaChoice) spaChoice.textContent = CONFIG.inSpa.addressLines[0];
  }

  function renderContact() {
    var offers = document.getElementById("contact-offers");
    var footerOffers = document.getElementById("footer-offers");
    var query = encodeURIComponent(CONFIG.inSpa.mapQuery);
    var mapUrl = "https://www.google.com/maps/search/?api=1&query=" + query;
    var embedUrl = "https://maps.google.com/maps?q=" + query + "&z=15&output=embed";
    var whatsappUrl = "https://wa.me/" + CONFIG.phone.whatsapp;
    var phoneUrl = "tel:" + CONFIG.phone.international;

    if (offers) {
      offers.innerHTML = [
        '<article class="contact-offer contact-spa"><p class="card-label">IN-HOUSE EXPERIENCE</p>',
        "<h3>" + escapeHtml(CONFIG.inSpa.name) + "</h3>",
        "<p>" + escapeHtml(CONFIG.inSpa.address) + "</p>",
        '<a class="contact-action" href="' + phoneUrl + '">Call ' + escapeHtml(CONFIG.phone.display) + "</a>",
        '<a class="button button-spa" href="#book" data-book="spa">Book In-Spa Visit</a></article>',
        '<article class="contact-offer contact-mobile"><p class="card-label">MOBILE SPA · WE COME TO YOU</p>',
        "<h3>" + escapeHtml(CONFIG.mobile.name) + "</h3>",
        "<p>" + escapeHtml(CONFIG.mobile.serviceArea) + " · Home, hotel, office, Airbnb or guest house.</p>",
        '<a class="contact-action" href="' + whatsappUrl + '" target="_blank" rel="noopener noreferrer">WhatsApp ' + escapeHtml(CONFIG.phone.display) + " ↗</a>",
        '<a class="button button-mobile" href="#book" data-book="mobile">Book Mobile Spa - We Come To You</a></article>'
      ].join("");
    }

    if (footerOffers) {
      footerOffers.innerHTML = [
        '<a class="footer-offer footer-spa" href="#book" data-book="spa">In-Spa Visit <span>' + escapeHtml(CONFIG.inSpa.addressLines[0]) + "</span></a>",
        '<a class="footer-offer footer-mobile" href="#book" data-book="mobile">On The Move <span>' + escapeHtml(CONFIG.mobile.serviceArea) + "</span></a>"
      ].join("");
    }

    var map = document.getElementById("spa-map");
    var mapLink = document.getElementById("map-link");
    if (map) map.src = embedUrl;
    if (mapLink) map.href = mapUrl;
  }

  function renderStructuredData() {
    var schema = {
      "@context": "https://schema.org",
      "@type": "DaySpa",
      "name": CONFIG.brand,
      "url": CONFIG.website,
      "telephone": CONFIG.phone.international,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": CONFIG.inSpa.address,
        "addressLocality": "Nakuru",
        "addressCountry": "KE"
      },
      "areaServed": {
        "@type": "City",
        "name": "Nakuru"
      },
      "makesOffer": [
        {
          "@type": "Offer",
          "name": CONFIG.inSpa.name,
          "itemOffered": {
            "@type": "Service",
            "name": "In-house spa experience",
            "availableChannel": {
              "@type": "ServiceChannel",
              "serviceLocation": {
                "@type": "Place",
                "name": CONFIG.inSpa.address
              }
            }
          }
        },
        {
          "@type": "Offer",
          "name": CONFIG.mobile.name,
          "itemOffered": {
            "@type": "Service",
            "name": "Mobile spa experience",
            "areaServed": CONFIG.mobile.serviceArea,
            "description": CONFIG.mobile.description
          }
        }
      ]
    };
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  function initializeNavigation() {
    var toggle = document.querySelector(".menu-toggle");
    var navigation = document.getElementById("primary-navigation");
    if (!toggle || !navigation) return;

    function setMenuOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      navigation.classList.toggle("is-open", open);
    }

    toggle.addEventListener("click", function () {
      setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    navigation.addEventListener("click", function (event) {
      if (event.target.closest("a, button")) setMenuOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenuOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) setMenuOpen(false);
    }, { passive: true });
  }

  function initializeHeroVideo() {
    var hero = document.querySelector(".hero");
    var video = document.getElementById("ambient-video");
    var source = video && video.querySelector("source");
    var atmosphere = document.querySelector(".hero-atmosphere");
    if (!hero || !video || !source || !atmosphere || reducedMotion || saveData) return;

    var visible = false;

    function syncPlayback() {
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      if (!source.src) {
        var src = source.getAttribute("data-src");
        if (!src) {
          console.error("MVUA hero video source is missing.");
          return;
        }
        source.src = src;
        video.load();
      }
      var playResult = video.play();
      if (playResult && typeof playResult.catch === "function") {
        playResult.catch(function (error) {
          console.warn("MVUA hero video could not start; the poster remains visible.", error);
        });
      }
    }

    video.addEventListener("playing", function () {
      atmosphere.classList.add("is-playing");
    });
    video.addEventListener("pause", function () {
      atmosphere.classList.remove("is-playing");
    });
    video.addEventListener("error", function () {
      console.error("MVUA hero video failed to load; the poster remains visible.", video.error);
    });
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          syncPlayback();
        });
      }, { threshold: 0.01 });
      observer.observe(hero);
    } else {
      visible = true;
      syncPlayback();
    }
    document.addEventListener("visibilitychange", function () {
      visible = !document.hidden && hero.getBoundingClientRect().bottom > 0 && hero.getBoundingClientRect().top < window.innerHeight;
      syncPlayback();
    });
  }

  function initializeRain() {
    var container = document.getElementById("rain-field");
    if (!container || reducedMotion || saveData) return;
    var count = window.matchMedia("(max-width: 760px)").matches ? 12 : 24;
    for (var index = 0; index < count; index += 1) {
      var drop = document.createElement("span");
      drop.className = "rain-drop";
      drop.style.setProperty("--rain-x", (Math.random() * 100).toFixed(2) + "%");
      drop.style.setProperty("--rain-delay", (-Math.random() * 9).toFixed(2) + "s");
      drop.style.setProperty("--rain-speed", (6 + Math.random() * 6).toFixed(2) + "s");
      container.appendChild(drop);
    }
  }

  function initializeBooking() {
    var form = document.getElementById("booking-form");
    var mobileFields = document.getElementById("mobile-fields");
    var placeType = document.getElementById("place-type");
    var locationDetail = document.getElementById("location-detail");
    var serviceSelect = document.getElementById("service");
    var dateInput = document.getElementById("preferred-date");
    var confirmation = document.getElementById("form-confirmation");
    var whatsappFallback = document.getElementById("whatsapp-fallback");
    var submitButton = document.getElementById("submit-booking");
    if (!form || !mobileFields || !serviceSelect || !dateInput) return;

    placeType.innerHTML = '<option value="">Choose a place</option>' + CONFIG.mobile.placeTypes.map(function (place) {
      return '<option value="' + escapeHtml(place) + '">' + escapeHtml(place) + "</option>";
    }).join("");

    function selectedWhere() {
      var selected = form.querySelector('input[name="where"]:checked');
      return selected ? selected.value : "";
    }

    function updateServiceOptions() {
      var current = serviceSelect.value;
      var mobile = selectedWhere() === "mobile";
      var available = CONFIG.services.filter(function (service) {
        return !mobile || service.mobileAvailable;
      });
      serviceSelect.innerHTML = '<option value="">Choose a service</option>' + available.map(function (service) {
        return '<option value="' + escapeHtml(service.id) + '">' + escapeHtml(service.name) + "</option>";
      }).join("");
      if (available.some(function (service) { return service.id === current; })) {
        serviceSelect.value = current;
      }
    }

    function updateWhere() {
      var mobile = selectedWhere() === "mobile";
      mobileFields.hidden = !mobile;
      placeType.disabled = !mobile;
      locationDetail.disabled = !mobile;
      placeType.required = mobile;
      locationDetail.required = mobile;
      mobileFields.classList.toggle("is-mobile", mobile);
      var submit = submitButton;
      if (submit) {
        submit.classList.toggle("button-mobile", mobile);
        submit.classList.toggle("button-spa", !mobile);
      }
      updateServiceOptions();
      clearErrors();
      if (confirmation) confirmation.hidden = true;
    }

    function localDateString(date) {
      var year = date.getFullYear();
      var month = String(date.getMonth() + 1).padStart(2, "0");
      var day = String(date.getDate()).padStart(2, "0");
      return year + "-" + month + "-" + day;
    }
    dateInput.min = localDateString(new Date());

    function setError(id, message) {
      var error = document.getElementById(id);
      if (error) error.textContent = message;
    }

    function clearErrors() {
      ["where-error", "place-type-error", "location-detail-error", "service-error", "date-error", "time-error", "name-error", "phone-error"].forEach(function (id) {
        setError(id, "");
      });
      form.querySelectorAll("[aria-invalid='true']").forEach(function (field) {
        field.removeAttribute("aria-invalid");
      });
    }

    function markInvalid(field, errorId, message) {
      field.setAttribute("aria-invalid", "true");
      setError(errorId, message);
    }

    function validKenyanPhone(value) {
      var normalized = value.replace(/[\s()-]/g, "");
      return /^(?:0[17]\d{8}|\+?254[17]\d{8})$/.test(normalized);
    }

    function validate() {
      clearErrors();
      var valid = true;
      var mobile = selectedWhere() === "mobile";
      var selectedService = CONFIG.services.find(function (service) {
        return service.id === serviceSelect.value;
      });
      if (mobile && !placeType.value) {
        markInvalid(placeType, "place-type-error", "Choose where you would like us to visit.");
        valid = false;
      }
      if (mobile && !locationDetail.value.trim()) {
        markInvalid(locationDetail, "location-detail-error", "Enter the area and a nearby landmark.");
        valid = false;
      }
      if (!selectedService || (mobile && !selectedService.mobileAvailable)) {
        markInvalid(serviceSelect, "service-error", "Choose a service for this experience.");
        valid = false;
      }
      if (!dateInput.value) {
        markInvalid(dateInput, "date-error", "Choose a preferred date.");
        valid = false;
      } else if (dateInput.value < localDateString(new Date())) {
        markInvalid(dateInput, "date-error", "Choose today or a future date.");
        valid = false;
      }
      var timeInput = document.getElementById("preferred-time");
      if (!timeInput.value) {
        markInvalid(timeInput, "time-error", "Choose a preferred time.");
        valid = false;
      }
      var nameInput = document.getElementById("guest-name");
      if (!nameInput.value.trim()) {
        markInvalid(nameInput, "name-error", "Enter your name.");
        valid = false;
      }
      var phoneInput = document.getElementById("guest-phone");
      if (!phoneInput.value.trim()) {
        markInvalid(phoneInput, "phone-error", "Enter your phone number.");
        valid = false;
      } else if (!validKenyanPhone(phoneInput.value)) {
        markInvalid(phoneInput, "phone-error", "Use a Kenyan number: 07xx, 01xx or +254.");
        valid = false;
      }
      if (!selectedWhere()) {
        setError("where-error", "Choose in-spa or mobile spa.");
        valid = false;
      }
      return valid;
    }

    form.querySelectorAll('input[name="where"]').forEach(function (radio) {
      radio.addEventListener("change", updateWhere);
    });
    form.querySelectorAll("input, select").forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.hasAttribute("aria-invalid")) {
          field.removeAttribute("aria-invalid");
          var errorId = field.getAttribute("aria-describedby");
          if (errorId) setError(errorId.split(" ")[0], "");
        }
      });
      field.addEventListener("change", function () {
        if (field.hasAttribute("aria-invalid")) {
          field.removeAttribute("aria-invalid");
          var errorId = field.getAttribute("aria-describedby");
          if (errorId) setError(errorId.split(" ")[0], "");
        }
      });
    });

    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-book]");
      if (!trigger) return;
      var choice = trigger.getAttribute("data-book") === "mobile" ? "mobile" : "spa";
      var radio = form.querySelector('input[name="where"][value="' + choice + '"]');
      if (radio) {
        radio.checked = true;
        updateWhere();
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate()) {
        var firstInvalid = form.querySelector("[aria-invalid='true']");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var mobile = selectedWhere() === "mobile";
      var service = CONFIG.services.find(function (item) { return item.id === serviceSelect.value; });
      var location = mobile
        ? CONFIG.mobile.shortName + " at " + placeType.value + ", " + locationDetail.value.trim()
        : CONFIG.inSpa.shortName + " - " + CONFIG.inSpa.address;
      var message = "Hello MVUA, I'd like to book: " + service.name + ", " + location + ", " + dateInput.value + " " + document.getElementById("preferred-time").value + ". Name: " + document.getElementById("guest-name").value.trim() + ". Phone: " + document.getElementById("guest-phone").value.trim() + ".";
      var url = "https://wa.me/" + CONFIG.phone.whatsapp + "?text=" + encodeURIComponent(message);

      if (whatsappFallback) whatsappFallback.href = url;
      if (confirmation) confirmation.hidden = false;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    updateWhere();
  }

  function initializeYear() {
    var year = document.getElementById("current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  renderExperiences();
  renderServices();
  renderAbout();
  renderContact();
  renderStructuredData();
  initializeNavigation();
  initializeHeroVideo();
  initializeRain();
  initializeBooking();
  initializeYear();
})();
