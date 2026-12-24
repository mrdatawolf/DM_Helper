(function exposeDndFullSheet(root, factory) {
    root.DndFullSheet = factory(root);
    if (typeof module === 'object' && module.exports) {
        module.exports = root.DndFullSheet;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function createDndFullSheet(root) {
    // The read-only "D&D 5e — Full Sheet" for the "View As..." picker
    // (TASK-060). It uses the same fill (public/js/dnd5e-sheet-fill.js,
    // CONTRACT-006) and layout (public/js/dnd5e-liminal-sheet.js) as the
    // editable sheet, so the two views cannot drift (R5). Here only the
    // character is known: weapons and spells use their stored rows and the
    // universe sections are left out (the contract's failure rules). In a D&D
    // campaign the dashboards then replace it with the server's filled sheet.
    function load(globalName, path) {
        if (root[globalName]) return root[globalName];
        if (typeof require === 'function') return require(path);
        throw new Error('The D&D sheet scripts have not loaded');
    }

    function renderDndFullSheet(character, filled = null) {
        const fill = load('Dnd5eSheetFill', './dnd5e-sheet-fill');
        const layout = load('DndLiminalSheet', './dnd5e-liminal-sheet');
        const result = filled || fill.fillSheet({ character, document: { sheet: {}, feats: character.feat_rows || [] } });
        return `<div class="dnd-full-sheet">${layout.renderLiminalSheet(result, { editable: false })}</div>`;
    }

    return { renderDndFullSheet };
}));
