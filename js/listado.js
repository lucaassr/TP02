document.addEventListener('DOMContentLoaded', () => {

    const productos = [
        { nombre: 'Medialuna de Manteca', categoria: 'Gluten' },
        { nombre: 'Pan sin TACC', categoria: 'Sin gluten' },
        { nombre: 'Churros Tradicionales', categoria: 'Gluten' },
        { nombre: 'Alfajor de Maicena sin TACC', categoria: 'Sin gluten' },
        { nombre: 'Sanguche de JyQ', categoria: 'Gluten' },
        { nombre: 'Pepas', categoria: 'Gluten' }
    ];

    const contenedor = document.getElementById('contenedor-listado');
    const btnTodos = document.getElementById('btn-todos');
    const btnSinGluten = document.getElementById('btn-sin-gluten');


    function renderizarProductos(lista) {
        contenedor.innerHTML = '';
        
        lista.forEach(prod => {
            const bloque = document.createElement('div');
            bloque.className = 'bloque-producto';
            bloque.innerHTML = `
                <h3>${prod.nombre}</h3>
                <span class="badge">${prod.categoria}</span>
            `;
            contenedor.appendChild(bloque);
        });
    }


    renderizarProductos(productos);


    btnTodos.addEventListener('click', () => {
        renderizarProductos(productos);
    });

    
    btnSinGluten.addEventListener('click', () => {
        const filtrados = productos.filter(prod => prod.categoria === 'Sin gluten');
        renderizarProductos(filtrados);
    });

});