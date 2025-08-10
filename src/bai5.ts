class Rectangle{
    private width: number
    private height: number

    constructor (width: number, height: number){
        this.width=width
        this.height=height
    }

    S(): number{
        return this.width*this.height
    }
    P(): number{
        return 2*(this.height+this.width)
    }
    getWidth():number{
        return this.width
    }
    setWidth(width: number): number{
        return this.width=width
    }
    getHeight():number{
        return this.height
    }
    setHeight(height: number): number{
        return this.height=height
    }
}

let hcn= new Rectangle(20,10)
console.log(`width: ${hcn.getWidth()} height: ${hcn.getHeight()} S: ${hcn.S()} P: ${hcn.P()}`)
hcn.setWidth(10)
hcn.setHeight(5)
console.log(`Sau cap nhat: width: ${hcn.getWidth()} height: ${hcn.getHeight()} S: ${hcn.S()} P: ${hcn.P()}`)