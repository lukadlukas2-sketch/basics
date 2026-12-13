let numbers = [8,0,1,5];
let num=1;
let found=false;
for (let number of numbers) {
    if(number===num){
        found=true;
        break;
    }
}
if (found){
    console.log("Yes");
}
else {
    console.log("No");
}
