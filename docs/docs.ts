(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // Sidebar search filter
    var search = document.querySelector<HTMLInputElement>("#docsSearch");
    var sidebar = document.querySelector<HTMLElement>(".docs-sidebar");
    if (search && sidebar) {
      var items = Array.prototype.slice.call(
        sidebar.querySelectorAll(".docs-group li"),
      );
      var groups = Array.prototype.slice.call(
        sidebar.querySelectorAll(".docs-group"),
      );
      search.addEventListener("input", function () {
        var query = search.value.trim().toLowerCase();
        items.forEach(function (item) {
          item.hidden =
            query !== "" &&
            item.textContent.toLowerCase().indexOf(query) === -1;
        });
        groups.forEach(function (group) {
          var visible = Array.prototype.some.call(
            group.querySelectorAll("li"),
            function (item) {
              return !item.hidden;
            },
          );
          group.hidden = !visible;
        });
      });
    }

    // Highlight the current section in "On this page" and in the sidebar
    var tocLinks = Array.prototype.slice.call(
      document.querySelectorAll('.docs-toc a[href^="#"]'),
    );
    var sidebarSectionLinks = Array.prototype.slice.call(
      document.querySelectorAll('.docs-sidebar .docs-group a[href^="#"]'),
    );
    var introLink = Array.prototype.slice
      .call(document.querySelectorAll(".docs-sidebar .docs-group a"))
      .filter(function (link) {
        return link.getAttribute("href") === "./docs.html";
      })[0];

    function setSidebarActive(activeId) {
      if (!sidebarSectionLinks.length) return;
      sidebarSectionLinks.forEach(function (link) {
        if (activeId && link.getAttribute("href") === "#" + activeId) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
      if (introLink) {
        if (activeId) introLink.removeAttribute("aria-current");
        else introLink.setAttribute("aria-current", "page");
      }
    }

    if (tocLinks.length) {
      var entries = tocLinks
        .map(function (link) {
          return {
            link: link,
            target: document.getElementById(link.getAttribute("href").slice(1)),
          };
        })
        .filter(function (entry) {
          return entry.target;
        });

      var setActive = function () {
        if (!entries.length) return;
        var active = null;
        entries.forEach(function (entry) {
          if (entry.target.getBoundingClientRect().top <= 140) active = entry;
        });
        var atBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
        if (atBottom) active = entries[entries.length - 1];
        entries.forEach(function (entry) {
          entry.link.classList.toggle("active", entry === active);
        });
        setSidebarActive(
          active ? active.link.getAttribute("href").slice(1) : null,
        );
      };
      window.addEventListener("scroll", setActive, { passive: true });
      window.addEventListener("resize", setActive);
      window.addEventListener("hashchange", setActive);
      setActive();
    }
  });
})();
