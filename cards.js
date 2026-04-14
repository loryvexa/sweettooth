let selectedProduct = JSON.parse(localStorage.getItem("selectedProduct"));

if (JSON.parse(localStorage.getItem("counter") === null)) {
  const cnt = 0;
  localStorage.setItem("counter", JSON.stringify(cnt));
} else {
  document.querySelector(".header__counter").textContent = JSON.parse(
    localStorage.getItem("counter")
  );
}

document.getElementById('min-price').addEventListener('input', function() {
  this.value = this.value.replace(/[^0-9]/g, ''); // Заменяем все символы, кроме цифр, на пустую строку
});

document.getElementById('max-price').addEventListener('input', function() {
  this.value = this.value.replace(/[^0-9]/g, ''); // Заменяем все символы, кроме цифр, на пустую строку
});

const contacts = document.querySelector(".header__li-element_contacts");
const headerCheckbox = document.querySelector(".header__checkbox");
const logoHeader = document.querySelector(".logo_header");
logoHeader.addEventListener("click", () => {
  window.location.href = "./index.html";
});

const headerBag = document.querySelector(".header__bag");
headerBag.addEventListener("click", () => {
  window.location.href = "./korzina.html";
});

const headerCounterEl = document.querySelector(".header__counter");
const inside = document.querySelector(".product-container");
let currentElements = [];

let checkedEl = "all";
let minCurCost = 0;
let maxCurCost = 10000000;

function getItems() {
  const raw = localStorage.getItem("items");
  return raw ? JSON.parse(raw) : null;
}

function saveItems(items) {
  localStorage.setItem("items", JSON.stringify(items));
}

function getCounter() {
  const raw = localStorage.getItem("counter");
  return raw ? JSON.parse(raw) : 0;
}

function saveCounter(cnt) {
  localStorage.setItem("counter", JSON.stringify(cnt));
}

function updateHeaderCounter() {
  headerCounterEl.textContent = getCounter();
}

function findCartItem(title) {
  const items = getItems();
  return items ? items.find((item) => item.name === title) : null;
}

function getItemQuantity(title) {
  const item = findCartItem(title);
  return item ? Number(item.quantity || 0) : 0;
}

function changeItemQuantity(title, delta) {
  const items = getItems() || [];
  let counterValue = getCounter();
  let updatedQuantity = 0;

  items.forEach((item) => {
    if (item.name === title) {
      const oldQuantity = Number(item.quantity || 0);
      updatedQuantity = Math.max(0, oldQuantity + delta);
      counterValue += updatedQuantity - oldQuantity;
      item.quantity = updatedQuantity;
    }
  });

  saveItems(items);
  saveCounter(counterValue);
  updateHeaderCounter();
  return updatedQuantity;
}

function ensureStorage() {
  if (!localStorage.getItem("items")) {
    const items = [{}];
    cards.forEach((card) => {
      items.push({
        name: card.title,
        quantity: 0,
        image: card.image,
        title: card.title,
        cost: card.cost,
        kolvo: card.kolvo,
      });
    });
    saveItems(items);
  }

  if (localStorage.getItem("counter") === null) {
    saveCounter(0);
  }

  updateHeaderCounter();
}

function createProductCard(cardEl) {
  const container = document.querySelector(".product-template").content;
  const card = container.querySelector(".product-card").cloneNode(true);
  const image = card.querySelector(".product-image");
  image.src = cardEl.image;
  image.alt = cardEl.type;
  const title = card.querySelector(".product-title");
  title.textContent = cardEl.title;
  const text = card.querySelector(".product-text");
  text.textContent = cardEl.description;
  const cost = card.querySelector(".product-cost");
  cost.textContent = cardEl.cost;
  const kolvo = card.querySelector(".product-kolvo");
  kolvo.textContent = cardEl.kolvo;
  const addButton = card.querySelector(".product-button");
  const qtyContainer = card.querySelector(".product-qty-container");
  const qtyValue = card.querySelector(".product-qty-value");
  const decrementButton = card.querySelector(".product-qty-decrement");
  const incrementButton = card.querySelector(".product-qty-increment");

  const updateCardState = () => {
    const quantity = getItemQuantity(cardEl.title);
    if (quantity > 0) {
      addButton.style.display = "none";
      qtyContainer.style.display = "flex";
      qtyValue.textContent = quantity;
    } else {
      addButton.style.display = "inline-block";
      qtyContainer.style.display = "none";
      qtyValue.textContent = 0;
    }
  };

  addButton.addEventListener("click", () => {
    changeItemQuantity(cardEl.title, 1);
    updateCardState();
  });

  incrementButton.addEventListener("click", () => {
    changeItemQuantity(cardEl.title, 1);
    updateCardState();
  });

  decrementButton.addEventListener("click", () => {
    changeItemQuantity(cardEl.title, -1);
    updateCardState();
  });

  updateCardState();
  return card;
}

if (selectedProduct) {
  const form = document.querySelector(".radio-group");
  const radio = document.querySelector(`#${selectedProduct}`);
  radio.checked = true;
  checkedEl = selectedProduct;
}

const cards = [
  {
    image: "./images/keksi.jpg",
    type: "cupcake",
    title: "Волшебные кексы",
    description: "Вкусные кексы с загадочной начинкой, подходят для сладкоежек",
    cost: 123,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/konfeti.png",
    type: "candy",
    title: "Разноцветные конфеты",
    description: "Большая вкусовая палитра разнообразит ваш день",
    cost: 76,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/moti.jpg",
    type: "moti",
    title: "Моти",
    description: "Традиционный десерт, получивший популярность по всему миру",
    cost: 130,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/cherepushki.jpg",
    type: "marmelad",
    title: "Черепушки",
    description: "Никогда не угадаешь, какой вкус внутри",
    cost: 210,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/drazhe__serdechki.jpg",
    type: "drazhe",
    title: "Драже 'Сердечко'",
    description:
      "Драже 'Сердечко' — цельные орехи в оболочке — подарок для сердца и вдохновения.",
    cost: 80,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/drazhe_s_oreshkami.jpg",
    type: "drazhe",
    title: "Драже с орешками",
    description:
      "Главное зуб не сломать от такой сладости. Орехи, покрытые вкусной глазурью",
    cost: 230,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/golubika.jpg",
    type: "cupcake",
    title: "Кекс 'Голубика'",
    description: "Крупная голубика вместе с шоколадным кремом внутри",
    cost: 300,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/keks__s_klubnikoy.jpeg",
    type: "cupcake",
    title: "Кекс с клубникой",
    description: "Свежая клубника вместе с ванильным кремом внутри",
    cost: 270,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/keks_enodzi.jpg",
    type: "cupcake",
    title: "Кекс 'Эмоджи'",
    description:
      "Кекс 'Эмоджи' раскрашивает жизнь новыми красками и переживаниями.",
    cost: 250,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/konfeta-apelsinka.webp",
    type: "candy",
    title: "Конфета 'Апельсинка'",
    description: "Мы делили апельсин - много нас, а он - один!",
    cost: 410,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/konfeti__mix.jpg",
    type: "candy",
    title: "Микс конфет",
    description: "Конфеты самых разных вкусов",
    cost: 130,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/konfeti_kanyiak.jpg",
    type: "candy",
    title: "Конфета 'Каняк'",
    description:
      "Изысканное варенье, сочные фрукты и ароматные цветы — приключение в каждом покусе.",
    cost: 150,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/ledenci_busi.jpg",
    type: "other",
    title: "Леденцы с вкусом бузины",
    description:
      "Леденцы с бузиной — освежающее дыхание природы в каждом кусочке",
    cost: 500,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/marmelad__frukti.jpg",
    type: "marmelad",
    title: "Мармелад 'Фрукты'",
    description: "Мармелад самых разных вкусов - найдите для себя свой",
    cost: 70,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/marmelad__heart.jpg",
    type: "marmelad",
    title: "Мармелад 'Heart'",
    description:
      "Мармелад 'Heart' — нежнейший фруктовый десерт, который наполняет сердце любовью",
    cost: 200,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/marmelad__klubnika.jpg",
    type: "marmelad",
    title: "Мармелад 'Клубника'",
    description: "Самые клубничные мармеладки в мире",
    cost: 305,
    kolvo: "₽/100гр.",
  },
  {
    image: "./images/cards/moti__fruktovie.jpg",
    type: "moti",
    title: "Моти 'Фруктовые'",
    description: "Традиционный десерт вместе с фруктовой начинкой",
    cost: 210,
    kolvo: "₽ 1шт.",
  },

  {
    image: "./images/cards/moti__karamel.webp",
    type: "moti",
    title: "Карамельный моти",
    description: "Традиционный десерт вместе с карамельной начинкой",
    cost: 300,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/moti__sushi.jpg",
    type: "moti",
    title: "Моти 'Суши'",
    description: "Традиционный десерт в мармеладной оболочке в виде рыбки",
    cost: 150,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/pechenie__leopard.jpg",
    type: "cookie",
    title: "Печенье 'Леопард'",
    description: "Как раз к чаю",
    cost: 50,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/pechenie__mishki.jpg",
    type: "cookie",
    title: "Печенье 'Мишки'",
    description: "Подари настроение родным вместе с печеньем 'Мишки'",
    cost: 60,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/ponchiki__zhivotnie.jpg",
    type: "donut",
    title: "Пончики-животные",
    description: "Каждый пончик содержит в себе разный джем",
    cost: 110,
    kolvo: "₽ 1шт.",
  },
  {
    image: "./images/cards/tortik.jpg",
    type: "other",
    title: "Тортик",
    description: "Тортики самых рахных вкусов только здесь",
    cost: 300,
    kolvo: "₽ 1шт.",
  },
];

// localStorage.removeItem("items");
// localStorage.removeItem("counter");

ensureStorage();

cards.forEach((cardEl) => {
  if (cardEl.type === checkedEl || checkedEl === "all") {
    const card = createProductCard(cardEl);
    inside.append(card);
    currentElements.push(card);
  }
});

const render = (id) => {
  const elements = inside.querySelectorAll(".product-card");
  elements.forEach((element) => element.remove());
  currentElements.length = 0;

  cards.forEach((cardEl) => {
    if (
      (id === cardEl.type || id === "all") &&
      cardEl.cost >= minCurCost &&
      cardEl.cost <= maxCurCost
    ) {
      const card = createProductCard(cardEl);
      inside.append(card);
      currentElements.push(card);
    }
  });

  checkedEl = id;
};

console.log(selectedProduct);

const checkboxes = document.querySelectorAll(".panel-ch");
checkboxes.forEach((checkbox) => {
  const check = checkbox.id;
  checkbox.addEventListener("click", () => render(check));
});

console.log(currentElements);

const minPriceInput = document.querySelector("#min-price");
const maxPriceInput = document.querySelector("#max-price");

minPriceInput.addEventListener("keyup", () => {
  const elements = inside.querySelectorAll(".product-card");
  elements.forEach((element) => element.remove());
  currentElements.length = 0;

  minCurCost = parseInt(minPriceInput.value);
  if (minPriceInput.value === "") {
    minCurCost = 0;
  }

  cards.forEach((cardEl) => {
    if (
      ((cardEl.type == checkedEl || checkedEl == "all") &&
        cardEl.cost >= minCurCost &&
        cardEl.cost <= maxCurCost) ||
      (minPriceInput.value == "" &&
        maxPriceInput.value == "" &&
        checkedEl == cardEl.type)
    ) {
      const card = createProductCard(cardEl);
      inside.append(card);
      currentElements.push(card);
    }
  });
});

maxPriceInput.addEventListener("keyup", () => {
  const elements = inside.querySelectorAll(".product-card");
  elements.forEach((element) => element.remove());
  currentElements.length = 0;

  maxCurCost = parseInt(maxPriceInput.value);
  if (maxPriceInput.value == "") {
    maxCurCost = 9999999;
  }

  cards.forEach((cardEl) => {
    if (
      ((cardEl.type == checkedEl || checkedEl == "all") &&
        cardEl.cost <= maxCurCost &&
        cardEl.cost >= minCurCost) ||
      (maxPriceInput.value == "" &&
        minPriceInput.value == "" &&
        checkedEl == cardEl.type)
    ) {
      const card = createProductCard(cardEl);
      inside.append(card);
      currentElements.push(card);
    }
  });
});
