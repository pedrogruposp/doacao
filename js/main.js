(function () {
  var copyBtn = document.getElementById("copy-pix");
  if (copyBtn) {
    var original = copyBtn.textContent;
    copyBtn.addEventListener("click", function () {
      var value = copyBtn.getAttribute("data-value");
      var done = function () {
        copyBtn.textContent = "Chave copiada!";
        copyBtn.disabled = true;
        copyBtn.classList.remove("bg-action", "hover:bg-action/85", "active:bg-action/70");
        copyBtn.classList.add("bg-success");
        setTimeout(function () {
          copyBtn.textContent = original;
          copyBtn.disabled = false;
          copyBtn.classList.remove("bg-success");
          copyBtn.classList.add("bg-action", "hover:bg-action/85", "active:bg-action/70");
        }, 2000);
      };
      var fallback = function () {
        var area = document.createElement("textarea");
        area.value = value;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
        done();
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, fallback);
      } else {
        fallback();
      }
    });
  }

  var typeButtons = document.querySelectorAll("[data-card-type]");
  var activeCls = ["bg-action", "text-action-foreground", "shadow-sm"];
  var idleCls = ["text-muted-foreground", "hover:text-foreground"];
  typeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      typeButtons.forEach(function (b) {
        var on = b === btn;
        b.setAttribute("aria-pressed", on ? "true" : "false");
        activeCls.forEach(function (c) { b.classList.toggle(c, on); });
        idleCls.forEach(function (c) { b.classList.toggle(c, !on); });
      });
    });
  });

  var number = document.getElementById("card-number");
  number.addEventListener("input", function () {
    number.value = number.value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  });
  var expiry = document.getElementById("card-expiry");
  expiry.addEventListener("input", function () {
    var d = expiry.value.replace(/\D/g, "").slice(0, 4);
    expiry.value = d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  });
  var cvv = document.getElementById("card-cvv");
  cvv.addEventListener("input", function () {
    cvv.value = cvv.value.replace(/\D/g, "").slice(0, 4);
  });

  document.getElementById("pay").addEventListener("click", function () {
    document.getElementById("pay-status").hidden = false;
  });
})();
