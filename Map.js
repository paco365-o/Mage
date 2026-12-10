let IslandNumber = 1

let Island1 = {
  ids: ["9.9", "3.7", "12.11", "8.8", "5.8", "11.9"],
  name: ["Forest", "Dock", "Village", "Lake", "City", "Plains"],
  function: ["Levels/Island1/Forest.js", "Dock", "Village.js", "Lake", "City", "Levels/Island1/Plains.js"],
  height: ["1250px","1250px", "1250px", "1250px", "1250px", "1250px"],
  level: ["Level.html","Level.html", "Village.html", "Level.html", "Level.html", "Level.html"],
  type: ["Fight", "Area", "Area", "Fight", "Area" ,"Fight"], 
  islandname: "Plains Island",
  difficulty: "Pablo"
};



console.log(Island1.ids[1])
console.log(Island1.name[1])
console.log(Island1.function[1])


function Island() {

let Island

let contenedor = document.getElementById("MapImage");

const botones = contenedor.querySelectorAll('button');

botones.forEach(boton => boton.remove());


    if (IslandNumber === 1) {
        Island = Island1
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 2) {
        Island = Island2
        contenedor.style.backgroundImage = "url('Textures/Desert.png')";
    }

    if (IslandNumber === 3) {
        Island = Island3
        contenedor.style.backgroundImage = "url('Textures/Mountain.png')";
    }

    if (IslandNumber === 4) {
        Island = Island4
        contenedor.style.backgroundImage = "url('Textures/Savana.png')";
    }

    if (IslandNumber === 5) {
        Island = Island5
        contenedor.style.backgroundImage = "url('Textures/TropicalRainfoset.png')";
    }

    if (IslandNumber === 6) {
        Island = Island6
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 7) {
        Island = Island7
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 8) {
        Island = Island8
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 9) {
        Island = Island9
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

    if (IslandNumber === 10) {
        Island = Island10
        contenedor.style.backgroundImage = "url('Textures/Plains.png')";
    }

  let IslandName = document.getElementById("Island");
  IslandName.textContent = Island.islandname

  let Difficulty = document.getElementById("Difficulty");
  Difficulty.textContent = Island.difficulty

	for (let i = 0; i < Island.ids.length; i++) {
	
	// 1. Seleccionar el div por su ID
	let contenedor = document.getElementById(Island.ids[i]);
	
	// 2. Crear el elemento botón
	let boton = document.createElement('button');
	
	// 3. Configurar el botón (texto, clase, evento, etc.)
	boton.textContent = Island.name[i];
	
	// Opcional: Añadir una acción al hacer clic
	boton.addEventListener('click', () => {

  localStorage.setItem("ButtonLinkName", Island.name[i]);
  localStorage.setItem("ButtonLinkPath", Island.function[i]);
  localStorage.setItem("ButtonLinkHeight", Island.height[i]);
  localStorage.setItem("ButtonLinkLevel", Island.level[i]);
  localStorage.setItem("ButtonLinkType", Island.type[i]);
  localStorage.setItem("ButtonLink", 1);
	});
	
	// 4. Insertar el botón dentro del div
	contenedor.appendChild(boton);

	}
}

function Next() {
    
    if (IslandNumber < 20) {
        IslandNumber += 1
    }

    Island()
}

function Previous() {
    
    if (IslandNumber > 1) {
        IslandNumber -= 1
    }

    Island()
}

Island()
