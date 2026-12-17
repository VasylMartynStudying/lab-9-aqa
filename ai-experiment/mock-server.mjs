// Мок The Internet за специфікацією для мутаційної перевірки API-тестів.
// MUTANT=<id> вносить одну навмисну помилку. Запуск: MUTANT=M1 node mock-server.mjs
import http from 'node:http';

const mutant = process.env.MUTANT ?? '';
const CODES = [200, 301, 404, 500];

const server = http.createServer((req, res) => {
  const url = req.url ?? '';
  const m = url.match(/^\/status_codes\/(\d+)$/);
  if (m) {
    let code = Number(m[1]);
    const shown = code;
    if (mutant === 'M1' && code === 301) code = 302;              // інший статус для 301
    if (mutant === 'M2' && code === 404) { res.writeHead(404); res.end('Not here'); return; } // інший текст
    res.writeHead(code, { 'content-type': 'text/html' });
    res.end(`<p>This page returned a ${shown} status code.</p>`);
    return;
  }
  if (url === '/status_codes') {
    const codes = mutant === 'M3' ? CODES.slice(0, 3) : CODES;     // немає посилання на 500
    res.writeHead(200); res.end(codes.map((c) => `<a href="status_codes/${c}">${c}</a>`).join(''));
    return;
  }
  if (url === '/basic_auth') {
    const h = req.headers.authorization ?? '';
    const [login, pass] = h.startsWith('Basic ')
      ? Buffer.from(h.slice(6), 'base64').toString().split(/:(.*)/s) : ['', ''];
    let ok = login === 'admin' && pass === 'admin';
    if (mutant === 'M4') ok = login.toLowerCase() === 'admin' && pass === 'admin';  // логін без урахування регістру
    if (mutant === 'M5') ok = login === 'admin' && (pass === 'admin' || pass === ''); // порожній пароль дозволено
    if (ok) { res.writeHead(200); res.end('Congratulations! You must have the proper credentials.'); return; }
    res.writeHead(401, mutant === 'M6' ? {} : { 'www-authenticate': 'Basic realm="Restricted Area"' });
    res.end('Not authorized');
    return;
  }
  res.writeHead(404); res.end();
});
server.listen(3999, () => console.log('mock on 3999', mutant));
