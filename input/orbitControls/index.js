
// B"H
/**
 * @file index.js (OrbitControls)
 * @chapter THE GATE OF PERCEPTION
 */
import { addMouseListeners, onMouseDownHandler, onMouseMoveHandler, onMouseUpHandler, onMouseWheelHandler, onKeyDownHandler, onKeyUpHandler } from './mouseHandlers.js';
import { addTouchListeners, onTouchStartHandler, onTouchMoveHandler, onTouchEndHandler } from './touchHandlers.js';
import { handleRotateFn, handlePanFn } from './transformations.js';

export class OrbitControls {
    constructor(canvas, camera, renderer) {
        this.canvas = canvas;
        this.camera = camera;
        this.renderer = renderer; 
        
        this.isDragging = false;
        this.isPanning = false;
        this.isDualClicking = false; 
        this.isShiftKeyDown = false;
        this.activeButton = -1; // B"H - Tracks the button that initiated the drag

        this.lastX = 0;
        this.lastY = 0;
        this.initialPinchDistance = 0;

        this.rotateSpeed = 0.008;
        this.panSpeed = 0.01;
        this.zoomSpeed = 0.25;

        this.addEventListeners();
    }

    addEventListeners() {
        addMouseListeners(this);
        addTouchListeners(this);
        this.canvas.addEventListener('contextmenu', e => e.preventDefault()); 
    }

    onMouseDown(e) { onMouseDownHandler(this, e); }
    onMouseMove(e) { onMouseMoveHandler(this, e); }
    onMouseUp(e) { onMouseUpHandler(this, e); } 
    onMouseWheel(e) { onMouseWheelHandler(this, e); }
    onKeyDown(e) { onKeyDownHandler(this, e); }
    onKeyUp(e) { onKeyUpHandler(this, e); }
    onTouchStart(e) { onTouchStartHandler(this, e); }
    onTouchMove(e) { onTouchMoveHandler(this, e); }
    onTouchEnd() { onTouchEndHandler(this); }

    handleRotate(dx, dy) { handleRotateFn(this, dx, dy); }
    handlePan(dx, dy) { handlePanFn(this, dx, dy); }

    setPosition(pos) { 
        this.camera.lookAt(pos, this.camera.state.target); 
    }
    
    setTarget(target) { 
        this.camera.state.target = [...target];
        this.camera.state.isDirty = true;
    }
}
