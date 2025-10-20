// JavaScript básico para o site

// Array de músicas (cada objeto tem 'titulo', 'artista' e 'capaUrl')
const musicas = [
    {
        titulo: 'Nome da Música',
        artista: 'Nome do Artista',
        capaUrl: 'https://via.placeholder.com/200'
    },
    {
        titulo: 'Outra Música',
        artista: 'Outro Artista',
        capaUrl: 'https://via.placeholder.com/200/1db954/ffffff'
    },
    {
        titulo: 'Terceira Música',
        artista: 'Artista Popular',
        capaUrl: 'https://via.placeholder.com/200/191414/ffffff'
    }
];


// Espera o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    console.log('Site carregado com sucesso!');
    // IA: Este evento garante que todo o HTML foi carregado antes de acessarmos elementos do DOM.
    // IA: Usar 'DOMContentLoaded' evita erros quando o script tenta selecionar elementos que ainda não existem.
    
    // Smooth scroll para links internos
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // IA: 'scrollIntoView' oferece um scroll suave nativo sem precisar de bibliotecas externas.
            }
        });
    });
    
    // Manipulação do formulário
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nome = document.getElementById('nome').value;
            const email = document.getElementById('email').value;
            const mensagem = document.getElementById('mensagem').value;
            
            console.log('Formulário enviado:');
            console.log('Nome:', nome);
            console.log('Email:', email);
            console.log('Mensagem:', mensagem);
            
            alert('Mensagem enviada com sucesso! (simulação)');
            form.reset();
            // IA: O envio aqui é simulado; em produção você faria um fetch()/XHR para enviar os dados ao servidor.
        });
    }
});

            // Renderiza as músicas na div#lista-de-musicas
            function renderMusicas() {
                const container = document.getElementById('lista-de-musicas');
                if (!container) return;

                // Limpa conteúdo existente
                container.innerHTML = '';

                // Para cada objeto em 'musicas', criamos o HTML do card
                musicas.forEach(m => {
                    const card = document.createElement('div');
                    card.className = 'musica-card';

                    card.innerHTML = `
                        <img src="${m.capaUrl}" alt="Capa de ${m.titulo}" class="musica-cover">
                        <div class="musica-info">
                            <h3 class="musica-titulo">${m.titulo}</h3>
                            <p class="musica-artista">${m.artista}</p>
                        </div>
                        <button class="play-button" aria-label="Tocar ${m.titulo}">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                        </button>
                    `;

                    container.appendChild(card);
                });
            }

            renderMusicas();
