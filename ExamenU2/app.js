const inputNoIndice = document.getElementById("inputNoIndice");
const inputNombreEmpresa = document.getElementById("inputNombreEmpresa");
const inputNombreContacto = document.getElementById("inputNombreContacto");
const inputTel = document.getElementById("inputTel");

const btnSave = document.getElementById("btnSave");
const btnRemove = document.getElementById("btnRemove");

btnSave.addEventListener("click", () =>{
    console.log('Confirmacion')
    const indice = inputNoIndice.value;
    const nombreEmpresa = inputNombreEmpresa.value;
    const nombreContacto = inputNombreContacto.value;
    const tel = inputTel.value;
    const empresa = {
        indice: indice,
        nombreEmpresa,
        nombreContacto,
        tel
    }
    console.log(empresa);
    const jsonString = JSON.stringify(empresa);
    console.log(jsonString);
    sessionStorage.setItem('empresa', jsonString);  
      
});

document.addEventListener('DOMContentLoaded', () => {
    const dataLocal = sessionStorage.getItem('empresa');
    if(dataLocal){
        console.log('Hay datos en el local');
        console.log(dataLocal);
        const empresax = JSON.parse(dataLocal);
        console.log('Datos parseados');
        console.log(empresax);
        console.log(empresax.indice);
        inputNoIndice.value = empresax.indice;
        inputNombreEmpresa.value = empresax.nombreEmpresa;
        inputNombreContacto.value = empresax.nombreContacto;
        inputTel.value = empresax.tel;
    }
});


