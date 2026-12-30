// Turns Story Bible Markdown into safe page content. The text comes from files
// that several people contribute to, so the result is rebuilt from a short list
// of allowed tags; scripts, styles, images and event handlers never get through.
const ALLOWED = new Set(['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'BR', 'HR', 'STRONG', 'EM', 'DEL', 'CODE', 'PRE',
    'BLOCKQUOTE', 'UL', 'OL', 'LI', 'TABLE', 'THEAD', 'TBODY', 'TR', 'TH', 'TD', 'A']);
const DROPPED = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'IFRAME', 'OBJECT', 'NOSCRIPT', 'SVG', 'MATH', 'TITLE', 'TEXTAREA']);

function copyInto(target, source) {
    for (const node of source.childNodes) {
        if (node.nodeType === 3) {
            target.append(node.nodeValue);
        } else if (node.nodeType === 1) {
            const name = node.nodeName.toUpperCase();
            if (DROPPED.has(name)) continue;
            if (!ALLOWED.has(name)) { // keep the words, lose the tag
                copyInto(target, node);
                continue;
            }
            const element = document.createElement(name);
            const href = node.getAttribute('href') || '';
            if (name === 'A' && /^https?:\/\//i.test(href)) {
                element.href = href;
                element.target = '_blank';
                element.rel = 'noopener noreferrer';
            }
            copyInto(element, node);
            if (name === 'TABLE') {
                const scroller = document.createElement('div');
                scroller.className = 'bible-table';
                scroller.append(element);
                target.append(scroller);
            } else {
                target.append(element);
            }
        }
    }
}

function renderMarkdown(markdown) {
    const result = document.createElement('div');
    result.className = 'bible-text';
    if (!window.marked) { // library did not load: readable, just unformatted
        const plain = document.createElement('pre');
        plain.textContent = markdown;
        result.append(plain);
        return result;
    }
    // DOMParser documents are inert: nothing in them loads or runs.
    const parsed = new window.DOMParser().parseFromString(window.marked.parse(markdown, { gfm: true }), 'text/html');
    copyInto(result, parsed.body);
    return result;
}

export { renderMarkdown };
