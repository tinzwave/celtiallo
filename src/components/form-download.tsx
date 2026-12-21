import { form } from "@/lib/media";

export function FormDownload({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      <a href={form.href} download className="btn btn-primary">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M8 1v9M4 6.5 8 10.5l4-4M1.5 14.5h13" /></svg>
        {form.label}
      </a>
      <span className="text-soft">{form.note}</span>
    </div>
  );
}
