function HomePageContent() {
  return (
    <main className="relative flex-1 overflow-hidden">
      <section className="mx-auto w-full max-w-4xl px-6 py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-fd-border px-3 py-1 text-xs text-fd-muted-foreground">
          v2 · UI SDK + Liquid Glass
        </span>
        <h1 className="mt-8 text-5xl font-semibold tracking-[-0.04em] text-fd-foreground">
          @xingxingmofashu/ui
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-fd-muted-foreground">
          Liquid Glass components built on UI SDK behaviors for React and Vue.
          Button, Input, Textarea, Field, Checkbox, Switch, Radio, Dialog,
          Alert Dialog, Popover, Tooltip, and Accordion parts are available
          now; more components are being migrated.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="/docs/en/get-started/introduction"
            className="inline-flex h-10 items-center rounded-full border border-fd-border px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-muted"
          >
            Read the docs
          </a>
          <a
            href="/playground/"
            className="inline-flex h-10 items-center rounded-full bg-fd-foreground px-5 text-sm font-medium text-fd-background transition-opacity hover:opacity-90"
          >
            Open React playground
          </a>
          <a
            href="/playground/vue/"
            className="inline-flex h-10 items-center rounded-full border border-fd-border px-5 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-muted"
          >
            Open Vue playground
          </a>
        </div>
      </section>
    </main>
  );
}

export { HomePageContent };
