// Capturando os elementos da tela
const senhaDisplay = document.getElementById('senha-display');
const btnMenos = document.getElementById('btn-menos');
const btnMais = document.getElementById('btn-mais');
const tamanhoTexto = document.getElementById('tamanho-senha');
const btnGerar = document.getElementById('btn-gerar');

const chkMaiusculas = document.getElementById('chk-maiusculas');
const chkMinusculas = document.getElementById('chk-minusculas');
const chkNumeros = document.getElementById('chk-numeros');
const chkSimbolos = document.getElementById('chk-simbolos');
const indicadorForca = document.getElementById('indicador-forca');

// Dicionário de caracteres
const chars = {
    maiusculas: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    minusculas: 'abcdefghijklmnopqrstuvwxyz',
    numeros: '0123456789',
    simbolos: '!@#$%^&*()_+~|}{[]:;?><,./-='
};

let tamanhoAtual = 12;

// Funções para aumentar ou diminuir a quantidade de caracteres
btnMenos.addEventListener('click', () => {
    if (tamanhoAtual > 4) {
        tamanhoAtual--;
        tamanhoTexto.textContent = tamanhoAtual;
        gerarSenha();
    }
});

btnMais.addEventListener('click', () => {
    if (tamanhoAtual < 30) {
        tamanhoAtual++;
        tamanhoTexto.textContent = tamanhoAtual;
        gerarSenha();
    }
});

// Atualiza a senha se clicar em uma caixa de seleção
[chkMaiusculas, chkMinusculas, chkNumeros, chkSimbolos].forEach(chk => {
    chk.addEventListener('change', gerarSenha);
});

// Função para definir a cor da força da senha
function atualizarForca(senha) {
    let pontos = 0;
    if (senha.length >= 8) pontos++;
    if (senha.length >= 14) pontos++;
    if (/[A-Z]/.test(senha) && /[a-z]/.test(senha)) pontos++;
    if (/[0-9]/.test(senha)) pontos++;
    if (/[^A-Za-z0-9]/.test(senha)) pontos++;

    indicadorForca.className = ''; // Limpa as classes

    if (pontos <= 2) {
        indicadorForca.classList.add('forca-fraca'); // Vermelho
    } else if (pontos <= 4) {
        indicadorForca.classList.add('forca-media'); // Amarelo
    } else {
        indicadorForca.classList.add('forca-forte'); // Verde
    }
}

// Lógica de geração da senha
function gerarSenha() {
    let caracteresPermitidos = '';
    
    if (chkMaiusculas.checked) caracteresPermitidos += chars.maiusculas;
    if (chkMinusculas.checked) caracteresPermitidos += chars.minusculas;
    if (chkNumeros.checked) caracteresPermitidos += chars.numeros;
    if (chkSimbolos.checked) caracteresPermitidos += chars.simbolos;

    // Se tudo estiver desmarcado, não gera nada
    if (caracteresPermitidos === '') {
        senhaDisplay.value = '';
        indicadorForca.className = 'forca-fraca';
        return;
    }

    let senhaGerada = '';
    for (let i = 0; i < tamanhoAtual; i++) {
        const randomIndex = Math.floor(Math.random() * caracteresPermitidos.length);
        senhaGerada += caracteresPermitidos[randomIndex];
    }

    senhaDisplay.value = senhaGerada;
    atualizarForca(senhaGerada);
}

// Botão gerar
btnGerar.addEventListener('click', gerarSenha);

// Gera uma senha automaticamente ao abrir a página
gerarSenha();