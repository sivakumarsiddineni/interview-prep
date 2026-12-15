// observer pattern implementation in typescript

class Observer{
    update(temperature){
        throw new Error("Method not implemented.");
    }
    
}

class Subject{

    addObserver(observer){
        throw new Error("Method not implemented.");
    }

    removeObserver(observer){
        throw new Error("Method not implemented.");
    }

    notifyObservers(){
        throw new Error("Method not implemented.");
    }   

}


class WeatherStation extends Subject{
     constructor(){
         super();
         this.temperature = 0;  
         this.observers = [];
     }

     addObserver(observer){
         this.observers.push(observer);
     }  

     removeObserver(observer){
         this.observers = this.observers.filter(obs => obs !== observer);
     }

     notifyObservers(){
         this.observers.forEach(observer => observer.update(this.temperature));
     }

     setTemperature(temperature){
         this.temperature = temperature;
         this.notifyObservers();
     }
     

}


class PhoneDisplay extends Observer{
    constructor(){
        super();
        this.temperature = 0;
    }   

    update(temperature){
        this.temperature = temperature;
        console.log(`Phone display: Temperature is now ${temperature}`);
    }

    display(){
        console.log(`Phone display: Current temperature is ${this.temperature}`);
    }
}

class WindowDisplay extends Observer{   
    constructor(){
        super();
        this.temperature = 0;
    }   

    update(temperature){
        this.temperature = temperature;
        console.log(`Window display: Temperature is now ${temperature}`);
    }

    display(){
        console.log(`Window display: Current temperature is ${this.temperature}`);
    }
}


const weatherStation = new WeatherStation();
const phoneDisplay = new PhoneDisplay();
const windowDisplay = new WindowDisplay();

weatherStation.addObserver(phoneDisplay);
weatherStation.addObserver(windowDisplay);

weatherStation.setTemperature(25);  

phoneDisplay.display();
windowDisplay.display();
