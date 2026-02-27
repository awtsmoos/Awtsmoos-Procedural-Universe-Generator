
// B"H
export const CONSOLE_PANEL_STYLES_SOURCE = `
.main-toggle-btn {
    position: absolute; top: 15px; left: 15px; z-index: 20;
    background: rgba(15, 15, 20, 0.85); color: #00ffcc;
    border: 1px solid rgba(0,255,204,0.4); padding: 10px 18px;
    font-family: 'Segoe UI', sans-serif; font-weight: 600;
    text-transform: uppercase; letter-spacing: 1px; font-size: 12px;
    cursor: pointer; border-radius: 6px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);
}

.panel {
    position: absolute; top: 15px; right: 15px; bottom: 15px;
    width: 340px; background: rgba(15, 15, 20, 0.85);
    border: 1px solid rgba(0, 255, 204, 0.3); border-radius: 8px;
    display: flex; flex-direction: column; z-index: 15;
    transition: transform 0.3s ease; color: #e0f0ff;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5); overflow: hidden;
    font-family: 'Segoe UI', sans-serif;
}
.panel.hidden { transform: translateX(120%); }

.log-area {
    flex: 1 1 auto; overflow-y: auto; padding: 12px;
    background: rgba(0, 0, 0, 0.4); font-size: 11px;
    border-bottom: 1px solid rgba(0, 255, 204, 0.2);
    font-family: 'Consolas', monospace;
    transition: all 0.3s ease;
    min-height: 50px;
}
.log-area.log-hidden { flex: 0 0 0px; padding: 0; border: none; opacity: 0; min-height: 0; }

.controls-area {
    flex: 1 1 auto; 
    padding: 12px;
    display: flex; flex-direction: column; gap: 8px; overflow-y: auto;
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); }
::-webkit-scrollbar-thumb { background: rgba(0,255,204,0.4); border-radius: 3px; }

.collapsible-header {
    display: flex; justify-content: space-between; padding: 8px 10px;
    background: rgba(255,255,255,0.05); border-radius: 4px; cursor: pointer;
}
.collapsible-header .label { font-weight: 600; color: #00ffcc; font-size: 12px; text-transform: uppercase; }
.collapsible-header .arrow { font-size: 10px; color: #00ffcc; transition: transform 0.2s; }
.collapsible-section.collapsed .arrow { transform: rotate(-90deg); }
.collapsible-section.collapsed .controls-wrapper, 
.collapsible-section.collapsed .scene-list { display: none !important; }

.controls-wrapper { display: flex; flex-direction: column; gap: 6px; padding: 8px; background: rgba(0,0,0,0.2); border-radius: 6px; margin-top: 4px; }

.action-btn {
    background: transparent; color: #00ffcc; border: 1px solid rgba(0,255,204,0.4);
    padding: 8px; font-weight: 600; cursor: pointer; border-radius: 4px; font-size: 11px; text-transform: uppercase;
}
.action-btn:hover { background: rgba(0,255,204,0.1); }

.scene-list {
    margin: 4px 0 0 0; padding: 8px; list-style: none; background: rgba(0,0,0,0.2);
    border-radius: 6px; display: flex; flex-wrap: wrap; gap: 6px; 
}
.test-script-item {
    font-size: 11px; background: rgba(0, 0, 0, 0.4); color: #b0d0ff;
    border: 1px solid rgba(0,255,204,0.3); padding: 6px 10px; cursor: pointer;
    border-radius: 12px; flex: 1 1 auto; text-align: center;
}
.test-script-item:hover { background: rgba(0,255,204,0.2); color: #fff; border-color: #00ffcc;}

.log-info { color: #aaddff; margin-bottom: 2px; }
.log-warn { color: #ffcc00; margin-bottom: 2px; }
.log-error { color: #ff6666; margin-bottom: 2px; }
`;
