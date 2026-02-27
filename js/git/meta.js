
// B"H
/**
 * @file meta.js
 * @brief Ascends the directory hierarchy to find repository markers.
 */

import { FileSystemProvider } from '../fs-provider.js';
import { State } from '../state.js';

export const GitMetaProvider = {
    _cache: new Map(),

    getPhysicalType(item) {
        const wsId = item.workspaceId || item.id;
        const ws = State.workspaces.find(w => w.id === wsId);
        return ws ? (ws.originalType || ws.type) : (item.originalType || item.type);
    },

    async getGitInfoForFolder(item) {
        if (!item || item.type === 'github') return item; 

        const physicalType = this.getPhysicalType(item);
        const wsId = item.workspaceId || item.id;
        let currentPath = item.path;

        // B"H - Tikkun: Check if the current item itself is the root
        // by looking for the presence of the .awtsmoos-repo folder directly
        if (item.kind === 'directory') {
            try {
                const listing = await FileSystemProvider.list(item);
                const entries = listing.entries || listing; // handle array or object
                const hasRepoMarker = entries.some(e => e.name === '.awtsmoos-repo');
                
                if (hasRepoMarker) {
                    const markerPath = `${item.path === '/' ? '' : item.path}/.awtsmoos-repo/ikar.js`;
                    const lookup = { path: markerPath, kind: 'file', workspaceId: wsId, type: physicalType };
                    try {
                        const raw = await FileSystemProvider.read(lookup);
                        const info = this._parseMarker(raw);
                        if (info && info.isClone) {
                            return { ...info, path: item.path, workspaceId: wsId };
                        }
                    } catch(readErr) { /* ignore read error */ }
                }
            } catch(listErr) { /* ignore list error */ }
        }

        // Standard Ascension Logic
        let limit = 25; 
        while (limit-- > 0) {
            const cacheKey = `${wsId}::${currentPath}`;
            if (this._cache.has(cacheKey)) return this._cache.get(cacheKey);

            try {
                const markerPath = `${currentPath === '/' ? '' : currentPath}/.awtsmoos-repo/ikar.js`;
                const lookup = { 
                    path: markerPath, 
                    kind: 'file', 
                    workspaceId: wsId, 
                    type: physicalType 
                };
                
                const raw = await FileSystemProvider.read(lookup);
                const info = this._parseMarker(raw);
                
                if (info && info.isClone) {
                    const res = { ...info, path: currentPath, workspaceId: wsId };
                    this._cache.set(cacheKey, res);
                    return res;
                }
            } catch(e) {
                // Ignore missing file errors as we traverse up
            }

            if (currentPath === '/' || currentPath === '') break;
            
            const lastSlash = currentPath.lastIndexOf('/');
            currentPath = (lastSlash <= 0) ? '/' : currentPath.substring(0, lastSlash);
        }
        return null;
    },

    _parseMarker(raw) {
        try {
            const text = (raw instanceof Blob) ? raw.text() : String(raw);
            const start = text.indexOf('{');
            const end = text.lastIndexOf('}') + 1;
            if (start === -1 || end === 0) return null;
            return JSON.parse(text.substring(start, end));
        } catch(e) {
            return null;
        }
    }
};
