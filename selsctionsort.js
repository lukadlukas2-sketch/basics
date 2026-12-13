let numbers=[1,0,3,6,2,5];
for (let i=0;i<numbers.length-1;i++){
    let min=i;
  for (let j=i+1;j<numbers.length;j++){
      if (numbers[j]<numbers[min]){
          min=j;

      }

      if (min !==i){
          let temp=numbers[i];
          numbers[i]=numbers[min];
          numbers[min]=temp;
      }
  }


}
console.log(numbers);



