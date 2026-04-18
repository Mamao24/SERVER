function ligarVM() {
    document.getElementById("status").innerText = "Ligando...";
    
    setTimeout(() => {
        document.getElementById("status").innerText = "Ligada";
    }, 2000);
}

function desligarVM() {
    document.getElementById("status").innerText = "Desligando...";
    
    setTimeout(() => {
        document.getElementById("status").innerText = "Desligada";
    }, 2000);
}