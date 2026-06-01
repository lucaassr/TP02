    const meriendas = ['Medialunas', 'Vigilantes', 'Churros', 'Alfajores', 'Pepas', 'Sanguches'];

const listaContenedor = document.getElementById('lista-meriendas');
const btnContar = document.getElementById('btn-contar');
const resultadoContador = document.getElementById('resultado-contador');

meriendas.forEach(merienda => {
    const elemento = document.createElement('p');
    elemento.textContent = `• ${merienda}`;
    elemento.className = 'item-merienda';
    listaContenedor.appendChild(elemento);
});


btnContar.addEventListener('click', () => {
    resultadoContador.textContent = `Ofrecemos un total de ${meriendas.length} variedades de meriendas.`;
});