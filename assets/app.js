(function () {
  var root = document.documentElement;
  var STORAGE_KEY = "craftdock-theme";

  function applyTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    root.dataset.theme = next;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", next === "dark" ? "#040d12" : "#f8f7f5");
  }

  function currentTheme() {
    return root.dataset.theme === "dark" ? "dark" : "light";
  }

  // Theme toggles (desktop + mobile, any page)
  Array.prototype.forEach.call(document.querySelectorAll(".js-theme"), function (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    });
  });

  // Mobile navigation
  var menuBtn = document.querySelector(".js-menu");
  var mobileNav = document.getElementById("mobileNav");
  if (menuBtn && mobileNav) {
    function setMenu(open) {
      mobileNav.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    menuBtn.addEventListener("click", function () {
      setMenu(!mobileNav.classList.contains("is-open"));
    });
    Array.prototype.forEach.call(mobileNav.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
  }

  // Copy buttons
  Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (btn) {
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy") || "";
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "已复制";
        setTimeout(function () { btn.textContent = old; }, 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        try {
          var area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
          done();
        } catch (e) {}
      }
    });
  });

  // Reveal on scroll
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (revealItems.length) {
    if ("IntersectionObserver" in window) {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
      revealItems.forEach(function (item) { revealObserver.observe(item); });
    } else {
      revealItems.forEach(function (item) { item.classList.add("is-visible"); });
    }
  }

  // Docs: highlight sidebar + toc link of the section in view
  var docsLinks = Array.prototype.slice.call(document.querySelectorAll(".docs-side a[href^='#'], .docs-toc a[href^='#']"));
  if (docsLinks.length && "IntersectionObserver" in window) {
    var map = {};
    var targets = [];
    docsLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if (!el) return;
      if (!map[id]) { map[id] = []; targets.push(el); }
      map[id].push(link);
    });
    if (targets.length) {
      var docObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          docsLinks.forEach(function (link) { link.classList.remove("is-active"); });
          (map[entry.target.id] || []).forEach(function (link) { link.classList.add("is-active"); });
        });
      }, { rootMargin: "-18% 0px -70% 0px", threshold: 0 });
      targets.forEach(function (el) { docObserver.observe(el); });
    }
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
