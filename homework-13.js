class Drink {
  #temp;
  constructor(name, size, price, temp, endTemp) {
    if (new.target === Drink) {
      throw new Error("Это абстрактный класс");
    }
    this.name = name;
    this.size = size;
    this.price = price;
    this.#temp = temp;
    this.endTemp = endTemp;
  }

  getInfo() {
    return `Название: ${this.name}, Размер: ${this.size}, Цена: ${this.price}`;
  }

  getTemp() {
    return this.#temp;
  }

  setTemp(temp) {
    this.#temp = temp;
  }

  #makeDrink() {
    this.setTemp(this.endTemp);
  }

  serveDrink() {
    this.#makeDrink();
  }
}

class Coffee extends Drink {
  constructor(
    name,
    size,
    price,
    temp,
    endTemp,
    grainType,
    milkType,
    numberShots,
  ) {
    super(name, size, price, temp, endTemp);
    this.grainType = grainType;
    this.milkType = milkType;
    this.numberShots = numberShots;
  }

  getInfo() {
    return `${super.getInfo()}, Вид зерна: ${this.grainType}, Вид молока: ${this.milkType}, Количество шотов эспрессо: ${this.numberShots}`;
  }
}

class Tea extends Drink {
  constructor(name, size, price, temp, endTemp, teaType, flavor, teaFormat) {
    super(name, size, price, temp, endTemp);
    this.teaType = teaType;
    this.flavor = flavor;
    this.teaFormat = teaFormat;
  }
  getInfo() {
    return `${super.getInfo()}, Вид чая: ${this.teaType}, Вкус: ${this.flavor}, Форма выпуска: ${this.teaFormat}`;
  }
}

class Lemonade extends Drink {
  constructor(
    name,
    size,
    price,
    temp,
    endTemp,
    fruitBase,
    icePreference,
    carbonation,
  ) {
    super(name, size, price, temp, endTemp);
    this.fruitBase = fruitBase;
    this.icePreference = icePreference;
    this.carbonation = carbonation;
  }
  getInfo() {
    return `${super.getInfo()}, Фруктовая основа: ${this.fruitBase}, Лёд: ${this.icePreference}, Газированность: ${this.carbonation}`;
  }
}

class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }

  getInfo() {
    return `Название: ${this.name}, Местоположение: ${this.location}`;
  }

  orderDrink(drink) {
    drink.serveDrink();
  }
}
const globalCoffee = new Cafe("Global Coffee", "Turkestan");
const sparklingLemonade = new Lemonade(
  "Sparkling Lemonade",
  0.4,
  4,
  20,
  5,
  "Lemon",
  true,
  true,
);

const earlGrey = new Tea(
  "Earl Grey",
  0.3,
  3,
  20,
  80,
  "Black",
  "Bergamot",
  "Loose leaf",
);

const cappuccino = new Coffee(
  "Cappuccino",
  0.25,
  4.5,
  20,
  65,
  "Arabica",
  "Cow's milk",
  2,
);
globalCoffee.getInfo();
globalCoffee.orderDrink(cappuccino);
earlGrey.getInfo();
