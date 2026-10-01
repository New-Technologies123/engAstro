import logoEn from '../../images/logo_fut_en.webp';
import Styles from './footer.module.scss';

const CATALOG_LINKS = [
  { label: 'Products', href: '/products/' },
  { label: 'Services', href: '/services/' },
];

const COMPANY_LINKS = [
  { label: 'About', href: '/about/' },
  { label: 'Documents', href: '/documents/' },
  { label: 'News', href: '/news/' },
  { label: 'Contacts', href: '/contact/' },
];

const DOCUMENT_LINKS = [
  {
    label: 'Personal Data Processing Agreement',
    href: '/file/personal_data.pdf',
  },
  {
    label: 'Privacy Policy',
    href: '/file/privacy_policy.pdf',
  },
];

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={Styles.footer}>
      <div className={Styles.container}>

        <div className={Styles.footerMain}>

          {/* BRAND */}
          <div className={Styles.brandBlock}>
            <a
              href="/home/"
              className={Styles.logo}
              aria-label="New Technologies — home"
            >
              <img
                src={logoEn.src}
                alt="IPP New Technologies"
              />
            </a>

            <p className={Styles.brandText}>
              An engineering and manufacturing company
              developing technology solutions for the oil
              and gas industry.
            </p>

            <div className={Styles.companyMeta}>
              <span>UFA</span>
              <i />
              <span>RUSSIA</span>
              <i />
              <span>EST. 2005</span>
            </div>
          </div>

          {/* CONTACTS */}
          <div className={Styles.contactBlock}>
            <span className={Styles.label}>
              Contacts
            </span>

            <a
              href="tel:+73472939333"
              className={Styles.phone}
            >
              +7 (347) 293-93-33
            </a>

            <a
              href="mailto:nt@tech-new.ru"
              className={Styles.email}
            >
              nt@tech-new.ru
            </a>

            <p className={Styles.address}>
              Ufa, 32/2 Zaki Validi St.
            </p>
          </div>

          {/* NAVIGATION */}
          <nav className={Styles.navigation}>
            <div className={Styles.navColumn}>
              <span className={Styles.label}>
                Catalog
              </span>

              <ul>
                {CATALOG_LINKS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className={Styles.careerGroup}>
                <span className={Styles.label}>
                  Careers
                </span>

                <ul>
                  <li>
                    <a href="/careers/">
                      Open positions
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className={Styles.navColumn}>
              <span className={Styles.label}>
                Company
              </span>

              <ul>
                {COMPANY_LINKS.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* CTA */}
          <div className={Styles.ctaBlock}>
            <span className={Styles.label}>
              Let's work together
            </span>

            <p>
              Let's discuss your equipment,
              project, or specifications.
            </p>

            <a
              href="/contact/"
              className={Styles.ctaLink}
            >
              Contact us
              <span>↗</span>
            </a>
          </div>
        </div>

        {/* DOCUMENTS */}
        <div className={Styles.documents}>
          <span className={Styles.documentsLabel}>
            Legal information
          </span>

          <div className={Styles.documentsList}>
            {DOCUMENT_LINKS.map((document) => (
              <a
                key={document.href}
                href={document.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {document.label}
                <span>↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* BOTTOM */}
        <div className={Styles.footerBottom}>
          <p>
            © {currentYear} "New Technologies" EPE LLC.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};