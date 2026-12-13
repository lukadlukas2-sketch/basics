let numbers=[1,2,3,1,3,6,]
for(let i=0;i<numbers.length;i++){
    let num=0;
    for (let j=0;j<numbers.length;j++){
        if(numbers[i]===numbers[j]){
            num++;

        }
    }console.log(numbers[i] + " -> " + num);


}
