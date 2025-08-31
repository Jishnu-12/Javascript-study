/* function fetchData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let sucess = true;
            if (sucess) {
                resolve('data fetched....');
            } else {
                reject('get an Error');
            }
        }, 3000);
    })
}

fetchData()
    .then((data) => console.log(data))
    .catch((error) => console.log(error)); */

/* let fetchData = new Promise((resolve, reject) => {
    let gettingdata = false;
    if (gettingdata) {
        resolve('data get successfully');
    } else {
        reject('data getting failed');
    }
})

fetchData
    .then((data) => console.log(data))
    .catch((error) => console.log(error)); */

/* let hai = new Promise((resolve, reject) => {
    let num = false;
    if (num) {
        resolve('success');
    } else {
        reject('error');
    }
})

hai
    .then((data) => console.log(data))
    .catch((error) => console.log(error)); */


/*  async function main() {
    return new Promise((resolve, reject) => {
        let name = false;

        if (name) {
            resolve('fetching success .....')
        } else {
            reject('fetching failed....');
        }
    })
}

async function child() {
    try {
      let result = await main();
      console.log(result);
    } catch (error) {
      console.log("Error: ", error);
    }
} 
child(); */



/* let arr = [2, 4, 3, 11, 7, 9,15];

let largest = arr[0];

let second = arr[1];

let len = arr.length

if (largest > second) {
    [largest, second] = [second, largest];
}

for (let i = 2; i < len; i++){
    if (arr[i] > largest) {
        second = largest;
        largest = arr[i];
    } else if (arr[i] > second && arr[i] !== largest) {
        second = arr[i];
    }
}

console.log(largest);

console.log(second) */

