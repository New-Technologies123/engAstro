import { formatProductTitle, productTitles, productCategoryTitles } from './productTitles';
import { ArrowUpRight, CategoryCarouselControls, useCategoryCarousel } from '../../ui/carousel/CategoryCarousel';

import Styles from './accounting.module.scss';
import { BackToTop } from '../../ui/back-to-top/BackToTop';
import { EquipmentCard } from '../../ui/equipment-card/EquipmentCard';

import launchImage from '../../../images/products/product_4.webp';
import blockImage from '../../../images/products/product_4_2.webp';
import cleaningImage from '../../../images/products/product_4_3.webp';
import dosingImage from '../../../images/products/product_4_4.webp';

const systems = [
  {
    id: 'launch',
    number: '01',
    label: 'Pipeline cleaning',
    title:
      formatProductTitle(productTitles.launch),
    description:
      'Launching and receiving pipeline cleaning and inspection tools.',
    image: launchImage.src,
    href: '/products/preparation-systems/launch/',
  },
  {
    id: 'block',
    number: '02',
    label: 'Flow distribution',
    title: formatProductTitle(productTitles.block),
    description:
      'Distributing and controlling process fluid flows at the site.',
    image: blockImage.src,
    href: '/products/preparation-systems/block/',
  },
  {
    id: 'cleaning',
    number: '03',
    label: 'Tubing cleaning',
    title: formatProductTitle(productTitles.cleaning),
    description:
      'Cleaning tubing strings during equipment operation.',
    image: cleaningImage.src,
    href: '/products/preparation-systems/cleaning/',
  },
  {
    id: 'dosing',
    number: '04',
    label: 'Chemical dosing',
    title: formatProductTitle(productTitles.dosing),
    description:
      'Controlled injection of chemicals into the process.',
    image: dosingImage.src,
    href: '/products/preparation-systems/dosing/',
  },
] as const;

export const PreparationSystems = () => {
  const { trackRef, activeIndex, scrollToCard } = useCategoryCarousel(systems.length);

  return (
    <div className={Styles.page}>
      <main>
        <section
          className={Styles.hero}
          aria-labelledby="preparation-title"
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
                Oil, gas and water treatment
              </span>
            </nav>

            <h1 id="preparation-title">
              {productCategoryTitles.preparationSystems.title}{' '}
              <em>{productCategoryTitles.preparationSystems.accent}</em>
            </h1>

            <p className={Styles.heroDescription}>
              Equipment for process piping, cleaning and chemical dosing at oil and gas facilities.
            </p>

            <div className={Styles.heroActions}>
              <a
                className={Styles.primaryButton}
                href="#equipment"
              >
                View equipment{' '}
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
                <strong>4</strong> product categories
              </span>

              <span>
                Cleaning · piping · dosing
              </span>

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
                  Choose a treatment solution
                </h2>
              </div>

              <p>
                Select a product to view its purpose and technical documentation.
              </p>
            </div>

            <div
              ref={trackRef}
              className={`${Styles.cards} ${Styles.cardsFour}`}
              role="region"
              aria-label="Treatment equipment"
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
                02 / Applications
              </span>

              <h2 id="details-title">
                Equipment to suit your process layout
              </h2>

              <p>
                The system configuration is determined by the production task, process fluid and operating conditions at the site.
              </p>
            </div>

            <div className={Styles.detailsList}>
              <div>
                <span>01</span>
                <strong>Cleaning</strong>
                <p>
                  Equipment for pipelines and tubing strings.
                </p>
              </div>

              <div>
                <span>02</span>
                <strong>Distribution</strong>
                <p>
                  Skids for controlling process fluid flows.
                </p>
              </div>

              <div>
                <span>03</span>
                <strong>Chemical dosing</strong>
                <p>
                  Chemical injection into a specified process.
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
                Need treatment equipment?
              </h2>

              <p>
                Describe your process requirements so we can discuss the equipment and configuration.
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