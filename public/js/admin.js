// come cool additions because I had time

document.addEventListener('DOMContentLoaded', () => {
    
    const deleteForms = document.querySelectorAll('.delete-form');
    deleteForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            if (!confirm('Are you sure you want to delete this short link? This cannot be undone.')) {
                e.preventDefault();
            }
        });
    });

    const slugCells = document.querySelectorAll('.copy-slug');
    slugCells.forEach(cell => {
        cell.style.cursor = 'pointer';
        cell.title = 'Click to copy full URL';

        cell.addEventListener('click', async (e) => {
            const slug = e.target.innerText.replace('/', '');
            const fullUrl = `${window.location.origin}/${slug}`;
            const originalText = e.target.innerText;

            try {
                await navigator.clipboard.writeText(fullUrl);
                
                e.target.innerText = 'Copied!';
                e.target.style.color = 'var(--primary)';
                
                setTimeout(() => {
                    e.target.innerText = originalText;
                    e.target.style.color = '';
                }, 1500);
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    });
});