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
    console.log(`${this.name} приготовлен и готов к подаче`);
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
