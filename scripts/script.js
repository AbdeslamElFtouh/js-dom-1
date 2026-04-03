const lampadina = document.querySelector('#lamp');
const bottone_lampadina = document.querySelector('#toggle');


/* function click_bottone_lampadina_handler() {
    lampadina.src = 'img/yellow_lamp.png';
    bottone_lampadina.textContent = 'SPEGNI';
} */


// BONUS ==============================================

function click_bottone_lampadina_handler() {
    if (lampadina.src.includes('white_lamp.png')) {
        lampadina.src = 'img/yellow_lamp.png';
        bottone_lampadina.textContent = 'SPEGNI';
    } else {
        lampadina.src = 'img/white_lamp.png';
        bottone_lampadina.textContent = 'ACCENDI';
    }
}         

bottone_lampadina.addEventListener('click', click_bottone_lampadina_handler);
