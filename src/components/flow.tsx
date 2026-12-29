import { Fragment } from "react";

export function Flow({ steps, focus }: { steps: string[]; focus: number }) {
  return (
    <div
      role="img"
      aria-label={`Diagram: ${steps.join(", then ")}`}
      className="flex flex-col items-center sm:flex-row"
    >
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && (
            <span className="h-8 w-1 bg-brand sm:h-1 sm:w-auto sm:min-w-[1.5rem] sm:flex-1" />
          )}
          <span
            className={`flex min-h-[5rem] w-full items-center justify-center rounded-lg border-2 px-5 text-center text-lg font-bold sm:w-auto sm:min-w-[10rem] ${
              i === focus
                ? "border-brand bg-brand text-brand-foreground"
                : "border-brand"
            }`}
          >
            {step}
          </span>
        </Fragment>
      ))}
    </div>
  );
}
