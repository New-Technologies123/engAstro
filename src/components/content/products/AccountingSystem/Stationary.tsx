import { useEffect, useRef, useState } from "react";
import Styles from "../products.module.scss";
import back from "../../../../images/back.svg";
import product_1 from "../../../../images/products/product_1.webp";

import { BigPhoto } from "../../../ui/big-photo/BigPhoto";
import { BackToTop } from "../../../ui/back-to-top/BackToTop";

export const Stationary = () => {
  const [bigPhoto, setBigPhoto] = useState<string | null>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  // URL документа DOCX
  const documentUrl =
    "https://eng.tech-new.ru/survey/agzu_stationary.docx";

  // URL для просмотра документа в браузере
  const officeViewerUrl = `https://view.officeapps.live.com/op/view.aspx?src=${encodeURIComponent(
    documentUrl
  )}`;

  const onBack = () => {
    window.location.href = "/products/accounting-system";
  };

  const onDoc = () => {
    window.location.href = "/documents/?type=accountingSystem";
  };

  /* 3D TILT */

  useEffect(() => {
    const el = heroImageRef.current;
    if (!el) return;

    const move = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = -(y - centerY) / 20;
      const rotateY = (x - centerX) / 20;

      el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const leave = () => {
      el.style.transform = "rotateX(0) rotateY(0)";
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);

    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <>
      <div className={Styles.page}>
        <button
          className={Styles.backButton}
          onClick={onBack}
          aria-label="Back to products"
        >
          <img src={back.src} alt="Back" />
        </button>

        {/* HERO */}

        <section className={Styles.hero}>
          <div className={Styles.heroText}>
            <h1>
              Sputnik Mass Meter NT.1
              <span> Stationary Version </span>
            </h1>

            <p>
              A stationary unit designed to measure the mass and mass flow
              rate of total well fluid, as well as the volumetric flow rate
              of free petroleum gas after separation.
            </p>

            <div className={Styles.heroButtons}>
              <button
                className={Styles.primaryBtn}
                onClick={() => setBigPhoto(product_1.src)}
              >
                View Images
              </button>

              <button
                className={Styles.secondaryBtn}
                onClick={onDoc}
              >
                Documents
              </button>
            </div>
          </div>

          <div className={Styles.heroImageWrap}>
            <div
              className={Styles.imageCard}
              ref={heroImageRef}
              onClick={() => setBigPhoto(product_1.src)}
            >
              <img
                src={product_1.src}
                alt="Stationary automated group metering unit"
                className={Styles.mainImage}
              />

              <div className={Styles.imageOverlay}>
                <span className={Styles.zoomText}>
                  Click to enlarge
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* APPLICATIONS */}

        <section className={Styles.features}>
          <h2>Applications</h2>

          <div className={Styles.featuresGrid}>
            <div className={Styles.featureCard}>
              <p>
                Measurement of the mass and mass flow rate of total well fluid.
              </p>
            </div>

            <div className={Styles.featureCard}>
              <p>
                Measurement of the mass and mass flow rate of crude oil,
                excluding water.
              </p>
            </div>

            <div className={Styles.featureCard}>
              <p>
                Measurement of the volumetric flow rate of free petroleum gas
                after separation.
              </p>
            </div>
          </div>
        </section>

        {/* OPERATING PRINCIPLE */}

        <section className={Styles.tech}>
          <div className={Styles.techImage}>
            <img
              src={product_1.src}
              alt="Stationary automated group metering unit"
            />
          </div>

          <div className={Styles.techText}>
            <h2>Operating Principle</h2>

            <p>
              The unit operates by separating the oil and gas mixture,
              followed by measuring the mass and mass flow rate of total
              well fluid, as well as the volumetric flow rate of free
              petroleum gas. The resulting data is used to account for
              well production.
            </p>

            {/* TECHNICAL QUESTIONNAIRE */}

            <div className={Styles.questionnaireBlock}>
              <div className={Styles.questionnaireHeader}>
                <div>
                  <h3>Technical Questionnaire</h3>

                  <p className={Styles.questionnaireDesc}>
                    Download the questionnaire to specify your technical
                    requirements for the equipment.
                  </p>
                </div>
              </div>

              <div className={Styles.questionnaireActions}>
                {/* OPEN DOCUMENT IN BROWSER */}

                <a
                  href={officeViewerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={Styles.viewBtn}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>

                  Open
                </a>

                {/* DOWNLOAD DOCX FILE */}

                <a
                  href={documentUrl}
                  download="agzu_stationary.docx"
                  className={Styles.downloadBtn}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>

                  Download
                </a>
              </div>
            </div>

            {/* RELATED PRODUCTS */}

            <section className={Styles.related}>
              <h2>Related Products</h2>

              <div className={Styles.relatedGrid}>
                <a href="/products/accounting-system/mobile/">
                  Mobile Automated Group Metering Unit
                </a>
              </div>
            </section>
          </div>
        </section>

        <BackToTop />

        {/* IMAGE PREVIEW */}

        {bigPhoto && (
          <BigPhoto
            src={bigPhoto}
            onClose={() => setBigPhoto(null)}
          />
        )}
      </div>
    </>
  );
};