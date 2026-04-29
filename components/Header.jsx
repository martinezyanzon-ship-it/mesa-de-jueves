import Link from 'next/link';
import { Wine } from 'lucide-react';

export default function Header({ admin = false }) {
  return (
    <header className="border-b border-stone-300/60 bg-[#F5EFE0]/90 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#7A1F1F] flex items-center justify-center text-[#F5EFE0]">
            <Wine size={18} />
          </div>
          <div>
            <div className="font-display text-xl leading-none tracking-tight">
              Mesa de Jueves
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-stone-500 mt-0.5">
              San Juan · Crítica gastronómica
            </div>
          </div>
        </Link>
        {admin && (
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1F1F] bg-[#7A1F1F]/10 px-2.5 py-1 rounded-full font-medium">
            Sala de redacción
          </span>
        )}
      </div>
    </header>
  );
}
