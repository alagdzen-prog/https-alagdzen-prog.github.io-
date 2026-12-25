(function () {
  var toast = document.getElementById("toast");
  var failMessage = document.body.getAttribute("data-copy-fail") || "Copy failed";
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.hidden = false;
    toast.textContent = message;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
    }, 2200);
  }

  function fallbackCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return fallbackCopy(text);
        }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var original = button.textContent;
    button.addEventListener("click", function () {
      var value = button.getAttribute("data-copy") || "";
      var copiedLabel = button.getAttribute("data-copied") || original;
      copyText(value).then(function (ok) {
        if (!ok) {
          showToast(failMessage);
          return;
        }
        button.textContent = copiedLabel;
        showToast(copiedLabel);
        window.setTimeout(function () {
          button.textContent = original;
        }, 1800);
      });
    });
  });

  document.addEventListener("click", function (event) {
    document.querySelectorAll(".lang-switcher[open]").forEach(function (menu) {
      if (!menu.contains(event.target)) {
        menu.removeAttribute("open");
      }
    });
  });
})();
