const btnsGame = document.getElementById('btns-game');
const clickButton = document.getElementById("click-button");


function newBtns() {
    for (let i = 0 ; i < 10 ; i ++) {
        const newBtn = document.createElement('button');
        btnsGame.appendChild(newBtn);
    
    }
}
function textBtn (newBtn) {
    
}


