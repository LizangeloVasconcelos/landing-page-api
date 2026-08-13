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
// Mantendo a URL segura e compatível com ambiente local e hospedado
const urlApi = `https://viacep.com.br/ws/${cepLimpo}/json/`;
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

// --- DIRECIONAMENTO INTELIGENTE (Ajuste de Negócio / UX) ---
// Captura o parágrafo de instrução da seção de CEP para mudar o texto dinamicamente
const areaAlerta = document.querySelector('.cep-container p');

if (dadosEndereco.localidade && dadosEndereco.localidade.toLowerCase() === 'fortaleza') {
    areaAlerta.innerHTML = `✅ <strong>Disponível para Fortaleza!</strong> <br> Você pode prosseguir com o cadastro.`;
} else {
    areaAlerta.innerHTML = `⚠️ <strong>Fora da área de cobertura!</strong> <br> Infelizmente, não atendemos sua região.`;
}
} catch (erro) {
alert('Ocorreu um erro ao buscar o CEP. Por favor, tente novamente mais tarde.');
console.error('Erro na busca do CEP:', erro);
limparCamposEndereco();
}
};  

// ===========================================================================================================
// 3. EVENTOS DE INTERAÇÃO (Adicione este bloco no final do seu arquivo para ativar os botões)
// ===========================================================================================================

// Ativa o botão "Verificar CEP" para chamar a sua função de busca
if (btnBuscarCep) {
    btnBuscarCep.addEventListener('click', (evento) => {
        evento.preventDefault(); 
        buscarEnderecoPorCep();
    });
}

// Ativa o botão de rolagem suave "Garantir Minha Vaga"
if (btnCta) {
    btnCta.addEventListener('click', () => {
        const secaoContato = document.getElementById('contato');
        if (secaoContato) {
            secaoContato.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Ativa o envio do formulário com o alerta de agradecimento exigido
if (formContato) {
    formContato.addEventListener('submit', (evento) => {
        evento.preventDefault(); 

        const nomeInscrito = document.getElementById('nome').value.trim();
        const emailInscrito = document.getElementById('email').value.trim();

        alert(`🎉 Excelente, ${nomeInscrito}!\n\nSua inscrição para o Webinar foi confirmada com sucesso!\nEnviamos todos os dados de acesso para o e-mail: ${emailInscrito}.`);

        formContato.reset();
        
        // Limpa os campos do endereço após o envio
        if (typeof limparCamposEndereco === 'function') {
            limparCamposEndereco();
        }
    });
}

// ===========================================================================================================
// 4. FUNÇÃO AUXILIAR PARA LIMPAR CAMPOS DO ENDEREÇO
// ===========================================================================================================
function limparCamposEndereco() {
    if (inputLogradouro) inputLogradouro.value = '';
    if (inputBairro) inputBairro.value = '';
    if (inputLocalidade) inputLocalidade.value = '';
    if (inputUf) inputUf.value = '';
    if (inputLogradouro) inputLogradouro.placeholder = 'Rua / Logradouro';
}
