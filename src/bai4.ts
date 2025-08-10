class Vehicle{
    public name: string
    protected year: number
    private company: string
    readonly id: number

    constructor(name: string, year: number, company: string, id: number){
        this.name=name
        this.year=year
        this.company=company
        this.id=id
    }

    display(): void{
        console.log(`name: ${this.name} year: ${this.year} company: ${this.company} id: ${this.id}`)
    }
}

let oto= new Vehicle('oto',2019,'Honda', 1234)
oto.display()