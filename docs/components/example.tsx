"use client";

import { useI18n } from "fumadocs-ui/contexts/i18n";
import { ChevronDown } from "lucide-react";
import {
  Suspense,
  lazy,
  useEffect,
  useId,
  useState,
  type ComponentType,
} from "react";

import { DemoStage } from "@/components/demo-stage";
import {
  loadExampleDemo,
  loadExampleSource,
  loadVueExampleSource,
  type ExampleName,
} from "@/components/examples/registry";

const DynamicCodeBlock = lazy(async () => {
  const module = await import("fumadocs-ui/components/dynamic-codeblock");

  return { default: module.DynamicCodeBlock };
});

type DemoState = {
  name: string;
  demo?: ComponentType;
  error?: string;
};

type SourceState = {
  name: string;
  source?: string;
  error?: string;
};

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

export function Example({
  name,
  showCode = true,
}: {
  name: ExampleName;
  showCode?: boolean;
}) {
  const { locale } = useI18n();
  const isZh = locale === "zh";
  const [open, setOpen] = useState(false);
  const [codeTab, setCodeTab] = useState<"react" | "vue">("react");
  const [demoState, setDemoState] = useState<DemoState | null>(null);
  const [sourceState, setSourceState] = useState<SourceState | null>(null);
  const [vueSourceState, setVueSourceState] = useState<SourceState | null>(
    null,
  );
  const codeId = useId();

  useEffect(() => {
    let active = true;

    loadExampleDemo(name).then(
      (demo) => {
        if (active) {
          setDemoState({ name, demo });
        }
      },
      (error: unknown) => {
        if (active) {
          setDemoState({ name, error: errorMessage(error) });
        }
      },
    );

    return () => {
      active = false;
    };
  }, [name]);

  useEffect(() => {
    if (!open) {
      return;
    }

    let active = true;

    loadExampleSource(name).then(
      (source) => {
        if (active) {
          setSourceState({ name, source });
        }
      },
      (error: unknown) => {
        if (active) {
          setSourceState({ name, error: errorMessage(error) });
        }
      },
    );

    loadVueExampleSource(name).then(
      (source) => {
        if (active) {
          setVueSourceState({ name, source });
        }
      },
      (error: unknown) => {
        if (active) {
          setVueSourceState({ name, error: errorMessage(error) });
        }
      },
    );

    return () => {
      active = false;
    };
  }, [name, open]);

  const Demo = demoState?.name === name ? demoState.demo : undefined;
  const demoError = demoState?.name === name ? demoState.error : undefined;
  const source = sourceState?.name === name ? sourceState.source : undefined;
  const sourceError =
    sourceState?.name === name ? sourceState.error : undefined;
  const vueSource =
    vueSourceState?.name === name ? vueSourceState.source : undefined;
  const vueSourceError =
    vueSourceState?.name === name ? vueSourceState.error : undefined;
  const activeSource = codeTab === "react" ? source : vueSource;
  const activeSourceError =
    codeTab === "react" ? sourceError : vueSourceError;
  const loadingLabel = isZh ? "正在加载示例…" : "Loading example…";
  const codeLoadingLabel = isZh ? "正在加载代码…" : "Loading code…";
  const codeErrorLabel = isZh ? "无法加载代码。" : "Unable to load code.";

  return (
    <DemoStage
      footer={
        showCode && Demo ? (
          <div>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={codeId}
              className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-xs font-medium text-fd-muted-foreground transition-colors hover:text-fd-foreground"
            >
              <span>
                {open
                  ? isZh
                    ? "收起代码"
                    : "Hide code"
                  : isZh
                    ? "查看代码"
                    : "View code"}
              </span>
              <ChevronDown
                className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
              />
            </button>
            <div id={codeId} hidden={!open}>
              {open ? (
                <div>
                  <div className="flex gap-1 border-b border-fd-border px-4 py-2">
                    {(["react", "vue"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        aria-pressed={codeTab === tab}
                        onClick={() => setCodeTab(tab)}
                        className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                          codeTab === tab
                            ? "bg-fd-muted text-fd-foreground"
                            : "text-fd-muted-foreground hover:text-fd-foreground"
                        }`}
                      >
                        {tab === "react" ? "React" : "Vue"}
                      </button>
                    ))}
                  </div>
                  <Suspense
                    fallback={
                      <p className="px-4 py-3 text-xs text-fd-muted-foreground">
                        {codeLoadingLabel}
                      </p>
                    }
                  >
                    {activeSource !== undefined ? (
                      <DynamicCodeBlock
                        lang={codeTab === "vue" ? "vue" : "tsx"}
                        code={activeSource}
                      />
                    ) : (
                      <p className="px-4 py-3 text-xs text-fd-muted-foreground">
                        {activeSourceError ? codeErrorLabel : codeLoadingLabel}
                      </p>
                    )}
                  </Suspense>
                </div>
              ) : null}
            </div>
          </div>
        ) : undefined
      }
    >
      {Demo ? (
        <Demo />
      ) : (
        <p
          role={demoError ? "alert" : undefined}
          className="text-sm text-fd-muted-foreground"
        >
          {demoError ?? loadingLabel}
        </p>
      )}
    </DemoStage>
  );
}
