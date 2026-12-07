const { transformSync } = require('esbuild');

module.exports = {
  process(source, filename) {
    return transformSync(source, {
      loader: filename.endsWith('tsx')
        ? 'tsx'
        : filename.endsWith('ts')
          ? 'ts'
          : 'jsx',
      format: 'cjs',
      // Jest executes CJS; preserve async lazy semantics without native ESM VM flags.
      supported: { 'dynamic-import': false },
      target: 'node22',
      jsx: 'automatic',
      sourcemap: 'inline',
      sourcefile: filename,
    });
  },
};
