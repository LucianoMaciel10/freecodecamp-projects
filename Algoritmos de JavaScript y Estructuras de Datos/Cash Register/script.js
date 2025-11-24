let price = 19.5;
let cid = [
  ["PENNY", 0.5],
  ["NICKEL", 0],
  ["DIME", 0],
  ["QUARTER", 0],
  ["ONE", 0],
  ["FIVE", 0],
  ["TEN", 0],
  ["TWENTY", 0],
  ["ONE HUNDRED", 0],
];

const cashInput = document.getElementById("cash");
const keys = document.querySelectorAll('[id^="key-"]'); // Selecciona todos los IDs que empiezan con "key-"
const deleteBtn = document.getElementById("delete-btn");
const pointBtn = document.getElementById("point-btn");
const negativeBtn = document.getElementById("negative-btn");
const deleteAllBtn = document.getElementById("delete-all-btn");
const purchaseBtn = document.getElementById("purchase-btn");
const changeDue = document.getElementById("change-due");
document.getElementById("price").innerText = `Total: $${price}`;

keys.forEach((key) => {
  key.addEventListener("click", () => {
    const keyNumber = key.id.split("-")[1];
    cashInput.value += keyNumber;
  });
});

const calculateChange = () => {
  let change = parseFloat(cashInput.value) - price; // Cambio total necesario
  change = parseFloat(change.toFixed(2)); // Asegurar precisión
  let changeArr = []; // Almacenar el desglose del cambio
  let totalCid = parseFloat(cid.reduce((acc, curr) => acc + curr[1], 0).toFixed(2)); // Total en caja

  // Caso: el cambio es igual al efectivo total en la caja
  if (totalCid === change) {
    return (
      'Status: CLOSED ' +
      cid
        .filter(([_, amount]) => amount > 0)
        .map(([name, amount]) => `${name}: $${amount.toFixed(2)}`)
        .join(' ')
    );
  }

  // Iterar desde las denominaciones más altas a las más bajas
  for (let i = cid.length - 1; i >= 0; i--) {
    const denominationName = cid[i][0];
    let denominationValue = cid[i][1]; // Total disponible de esta denominación en caja
    const denominationUnitValue = {
      PENNY: 0.01,
      NICKEL: 0.05,
      DIME: 0.1,
      QUARTER: 0.25,
      ONE: 1,
      FIVE: 5,
      TEN: 10,
      TWENTY: 20,
      'ONE HUNDRED': 100,
    }[denominationName];

    let amountToUse = 0;

    // Mientras queden fondos en la denominación y el cambio a devolver sea suficiente
    while (change >= denominationUnitValue && denominationValue >= denominationUnitValue) {
      change -= denominationUnitValue;
      change = parseFloat(change.toFixed(2)); // Redondear para evitar errores flotantes
      denominationValue -= denominationUnitValue;
      amountToUse += denominationUnitValue;
    }

    if (amountToUse > 0) {
      changeArr.push([denominationName, parseFloat(amountToUse.toFixed(2))]);
    }
  }

  // Verificar si no se pudo dar el cambio completo
  if (change > 0) {
    return 'Status: INSUFFICIENT_FUNDS';
  }

  // Caso normal donde se puede devolver cambio y la caja sigue abierta
  return (
    'Status: OPEN ' +
    changeArr.map((item) => `${item[0]}: $${parseFloat(item[1].toFixed(2))}`).join(' ')
  );
};

const handlePurchase = () => {
  if (cashInput.value < price) {
    alert("Customer does not have enough money to purchase the item");
  }

  if (parseFloat(cashInput.value) === price) {
    changeDue.innerText = "No change due - customer paid with exact cash";
  } else {
    changeDue.innerText = calculateChange();
  }

  cashInput.value = "";
};

deleteBtn.addEventListener("click", () => {
  cashInput.value = cashInput.value.slice(0, -1);
});

pointBtn.addEventListener("click", () => {
  cashInput.value += ".";
});

negativeBtn.addEventListener("click", () => {
  cashInput.value += "-";
});

deleteAllBtn.addEventListener("click", () => {
  cashInput.value = "";
});

purchaseBtn.addEventListener("click", handlePurchase);
