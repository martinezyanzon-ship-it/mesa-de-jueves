import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function BackButton({ href, label = 'Volver' }) {
  return (
    <Link
      href={href}
      className="text-sm text-stone-600 hover:text-[#7A1F1F] inline-flex items-center gap-1 transition"
    >
      <ChevronLeft size={16} /> {label}
    </Link>
  );
}
