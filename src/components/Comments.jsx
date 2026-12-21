import React from 'react';
import { InlineForm } from './PageParts';
import { APPROVED_COMMENTS } from '../data/comments';
import { useT } from '../router';

function Stars({ value }) {
  return (
    <span aria-label={`${value} / 5`} className="text-amber-400 tracking-widest">
      {'★'.repeat(value)}<span className="text-slate-300">{'★'.repeat(5 - value)}</span>
    </span>
  );
}

export default function Comments() {
  const t = useT();
  const stars = (n) => `${'★'.repeat(n)}${'☆'.repeat(5 - n)} (${n})`;

  return (
    <section id="comentarios" className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-emerald-600 mb-4">{t('Your voice matters', 'Su opinión importa')}</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">{t('Share your comment', 'Deje su comentario')}</h2>
          <p className="mt-4 text-lg text-slate-600">
            {t('Tell us about your experience with The Golden Years Foundation. Every comment is reviewed by our team before it is published.', 'Cuéntenos su experiencia con The Golden Years Foundation. Cada comentario es revisado por nuestro equipo antes de publicarse.')}
          </p>
        </div>

        {APPROVED_COMMENTS.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-14">
            {APPROVED_COMMENTS.map((c, i) => (
              <figure key={i} className="rounded-3xl border border-slate-200 bg-emerald-50/40 p-6 shadow-sm">
                {c.rating ? <Stars value={c.rating} /> : null}
                <blockquote className="mt-3 text-slate-700 leading-relaxed">“{c.text}”</blockquote>
                <figcaption className="mt-4 text-sm font-bold text-slate-900">
                  {c.name}{c.city ? <span className="font-normal text-slate-500"> · {c.city}</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <div className="mx-auto max-w-3xl">
          <InlineForm
            id="comment-form"
            type="comentario"
            submitLabel={t('Send my comment', 'Enviar mi comentario')}
            successTitle={t('Thank you for your comment!', '¡Gracias por su comentario!')}
            successText={t('Our team will review it. If approved, it will appear on our website.', 'Nuestro equipo lo revisará. Si es aprobado, aparecerá en nuestra página web.')}
            fields={[
              { name: 'name', label: t('Your name (first name and last initial)', 'Su nombre (nombre y inicial del apellido)'), required: true, maxLength: 60 },
              { name: 'city', label: t('City (optional)', 'Ciudad (opcional)'), maxLength: 60 },
              { name: 'rating', label: t('Your rating', 'Su calificación'), type: 'select', required: true, options: [5, 4, 3, 2, 1].map(stars) },
              { name: 'email', label: t('Email (optional, never published)', 'Correo electrónico (opcional, nunca se publica)'), type: 'email', maxLength: 100 },
              { name: 'comment', label: t('Your comment', 'Su comentario'), type: 'textarea', required: true, full: true, maxLength: 600 },
              {
                name: 'consent', type: 'checkbox', required: true,
                label: t(
                  'I agree that my name and comment may be published on the website after review.',
                  'Autorizo que mi nombre y comentario se publiquen en la página web después de ser revisados.'
                ),
              },
            ]}
          />
          <p className="mt-4 text-xs text-center text-slate-500">
            {t('Please do not include phone numbers, addresses or medical information in your comment.', 'Por favor no incluya teléfonos, direcciones ni información médica en su comentario.')}
          </p>
        </div>
      </div>
    </section>
  );
}
