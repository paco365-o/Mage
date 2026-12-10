function ButtonLink(Url, Height) {
  const iframe = document.getElementById("Iframe");
  iframe.src = Url;
  iframe.height = Height;
}

ButtonLink('Map.html', '1500px')

/*localStorage.setItem("ButtonLinkName", "Forest");
localStorage.setItem("ButtonLinkPath", "Levels/Island1/Forest.js");
localStorage.setItem("ButtonLinkHeight", "1250px");
localStorage.setItem("ButtonLinkLevel", "Level.html");
localStorage.setItem("ButtonLink", 1);*/


// 1. Creamos el intervalo UNA sola vez al inicio
let Timeout = setInterval(StorageLink, 1000);

function StorageLink() {
    let Storage = localStorage.getItem("ButtonLink");

    // 2. Comprobamos que exista y que no esté vacío (evita el problema del null)
    if (Storage && Storage !== "") {
        
        // 3. Detenemos el intervalo actual
        clearInterval(Timeout);
        console.log("Intervalo detenido:", Timeout);

        ButtonLink('Loading.html', '500px');
        setTimeout(GoTo, 1000);
    }
}

function GoTo() {
    ButtonLink(localStorage.getItem("ButtonLinkLevel"), localStorage.getItem("ButtonLinkHeight"));
    
    localStorage.setItem("ButtonLink", "");

    // Espera 3 segundos (3000 ms) antes de volver a activar el intervalo
    setTimeout(() => {
        Timeout = setInterval(StorageLink, 1000);
        console.log("Intervalo reactivado");
    }, 3000); 
}

