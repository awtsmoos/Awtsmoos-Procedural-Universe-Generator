
// B"H
/**
 * @file fxaa.js
 * @brief Fast Approximate Anti-Aliasing shader. Now working efficiently on pure sRGB LDR buffers.
 */
export const FS_FXAA = `
    precision mediump float;
    varying vec2 vUv;
    uniform sampler2D uInputTexture;
    uniform vec2 uResolution;

    #define FXAA_REDUCE_MIN 0.0078125
    #define FXAA_REDUCE_MUL 0.125
    #define FXAA_SPAN_MAX 8.0

    void main() {
        vec2 rcpFrame = 1.0 / uResolution;
        
        // B"H - Reading already Perceptually Mapped (sRGB) pixels from the Composite Pass
        vec3 rgbNW = texture2D(uInputTexture, vUv + vec2(-1.0, -1.0) * rcpFrame).rgb;
        vec3 rgbNE = texture2D(uInputTexture, vUv + vec2(1.0, -1.0) * rcpFrame).rgb;
        vec3 rgbSW = texture2D(uInputTexture, vUv + vec2(-1.0, 1.0) * rcpFrame).rgb;
        vec3 rgbSE = texture2D(uInputTexture, vUv + vec2(1.0, 1.0) * rcpFrame).rgb;
        vec3 rgbM  = texture2D(uInputTexture, vUv).rgb;

        vec3 luma = vec3(0.299, 0.587, 0.114);
        float lumaNW = dot(rgbNW, luma);
        float lumaNE = dot(rgbNE, luma);
        float lumaSW = dot(rgbSW, luma);
        float lumaSE = dot(rgbSE, luma);
        float lumaM  = dot(rgbM,  luma);

        float lumaMin = min(lumaM, min(min(lumaNW, lumaNE), min(lumaSW, lumaSE)));
        float lumaMax = max(lumaM, max(max(lumaNW, lumaNE), max(lumaSW, lumaSE)));

        vec2 dir;
        dir.x = -((lumaNW + lumaNE) - (lumaSW + lumaSE));
        dir.y =  ((lumaNW + lumaSW) - (lumaNE + lumaSE));

        float dirReduce = max((lumaNW + lumaNE + lumaSW + lumaSE) * (0.25 * FXAA_REDUCE_MUL), FXAA_REDUCE_MIN);
        float rcpDirMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + dirReduce);

        dir = min(vec2(FXAA_SPAN_MAX), max(vec2(-FXAA_SPAN_MAX), dir * rcpDirMin)) * rcpFrame;

        vec3 rgbA = 0.5 * (
            texture2D(uInputTexture, vUv + dir * (0.333333 - 0.5)).rgb +
            texture2D(uInputTexture, vUv + dir * (0.666666 - 0.5)).rgb);
        vec3 rgbB = rgbA * 0.5 + 0.25 * (
            texture2D(uInputTexture, vUv + dir * -0.5).rgb +
            texture2D(uInputTexture, vUv + dir * 0.5).rgb);

        float lumaB = dot(rgbB, luma);

        // B"H - Pure sRGB output, free of double-gamma destruction
        if ((lumaB < lumaMin) || (lumaB > lumaMax)) {
            gl_FragColor = vec4(rgbA, 1.0);
        } else {
            gl_FragColor = vec4(rgbB, 1.0);
        }
    }
`;
