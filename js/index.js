document.addEventListener('DOMContentLoaded', () => {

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
        const cantidad = meriendas.length;
        
        if (cantidad > 0) {
            resultadoContador.textContent = `Ofrecemos un total de ${cantidad} variedades de meriendas.`;
        } else {
            resultadoContador.textContent = "Lo sentimos, no hay variedades de meriendas disponibles.";
        }
    });


});