document.getElementById('switch').addEventListener('click', function () {
    let heading = document.getElementById('body');
    if (heading.style.backgroundColor === 'black') {
        heading.style.backgroundColor = 'white'
        heading.style.color = 'black'
    } else {
        heading.style.backgroundColor = 'black'
        heading.style.color = 'white';
    }
}
    
)

document.getElementById('change').addEventListener('click', function () {
    let newgreet = document.getElementById('greet');
    newgreet.textContent = 'studying javascript'
}
)

document.getElementById('hov').addEventListener('mouseenter', function () {
    this.textContent = 'color changed successfuly';
    this.style.backgroundColor = 'red'
    this.style.color = 'yellow'
})

document.getElementById("hov").addEventListener('mouseleave', function () {
    this.textContent = "color changed again";
    this.style.backgroundColor = 'black';
    this.style.color = 'white'
});


document.getElementById('wish').addEventListener('mouseenter', function () {
    this.textContent = 'Hai';
})

document.getElementById("wish").addEventListener('mouseleave', function () {
  this.textContent = "bye";
});

document.getElementById('switch2').addEventListener('click', function () {
    let change = document.getElementById("high");
    change.style.backgroundColor = 'yellow';
    change.style.color = "black";

    let another = document.querySelectorAll('.c');

    

    another.forEach(function (item) {
        item.style.backgroundColor = "yellow";
        item.style.color = "black";
    })

})