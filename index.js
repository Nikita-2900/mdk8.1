const workshops = [
  { id: 1, title: "Скетчинг", category: "Творчество", places: 3, description: "Нарисуем городской пейзаж маркерами." },
  { id: 2, title: "Керамика", category: "Творчество", places: 0, description: "Сделаем небольшую чашку из глины." },
  { id: 3, title: "Робототехника", category: "Техника", places: 4, description: "Соберём робота, который объезжает препятствия." },
  { id: 4, title: "3D-печать", category: "Техника", places: 0, description: "Подготовим модель и посмотрим, как её печатает принтер." },
  { id: 5, title: "Леттеринг", category: "Творчество", places: 2, description: "Сделаем открытку с надписью от руки." }
];

const ws = document.getElementById("ws")
const isPlaces = document.getElementById("isPlaces")
const category_id = document.getElementById("category-id")

const showNameButton = document.getElementById("showNameButton")
const showNameP = document.getElementById("showNameP")

const search = document.getElementById("search")
const searchButton = document.getElementById("searchButton")

let totalwork = []
renderwork()

function renderwork() {
  showNameP.textContent = ""
  ws.innerHTML = ""
  totalwork = []
  if (category_id.value === "") {
    totalwork = workshops;
  }
  else if (category_id.value === "Творчество") {
    totalwork = workshops.filter((x) => {
      return x.category === "Творчество"
    });
  }
  else if (category_id.value === "Техника") {
    totalwork = workshops.filter((x) => {
      return x.category === "Техника"
    });
  }
  totalwork.forEach((x) => {
    const li = document.createElement('li')
    const li2 = document.createElement('li')
    li2.textContent = ""
    li2.style.listStyle = 'none'
    const dop_button = document.createElement('button')
    dop_button.textContent = "Подробнее"
    li.textContent = `Название: ${x.title}\n Категория: ${x.category}\n Количество свободных мест: ${x.places}`
    dop_button.addEventListener('click', () => {
      const dop_text = workshops.find((y) => {
        return y.id == x.id
      });
      if (dop_button.textContent === "Подробнее") {
        dop_button.textContent = "Скрыть"
        li2.textContent = dop_text.description
      }
      else if (dop_button.textContent === "Скрыть") {
        dop_button.textContent = "Подробнее"
        li2.textContent = ""
      };
    });
    if (isPlaces.checked) {
      if (x.places > 0) {
        li.append(dop_button)
        ws.append(li)
        ws.append(li2)
      }
    }
    else {
      li.append(dop_button)
      ws.append(li)
      ws.append(li2)
    }
  });
};

category_id.addEventListener('change', () => {
  renderwork();
});

isPlaces.addEventListener('change', () => {
  renderwork();
});
showNameButton.addEventListener('click', () => {
  let p = totalwork.map((x) => {
    if (isPlaces.checked) {
      if (x.places > 0) {
        return x.title
      };
    }
    else {
      return x.title
    };
  });
  p = p.filter((x) => {
    return x !== undefined
  });
  showNameP.textContent = p.join(', ')
});
searchButton.addEventListener('click', () => {
  let fff = workshops.filter((x) => {
    let x2 = x.title
    x2 = x2.toLowerCase()
    let srch = search.value
    srch = srch.toLowerCase()
    return x2.includes(srch)
  });
  if (search.value == "") {
    renderwork()
  }
  else if (fff.length > 0) {
    showNameP.textContent = ""
    ws.innerHTML = ""
    fff.forEach((x) => {
      const li = document.createElement('li')
      const li2 = document.createElement('li')
      li2.textContent = ""
      li2.style.listStyle = 'none'
      const dop_button = document.createElement('button')
      dop_button.textContent = "Подробнее"
      li.textContent = `Название: ${x.title}\n Категория: ${x.category}\n Количество свободных мест: ${x.places}`
      dop_button.addEventListener('click', () => {
        const dop_text = workshops.find((y) => {
          return y.id == x.id
        });
        if (dop_button.textContent === "Подробнее") {
          dop_button.textContent = "Скрыть"
          li2.textContent = dop_text.description
        }
        else if (dop_button.textContent === "Скрыть") {
          dop_button.textContent = "Подробнее"
          li2.textContent = ""
        };
      });
      li.append(dop_button)
      ws.append(li)
      ws.append(li2)
    })
  }
  else {
    showNameP.textContent = "Ничего не найдено"
  }
});