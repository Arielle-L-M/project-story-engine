let activeCardPreview = null;

// Initialize Sortable
const grid = document.getElementById('sortable-grid');
new Sortable(grid, { 
    animation: 150,
    ghostClass: 'sortable-ghost',
    handle: '.story-card' // Makes the whole card draggable
});

// Add Node Logic
document.getElementById('add-card').onclick = () => {
    const card = document.createElement('div');
    card.className = 'story-card';
    card.innerHTML = `
        <button class="delete-btn" onclick="this.parentElement.remove()">×</button>
        <img class="card-canvas-preview" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">
        <div class="card-controls">
            <input type="text" placeholder="NODE_TITLE..." class="node-input">
            <button class="sketch-btn" onclick="openDrawer(this)">+ SKETCH SCENE</button>
        </div>
    `;
    grid.appendChild(card);
};

// Canvas Logic
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
let drawing = false;

function openDrawer(button) {
    activeCardPreview = button.parentElement.parentElement.querySelector('.card-canvas-preview');
    
    // If the card already has a sketch, load it onto the canvas to edit
    if (activeCardPreview.src.startsWith('data:image/png')) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = activeCardPreview.src;
    }
    
    document.getElementById('modal').style.display = 'flex';
}

function saveSketch() {
    if (activeCardPreview) {
        // Capture the canvas as a high-quality PNG
        const imageData = canvas.toDataURL("image/png");
        
        // Update the card's preview image
        activeCardPreview.src = imageData;
        
        // Visual polish: Remove the "placeholder" look once a sketch exists
        activeCardPreview.style.filter = "contrast(1.1) brightness(0.9)";
        activeCardPreview.style.background = "#fff"; 
    }
    closeModal();
}

function closeModal() {
    // We clear the canvas so the NEXT card starts fresh
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById('modal').style.display = 'none';
    activeCardPreview = null;
}

// Drawing input listeners
canvas.onmousedown = (e) => {
    drawing = true;
    ctx.beginPath();
    const rect = canvas.getBoundingClientRect();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
};

canvas.onmousemove = (e) => {
    if(!drawing) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#000';
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
};

canvas.onmouseup = () => drawing = false;