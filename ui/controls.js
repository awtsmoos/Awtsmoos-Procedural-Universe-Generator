
// B"H
/**
 * @file controls.js
 * @brief Creates and manages the main toggle buttons in the UI.
 */

function createBtn(id, text, initialState, onClick) {
    const btn = document.createElement('button');
    btn.id = id;
    btn.textContent = text;
    
    let isActive = initialState;

    const updateStyle = () => {
        if (isActive) {
            btn.style.background = 'rgba(0, 255, 204, 0.2)';
            btn.style.color = '#00ffcc';
            btn.style.borderColor = 'rgba(0, 255, 204, 0.6)';
        } else {
            btn.style.background = 'rgba(255, 255, 255, 0.05)';
            btn.style.color = '#888';
            btn.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        }
    };
    updateStyle();
    
    btn.addEventListener('click', () => {
        isActive = !isActive;
        onClick(isActive);
        updateStyle();
    });
    return btn;
}

export function createToggleControls(container, callbacks) {
    if (!container) return;

    const cameraBtn = createBtn('camera-anim-toggle', 'Camera Anim: ON', true, (enabled) => {
        cameraBtn.textContent = `Camera Anim: ${enabled ? 'ON' : 'OFF'}`;
        callbacks.onCameraAnimToggle(enabled);
    });

    const shadowBtn = createBtn('shadow-toggle', 'Shadows: ON', true, (enabled) => {
        shadowBtn.textContent = `Shadows: ${enabled ? 'ON' : 'OFF'}`;
        callbacks.onShadowsToggle(enabled);
    });

    const wireframeBtn = createBtn('wireframe-toggle', 'Wireframe: OFF', false, (enabled) => {
        wireframeBtn.textContent = `Wireframe: ${enabled ? 'ON' : 'OFF'}`;
        callbacks.onWireframesToggle(enabled);
    });
    
    container.appendChild(cameraBtn);
    container.appendChild(shadowBtn);
    container.appendChild(wireframeBtn);
}
