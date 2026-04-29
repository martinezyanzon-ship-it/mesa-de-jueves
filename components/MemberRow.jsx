'use client';
import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { Check } from 'lucide-react';
import { updateMemberAction } from '@/lib/actions';

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-[#7A1F1F] text-[#F5EFE0] p-2.5 rounded-lg disabled:opacity-40 hover:bg-[#5e1717] transition"
      title="Guardar"
    >
      <Check size={16} />
    </button>
  );
}

export default function MemberRow({ member }) {
  const [name, setName] = useState(member.name);
  const dirty = name.trim() !== member.name;

  return (
    <form
      action={updateMemberAction}
      className="bg-white border border-stone-200 rounded-xl p-3 flex items-center gap-3"
    >
      <input type="hidden" name="id" value={member.id} />
      <div className="w-10 h-10 rounded-full bg-[#7A1F1F]/10 text-[#7A1F1F] flex items-center justify-center font-display text-lg flex-shrink-0">
        {member.letter}
      </div>
      <input
        name="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 bg-transparent outline-none font-display text-lg min-w-0"
      />
      {dirty && <SaveButton />}
    </form>
  );
}
