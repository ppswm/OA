import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { build } from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const locales = ['en', 'zh'];
const i18nDir = path.resolve(__dirname, '..', 'src', 'i18n');
const outputDir = path.resolve(__dirname, '..', 'public', 'jsonsearch');
const tempDir = path.resolve(__dirname, 'temp');

async function generateIndex() {
  // Ensure output and temp directories exist
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
  }

  for (const locale of locales) {
    let entryPoint = path.resolve(i18nDir, locale, 'index.ts');
    // Fallback for locales like 'zh' that might have a single file structure
    if (!fs.existsSync(entryPoint)) {
      const fallbackEntryPoint = path.resolve(i18nDir, `${locale}.ts`);
      if (fs.existsSync(fallbackEntryPoint)) {
        entryPoint = fallbackEntryPoint;
      } else {
        console.error(`Could not find entry point for locale: ${locale}`);
        continue;
      }
    }
    
    const tempOutputFile = path.resolve(tempDir, `index.${locale}.cjs`); // Use .cjs extension
    const finalOutputFile = path.resolve(outputDir, `index.${locale}.json`);

    console.log(`Building index for locale: ${locale} from ${entryPoint}`);

    try {
      // Step 1: Bundle the TypeScript i18n file into a temporary CJS module
      await build({
        entryPoints: [entryPoint],
        outfile: tempOutputFile,
        bundle: true,
        platform: 'node',
        format: 'cjs',
      });

      // Step 2: Import the bundled file.
      // Use pathToFileURL to correctly handle path on different OS
      const { pathToFileURL } = await import('url');
      const tempFileUrl = pathToFileURL(tempOutputFile).href + `?t=${new Date().getTime()}`;
      const i18nModule = await import(tempFileUrl);
      const data = i18nModule.default;

      // Step 3: Write the data to a JSON file
      fs.writeFileSync(finalOutputFile, JSON.stringify(data, null, 2));

      console.log(`Successfully generated search index for ${locale} at ${finalOutputFile}`);

    } catch (error) {
      console.error(`Error generating index for locale ${locale}:`, error);
    }
  }
  
  // Clean up the temporary directory
  fs.rmSync(tempDir, { recursive: true, force: true });
  console.log('Cleaned up temp directory.');
}

generateIndex(); 