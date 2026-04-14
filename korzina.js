localStorage.removeItem("selectedProduct");

const contacts = document.querySelector(".header__li-element_contacts");
const headerCheckbox = document.querySelector(".header__checkbox");
contacts.addEventListener("click", () => {
  headerCheckbox.checked = false;
});
const logoHeader = document.querySelector(".logo_header");
logoHeader.addEventListener("click", () => {
  window.location.href = "./index.html";
});

if (JSON.parse(localStorage.getItem("counter") === null)){
  const cnt = 0;
  localStorage.setItem("counter", JSON.stringify(cnt));
}
else {
document.querySelector(".header__counter").textContent = JSON.parse(
  localStorage.getItem("counter"));
}

const inside = document.querySelector(".purchase__container");
const purchaseTotalEl = document.querySelector(".purchase__kolvo");
const deleteCard = document.querySelector(".purchase__delete-card");
const purchaseButton = document.querySelector(".purchase__button");

function getCartItems() {
  const items = localStorage.getItem("items");
  return items ? JSON.parse(items) : null;
}

function saveCartItems(items) {
  localStorage.setItem("items", JSON.stringify(items));
}

function getCounter() {
  const counter = localStorage.getItem("counter");
  return counter ? JSON.parse(counter) : 0;
}

function saveCounter(value) {
  localStorage.setItem("counter", JSON.stringify(value));
  document.querySelector(".header__counter").textContent = value;
}

function updatePurchaseTotal(addValue) {
  const current = parseInt(purchaseTotalEl.textContent) || 0;
  purchaseTotalEl.textContent = current + addValue;
}

function renderCartCards() {
  const elements = inside.querySelectorAll(".purchase__card");
  elements.forEach((element) => element.remove());
  purchaseTotalEl.textContent = 0;

  const items = getCartItems();
  if (!items) return;

  items.forEach((cardEl) => {
    if (cardEl.quantity != 0 && Object.entries(cardEl).length != 0) {
      const container = document.querySelector(".purchase__template").content;
      const card = container.querySelector(".purchase__card").cloneNode(true);
      const image = card.querySelector(".purchase__image");
      image.src = cardEl.image;
      const title = card.querySelector(".purchase__name");
      title.textContent = cardEl.title;
      const cost = card.querySelector(".purchase__cost");
      cost.textContent = cardEl.cost;
      const countEl = card.querySelector(".purchase__count");
      const decrement = card.querySelector(".purchase__qty-decrement");
      const increment = card.querySelector(".purchase__qty-increment");
      const total = card.querySelector(".purchase__total");

      const updateCardValues = (quantity) => {
        if (cardEl.kolvo === "₽/100гр.") {
          countEl.textContent = `${quantity * 100}гр.`;
        } else {
          countEl.textContent = `${quantity}шт `;
        }
        total.textContent = quantity * parseInt(cost.textContent);
      };

      const updateStorage = (delta) => {
        const items = getCartItems();
        if (!items) return;

        let counter = getCounter();
        items.forEach((item) => {
          if (item.title === title.textContent) {
            const oldQuantity = Number(item.quantity || 0);
            const newQuantity = Math.max(0, oldQuantity + delta);
            const diff = newQuantity - oldQuantity;
            item.quantity = newQuantity;
            counter += diff;
            saveCounter(counter);
            if (newQuantity === 0) {
              card.remove();
            }
            updateCardValues(newQuantity);
            saveCartItems(items);
            updatePurchaseTotal(diff * parseInt(cost.textContent));
          }
        });
      };

      updateCardValues(cardEl.quantity);
      total.textContent = cardEl.quantity * parseInt(cost.textContent);
      updatePurchaseTotal(parseInt(total.textContent));

      decrement.addEventListener("click", () => updateStorage(-1));
      increment.addEventListener("click", () => updateStorage(1));

      const deleteA = card.querySelector(".purchase__delete");
      deleteA.addEventListener("click", () => {
        const items = getCartItems();
        if (!items) return;

        let counter = getCounter();
        items.forEach((item) => {
          if (item.title == title.textContent) {
            counter -= Number(item.quantity || 0);
            updatePurchaseTotal(
              -Number(item.quantity || 0) * parseInt(cost.textContent),
            );
            item.quantity = 0;
          }
        });

        card.remove();
        saveCartItems(items);
        saveCounter(counter);
      });

      inside.append(card);
    }
  });
}

renderCartCards();

deleteCard.addEventListener("click", () => {
  localStorage.removeItem("items");
  localStorage.removeItem("counter");
  document.querySelector(".header__counter").textContent = 0;
  purchaseTotalEl.textContent = 0;
  renderCartCards();
});

purchaseButton.addEventListener("click", () => {
  alert(
    "Вы приобрели товары на сумму " + purchaseTotalEl.textContent + " рублей",
  );
  localStorage.removeItem("items");
  localStorage.removeItem("counter");
  document.querySelector(".header__counter").textContent = 0;
  purchaseTotalEl.textContent = 0;
  renderCartCards();
});