const allParagraphs = document.querySelectorAll('.paragraph');
const firstParagraph = document.querySelector('.paragraph');
const highlightBtn = document.getElementById('highlight-btn');
const clearBtn = document.getElementById('clear-btn');
const toggleBtn = document.getElementById('toggle-btn');

if (allParagraphs.length === 0) {
    console.error("Error: No paragraphs with class 'paragraph' found.");
}
if (!firstParagraph) {
    console.error("Error: The first paragraph element was not found.");
}
if (!highlightBtn || !clearBtn || !toggleBtn) {
    console.error("Error: One or more buttons could not be located by ID.");
}

if (highlightBtn) {
    highlightBtn.addEventListener('click', () => {
        allParagraphs.forEach(p => {
            p.classList.add('highlight');
        });
    });
}

if (clearBtn) {
    clearBtn.addEventListener('click', () => {
        allParagraphs.forEach(p => {
            p.classList.remove('highlight'); 
        });
    });
}

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        if (firstParagraph) {
            firstParagraph.classList.toggle('highlight');
        }
    });
}