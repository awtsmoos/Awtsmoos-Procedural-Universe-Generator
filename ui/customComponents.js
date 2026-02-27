
// B"H
/**
 * @file customComponents.js
 * @brief Parses JSON-based UI descriptions into actual DOM elements.
 */

export function buildCustomUI(schemaArray, container) {
    if (!schemaArray || !Array.isArray(schemaArray)) return;

    // Wrap custom UI in a stylish collapsible section if it's not empty
    if (schemaArray.length === 0) return;

    const section = document.createElement('div');
    section.className = 'collapsible-section';

    const header = document.createElement('div');
    header.className = 'collapsible-header';
    header.innerHTML = `
        <span class="script-selection-label">Scene Controls</span>
        <span class="collapse-arrow">▼</span>
    `;

    const wrapper = document.createElement('div');
    wrapper.className = 'controls-wrapper scene-controls-wrapper';

    header.addEventListener('click', () => {
        section.classList.toggle('collapsed');
        wrapper.style.display = section.classList.contains('collapsed') ? 'none' : 'flex';
    });

    schemaArray.forEach(schema => {
        const el = createComponent(schema);
        if (el) wrapper.appendChild(el);
    });

    section.appendChild(header);
    section.appendChild(wrapper);
    container.appendChild(section);
}

function createComponent(schema) {
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.flexDirection = 'column';
    row.style.gap = '4px';

    if (schema.type === 'slider') {
        if (schema.label) {
            const label = document.createElement('label');
            label.textContent = schema.label;
            label.style.fontSize = '11px';
            label.style.color = '#fff';
            row.appendChild(label);
        }

        const input = document.createElement('input');
        input.type = 'range';
        input.min = schema.min !== undefined ? schema.min : 0;
        input.max = schema.max !== undefined ? schema.max : 100;
        input.step = schema.step !== undefined ? schema.step : 1;
        input.value = schema.value !== undefined ? schema.value : 50;
        input.id = schema.id || '';
        if (schema.onChange) {
            input.addEventListener('input', (e) => schema.onChange(parseFloat(e.target.value)));
        }
        row.appendChild(input);

    } else if (schema.type === 'button') {
        const btn = document.createElement('button');
        btn.textContent = schema.label || 'Button';
        btn.id = schema.id || '';
        if (schema.onClick) {
            btn.addEventListener('click', schema.onClick);
        }
        row.appendChild(btn);

    } else if (schema.type === 'checkbox') {
        const wrap = document.createElement('div');
        wrap.style.display = 'flex';
        wrap.style.alignItems = 'center';
        wrap.style.gap = '8px';

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = !!schema.checked;
        cb.id = schema.id || '';

        const lbl = document.createElement('label');
        lbl.textContent = schema.label || '';
        lbl.style.fontSize = '11px';
        lbl.style.color = '#fff';

        if (schema.onChange) {
            cb.addEventListener('change', (e) => schema.onChange(e.target.checked));
        }

        wrap.appendChild(cb);
        wrap.appendChild(lbl);
        row.appendChild(wrap);

    } else if (schema.type === 'html') {
        row.innerHTML = schema.html || '';
    } else {
        return null;
    }

    return row;
}
