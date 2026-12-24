(() => {
  (function() {
    var STORAGE_KEY = "nk-theme";
    function readStoredTheme() {
      try {
        var value = window.localStorage.getItem(STORAGE_KEY);
        return value === "dark" || value === "light" ? value : null;
      } catch (error) {
        return null;
      }
    }
    function storeTheme(theme) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (error) {
      }
    }
    function currentTheme() {
      return document.body.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }
    function syncThemeButton() {
      var themeToggleBtn = document.getElementById("themeToggleBtn");
      var themeLabel = document.getElementById("themeLabel");
      var dark = currentTheme() === "dark";
      if (themeLabel) themeLabel.textContent = dark ? "Light" : "Dark";
      if (themeToggleBtn) {
        themeToggleBtn.setAttribute(
          "aria-label",
          dark ? "Switch to light theme" : "Switch to dark theme"
        );
      }
    }
    function applyTheme(theme) {
      document.body.setAttribute("data-theme", theme);
      syncThemeButton();
    }
    document.addEventListener("DOMContentLoaded", function() {
      var storedTheme = readStoredTheme();
      if (storedTheme) applyTheme(storedTheme);
      var themeToggleBtn = document.getElementById("themeToggleBtn");
      if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function() {
          var newTheme = currentTheme() === "dark" ? "light" : "dark";
          applyTheme(newTheme);
          storeTheme(newTheme);
          document.dispatchEvent(
            new CustomEvent("themechange", { detail: { theme: newTheme } })
          );
        });
      }
      var copyIcon = document.getElementById("copyIcon");
      var copyGlyph = copyIcon ? copyIcon.innerHTML : "";
      var checkGlyph = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>';
      function copyText(text, button, done) {
        function finishSuccess() {
          if (done) done();
          if (button && button.classList.contains("copy-btn")) {
            var previous = button.textContent;
            button.textContent = "Copied";
            setTimeout(function() {
              button.textContent = previous;
            }, 1600);
          }
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(finishSuccess).catch(function() {
          });
        }
      }
      var copyNpmBtn = document.getElementById("copyNpmBtn");
      if (copyNpmBtn) {
        copyNpmBtn.addEventListener("click", function() {
          copyText("npm i nepali-keyboard", copyNpmBtn, function() {
            if (copyIcon) {
              copyIcon.innerHTML = checkGlyph;
              setTimeout(function() {
                copyIcon.innerHTML = copyGlyph;
              }, 1800);
            }
          });
        });
      }
      document.querySelectorAll("[data-copy]").forEach(function(button) {
        button.addEventListener("click", function() {
          copyText(button.getAttribute("data-copy"), button);
        });
      });
      syncThemeButton();
    });
  })();
})();
