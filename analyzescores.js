let numbers=[8,5,1,3];
let sum=0;

for (let number of numbers) {
    sum += number;
}
    let average = sum / numbers.length;
    for (let number of numbers) {
        if (number>average) {
            console.log("Above average: " + number);

        } else if (number<average) {
            console.log("Below average: " + number);
        } else  {
            console.log("Equal average: " + number);
        }
    
}

