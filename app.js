// Realiza o sorteio dos números com base nos parâmetros definidos pelo usuário
function sortear() {
    // Recupera os valores inseridos pelo usuário e converte para inteiro
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    // Valida se o valor inicial é menor que o valor final do intervalo
    if (de >= ate) {
        alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
        return;
    }

    // Valida se a quantidade solicitada cabe no intervalo informado
    if (quantidade > (ate - de + 1)) {
        alert('Campo "Quantidade de números" deve ser menor ou igual ao intervalo informado no campo "Do número" até o campo "Até o número". Verifique!');
        return;
    }

    // Array que armazenará os números sorteados, garantindo que não haja repetição
    let sorteados = [];
    let numero;

    // Gera a quantidade de números aleatórios especificada pelo usuário
    for (let i = 0; i < quantidade; i++) {
        numero = obterNumeroAleatorio(de, ate);

        // Garante que cada número sorteado seja único
        while (sorteados.includes(numero)) {
            numero = obterNumeroAleatorio(de, ate);
        }

        sorteados.push(numero);
    }

    // Exibe os números sorteados na página
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;

    // Habilita o botão "Reiniciar" após o sorteio
    alterarStatusBotao();
}

// Gera um número aleatório entre min e max (inclusive)
function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Alterna o status do botão "Reiniciar" entre habilitado e desabilitado
function alterarStatusBotao() {
    let botao = document.getElementById('btn-reiniciar');

    if (botao.classList.contains('container__botao-desabilitado')) {
        botao.classList.remove('container__botao-desabilitado');
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }
}

// Limpa os campos de entrada e restaura o resultado ao estado inicial
function reiniciar() {
    document.getElementById('quantidade').value = '';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados: nenhum até agora</label>';

    // Desabilita novamente o botão "Reiniciar" após a limpeza
    alterarStatusBotao();
}