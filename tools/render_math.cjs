// Build-time only. Run through build_guide.py with KaTeX 0.16.25 installed.
const katex = require('katex');
const fs = require('node:fs');
const {expressions, macros} = JSON.parse(fs.readFileSync(0, 'utf8'));
if (katex.version !== '0.16.25') throw Error('Expected KaTeX 0.16.25 to match assets/katex');
const results = expressions.map(([tex, displayMode]) => {
  try {
    return katex.renderToString(tex, {
      displayMode, macros: {...macros}, output: 'htmlAndMathml', throwOnError: true, trust: false
    });
  } catch (err) {
    console.error(tex.slice(0, 160), err.message);
    process.exitCode = 1;
    return '';
  }
});
if (!process.exitCode) process.stdout.write(JSON.stringify(results));
