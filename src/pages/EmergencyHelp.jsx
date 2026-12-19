import React from 'react';
import { PageHero, InlineForm } from '../components/PageParts';
import { Link, useSeo, useT } from '../router';
import { ORG } from '../data/site';

export default function EmergencyHelp() {
  const t = useT();
  useSeo({
    path: '/emergency-help',
    title: t('Emergency Help Request | The Golden Years Foundation', 'Solicitud de ayuda de emergencia | The Golden Years Foundation'),
    description: t(
      'Need urgent help in South Florida? Tell us who you are, where you are and what you need. Our team reviews every emergency request and follows up as soon as possible.',
      '¿Necesita ayuda urgente en el sur de la Florida? Díganos quién es, dónde está y qué necesita. Nuestro equipo revisa cada solicitud de emergencia y le da seguimiento lo antes posible.'
    ),
  });

  return (
    <>
      <PageHero
        eyebrow={t('Emergency Help', 'Ayuda de emergencia')}
        title={t('Tell us what you need. We will follow up.', 'Díganos qué necesita. Le daremos seguimiento.')}
        subtitle={t(
          'If you or someone you know is in need of urgent or specific help, fill out this form. Our team reviews every request and contacts you as soon as possible.',
          'Si usted o alguien que conoce necesita ayuda urgente o específica, complete este formulario. Nuestro equipo revisa cada solicitud y se comunica con usted lo antes posible.'
        )}
        image="/images/hygiene.webp"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-6 text-slate-700">
          <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 text-rose-900">
            <p className="font-black text-lg">🚨 {t('Is this a life-threatening emergency?', '¿Es una emergencia que pone en riesgo la vida?')}</p>
            <p className="mt-1">
              {t('Do not use this form. Call', 'No use este formulario. Llame al')}{' '}
              <a href="tel:911" className="underline font-black">911</a> {t('right now.', 'ahora mismo.')}
            </p>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900">{t('How it works', 'Cómo funciona')}</h2>
          <ol className="space-y-3 list-decimal pl-5">
            <li>{t('You fill out the form with your information and the type of help you need.', 'Usted completa el formulario con sus datos y el tipo de ayuda que necesita.')}</li>
            <li>{t('Your request arrives directly at our team’s inbox.', 'Su solicitud llega directamente al correo de nuestro equipo.')}</li>
            <li>{t('We contact you to understand your situation and see how we can help.', 'Nos comunicamos con usted para entender su situación y ver cómo podemos ayudarle.')}</li>
          </ol>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
            <p className="font-bold text-emerald-900">{t('Prefer to talk to someone?', '¿Prefiere hablar con alguien?')}</p>
            <p>
              {t('Call us at', 'Llámenos al')}{' '}
              <a className="underline font-bold" href={ORG.phoneLink}>{ORG.phone}</a> {t('(English & Español).', '(inglés y español).')}
            </p>
            <p className="mt-2">
              {t('Or write to', 'O escríbanos a')}{' '}
              <a className="underline font-bold" href={`mailto:${ORG.email}`}>{ORG.email}</a>
            </p>
          </div>

          <p className="text-sm text-slate-500">
            {t('Not urgent? You can also use our regular', '¿No es urgente? También puede usar nuestra')}{' '}
            <Link to="/request-help" className="underline text-emerald-700">{t('help request form', 'solicitud de ayuda regular')}</Link>.
          </p>
        </div>

        <div className="lg:col-span-3">
          <InlineForm
            id="emergency-help-form"
            type="ayuda_emergencia"
            submitLabel={t('Send my emergency request', 'Enviar mi solicitud de emergencia')}
            successTitle={t('We received your request.', 'Recibimos su solicitud.')}
            successText={t(
              'Our team will review it and contact you as soon as possible. If your situation becomes life-threatening, call 911.',
              'Nuestro equipo la revisará y se comunicará con usted lo antes posible. Si su situación pone en riesgo su vida, llame al 911.'
            )}
            fields={[
              { name: 'firstName', label: t('First name', 'Nombre'), required: true },
              { name: 'lastName', label: t('Last name', 'Apellidos'), required: true },
              { name: 'phone', label: t('Phone number', 'Número de teléfono'), type: 'tel', required: true },
              { name: 'email', label: t('Email (optional)', 'Correo electrónico (opcional)'), type: 'email' },
              { name: 'address', label: t('Street address and apartment', 'Dirección y apartamento'), required: true, full: true },
              { name: 'city', label: t('City', 'Ciudad'), required: true },
              { name: 'zip', label: t('ZIP code', 'Código postal'), required: true },
              {
                name: 'helpType', label: t('Type of help needed', 'Tipo de ayuda que necesita'), type: 'select', required: true, full: true,
                options: [
                  t('Food', 'Alimentos'),
                  t('Hygiene kit', 'Kit de higiene'),
                  t('Financial assistance (phone, FPL, rent, medicines not covered by insurance)', 'Ayuda monetaria (teléfono, luz FPL, renta, medicinas que el seguro no cubre)'),
                  t('Clothing or basic household items', 'Ropa o artículos básicos del hogar'),
                  t('Transportation', 'Transporte'),
                  t('Help with documents or benefits (Medicare, SNAP, Social Security)', 'Ayuda con documentos o beneficios (Medicare, SNAP, Seguro Social)'),
                  t('Someone to talk to / company', 'Alguien con quien hablar / compañía'),
                  t('Special or specific need', 'Necesidad especial o específica'),
                  t('Other', 'Otro'),
                ],
              },
              {
                name: 'urgency', label: t('How urgent is it?', '¿Qué tan urgente es?'), type: 'select', required: true,
                options: [t('Today', 'Hoy'), t('In the next few days', 'En los próximos días'), t('This week', 'Esta semana')],
              },
              {
                name: 'requester', label: t('I am…', 'Yo soy…'), type: 'select', required: true,
                options: [t('The person who needs help', 'La persona que necesita ayuda'), t('Family member', 'Familiar'), t('Caregiver / social worker', 'Cuidador / trabajador social'), t('Neighbor / friend', 'Vecino / amigo')],
              },
              {
                name: 'details', label: t('Describe your situation and any special or specific needs', 'Describa su situación y cualquier necesidad especial o específica'),
                type: 'textarea', required: true, full: true,
              },
              {
                name: 'consent', type: 'checkbox', required: true,
                label: t(
                  'I agree that The Golden Years Foundation may contact me about this request using the information I provided.',
                  'Autorizo a The Golden Years Foundation a contactarme sobre esta solicitud con los datos que proporcioné.'
                ),
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}
