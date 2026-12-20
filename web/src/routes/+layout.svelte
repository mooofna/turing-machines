<script lang="ts">
  import '../app.css';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import ThemeToggle from '#lib/components/ThemeToggle.svelte';
  import { chapterByRoute } from '#lib/content/chapters.ts';

  let { children } = $props();

  const SITE = 'Turing machines';
  // Absolute addresses for link previews (Open Graph), which crawlers need in full.
  const ORIGIN = 'https://mooofna.github.io';
  const OG_IMAGE = `${ORIGIN}/turing-machines/og.png`;
  const DESCRIPTION =
    'Turing machines from Turing’s definition of 1936 to the open problems of the busy beaver function, simulated in the browser with Rust and WebAssembly.';

  // Titles of the pages that are not chapters. A page can override its title and description by
  // returning `title` and `description` from its load function.
  const TITLES: Record<string, string> = {
    '/playground': 'Playground',
    '/gallery': 'Gallery',
    '/about': 'About'
  };

  const chapter = $derived(chapterByRoute(page.route.id));
  const title = $derived.by(() => {
    const own = (page.data as { title?: string }).title;
    const name = own ?? chapter?.title ?? TITLES[page.route.id ?? ''];
    return name ? `${name} | ${SITE}` : SITE;
  });
  const description = $derived(
    (page.data as { description?: string }).description ?? chapter?.summary ?? DESCRIPTION
  );

  const links = [
    { href: `${resolve('/')}#chapters`, label: 'Chapters', chapters: true, route: '' },
    { href: resolve('/playground'), label: 'Playground', chapters: false, route: '/playground' },
    { href: resolve('/gallery'), label: 'Gallery', chapters: false, route: '/gallery' },
    { href: resolve('/about'), label: 'About', chapters: false, route: '/about' }
  ];

  function current(link: (typeof links)[number]): 'page' | 'true' | undefined {
    if (link.chapters) return chapter ? 'true' : undefined;
    return page.route.id === link.route ? 'page' : undefined;
  }
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta name="author" content="Maurice Heide" />
  <link rel="canonical" href={`${ORIGIN}${page.url.pathname}`} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={`${ORIGIN}${page.url.pathname}`} />
  <meta property="og:image" content={OG_IMAGE} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="675" />
  <meta
    property="og:image:alt"
    content="The start page of the site, with the five-state busy beaver champion drawn as a space-time diagram"
  />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
  <meta name="theme-color" content="#0e0e0e" media="(prefers-color-scheme: dark)" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header">
  <div class="bar">
    <div class="brand-group">
      <a class="wordmark" href="https://mooofna.github.io/">Maurice Heide</a>
      <span class="sep" aria-hidden="true">/</span>
      <a class="name" href={resolve('/')} aria-current={page.route.id === '/' ? 'page' : undefined}
        >Turing machines</a
      >
    </div>
    <nav aria-label="Main">
      <ul>
        {#each links as link (link.label)}
          <li>
            <a href={link.href} aria-current={current(link)}>{link.label}</a>
          </li>
        {/each}
        <li>
          <a href="https://github.com/mooofna/turing-machines">Code</a>
        </li>
        <li>
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  </div>
</header>

<main id="main" tabindex="-1">
  {@render children()}
</main>

<footer class="site-footer">
  <div class="page row">
    <p class="label who">
      Turing machines
      <br />
      <span class="muted">Maurice Heide, 2026</span>
    </p>
    <div class="content">
      <ul class="links">
        <li><a href="https://mooofna.github.io/">Homepage</a></li>
        <li><a href="https://github.com/mooofna/turing-machines">Code on GitHub</a></li>
        <li><a href={resolve('/about')}>About and citation</a></li>
      </ul>
      <p class="note muted">
        The machines on this site run in your browser, in a Rust engine compiled to WebAssembly. The
        site sets no cookies and makes no requests to other servers. Code licensed under MIT or
        Apache-2.0.
      </p>
    </div>
  </div>
</footer>

<style>
  .site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: var(--bg);
    border-bottom: 1px solid var(--rule);
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    min-height: var(--header-height, 54px);
    padding-inline: var(--header-gutter, clamp(1rem, 2.5vw, 1.75rem));
  }

  .brand-group {
    display: flex;
    align-items: baseline;
    gap: 0.65rem;
    min-width: 0;
  }

  .wordmark {
    font-family: var(--font-sans);
    font-size: 0.84375rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    text-decoration: none;
    white-space: nowrap;
    transition: color 160ms ease;
    view-transition-name: site-wordmark;
  }

  .wordmark:hover {
    color: var(--text);
  }

  .sep {
    color: var(--rule-hover);
    font-size: var(--header-link-size, 0.90625rem);
    user-select: none;
  }

  .name {
    font-family: var(--font-serif);
    font-size: 1.06rem;
    font-weight: 500;
    color: var(--text);
    text-decoration: none;
    white-space: nowrap;
    letter-spacing: -0.01em;
  }

  .name:hover {
    color: var(--accent);
  }

  ul {
    display: flex;
    align-items: center;
    gap: var(--header-nav-gap, clamp(0.9rem, 0.55rem + 1.2vw, 1.65rem));
    margin: 0;
    padding: 0;
    list-style: none;
  }

  nav a {
    font-family: var(--font-sans);
    font-size: var(--header-link-size, 0.90625rem);
    font-weight: 400;
    letter-spacing: -0.01em;
    color: var(--fg-secondary);
    text-decoration: none;
    padding-block: 0.25rem;
    white-space: nowrap;
    transition: color 160ms ease;
  }

  nav a:hover {
    color: var(--text);
    text-decoration-line: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.22em;
    text-decoration-color: color-mix(in srgb, var(--accent) 55%, transparent);
  }

  nav a[aria-current] {
    color: var(--text);
    text-decoration-line: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.22em;
    text-decoration-color: var(--accent);
  }

  /* Narrow viewports: brand on line 1, navigation scrolling cleanly on line 2. */
  @media (max-width: 47.99rem) {
    .bar {
      flex-wrap: wrap;
      padding-block: 0.45rem;
      gap: 0.3rem 1rem;
    }

    nav {
      width: 100%;
      overflow-x: auto;
      scrollbar-width: none;
    }
  }

  main:focus {
    outline: none;
  }

  .site-footer {
    margin-top: var(--space-5);
    border-top: 1px solid var(--rule-strong);
    padding-block: var(--space-3) var(--space-5);
    font-size: var(--text-sm);
  }

  .who {
    margin: 0 0 var(--space-2);
    font-weight: 650;
  }

  .who span {
    font-weight: 400;
  }

  .note {
    max-width: var(--measure);
    margin-top: var(--space-2);
  }
</style>
