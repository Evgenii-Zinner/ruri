export type ThemeVariant =
  "default" | "success" | "warning" | "danger" | "info" | "neutral";

export function getVariantClasses(variant: ThemeVariant | string) {
  switch (variant) {
    case "success":
      return {
        hex: "#10b981",
        textClass: "text-[#10b981]",
        baseColorClass: "text-[#10b981] border-[#10b981]",
        bgClass: "bg-[#10b981]/10",
        stripeColor: "rgba(16, 185, 129, 0.15)",
        dropShadow: "drop-shadow(0 0 6px rgba(16,185,129,0.8))",
        badgeClass: "text-[#10b981] border-[#10b981]/30 bg-[#10b981]/10",
      };
    case "warning":
      return {
        hex: "#f59e0b",
        textClass: "text-[#f59e0b]",
        baseColorClass: "text-[#f59e0b] border-[#f59e0b]",
        bgClass: "bg-[#f59e0b]/10",
        stripeColor: "rgba(245, 158, 11, 0.15)",
        dropShadow: "drop-shadow(0 0 6px rgba(245,158,11,0.8))",
        badgeClass: "text-[#f59e0b] border-[#f59e0b]/30 bg-[#f59e0b]/10",
      };
    case "danger":
      return {
        hex: "#f43f5e",
        textClass: "text-[#f43f5e]",
        baseColorClass: "text-[#f43f5e] border-[#f43f5e]",
        bgClass: "bg-[#f43f5e]/10",
        stripeColor: "rgba(244, 63, 94, 0.15)",
        dropShadow: "drop-shadow(0 0 6px rgba(244,63,94,0.8))",
        badgeClass: "text-[#f43f5e] border-[#f43f5e]/30 bg-[#f43f5e]/10",
      };
    case "info":
      return {
        hex: "#00c3ff",
        textClass: "text-[#00c3ff]",
        baseColorClass: "text-[#00c3ff] border-[#00c3ff]",
        bgClass: "bg-[#00c3ff]/10",
        stripeColor: "rgba(0, 195, 255, 0.15)",
        dropShadow: "drop-shadow(0 0 6px rgba(0,195,255,0.8))",
        badgeClass: "text-[#00c3ff] border-[#00c3ff]/30 bg-[#00c3ff]/10",
      };
    case "neutral":
      return {
        hex: "#94a3b8",
        textClass: "text-ruriText/70",
        baseColorClass: "text-ruriText/70 border-ruriText/20",
        bgClass: "bg-ruriText/5",
        stripeColor: "rgba(255, 255, 255, 0.05)",
        dropShadow: "drop-shadow(0 0 6px rgba(255,255,255,0.2))",
        badgeClass: "text-ruriText/70 border-ruriText/20 bg-ruriText/5",
      };
    case "default":
    default:
      return {
        hex: "var(--ruri-primary)",
        textClass: "text-ruriPrimary",
        baseColorClass: "text-ruriPrimary border-ruriPrimary",
        bgClass: "bg-ruriPrimary/10",
        stripeColor: "rgba(var(--ruri-primary-rgb), 0.15)",
        dropShadow: "drop-shadow(0 0 6px rgba(var(--ruri-primary-rgb),0.8))",
        badgeClass: "text-ruriPrimary border-ruriPrimary/30 bg-ruriPrimary/10",
      };
  }
}
