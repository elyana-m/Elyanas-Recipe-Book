function indent(html) {
  let depth = 0;
  return html
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => {
      const opens = (line.match(/<(?!\/|!|html|meta|link|img|br|input)[a-z][^>]*>/gi) || []).length;
      const closes = (line.match(/<\/(?!html)[a-z0-9]+>/gi) || []).length;
      const level = Math.max(0, depth - (line.startsWith('</') ? 1 : 0));
      depth = Math.max(0, depth + opens - closes);
      return '    '.repeat(level) + line;
    })
    .join('\n') + '\n';
}

async function saveRecipe(file, page, name, tags) {
  if (!window.showDirectoryPicker) {
    alert('Please use Chrome or Edge on a computer to save recipes.');
    return;
  }

  try {
    // Choose your main recipe book folder
    const root = await window.showDirectoryPicker({ mode: 'readwrite' });
    const listFile = await root.getFileHandle('recipes.html');
    let list = await (await listFile.getFile()).text();
    const listTag = /<ul[^>]*class="recipe-list"[^>]*>/;
    if (!listTag.test(list)) {
      alert('I could not find the recipe list in recipes.html.');
      return;
    }

    const recipes = await root.getDirectoryHandle('recipes', { create: true });
    const exists = await recipes.getFileHandle(file).then(() => true, () => false);
    if (exists && !confirm(file + ' already exists. Replace it?')) return;

    async function write(folder, fileName, content) {
      const handle = await folder.getFileHandle(fileName, { create: true });
      const writer = await handle.createWritable();
      await writer.write(content);
      await writer.close();
    }

    const input = document.getElementById('photo');
    const photo = input && input.files[0];
    if (photo) {
      const images = await root.getDirectoryHandle('images', { create: true });
      await write(images, photo.name, photo);
    }

    await write(recipes, file, indent(page));

    if (!list.includes(`href="recipes/${file}"`)) {
      const found = list.match(listTag);
      const lineStart = list.lastIndexOf('\n', found.index) + 1;
      const base = list.slice(lineStart, found.index).match(/^[ \t]*/)[0];
      const li = base + '    ';
      const a = base + '        ';
      const item = `\n${li}<li data-tags="${tags}">\n${a}<a href="recipes/${file}">${name}</a>\n${li}</li>`;
      list = list.replace(listTag, tag => tag + item);
      await write(root, 'recipes.html', list);
    }

    location.href = 'recipes.html';
  } catch (error) {
    if (error.name !== 'AbortError') {
      alert('Could not save. Check that you chose your recipe book folder.');
    }
  }
}
