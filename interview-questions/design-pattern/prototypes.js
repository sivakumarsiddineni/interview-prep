const userPrototype = {
  init: function(name, age) {
    this.name = name;
    this.age = age;
  },
  describe: function() {
    return `${this.name} is ${this.age} years old.`;
  }     
};

const user1 = Object.create(userPrototype);
user1.init("Alice", 30);    
console.log(user1.describe());

const user2 = Object.create(userPrototype);
user2.init("Bob", 25);
console.log(user2.describe());  
