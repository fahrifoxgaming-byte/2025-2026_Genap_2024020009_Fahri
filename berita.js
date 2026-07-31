const filterBtn = document.querySelectorAll('.filter-btn');
const beritaCard = document.querySelectorAll('.berita-card');

filterBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtn.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const kategori = btn.dataset.filter;
        beritaCard.forEach(card => {
            card.style.display = (kategori === 'semua' || card.dataset.kategori === kategori) ? 'block' : 'none';
        });
    });
});