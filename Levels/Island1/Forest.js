console.log("FORESTSTS")
let Player = document.getElementById("4.2");
Player.style.backgroundImage = "url('Textures/sprite.png')";
Player.style.backgroundRepeat = "no-repeat"; // Evita que se repita
Player.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
Player.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)



let Container = document.getElementById("container");
Container.style.backgroundImage = "url('Levels/Island1/Forest.png')";
Container.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
Container.style.backgroundPosition = "center";

let level = [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

let EnemyLevel = 1
let EnemyPath = "url('Levels/Island1/pig.png')"
let EnemyDamage = 5
let EnemyHealth = 3

let EnemiesKilled = 0;  // Cuenta cuántos has matado (victoria al llegar a 15)

let levelHealth = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

ChangeEnemy()

function SpawnEnemy() {

    if (EnemyLevel <= 4) {
    level[15] = EnemyLevel
    levelHealth[15] = EnemyHealth

    let enemy = document.getElementById("4.15");
    enemy.style.backgroundImage = EnemyPath;
    enemy.style.backgroundRepeat = "no-repeat"; // Evita que se repita
    enemy.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
    enemy.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)
    enemy.style.backgroundSize = "contain";
    
    }
}

function MoveEnemy() {

    for (let i = 0; i < 16; i++) {

        if (level[i] > 1 && level[i - 1] === 1) {
            
            if (level[i] === 2) {
                localStorage.setItem("DamageTake", 5);
            }

            if (level[i] === 3) {
                localStorage.setItem("DamageTake", 10);
            }

            if (level[i] === 4) {
                localStorage.setItem("DamageTake", 15);
            }
        }

        if (level[i] > 1 && level[i - 1] === 0) {
            level[i - 1] = level[i]
            levelHealth[i - 1] = levelHealth[i]

            document.getElementById("4." + i).style.backgroundImage = "none";

            let enemy = document.getElementById("4." + (i - 1));

            if (level[i] === 2) {
                enemy.style.backgroundImage = "url('Levels/Island1/pig.png')";
            }

            if (level[i] === 3) {
                enemy.style.backgroundImage = "url('Levels/Island1/wolf2.gif')";
            }

            if (level[i] === 4) {
                enemy.style.backgroundImage = "url('Levels/Island1/pig2.png')";
            }
            
            enemy.style.backgroundRepeat = "no-repeat"; // Evita que se repita
            enemy.style.backgroundSize = "cover";       // Hace que cubra todo el espacio
            enemy.style.backgroundPosition = "center";  // Centra la imagen (opcional, muy recomendado)
            enemy.style.backgroundSize = "contain";

            level[i] = 0
            levelHealth[i] = 0
        }
    }
}

setInterval(MoveEnemy, 1000);
setInterval(SpawnEnemy, 3000);

setInterval(TakeEnemyDamage, 100);

setInterval(ChangeEnemy, 15000);

function ChangeEnemy() {
    
    if (EnemyLevel == 1) {
        EnemyPath = "url('Levels/Island1/pig.png')"
        EnemyHealth = 3
    }

    if (EnemyLevel == 2) {
        EnemyPath = "url('Levels/Island1/wolf2.gif')"
        EnemyHealth = 5
    }

    if (EnemyLevel == 3) {
        EnemyPath = "url('Levels/Island1/pig2.png')"
        EnemyHealth = 10
    }

    EnemyLevel += 1
}

function TakeEnemyDamage() {

    if (localStorage.getItem("AttackDamage")) {
        console.log("BB")
        for (let i = 0; i < 3 + (levelHealth.length - (levelHealth.length - localStorage.getItem("AttackDamageRange"))); i++) {
            
            if (levelHealth[i] > 0) {
                // Aquí encontraste una 'i' cuyo valor no es 0
                levelHealth[i] -= localStorage.getItem("AttackDamage")

                if (levelHealth[i] <= 0) {

                    document.getElementById("4." + i).style.backgroundImage = "none";
                    levelHealth[i] = 0
                    level[i] = 0

                    EnemiesKilled += 1
                }
            }
        }
    }

    if (EnemiesKilled === 15) {
        console.log("win")
        localStorage.setItem("ButtonLinkName", "Map");
        localStorage.setItem("ButtonLinkHeight", "1500px");
        localStorage.setItem("ButtonLinkLevel", "Map.html");
        localStorage.setItem("ButtonLink", 1);
    }

    localStorage.setItem("AttackDamage", "");
}