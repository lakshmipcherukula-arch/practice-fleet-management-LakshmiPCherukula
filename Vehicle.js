class Vehicle{
    constructor(type,make,model,year,mileage = 0){
        this.type = type;
        this.make = make;
        this.model = model;
        this.year = year;
        this.mileage = mileage;
    }
    drive(distance){
        this.mileage += distance; 
    }
    getDetails(){
        return `${this.type}, ${this.make}, ${this.model}, ${this.year}, ${this.mileage} miles `;
    }
}
let car = new Vehicle("Car","Honda","Odyssey",2019,40);
let truck = new Vehicle("Truck","Ford","F115",2020,45);
let motorCycle = new Vehicle("Motor Cycle","Yamaha","Honda",2022,60);
car.drive(34);
truck.drive(50);
motorCycle.drive(20);
console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorCycle.getDetails());



