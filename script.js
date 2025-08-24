// Variáveis globais
let player;
let ctaDisplayed = false;
let videoStarted = false;

// Contador regressivo
function updateCountdown() {
    const targetDate = new Date('August 24, 2025 23:59:59').getTime();
    
    const timer = setInterval(function() {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById("timer").innerHTML = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        if (distance < 0) {
            clearInterval(timer);
            document.getElementById("timer").innerHTML = "EXPIRADO";
        }
    }, 1000);
}

// Inicializar player do YouTube
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '100%',
        width: '100%',
        videoId: 'RjJeVmX40Qo',
        playerVars: {
            'playsinline': 1,
            'enablejsapi': 1,
            'modestbranding': 1,
            'rel': 0,
            'controls': 0,
            'showinfo': 0
        },
        events: {
            'onStateChange': onPlayerStateChange,
            'onReady': onPlayerReady
        }
    });
}

// Quando o player estiver pronto
function onPlayerReady(event) {
    // Vídeo começa mudo e pausado
    event.target.mute();
    event.target.pauseVideo();
    
    // Configurar botão de iniciar
    document.getElementById('start-button').addEventListener('click', startVideoWithSound);
}

// Monitorar estado do player
function onPlayerStateChange(event) {
    // Mostrar CTA após 3 minutos (180 segundos)
    if (event.data == YT.PlayerState.PLAYING && !ctaDisplayed) {
        setTimeout(function() {
            document.getElementById('cta-section').style.display = 'block';
            ctaDisplayed = true;
            
            // Rolagem suave até o CTA
            document.getElementById('cta-section').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 180000); // 3 minutos em milissegundos
    }
    
    // Quando o vídeo terminar, mostrar o botão CTA se ainda não estiver visível
    if (event.data == YT.PlayerState.ENDED && !ctaDisplayed) {
        document.getElementById('cta-section').style.display = 'block';
        ctaDisplayed = true;
        
        // Rolagem suave até o CTA
        document.getElementById('cta-section').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Iniciar vídeo com som
function startVideoWithSound() {
    if (player && player.playVideo && player.unMute) {
        player.unMute();
        player.playVideo();
        document.getElementById('video-overlay').style.display = 'none';
        videoStarted = true;
    }
}

// Configurar botão CTA
function setupCtaButton() {
    document.getElementById('cta-button').addEventListener('click', function() {
        window.location.href = 'https://checkout.escalepay.com/1511706';
    });
}

// Adicionar funcionalidade de like aos comentários
function setupCommentLikes() {
    const likeButtons = document.querySelectorAll('.comment-like');
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.classList.contains('liked')) {
                this.innerHTML = '<i class="far fa-heart"></i> Curtir';
                this.classList.remove('liked');
            } else {
                this.innerHTML = '<i class="fas fa-heart" style="color:#e74c3c"></i> Curtido';
                this.classList.add('liked');
            }
        });
    });
}

// Inicializar quando a página carregar
window.onload = function() {
    updateCountdown();
    setupCtaButton();
    setupCommentLikes();
};