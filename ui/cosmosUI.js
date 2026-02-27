
// B"H
/**
 * @file cosmosUI.js
 * @brief Constructs the divine control panel for Rambam's 9 Spheres and Celestial Light.
 * 
 * THE POEM OF THE GOVERNED LIGHT:
 * The Sun is a servant of the infinite Will,
 * Its heat and its brightness we measure and still.
 * Through the dial of Intensity, the slider of grace,
 * We soften the glory that shines on the face.
 * As the Awtsmoos directs the intensity of Day,
 * The blinding white blindness is ordered away.
 */

export function setupCosmosUI(container) {
    if (!container) return;

    if (!window.__COSMOS_STATE__) {
        window.__COSMOS_STATE__ = {
            sunLat: 20, sunLon: -40,
            moonLat: 15, moonLon: 120, 
            mercuryLat: 15, mercuryLon: -50,
            venusLat: 25, venusLon: -30,
            marsLat: 60, marsLon: 90,
            jupiterLat: 45, jupiterLon: -120,
            saturnLat: 30, saturnLon: 180,
            ninthSphereRot: 0.0, 
            eighthSphereRot: 0.0, 
            cloudDensity: 0.2,
            sunIntensity: 0.6 // B"H - A humbler default to prevent overexposure.
        };
    }

    const state = window.__COSMOS_STATE__;
    const section = document.createElement('div');
    section.className = 'collapsible-section';
    const header = document.createElement('div');
    header.className = 'collapsible-header';
    header.innerHTML = '<span class="label">Rambam\'s 9 Spheres</span><span class="arrow">▼</span>';
    const wrapper = document.createElement('div');
    wrapper.className = 'controls-wrapper';
    header.onclick = () => section.classList.toggle('collapsed');

    const createSlider = (labelTxt, min, max, step, initialValue, onChange) => {
        const row = document.createElement('div');
        row.style.display = 'flex'; row.style.flexDirection = 'column'; row.style.gap = '2px'; row.style.marginBottom = '6px';
        const label = document.createElement('label');
        label.textContent = `${labelTxt}: ${initialValue}`;
        label.style.fontSize = '10px'; label.style.color = '#ccc';
        const slider = document.createElement('input');
        slider.type = 'range'; slider.min = min; slider.max = max; slider.step = step; slider.value = initialValue;
        slider.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            label.textContent = `${labelTxt}: ${val}`;
            onChange(val);
        });
        row.appendChild(label); row.appendChild(slider); return row;
    };

    // --- B"H - The Governor of Radiance ---
    wrapper.appendChild(createSlider('Sun Intensity', 0.1, 2.0, 0.01, state.sunIntensity, v => state.sunIntensity = v));

    wrapper.appendChild(createSlider('Sphere 9 (Diurnal All)', -1440, 1440, 1, state.ninthSphereRot, v => state.ninthSphereRot = v));
    wrapper.appendChild(createSlider('Sphere 8 (Stars Only)', -1440, 1440, 1, state.eighthSphereRot, v => state.eighthSphereRot = v));
    
    wrapper.appendChild(createSlider('Sphere 4 (Sun Lat)', -90, 90, 1, state.sunLat, v => state.sunLat = v));
    wrapper.appendChild(createSlider('Sphere 4 (Sun Lon)', -360, 360, 1, state.sunLon, v => state.sunLon = v));
    wrapper.appendChild(createSlider('Sphere 1 (Moon Lat)', -90, 90, 1, state.moonLat, v => state.moonLat = v));
    wrapper.appendChild(createSlider('Sphere 1 (Moon Lon)', -360, 360, 1, state.moonLon, v => state.moonLon = v));
    wrapper.appendChild(createSlider('Cloud Density', 0, 1, 0.01, state.cloudDensity, v => state.cloudDensity = v));

    section.appendChild(header); section.appendChild(wrapper); container.appendChild(section);
}
