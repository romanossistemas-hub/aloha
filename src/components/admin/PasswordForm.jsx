'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { ErrorNote, Field, Notice } from './ui';

export default function PasswordForm({ onDone, submitLabel = 'Salvar nova senha' }) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (password.length < 8) return setError('Use pelo menos 8 caracteres.');
    if (password !== confirm) return setError('As senhas não conferem.');

    setSaving(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (updateError) return setError(updateError.message);
    setDone(true);
    setPassword('');
    setConfirm('');
    onDone?.();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Nova senha">
        <input type="password" autoComplete="new-password" className="adm-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </Field>
      <Field label="Repita a nova senha">
        <input type="password" autoComplete="new-password" className="adm-input" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
      </Field>
      <ErrorNote>{error}</ErrorNote>
      {done && <Notice>Senha atualizada.</Notice>}
      <button type="submit" className="adm-btn-primary w-full" disabled={saving}>
        {saving ? 'Salvando…' : submitLabel}
      </button>
    </form>
  );
}
