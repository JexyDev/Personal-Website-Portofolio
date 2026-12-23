import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-[1040px] flex-col items-center justify-center px-5 py-28 text-center">
      <p className="font-mono text-xs text-accent">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Alamat yang kamu buka tidak ada. Balik ke beranda atau tekan{' '}
        <kbd className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[11px]">
          Ctrl K
        </kbd>{' '}
        untuk pindah halaman.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex h-9 items-center gap-2 rounded-md bg-accent px-4 text-xs font-medium text-white hover:bg-accent-hover"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Kembali ke beranda
      </Link>
    </div>
  );
}
