const boxes = document.querySelectorAll('.box'); 
const redBtn = document.getElementById('btn-red'); 
const blueBtn = document.getElementById('btn-blue');
const greenBtn = document.getElementById('btn-green'); 
const resetBtn = document.getElementById('reset-btn'); 

if (boxes.length === 0) {
    console.error("No boxes found with class '.box'");
}

if (!redBtn || !blueBtn || !greenBtn || !resetBtn) {
    console.error("One or more buttons could not be found in the DOM");
}

if (redBtn) {
    redBtn.addEventListener('click', () => {
        boxes.forEach(box => { 
            box.style.backgroundColor = 'red';
        });
    });
}

if (blueBtn) {
    blueBtn.addEventListener('click', () => { 
        boxes.forEach(box => {
            box.style.backgroundColor = 'blue';
        });
    });
}

if (greenBtn) {
    greenBtn.addEventListener('click', () => { 
        boxes.forEach(box => { 
            box.style.backgroundColor = 'green'; 
        });
    });
}

if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        boxes.forEach(box => { 
            box.style.backgroundColor = 'lightgray'; 
        });
    });
}