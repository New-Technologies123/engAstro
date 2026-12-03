import { formatProductTitle, productTitles, productCategoryTitles } from './productTitles';
import { ArrowUpRight, CategoryCarouselControls, useCategoryCarousel } from '../../ui/carousel/CategoryCarousel';

import Styles from './accounting.module.scss';
import { BackToTop } from '../../ui/back-to-top/BackToTop';
import { EquipmentCard } from '../../ui/equipment-card/EquipmentCard';

import stationaryImage from '../../../images/products/product_1.webp';
import mobileImage from '../../../images/products/product_1_2.webp';

const models = [
  {
    id: 'stationary',
    number: '01',
    label: 'Stationary configuration',
    title: formatProductTitle(productTitles.stationary),
    description:
      'For continuous operation at well pads and oil production facilities.',
    features: ['Permanent installation', 'Well production metering'],
    image: stationaryImage.src,
    href: '/products/accounting-system/stationary/',
  },
  {
    id: 'mobile',
    number: '02',
    label: 'Mobile configuration',
    title: formatProductTitle(productTitles.mobile),
    description:
      'For temporary deployment and rapid relocation between sites.',
    features: ['Temporary deployment', 'Relocation between sites'],
    image: mobileImage.src,
    href: '/products/accounting-system/mobile/',
  },
] as const;

export const AccountingSystem = () => {
  const { trackRef, activeIndex, scrollToCard } = useCategoryCarousel(models.length);

  return (
    <div className={Styles.page}>
      <main>
        <section
          className={Styles.hero}
          aria-labelledby="agzu-title"
        >
          <div
            className={Styles.heroPattern}
            aria-hidden="true"
          />

          <div className={Styles.container}>
            <nav
              className={Styles.breadcrumbs}
              aria-label="Breadcrumbs"
            >
              <a href="/products/">Products</a>

              <span aria-hidden="true">/</span>

              <span aria-current="page">Automatic group metering unit</span>
            </nav>

            <h1 id="agzu-title">
              {productCategoryTitles.accountingSystem.title}{' '}
              <em>{productCategoryTitles.accountingSystem.accent}</em>
            </h1>

            <p className={Styles.heroDescription}>
              Equipment for measuring oil well production and monitoring process parameters.
            </p>

            <div className={Styles.heroActions}>
              <a
                className={Styles.primaryButton}
                href="#equipment"
              >
                View configurations{' '}
                <ArrowUpRight />
              </a>

              <a
                className={Styles.secondaryButton}
                href="/products/accounting-system/calculator/"
              >
                Calculate cost{' '}
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className={Styles.heroFacts}>
              <span>
                <strong>2</strong> configurations
              </span>

              <span>
                Stationary and mobile
              </span>

              <span>
                Manufactured in Ufa
              </span>
            </div>
          </div>
        </section>

        <section
          className={Styles.collection}
          id="equipment"
          aria-labelledby="equipment-title"
        >
          <div className={Styles.container}>
            <div className={Styles.sectionHeading}>
              <div>
                <span className={Styles.eyebrow}>
                  01 / Equipment
                </span>

                <h2 id="equipment-title">
                  Choose a metering unit configuration
                </h2>
              </div>

              <p>
                Select a model to view specifications, photos and documentation.
              </p>
            </div>

            <div
              ref={trackRef}
              className={`${Styles.cards} ${Styles.cardsTwo}`}
              role="region"
              aria-label="Metering unit configurations"
              tabIndex={0}
            >
              {models.map((model) => (
                <EquipmentCard
                  key={model.id}
                  item={model}
                />
              ))}
            </div>

            <CategoryCarouselControls
              labels={models.map((item) => item.label)}
              activeIndex={activeIndex}
              onSelect={scrollToCard}
            />
          </div>
        </section>

        <section
          className={Styles.details}
          aria-labelledby="details-title"
        >
          <div className={Styles.container}>
            <div className={Styles.detailsIntro}>
              <span className={Styles.eyebrow}>
                02 / Purpose
              </span>

              <h2 id="details-title">
                Well production measurement and metering
              </h2>

              <p>
                The unit measures the mass and mass flow rate of well fluids. The configuration is selected to suit operating conditions and site requirements.
              </p>
            </div>

            <div className={Styles.detailsList}>
              <div>
                <span>01</span>
                <strong>Measurement</strong>
                <p>
                  Collecting data on the mass and flow rate of well fluids.
                </p>
              </div>

              <div>
                <span>02</span>
                <strong>Monitoring</strong>
                <p>
                  Collecting process parameters during unit operation.
                </p>
              </div>

              <div>
                <span>03</span>
                <strong>Data transmission</strong>
                <p>
                  Preparing measurement data for production accounting and analysis.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          className={Styles.contactCta}
          aria-labelledby="contact-title"
        >
          <div className={Styles.container}>
            <div>
              <span className={Styles.eyebrow}>
                Configuration for your site
              </span>

              <h2 id="contact-title">
                Need a metering unit configuration for your project?
              </h2>

              <p>
                Share your site parameters and our specialists will help you choose a configuration.
              </p>
            </div>

            <a href="/products/accounting-system/calculator/">
              Calculate cost{' '}
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <BackToTop />
    </div>
  );
};