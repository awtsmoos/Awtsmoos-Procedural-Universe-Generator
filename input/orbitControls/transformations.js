// B"H
/**
 * @file transformations.js
 */

export function handleRotateFn(controls, dx, dy) {
    const cam = controls.camera;
    // B"H - Invert Y axis for natural rotation
    cam.state.alpha -= dx * controls.rotateSpeed; 
    cam.state.beta += dy * controls.rotateSpeed;  
    
    // B"H - Clamp elevation to avoid flipping
    const limit = Math.PI / 2 - 0.05;
    cam.state.beta = Math.max(-limit, Math.min(limit, cam.state.beta));
    cam.state.isDirty = true;
}

export function handlePanFn(controls, dx, dy) {
    const cam = controls.camera;
    // Right and Up vectors relative to camera alpha/beta
    const rightX = Math.cos(cam.state.alpha);
    const rightZ = -Math.sin(cam.state.alpha);
    
    const panFactor = controls.panSpeed * (cam.state.radius / 10.0); 

    cam.state.target[0] -= rightX * dx * panFactor;
    cam.state.target[2] -= rightZ * dx * panFactor; 
    cam.state.target[1] += dy * panFactor; 
    
    cam.state.isDirty = true;
}