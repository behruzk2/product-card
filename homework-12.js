class Computer {
  constructor(modelName, ram, cpu, memory, videoCard) {
    this.modelName = modelName;
    this.ram = ram;
    this.cpu = cpu;
    this.memory = memory;
    this.videoCard = videoCard;
    this.isOn = false;
  }

  turnOn() {
    this.isOn = true;
  }
  turnOff() {
    this.isOn = false;
  }
}

class Laptop extends Computer {
  constructor(modelName, ram, cpu, memory, videoCard, battery) {
    super(modelName, ram, cpu, memory, videoCard);
    this.battery = battery;
  }

  turnOn() {
    if (this.isOn === false) {
      super.turnOn();
      this.battery = this.battery - 1;
    }
  }
}

const gamingLaptop = new Laptop("Acer", 16, "core I7", 500, 8, 95);
gamingLaptop.turnOn();
gamingLaptop.turnOff();
console.log(gamingLaptop);
