import { useState } from 'react';
import Styles from './products.module.scss';
import { ArrowUpRightIcon } from '../../ui/icon/ArrowUpRightIcon';
import { BigPhoto } from '../../ui/big-photo/BigPhoto';
import { BackToTop } from '../../ui/back-to-top/BackToTop';
import { useCategoryCarousel } from '../../ui/carousel/CategoryCarousel';

type SectionHeading = {
  eyebrow: string;
  title: string;
  description: string;
};

type DetailItem = { title: string; text: string };

type ProductDocument = {
  format: string;
  title: string;
  description: string;
  href: string;
  viewerHref: string;
  fileName: string | true;
  openLabel?: string;
  downloadLabel?: string;
};

export type ProductDetailContent = {
  shortName: string;
  category: { title: string; href: string };
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
  photoLabel: string;
  photoCaption: string;
  primaryLabel: string;
  note: string;
  features: SectionHeading & { items: readonly DetailItem[] };
  principle: SectionHeading & { items: readonly DetailItem[] };
  resources: SectionHeading & {
    href: string;
    documentationTitle: string;
    documents: readonly ProductDocument[];
  };
  related: SectionHeading & {
    ariaLabel: string;
    previousLabel: string;
    nextLabel: string;
    items: readonly { title: string; image: string; alt: string; href: string }[];
  };
  cta: SectionHeading & { href: string; label: string };
};

const SectionTitle = ({ eyebrow, title, description, id }: SectionHeading & { id: string }) => (
  <div className={Styles.sectionHeading}>
    <div>
      <span className={Styles.eyebrow}>{eyebrow}</span>
      <h2 id={id}>{title}</h2>
    </div>
    <p>{description}</p>
  </div>
);

const DocumentCard = ({ document }: { document: ProductDocument }) => (
  <article className={Styles.documentCard}>
    <span className={Styles.documentIcon} aria-hidden="true">{document.format}</span>
    <div className={Styles.documentText}>
      <h3>{document.title}</h3>
      <p>{document.description}</p>
    </div>
    <div className={Styles.documentActions}>
      <a href={document.viewerHref} target="_blank" rel="noopener noreferrer" aria-label={document.openLabel}>
        Open <ArrowUpRightIcon />
      </a>
      <a className={Styles.downloadButton} href={document.href} download={document.fileName} aria-label={document.downloadLabel}>
        Download <span aria-hidden="true">↓</span>
      </a>
    </div>
  </article>
);

export const ProductDetail = ({ product }: { product: ProductDetailContent }) => {
  const [bigPhoto, setBigPhoto] = useState(false);
  const { trackRef, activeIndex, scrollToCard } = useCategoryCarousel(product.related.items.length);

  return (
    <div className={Styles.page}>
      <main>
        <section className={Styles.hero} aria-labelledby="product-title">
          <div className={Styles.container}>
            <nav className={Styles.breadcrumbs} aria-label="Breadcrumbs">
              <a href="/products/">Products</a><span aria-hidden="true">/</span>
              <a href={product.category.href}>{product.category.title}</a><span aria-hidden="true">/</span>
              <span aria-current="page">{product.shortName}</span>
            </nav>
            <div className={Styles.heroGrid}>
              <div className={Styles.heroContent}>
                <span className={Styles.eyebrow}>{product.eyebrow}</span>
                <h1 id="product-title">{product.title} <em>{product.accent}</em></h1>
                <p className={Styles.heroDescription}>{product.description}</p>
                <div className={Styles.heroActions}>
                  <a className={Styles.primaryButton} href="#features">{product.primaryLabel} <ArrowUpRightIcon /></a>
                  <a className={Styles.secondaryButton} href={product.resources.href}>Documentation <span aria-hidden="true">→</span></a>
                </div>
                <div className={Styles.heroNote}><span className={Styles.noteDot} aria-hidden="true" />{product.note}</div>
              </div>
              <div className={Styles.productVisual}>
                <button className={Styles.photoButton} type="button" onClick={() => setBigPhoto(true)} aria-label={product.photoLabel}>
                  <img src={product.image} alt={product.imageAlt} className={Styles.productImage} />
                  <span className={Styles.zoomButton} aria-hidden="true">Enlarge photo <ArrowUpRightIcon /></span>
                </button>
                <span className={Styles.visualCaption}>{product.photoCaption}</span>
              </div>
            </div>
          </div>
        </section>

        <section className={Styles.purpose} id="features" aria-labelledby="features-title">
          <div className={Styles.container}>
            <SectionTitle {...product.features} id="features-title" />
            <div className={Styles.purposeGrid}>
              {product.features.items.map((feature, index) => (
                <article className={Styles.purposeCard} key={feature.title}>
                  <span className={Styles.cardNumber}>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{feature.title}</h3><p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={Styles.principle} aria-labelledby="composition-title">
          <div className={Styles.container}>
            <div className={Styles.principleIntro}>
              <span className={Styles.eyebrow}>{product.principle.eyebrow}</span>
              <h2 id="composition-title">{product.principle.title}</h2>
              <p>{product.principle.description}</p>
            </div>
            <div className={Styles.processList}>
              {product.principle.items.map((part, index) => (
                <div key={part.title}><span>{String(index + 1).padStart(2, '0')}</span><strong>{part.title}</strong><p>{part.text}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className={Styles.resources} aria-labelledby="resources-title">
          <div className={Styles.container}>
            <SectionTitle {...product.resources} id="resources-title" />
            <div className={Styles.documentsGrid}>
              {product.resources.documents.map(document => <DocumentCard document={document} key={document.href} />)}
              <a className={Styles.materialCard} href={product.resources.href}>
                <span className={Styles.materialIcon} aria-hidden="true"><ArrowUpRightIcon /></span>
                <span><strong>{product.resources.documentationTitle}</strong><small>View documents</small></span>
                <span className={Styles.materialArrow} aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className={Styles.relatedSection} aria-labelledby="related-title">
          <div className={Styles.container}>
            <SectionTitle {...product.related} id="related-title" />
            <div className={Styles.relatedTrack} ref={trackRef} role="region" aria-label={product.related.ariaLabel} tabIndex={0}>
              {product.related.items.map(item => (
                <article className={Styles.relatedCard} key={item.href}>
                  <a href={item.href}>
                    <span className={Styles.relatedImage}><img src={item.image} alt={item.alt} loading="lazy" /></span>
                    <span className={Styles.relatedInfo}><strong>{item.title}</strong><span aria-hidden="true"><ArrowUpRightIcon /></span></span>
                  </a>
                </article>
              ))}
            </div>
            {product.related.items.length > 1 && (
              <div className={Styles.relatedControls}>
                <span>Swipe to browse cards</span>
                <div>
                  <span aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(product.related.items.length).padStart(2, '0')}</span>
                  <button type="button" aria-label={product.related.previousLabel} disabled={activeIndex === 0} onClick={() => scrollToCard(activeIndex - 1)}>←</button>
                  <button type="button" aria-label={product.related.nextLabel} disabled={activeIndex === product.related.items.length - 1} onClick={() => scrollToCard(activeIndex + 1)}>→</button>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className={Styles.bottomCta} aria-labelledby="next-title">
          <div className={Styles.container}>
            <div>
              <span className={Styles.eyebrow}>{product.cta.eyebrow}</span>
              <h2 id="next-title">{product.cta.title}</h2>
              <p>{product.cta.description}</p>
            </div>
            <a href={product.cta.href}>{product.cta.label} <ArrowUpRightIcon /></a>
          </div>
        </section>
      </main>
      <BackToTop />
      {bigPhoto && <BigPhoto src={product.image} onClose={() => setBigPhoto(false)} />}
    </div>
  );
};
