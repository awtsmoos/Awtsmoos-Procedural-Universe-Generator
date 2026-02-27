// B"H
export class Logger {
    uiManager; originalConsole = {};
    constructor(uiManager) {
        this.uiManager = uiManager;
        this.originalConsole.log = console.log;
        this.originalConsole.warn = console.warn;
        this.originalConsole.error = console.error;
    }
    init() {
        if (!this.uiManager) return;
        const self = this;
        console.log = function(...args) {
            self.originalConsole.log(...args);
            self.uiManager.addLog('info', args.map(String).join(' '));
        };
        console.warn = function(...args) {
            self.originalConsole.warn(...args);
            self.uiManager.addLog('warn', 'WARNING: ' + args.map(String).join(' '));
        };
        console.error = function(...args) {
            self.originalConsole.error(...args);
            self.uiManager.addLog('error', 'ERROR: ' + args.map(String).join(' '));
        };
    }
}
