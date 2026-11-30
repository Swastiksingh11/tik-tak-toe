
const cell = document.getElementsByClassName("cell");

let player = "O";
count=0;
let gameOver = false;
function playerClick(idx) {

    if (cell[idx].innerHTML == "" &&gameOver==false) {

        cell[idx].innerHTML = player;
        count++;

        if (checkWinner()) {
           winner();
          gameOver = true;
        document.getElementById("turn").innerHTML = "";

        }
        else if (count == 9) {
            alert("Draw!");
           document.getElementById("turn").innerHTML = "";
            restart()
        }
        else {
            if (player == "O") {
                player = "X";

            }
            else {
                player = "O";
                
            }
            turn();
            
        }

        
    }
}
function winner(){
    document.getElementById("winner").innerHTML="Winner :"+player;
}

function checkWinner() {

  
    if (cell[0].innerHTML == player && cell[1].innerHTML == player && cell[2].innerHTML == player) {
        return true;
    }

    if (cell[3].innerHTML == player && cell[4].innerHTML == player && cell[5].innerHTML == player) {
        return true;
    }

    if (cell[6].innerHTML == player && cell[7].innerHTML == player && cell[8].innerHTML == player) {
        return true;
    }

    
    if (cell[0].innerHTML == player && cell[3].innerHTML == player && cell[6].innerHTML == player) {
        return true;
    }

    if (cell[1].innerHTML == player && cell[4].innerHTML == player && cell[7].innerHTML == player) {
        return true;
    }

    if (cell[2].innerHTML == player && cell[5].innerHTML == player && cell[8].innerHTML == player) {
        return true;
    }

  
    if (cell[0].innerHTML == player && cell[4].innerHTML == player && cell[8].innerHTML == player) {
        return true;
    }

    if (cell[2].innerHTML == player && cell[4].innerHTML == player && cell[6].innerHTML == player) {
        return true;
    }

    return false;
}



function turn(){
   
    document.getElementById("turn").innerHTML =  " TURN :"+player;

}

function restart() {
    window.location.reload();
}
