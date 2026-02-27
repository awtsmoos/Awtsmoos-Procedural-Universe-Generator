
// B"H
/**
 * @file textureManager.js
 * @brief The divine artisan responsible for weaving the patterns of light that adorn the vessels of creation.
 */

import { TextureGenerator } from '../../textures/proceduralTextures.js';
import { EmojiGenerator } from '../../textures/emojiGenerator.js';

export class TextureManager {
    constructor(gl) {
        this.gl = gl;
        this.textureGenerator = new TextureGenerator(gl);
        this.emojiGenerator = new EmojiGenerator(gl);
        this.textures = {};
        console.log("B\"H - TextureManager: Ready to weave the textures of existence.");
    }

    /**
     * B"H - Creates and caches all foundational procedural textures needed for the worlds.
     */
    generateCoreTextures() {
        console.log("B\"H - TextureManager: Generating foundational textures...");
        this.textures['dirt'] = this.textureGenerator.generate('dirt', 'dirt');
        this.textures['sand'] = this.textureGenerator.generate('sand', 'sand');
        this.textures['brick'] = this.textureGenerator.generate('brick', 'brick');
        this.textures['tile'] = this.textureGenerator.generate('tile', 'tile');
        this.textures['cloth'] = this.textureGenerator.generate('cloth', 'cloth');
        this.textures['oak'] = this.textureGenerator.generate('oak', 'oak');
        this.textures['pine'] = this.textureGenerator.generate('pine', 'pine');
        this.textures['birch'] = this.textureGenerator.generate('birch', 'birch');
        console.log("B\"H - TextureManager: Core textures manifested.");
    }

    /**
     * Retrieves a texture by its sacred name.
     * @param {string} name - The name of the texture.
     * @returns {WebGLTexture} The WebGL texture object.
     */
    getTexture(name) {
        return this.textures[name];
    }
}
