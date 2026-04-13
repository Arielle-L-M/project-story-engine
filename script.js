let currentProject = 'p1';
let activeCard = null;

// Initialize Sortable
const grid = document.getElementById('sortable-grid');
new Sortable(grid, { animation: 150 });

// Switch Projects for the Prototype
function switchProject() {
    currentProject = document.getElementById('project-select').value;
    renderCards();
}

function showView(view) {
    document.getElementById('grid-view').style.display = view === 'grid' ? 'block' : 'none';
    document.getElementById('tree-view').style.display = view === 'tree' ? 'block' : 'none';
    
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Simple Add Card Logic [cite: 2]
document.getElementById('add-card').onclick = () => {
    const card = document.createElement('div');
    card.className = 'story-card';

card.innerHTML = `
    <img class="card-canvas-preview" src="">
    <div class="card-controls">
        <select class="parent-select" onchange="updateConnections()">
            <option value="">Start Node</option>
            </select>
        <button onclick="openDrawer(this)">Sketch</button>
    </div>
`;
    grid.appendChild(card);
};

// Drawing Logic
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let drawing = false;

function openDrawer(card) {
    activeCard = card;
    document.getElementById('modal').style.display = 'flex';
}

canvas.onmousedown = () => drawing = true;
canvas.onmouseup = () => { drawing = false; ctx.beginPath(); };
canvas.onmousemove = (e) => {
    if(!drawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 3;
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
};

function saveToLocal() {
    const cardData = [];
    document.querySelectorAll('.story-card').forEach(card => {
        cardData.push({
            img: card.querySelector('img').src,
            parent: card.querySelector('.parent-select').value
        });
    });
    localStorage.setItem('myProjectExport', JSON.stringify(cardData));
}


function closeModal() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById('modal').style.display = 'none';
}