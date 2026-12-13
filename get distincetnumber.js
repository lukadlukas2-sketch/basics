let numbers=[1,2,3,2,1,6,3,4,5,2];
let num=[];
for (let number of numbers) {
    let exit = false;



    for (let item of num) {

        if (item === number){
            exit = true;
            break;
        }

    }


}
console.log(num);

