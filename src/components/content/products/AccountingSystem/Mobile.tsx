import { useEffect, useRef, useState } from "react";
import Styles from "../products.module.scss";
import back from '../../../../images/back.svg'
import product from "../../../../images/products/product_1_2.webp";

import { BigPhoto } from "../../../ui/big-photo/BigPhoto";
import { BackToTop } from "../../../ui/back-to-top/BackToTop";

export const Mobile = () => {
  const [bigPhoto, setBigPhoto] = useState<string | null>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  // URL документа DOCX
  const documentUrl =
    "https://eng.tech-new.ru/survey/agzu_mobile.docx";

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

  /* ---------- 3D TILT ---------- */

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
        <button className={Styles.backButton} onClick={onBack}>
          <img src={back.src} alt=""/>
        </button>

        <section className={Styles.hero}>
          <div className={Styles.heroText}>
            <h1>
              "Sputnik-massomer NT.1" the <span> mobile </span> automated group metering skid 
              
            </h1>

            <p>
              The mobile skid for measuring mass and mass flow rate of the total well fluid and volume flow rate of free petroleum gas after separation.
            </p>

            <div className={Styles.heroButtons}>
              <button
                className={Styles.primaryBtn}
                onClick={() => setBigPhoto(product.src)}
              >
                See images
              </button>

              <button className={Styles.secondaryBtn} onClick={onDoc}>
                Files
              </button>
            </div>
          </div>

          <div className={Styles.heroImageWrap}>
            <div
              className={Styles.imageCard}
              ref={heroImageRef}
              onClick={() => setBigPhoto(product.src)}
            >
              <img src={product.src} alt="АГЗУ мобильная" className={Styles.mainImage} />
              <div className={Styles.imageOverlay}>
                <span className={Styles.zoomText}>
                  Click to enlarge
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}

        <section className={Styles.features}>
          <h2>Special features</h2>

          <div className={Styles.featuresGrid}>
            <div className={Styles.featureCard}>
              <h3>Mobile configuration</h3>
              <p>
                The metering units are mounted on the vehicle body or on the chassis.
              </p>
            </div>

            <div className={Styles.featureCard}>
              <h3>Precise metering</h3>
              <p>
                The unit performs mass and mass flow rate metering of crude oil (net and gross of water).
              </p>
            </div>

            <div className={Styles.featureCard}>
              <h3>Gas metering</h3>
              <p>
                The unit performs volume flow rate metering of free petroleum gas after separation.
              </p>
            </div>

            <div className={Styles.featureCard}>
              <h3>Standard conditions</h3>
              <p>
                The gas parameters are automatically converted to standard conditions.
              </p>
            </div>

            <div className={Styles.featureCard}>
              <h3>Rapid Deployment</h3>
              <p>
                Commissioning without the need for permanent construction or lengthy installation.
              </p>
            </div>

            <div className={Styles.featureCard}>
              <h3>Cost Reduction</h3>
              <p>
                No requirement to build stationary metering facilities.
              </p>
            </div>

          </div>
        </section>

        {/* TECHNOLOGY */}

        <section className={Styles.tech}>
          <div className={Styles.techImage}>
            <img src={product.src} alt="" />
          </div>

          <div className={Styles.techText}>
            <h2>Operating principle</h2>
            <p>
              The operation of the unit is based on the separation of oil and gas mixure, followed 
              by the measurement of the mass and mass flow rate of the total well fluid, as well as 
              the volume of free petroleum gas. The obtained data is used for metering of well production.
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
                  download="agzu_mobile.docx"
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

            <section className={Styles.related}>
              <h1>See also:</h1>
              <div className={Styles.relatedGrid}>
                <a href="/products/accounting-system/stationary/">Stationary automated group metering skid</a>
              </div>
            </section>
          </div>
        </section>

        <BackToTop />

        {bigPhoto && (
          <BigPhoto src={bigPhoto} onClose={() => setBigPhoto(null)} />
        )}
      </div>
    </>
  );
};