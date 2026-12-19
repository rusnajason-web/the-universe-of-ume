import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                home: resolve(process.cwd(), 'index.html'),
                universe: resolve(process.cwd(), 'universe.html'),

                museum: resolve(process.cwd(), 'src/worlds/museum/museum.html'),
                gallery: resolve(process.cwd(), 'src/worlds/museum/gallery.html'),
                littleThings: resolve(process.cwd(), 'src/worlds/museum/little-things.html'),
                beautifulMind: resolve(process.cwd(), 'src/worlds/museum/beautiful-mind.html'),
                artOfBeingHer: resolve(process.cwd(), 'src/worlds/museum/art-of-being-her.html'),
                beyondImagination: resolve(process.cwd(), 'src/worlds/museum/beyond-imagination.html'),

                portrait: resolve(process.cwd(), 'src/worlds/portrait/portrait.html'),
                portraitExperience: resolve(process.cwd(), 'src/worlds/portrait/experience.html'),

                garden: resolve(process.cwd(), 'src/worlds/garden/garden.html'),
                gardenExperience: resolve(process.cwd(), 'src/worlds/garden/experience.html'),

                hiddenUniverse: resolve(process.cwd(), 'src/worlds/hidden-universe/hidden-universe.html'),

                letter: resolve(process.cwd(), 'src/worlds/secret/letter.html')
            }
        }
    }
});
