const API = "http://localhost:3000/productos";

const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tablaProductos");

let productoEditar = null;

async function obtenerProductos(){

const respuesta = await fetch(API);
const productos = await respuesta.json();

tabla.innerHTML = "";

productos.forEach(producto => {

tabla.innerHTML += `
<tr>
<td>${producto.nombre}</td>
<td>${producto.cantidad}</td>
<td>$${producto.precio}</td>
<td>

<button
class="btnEditar"
onclick="editarProducto(
'${producto._id}',
'${producto.nombre}',
${producto.cantidad},
${producto.precio}
)"
>
Editar
</button>

<button
class="btnEliminar"
onclick="eliminarProducto('${producto._id}')"
>
Eliminar
</button>

</td>
</tr>
`;

});

}

formulario.addEventListener("submit", async(e)=>{

e.preventDefault();

const nombre = document.getElementById("nombre").value;
const cantidad = document.getElementById("cantidad").value;
const precio = document.getElementById("precio").value;

const producto = {
nombre,
cantidad,
precio
};

if(productoEditar){

await fetch(`${API}/${productoEditar}`,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(producto)
});

productoEditar = null;

document.getElementById("btnGuardar").textContent = "Guardar";

}else{

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(producto)
});

}

formulario.reset();

obtenerProductos();

});

async function eliminarProducto(id){

if(!confirm("¿Eliminar producto?")) return;

await fetch(`${API}/${id}`,{
method:"DELETE"
});

obtenerProductos();

}

function editarProducto(id,nombre,cantidad,precio){

productoEditar = id;

document.getElementById("nombre").value = nombre;
document.getElementById("cantidad").value = cantidad;
document.getElementById("precio").value = precio;

document.getElementById("btnGuardar").textContent = "Actualizar";

}

obtenerProductos();