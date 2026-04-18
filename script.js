const ANIMALS = [
    { id: 'macaco', name: 'MACACO', img: 'macaco.png' },
    { id: 'elefante', name: 'ELEFANTE', img: 'elefante.png' },
    { id: 'leao', name: 'LEÃO', img: 'leao.png' },
    { id: 'gato', name: 'GATO', img: 'gato.png' },
    { id: 'cachorro', name: 'CACHORRO', img: 'cachorro.png' }
];

let placedCount = 0;

// CORREÇÃO: Mantendo a extensão em maiúsculo conforme o arquivo real
const acertoAudio = new Audio('acerto.mp3');
const sucessoAudio = new Audio('sucesso.MP3'); 

function unlockAudio() {
    acertoAudio.play().then(() => { acertoAudio.pause(); acertoAudio.currentTime = 0; });
    sucessoAudio.play().then(() => { sucessoAudio.pause(); sucessoAudio.currentTime = 0; });
    window.removeEventListener('click', unlockAudio);
    window.removeEventListener('touchstart', unlockAudio);
}
window.addEventListener('click', unlockAudio);
window.addEventListener('touchstart', unlockAudio);

function initGame() {
    const grid = document.getElementById('animalsGrid');
    const namesContainer = document.getElementById('namesContainer');
    
    if (!grid || !namesContainer) return;

    grid.innerHTML = '';
    namesContainer.innerHTML = '';
    placedCount = 0;

    ANIMALS.forEach(animal => {
        const card = document.createElement('div');
        card.className = 'animal-card bg-white p-6 rounded-3xl border-4 border-dashed border-green-200 flex flex-col items-center gap-4 transition-all';
        card.id = `card-${animal.id}`;
        
        card.innerHTML = `
            <div class="animal-image-box">
                <img src="${animal.img}" class="w-48 h-48 object-contain pointer-events-none drop-shadow-md">
            </div>
            <div class="drop-zone w-full py-4 bg-green-50 rounded-2xl border-2 border-transparent flex items-center justify-center font-black text-green-800 text-xl italic" 
                 id="drop-${animal.id}" data-animal="${animal.name}">
                 Arraste aqui
            </div>
        `;
        grid.appendChild(card);

        const dropZone = card.querySelector('.drop-zone');
        dropZone.addEventListener('dragover', e => e.preventDefault());
        dropZone.addEventListener('drop', e => {
            e.preventDefault();
            const name = e.dataTransfer.getData('text/plain');
            checkMatch(name, dropZone, animal.id);
        });
    });

    const shuffledNames = [...ANIMALS].map(a => a.name).sort(() => Math.random() - 0.5);
    shuffledNames.forEach(name => {
        const nameEl = document.createElement('div');
        nameEl.className = 'draggable-name bg-green-100 text-green-700 px-8 py-4 rounded-2xl font-black shadow-sm border-2 border-green-200 hover:bg-green-200 transition-all text-2xl cursor-grab active:cursor-grabbing';
        nameEl.textContent = name;
        nameEl.draggable = true;
        nameEl.id = `name-${name}`;

        nameEl.addEventListener('dragstart', e => {
            e.dataTransfer.setData('text/plain', name);
            nameEl.classList.add('dragging');
        });
        nameEl.addEventListener('dragend', () => nameEl.classList.remove('dragging'));

        setupTouchEvents(nameEl, name);
        namesContainer.appendChild(nameEl);
    });
}

function checkMatch(name, zone, animalId) {
    const targetName = zone.getAttribute('data-animal');
    if (name === targetName && !zone.classList.contains('occupied')) {
        handleCorrectDrop(zone, name, animalId);
    } else {
        zone.classList.add('bg-red-100', 'border-red-400');
        setTimeout(() => zone.classList.remove('bg-red-100', 'border-red-400'), 500);
    }
}

function handleCorrectDrop(zone, name, id) {
    zone.textContent = name;
    zone.classList.remove('italic', 'bg-green-50');
    zone.classList.add('occupied', 'bg-green-500', 'text-white', 'text-2xl', 'uppercase', 'tracking-widest');
    
    const card = document.getElementById(`card-${id}`);
    card.classList.replace('border-green-200', 'border-green-500');
    card.classList.add('scale-105', 'shadow-2xl');

    const draggedEl = document.getElementById(`name-${name}`);
    if (draggedEl) draggedEl.remove();

    placedCount++;

    if (placedCount === ANIMALS.length) {
        sucessoAudio.currentTime = 0;
        sucessoAudio.play().catch(err => console.log("Aguardando interação"));
        showSuccessOverlay();
    } else {
        acertoAudio.currentTime = 0;
        acertoAudio.play().catch(err => console.log("Aguardando interação"));
    }
}

function setupTouchEvents(el, name) {
    let startX, startY, initialLeft, initialTop;
    el.addEventListener('touchstart', e => {
        const touch = e.touches[0];
        startX = touch.clientX; startY = touch.clientY;
        const rect = el.getBoundingClientRect();
        initialLeft = rect.left; initialTop = rect.top;
        el.style.position = 'fixed';
        el.style.left = initialLeft + 'px'; el.style.top = initialTop + 'px';
        el.style.zIndex = '1000';
        el.classList.add('dragging');
    }, { passive: false });

    el.addEventListener('touchmove', e => {
        e.preventDefault();
        const touch = e.touches[0];
        el.style.left = (initialLeft + (touch.clientX - startX)) + 'px';
        el.style.top = (initialTop + (touch.clientY - startY)) + 'px';
    }, { passive: false });

    el.addEventListener('touchend', e => {
        el.classList.remove('dragging');
        const touch = e.changedTouches[0];
        const targetEl = document.elementFromPoint(touch.clientX, touch.clientY);
        const dropZone = targetEl ? targetEl.closest('.drop-zone') : null;
        if (dropZone) checkMatch(name, dropZone, dropZone.id.replace('drop-', ''));
        el.style.position = ''; el.style.left = ''; el.style.top = ''; el.style.zIndex = '';
    });
}

function showSuccessOverlay() {
    const overlay = document.getElementById('successOverlay');
    if (overlay) {
        overlay.classList.remove('hidden');
        setTimeout(() => overlay.style.opacity = '1', 10);
    }
}

const restartBtn = document.getElementById('restartBtn');
if (restartBtn) {
    restartBtn.addEventListener('click', () => {
        const overlay = document.getElementById('successOverlay');
        if (overlay) overlay.classList.add('hidden');
        initGame();
    });
}

window.onload = initGame;