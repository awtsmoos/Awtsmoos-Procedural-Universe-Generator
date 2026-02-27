
// B"H
/**
 * @file mouseHandlers.js
 * @chapter THE DISTINCTION OF WILL
 */

export function addMouseListeners(controls) {
    controls.canvas.addEventListener('mousedown', controls.onMouseDown.bind(controls));
    window.addEventListener('mousemove', controls.onMouseMove.bind(controls));
    window.addEventListener('mouseup', controls.onMouseUp.bind(controls)); 
    controls.canvas.addEventListener('wheel', controls.onMouseWheel.bind(controls), {passive:false});
    window.addEventListener('keydown', controls.onKeyDown.bind(controls));
    window.addEventListener('keyup', controls.onKeyUp.bind(controls));
}

export function onMouseDownHandler(controls, e) {
    e.preventDefault(); 
    controls.lastX = e.clientX;
    controls.lastY = e.clientY;
    controls.activeButton = e.button; 
    
    // B"H - Pan logic: Middle button (1) or Shift Key held
    if (e.button === 1 || e.shiftKey) {
        controls.isPanning = true;
    } 
    // Rotation logic: Left (0) or Right (2)
    else {
        controls.isDragging = true;
    }

    controls.isDualClicking = ((e.buttons & 1) && (e.buttons & 2));
}

export function onMouseMoveHandler(controls, e) {
    const dx = e.clientX - controls.lastX;
    const dy = e.clientY - controls.lastY;
    controls.lastX = e.clientX;
    controls.lastY = e.clientY;

    if (controls.isPanning) {
        controls.handlePan(dx, dy);
    } else if (controls.isDragging) {
        controls.handleRotate(dx, dy);
    }
}

export function onMouseUpHandler(controls, e) {
    controls.isDragging = false;
    controls.isPanning = false;
    controls.activeButton = -1;
    controls.isDualClicking = false;
}

export function onMouseWheelHandler(controls, e) {
    e.preventDefault(); 
    const cam = controls.camera;
    if (cam.state.targetRadius === undefined || isNaN(cam.state.targetRadius)) {
        cam.state.targetRadius = cam.state.radius;
    }
    const zoomFactor = 1.15; 
    if (e.deltaY > 0) cam.state.targetRadius *= zoomFactor;
    else cam.state.targetRadius /= zoomFactor;
    
    cam.state.targetRadius = Math.max(1.5, Math.min(cam.state.targetRadius, 300.0));
    if (!controls.renderer || !controls.renderer.isPlaying) cam.state.radius = cam.state.targetRadius;
    cam.state.isDirty = true;
}

export function onKeyDownHandler(controls, e) {
    if (e.key === 'Shift') controls.isShiftKeyDown = true;
}

export function onKeyUpHandler(controls, e) {
    if (e.key === 'Shift') controls.isShiftKeyDown = false;
}
