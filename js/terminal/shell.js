
// B"H
// FILE: js/terminal/shell.js

import { TerminalCommands } from './commands.js';
import { State } from '../state.js';

export class TerminalShell {
    constructor(tab, container) {
        this.tab = tab;
        this.container = container;
        this.state = tab.terminalState;
        
        // Ensure CWD is valid
        if (!this.state.cwd) {
            this.state.cwd = { kind: 'root', name: 'Workspaces', path: '/' };
        }
    }

    get cwd() { return this.state.cwd; }
    set cwd(val) { 
        this.state.cwd = val; 
        this.renderPrompt(); 
        
        // Update tab title to reflect location
        const name = val.kind === 'root' ? 'Terminal' : `Term: ${val.name}`;
        this.tab.item.name = name;
        this.tab.item.path = val.path;
    }

    init() {
        this.renderStructure();
        this.restoreOutput();
        this.renderPrompt();
        this.bindEvents();
        this.focus();
        
        if (this.state.output.length === 0) {
            this.print(`B"H\nSystem Terminal v1.0\nType 'help' for commands.`, "cmd-info");
        }
    }

    renderStructure() {
        this.container.innerHTML = `
            <div id="terminal-wrapper">
                <div class="terminal-output"></div>
                <div class="terminal-input-line">
                    <span class="terminal-directory"></span>
                    <input type="text" class="terminal-input" spellcheck="false" autocomplete="off">
                </div>
            </div>
        `;
        this.outputEl = this.container.querySelector('.terminal-output');
        this.inputEl = this.container.querySelector('.terminal-input');
        this.dirEl = this.container.querySelector('.terminal-directory');
    }

    restoreOutput() {
        this.state.output.forEach(line => {
            this.appendLine(line.text, line.className);
        });
    }

    renderPrompt() {
        // B"H - Prompt Styling Logic
        let promptText = "";
        
        if (this.cwd.kind === 'root') {
            promptText = "Workspaces > ";
        } else {
            const ws = State.workspaces.find(w => w.id === this.cwd.workspaceId);
            const wsName = ws ? ws.name : 'Unknown';
            // Normalize path to look nice (e.g., /folder/sub)
            let displayPath = this.cwd.path || '/';
            
            // Format: WorkspaceName path >
            promptText = `${wsName} ${displayPath} > `;
        }
        
        this.dirEl.textContent = promptText;
    }

    bindEvents() {
        this.container.addEventListener('click', () => this.inputEl.focus());
        
        this.inputEl.addEventListener('keydown', async (e) => {
            if (e.key === 'Enter') {
                const cmd = this.inputEl.value.trim();
                this.inputEl.value = '';
                if (cmd) await this.execute(cmd);
                else this.printPromptLine("");
            }
        });
    }

    focus() {
        setTimeout(() => this.inputEl.focus(), 10);
    }

    printPromptLine(cmd) {
        // Use a distinct style for the prompt history
        const line = `<span class="terminal-prompt">${this.dirEl.textContent}</span> ${cmd}`;
        this.print(line, 'terminal-line-prompt');
    }

    print(text, className = '') {
        this.state.output.push({ text, className });
        this.appendLine(text, className);
    }
    
    appendLine(text, className) {
        const div = document.createElement('div');
        div.className = `terminal-line ${className}`;
        div.innerHTML = text; 
        this.outputEl.appendChild(div);
        this.outputEl.scrollTop = this.outputEl.scrollHeight;
    }

    clearScreen() {
        this.state.output = [];
        this.outputEl.innerHTML = '';
    }

    async execute(input) {
        this.printPromptLine(input);
        const args = input.split(' ');
        const cmd = args.shift();

        if (TerminalCommands[cmd]) {
            try {
                const result = await TerminalCommands[cmd](this, args);
                if (result !== null) this.print(result);
            } catch (e) {
                this.print(e.message, 'cmd-error');
            }
        } else {
            this.print(`Command not found: ${cmd}`, 'cmd-error');
        }
    }

    async resolveItem(path) {
        if (!path || path === '.') return this.cwd;
        
        // B"H - Root resolution logic
        if (this.cwd.kind === 'root') {
            // Can only cd into a workspace by name
            const ws = State.workspaces.find(w => w.name === path);
            if (ws) return { ...ws, path: '/', kind: 'directory', workspaceId: ws.id, type: ws.type };
            throw new Error(`Workspace '${path}' not found.`);
        }

        // Standard Workspace resolution
        // Handle Absolute Path (relative to workspace root)
        let finalPath = '';
        if (path.startsWith('/')) {
            finalPath = path;
        } else {
            // Join with current CWD
            const base = this.cwd.path === '/' ? '' : this.cwd.path;
            finalPath = `${base}/${path}`;
        }
        
        // Remove trailing slash if present (unless it is root)
        if (finalPath.length > 1 && finalPath.endsWith('/')) {
            finalPath = finalPath.slice(0, -1);
        }
        
        return { 
            ...this.cwd, 
            path: finalPath, 
            name: finalPath.split('/').pop() || 'Root',
            kind: 'directory' 
        };
    }
}
