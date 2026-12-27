// Bundle the same files that Pages serves into a single offline copy.
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const music = fs.readFileSync(path.join(__dirname, 'music/Starling.mp3')).toString('base64');
const scripts = [];
const html = read('index.html')
  .replace('src="music/Starling.mp3"', 'src="data:audio/mpeg;base64,' + music + '"')
  .replace(/<script defer src="([^"]+)"><\/script>/g, (_, file) => {
    scripts.push(read(file));
    return '';
  });
if (!scripts.length) throw new Error('Missing animation scripts');
const bundle = '<script>\n(() => {\n' + scripts.join('\n') + '\n})();\n</script>\n';
fs.writeFileSync('The Starling Line.html', html.replace('</body>', () => bundle + '</body>'));
