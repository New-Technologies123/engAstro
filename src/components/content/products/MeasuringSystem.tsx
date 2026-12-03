import { formatProductTitle, productTitles, productCategoryTitles } from './productTitles';
import { ArrowUpRight, CategoryCarouselControls, useCategoryCarousel } from '../../ui/carousel/CategoryCarousel';

import Styles from './accounting.module.scss';
import { BackToTop } from '../../ui/back-to-top/BackToTop';
import { EquipmentCard } from '../../ui/equipment-card/EquipmentCard';

import oilImage from '../../../images/products/product_3.webp';
import gasImage from '../../../images/products/product_3_1.webp';
import waterImage from '../../../images/products/product_3_2.webp';

const systems = [
  {
    id: 'oil',
    number: '01',
    label: 'Oil',
    title: formatProductTitle(productTitles.oil),
    description:
      'Measuring oil quantity and quality during receipt and delivery.',
    image: oilImage.src,
    href: '/products/measuring-system/oil/',
  },
  {
    id: 'gas',
    number: '02',
    label: 'Gas',
    title: formatProductTitle(productTitles.gas),
    description:
      'Automated gas quantity measurement and transmission of monitoring data.',
    image: gasImage.src,
    href: '/products/measuring-system/gas/',
  },
  {
    id: 'water',
    number: '03',
    label: 'Water',
    title: formatProductTitle(productTitles.water),
    description:
      'Monitoring the quantity of produced and treated water in a process system.',
    image: waterImage.src,
    href: '/products/measuring-system/water/',
  },
] as const;

export const MeasuringSystem = () => {
  const { trackRef, activeIndex, scrollToCard } = useCategoryCarousel(systems.length);

  return (
    <div className={Styles.page}>
      <main>
        <section
          className={Styles.hero}
          aria-labelledby="measuring-title"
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

              <span aria-current="page">
                Metering systems
              </span>
            </nav>

            <h1 id="measuring-title">
              {productCategoryTitles.measuringSystem.title}{' '}
              <em>{productCategoryTitles.measuringSystem.accent}</em>
            </h1>

            <p className={Styles.heroDescription}>
              Equipment for measuring production quantities and transmitting data to process monitoring systems.
            </p>

            <div className={Styles.heroActions}>
              <a
                className={Styles.primaryButton}
                href="#equipment"
              >
                View systems{' '}
                <ArrowUpRight />
              </a>

              <a
                className={Styles.secondaryButton}
                href="/contact/"
              >
                Discuss your requirements{' '}
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className={Styles.heroFacts}>
              <span>
                <strong>3</strong> system types
              </span>

              <span>Oil · gas · water</span>

              <span>Manufactured in Ufa</span>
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
                  Choose a metering system
                </h2>
              </div>

              <p>
                Each product page includes its purpose, specifications and documentation.
              </p>
            </div>

            <div
              ref={trackRef}
              className={Styles.cards}
              role="region"
              aria-label="Metering systems"
              tabIndex={0}
            >
              {systems.map((system) => (
                <EquipmentCard
                  key={system.id}
                  item={system}
                />
              ))}
            </div>

            <CategoryCarouselControls
              labels={systems.map((item) => item.label)}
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
                Data for metering and monitoring
              </h2>

              <p>
                The metering system configuration is selected to suit the process fluid, process layout and site requirements.
              </p>
            </div>

            <div className={Styles.detailsList}>
              <div>
                <span>01</span>
                <strong>Measurement</strong>
                <p>
                  Collecting data on the quantity of oil, gas or water.
                </p>
              </div>

              <div>
                <span>02</span>
                <strong>Monitoring</strong>
                <p>
                  Monitoring parameters during the process.
                </p>
              </div>

              <div>
                <span>03</span>
                <strong>Data transmission</strong>
                <p>
                  Using measurement results in metering and analysis systems.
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
                Need a metering system for your project?
              </h2>

              <p>
                Tell us about the process fluid and metering requirements so we can discuss the configuration.
              </p>
            </div>

            <a href="/contact/">
              Discuss your project{' '}
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <BackToTop />
    </div>
  );
};