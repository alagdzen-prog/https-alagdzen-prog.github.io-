(function () {
  var form = document.getElementById("savings-calc");
  if (!form) return;

  var locale = form.getAttribute("data-locale") || "de-AT";
  var money = new Intl.NumberFormat(locale, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  var number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });

  function value(name) {
    var field = form.elements[name];
    var raw = field ? String(field.value).replace(",", ".") : "";
    var parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function setText(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = text;
  }

  function calculate() {
    var km = Math.max(0, value("km"));
    var years = Math.max(0, value("years"));
    var homePrice = Math.max(0, value("homePrice"));
    var scShare = Math.min(100, Math.max(0, value("scShare"))) / 100;
    var scPrice = Math.max(0, value("scPrice"));
    var kwh = Math.max(0, value("kwh"));
    var petrol = Math.max(0, value("petrol"));
    var litres = Math.max(0, value("litres"));

    var distance = km * years;
    var energy = distance * (kwh / 100);
    var homeEnergy = energy * (1 - scShare);
    var scEnergy = energy * scShare;
    var evCost = homeEnergy * homePrice + scEnergy * scPrice;
    var fuelLitres = distance * (litres / 100);
    var fuelCost = fuelLitres * petrol;
    var savings = fuelCost - evCost;

    setText("out-ev", money.format(evCost));
    setText("out-fuel", money.format(fuelCost));
    setText("out-save", money.format(savings));
    setText("out-kwh", number.format(energy) + " kWh");
    setText("out-l", number.format(fuelLitres) + " l");
  }

  form.addEventListener("input", calculate);
  form.addEventListener("change", calculate);
  calculate();
})();
