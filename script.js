/**
 * BlueFlix - Clone Netflix avec thème bleu
 * Script principal pour les interactions
 */

// Configuration globale
const CONFIG = {
    theme: 'dark', // 'dark' ou 'light'
    movies: [
        {
            id: 1,
            title: "L'Odyssée Bleue",
            description: "Un aventurier solitaire entreprend un voyage à travers les océans pour découvrir un monde sous-marin mythique. Une épopée visuelle avec des paysages à couper le souffle.",
            year: 2023,
            rating: 4.5,
            duration: "2h 08min",
            genre: "Aventure"
        },
        {
            id: 2,
            title: "Mystère à Venise",
            description: "Dans les canaux sombres de Venise, un détective privé tente de résoudre une série de meurtres mystérieux liés à une société secrète vieille de plusieurs siècles.",
            year: 2024,
            rating: 4.2,
            duration: "1h 52min",
            genre: "Thriller"
        },
        {
            id: 3,
            title: "Cyber Oasis",
            description: "Dans un futur dystopique, un groupe de hackers tente de créer un sanctuaire numérique protégé des entreprises technologiques omniprésentes qui contrôlent le monde.",
            year: 2023,
            rating: 4.7,
            duration: "2h 25min",
            genre: "Sci-Fi"
        },
        {
            id: 4,
            title: "Horizon Infini",
            description: "L'histoire émouvante d'un astronaute perdu dans l'espace qui doit trouver un moyen de rentrer sur Terre tout en faisant face à ses démons intérieurs.",
            year: 2024,
            rating: 4.3,
            duration: "2h 15min",
            genre: "Drame"
        },
        {
            id: 5,
            title: "L'Éveil",
            description: "Un scientifique découvre qu'il possède des pouvoirs télékinétiques et doit les utiliser pour empêcher une catastrophe mondiale imminente.",
            year: 2023,
            rating: 4.0,
            duration: "1h 48min",
            genre: "Fantastique"
        }
    ]
};

// Éléments DOM
let DOM = {};

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les références DOM
    initializeDOM();
    
    // Initialiser les écouteurs d'événements
    initializeEventListeners();
    
    // Initialiser les carrousels
    initializeCarousels();
    
    // Initialiser le mode sombre/clair
    initializeTheme();
    
    // Initialiser la navigation mobile
    initializeMobileNavigation();
    
    // Initialiser les modales
    initializeModals();
    
    console.log('BlueFlix initialisé avec succès !');
});

// Initialiser les références DOM
function initializeDOM() {
    DOM = {
        // Boutons de thème
        modeToggle: document.getElementById('mode-toggle'),
        
        // Navigation mobile
        burgerMenu: document.getElementById('burger-menu'),
        mobileMenu: document.getElementById('mobile-menu'),
        
        // Carrousels
        carousels: document.querySelectorAll('.carousel'),
        prevButtons: document.querySelectorAll('.prev-btn'),
        nextButtons: document.querySelectorAll('.next-btn'),
        
        // Boutons de recherche
        searchBtn: document.getElementById('search-btn'),
        
        // Cartes de films
        movieCards: document.querySelectorAll('.movie-card'),
        
        // Modale
        movieModal: document.getElementById('movie-modal'),
        closeModal: document.querySelector('.close-modal'),
        modalTitle: document.getElementById('modal-title'),
        modalRating: document.getElementById('modal-rating'),
        modalYear: document.getElementById('modal-year'),
        modalDuration: document.getElementById('modal-duration'),
        modalDescription: document.getElementById('modal-description'),
        modalPoster: document.querySelector('.modal-poster')
    };
}

// Initialiser les écouteurs d'événements
function initializeEventListeners() {
    // Basculer le mode clair/sombre
    if (DOM.modeToggle) {
        DOM.modeToggle.addEventListener('click', toggleTheme);
    }
    
    // Ouvrir/fermer le menu mobile
    if (DOM.burgerMenu) {
        DOM.burgerMenu.addEventListener('click', toggleMobileMenu);
    }
    
    // Fermer le menu mobile en cliquant sur un lien
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Boutons de carrousel
    if (DOM.prevButtons.length > 0) {
        DOM.prevButtons.forEach(btn => {
            btn.addEventListener('click', scrollCarouselPrev);
        });
    }
    
    if (DOM.nextButtons.length > 0) {
        DOM.nextButtons.forEach(btn => {
            btn.addEventListener('click', scrollCarouselNext);
        });
    }
    
    // Cartes de films - ouverture de modale
    if (DOM.movieCards.length > 0) {
        DOM.movieCards.forEach((card, index) => {
            card.addEventListener('click', () => openMovieModal(index));
        });
    }
    
    // Fermer la modale
    if (DOM.closeModal) {
        DOM.closeModal.addEventListener('click', closeMovieModal);
    }
    
    // Fermer la modale en cliquant en dehors
    if (DOM.movieModal) {
        DOM.movieModal.addEventListener('click', function(event) {
            if (event.target === this) {
                closeMovieModal();
            }
        });
    }
    
    // Bouton de recherche
    if (DOM.searchBtn) {
        DOM.searchBtn.addEventListener('click', function() {
            alert('Fonctionnalité de recherche en cours de développement !');
        });
    }
    
    // Indicateur de défilement
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            document.querySelector('.main-content').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
    
    // Gestion du défilement horizontal avec la souris sur les carrousels
    DOM.carousels.forEach(carousel => {
        let isDown = false;
        let startX;
        let scrollLeft;
        
        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.classList.add('active');
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });
        
        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.classList.remove('active');
        });
        
        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.classList.remove('active');
        });
        
        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2; // Multiplicateur de vitesse
            carousel.scrollLeft = scrollLeft - walk;
        });
        
        // Pour les écrans tactiles
        carousel.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });
        
        carousel.addEventListener('touchend', () => {
            isDown = false;
        });
        
        carousel.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.touches[0].pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    });
    
    // Changer la couleur de la navbar au défilement
    window.addEventListener('scroll', handleNavbarScroll);
}

// Initialiser les carrousels
function initializeCarousels() {
    // Ajouter des boutons de navigation aux carrousels qui n'en ont pas
    DOM.carousels.forEach((carousel, index) => {
        const container = carousel.parentElement;
        
        // Vérifier si le carrousel a déjà des boutons de navigation
        if (!container.querySelector('.prev-btn')) {
            const prevBtn = document.createElement('button');
            prevBtn.className = 'carousel-btn prev-btn';
            prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
            prevBtn.addEventListener('click', scrollCarouselPrev);
            container.appendChild(prevBtn);
        }
        
        if (!container.querySelector('.next-btn')) {
            const nextBtn = document.createElement('button');
            nextBtn.className = 'carousel-btn next-btn';
            nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
            nextBtn.addEventListener('click', scrollCarouselNext);
            container.appendChild(nextBtn);
        }
    });
}

// Initialiser le thème
function initializeTheme() {
    const savedTheme = localStorage.getItem('blueflix-theme');
    
    if (savedTheme) {
        CONFIG.theme = savedTheme;
        document.body.classList.toggle('light-mode', savedTheme === 'light');
        updateThemeIcon(savedTheme);
    } else {
        // Vérifier la préférence système
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        CONFIG.theme = prefersDark ? 'dark' : 'light';
        document.body.classList.toggle('light-mode', !prefersDark);
        updateThemeIcon(CONFIG.theme);
    }
}

// Basculer entre les thèmes clair et sombre
function toggleTheme() {
    CONFIG.theme = CONFIG.theme === 'dark' ? 'light' : 'dark';
    document.body.classList.toggle('light-mode', CONFIG.theme === 'light');
    
    // Mettre à jour l'icône
    updateThemeIcon(CONFIG.theme);
    
    // Sauvegarder la préférence
    localStorage.setItem('blueflix-theme', CONFIG.theme);
    
    console.log(`Thème changé en : ${CONFIG.theme}`);
}

// Mettre à jour l'icône du thème
function updateThemeIcon(theme) {
    if (DOM.modeToggle) {
        const icon = DOM.modeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
        }
    }
}

// Initialiser la navigation mobile
function initializeMobileNavigation() {
    // Fermer le menu mobile si on clique en dehors
    document.addEventListener('click', function(event) {
        if (DOM.mobileMenu && DOM.mobileMenu.style.display === 'flex' && 
            !DOM.mobileMenu.contains(event.target) && 
            event.target !== DOM.burgerMenu) {
            closeMobileMenu();
        }
    });
}

// Ouvrir/fermer le menu mobile
function toggleMobileMenu() {
    if (!DOM.mobileMenu) return;
    
    if (DOM.mobileMenu.style.display === 'flex') {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}

// Ouvrir le menu mobile
function openMobileMenu() {
    DOM.mobileMenu.style.display = 'flex';
    setTimeout(() => {
        DOM.mobileMenu.style.opacity = '1';
        DOM.mobileMenu.style.transform = 'translateY(0)';
    }, 10);
}

// Fermer le menu mobile
function closeMobileMenu() {
    if (!DOM.mobileMenu) return;
    
    DOM.mobileMenu.style.opacity = '0';
    DOM.mobileMenu.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        DOM.mobileMenu.style.display = 'none';
    }, 300);
}

// Gérer le défilement de la navbar
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = CONFIG.theme === 'dark' 
            ? 'rgba(20, 20, 20, 0.95)' 
            : 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.backgroundColor = CONFIG.theme === 'dark'
            ? 'linear-gradient(to bottom, rgba(0, 0, 0, 0.9), transparent)'
            : 'linear-gradient(to bottom, rgba(255, 255, 255, 0.95), transparent)';
    }
}

// Défiler le carrousel vers la gauche
function scrollCarouselPrev(event) {
    const btn = event.currentTarget;
    const carousel = btn.parentElement.querySelector('.carousel');
    const cardWidth = carousel.querySelector('.movie-card').offsetWidth + 8; // 8px pour le gap
    
    carousel.scrollBy({
        left: -cardWidth * 2,
        behavior: 'smooth'
    });
}

// Défiler le carrousel vers la droite
function scrollCarouselNext(event) {
    const btn = event.currentTarget;
    const carousel = btn.parentElement.querySelector('.carousel');
    const cardWidth = carousel.querySelector('.movie-card').offsetWidth + 8; // 8px pour le gap
    
    carousel.scrollBy({
        left: cardWidth * 2,
        behavior: 'smooth'
    });
}

// Initialiser les modales
function initializeModals() {
    // Rien de spécifique pour le moment
}

// Ouvrir la modale d'informations du film
function openMovieModal(index) {
    // Empêcher l'ouverture de la modale si on a cliqué sur un bouton de lecture
    if (event.target.closest('.play-overlay')) {
        event.stopPropagation();
        alert('Lecture du film en cours de développement !');
        return;
    }
    
    const movie = CONFIG.movies[index % CONFIG.movies.length];
    
    // Mettre à jour le contenu de la modale
    DOM.modalTitle.textContent = movie.title;
    DOM.modalRating.innerHTML = `<i class="fas fa-star"></i> ${movie.rating}`;
    DOM.modalYear.textContent = movie.year;
    DOM.modalDuration.textContent = movie.duration;
    DOM.modalDescription.textContent = movie.description;
    
    // Mettre à jour l'image de fond
    const card = DOM.movieCards[index];
    const posterBg = card.querySelector('.movie-poster').style.backgroundImage;
    DOM.modalPoster.style.backgroundImage = posterBg;
    
    // Afficher la modale
    DOM.movieModal.style.display = 'flex';
    
    // Animation d'entrée
    setTimeout(() => {
        DOM.movieModal.querySelector('.modal-content').style.transform = 'scale(1)';
        DOM.movieModal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
    
    console.log(`Modale ouverte pour : ${movie.title}`);
}

// Fermer la modale
function closeMovieModal() {
    const modalContent = DOM.movieModal.querySelector('.modal-content');
    modalContent.style.transform = 'scale(0.9)';
    modalContent.style.opacity = '0';
    
    setTimeout(() => {
        DOM.movieModal.style.display = 'none';
    }, 300);
}

// Fonction utilitaire pour simuler une recherche
function simulateSearch(query) {
    console.log(`Recherche de : ${query}`);
    
    // Dans une version plus avancée, on pourrait filtrer les films
    const results = CONFIG.movies.filter(movie => 
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.toLowerCase().includes(query.toLowerCase())
    );
    
    return results;
}

// Gérer le redimensionnement de la fenêtre
window.addEventListener('resize', function() {
    // Fermer le menu mobile sur les grands écrans
    if (window.innerWidth > 768 && DOM.mobileMenu.style.display === 'flex') {
        closeMobileMenu();
    }
    
    // Mettre à jour la visibilité des boutons de carrousel
    updateCarouselButtons();
});

// Mettre à jour la visibilité des boutons de carrousel
function updateCarouselButtons() {
    const carouselBtns = document.querySelectorAll('.carousel-btn');
    
    // Cacher les boutons sur les petits écrans
    if (window.innerWidth < 768) {
        carouselBtns.forEach(btn => {
            btn.style.display = 'none';
        });
    } else {
        carouselBtns.forEach(btn => {
            btn.style.display = 'flex';
        });
    }
}

// Initialiser la visibilité des boutons au chargement
updateCarouselButtons();

// Exporter certaines fonctions pour le débogage
window.BlueFlix = {
    toggleTheme,
    openMovieModal,
    closeMovieModal,
    simulateSearch,
    config: CONFIG
};