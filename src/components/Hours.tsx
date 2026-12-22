import { useEffect, useMemo, useState } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { getOpenStatus } from '../config/cabinet.schema';
import { buildTelUrl, normalizeAlgerianPhone } from '../utils/whatsapp';
import { SectionHeading } from './SectionHeading';
import type { SectionProps } from './types';

export function Hours({ config, copy }: SectionProps) {
  const { identity, contact } = config;
  const text = copy.sections.hours;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const phone = useMemo(() => normalizeAlgerianPhone(contact.rawPhone), [contact.rawPhone]);
  const status = getOpenStatus(contact.workingHours, now);
  const todayKey = status.today?.day;

  return (
    <section id="horaires" aria-labelledby="hours-title">
      <div className="card flex flex-col gap-6 p-6 lg:p-7">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <span className="eyebrow">{text.eyebrow}</span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold ${
                status.open ? 'bg-accent-soft text-accent' : 'bg-bg-alt text-muted-strong'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${status.open ? 'bg-accent' : 'bg-muted'}`}
                aria-hidden="true"
              />
              {status.open ? text.open : text.closed}
            </span>
          </div>
          <SectionHeading id="hours-title" title={text.title} subtitle={text.subtitle} />
        </div>

        <dl className="flex flex-col divide-y divide-border">
          {contact.workingHours.map((slot) => {
            const isToday = slot.day === todayKey;
            return (
              <div
                key={slot.day}
                className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm ${
                  isToday ? 'bg-accent-soft text-text' : 'text-body'
                }`}
              >
                <dt className="flex items-center gap-2 font-medium">
                  {isToday ? <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" /> : null}
                  {copy.days[slot.day]}
                  {isToday ? (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wide text-accent-ink">
                      {text.today}
                    </span>
                  ) : null}
                </dt>
                <dd className={slot.closed ? 'text-muted' : 'font-semibold'} dir="ltr">
                  {slot.closed ? text.closed : `${slot.open} – ${slot.close}`}
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="flex flex-col gap-3 border-t border-border pt-5">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-strong">
                {text.address}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-body">
                <bdi dir="ltr">{identity.address}</bdi>
              </p>
              <a
                href={identity.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                {text.directions}
              </a>
            </div>
          </div>
          {!phone.isMobile ? (
            <a href={buildTelUrl(contact.rawPhone)} className="btn-ghost !min-h-[2.5rem] w-full text-sm">
              <Phone className="h-4 w-4" aria-hidden="true" />
              {text.call} <span dir="ltr">{contact.whatsappDisplay}</span>
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
