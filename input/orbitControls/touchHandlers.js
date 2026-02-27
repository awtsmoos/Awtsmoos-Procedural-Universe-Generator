
// B"H
/**
 * @file touchHandlers.js
 * @brief Handles touch interactions, optimized for stable, precision zoom and pan separation.
 */

export function addTouchListeners(controls) {
    controls.canvas.addEventListener('touchstart', controls.onTouchStart.bind(controls), {passive:false});
    window.addEventListener('touchmove', controls.onTouchMove.bind(controls), {passive:false});
    window.addEventListener('touchend', controls.onTouchEnd.bind(controls));
}

// B"H - Touch States
const STATE = {
    NONE: 0,
    ROTATE: 1,
    PAN_ZOOM_DECIDE: 2,
    PAN: 3,
    ZOOM: 4
};

export function onTouchStartHandler(controls, e) {
    e.preventDefault();
    if(e.touches.length === 1) {
        controls.touchState = STATE.ROTATE;
        controls.lastX = e.touches[0].clientX;
        controls.lastY = e.touches[0].clientY;
    } else if (e.touches.length === 2) {
        controls.touchState = STATE.PAN_ZOOM_DECIDE;
        
        // Initial center
        controls.lastX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        controls.lastY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        
        // Initial distance
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        controls.initialPinchDistance = Math.sqrt(dx * dx + dy * dy);
        
        controls.initialPanCenter = [controls.lastX, controls.lastY];
    }
}

export function onTouchMoveHandler(controls, e) {
    if (controls.touchState === STATE.ROTATE && e.touches.length === 1) {
        const x = e.touches[0].clientX;
        const y = e.touches[0].clientY;
        controls.handleRotate(x - controls.lastX, y - controls.lastY);
        controls.lastX = x; controls.lastY = y;
        
    } else if (e.touches.length === 2) {
        const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const currentDist = Math.sqrt(dx * dx + dy * dy);

        // B"H - Divine Decision Logic
        if (controls.touchState === STATE.PAN_ZOOM_DECIDE) {
            const distDelta = Math.abs(currentDist - controls.initialPinchDistance);
            const panDx = centerX - controls.initialPanCenter[0];
            const panDy = centerY - controls.initialPanCenter[1];
            const panDist = Math.sqrt(panDx*panDx + panDy*panDy);
            
            const THRESHOLD = 10; // Pixels
            
            if (distDelta > THRESHOLD && distDelta > panDist) {
                controls.touchState = STATE.ZOOM;
                controls.initialPinchDistance = currentDist; // Reset base to prevent jump
            } else if (panDist > THRESHOLD) {
                controls.touchState = STATE.PAN;
                controls.lastX = centerX; // Reset base
                controls.lastY = centerY;
            }
        }

        if (controls.touchState === STATE.ZOOM) {
            if (controls.initialPinchDistance > 0) { 
                const zoomDelta = (currentDist - controls.initialPinchDistance);
                const cam = controls.camera;
                cam.state.radius -= zoomDelta * 0.4; 
                cam.state.radius = Math.max(0.1, cam.state.radius);
                cam.state.isDirty = true;
                controls.initialPinchDistance = currentDist; 
            }
        } else if (controls.touchState === STATE.PAN) {
            controls.handlePan(centerX - controls.lastX, centerY - controls.lastY);
            controls.lastX = centerX; controls.lastY = centerY;
        }
    }
}

export function onTouchEndHandler(controls) {
    controls.touchState = STATE.NONE;
    controls.initialPinchDistance = 0; 
}
