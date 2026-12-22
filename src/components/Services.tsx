import { Clock } from 'lucide-react';
import { localizeService } from '../config/cabinet.schema';
import { Icon } from './Icon';
import { SectionHeading } from './SectionHeading';
import type { SectionProps } from './types';

export function Services({ config, copy, lang }: SectionProps) {
  const text = copy.sections.services;

  return (
    <section id="services" aria-labelledby="services-title">
      <div className="flex flex-col gap-2">
        <span className="eyebrow">{text.eyebrow}</span>
        <SectionHeading id="services-title" title={text.title} subtitle={text.subtitle} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {config.services.map((service) => {
          const local = localizeService(service, lang);
          return (
            <article
              key={service.id}
              className="card flex h-full flex-col gap-3 p-5 transition duration-300 ease-editorial hover:-translate-y-0.5 hover:border-accent-border"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="icon-tile">
                  <Icon name={service.icon} className="h-5 w-5" />
                </span>
                {local.duration ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 text-[0.7rem] font-medium text-muted-strong">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {local.duration}
                  </span>
                ) : null}
              </div>
              <h3 className="font-display text-base font-semibold leading-snug text-text">{local.title}</h3>
              <p className="text-sm leading-relaxed text-body">{local.shortDesc}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
