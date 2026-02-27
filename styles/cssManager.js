// B"H
/** @file cssManager.js */
import { BASE_STYLES_SOURCE } from './baseStyles.js';
import { UI_COMMON_STYLES_SOURCE } from './uiCommonStyles.js';
import { CONSOLE_PANEL_STYLES_SOURCE } from './consolePanelStyles.js';

let stylesInjected = false;
export function injectStyles() {
    if (stylesInjected) return;
    const allCssSource = `
        ${BASE_STYLES_SOURCE}
        ${UI_COMMON_STYLES_SOURCE}
        ${CONSOLE_PANEL_STYLES_SOURCE}
    `;
    const styleElement = document.createElement('style');
    styleElement.type = 'text/css';
    styleElement.textContent = allCssSource;
    document.head.appendChild(styleElement);
    stylesInjected = true;
    console.log('B"H - Styles injected.');
}
