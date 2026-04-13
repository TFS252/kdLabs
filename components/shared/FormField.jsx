"use client";

// All styling via CSS variables from @theme — no hardcoded hex.
const inputBase = [
  "w-full px-3.5 py-2.5",
  "bg-(--color-bg-input)",
  "border border-(--color-border-default)",
  "rounded-xl",
  "text-(--color-text-primary) text-sm font-sora",
  "outline-none",
  "transition-all duration-150",
  "placeholder:text-(--color-text-muted)",
  "focus:border-(--color-primary) focus:ring-2 focus:ring-(--color-primary)/20",
].join(" ");

export default function FormField({
  label,
  required,
  error,
  type = "text",
  options = [],
  rows = 4,
  hint,
  className = "",
  ...props
}) {
  const errorCls = error
    ? "border-(--color-danger) ring-2 ring-(--color-danger)/20"
    : "";
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-[11px] font-bold uppercase tracking-wider text-(--color-text-muted)">
          {label}{" "}
          {required && <span className="text-(--color-primary)">*</span>}
        </label>
      )}

      {type === "select" ? (
        <select
          className={`${inputBase} ${errorCls} cursor-pointer`}
          {...props}
        >
          {options.map((o) => (
            <option
              key={o.value}
              value={o.value}
              className="bg-(--color-bg-elevated)"
            >
              {o.label}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          className={`${inputBase} ${errorCls} resize-y`}
          rows={rows}
          {...props}
        />
      ) : type === "file" ? (
        <input
          type="file"
          className="text-sm text-(--color-text-secondary) cursor-pointer py-2 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-(--color-primary)/20 file:text-(--color-primary) hover:file:bg-(--color-primary)/30"
          {...props}
        />
      ) : (
        <input type={type} className={`${inputBase} ${errorCls}`} {...props} />
      )}

      {error && <span className="text-xs text-(--color-danger)">{error}</span>}
      {hint && !error && (
        <span className="text-xs text-(--color-text-muted)">{hint}</span>
      )}
    </div>
  );
}
