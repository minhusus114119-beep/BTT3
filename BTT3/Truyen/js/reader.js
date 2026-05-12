// Basic Reader Interactions
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        const nextBtn = document.querySelector('.btn:not(.btn-secondary)');
        if (nextBtn) nextBtn.click();
    } else if (e.key === 'ArrowLeft') {
        const prevBtn = document.querySelector('.btn-secondary');
        if (prevBtn && prevBtn.innerText.includes('Quay Lại')) prevBtn.click();
    }
});

// Save reading progress to local storage
const currentChapter = window.location.pathname.split('/').pop();
if (currentChapter && currentChapter.includes('chapter')) {
    localStorage.setItem('last_read_chapter', currentChapter);
}

// Console log for debugging S3 paths
console.log('Reader JS initialized for chapter:', currentChapter);
