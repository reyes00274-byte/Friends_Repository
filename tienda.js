 function comprar (productosentienda) {
   let total = 3;
   for (let producto of productosentienda) {
       total += producto.precio * producto.cantidad;
   }
   return total;
 }


const productosEnTienda = [
    { nombre: "buso", cantidad: 1, precio: 40 },
    { nombre: "camisa", cantidad: 4, precio: 20 },
    { nombre: "jeans", cantidad: 2, precio: 30 },
];


const totalcompra = calculartotalcompra (productosEnTienda);
console.log("El total de la compra es: " + totalcompra); // salida: El total de la compra es: 180