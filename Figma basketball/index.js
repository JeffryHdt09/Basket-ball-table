let homeScore = 0
let guestScore = 0


function start_over() {
    homeScore = 0
    guestScore = 0

    document.getElementById("homeScore").textContent = homeScore
    document.getElementById("guestScore").textContent = guestScore
}



function Addhome(score) {
    if (score === 1) {
        homeScore += 1
    }
    else if (score === 2)  {
        homeScore  += 2
    } 
    else  {
        homeScore += 3 
    }
    document.getElementById("homeScore").textContent = homeScore;

}

function Addguest(score) {
    if (score === 1) {
        guestScore += 1
    }
    else if (score === 2)  {
        guestScore  += 2
    }
    else {
        guestScore  += 3
    }
    document.getElementById("guestScore").textContent = guestScore;

}


