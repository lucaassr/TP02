document.addEventListener('DOMContentLoaded', () => {
    const tarjetas = document.querySelectorAll('.tarjeta');
    const contadorTexto = document.getElementById('contador-tarjetas');

    tarjetas.forEach(tarjeta => {
        tarjeta.addEventListener('click', () => {

            tarjeta.classList.toggle('seleccionada');

            const seleccionadas = document.querySelectorAll('.tarjeta.seleccionada').length;
            contadorTexto.textContent = `Tarjetas seleccionadas: ${seleccionadas}`;

            if (seleccionadas === 1) {
                contadorTexto.textContent = `Tienes ${seleccionadas} tarjeta seleccionada.`;
            } else {
                contadorTexto.textContent = `Tienes ${seleccionadas} tarjetas seleccionadas.`;
            }
        });
    });
});