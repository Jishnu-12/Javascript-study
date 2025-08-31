/* let arr = [5, 10, 3, 2, 1];

for (let i = 0; i < arr.length; i++){
    let temp;
    for (let j = i + 1; j < arr.length; j++){
        if (arr[i] > arr[j]) {
            temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
        
    }
}

for (let i = 0; i < arr.length; i++){
    console.log(arr[i])
} */

Promise.allSettled([Promise.resolve(2), Promise.reject('failed'), Promise.resolve(5)])

    .then(console.log)
    .catch(console.error)
