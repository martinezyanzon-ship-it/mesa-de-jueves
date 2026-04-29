'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { loginAction } from '@/lib/actions';
import Header from '@/components/Header';
import { Wine } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-[#7A1F1F] text-[#F5EFE0] py-4 rounded-xl font-medium hover:bg-[#5e1717] disabled:opacity-40 transition"
    >
      {pending ? 'Entrando…' : 'Entrar'}
    </button>
  );
}

export default function LoginPage() {
  const [state, formAction] = useFormState(loginAction, { error: null });

  return (
    <>
      <Header />
      <main className="max-w-md mx-auto px-4 sm:px-6 pt-12 pb-20">
        <div className="text-center mb-10">
          <div className="w-12 h-12 rounded-full bg-[#7A1F1F] flex items-center justify-center text-[#F5EFE0] mx-auto mb-4">
            <Wine size={20} />
          </div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-stone-500 mb-2">
            Sala de redacción
          </div>
          <h1 className="font-display text-3xl tracking-tight">
            Acceso de críticos
          </h1>
          <p className="text-stone-600 mt-2 font-display italic">
            Sólo para los paladares oficiales.
          </p>
        </div>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-stone-600 mb-2">
              Clave compartida
            </label>
            <input
              name="password"
              type="password"
              autoFocus
              required
              className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 focus:border-[#7A1F1F] outline-none"
            />
          </div>
          {state?.error && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {state.error}
            </p>
          )}
          <SubmitButton />
        </form>
      </main>
    </>
  );
}
