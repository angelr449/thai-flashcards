// Flashcard Module
(function () {
    let currentCategory = 'all';
    let currentCards = [...FLASHCARD_DATA];

    function init() {
        populateCategories();
        renderFlashcards();
        updateStats();
        setupEventListeners();
    }

    function populateCategories() {
        const filterContainer = document.getElementById('categoryFilter');
        if (!filterContainer) return;

        const categories = ['all', ...new Set(FLASHCARD_DATA.map(card => card.category))];
        filterContainer.innerHTML = '';

        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `category-btn ${cat === 'all' ? 'active' : ''}`;
            btn.dataset.category = cat;
            btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
            filterContainer.appendChild(btn);
        });
    }

    function setupEventListeners() {
        // Category filtering (using event delegation for dynamic buttons)
        const filterContainer = document.getElementById('categoryFilter');
        if (filterContainer) {
            filterContainer.addEventListener('click', (e) => {
                const btn = e.target.closest('.category-btn');
                if (!btn) return;

                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentCategory = btn.dataset.category;
                filterCards();
            });
        }

        // Controls
        const shuffleBtn = document.getElementById('shuffleBtn');
        if (shuffleBtn) shuffleBtn.addEventListener('click', shuffleCards);
    }

    function filterCards() {
        if (currentCategory === 'all') {
            currentCards = [...FLASHCARD_DATA];
        } else {
            currentCards = FLASHCARD_DATA.filter(card => card.category === currentCategory);
        }
        renderFlashcards();
        updateStats();
    }

    function shuffleCards() {
        for (let i = currentCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [currentCards[i], currentCards[j]] = [currentCards[j], currentCards[i]];
        }
        renderFlashcards();
        updateStats();
        showToast('Cards shuffled!');
    }

    function renderFlashcards() {
        const container = document.getElementById('flashcardContainer');
        if (!container) return;
        container.innerHTML = '';

        currentCards.forEach((card) => {
            const flashcard = document.createElement('div');
            flashcard.className = 'flashcard';
            flashcard.innerHTML = `
                <div class="flashcard-inner">
                    <div class="flashcard-front">
                        <span class="card-category">${card.category}</span>
                        <div class="english-text" style="font-size: 1.3rem;">${card.english}</div>
                        <div style="color: #7f8c8d; font-size: 0.9rem; margin-top: 15px;">Click to reveal Thai</div>
                    </div>
                    <div class="flashcard-back">
                        <span class="card-category">${card.category}</span>
                        <div class="thai-text">${card.thai}</div>
                        <div class="romanization">${card.romanization}</div>
                        <button class="audio-btn" onclick="playAudio('${card.thai}', this)"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-megaphone" viewBox="0 0 16 16">
  <path d="M13 2.5a1.5 1.5 0 0 1 3 0v11a1.5 1.5 0 0 1-3 0v-.214c-2.162-1.241-4.49-1.843-6.912-2.083l.405 2.712A1 1 0 0 1 5.51 15.1h-.548a1 1 0 0 1-.916-.599l-1.85-3.49-.202-.003A2.014 2.014 0 0 1 0 9V7a2.02 2.02 0 0 1 1.992-2.013 75 75 0 0 0 2.483-.075c3.043-.154 6.148-.849 8.525-2.199zm1 0v11a.5.5 0 0 0 1 0v-11a.5.5 0 0 0-1 0m-1 1.35c-2.344 1.205-5.209 1.842-8 2.033v4.233q.27.015.537.036c2.568.189 5.093.744 7.463 1.993zm-9 6.215v-4.13a95 95 0 0 1-1.992.052A1.02 1.02 0 0 0 1 7v2c0 .55.448 1.002 1.006 1.009A61 61 0 0 1 4 10.065m-.657.975 1.609 3.037.01.024h.548l-.002-.014-.443-2.966a68 68 0 0 0-1.722-.082z"/>
</svg></button>
                    </div>
                </div>
            `;

            flashcard.addEventListener('click', (e) => {
                if (!e.target.classList.contains('audio-btn')) {
                    flashcard.classList.toggle('flipped');
                }
            });

            container.appendChild(flashcard);
        });
    }

    function updateStats() {
        const el = document.getElementById('totalCards');
        if (el) el.textContent = currentCards.length;
    }

    window.Flashcards = {
        init: init,
        render: renderFlashcards,
        updateStats: updateStats
    };
})();
