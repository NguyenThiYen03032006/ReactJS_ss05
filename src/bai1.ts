class Vehicle {
    public name: string
    public year: number
    public company: string
    constructor(name: string, year: number, company: string){
        this.name=name
        this.year=year
        this.company=company
    }
}
let oTo= new Vehicle('O to', 2019,'Honda')
let xeMay= new Vehicle('Xe may', 2021, 'Galaxy')
function display( vehicle: Vehicle): void{
    console.log(` xe: ${vehicle.name} nam san xuat: ${vehicle.year} hang: ${vehicle.company}`)
}
display(oTo)
display(xeMay)