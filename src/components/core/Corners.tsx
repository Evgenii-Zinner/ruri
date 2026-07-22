export interface CornersProps {
  variant: "panel" | "button";
  class?: string;
}

export function Corners({ variant, class: className = "" }: CornersProps) {
  const baseClass =
    variant === "panel" ? "ruri-panel-corner" : "ruri-btn-corner";

  return (
    <>
      <span
        class={`${baseClass} tl ${className}`.trim()}
        aria-hidden="true"
      ></span>
      <span
        class={`${baseClass} tr ${className}`.trim()}
        aria-hidden="true"
      ></span>
      <span
        class={`${baseClass} bl ${className}`.trim()}
        aria-hidden="true"
      ></span>
      <span
        class={`${baseClass} br ${className}`.trim()}
        aria-hidden="true"
      ></span>
    </>
  );
}
