
// B"H
/**
 * @file inputManager.js
 * @chapter THE BARRIER OF THE VOID
 */

export class InputManager {
    constructor() {
        this.keys = { forward: false, backward: false, left: false, right: false, run: false, jump: false };
        this._boundDown = this._onKeyDown.bind(this);
        this._boundUp = this._onKeyUp.bind(this);
    }

    enable() {
        window.addEventListener('keydown', this._boundDown, { capture: true });
        window.addEventListener('keyup', this._boundUp, { capture: true });
    }

    disable() {
        window.removeEventListener('keydown', this._boundDown, { capture: true });
        window.removeEventListener('keyup', this._boundUp, { capture: true });
        Object.keys(this.keys).forEach(k => this.keys[k] = false);
    }

    _onKeyDown(e) {
        const k = e.code;
        
        // --- B"H - UI PEACE PROTOCOL ---
        // Prevent accidental Space-Bar clicks on buttons.
        if (k === 'Space' || k.startsWith('Arrow')) {
            // If the browser focus is currently on a button or clickable UI...
            if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
                // We cast out the focus so the key only reaches the simulation logic.
                document.activeElement.blur();
            }
            
            // Only prevent default if we're not actively typing a divine name.
            if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
                e.preventDefault(); 
            }
        }

        if (k === 'KeyW' || k === 'ArrowUp') this.keys.forward = true;
        if (k === 'KeyS' || k === 'ArrowDown') this.keys.backward = true;
        if (k === 'KeyA' || k === 'ArrowLeft') this.keys.left = true;
        if (k === 'KeyD' || k === 'ArrowRight') this.keys.right = true;
        if (k === 'ShiftLeft' || k === 'ShiftRight') this.keys.run = true;
        if (k === 'Space') this.keys.jump = true;
    }

    _onKeyUp(e) {
        const k = e.code;
        if (k === 'KeyW' || k === 'ArrowUp') this.keys.forward = false;
        if (k === 'KeyS' || k === 'ArrowDown') this.keys.backward = false;
        if (k === 'KeyA' || k === 'ArrowLeft') this.keys.left = false;
        if (k === 'KeyD' || k === 'ArrowRight') this.keys.right = false;
        if (k === 'ShiftLeft' || k === 'ShiftRight') this.keys.run = false;
        if (k === 'Space') this.keys.jump = false;
    }

    isMoving() { return this.keys.forward || this.keys.backward || this.keys.left || this.keys.right; }
}
