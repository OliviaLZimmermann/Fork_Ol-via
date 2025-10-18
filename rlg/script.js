// Seleciona elementos do DOM
const horasElement = document.getElementById('horas');
const minutosElement = document.getElementById('minutos');
const segundosElement = document.getElementById('segundos');

// Valida elementos antes de iniciar o relógio
if (!horasElement || !minutosElement || !segundosElement) {
    console.error('Elementos do relógio não encontrados.');
} else {
    // Inicia o relógio apenas se todos os elementos existirem
    const INTERVALO_ATUALIZACAO = 1000; // 1 segundo em milissegundos
    
    const relogio = setInterval(function atualizarRelogio() {
        const agora = new Date();
        let horas = agora.getHours();
        let minutos = agora.getMinutes();
        let segundos = agora.getSeconds();

        // Adiciona zero à esquerda para números menores que 10
        horas = horas < 10 ? `0${horas}` : horas;
        minutos = minutos < 10 ? `0${minutos}` : minutos;
        segundos = segundos < 10 ? `0${segundos}` : segundos;

        // Atualiza o DOM
        horasElement.textContent = horas;
        minutosElement.textContent = minutos;
        segundosElement.textContent = segundos;
    }, INTERVALO_ATUALIZACAO);

    // Opcional: Expõe função para parar o relógio
    window.pararRelogio = function() {
        clearInterval(relogio);
    };
}