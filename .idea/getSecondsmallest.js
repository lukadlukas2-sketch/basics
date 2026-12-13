let numbers=[1,9,0,5,4,2];
let min=Infinity;
let getsecond=Infinity;
getsecond=numbers[1];
for (let num of numbers){
    if (num<min){
        getsecond=min;
        min=num;
    }
    else if (num<getsecond&&num!==min){
        getsecond=num;
    }

}
console.log(getsecond);
