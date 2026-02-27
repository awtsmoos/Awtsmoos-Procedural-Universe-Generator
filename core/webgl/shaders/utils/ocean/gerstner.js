
// B"H
export const VS_OCEAN_GERSTNER = `
struct Wave { vec2 dir; float steep; float len; };

// B"H - Returns displacement in xyz, and accumulates Jacobian data in 'J'
vec3 applyWave(Wave w, vec3 p, inout vec3 t, inout vec3 b, float amp, float phase, inout float J) {
    float k = 6.28318 / w.len;
    float c = sqrt(9.8 / k);
    vec2 d = normalize(w.dir);
    float f = k * (dot(d, p.xz) - c * uTime) + phase;
    
    float a = (w.steep / k) * amp;
    
    // Safety clamp to prevent loop-de-loops (geometry inversion)
    float steer = min(w.steep * amp, 0.5);

    float cosF = cos(f);
    float sinF = sin(f);

    // Derivatives for Normal (Tangent/Binormal)
    float wa = k * a; // steepness
    
    t += vec3(-d.x * d.x * (wa * sinF), d.x * (wa * cosF), -d.x * d.y * (wa * sinF));
    b += vec3(-d.x * d.y * (wa * sinF), d.y * (wa * cosF), -d.y * d.y * (wa * sinF));
    
    // Jacobian Contribution: J = 1 - sum(Qi * k * A * cos(...))
    J -= steer * cosF * 0.8; 

    return vec3(d.x * (a * cosF), a * sinF, d.y * (a * cosF));
}
`;
