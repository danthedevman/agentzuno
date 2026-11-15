import { A } from '@solidjs/router';

export default function PublicNotFoundPage() {
  return (
    <main class="docs-page login-page">
      <section class="empty-state">
        <h1>Page not found</h1>
        <p>This website provides the AgentZuno homepage and documentation.</p>
        <A href="/">Return home</A>
        {' · '}
        <A href="/docs">Read the Docs</A>
      </section>
    </main>
  );
}
