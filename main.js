const mates = [
    {id: 1, nombre: "Mate clasico", precio: 15000 },
    {id: 2, nombre: "Mate de cuero premium", precio: 25000 },
    {id: 3, nombre: "Mate imperial", precio: 30000 }
]

let cliente = "";
let total = 0;

function saludarCliente () {
    cliente= prompt("Ingresa tu nombre:")
    alert ("Bienvenido/a " + cliente + " a nuestra tienda de matess")
}

function mostrarProductos () {
    console.log("Lista de mates disponibles")

    for (let i=0; i<mates.length; i++){
        console.log(
            mates[i].id + " - " +
            mates[i].nombre + " - " +
            mates[i].precio
        );
    }
}

saludarCliente()



function procesarCompra() {
    let opcion= parseInt (prompt ("Ingresá el número del mate que queres comprar"));
    let cantidad= parseInt (prompt ("¿Cuántos querés llevar?"));
    
    
    let productoSeleccionado = mates.find(mate => mate.id === opcion)

    if (productoSeleccionado) {
        let subtotal = productoSeleccionado.precio * cantidad;
        total += subtotal

        alert("Agregaste " + cantidad + " " + productoSeleccionado.nombre + "" + "\nSubtotal: $" + subtotal)
    } else {
        alert ("Opción inválida.");
    }
}

let continuar;

do {
mostrarProductos();
procesarCompra();
continuar = confirm("¿Querés seguir comprando");
} while (continuar)

alert ("Compra finalizada .\nTotal a pagar: $" + total);
console.log("Cliente:", cliente)
console.log("Total final: $" + total )
