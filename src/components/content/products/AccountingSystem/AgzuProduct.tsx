import { useState } from 'react';
import { formatProductTitle, productTitles, relatedProductTitles } from '../productTitles';
import Styles from '../products.module.scss';
import AgzuStyles from './agzu-product.module.scss';
import { ArrowUpRightIcon } from '../../../ui/icon/ArrowUpRightIcon';
import { BigPhoto } from '../../../ui/big-photo/BigPhoto';
import { BackToTop } from '../../../ui/back-to-top/BackToTop';
import stationaryImage from '../../../../images/products/product_1.webp';
import mobileImage from '../../../../images/products/product_1_2.webp';

const configurations = {
  stationary: {
    label: 'Stationary',
    image: stationaryImage,
    description:
      'A stationary unit designed to measure the mass and mass flow rate of total well fluid, as well as the volumetric flow rate of free petroleum gas after separation.',
    features: [
      { title: 'Well fluid metering', text: 'Measurement of the mass and mass flow rate of total well fluid.' },
      { title: 'Oil metering', text: 'Measurement of the mass and mass flow rate of crude oil, excluding water.' },
      { title: 'Gas metering', text: 'Measurement of the volumetric flow rate of free petroleum gas after separation.' },
    ],
    related: 'mobile',
  },
  mobile: {
    label: 'Mobile',
    image: mobileImage,
    description:
      'A mobile unit for measuring the mass and mass flow rate of total well fluid and the volumetric flow rate of free petroleum gas after separation.',
    features: [
      { title: 'Mobile configuration', text: 'The metering units are mounted on the vehicle body or chassis.' },
      { title: 'Oil metering', text: 'Measurement of the mass and mass flow rate of crude oil, including and excluding water.' },
      { title: 'Gas metering', text: 'Measurement of the volumetric flow rate of free petroleum gas after separation.' },
      { title: 'Standard conditions', text: 'Gas parameters are automatically converted to standard conditions.' },
      { title: 'Rapid deployment', text: 'Commissioning without permanent construction or lengthy installation.' },
      { title: 'Cost reduction', text: 'No requirement to build stationary metering facilities.' },
    ],
    related: 'stationary',
  },
} as const;

const process = [
  { title: 'Connection', text: 'The unit receives production from the selected well.' },
  { title: 'Separation', text: 'The liquid and gas phases are separated.' },
  { title: 'Measurement', text: 'Oil and gas parameters are measured for well production accounting.' },
];

export const AgzuProduct = ({ configuration }: { configuration: keyof typeof configurations }) => {
  const [bigPhoto, setBigPhoto] = useState(false);
  const item = configurations[configuration];
  const features: ReadonlyArray<{ title: string; text: string }> = item.features;
  const related = configurations[item.related];
  const fileName = `agzu_${configuration}.docx`;
  const documentHref = `/survey/${fileName}`;
  const documentUrl = `https://eng.tech-new.ru${documentHref}`;
  const viewerUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(documentUrl)}`;

  return (
    <div className={Styles.page}>
      <main>
        <section className={Styles.hero} aria-labelledby="product-title">
          <div className={Styles.container}>
            <nav className={Styles.breadcrumbs} aria-label="Breadcrumbs">
              <a href="/products/">Products</a>
              <span aria-hidden="true">/</span>
              <a href="/products/accounting-system/">Automatic group metering units</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{item.label}</span>
            </nav>
            <div className={Styles.heroGrid}>
              <div className={Styles.heroContent}>
                <span className={Styles.eyebrow}>Automatic group metering unit</span>
                <h1 id="product-title">{productTitles[configuration].title}<em>{productTitles[configuration].accent}</em></h1>
                <p className={Styles.heroDescription}>{item.description}</p>
                <div className={Styles.heroActions}>
                  <a className={Styles.primaryButton} href="#questionnaires">Technical questionnaire <ArrowUpRightIcon /></a>
                  <a className={Styles.secondaryButton} href="/documents/?category=accounting-system">Documentation <span aria-hidden="true">→</span></a>
                </div>
              </div>
              <div className={Styles.productVisual}>
                <button className={Styles.photoButton} type="button" onClick={() => setBigPhoto(true)} aria-label={`Enlarge photo of the ${item.label.toLowerCase()} metering unit`}>
                  <img className={Styles.productImage} src={item.image.src} alt={`${item.label} Sputnik — Massomer NT.1 metering unit`} />
                  <span className={Styles.zoomButton} aria-hidden="true">Enlarge photo <ArrowUpRightIcon /></span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className={Styles.purpose} aria-labelledby="purpose-title">
          <div className={Styles.container}>
            <div className={Styles.sectionHeading}>
              <div>
                <span className={Styles.eyebrow}>01 / Applications</span>
                <h2 id="purpose-title">{item.label} metering unit capabilities</h2>
              </div>
            </div>
            <div className={Styles.purposeGrid}>
              {features.map((feature, index) => (
                <article className={Styles.purposeCard} key={feature.title}>
                  <span className={Styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={Styles.principle} aria-labelledby="principle-title">
          <div className={Styles.container}>
            <div className={Styles.principleIntro}>
              <span className={Styles.eyebrow}>02 / Operating principle</span>
              <h2 id="principle-title">Measuring well production</h2>
              <p>
                The oil and gas mixture is separated before the mass and mass flow rate of
                total well fluid and the volumetric flow rate of free petroleum gas are
                measured. The resulting data is used for well production accounting.
              </p>
            </div>
            <div className={Styles.processList}>
              {process.map((step, index) => (
                <div key={step.title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={Styles.resources} id="questionnaires" aria-labelledby="resources-title">
          <div className={Styles.container}>
            <div className={Styles.sectionHeading}>
              <div>
                <span className={Styles.eyebrow}>03 / Materials</span>
                <h2 id="resources-title">Technical Questionnaire</h2>
              </div>
              <p>Download the questionnaire to specify your technical requirements for the equipment.</p>
            </div>
            <div className={Styles.documentsGrid}>
              <div className={Styles.documentCard}>
                <div className={Styles.documentIcon} aria-hidden="true">DOCX</div>
                <div className={Styles.documentText}>
                  <h3>{item.label} metering unit</h3>
                  <p>Technical questionnaire · DOCX</p>
                </div>
                <div className={Styles.documentActions}>
                  <a href={viewerUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${item.label.toLowerCase()} unit questionnaire in your browser`}>Open <ArrowUpRightIcon /></a>
                  <a className={Styles.downloadButton} href={documentHref} download={fileName} aria-label={`Download the ${item.label.toLowerCase()} unit questionnaire`}>Download <span aria-hidden="true">↓</span></a>
                </div>
              </div>
              <a className={Styles.materialCard} href="/documents/?category=accounting-system">
                <span className={Styles.materialIcon} aria-hidden="true"><ArrowUpRightIcon /></span>
                <span><strong>Metering unit documentation</strong><small>View equipment documents</small></span>
                <span className={Styles.materialArrow} aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className={Styles.relatedSection} aria-labelledby="related-title">
          <div className={Styles.container}>
            <div className={Styles.sectionHeading}>
              <div>
                <span className={Styles.eyebrow}>04 / Other configuration</span>
                <h2 id="related-title">Related products</h2>
              </div>
            </div>
            <div className={AgzuStyles.relatedTrack}>
              <article className={Styles.relatedCard}>
                <a href={`/products/accounting-system/${item.related}/`}>
                  <div className={Styles.relatedImage}>
                    <img src={related.image.src} alt={formatProductTitle(productTitles[item.related])} loading="lazy" />
                  </div>
                  <div className={Styles.relatedInfo}>
                    <strong>{relatedProductTitles[item.related]}</strong>
                    <span aria-hidden="true"><ArrowUpRightIcon /></span>
                  </div>
                </a>
              </article>
            </div>
          </div>
        </section>

        <section className={Styles.bottomCta} aria-labelledby="next-title">
          <div className={Styles.container}>
            <div>
              <span className={Styles.eyebrow}>Equipment selection</span>
              <h2 id="next-title">Need a metering unit for your project?</h2>
              <p>Share your site parameters and we will help you choose a configuration.</p>
            </div>
            <a href="/contact/">Discuss your project <ArrowUpRightIcon /></a>
          </div>
        </section>
      </main>
      <BackToTop />
      {bigPhoto && <BigPhoto src={item.image.src} onClose={() => setBigPhoto(false)} />}
    </div>
  );
};
