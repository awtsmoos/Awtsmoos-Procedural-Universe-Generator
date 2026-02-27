
// B"H
/**
 * @file domManifestor.js
 * @brief Translates pure JSON schema into living DOM elements.
 *        Reflects how abstract thought descends into physical reality.
 */

export class DOMManifestor {
    static create(schema) {
        if (!schema) return null;
        if (typeof schema === 'string' || typeof schema === 'number') {
            return document.createTextNode(String(schema));
        }

        const el = document.createElement(schema.tag || 'div');
        
        if (schema.id) el.id = schema.id;
        if (schema.cls) el.className = schema.cls;
        if (schema.text) el.textContent = schema.text;
        if (schema.html) el.innerHTML = schema.html;
        
        if (schema.style) {
            Object.assign(el.style, schema.style);
        }
        
        if (schema.attrs) {
            Object.entries(schema.attrs).forEach(([k, v]) => el.setAttribute(k, v));
        }
        
        if (schema.events) {
            Object.entries(schema.events).forEach(([k, v]) => el.addEventListener(k, v));
        }

        if (schema.children && Array.isArray(schema.children)) {
            schema.children.forEach(childSchema => {
                const childEl = this.create(childSchema);
                if (childEl) el.appendChild(childEl);
            });
        }

        return el;
    }
}
