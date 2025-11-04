
// =========================================================
// 1. BANCO DE DADOS DA HISTÓRIA (O "Fluxograma" em JavaScript)
// =========================================================
const gameScenes = {
    'start': {
        text: "Você acorda em uma cela escura. A porta está entreaberta. O que você faz?",
        choices: [
            { text: "Sair silenciosamente.", nextScene: 'corridor' },
            { text: "Gritar por um guarda.", nextScene: 'guardEncounter' }
        ]
    },
    'corridor': {
        text: "Você se arrasta para um corredor silencioso. Há duas direções: Esquerda (escuridão) ou Direita (uma fraca luz de tocha).",
        choices: [
            { text: "Ir para a Esquerda.", nextScene: 'darkEnd' },
            { text: "Ir para a Direita.", nextScene: 'treasureRoom' }
        ]
    },
    'guardEncounter': {
        text: "Um guarda vem e te nocauteia. Fim de Jogo.",
        choices: [] // Fim de jogo, sem escolhas
    },
    'darkEnd': {
        text: "Você cai em um poço. Sua aventura termina aqui. Fim de Jogo.",
        choices: [] // Fim de jogo, sem escolhas
    },
    'treasureRoom': {
        text: "Você encontrou o mapa da Cidade Perdida! Você escapa! Vitória!",
        choices: [] // Vitória, sem escolhas
    }
};

// =========================================================
// 2. VARIÁVEIS DE ESTADO (Onde o jogo está)
// =========================================================
let currentSceneId = 'start'; // Começa sempre na cena 'start'

// =========================================================
// 3. FUNÇÕES PRINCIPAIS DO JOGO
// =========================================================

/**
 * @function startGame
 * Inicia ou reinicia o jogo, indo para a cena inicial.
 */
function startGame() {
    currentSceneId = 'start';
    document.getElementById('restart-button').style.display = 'none'; // Esconde o botão de recomeçar
    goToScene(currentSceneId);
}

/**
 * @function goToScene
 * Responsável por carregar o conteúdo da próxima cena no HTML.
 * @param {string} sceneId - O ID da cena a ser carregada (ex: 'corridor').
 */
function goToScene(sceneId) {
    const scene = gameScenes[sceneId];
    if (!scene) {
        console.error("Cena não encontrada:", sceneId);
        return;
    }
    
    // Atualiza a variável de estado
    currentSceneId = sceneId;

    // 1. Atualiza o texto da história
    document.getElementById('story-text').textContent = scene.text;

    // 2. Limpa e recria os botões de escolha
    const choicesContainer = document.getElementById('choices-container');
    choicesContainer.innerHTML = ''; // Limpa botões antigos

    if (scene.choices.length > 0) {
        // Cria um botão para cada escolha
        scene.choices.forEach(choice => {
            const button = document.createElement('button');
            button.classList.add('choice-button');
            button.textContent = choice.text;
            
            // Adiciona a função para processar a escolha
            button.onclick = () => processChoice(choice.nextScene);
            
            choicesContainer.appendChild(button);
        });
    } else {
        // Se não há escolhas (Fim de Jogo ou Vitória), mostra o botão de recomeçar
        document.getElementById('restart-button').style.display = 'block';
    }
}

/**
 * @function processChoice
 * Chamada quando um botão de escolha é clicado.
 * @param {string} nextSceneId - O ID da próxima cena determinada pela escolha.
 */
function processChoice(nextSceneId) {
    // A única ação aqui é ir para a próxima cena
    goToScene(nextSceneId);
}


// =========================================================
// 4. INICIALIZAÇÃO
// =========================================================
// Inicia o jogo assim que a página é carregada
window.onload = startGame;

