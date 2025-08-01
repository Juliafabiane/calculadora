function somar (){

    const n1 = Number(document.getElementById(Num1).value);
    const n2 = Number(document.getElementById(Num2).value);

    const soma = n1+n2;

    document.getElementById("resultado").textContent = "A soman é:" + soma;
}