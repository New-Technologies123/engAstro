import { ArrowRight, ArrowUpRight, Factory, FileText, Mail, MapPin, Phone } from 'lucide-react';
import Styles from './contact.module.scss';
import { BackToTop } from '../../ui/back-to-top/BackToTop';

const officeMapUrl = 'https://2gis.ru/ufa/firm/70000001088836817/55.935872%2C54.720355?m=55.935872%2C54.720355%2F16';
const productionMapUrl = 'https://2gis.ru/ufa/search/%D1%83%D0%BB.%20%D0%91%D0%BB%D0%B0%D0%B3%D0%BE%D0%B2%D0%B0%D1%80%D1%81%D0%BA%D0%B0%D1%8F%2016%2F2';

const methods = [
  { label: 'Call us', value: '+7 (347) 293-93-33', href: 'tel:+73472939333', icon: Phone },
  { label: 'Email us', value: 'nt@tech-new.ru', href: 'mailto:nt@tech-new.ru', icon: Mail },
];

const locations = [
  { label: 'Office', address: '32/2 Zaki Validi Street, Ufa, Republic of Bashkortostan, 450076, Russia', href: officeMapUrl, icon: MapPin },
  { label: 'Production facility', address: '16/2 Blagovarskaya Street, Ufa, Republic of Bashkortostan, 450019, Russia', href: productionMapUrl, icon: Factory },
];

export const Contact = () => (
  <>
    <div className={Styles.page}>
      <div className={Styles.container}>
        <header className={Styles.hero}>
          <div className={Styles.heroContent}>
            <span className={Styles.heroEyebrow}>Contacts · New Technologies</span>
            <h1>Have a project in mind?<br /><span>Let’s discuss it.</span></h1>
            <p>Tell us about your project. We’ll help you find the right solution and answer your questions about our equipment and services.</p>
            <div className={Styles.heroActions}>
              <a className={Styles.heroActionPrimary} href="tel:+73472939333"><Phone size={18} aria-hidden="true" /> Call us <ArrowUpRight size={18} aria-hidden="true" /></a>
              <a className={Styles.heroActionSecondary} href="mailto:nt@tech-new.ru"><Mail size={18} aria-hidden="true" /><span className={Styles.actionTextDesktop}>Send an email</span><span className={Styles.actionTextMobile}>Email us</span><ArrowUpRight size={18} aria-hidden="true" /></a>
            </div>
          </div>
        </header>

        <div className={Styles.mainGrid}>
          <div className={Styles.infoColumn}>
            <section className={Styles.section} aria-labelledby="contact-methods-heading">
              <div className={Styles.sectionHeading}><div><span className={Styles.sectionEyebrow}>Get in touch</span><h2 id="contact-methods-heading">Choose how to reach us</h2></div><p>Contact us by phone or email to discuss your needs.</p></div>
              <div className={Styles.methodGrid}>
                {methods.map(({ label, value, href, icon: Icon }) => (
                  <a className={Styles.methodCard} href={href} key={href}>
                    <span className={Styles.methodIcon}><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                    <span className={Styles.methodLabel}>{label}</span><strong>{value}</strong>
                    <ArrowUpRight className={Styles.methodArrow} size={20} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>

            <section className={Styles.section} aria-labelledby="locations-heading">
              <div className={Styles.sectionHeading}><div><span className={Styles.sectionEyebrow}>Where to find us</span><h2 id="locations-heading">Our locations</h2></div></div>
              <div className={Styles.locationList}>
                {locations.map(({ label, address, href, icon: Icon }) => (
                  <article className={Styles.locationCard} key={label}>
                    <span className={Styles.locationIcon}><Icon size={23} strokeWidth={1.8} aria-hidden="true" /></span>
                    <div><h3>{label}</h3><p>{address}</p><a href={href} target="_blank" rel="noopener noreferrer">Open in 2GIS <ArrowUpRight size={16} aria-hidden="true" /></a></div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <section className={Styles.mapSection} aria-labelledby="map-heading">
            <div className={Styles.mapHeading}>
              <div><span className={Styles.sectionEyebrow}>On the map</span><h2 id="map-heading">Ufa office</h2><p>32/2 Zaki Validi Street</p></div>
              <a href={officeMapUrl} target="_blank" rel="noopener noreferrer" aria-label="View our office in 2GIS"><ArrowUpRight size={22} aria-hidden="true" /></a>
            </div>
            <div className={Styles.mapFrame}>
              <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3Af1bd327c32b7c5c037613d0c1228b955362997bce9338237e5b612e6449e8c86&source=constructor" title="New Technologies LLC office map" loading="lazy" allowFullScreen />
            </div>
            <a className={Styles.mapFooter} href={officeMapUrl} target="_blank" rel="noopener noreferrer">View our office address in 2GIS <ArrowRight size={18} aria-hidden="true" /></a>
          </section>
        </div>

        <section className={Styles.legal} aria-labelledby="legal-heading">
          <div className={Styles.legalHeading}><span className={Styles.legalIcon}><FileText size={22} strokeWidth={1.8} aria-hidden="true" /></span><div><span className={Styles.sectionEyebrow}>Company information</span><h2 id="legal-heading">Company details</h2></div></div>
          <dl className={Styles.legalGrid}>
            <div><dt>Registered address</dt><dd>32/2 Zaki Validi Street, Ufa, Republic of Bashkortostan, 450076, Russia</dd></div>
            <div><dt>Taxpayer Identification Number (INN)</dt><dd>0274106520</dd></div>
            <div><dt>Primary State Registration Number (OGRN)</dt><dd>1050204014651</dd></div>
          </dl>
        </section>
      </div>
    </div>
    <BackToTop />
  </>
);
