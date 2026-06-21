// =========================
// CARRITO
// =========================

let carrito = JSON.parse(
localStorage.getItem("carrito")
) || [];

let total = 0;

// =========================
// INICIAR
// =========================

window.onload = function(){

actualizarCarrito();

};

// =========================
// AGREGAR PRODUCTO
// =========================

function agregarCarrito(nombre,precio){

carrito.push({

nombre:nombre,
precio:precio

});

localStorage.setItem(
"carrito",
JSON.stringify(carrito)
);

actualizarCarrito();

mostrarNotificacion(
"✅ " + nombre + " agregado"
);

}

// =========================
// ACTUALIZAR CARRITO
// =========================

function actualizarCarrito(){

const lista =
document.getElementById(
"listaCarrito"
);

const totalTexto =
document.getElementById(
"total"
);

lista.innerHTML = "";

total = 0;

if(carrito.length === 0){

lista.innerHTML =

`

<p>
🛒 No hay productos
</p>
`;

}

carrito.forEach((item,index)=>{

total += item.precio;

lista.innerHTML +=

`

<div class="item-carrito">

<p>

${item.nombre}

</p>

<p>

S/${item.precio}

</p>

<button
onclick="eliminarProducto(${index})"

>

❌

</button>

</div>
`;

});

totalTexto.innerHTML =

"Total: S/" + total;

}

// =========================
// ELIMINAR PRODUCTO
// =========================

function eliminarProducto(index){

carrito.splice(index,1);

localStorage.setItem(
"carrito",
JSON.stringify(carrito)
);

actualizarCarrito();

}

// =========================
// COMPRAR
// =========================

document
.getElementById("btnComprar")
.addEventListener(
"click",
comprar
);

function comprar(){

if(carrito.length === 0){

mostrarNotificacion(
"⚠️ Agrega productos primero"
);

return;

}

const mensaje =
document.getElementById(
"mensajeCompra"
);

mensaje.style.display =
"block";

mensaje.innerHTML =

`
🎉 Pedido realizado correctamente

<br><br>

💰 Total: S/${total}

<br><br>

🚚 Tu pedido está siendo preparado
`;

setTimeout(()=>{

mensaje.innerHTML =

`👨‍🍳 Preparando pedido...`;

},3000);

setTimeout(()=>{

mensaje.innerHTML =

`🛵 Pedido en camino...`;

},6000);

setTimeout(()=>{

mensaje.innerHTML =

`
✅ Pedido entregado

<br><br>

Gracias por comprar
`;

},9000);

carrito = [];

localStorage.removeItem(
"carrito"
);

actualizarCarrito();

}

// =========================
// BUSCADOR
// =========================

const buscador =
document.getElementById(
"buscar"
);

buscador.addEventListener(
"keyup",
function(){

let texto =
this.value.toLowerCase();

let productos =
document.querySelectorAll(
".producto"
);

productos.forEach(producto=>{

let nombre =
producto.querySelector(
"h3"
)
.textContent
.toLowerCase();

if(
nombre.includes(texto)
){

producto.style.display =
"block";

}else{

producto.style.display =
"none";

}

});

}
);

// =========================
// NOTIFICACION
// =========================

function mostrarNotificacion(texto){

const noti =
document.createElement("div");

noti.innerHTML =
texto;

noti.style.position =
"fixed";

noti.style.top =
"20px";

noti.style.right =
"20px";

noti.style.background =
"#00c853";

noti.style.color =
"white";

noti.style.padding =
"15px";

noti.style.borderRadius =
"10px";

noti.style.zIndex =
"9999";

document.body.appendChild(
noti
);

setTimeout(()=>{

noti.remove();

},2500);

}

// =========================
// CATEGORIAS
// =========================

const categorias =
document.querySelectorAll(
".categoria"
);

categorias.forEach(categoria=>{

categoria.addEventListener(
"click",
()=>{

mostrarNotificacion(
categoria.textContent
);

}
);

});

// =========================
// RESEÑAS FALSAS
// =========================

const opiniones = [

"⭐⭐⭐⭐⭐ Excelente comida",

"⭐⭐⭐⭐ Muy buena atención",

"⭐⭐⭐⭐⭐ Llegó rápido",

"⭐⭐⭐⭐ Todo muy rico",

"⭐⭐⭐⭐⭐ Volveré a pedir"

];

console.log(
"Opiniones:",
opiniones
);

// =========================
// MODO OSCURO (FUTURO)
// =========================

function modoOscuro(){

document.body.classList.toggle(
"dark"
);

}

