// Live Coding 1: Manejo del DOM

// I. Acceso a elementos
console.log('--- I. Acceso a Elementos ---');
const titulo = document.getElementById('titulo');
console.log(titulo); // Devuelve el elemento html completo
console.log(titulo.textContent); // Devuelve el contenido del elemento (texto)

const parrafos = document.getElementsByClassName('descripcion');
console.log(parrafos); // Devuelve toda la lista (HTML Collection) de parrafos con clase descripcion.
console.log(typeof parrafos);
console.log(parrafos[0].textContent);

const lista = document.getElementsByTagName('li');
console.log(lista);

const pElemento = document.querySelector('.elemento'); // devuelve SOLO la primera coincidencia
console.log(pElemento.textContent);

const pElementos = document.querySelectorAll('.elemento'); // devuelve TODAS las coincidencias
console.log(pElementos);
const pElementosClass = document.getElementsByClassName('elemento');
console.log(pElementosClass);

// II. Modificar contenido de elementos
console.log('\n--- II. Modificar contenido de elementos ---');
titulo.textContent = 'Título modificado desde JS';
console.log(titulo.textContent);

titulo.innerHTML = 'Con <code>innerHTML</code>';

// III. Modificar atributos
console.log('\n--- III. Modificar atributos ---');
const imagen = document.querySelector('img');
console.log(imagen);
console.log(imagen.src);
console.log(imagen.alt);
console.log(imagen.width);

imagen.width = 300;
imagen.src =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNmFEeAbNeBYS6KcEr5QJiPnuExQ49kc4YPw&s';

const enlace = document.getElementsByTagName('a')[0];
console.log(enlace);
// console.log(enlace[0]);

enlace.href = 'https://www.latercera.cl';
console.log(enlace.target);
enlace.target = '_blank';

enlace.dataset.id = 'otro-id';
console.log(enlace.dataset.id);

console.log(enlace.getAttribute('href'));
console.log(enlace.getAttribute('target'));

enlace.setAttribute('href', 'https://www.google.com');

// Crear elementos --> createElement
const nuevoDiv = document.createElement('div');

// > asignar atributos
nuevoDiv.setAttribute('id', 'nuevoDiv');

// > asignar contenido
nuevoDiv.textContent = 'Nuevo div';

// > modificar lista de clases
nuevoDiv.classList.add(
  'bg-secondary',
  'border',
  'rounded-3',
  'p-4',
  'text-warning',
  'my-4',
  'w-50',
);

// nuevoDiv.classList.remove('w-50');
nuevoDiv.classList.replace('w-50', 'w-25'); // reemplaza una clase (w-50) por otra (w-25)
nuevoDiv.classList.toggle('text-warning');

// > agregar al DOM
const main = document.getElementsByTagName('main')[0];
const section = main.lastElementChild;

nuevoDiv.style.color = 'white';
nuevoDiv.style.fontWeight = 'bold'; // css: font-weight, js: fontWeight
section.appendChild(nuevoDiv);

const h2 = document.createElement('h2');
h2.textContent = 'Creando elementos desde JS';

// Inserta un nuevo nodo antes de otro nodo de referencia
section.insertBefore(h2, nuevoDiv); // nodoPadre.insertBefore(nuevoNodo, nodoReferencia)

h2.remove();
