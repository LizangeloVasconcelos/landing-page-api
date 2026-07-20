// ===========================================================================================================
// ATIVIDADE 4 E 5 - SCRIPT DE INTERAÇÃO COM O DOM E CONSUMO DE API ASSÍNCRONA (ViaCep)
// ===========================================================================================================

// 1. MAPEAMENTO DOS ELEMENTOS DO DOM (Captura dos inputs e botões pelos seus IDs)
const btnCta = document.getElementById('btn-cta');
const formContato = document.getElementById('form-contato');

const inputCep = document.getElementById('cep');
const btnBuscarCep = document.getElementById('btn-buscar-cep');

const inputLogradouro = document.getElementById('logradouro');
const inputBairro = document.getElementById('bairro');
const inputLocalidade = document.getElementById('localidade');
const inputUf = document.getElementById('uf');

// ===========================================================================================================
// 2. CONSUMO DA API VIACEP (Função Assíncrona com tratamento de erros)
// ===========================================================================================================
async function buscarEnderecoPorCep() {
    // Limpa os caracteres que não são números e remove espaços vazios do input do usuário
    const cepLimpo = inputCep.value.trim().replace(/\D/g, '');

    // Validação básica de tamanho de CEP antes de ir buscar na API
    if (cepLimpo.length !== 8) {
        alert('Por favor, digite um CEP válido contendo exatamente 8 números!');
        return;
    }

    try {
        // Altera visualmente os campos para sinalizar que a busca está acontecendo
        inputLogradouro.placeholder = 'Buscando dados no ViaCep...';
        
        // Faz a requisição HTTP assíncrona na URL do ViaCep
        const urlApi = `//viacep.com.br/ws/${cepLimpo}/json/`;
        const respostaHttp = await fetch(urlApi);
        
        // Transforma a resposta bruta do servidor em um objeto JSON manipulável
        const dadosEndereco = await respostaHttp.json();

        // Se o ViaCep não encontrar o CEP, ele retorna a propriedade "erro: true" no JSON
        if (dadosEndereco.erro) {
            alert('CEP não localizado no banco de dados do ViaCep! Verifique os números.');
            limparCamposEndereco();
            return;
        }

        // Escreve os dados recebidos da API direto nos inputs correspondentes da tela
        inputLogradouro.value = dadosEndereco.logradouro || 'Sem logradouro registrado';
        inputBairro.value = dadosEndereco.bairro || 'Sem bairro registrado';
        inputLocalidade.value = dadosEndereco.localidade;
        inputUf.value = dadosEndereco.uf;

    } catch (erroSistema) {
        // Trata falhas técnicas caso a internet caia ou o servidor do ViaCep fique fora do ar
        console.error('Falha técnica na requisição do ViaCep:', erroSistema);
        alert('Houve um erro técnico ao se conectar com o ViaCep. Tente novamente mais tarde!');
        limparCamposEndereco();
    }
}

// Função auxiliar para resetar os placeholders caso a busca falhe
function limparCamposEndereco() {
    inputLogradouro.value = '';
    inputBairro.value = '';
    inputLocalidade.value = '';
    inputUf.value = '';
    inputLogradouro.placeholder = 'Rua / Logradouro';
}

// ===========================================================================================================
// 3. EVENTOS DE INTERAÇÃO (Escutadores de Eventos - Event Listeners)
// ===========================================================================================================

// Escutador do botão "Verificar CEP"
btnBuscarCep.addEventListener('click', (evento) => {
    evento.preventDefault(); // Impede comportamentos indesejados da página
    buscarEnderecoPorCep();
});

// Ação do Botão de Chamada para Ação (CTA) "Garantir Minha Vaga"
btnCta.addEventListener('click', () => {
    // Rola a página de forma suave direto para a área do formulário de contato/inscrição
    document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
});

// Manipulação e Envio do Formulário de Contato / Inscrição
formContato.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Impede o recarregamento automático da página ao enviar o formulário

    // Captura os valores inseridos pelo usuário no formulário
    const nomeInscrito = document.getElementById('nome').value.trim();
    const emailInscrito = document.getElementById('email').value.trim();

    // Mensagem amigável de sucesso e agradecimento exigida no enunciado
    alert(`🎉 Excelente, ${nomeInscrito}!\n\nSua inscrição para o Webinar foi confirmada com sucesso!\nEnviamos todos os dados de acesso para o e-mail: ${emailInscrito}.`);

    // Reseta todos os campos do formulário na tela após o sucesso
    formContato.reset();
    limparCamposEndereco();
});
