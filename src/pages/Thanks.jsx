import React, { useEffect } from 'react';
import { PageHero } from '../components/PageParts';
import { Link, useSeo, useT } from '../router';
import { ORG } from '../data/site';

// Thank-you page shown after a donation. Square's payment link is set to redirect here
// (Square dashboard -> payment link -> "after payment, redirect to") so Google Analytics / Google Ads
// can count a completed donation by the URL https://thegoldenyearsfoundation.com/gracias
export default function Thanks() {
  const t = useT();
  useSeo({
    path: '/gracias',
    title: t('Thank you for your donation | The Golden Years Foundation', 'Gracias por su donación | The Golden Years Foundation'),
    description: t('Thank you for supporting seniors in Miami-Dade.', 'Gracias por apoyar a los adultos mayores de Miami-Dade.'),
  });

  useEffect(() => {
    // Keep this page out of Google search results.
    const robots = document.querySelector('meta[name="robots"]');
    if (robots) robots.setAttribute('content', 'noindex, follow');
    // Tell Google Analytics a donation was completed (the page view itself is also tracked automatically).
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'donation_complete', { event_category: 'donation', event_label: 'square_checkout' });
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow={t('Donation received', 'Donación recibida')}
        title={t('Thank you! Your gift changes a senior’s day.', '¡Gracias! Su donación cambia el día de un adulto mayor.')}
        subtitle={t(
          'Your generosity helps us bring food, care and company to seniors in Miami-Dade, FL.',
          'Su generosidad nos ayuda a llevar alimentos, cuidado y compañía a los adultos mayores de Miami-Dade, FL.'
        )}
        image="/images/entregas/hero-entrega-comunidad.webp"
      />

      <section className="mx-auto max-w-3xl px-4 py-16 text-center space-y-8">
        <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-8">
          <div className="text-5xl mb-3">💚</div>
          <h2 className="text-2xl font-extrabold text-emerald-900 mb-2">{t('Your donation was completed', 'Su donación fue completada')}</h2>
          <p className="text-emerald-900/80">
            {t(
              'You will receive a receipt by email from our payment provider. Keep it for your tax records.',
              'Recibirá un recibo por correo electrónico de nuestro proveedor de pagos. Guárdelo para sus registros fiscales.'
            )}
          </p>
        </div>

        <p className="text-slate-700 text-lg">
          {ORG.name} {t(`is a ${ORG.legalStatus}`, 'es una organización sin fines de lucro 501(c)(3)')}. EIN: <strong>{ORG.ein}</strong>.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/" className="rounded-xl px-6 py-3 font-black text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:brightness-110">
            {t('Back to home', 'Volver al inicio')}
          </Link>
          <Link to="/volunteer" className="rounded-xl px-6 py-3 font-bold text-emerald-700 border border-emerald-200 hover:bg-emerald-50">
            {t('Become a volunteer', 'Hágase voluntario')}
          </Link>
          <Link to="/programs" className="rounded-xl px-6 py-3 font-bold text-emerald-700 border border-emerald-200 hover:bg-emerald-50">
            {t('See our programs', 'Vea nuestros programas')}
          </Link>
        </div>
      </section>
    </>
  );
}
