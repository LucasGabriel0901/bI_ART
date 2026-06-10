/* ==========================================
   RETORNO AO TOPO NO REFRESH
   Garante que o site volte para a animação inicial do logo.
========================================== */
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
window.addEventListener('load', () => {
    window.scrollTo(0, 0); 
});

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Menu Mobile Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    // 2. Header Style on Scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = "rgba(11, 12, 16, 0.98)";
            header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.8)";
        } else {
            header.style.backgroundColor = "rgba(11, 12, 16, 0.85)";
            header.style.boxShadow = "none";
        }
    });

    // 3. Animações Reveal Bouncy ao Scrollar
    const animElements = document.querySelectorAll('.zoom-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: "0px 0px -10px 0px"
    });
    animElements.forEach(el => observer.observe(el));

    // 4. LÓGICA DE TILT 3D NOS CARDS (EFEITO PREMIUM)
    const cards3D = document.querySelectorAll('.card-3d');
    
    cards3D.forEach(card => {
        // Apenas aplica 3D em telas maiores que mobile para não bugar o toque lateral
        if(window.innerWidth > 768) {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -10; 
                const rotateY = ((x - centerX) / centerX) * 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                card.style.boxShadow = `${-rotateY}px ${rotateX}px 20px rgba(0,0,0,0.4)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
                card.style.boxShadow = `none`;
            });
        }
    });

    // 5. MODAL LIGHTBOX (ZOOM NAS IMAGENS GRANDES E ITENS AVULSOS)
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("modal-img");
    const closeBtn = document.querySelector(".close-modal");
    // Seleciona todas as imagens com a classe zoomable-img (inclui os itens avulsos novos)
    const zoomableImgs = document.querySelectorAll(".zoomable-img");

    zoomableImgs.forEach(img => {
        img.addEventListener("click", function(e) {
            e.preventDefault(); // Previne comportamento inesperado
            modal.style.display = "block";
            modalImg.src = this.src;
            document.body.style.overflow = "hidden"; // Desativa scroll da página para o modal focar
        });
    });

    function closeModal() {
        modal.style.display = "none";
        document.body.style.overflow = "auto"; // Reativa scroll
    }

    closeBtn.addEventListener("click", closeModal);

    // Fecha clicando fora da imagem
    modal.addEventListener("click", function(e) {
        if (e.target !== modalImg) {
            closeModal();
        }
    });

    // Fecha com botão ESC
    document.addEventListener("keydown", function(e) {
        if (e.key === "Escape" && modal.style.display === "block") {
            closeModal();
        }
    });

    // 6. LÓGICA DE ARRASTAR FIGURINHAS (AQUARELA E DECORAÇÃO) E ÁUDIO
    const dragItems = document.querySelectorAll('.drag-item');

    dragItems.forEach(item => {
        let isDragging = false;
        let startX, startY, initialX, initialY;

        const dragStart = (e) => {
            isDragging = true;
            if (e.type === 'touchstart') {
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
            } else {
                startX = e.clientX;
                startY = e.clientY;
            }

            const rect = item.getBoundingClientRect();
            initialX = rect.left;
            initialY = rect.top;

            item.style.right = 'auto';
            item.style.bottom = 'auto';

            const soundId = item.getAttribute('data-sound');
            if (soundId) {
                const audioObj = document.getElementById(soundId);
                if (audioObj) {
                    audioObj.currentTime = 0;
                    audioObj.play().catch(err => console.log("Áudio bloqueado aguardando interação."));
                }
            }
        };

        const drag = (e) => {
            if (!isDragging) return;
            e.preventDefault(); 
            let currentX, currentY;
            if (e.type === 'touchmove') {
                currentX = e.touches[0].clientX;
                currentY = e.touches[0].clientY;
            } else {
                currentX = e.clientX;
                currentY = e.clientY;
            }

            const dx = currentX - startX;
            const dy = currentY - startY;

            item.style.left = `${initialX + dx}px`;
            item.style.top = `${initialY + dy}px`;
        };

        const dragEnd = () => { isDragging = false; };

        item.addEventListener('mousedown', dragStart);
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', dragEnd);

        item.addEventListener('touchstart', dragStart, { passive: false });
        document.addEventListener('touchmove', drag, { passive: false });
        document.addEventListener('touchend', dragEnd);
    });
});