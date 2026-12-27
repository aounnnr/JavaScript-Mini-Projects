function PenFactory (name,price,inkcolor) {
    this.price = price;
    this.name = name;
    this.color = inkcolor;
    this.write = function (text){
        let h1 = document.createElement("h1");
        h1.textContent = text;
        h1.style.color = this.color;
        document.body.append(h1);
    }
    this.erase = function (){
        document.querySelectorAll("h1").forEach(element => {
            if (element.style.color === this.color){
                element.remove();
            }
        });
    }
}

PenFactory.prototype.company = "Dollar";

let sp_ten = new PenFactory ("SP10","100RS","blue");
let s1si = new PenFactory ("717i","120RS","black");