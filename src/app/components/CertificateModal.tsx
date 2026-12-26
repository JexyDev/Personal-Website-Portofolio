import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Copy, X } from 'lucide-react';
import { toast } from 'sonner';
import { useWorkspace } from '../../context/WorkspaceContext.tsx';
import { usePortfolioData } from '../../lib/usePortfolioData.ts';
import { copyToClipboard } from '../../lib/utils.ts';

export default function CertificateModal() {
  const { activeCert: rawCert, closeCert } = useWorkspace();
  const { certificates, ui } = usePortfolioData();
  const activeCert = rawCert
    ? (certificates.find((c) => c.id === rawCert.id) ?? rawCert)
    : null;

  const handleCopyId = async () => {
    if (!activeCert?.credentialId) return;
    const ok = await copyToClipboard(activeCert.credentialId);
    toast[ok ? 'success' : 'error'](
      ok ? ui.certModal.copiedOk : ui.certModal.copiedErr,
    );
  };

  return (
    <AnimatePresence>
      {activeCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closeCert}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title}
            className="w-full max-w-3xl overflow-hidden rounded-xl border border-border-strong bg-panel shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-dim">
                  {activeCert.issuer} · {activeCert.date}
                </p>
                <h2 className="truncate text-base font-semibold text-foreground">
                  {activeCert.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCert}
                aria-label={ui.certModal.closeAria}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-border bg-surface text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-auto bg-surface p-4">
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="mx-auto max-h-[58vh] rounded-md border border-border object-contain"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-muted-foreground">{activeCert.summary}</p>
              <div className="flex shrink-0 items-center gap-2">
                {activeCert.credentialId && (
                  <button
                    type="button"
                    onClick={handleCopyId}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-surface px-3 font-mono text-[11px] text-foreground hover:border-border-strong"
                  >
                    <Copy className="h-3 w-3" />
                    {activeCert.credentialId}
                  </button>
                )}
                {activeCert.verifyUrl && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-medium text-white hover:bg-accent-hover"
                  >
                    {ui.certModal.verify}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
