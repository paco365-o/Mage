console.log("CONTROLS")

let player = {   
    maxHealth: 20,
    Health: 1000,
    maxMana: 0,
    Mana: 0,
    Damage: 1,
    WeaponRange: 1,
    Armour: 0,
    PossDamage: 10,
};

setInterval(PlayerCheck, 100);
setInterval(DamageCheck, 100);

function PlayerCheck() {

    if (player.Health <= 0) {

        localStorage.setItem("ButtonLinkName", "Map");
        localStorage.setItem("ButtonLinkHeight", "1500px");
        localStorage.setItem("ButtonLinkLevel", "Map.html");
        localStorage.setItem("ButtonLink", 1);
    }


}

//localStorage.setItem("DamageTake", 3);

function DamageCheck() {

    if (localStorage.getItem("DamageTake") > 0 ) {

        console.log("So - " + player.Health)
        if (Math.floor(Math.random() * (player.PossDamage + 1)) == 0) {

            player.Health -= (localStorage.getItem("DamageTake") - player.Armour)
        }

        else {
            player.Health -= localStorage.getItem("DamageTake")
        }

        console.log(player.Health)
        localStorage.setItem("DamageTake", 0);
    } 
}


let puedePulsar = true; // Variable que controla si la tecla está activa
const tiempoPausa = 1000;

if (localStorage.getItem("ButtonLinkType") == "Fight") {

document.addEventListener('keyup', (evento) => {
  // 1. Comprobamos si es la tecla deseada Y si no está en pausa
  if (evento.key === ' ' && puedePulsar) {
    
    // 2. Bloqueamos la tecla inmediatamente
    puedePulsar = false;

    console.log("Space")
    localStorage.setItem("AttackDamage", player.Damage);
    localStorage.setItem("AttackDamageRange", player.WeaponRange);

    let vid = document.getElementById("Lake"); 
    vid.play()

    // 4. Programamos el desbloqueo después de la pausa
    setTimeout(() => {
      puedePulsar = true;
      console.log('Ya puedes volver a pulsar la tecla.');
    }, tiempoPausa);
  }
});

}
