
// B"H
export const UI_COMMON_STYLES_SOURCE = `
#ui-container {
    position: absolute; top: 0; left: 0;
    width: 100%; height: 100%; display: block;
    z-index: 10; pointer-events: none;
}
#ui-container > * { pointer-events: auto; }
#console-toggle-button {
    position: absolute; top: 15px; left: 15px; z-index: 20;
    background: rgba(15, 15, 20, 0.85); color: #00ffcc;
    border: 1px solid rgba(0,255,204,0.4); padding: 10px 18px;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-weight: 600;
    text-transform: uppercase; letter-spacing: 1px; font-size: 12px;
    cursor: pointer; backdrop-filter: blur(10px);
    transition: all 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
}
#console-toggle-button:hover {
    background: rgba(0,255,204,0.15); 
    box-shadow: 0 6px 16px rgba(0,255,204,0.2);
}
`;
