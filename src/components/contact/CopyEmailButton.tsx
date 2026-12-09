import { profile } from "../../data/content";
import { useCopyToClipboard } from "../../hooks/useCopyToClipboard";
import { useI18n } from "../../i18n/LanguageProvider";
import { Toast } from "../ui/Toast";

export function CopyEmailButton() {
  const { dictionary } = useI18n();
  const { contact } = dictionary;
  const { status, copy } = useCopyToClipboard();

  const toastMessage = status === "copied" ? contact.copied : status === "failed" ? contact.copyFailed : null;

  return (
    <>
      <button
        type="button"
        onClick={() => void copy(profile.email)}
        className="inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-150 hover:border-accent hover:text-accent"
      >
        <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
          {status === "copied" ? <path d="M3 8.5l3 3 7-7" /> : <path d="M5 5V2.5h8.5V11H11M2.5 5H11v8.5H2.5z" />}
        </svg>
        {contact.copyEmail}
      </button>
      <Toast message={toastMessage} tone={status === "failed" ? "error" : "success"} />
    </>
  );
}
