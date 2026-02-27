
// B"H
/**
 * @file programManager.js
 * @brief The Automaton Compiler.
 *        It knows nothing of specific shaders. It blindly and obediently loops 
 *        over the Sacred Ledger, compiling and binding everything flawlessly into reality.
 */

import { compileShaderProgram } from '../../shaderCompiler.js';
import { registerShaderModule } from '../../shaders/utils/shaderModuleLoader.js';
import { GLSL_MODULES, SHADER_PROGRAMS } from './shaderRegistry.js';

export class ProgramManager {
    constructor(gl) {
        this.gl = gl;
        
        // B"H - Initialize properties dynamically based on the ledger to satisfy JS engine shapes
        SHADER_PROGRAMS.forEach(prog => {
            this[prog.key] = null;
        });
    }

    /**
     * B"H - Iterates through the data registry and links all #include dependencies.
     */
    registerModules() {
        console.log(`B"H - ProgramManager: Registering ${GLSL_MODULES.length} GLSL modules via Data Map...`);
        GLSL_MODULES.forEach(mod => registerShaderModule(mod.name, mod.source));
    }

    /**
     * B"H - Loops through every registered shader pair and translates the code into a GPU executable.
     */
    init() {
        this.registerModules();
        let allSuccess = true;
        let compiledCount = 0;

        console.log(`B"H - ProgramManager: Mass compiling ${SHADER_PROGRAMS.length} programs...`);
        
        SHADER_PROGRAMS.forEach(({ key, vs, fs }) => {
            const progInfo = compileShaderProgram(this.gl, vs, fs);
            if (progInfo) {
                this[key] = progInfo;
                compiledCount++;
            } else {
                console.error(`B"H - FATAL COMPILATION: Failed to weave program [${key}].`);
                allSuccess = false;
            }
        });

        console.log(`B"H - ProgramManager: Form manifestation complete. Built ${compiledCount}/${SHADER_PROGRAMS.length} successful vessels.`);
        return allSuccess;
    }
}
