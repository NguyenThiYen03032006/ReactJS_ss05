class Animal{
    private name: string
    protected age: number
    public species: string
    constructor(name: string, age: number, species: string){
        this.name=name
        this.age=age
        this.species=species
    }

    speak(): void{
        console.log("Phat ra am thanh")
    }

    getName(): string{
        return this.name
    }
    setName(name: string): string{
        this.name=name
        return this.name
    }

    getAge():number{
        return this.age
    }
    setAge(age:number): number{
        this.age=age
        return this.age
    }
}

class Dog extends Animal{
    public breed: string
    constructor(name: string, age: number, species: string, breed: string){
        super(name, age, species )
        this.breed=breed
    }
    speak():void{
        console.log('Woof')
    }
}

class Cat extends Animal{
    public breed: string
    constructor(name: string, age: number, species: string, breed: string){
        super(name, age, species )
        this.breed=breed
    }
    speak():void{
        console.log('Mew')
    }
}

class Rabbit extends Animal{
    public breed: string
    constructor(name: string, age: number, species: string, breed: string){
        super(name, age, species )
        this.breed=breed
    }
    speak():void{
        console.log('Squeak')
    }
}

let randomAnimal=new Animal('animal', 10,'mamal')
randomAnimal.speak();
console.log(randomAnimal.getName())
console.log(randomAnimal.getAge())
console.log(randomAnimal.species)

let dog= new Dog('Su',2,'mamal','corgi')
console.log(dog.getName())
console.log(dog.getAge())
console.log(dog.species)
console.log(dog.breed)
dog.speak();