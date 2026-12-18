import type { TranslationDictionary } from '../i18n/translations';

interface PortalOverviewProps {
  t: TranslationDictionary;
}

export function PortalOverview({ t }: PortalOverviewProps) {
  return (
    <section
      id="overview"
      className="section-block section-block--bordered"
      aria-labelledby="overview-heading"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="overview-heading" className="section-title">
            {t.overview.heading}
          </h2>
        </div>

        <div className="overview-grid">
          {t.overview.items.map((item) => (
            <div key={item.number} className="overview-item">
              <span className="overview-item__num">{item.number}</span>
              <h3 className="overview-item__title">{item.title}</h3>
              <p className="overview-item__desc">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
