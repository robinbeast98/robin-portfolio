import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import { profile } from '@/data/profile';

/** Pre-rendered pages of the resume PDF (regenerate with pdftoppm when the PDF changes). */
const PAGES = ['/resume/page-1.webp'];
const EVENT = 'open-resume';

export const openResume = () => window.dispatchEvent(new Event(EVENT));

/**
 * In-site resume preview. Any link marked `data-resume` opens here instead of a new tab;
 * cmd/ctrl/shift/middle-click still opens the PDF in a new tab as usual.
 */
export function ResumeViewer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[data-resume]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener(EVENT, show);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener(EVENT, show); document.removeEventListener('click', onClick); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-stretch justify-center bg-ink/60 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            role="dialog" aria-modal="true" aria-label={`${profile.name} resume`}
            className="flex w-full max-w-4xl flex-col overflow-hidden bg-paper sm:max-h-full sm:rounded-3xl sm:border sm:border-line sm:shadow-2xl"
            style={{ paddingTop: 'var(--safe-top)', paddingBottom: 'var(--safe-bottom)' }}
            initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="label">Resume</p>
                <p className="truncate font-serif text-xl">{profile.name}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-ghost !px-3 !py-2 text-sm" aria-label="Open in a new tab">
                  <ExternalLink className="h-4 w-4" /><span className="hidden sm:inline">Open in new tab</span>
                </a>
                <a href={profile.resume} download="Robin_Bisht_Resume.pdf" className="btn-ink !px-3 !py-2 text-sm" aria-label="Download PDF">
                  <Download className="h-4 w-4" /><span className="hidden sm:inline">Download</span>
                </a>
                <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-line hover:border-ink" aria-label="Close">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>
            <div className="flex-1 overflow-y-auto overscroll-contain bg-line/40 p-3 sm:p-6">
              {PAGES.map((src, i) => (
                <img key={src} src={src} alt={`${profile.name} resume, page ${i + 1}`} className="mx-auto mb-4 w-full max-w-[820px] rounded-lg bg-white shadow-md last:mb-0" />
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
