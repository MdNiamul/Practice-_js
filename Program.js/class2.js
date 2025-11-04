// const createcounter = () => {
//     let count = 0;

//     return (amount) => {
//         count = count + amount;
//         return count;

//     };
// };
// const counter = createcounter();
// console.log(counter(3));
// console.log(counter(2));

class counter{
    constructor(count){
        this.count = count;
    }
    add(amount){
        this.count = this.count + amount;
        
    }
    print(){
        console.log(this.count);
    }
}

const counter1 = new counter(0);
counter1.add(3);
counter1.add(2);

console.log(counter1.count);