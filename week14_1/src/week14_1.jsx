import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './week14_1.css';

const serverData = {
  course: 'Web Programming',
  week: '14_1',
  topic: 'Node.js HTTP server',
  routes: ['/', '/time', '/data'],
  student: {
    name: 'Xushnudbek',
    studentId: '202537260',
  },
};

const requestOptions = [
  { method: 'GET', path: '/' },
  { method: 'GET', path: '/time' },
  { method: 'GET', path: '/data' },
  { method: 'GET', path: '/missing' },
  { method: 'POST', path: '/' },
];

function getDemoResponse(method, path) {
  if (method !== 'GET') {
    return {
      status: 405,
      statusText: 'Method Not Allowed',
      headers: { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' },
      body: 'Method Not Allowed',
    };
  }

  if (path === '/') {
    return {
      status: 200,
      statusText: 'OK',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      body: 'Welcome to the Week 14_1 Node.js server.',
    };
  }

  if (path === '/time') {
    return {
      status: 200,
      statusText: 'OK',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ time: new Date().toISOString() }, null, 2),
    };
  }

  if (path === '/data') {
    return {
      status: 200,
      statusText: 'OK',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(serverData, null, 2),
    };
  }

  return {
    status: 404,
    statusText: 'Not Found',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ error: `Route not found: ${path}` }, null, 2),
  };
}

function RequestTester() {
  const [selection, setSelection] = useState('GET /');
  const [response, setResponse] = useState(null);

  function sendRequest() {
    const option = requestOptions.find(({ method, path }) => `${method} ${path}` === selection);
    if (!option) return;
    setResponse({ ...getDemoResponse(option.method, option.path), request: selection });
  }

  return (
    <div className="server-console">
      <div className="request-controls">
        <label htmlFor="server-request">Choose a request</label>
        <select id="server-request" value={selection} onChange={(event) => setSelection(event.target.value)}>
          {requestOptions.map(({ method, path }) => (
            <option key={`${method} ${path}`} value={`${method} ${path}`}>{method} {path}</option>
          ))}
        </select>
        <button type="button" onClick={sendRequest}>Send request <span aria-hidden="true">→</span></button>
      </div>
      {response ? (
        <div className="server-response" aria-live="polite">
          <div className="response-heading">
            <span>{response.request}</span>
            <strong className={response.status >= 400 ? 'response-error' : ''}>
              {response.status} {response.statusText}
            </strong>
          </div>
          <pre><code>{JSON.stringify(response.headers, null, 2)}{"\n\n"}{response.body}</code></pre>
        </div>
      ) : (
        <p className="response-empty" aria-live="polite">Choose a route, then send a request to preview its response.</p>
      )}
      <p className="preview-note">Interactive browser preview. Start the local Node.js server below to make real HTTP requests.</p>
    </div>
  );
}

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="../../index.html" aria-label="Coursework home">XH<span>.</span></a>
        <nav aria-label="Page navigation">
          <a href="#lab">Lab</a>
          <a href="#routes">Try routes</a>
          <a href="#run">Run it</a>
        </nav>
        <a className="header-link" href="../../index.html">Coursework <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main-content">
        <section className="lesson-hero" aria-labelledby="lesson-title">
          <p className="eyebrow">WEEK 14_1 <span>/</span> NODE.JS HTTP SERVER</p>
          <h1 id="lesson-title">A server<br /><em>of your own.</em></h1>
          <p className="lesson-intro">Build a small HTTP server with Node.js built-ins, handle routes and status codes, and return a JSON file.</p>
          <p className="student-byline">Xushnudbek <span>·</span> Student ID 202537260</p>
          <div className="render-flow" aria-label="HTTP request flow">
            <span><b>1</b> Request</span><i>→</i>
            <span><b>2</b> Route</span><i>→</i>
            <span><b>3</b> Response</span>
          </div>
        </section>

        <section className="section resource-section" id="lab" aria-labelledby="lab-title">
          <div className="section-heading">
            <div><p className="eyebrow">THE LAB</p><h2 id="lab-title">From request to response.</h2></div>
            <p className="section-note">Use Node’s built-in <code>http</code> module. No framework required.</p>
          </div>
          <div className="server-steps">
            <article><b>01</b><h3>Create the server</h3><p>Use <code>http.createServer()</code> to receive each request.</p></article>
            <article><b>02</b><h3>Match the route</h3><p>Read the URL pathname and respond to <code>/</code>, <code>/time</code>, and <code>/data</code>.</p></article>
            <article><b>03</b><h3>Send a status</h3><p>Return the right status and content type, including a 404 for unknown paths.</p></article>
            <article><b>04</b><h3>Choose a port</h3><p>Load the port from <code>.env</code> and start listening for requests.</p></article>
          </div>
        </section>

        <section className="section exercise-section" id="routes" aria-labelledby="routes-title">
          <div className="section-heading">
            <div><p className="eyebrow">TRY THE ROUTES</p><h2 id="routes-title">Send a request.</h2></div>
            <p className="section-note">Preview the expected response for each lab route, including the error cases.</p>
          </div>
          <RequestTester />
          <div className="route-list" aria-label="Server route summary">
            <span><code>GET /</code> <b>200</b> Welcome</span>
            <span><code>GET /time</code> <b>200</b> Current time</span>
            <span><code>GET /data</code> <b>200</b> Student data</span>
            <span><code>Unknown route</code> <b>404</b> Not found</span>
          </div>
        </section>

        <section className="section" id="run" aria-labelledby="run-title">
          <div className="section-heading">
            <div><p className="eyebrow">RUN THE REAL SERVER</p><h2 id="run-title">Try it on your computer.</h2></div>
            <p className="section-note">These commands start the runnable server included with your coursework.</p>
          </div>
          <pre className="run-command"><code>cd week14_2
npm install
cp node-lab/.env.example node-lab/.env
npm start</code></pre>
          <p className="server-local-note">Then visit <code>http://localhost:4000/</code>, <code>/time</code>, or <code>/data</code>.</p>
          <a className="source-link" href="../../week14_2/node-lab/server.js">View the Node.js server source <span aria-hidden="true">↗</span></a>
        </section>

        <section className="takeaways" aria-labelledby="takeaway-title">
          <p className="eyebrow">KEY TAKEAWAYS</p>
          <h2 id="takeaway-title">Four things to remember</h2>
          <ol>
            <li><b>01</b><span>Check the method and URL.</span></li>
            <li><b>02</b><span>Send each response only once.</span></li>
            <li><b>03</b><span>Set the right status and content type.</span></li>
            <li><b>04</b><span>Handle file and route errors clearly.</span></li>
            <li><b>05</b><span>Keep the port in your environment.</span></li>
          </ol>
        </section>
      </main>

      <footer className="site-footer">
        <a href="../../index.html">Coursework home <span aria-hidden="true">↑</span></a>
        <a href="../../week14_2/index.html">Week 14_2 · Grade calculator <span aria-hidden="true">↗</span></a>
        <span>Xushnudbek · ID 202537260</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
