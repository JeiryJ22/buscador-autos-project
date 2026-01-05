const marca = document.querySelector("#marca");
const year = document.querySelector("#year");
const minPrice = document.querySelector("#minimo");
const maxPrice = document.querySelector("#maximo");
const doorsQuantity = document.querySelector("#puertas");
const transmision = document.querySelector("#transmision");
const color = document.querySelector("#color");
const maxYear = new Date().getFullYear();
const minYear = maxYear - 10;
const result = document.querySelector("#resultado");

const searchData = {
  marca: "",
  year: "",
  puertas: "",
  minimo: "",
  maximo: "",
  color: "",
  transmision: "",
};

document.addEventListener("DOMContentLoaded", () => {
  showCars(autos);
  fullYearsSelect();
});

marca.addEventListener("change", (e) => {
  searchData.marca = e.target.value;
  filterCar();
});

year.addEventListener("change", (e) => {
  searchData.year = Number(e.target.value);
  filterCar();
});

maxPrice.addEventListener("change", (e) => {
  searchData.maximo = Number(e.target.value);
  filterCar();
});

minPrice.addEventListener("change", (e) => {
  searchData.minimo = Number(e.target.value);
  filterCar();
});

doorsQuantity.addEventListener("change", (e) => {
  searchData.puertas = Number(e.target.value);
  filterCar();
});

transmision.addEventListener("change", (e) => {
  searchData.transmision = e.target.value;
  filterCar();
});

color.addEventListener("change", (e) => {
  searchData.color = e.target.value;
  filterCar();
});

function showCars(filteredCars) {
  filteredCars.forEach((auto) => {
    const { marca, modelo, year, precio, puertas, color, transmision } = auto;
    const carHTML = document.createElement("DIV");
    carHTML.style.fontSize = "20px";
    carHTML.className = "border-bottom py-4";
    carHTML.innerHTML = `
      <div class="d-flex justify-content-between flex-wrap gap-2">
        <div>
          <h5 class="mb-1">${marca} ${modelo}</h5>
          <span>
            <strong>Año: </strong>${year} | 
            <strong>Puertas: </strong>${puertas} | 
            <strong>Color: </strong>${color} | 
            <strong>Transmisión: </strong>${transmision}
          </span>
        </div>

        <div class="text-success fw-bold fs-4">
          $${precio.toLocaleString()}.00
        </div>
      </div>`;
    result.appendChild(carHTML);
  });
}

function fullYearsSelect() {
  for (let i = maxYear; i > minYear; i--) {
    const option = document.createElement("OPTION");
    option.value = i;
    option.textContent = i;
    year.appendChild(option);
  }
}

function filterCar() {
  const filteredResult = autos
    .filter(filterMarc)
    .filter(filterYear)
    .filter(filterMinPrice)
    .filter(filterMaxPrice)
    .filter(filterDoors)
    .filter(filterTransmision)
    .filter(filterColor);
  cleanHTML();
  if (filteredResult.length) {
    showCars(filteredResult);
  } else {
    showAlert("No hay resultados para mostrar");
  }
}

function filterMarc(car) {
  const { marca } = searchData;
  if (marca) {
    return car.marca === marca;
  }
  return car; 
}

function filterYear(car) {
  const { year } = searchData;
  if (year) {
    return car.year === year;
  }
  return car;
}

function filterMinPrice(car) {
  const { minimo } = searchData;
  if (minimo) {
    return car.precio >= minimo;
  }
  return car;
}

function filterMaxPrice(car) {
  const { maximo } = searchData;
  if (maximo) {
    return car.precio <= maximo;
  }
  return car;
}
function filterDoors(car) {
  const { puertas } = searchData;
  if (puertas) {
    return car.puertas === puertas;
  }
  return car;
}

function filterTransmision(car) {
  const { transmision } = searchData;
  if (transmision) {
    return car.transmision === transmision;
  }
  return car;
}

function filterColor(car) {
  const { color } = searchData;
  if (color) {
    return car.color === color;
  }
  return car;
}

function cleanHTML() {
  while (result.firstChild) {
    result.removeChild(result.firstChild);
  }
}

function showAlert(message) {
  const div = document.createElement("DIV");
  div.textContent = message;
  div.classList.add("alerta", "error");
  result.appendChild(div);
}
