document.addEventListener("DOMContentLoaded", function () {
    
    const radios = document.querySelectorAll("input[type='radio']");
    radios.forEach(radio => {
        radio.addEventListener("mousedown", function () {
            this.dataset.wasChecked = this.checked;
        });
        radio.addEventListener("click", function () {
            if (this.dataset.wasChecked === "true") {
                this.checked = false;
            }
            actualizar();
        });
    });
});

function actualizar(){

let completados = 0;

for(let i=1;i<=36;i++){

let marcado =
document.querySelector(
"input[name='i"+i+"']:checked"
);

if(marcado){
completados++;
}

}

document.getElementById(
"barra"
).value = completados;

document.getElementById(
"porcentaje"
).innerHTML =
Math.round(
(completados/36)*100
)+"%";

}

