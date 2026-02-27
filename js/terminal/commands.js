
// B"H
// FILE: js/terminal/commands.js

import { FileSystemProvider } from '../fs-provider.js';
import { State } from '../state.js';
import { Tabs } from '../tabs/index.js';

export const TerminalCommands = {
    async ls(shell, args) {
        const path = args[0] || '.';
        const targetItem = await shell.resolveItem(path);
        
        // B"H - Handle Root Level Listing (Workspaces)
        if (targetItem.kind === 'root') {
            const workspaces = State.workspaces;
            if (workspaces.length === 0) return "No workspaces found.";
            
            // Format workspaces as directories on new lines
            const rows = workspaces.map(ws => {
                return `<div class="ls-entry is-dir">${ws.name}/</div>`;
            });
            return rows.join('');
        }

        try {
            const result = await FileSystemProvider.list(targetItem);
            const entries = Array.isArray(result) ? result : (result.entries || []);
            
            if (entries.length === 0) {
                return ""; 
            }

            // B"H - Format items on new lines using divs
            const rows = entries.map(e => {
                const isDir = e.kind === 'directory';
                const suffix = isDir ? '/' : '';
                const cls = isDir ? 'is-dir' : 'is-file';
                return `<div class="ls-entry ${cls}">${e.name}${suffix}</div>`;
            });
            
            return rows.join('');
        } catch (e) {
            throw new Error(`ls: cannot access '${path}': ${e.message}`);
        }
    },

    async cd(shell, args) {
        const path = args[0];
        if (!path) return; 
        
        // B"H - Go to Root
        if (path === '/') {
             shell.cwd = { kind: 'root', name: 'Workspaces', path: '/' };
             return;
        }

        // Handle ..
        if (path === '..') {
            const current = shell.cwd.path;
            // If at workspace root, go to global root
            if (current === '/' || current === '') {
                shell.cwd = { kind: 'root', name: 'Workspaces', path: '/' };
                return;
            }
            // Go up one level
            const parentPath = current.substring(0, current.lastIndexOf('/')) || '/';
            // We need to preserve workspace ID
            shell.cwd = { ...shell.cwd, path: parentPath, name: parentPath.split('/').pop() || 'Root' };
            return;
        }

        const targetItem = await shell.resolveItem(path);
        
        // If targeting a workspace from root
        if (shell.cwd.kind === 'root' && targetItem.workspaceId) {
             shell.cwd = { ...targetItem, path: '/', kind: 'directory' };
             return;
        }

        // Verify existence for normal folders
        try {
            await FileSystemProvider.list(targetItem); 
            shell.cwd = targetItem;
        } catch(e) {
            throw new Error(`cd: ${path}: No such directory`);
        }
    },

    async pwd(shell) {
        if (shell.cwd.kind === 'root') return '/';
        const ws = State.workspaces.find(w => w.id === shell.cwd.workspaceId);
        const wsName = ws ? ws.name : 'Unknown';
        return `/${wsName}${shell.cwd.path}`;
    },

    async mkdir(shell, args) {
        if (shell.cwd.kind === 'root') throw new Error("mkdir: cannot create workspace from terminal yet.");
        if (!args[0]) throw new Error("mkdir: missing operand");
        const name = args[0];
        await FileSystemProvider.create(shell.cwd, name, 'directory');
        return '';
    },

    async touch(shell, args) {
        if (shell.cwd.kind === 'root') throw new Error("touch: cannot create file in root.");
        if (!args[0]) throw new Error("touch: missing operand");
        const name = args[0];
        await FileSystemProvider.create(shell.cwd, name, 'file');
        return '';
    },

    async rm(shell, args) {
        if (shell.cwd.kind === 'root') throw new Error("rm: cannot delete workspace from terminal.");
        if (!args[0]) throw new Error("rm: missing operand");
        const path = args[0];
        const item = await shell.resolveItem(path);
        await FileSystemProvider.delete(item);
        return '';
    },

    async cat(shell, args) {
        if (!args[0]) throw new Error("cat: missing operand");
        const path = args[0];
        const item = await shell.resolveItem(path);
        
        if (item.kind === 'directory' || item.kind === 'root') throw new Error(`cat: ${path}: Is a directory`);
        
        const content = await FileSystemProvider.read(item);
        if (content instanceof Blob) return await content.text();
        if (content && content.base64Content) return atob(content.base64Content);
        return String(content);
    },

    async open(shell, args) {
        if (!args[0]) throw new Error("open: missing operand");
        const path = args[0];
        const item = await shell.resolveItem(path);
        
        if (item.kind === 'directory') {
            import('../file-commander.js').then(m => m.FileCommander.open(item));
        } else {
            Tabs.create(item);
        }
        return `Opening ${item.name}...`;
    },

    clear(shell) {
        shell.clearScreen();
        return null; 
    },

    help() {
        return `B"H - Terminal Commands:
  ls [path]       List directory contents
  cd [path]       Change directory
  pwd             Print working directory
  mkdir [name]    Create directory
  touch [name]    Create empty file
  rm [path]       Remove file or directory
  cat [path]      Concatenate and print files
  open [path]     Open in Editor or Commander
  clear           Clear screen`;
    }
};
