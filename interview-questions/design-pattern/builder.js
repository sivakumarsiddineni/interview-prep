class User{
    constructor(name, age, email){
        this.name = name;
        this.age = age;
        this.email = email;
    }
}

class UserBuilder {
    constructor() {
        this.name = '';
        this.age = 0;
        this.email = '';
    }

    setName(name) {
        this.name = name;
        return this;
    }

    setAge(age) {
        this.age = age;
        return this;
    }

    setEmail(email) {
        this.email = email;
        return this;
    }

    build() {
        return new User(this.name, this.age, this.email);
    }
}       

module.exports = { User, UserBuilder }; 