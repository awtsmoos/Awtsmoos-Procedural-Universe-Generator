// B"H
export const SCENE_DATA = {
    animationDuration: 10.0,
    globalShaderVars: {
        uAmbientLightColor: [0.2, 0.2, 0.2],
        uDirectionalLightColor: [1.0, 1.0, 0.9],
        uLightDirection: [0.5, 0.8, 0.7],
    },
    objects: [{
        id: 'mainCube',
        primitive: 'cube',
        parameters: {
            size: 2.0 // B"H - Removed explicit faceColors to use the default blue from createCubeMesh
        },
        keyframes: [
            { time: 0, position: [0,0,0], rotation: [0,0,0], scale: [1,1,1] },
            { time: 5, position: [0,0.5,0], rotation: [Math.PI,Math.PI/2,0], scale: [0.8,0.8,0.8] },
            { time: 10, position: [0,0,0], rotation: [Math.PI*2,Math.PI*2,0], scale: [1,1,1] }
        ]
    }]
};