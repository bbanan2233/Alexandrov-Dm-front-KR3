// На узком экране меню раскрывается кнопкой. Без JS видны все ссылки.
const nav = document.querySelector(".site-nav");
const toggle = nav.querySelector(".menu-toggle");
toggle.hidden = false;

function closeMenu() {
  toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
  const expanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!expanded));
});
nav.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    toggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (!nav.contains(event.target)) closeMenu();
});
document.addEventListener("focusin", (event) => {
  if (!nav.contains(event.target)) closeMenu();
});
window.matchMedia("(min-width: 56rem)").addEventListener("change", closeMenu);

// showModal ограничивает фокус, обрабатывает Escape и возвращает фокус при закрытии.
const dialog = document.querySelector("#info-dialog");
if (dialog) {
  const openButton = document.querySelector("[data-open-dialog]");
  openButton.hidden = false;
  openButton.addEventListener("click", () => dialog.showModal());
  dialog.querySelectorAll("[data-close-dialog]").forEach((button) => {
    button.addEventListener("click", () => dialog.close());
  });
}

// В боковой колонке раскрываем категории. Саму фильтрацию выполняет CSS.
const filter = document.querySelector(".filter");
if (filter) {
  const wide = window.matchMedia("(min-width: 64rem)");
  filter.open = wide.matches;
  wide.addEventListener("change", () => { filter.open = wide.matches; });

  function showCategory() {
    const current = filter.querySelector(":checked");
    document.querySelector("#catalog-title").textContent = current.labels[0].textContent.trim();
  }

  filter.addEventListener("change", showCategory);
  window.addEventListener("pageshow", showCategory);
}

// При переходе со страницы товара подставляем только известную модель.
const product = document.querySelector("#product");
if (product) {
  const id = new URLSearchParams(location.search).get("product");
  const option = Array.from(product.options).find((item) => item.value === id);
  if (option) option.selected = true;
}
