let numbers = [1,4,2,5,-1,8];
let sum = 0;
for (let number of numbers) {
    if (number % 2 === 0) {
        sum += number;
    }
}
console.log(sum);
