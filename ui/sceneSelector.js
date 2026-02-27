// B"H
/**
 * @file sceneSelector.js
 * @brief Manages the list of test scenes in the UI.
 */

export function setupSceneSelector(dom, names, callback) {
    if (!dom.testScriptListElement) return;
    dom.testScriptListElement.innerHTML = '';
    names.forEach(name => {
        const li = document.createElement('li');
        li.textContent = name;
        li.classList.add('test-script-item');
        li.addEventListener('click', () => {
            addLog(dom, 'info', `Loading scene: ${name}...`);
            callback(name);
        });
        dom.testScriptListElement.appendChild(li);
    });
}

// B"H - A private helper, as this module is now self-contained.
function addLog(dom, type, message) {
    if (!dom.consoleLogArea) return;
    const div = document.createElement('div');
    div.classList.add(`log-${type}`);
    div.textContent = message;
    dom.consoleLogArea.appendChild(div);
    dom.consoleLogArea.scrollTop = dom.consoleLogArea.scrollHeight;
}