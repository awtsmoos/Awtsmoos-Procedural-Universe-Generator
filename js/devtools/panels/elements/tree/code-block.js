
// B"H
/**
 * @file code-block.js
 * @brief The Ark of the Code.
 */

import { HTML } from '../../../../html-generator.js';
import VirtualizedEditor from '/scripts/awtsmoos/coding/pnimi.js';
import { VisibilityObserver } from '../../../common/observer.js';

export const CodeBlockRenderer = {
    render(content, lang) {
        const editorContainer = HTML({
            tag: 'div',
            className: 'dt-el-code-block',
            style: { 
                paddingLeft: '20px', 
                margin: '5px 0', 
                borderLeft: '2px solid rgba(255,255,255,0.1)',
                minHeight: '20px'
            },
            children:[
                {
                    tag: 'textarea',
                    readOnly: true,
                    value: content,
                    style: {
                        width: '100%',
                        background: 'transparent',
                        border: 'none',
                        resize: 'none',
                        color: 'transparent',
                        fontFamily: 'var(--font-code)',
                        fontSize: '13px',
                        overflow: 'hidden',
                        padding: 0,
                        margin: 0,
                        whiteSpace: 'pre',
                        display: 'block'
                    }
                }
            ]
        });

        // B"H - Delay to ensure DOM insertion
        setTimeout(() => {
            const ta = editorContainer.querySelector('textarea');
            if(ta) {
                const lines = content.split('\n').length;
                const height = Math.min(lines * 18 + 10, 400); // Dynamic height calculation
                ta.style.height = `${height}px`;
                if(lines > 20) ta.style.overflow = 'auto';

                try {
                    const ve = new VirtualizedEditor(ta, lang);
                    ve.wrapper.style.height = `${height}px`;
                    if(ve.overlay) ve.overlay.style.pointerEvents = 'none';
                    
                    // Expose it to the HTML element so the expander can call refresh()
                    editorContainer._awtsmoosEditor = ve;
                    
                    // Force the text into the worker immediately
                    ve.update(content);
                    
                    VisibilityObserver.observe(editorContainer, ve);
                } catch(e) {
                    console.warn("Element Code Highlight Failed", e);
                }
            }
        }, 50);

        return editorContainer;
    }
};
