(function () {
  "use strict";

  var SERVICES = {
    "diagnostics": { name: "Диагностика", price: 900 },
    "laptop-cleanup": { name: "Чистка ноутбука", price: 1500 },
    "software-reinstall": { name: "Переустановка ПО", price: 1000 },
    "battery-replacement": { name: "Замена батареи", price: 2200 }
  };

  var form = document.getElementById("draft-form");
  var statusEl = document.getElementById("contact-status");
  var contactEl = document.getElementById("contact");
  var priceEl = document.getElementById("current-price-value");
  var draftEl = document.getElementById("draft");

  var draft = null;

  function formatPrice(value) {
    return value.toLocaleString("ru-RU") + " ₽";
  }

  function selectedService() {
    var checked = form.querySelector('input[name="service"]:checked');
    return checked ? checked.value : null;
  }

  function showPrice() {
    var key = selectedService();
    if (!key || !SERVICES[key]) {
      priceEl.textContent = "услуга не выбрана";
      return;
    }
    priceEl.textContent = SERVICES[key].name + " — " + formatPrice(SERVICES[key].price);
  }

  function setStatus(message, type, contactFault) {
    statusEl.textContent = message || "";
    statusEl.className = "status" + (type ? " " + type : "");
    contactEl.setAttribute("aria-invalid", contactFault ? "true" : "false");
  }

  function clearDraft() {
    if (draft === null) {
      return;
    }
    draft = null;
    renderDraft();
    if (statusEl.className.indexOf("ok") !== -1) {
      setStatus("Данные изменились — соберите черновик заново.");
    }
  }

  function renderDraft() {
    if (!draft) {
      draftEl.innerHTML = '<p class="draft-empty" id="draft-empty">Черновик пока не собран.</p>';
      return;
    }

    var items = [
      ["Услуга", draft.serviceName],
      ["Цена за работу", formatPrice(draft.price)],
      ["Контакт", draft.contact]
    ];

    var list = document.createElement("dl");
    list.className = "draft-list";

    items.forEach(function (pair) {
      var row = document.createElement("div");
      row.className = "draft-row";

      var term = document.createElement("dt");
      term.textContent = pair[0];

      var desc = document.createElement("dd");
      desc.textContent = pair[1];

      row.appendChild(term);
      row.appendChild(desc);
      list.appendChild(row);
    });

    var note = document.createElement("p");
    note.className = "draft-note";
    note.textContent = "Черновик хранится только в памяти страницы и исчезнет после обновления.";

    draftEl.innerHTML = "";
    draftEl.appendChild(list);
    draftEl.appendChild(note);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var key = selectedService();
    var contact = contactEl.value.trim();

    if (!key) {
      setStatus("Сначала выберите услугу — без неё черновик не собрать.", "error", false);
      showPrice();
      return;
    }

    if (contact === "") {
      setStatus("Введите контакт, чтобы собрать черновик.", "error", true);
      contactEl.focus();
      return;
    }

    setStatus("Черновик собран.", "ok", false);
    draft = {
      serviceName: SERVICES[key].name,
      price: SERVICES[key].price,
      contact: contact
    };
    renderDraft();
  });

  form.addEventListener("change", function (event) {
    if (event.target.name === "service") {
      showPrice();
      clearDraft();
      if (contactEl.getAttribute("aria-invalid") === "true" && contactEl.value.trim() !== "") {
        setStatus("");
      }
    }
  });

  contactEl.addEventListener("input", function () {
    clearDraft();
    if (contactEl.getAttribute("aria-invalid") === "true" && contactEl.value.trim() !== "") {
      setStatus("");
    }
  });

  showPrice();
  renderDraft();
})();
