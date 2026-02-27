// B"H
/**
 * @file console.js
 * @brief Manages console logging and copy-to-clipboard functionality.
 */

export function setupConsole(dom) {
    if (!dom.copyButton) return;

    dom.copyButton.addEventListener('click', () => copyLogs(dom));
}

export function addLog(dom, type, message) {
    if (!dom.consoleLogArea) return;
    const div = document.createElement('div');
    div.classList.add(`log-${type}`);
    div.textContent = message;
    dom.consoleLogArea.appendChild(div);
    dom.consoleLogArea.scrollTop = dom.consoleLogArea.scrollHeight;
}

export function copyLogs(dom) {
    if (!dom.consoleLogArea) return;
    const txt = Array.from(dom.consoleLogArea.children).map(c => c.textContent).join('\n');
    navigator.clipboard.writeText(txt).then(() => addLog(dom, 'info', 'Logs copied.'));
}