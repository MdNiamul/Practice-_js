
//stateless and stateful

// const counter = (amount) => {
//     let count = 0;

//     count = count = amount;

//     return count;
// };

// console.log(counter(3));
// console.log(counter(2));

// stateful

// const counter = {
//     count: 0,

//     add(amount){
//         this.count = this.count + amount;
//     },

// };

// counter.add(3);
// counter.add(2);

// console.log(counter.count);


let count = 0;
const counter = (amount) => {
    

    count = count + amount;

    return count;
};
console.log(counter(3));
console.log(counter(2));
console.log(counter(2));