class Employee{
    public name: string
    protected company: string
    private phone: string

    constructor(name: string, company: string,phone: string){
        this.name=name
        this.company=company
        this.phone=phone
    }
    printInfor(): void{
        console.log(`name: ${this.name} company: ${this.company} phone: ${this.phone}`)
    }
}
let manager= new Employee('john','samsung','0987654321')
manager.printInfor()