import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './week14_1.css';

const JSON_PLACEHOLDER = 'https://jsonplaceholder.typicode.com';

function FetchOutput({ children, className = '', ...props }) {
  return <div {...props} className={`fetch-output ${className}`}>{children}</div>;
}

function UserEffectDemo() {
  const [userId, setUserId] = useState('1');
  const [state, setState] = useState({ status: 'loading', user: null, error: '' });

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      setState({ status: 'loading', user: null, error: '' });
      try {
        const response = await fetch(`${JSON_PLACEHOLDER}/users/${userId}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const user = await response.json();
        setState({ status: 'success', user, error: '' });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setState({ status: 'error', user: null, error: error.message });
        }
      }
    }

    loadUser();
    return () => controller.abort();
  }, [userId]);

  return (
    <div className="exercise-demo">
      <label className="user-picker" htmlFor="user-id">
        User
        <select id="user-id" value={userId} onChange={(event) => setUserId(event.target.value)}>
          {[1, 2, 3, 4, 5].map((id) => <option key={id} value={id}>{id}</option>)}
        </select>
      </label>
      <FetchOutput aria-live="polite">
        {state.status === 'loading' && <p>Loading user…</p>}
        {state.status === 'error' && <p className="fetch-error" role="alert">{state.error}</p>}
        {state.user && (
          <>
            <p><strong>{state.user.name}</strong></p>
            <p>{state.user.email}</p>
            <p className="fetch-meta">Request for user {userId} · canceled if the selection changes</p>
          </>
        )}
      </FetchOutput>
    </div>
  );
}

function FirstPostDemo() {
  const [retry, setRetry] = useState(0);
  const [state, setState] = useState({ status: 'loading', post: null, error: '' });

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      setState({ status: 'loading', post: null, error: '' });
      try {
        const response = await fetch(`${JSON_PLACEHOLDER}/posts/1`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const post = await response.json();
        setState({ status: 'success', post, error: '' });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setState({ status: 'error', post: null, error: error.message });
        }
      }
    }

    loadPost();
    return () => controller.abort();
  }, [retry]);

  return (
    <FetchOutput aria-live="polite">
      {state.status === 'loading' && <p>Loading post…</p>}
      {state.status === 'error' && <p className="fetch-error" role="alert">{state.error}</p>}
      {state.post && (
        <>
          <p><strong>{state.post.title}</strong></p>
          <p>{state.post.body}</p>
        </>
      )}
      <button type="button" onClick={() => setRetry((count) => count + 1)} disabled={state.status === 'loading'}>
        Try again
      </button>
    </FetchOutput>
  );
}

function JsonMethodsDemo() {
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  async function compareMethods() {
    const text = '{"week":14,"topic":"fetch"}';
    const response = new Response(text, {
      headers: { 'Content-Type': 'application/json' },
    });
    setError('');
    try {
      const parsedString = JSON.parse(text);
      const parsedResponse = await response.json();
      setResult(JSON.stringify({ JSON_parse: parsedString, response_json: parsedResponse }, null, 2));
    } catch (caughtError) {
      setResult('');
      setError(caughtError.message);
    }
  }

  return (
    <FetchOutput aria-live="polite">
      <p><code>JSON.parse(text)</code> is synchronous; <code>response.json()</code> returns a Promise and consumes the body.</p>
      <button type="button" onClick={compareMethods}>Compare both methods</button>
      {error && <p className="fetch-error" role="alert">{error}</p>}
      {result && <pre>{result}</pre>}
    </FetchOutput>
  );
}

function ResponseCheckDemo() {
  const [kind, setKind] = useState('html');
  const [message, setMessage] = useState('Choose a response to inspect.');

  async function inspectResponse() {
    const isHtml = kind === 'html';
    const response = new Response(
      isHtml ? '<h1>Not JSON</h1>' : '{"ok":true,"source":"demo"}',
      {
        status: 200,
        headers: { 'Content-Type': isHtml ? 'text/html; charset=utf-8' : 'application/json' },
      },
    );

    if (!response.ok) {
      setMessage(`HTTP error: ${response.status}`);
      return;
    }
    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.includes('application/json')) {
      setMessage(`HTTP ${response.status} is not enough: received ${contentType}.`);
      return;
    }

    try {
      setMessage(JSON.stringify(await response.json(), null, 2));
    } catch (error) {
      setMessage(`Could not read JSON: ${error.message}`);
    }
  }

  return (
    <FetchOutput aria-live="polite">
      <label className="user-picker" htmlFor="response-kind">
        Response
        <select id="response-kind" value={kind} onChange={(event) => setKind(event.target.value)}>
          <option value="html">HTTP 200 · HTML</option>
          <option value="json">HTTP 200 · JSON</option>
        </select>
      </label>
      <button type="button" onClick={inspectResponse}>Check before parsing</button>
      <pre>{message}</pre>
    </FetchOutput>
  );
}

function Exercise({ number, title, description, code, children }) {
  return (
    <article className="exercise-card">
      <div className="exercise-heading">
        <span className="exercise-number">{number}</span>
        <div>
          <p className="exercise-origin">WEEK 14_1 · FETCHING DATA</p>
          <h3>{title}</h3>
        </div>
      </div>
      <p className="exercise-description">{description}</p>
      {children}
      <details className="code-disclosure">
        <summary>View the pattern</summary>
        <pre><code>{code}</code></pre>
      </details>
    </article>
  );
}

function App() {
  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="../../index.html" aria-label="Coursework home">XH<span>.</span></a>
        <nav aria-label="Page navigation">
          <a href="#exercises">Exercises</a>
          <a href="#takeaways">Takeaways</a>
          <a href="../week14_2/index.html">Week 14_2</a>
        </nav>
        <a className="header-link" href="../../index.html">Coursework <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main-content">
        <section className="lesson-hero" aria-labelledby="lesson-title">
          <p className="eyebrow">WEEK 14_1 <span>/</span> REACT DATA FETCHING</p>
          <h1 id="lesson-title">Fetch data.<br /><em>Handle it well.</em></h1>
          <p className="lesson-intro">
            Practice asynchronous effects, loading and error states, JSON parsing, and checking
            responses before you trust their contents.
          </p>
          <p className="student-byline">Xushnudbek <span>·</span> Student ID 202537260</p>
          <div className="render-flow" aria-label="Safe data fetching flow">
            <span><b>1</b> Request</span><i>→</i>
            <span><b>2</b> Check</span><i>→</i>
            <span><b>3</b> Parse</span>
          </div>
        </section>

        <section className="section exercise-section" id="exercises" aria-labelledby="exercise-title">
          <div className="section-heading">
            <div><p className="eyebrow">PRACTICE</p><h2 id="exercise-title">Four fetch exercises.</h2></div>
            <p className="section-note">The API examples use JSONPlaceholder. Try the controls and open each pattern.</p>
          </div>
          <div className="exercise-grid">
            <Exercise
              number="E1"
              title="Why useEffect can't be async"
              description="Keep the effect callback synchronous, run async work inside it, and cancel stale requests during cleanup."
              code={`useEffect(() => {
  const controller = new AbortController();
  async function load() {
    const response = await fetch(url, { signal: controller.signal });
    setData(await response.json());
  }
  load();
  return () => controller.abort();
}, [url]);`}
            >
              <UserEffectDemo />
            </Exercise>
            <Exercise
              number="E2"
              title="Fetch the first post"
              description="Load one record on mount and represent loading, success, and failure as distinct UI states."
              code={`useEffect(() => {
  async function loadPost() {
    const response = await fetch('/posts/1');
    if (!response.ok) throw new Error('Request failed');
    setPost(await response.json());
  }
  loadPost();
}, []);`}
            >
              <FirstPostDemo />
            </Exercise>
            <Exercise
              number="E3"
              title="JSON.parse vs response.json()"
              description="Compare parsing an existing string synchronously with reading a response body asynchronously."
              code={`const object = JSON.parse(text); // synchronous
const data = await response.json(); // Promise
// A response body can only be consumed once.`}
            >
              <JsonMethodsDemo />
            </Exercise>
            <Exercise
              number="E4"
              title="Check status and content type"
              description="HTTP 200 does not guarantee a JSON response. Check response.ok and the Content-Type header before parsing."
              code={`if (!response.ok) throw new Error('HTTP error');
const type = response.headers.get('content-type') || '';
if (!type.includes('application/json')) {
  throw new Error('Expected JSON');
}
const data = await response.json();`}
            >
              <ResponseCheckDemo />
            </Exercise>
          </div>
        </section>

        <section className="takeaways" id="takeaways" aria-labelledby="takeaway-title">
          <p className="eyebrow">KEY TAKEAWAYS</p>
          <h2 id="takeaway-title">Request, check, parse.</h2>
          <ol>
            <li><b>01</b><span>Keep effect callbacks synchronous.</span></li>
            <li><b>02</b><span>Abort requests when dependencies change.</span></li>
            <li><b>03</b><span>Show loading, success, and error states.</span></li>
            <li><b>04</b><span>Parse response bodies only once.</span></li>
            <li><b>05</b><span>Check status and content type first.</span></li>
          </ol>
        </section>
      </main>

      <footer className="site-footer">
        <a href="../../index.html">Coursework home <span aria-hidden="true">↑</span></a>
        <a href="../week14_2/index.html">Week 14_2 · Node.js <span aria-hidden="true">↗</span></a>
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
