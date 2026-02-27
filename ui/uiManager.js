
// B"H
import { DOMManifestor } from './core/domManifestor.js';
import { setupConsole, addLog } from './console.js';
import { setupCosmosUI } from './cosmosUI.js'; 

export class UIManager {
    dom = {};
    isPanelVisible = true;
    isLogVisible = false;

    onCameraAnimToggle = null;
    onShadowsToggle = null;
    onWireframesToggle = null;
    onSkeletonToggle = null;
    onPlayModeToggle = null;

    init(containerId) {
        const root = document.getElementById(containerId);
        if (!root) return;
        this.buildBaseUI(root);
        this.dom = {
            container: root,
            consolePanel: document.getElementById('console-panel'),
            consoleLogArea: document.getElementById('console-log-area'),
            controlsArea: document.getElementById('console-controls'),
            toggleButton: document.getElementById('console-toggle-button'),
            copyButton: document.getElementById('copy-log-button'),
            hideLogButtonInner: document.getElementById('hide-log-button-inner'),
            testScriptListElement: document.getElementById('test-scripts-list'),
            customControlsArea: document.getElementById('custom-controls-area')
        };
        
        setupCosmosUI(this.dom.controlsArea);
        this.setupInteractivity();
        setupConsole(this.dom);
        
        if (!this.isLogVisible) this.dom.consoleLogArea.classList.add('log-hidden');
    }

    buildBaseUI(root) {
        const createBtn = (id, text) => ({ tag: 'button', id, cls: 'action-btn', text });
        const schema = {
            tag: 'div', id: 'ui-layer',
            children:[
                { tag: 'button', id: 'console-toggle-button', text: 'Hide UI', cls: 'main-toggle-btn' },
                {
                    tag: 'div', id: 'console-panel', cls: 'panel',
                    children:[
                        { tag: 'div', id: 'console-log-area', cls: 'log-area' },
                        {
                            tag: 'div', id: 'console-controls', cls: 'controls-area',
                            children:[
                                {
                                    tag: 'div', cls: 'collapsible-section',
                                    children:[
                                        { tag: 'div', cls: 'collapsible-header', html: '<span class="label">General</span><span class="arrow">▼</span>' },
                                        { tag: 'div', cls: 'controls-wrapper', children:[
                                            createBtn('play-mode-toggle', 'ENTER PLAY MODE'),
                                            createBtn('copy-log-button', 'Copy Logs'),
                                            createBtn('hide-log-button-inner', 'Show Logs'), 
                                            createBtn('camera-anim-toggle', 'Camera Anim: ON'),
                                            createBtn('shadow-toggle', 'Shadows: ON'),
                                            createBtn('wireframe-toggle', 'Wireframe: OFF'),
                                            createBtn('skeleton-toggle', 'Skeleton: OFF')
                                        ]}
                                    ]
                                },
                                {
                                    tag: 'div', cls: 'collapsible-section',
                                    children:[
                                        { tag: 'div', cls: 'collapsible-header', html: '<span class="label">Test Scenes</span><span class="arrow">▼</span>' },
                                        { tag: 'ul', id: 'test-scripts-list', cls: 'scene-list' }
                                    ]
                                },
                                { tag: 'div', id: 'custom-controls-area' }
                            ]
                        }
                    ]
                }
            ]
        };
        root.appendChild(DOMManifestor.create(schema));
    }

    setupInteractivity() {
        this.dom.toggleButton.onclick = () => {
            this.isPanelVisible = !this.isPanelVisible;
            this.dom.consolePanel.classList.toggle('hidden', !this.isPanelVisible);
            this.dom.toggleButton.textContent = this.isPanelVisible ? 'Hide UI' : 'Show UI';
        };

        this.dom.hideLogButtonInner.onclick = () => {
            this.isLogVisible = !this.isLogVisible;
            this.dom.consoleLogArea.classList.toggle('log-hidden', !this.isLogVisible);
            this.dom.hideLogButtonInner.textContent = this.isLogVisible ? 'Hide Logs' : 'Show Logs';
        };

        const bindToggle = (id, textBase, defaultState, callback) => {
            const btn = document.getElementById(id);
            if (!btn) return;
            let state = defaultState;
            const update = () => {
                btn.textContent = `${textBase}: ${state ? 'ON' : 'OFF'}`;
                btn.style.borderColor = state ? 'rgba(0, 255, 204, 0.6)' : 'rgba(255, 255, 255, 0.1)';
                if(textBase === 'PLAY MODE') {
                    btn.style.background = state ? 'rgba(0,255,100,0.3)' : 'transparent';
                }
            };
            if (textBase !== 'PLAY MODE') update(); 
            
            btn.onclick = () => { state = !state; update(); callback?.(state); };
        };

        bindToggle('camera-anim-toggle', 'Camera Anim', true, s => this.onCameraAnimToggle?.(s));
        bindToggle('shadow-toggle', 'Shadows', true, s => this.onShadowsToggle?.(s));
        bindToggle('wireframe-toggle', 'Wireframe', false, s => this.onWireframesToggle?.(s));
        bindToggle('skeleton-toggle', 'Skeleton', false, s => this.onSkeletonToggle?.(s));
        
        const playBtn = document.getElementById('play-mode-toggle');
        let playState = false;
        playBtn.onclick = () => {
            playState = !playState;
            playBtn.textContent = playState ? "EXIT PLAY MODE" : "ENTER PLAY MODE";
            playBtn.style.color = playState ? "#ff0055" : "#00ffcc";
            playBtn.style.borderColor = playState ? "#ff0055" : "rgba(0,255,204,0.4)";
            this.onPlayModeToggle?.(playState);
        };

        document.querySelectorAll('.collapsible-header').forEach(header => {
            header.onclick = () => header.closest('.collapsible-section').classList.toggle('collapsed');
        });
    }

    addLog(type, message) { addLog(this.dom, type, message); }
    setTestScripts(names, callback) {
        if (!this.dom.testScriptListElement) return;
        this.dom.testScriptListElement.innerHTML = '';
        names.forEach(name => {
            this.dom.testScriptListElement.appendChild(DOMManifestor.create({
                tag: 'li', cls: 'test-script-item', text: name,
                events: { click: () => { callback(name); } }
            }));
        });
    }

    setCameraAnimCallback(cb) { this.onCameraAnimToggle = cb; }
    setShadowsCallback(cb) { this.onShadowsToggle = cb; }
    setWireframesCallback(cb) { this.onWireframesToggle = cb; }
    setSkeletonCallback(cb) { this.onSkeletonToggle = cb; }
    setPlayModeCallback(cb) { this.onPlayModeToggle = cb; }

    clearCustomControls() { if (this.dom.customControlsArea) this.dom.customControlsArea.innerHTML = ''; }
    addCustomControl(element) { if (this.dom.customControlsArea) this.dom.customControlsArea.appendChild(element); }
}
