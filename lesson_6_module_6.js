var dices = ['&#9856;', '&#9857;', '&#9858;', '&#9859;', '&#9860;', '&#9861;'];

var stopped = true;
var dice = document.getElementById("dice");
var Interval;

function change() {
    var random = Math.floor(Math.random() * 6);
    dice.innerHTML = dices[random];
}

function stopStart() {
        if (stopped) {
            stopped = false;
            Interval = setInterval(change, 10);
        } else {
            clearInterval(Interval);
            stopped = true;
        }
}

window.onload = function() {
    change(); 
}