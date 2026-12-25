$(function () {
  // 1. Hamburger menu
  $(".menu-button").on("click", function () {
    const open = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", open);
  });

  // 2. Dark/light mode. The saved choice is applied by the small script in each page's <head>.
  $(".theme-button").on("click", function () {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  });

  // 3. Print button
  $(".print-button").on("click", function () {
    window.print();
  });

  // 4. Skill bars start empty and fill when they scroll into view
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let $waiting = reduceMotion ? $() : $(".bar span").css("width", 0);

  function fillVisibleBars() {
    const screenBottom = $(window).scrollTop() + $(window).height();
    $waiting = $waiting.filter(function () {
      if ($(this).offset().top > screenBottom) return true; // not visible yet, keep waiting
      $(this).animate({ width: this.style.getPropertyValue("--level") }, 1000);
      return false;
    });
  }

  // 5. Back-to-top button appears after scrolling down
  $(window).on("scroll resize", function () {
    $(".to-top").toggle($(window).scrollTop() > 300);
    fillVisibleBars();
  }).trigger("scroll");

  // 6. Contact form validation
  const rules = {
    name: function (value) {
      return value.length >= 2 ? "" : "Enter your name (at least 2 letters).";
    },
    email: function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter a valid email, like name@example.com.";
    },
    message: function (value) {
      return value.length >= 10 ? "" : "Write a message of at least 10 characters.";
    }
  };

  $("#contact-form").on("submit", function (event) {
    event.preventDefault(); // stay on the page: there is no server to send to
    $(".success").prop("hidden", true);

    $.each(rules, function (id, check) {
      const error = check($("#" + id).val().trim());
      $("#" + id).attr("aria-invalid", error !== "");
      $("#" + id + "-error").text(error);
    });

    const $invalid = $(this).find("[aria-invalid='true']");
    if ($invalid.length) {
      $invalid.first().trigger("focus");
      return;
    }

    // .text() and not .html(), so typed HTML is shown as plain text and never runs
    $("#sender").text($("#name").val().trim());
    $(".success").prop("hidden", false);
    this.reset();
  });
});
