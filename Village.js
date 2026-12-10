
function River() {

let column = 1
let river = Math.floor((Math.random() * 8) + 1);
let cell = document.getElementById(column * 10 + river);

village[column - 1][river - 1] = 2
	
cell.style.backgroundColor = "blue"

for (let i = 0; i < 7; i++) {
	let position = Math.floor(Math.random() * 3);
	column += 1
	
		if (position === 0) {
			if (river > 1) {
				river -= 1
			}
		}
	
		else if (position === 1) {
			river += 0
		}
	
		else if (position === 2) {
			if (river < 8) {
				river += 1
			}
		}

		cell = document.getElementById(column * 10 + river);
		cell.style.backgroundColor = "blue"
		village[column - 1][river - 1] = 2
}

console.log(village)
}


function Mountain() {

let column =  Math.floor((Math.random() * 8) + 1);
let row =  Math.floor((Math.random() * 8) + 1);
let cell = document.getElementById(column * 10 + row);

cell.style.backgroundColor = "grey"

village[column - 1][row - 1] = 3

}



function DistrictCenter () {

let column =  Math.floor((Math.random() * 8) + 1);
let row =  Math.floor((Math.random() * 8) + 1);

if (village[column - 1][row - 1] != 1) {
	DistrictCenter()
}

else {

let cell = document.getElementById(column * 10 + row);

cell.style.backgroundColor = "brown"

village[column - 1][row - 1] = 4

}

}


function DrawVillage() {
	let row = 1
	let column = 1

	for (let i = 0; i < 8; i++) {

		console.log("Pablo")
		for (let i = 0; i < 8; i++) {
			let cell = document.getElementById(row * 10 + column);

			if (village[row - 1][column - 1] === 1) {
			cell.style.backgroundColor = "green"
			console.log("green")
			}

			if (village[row - 1][column - 1] === 2) {
			cell.style.backgroundColor = "blue"
			console.log("green")
			}

			if (village[row - 1][column - 1] === 3) {
			cell.style.backgroundColor = "grey"
			}
			if (village[row - 1][column - 1] === 4) {
			cell.style.backgroundColor = "brown"
			}

			column += 1
			console.log(i)
		}

		column = 1
		i = 0
		row += 1
	}
	console.log(village)
}


function NewVillage() {
	
	village = [
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1]
	
	]
	
	Mountain()
	Mountain()
	Mountain()
	Mountain()
	Mountain()
	Mountain()
	
	River()
	
	DistrictCenter()
	
	localStorage.setItem('village', JSON.stringify(village));
}


let village = [
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1],
	[ 1, 1, 1, 1, 1, 1, 1, 1]
	
]

let datosGuardados = localStorage.getItem('village');

let  SavedVillage = datosGuardados ? JSON.parse(datosGuardados) : [, [0, 0]];

if (SavedVillage[0][0] >= 0) {
	village = SavedVillage
	DrawVillage()
}

else {
	
Mountain()
Mountain()
Mountain()
Mountain()
Mountain()
Mountain()

River()

DistrictCenter()

localStorage.setItem('village', JSON.stringify(village));

}

