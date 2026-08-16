const btnCta = document.getElementById('btn-cta');
const formContato = document.getElementById('form-contato');

const inputCep = document.getElementById('cep');
const btnBuscarCep = document.getElementById('btn-buscar-cep');
const btnContinuarInscricao = document.getElementById('btn-continuar-inscricao');

const inputLogradouro = document.getElementById('logradouro');
const inputBairro = document.getElementById('bairro');
const inputLocalidade = document.getElementById('localidade');
const inputUf = document.getElementById('uf');

const areaAlerta = document.getElementById('mensagem-cep');
const secaoContato = document.getElementById('contato');


// Consulta o endereço através do ViaCEP
async function buscarEnderecoPorCep() {
    const cep = inputCep.value.replace(/\D/g, '');

    if (cep.length !== 8) {
        alert('Digite um CEP válido com 8 números.');
        return;
    }

    try {
        btnBuscarCep.disabled = true;
        btnBuscarCep.textContent = 'Consultando...';

        inputLogradouro.placeholder = 'Buscando endereço...';

        const resposta = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`
        );

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        const dadosEndereco = await resposta.json();

        if (dadosEndereco.erro) {
            alert('CEP não encontrado. Verifique os números.');

            limparCamposEndereco();
            atualizarMensagemCep();
            esconderFormulario();

            return;
        }

        preencherEndereco(dadosEndereco);
        verificarDisponibilidade(dadosEndereco);

    } catch (erro) {
        console.error('Erro ao buscar o CEP:', erro);

        alert('Não foi possível consultar o CEP. Tente novamente.');

        limparCamposEndereco();
        atualizarMensagemCep();
        esconderFormulario();

    } finally {
        btnBuscarCep.disabled = false;
        btnBuscarCep.textContent = 'Verificar CEP';
    }
}


// Preenche os campos com os dados retornados pela API
function preencherEndereco(endereco) {
    inputLogradouro.value = endereco.logradouro || '';
    inputBairro.value = endereco.bairro || '';
    inputLocalidade.value = endereco.localidade || '';
    inputUf.value = endereco.uf || '';

    inputLogradouro.placeholder = 'Rua / Logradouro';
}


// Verifica se o endereço está dentro da área de cobertura
function verificarDisponibilidade(endereco) {
    const cidade = (endereco.localidade || '').trim().toLowerCase();
    const uf = (endereco.uf || '').trim().toUpperCase();

    if (cidade === 'fortaleza' && uf === 'CE') {
        atualizarMensagemCep(
            'Disponível para Fortaleza/CE! Você pode continuar com sua inscrição.',
            true
        );

        mostrarFormulario();

        return;
    }

    atualizarMensagemCep(
        'No momento, a inscrição está disponível apenas para Fortaleza/CE.',
        false
    );

    esconderFormulario();
}


// Atualiza a mensagem de disponibilidade
function atualizarMensagemCep(mensagem, disponivel = false) {
    if (!areaAlerta) {
        return;
    }

    if (!mensagem) {
        areaAlerta.textContent =
            'Insira seu CEP para validar a disponibilidade do certificado físico na sua localidade.';
        return;
    }

    areaAlerta.textContent = mensagem;
}


// Mostra o botão para continuar a inscrição
function mostrarFormulario() {
    btnContinuarInscricao.hidden = false;
}


// Esconde o formulário e o botão de continuação
function esconderFormulario() {
    btnContinuarInscricao.hidden = true;
    secaoContato.hidden = true;
}


// Mostra o formulário de inscrição
function abrirFormulario() {
    secaoContato.hidden = false;

    secaoContato.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });

    const inputNome = document.getElementById('nome');

    if (inputNome) {
        inputNome.focus();
    }
}


// Limpa os campos do endereço
function limparCamposEndereco() {
    inputLogradouro.value = '';
    inputBairro.value = '';
    inputLocalidade.value = '';
    inputUf.value = '';

    inputLogradouro.placeholder = 'Rua / Logradouro';
}


// Botão principal da landing page
if (btnCta) {
    btnCta.addEventListener('click', () => {
        const secaoCep = document.querySelector('.cep-container');

        if (secaoCep) {
            secaoCep.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
}


// Botão de consulta do CEP
if (btnBuscarCep) {
    btnBuscarCep.addEventListener('click', (evento) => {
        evento.preventDefault();
        buscarEnderecoPorCep();
    });
}


// Se o usuário alterar o CEP, exige uma nova validação
if (inputCep) {
    inputCep.addEventListener('input', () => {
        esconderFormulario();
        limparCamposEndereco();
        atualizarMensagemCep();
    });
}


// Botão "Continuar para inscrição"
if (btnContinuarInscricao) {
    btnContinuarInscricao.addEventListener('click', () => {
        abrirFormulario();
    });
}


// Envio do formulário
if (formContato) {
    formContato.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const inputNome = document.getElementById('nome');
        const inputEmail = document.getElementById('email');

        const nomeInscrito = inputNome.value.trim();
        const emailInscrito = inputEmail.value.trim();

        if (!nomeInscrito || !emailInscrito) {
            alert('Preencha seu nome e e-mail antes de continuar.');
            return;
        }

        alert(
            `Excelente, ${nomeInscrito}!\n\n` +
            `Sua inscrição para o Webinar foi confirmada com sucesso!\n` +
            `Enviamos os dados de acesso para o e-mail: ${emailInscrito}.`
        );

        formContato.reset();
        esconderFormulario();
        limparCamposEndereco();
        inputCep.value = '';
        atualizarMensagemCep();
    });
}