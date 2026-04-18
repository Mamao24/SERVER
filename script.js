async function ligarVM() {
    document.getElementById("status").innerText = "Ligando...";

    await fetch("https://backend-oracle.onrender.com/ligar");

    document.getElementById("status").innerText = "Ligada";
}

async function desligarVM() {
    document.getElementById("status").innerText = "Desligando...";

    await fetch("https://backend-oracle.onrender.com/desligar");

    document.getElementById("status").innerText = "Desligada";
}
