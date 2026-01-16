let contador = 0;

const btn = document.getElementById("btn");



btn.addEventListener("click" , sumarClick);




function sumarClick (event){
    event.preventDefault();
    contador++;

    btn.textContent = (`este formulario fue enviado ${contador} veces`);

}
