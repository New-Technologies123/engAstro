import { formatProductTitle, productTitles, productCategoryTitles } from './productTitles';
import { ArrowUpRight, CategoryCarouselControls, useCategoryCarousel } from '../../ui/carousel/CategoryCarousel';

import Styles from './accounting.module.scss';
import { BackToTop } from '../../ui/back-to-top/BackToTop';
import { EquipmentCard } from '../../ui/equipment-card/EquipmentCard';

import ervipImage from '../../../images/products/product_2.webp';
import urpdImage from '../../../images/products/urpd.webp';
import psmImage from '../../../images/products/product_2_2.webp';
import kmrImage from '../../../images/products/product_2_3.webp';
import driveImage from '../../../images/products/product_2_4.webp';
import separatorImage from '../../../images/products/product_2_5.webp';

const accessories = [
  {
    id: 'ervip',
    number: '01',
    label: 'Measurement',
    title: formatProductTitle(productTitles.ervip),
    description:
      'Instrument for measuring process fluid flow in a process line.',
    image: ervipImage.src,
    href: '/products/accessories/ervip/',
  },
  {
    id: 'urpd',
    number: '02',
    label: 'Regulation',
    title: formatProductTitle(productTitles.urpd),
    description:
      'Differential pressure regulation within a process system.',
    image: urpdImage.src,
    href: '/products/accessories/urpd/',
  },
  {
    id: 'psm',
    number: '03',
    label: 'Switching',
    title: formatProductTitle(productTitles.psm),
    description:
      'Sequential connection of wells to the metering circuit.',
    image: psmImage.src,
    href: '/products/accessories/psm/',
  },
  {
    id: 'kmr',
    number: '04',
    label: 'Flow control',
    title: formatProductTitle(productTitles.kmr),
    description:
      'Process fluid flow control in a process line.',
    image: kmrImage.src,
    href: '/products/accessories/kmr/',
  },
  {
    id: 'gidroprivod',
    number: '05',
    label: 'Actuation',
    title: formatProductTitle(productTitles.gidroprivod),
    description:
      'Actuation of process equipment mechanisms.',
    image: driveImage.src,
    href: '/products/accessories/gidroprivod/',
  },
  {
    id: 'separation',
    number: '06',
    label: 'Separation',
    title: formatProductTitle(productTitles.separation),
    description:
      'Vessel for separating oil well production fluids.',
    image: separatorImage.src,
    href: '/products/accessories/separation/',
  },
] as const;

export const Accessories = () => {
  const { trackRef, activeIndex, scrollToCard } = useCategoryCarousel(accessories.length);

  return (
    <div className={Styles.page}>
      <main>

        {/* =================================================
            HERO
            ================================================= */}

        <section
          className={Styles.hero}
          aria-labelledby="accessories-title"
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
              <a href="/products/">
                Products
              </a>

              <span aria-hidden="true">
                /
              </span>

              <span aria-current="page">
                Components for automatic group metering units
              </span>
            </nav>

            <h1 id="accessories-title">
              {productCategoryTitles.accessories.title}{' '}
              <em>{productCategoryTitles.accessories.accent}</em>
            </h1>

            <p className={Styles.heroDescription}>
              Components for measurement, regulation, switching and process control in automatic group metering units.
            </p>

            <div className={Styles.heroActions}>
              <a
                className={Styles.primaryButton}
                href="#equipment"
              >
                View components{' '}
                <ArrowUpRight />
              </a>

              <a
                className={Styles.secondaryButton}
                href="/contact/"
              >
                Discuss your requirements{' '}
                <span aria-hidden="true">
                  →
                </span>
              </a>
            </div>

            <div className={Styles.heroFacts}>
              <span>
                <strong>6</strong> product types
              </span>

              <span>
                For new installations and upgrades
              </span>

              <span>
                Manufactured in Ufa
              </span>
            </div>

          </div>
        </section>


        {/* =================================================
            COLLECTION
            ================================================= */}

        <section
          className={Styles.collection}
          id="equipment"
          aria-labelledby="equipment-title"
        >
          <div className={Styles.container}>

            <div className={Styles.sectionHeading}>
              <div>
                <span className={Styles.eyebrow}>
                  01 / Product range
                </span>

                <h2 id="equipment-title">
                  Choose a component
                </h2>
              </div>

              <p>
                Select a product to view specifications and documentation.
              </p>
            </div>


            {/* =================================================
                CAROUSEL
                ================================================= */}

            <div
              ref={trackRef}
              className={Styles.cards}
              role="region"
              aria-label="Components for automatic group metering units"
              tabIndex={0}
            >
              {accessories.map((accessory) => (
                <EquipmentCard
                  key={accessory.id}
                  item={accessory}
                />
              ))}
            </div>

            <CategoryCarouselControls
              labels={accessories.map((item) => item.label)}
              activeIndex={activeIndex}
              onSelect={scrollToCard}
            />

          </div>
        </section>


        {/* =================================================
            DETAILS
            ================================================= */}

        <section
          className={Styles.details}
          aria-labelledby="details-title"
        >
          <div className={Styles.container}>

            <div className={Styles.detailsIntro}>

              <span className={Styles.eyebrow}>
                02 / Applications
              </span>

              <h2 id="details-title">
                Components for metering unit operation
              </h2>

              <p>
                These components are used in new automatic group metering units and for upgrading existing equipment. The selection is tailored to site parameters.
              </p>

            </div>


            <div className={Styles.detailsList}>

              <div>
                <span>01</span>

                <strong>
                  Measurement
                </strong>

                <p>
                  Collecting data on process fluid flow and properties.
                </p>
              </div>


              <div>
                <span>02</span>

                <strong>
                  Regulation
                </strong>

                <p>
                  Controlling differential pressure and flow within the system.
                </p>
              </div>


              <div>
                <span>03</span>

                <strong>
                  Switching
                </strong>

                <p>
                  Connecting wells to the metering circuit.
                </p>
              </div>

            </div>

          </div>
        </section>


        {/* =================================================
            CTA
            ================================================= */}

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
                Need components for your metering unit?
              </h2>

              <p>
                Describe your unit configuration and operating conditions, and we will help you select the components.
              </p>

            </div>


            <a href="/contact/">
              Discuss your configuration{' '}
              <ArrowUpRight />
            </a>

          </div>
        </section>

      </main>

      <BackToTop />
    </div>
  );
};