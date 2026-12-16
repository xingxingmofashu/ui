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
  const [demoState, setDemoState] = useState<DemoState | null>(null);
  const [sourceState, setSourceState] = useState<SourceState | null>(null);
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

    return () => {
      active = false;
    };
  }, [name, open]);

  const Demo = demoState?.name === name ? demoState.demo : undefined;
  const demoError = demoState?.name === name ? demoState.error : undefined;
  const source = sourceState?.name === name ? sourceState.source : undefined;
  const sourceError =
    sourceState?.name === name ? sourceState.error : undefined;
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
                <Suspense
                  fallback={
                    <p className="px-4 py-3 text-xs text-fd-muted-foreground">
                      {codeLoadingLabel}
                    </p>
                  }
                >
                  {source !== undefined ? (
                    <DynamicCodeBlock lang="tsx" code={source} />
                  ) : (
                    <p className="px-4 py-3 text-xs text-fd-muted-foreground">
                      {sourceError ? codeErrorLabel : codeLoadingLabel}
                    </p>
                  )}
                </Suspense>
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
