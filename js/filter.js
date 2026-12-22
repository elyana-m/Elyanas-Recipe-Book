(function () {
    const list = document.querySelector('.recipe-list');
    const bar = document.querySelector('.filters');
    if (!list || !bar) return;

    const items = [...list.children];
    const tagsOf = li => (li.dataset.tags || '').split(/\s+/).filter(Boolean);

    // Every tag used by any recipe, in A to Z order
    const tags = [...new Set(items.flatMap(tagsOf))].sort();

    function show(tag) {
        items.forEach(li => {
            li.hidden = !(tag === 'all' || tagsOf(li).includes(tag));
        });
        bar.querySelectorAll('button').forEach(button => {
            button.classList.toggle('active', button.dataset.tag === tag);
        });
    }

    ['all', ...tags].forEach(tag => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'filter';
        button.dataset.tag = tag;
        button.textContent = tag === 'all' ? 'All' : tag.replace(/-/g, ' ');
        button.addEventListener('click', () => {
            show(button.classList.contains('active') ? 'all' : tag);
        });
        bar.append(button);
    });

    show('all');
})();