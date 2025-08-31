let primes = [];
for (let num = 1; num <= 10; num++) {
  let isPrime = true;
  if (num <= 1) isPrime = false;
  else if (num <= 3) isPrime = true;
  else if (num % 2 === 0 || num % 3 === 0) isPrime = false;
  else {
    for (let i = 5; i * i <= num; i += 6) {
      if (num % i === 0 || num % (i + 2) === 0) {
        isPrime = false;
        break;
      }
    }
  }
  if (isPrime) primes.push(num);
}
console.log(primes);
