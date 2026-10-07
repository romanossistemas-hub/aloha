'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { friendlyError, slugify } from '@/lib/admin/data';
import { WEEKDAYS, formatMoney, splitList, splitParagraphs } from '@/lib/admin/format';
import { useAdmin } from './AdminProvider';
import { Drawer, Empty, ErrorNote, Field, Loading, Notice, PageHeader, Section } from './ui';

const defaultHours = { 0: null, 1: ['09:00', '19:00'], 2: ['09:00', '19:00'], 3: ['09:00', '19:00'], 4: ['09:00', '19:00'], 5: ['09:00', '19:00'], 6: ['09:00', '14:00'] };

const toForm = (row) => ({
  slug: row.slug || '',
  name: row.name || '',
  aliases: (row.aliases || []).join(', '),
  role_pt: row.role_pt || 'Massoterapeuta',
  role_en: row.role_en || 'Massage therapist',
  bio_pt: (row.bio_pt || []).join('\n\n'),
  bio_en: (row.bio_en || []).join('\n\n'),
  techniques_pt: (row.techniques_pt || []).join(', '),
  techniques_en: (row.techniques_en || []).join(', '),
  photo_url: row.photo_url || '',
  work_photo_url: row.work_photo_url || '',
  instagram_url: row.instagram_url || '',
  instagram_handle: row.instagram_handle || '',
  calendar_id: row.calendar_id || '',
  deposit_url: row.deposit_url || '',
  deposit_amount: row.deposit_amount ?? '',
  session_minutes: row.session_minutes || 60,
  working_hours: { ...defaultHours, ...(row.working_hours || {}) },
  active: row.active ?? true,
  sort_order: row.sort_order ?? 0,
});

function PhotoField({ label, value, slug, kind, onChange, disabled }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!slug) return setError('Preencha o endereço da página antes de enviar fotos.');
    if (file.size > 5 * 1024 * 1024) return setError('Use uma imagem de até 5 MB.');

    setError('');
    setUploading(true);
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    const path = `${slug}/${kind}-${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from('terapeutas').upload(path, file, { contentType: file.type, upsert: true });
    setUploading(false);
    if (uploadError) return setError(uploadError.message);
    onChange(supabase.storage.from('terapeutas').getPublicUrl(path).data.publicUrl);
  };

  return (
    <div className="space-y-2">
      <span className="adm-label">{label}</span>
      <div className="flex items-center gap-4">
        <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-areia-200">
          {value && <img src={value} alt="" className="h-full w-full object-cover" />}
        </div>
        <div className="space-y-2 text-sm">
          {!disabled && (
            <label className="adm-btn-ghost cursor-pointer">
              {uploading ? 'Enviando…' : value ? 'Trocar foto' : 'Enviar foto'}
              <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={upload} disabled={uploading} />
            </label>
          )}
          {value && !disabled && (
            <button type="button" className="block text-xs text-pedra-700 underline" onClick={() => onChange('')}>
              Remover
            </button>
          )}
        </div>
      </div>
      {error && <p className="text-xs text-rose-800">{error}</p>}
    </div>
  );
}

function TherapistDrawer({ therapist, onClose, onSaved }) {
  const { isAdmin } = useAdmin();
  const isNew = !therapist.id;
  const [form, setForm] = useState(() => toForm(therapist));
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === 'name' && !slugTouched) next.slug = slugify(value.split(' ')[0]);
      return next;
    });
  };

  const setHours = (day, index, value) =>
    setForm((current) => {
      const hours = { ...current.working_hours };
      if (index === null) hours[day] = value ? ['09:00', '18:00'] : null;
      else hours[day] = hours[day].map((item, position) => (position === index ? value : item));
      return { ...current, working_hours: hours };
    });

  const save = async (event) => {
    event.preventDefault();
    setError('');
    setSaved('');
    const slug = slugify(form.slug);
    if (!form.name.trim() || !slug) return setError('Preencha o nome e o endereço da página.');
    const badDay = Object.entries(form.working_hours).find(([, range]) => range && range[0] >= range[1]);
    if (badDay) return setError(`Em ${WEEKDAYS[badDay[0]]}, o fim do expediente precisa ser depois do início.`);

    const payload = {
      slug,
      name: form.name.trim(),
      aliases: splitList(form.aliases).length ? splitList(form.aliases) : [form.name.trim().split(' ')[0]],
      role_pt: form.role_pt.trim(),
      role_en: form.role_en.trim(),
      bio_pt: splitParagraphs(form.bio_pt),
      bio_en: splitParagraphs(form.bio_en),
      techniques_pt: splitList(form.techniques_pt),
      techniques_en: splitList(form.techniques_en),
      photo_url: form.photo_url || null,
      work_photo_url: form.work_photo_url || null,
      instagram_url: form.instagram_url.trim() || null,
      instagram_handle: form.instagram_handle.trim().replace(/^@?/, '@').replace(/^@$/, '') || null,
      calendar_id: form.calendar_id.trim() || null,
      deposit_url: form.deposit_url.trim() || null,
      deposit_amount: form.deposit_amount === '' ? null : Number(form.deposit_amount),
      session_minutes: Number(form.session_minutes) || 60,
      working_hours: form.working_hours,
      active: form.active,
      sort_order: Number(form.sort_order) || 0,
    };

    setSaving(true);
    const query = isNew ? supabase.from('therapists').insert(payload) : supabase.from('therapists').update(payload).eq('id', therapist.id);
    const { data, error: saveError } = await query.select('*').single();
    setSaving(false);
    if (saveError) return setError(friendlyError(saveError));
    setSaved('Salvo. O perfil público é atualizado no próximo deploy do site; horários e sinal valem na hora.');
    onSaved(data);
  };

  const remove = async () => {
    if (!window.confirm(`Excluir ${therapist.name}? Se houver agendamentos, desative em vez de excluir.`)) return;
    const { error: deleteError } = await supabase.from('therapists').delete().eq('id', therapist.id);
    if (deleteError) return setError(friendlyError(deleteError));
    onSaved(null);
    onClose();
  };

  return (
    <Drawer
      open
      onClose={onClose}
      title={isNew ? 'Novo terapeuta' : therapist.name}
      subtitle={!isNew && `/terapeutas/${therapist.slug}/`}
      footer={
        <>
          {isAdmin && !isNew && (
            <button type="button" className="adm-btn-danger mr-auto" onClick={remove}>
              Excluir
            </button>
          )}
          <button type="button" className="adm-btn-ghost" onClick={onClose}>
            Fechar
          </button>
          {isAdmin && (
            <button type="submit" form="terapeuta" className="adm-btn-primary" disabled={saving}>
              {saving ? 'Salvando…' : 'Salvar'}
            </button>
          )}
        </>
      }
    >
      <form id="terapeuta" onSubmit={save}>
        <fieldset disabled={!isAdmin} className="space-y-10">
          <Section title="Perfil">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nome *">
                <input className="adm-input" value={form.name} onChange={set('name')} required />
              </Field>
              <Field label="Endereço da página *" hint={`Fica em /terapeutas/${slugify(form.slug) || '…'}/`}>
                <input
                  className="adm-input"
                  value={form.slug}
                  onChange={(event) => {
                    setSlugTouched(true);
                    set('slug')(event);
                  }}
                  required
                />
              </Field>
              <Field label="Função (português)">
                <input className="adm-input" value={form.role_pt} onChange={set('role_pt')} />
              </Field>
              <Field label="Função (inglês)">
                <input className="adm-input" value={form.role_en} onChange={set('role_en')} />
              </Field>
              <Field label="Técnicas (português)" hint="Separadas por vírgula." className="sm:col-span-2">
                <input className="adm-input" value={form.techniques_pt} onChange={set('techniques_pt')} placeholder="Shiatsu, Deep Tissue, Thai" />
              </Field>
              <Field label="Técnicas (inglês)" className="sm:col-span-2">
                <input className="adm-input" value={form.techniques_en} onChange={set('techniques_en')} />
              </Field>
              <Field label="Bio (português)" hint="Deixe uma linha em branco entre os parágrafos." className="sm:col-span-2">
                <textarea rows={7} className="adm-input" value={form.bio_pt} onChange={set('bio_pt')} />
              </Field>
              <Field label="Bio (inglês)" hint="Se ficar vazia, a página em inglês mostra a bio em português." className="sm:col-span-2">
                <textarea rows={5} className="adm-input" value={form.bio_en} onChange={set('bio_en')} />
              </Field>
              <Field label="Instagram (link)">
                <input type="url" className="adm-input" value={form.instagram_url} onChange={set('instagram_url')} placeholder="https://instagram.com/…" />
              </Field>
              <Field label="Instagram (@)">
                <input className="adm-input" value={form.instagram_handle} onChange={set('instagram_handle')} placeholder="@usuario" />
              </Field>
              <Field
                label="Outros nomes nas avaliações"
                hint="Grafias usadas nas avaliações do Google, para mostrar os depoimentos certos na página. Separadas por vírgula."
                className="sm:col-span-2"
              >
                <input className="adm-input" value={form.aliases} onChange={set('aliases')} />
              </Field>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <PhotoField
                label="Foto de perfil"
                kind="perfil"
                slug={slugify(form.slug)}
                value={form.photo_url}
                disabled={!isAdmin}
                onChange={(url) => setForm((current) => ({ ...current, photo_url: url }))}
              />
              <PhotoField
                label="Foto atendendo"
                kind="atendimento"
                slug={slugify(form.slug)}
                value={form.work_photo_url}
                disabled={!isAdmin}
                onChange={(url) => setForm((current) => ({ ...current, work_photo_url: url }))}
              />
            </div>
          </Section>

          <Section title="Agenda">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Duração da sessão (min)">
                <input type="number" min="15" max="480" step="15" className="adm-input" value={form.session_minutes} onChange={set('session_minutes')} />
              </Field>
              <Field label="ID da agenda do Google" hint="Opcional. Horários ocupados nessa agenda somem do site.">
                <input className="adm-input" value={form.calendar_id} onChange={set('calendar_id')} placeholder="nome@gmail.com" />
              </Field>
            </div>
            <div className="adm-card divide-y divide-mata-900/5">
              {WEEKDAYS.map((label, day) => {
                const range = form.working_hours[day];
                return (
                  <div key={label} className="flex flex-wrap items-center gap-3 px-4 py-2.5 text-sm">
                    <label className="flex w-32 items-center gap-2">
                      <input type="checkbox" className="h-4 w-4 accent-mata-700" checked={Boolean(range)} onChange={(event) => setHours(day, null, event.target.checked)} />
                      {label}
                    </label>
                    {range ? (
                      <span className="flex items-center gap-2">
                        <input type="time" step="900" className="adm-input w-28" value={range[0]} onChange={(event) => setHours(day, 0, event.target.value)} aria-label={`${label}, início`} />
                        às
                        <input type="time" step="900" className="adm-input w-28" value={range[1]} onChange={(event) => setHours(day, 1, event.target.value)} aria-label={`${label}, fim`} />
                      </span>
                    ) : (
                      <span className="text-pedra-500">Não atende</span>
                    )}
                  </div>
                );
              })}
            </div>
          </Section>

          <Section title="Sinal">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Link de pagamento do sinal" hint="Aparece para o cliente depois de reservar." className="sm:col-span-2">
                <input type="url" className="adm-input" value={form.deposit_url} onChange={set('deposit_url')} placeholder="https://…" />
              </Field>
              <Field label="Valor do sinal (R$)">
                <input type="number" min="0" step="0.01" className="adm-input" value={form.deposit_amount} onChange={set('deposit_amount')} />
              </Field>
            </div>
          </Section>

          <Section title="Exibição">
            <div className="flex flex-wrap items-end gap-6">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="h-4 w-4 accent-mata-700" checked={form.active} onChange={set('active')} />
                Ativo (aparece no site e recebe agendamentos)
              </label>
              <Field label="Ordem no site" className="w-32">
                <input type="number" className="adm-input" value={form.sort_order} onChange={set('sort_order')} />
              </Field>
            </div>
          </Section>
        </fieldset>
        <div className="mt-6 space-y-3">
          <ErrorNote>{error}</ErrorNote>
          <Notice>{saved}</Notice>
        </div>
      </form>
    </Drawer>
  );
}

export default function TherapistsView() {
  const { therapists, therapistsLoaded: loaded, reloadTherapists, isAdmin } = useAdmin();
  const [open, setOpen] = useState(null);

  return (
    <>
      <PageHeader
        title="Terapeutas"
        description="Perfil exibido no site, horários de atendimento e link do sinal."
        actions={
          isAdmin && (
            <button type="button" className="adm-btn-primary" onClick={() => setOpen({})}>
              + Novo terapeuta
            </button>
          )
        }
      />

      {!loaded ? (
        <Loading />
      ) : !therapists.length ? (
        <Empty>Nenhum terapeuta cadastrado. Rode a migração do Supabase para criar Renato e Myrian.</Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {therapists.map((therapist) => (
            <button
              key={therapist.id}
              type="button"
              onClick={() => setOpen(therapist)}
              className="adm-card flex gap-4 p-4 text-left transition-colors hover:border-mata-600/40"
            >
              <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-areia-200">
                {therapist.photo_url && <img src={therapist.photo_url} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 space-y-1 text-sm">
                <p className="font-medium text-mata-900">{therapist.name}</p>
                <p className="text-pedra-700">{therapist.role_pt}</p>
                <p className="text-xs text-pedra-700">
                  {therapist.session_minutes} min · sinal {formatMoney(therapist.deposit_amount)}
                </p>
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                    therapist.active ? 'bg-emerald-100 text-emerald-900' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  {therapist.active ? 'Ativo' : 'Inativo'}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {open && (
        <TherapistDrawer
          key={open.id || 'novo'}
          therapist={open}
          onClose={() => setOpen(null)}
          onSaved={(saved) => {
            reloadTherapists();
            if (saved) setOpen(saved);
          }}
        />
      )}
    </>
  );
}
