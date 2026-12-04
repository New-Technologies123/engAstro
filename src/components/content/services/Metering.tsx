import { useState } from 'react'
import { motion } from 'framer-motion'

import Styles from './service.module.scss'
import { ServiceBreadcrumbs } from './ServiceBreadcrumbs'
import { CategoryCarousel } from '../../ui/carousel/CategoryCarousel'
import { ArrowUpRightIcon } from '../../ui/icon/ArrowUpRightIcon'

import serves_3 from '../../../images/services/serves_3.webp'

import { BigPhoto } from '../../ui/big-photo/BigPhoto'
import { BackToTop } from '../../ui/back-to-top/BackToTop'

const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
}

/*
 * Остальные сервисные услуги.
 *
 * Текущая страница:
 * /services/metering/
 */
const RELATED_ITEMS = [
  {
    number: '01',
    title: 'AGZU maintenance, overhaul and modernization',
    text: 'Equipment maintenance, repair and modernization to restore and maintain performance.',
    href: '/services/repair/',
  },
  {
    number: '02',
    title: 'UOK-NKT maintenance',
    text: 'Comprehensive maintenance of the UOK-NKT tubing cleaning unit, including checks of its main assemblies and systems.',
    href: '/services/service/',
  },
  {
    number: '03',
    title: 'Well dewaxing',
    text: 'Removal of paraffin deposits to restore normal well operation.',
    href: '/services/dewaxing/',
  },
]

const PREPARATION_ITEMS = [
  'Delivery of the mobile metering unit to the work site',
  'Checking equipment completeness and readiness',
  'Preparing the unit for measurement',
  'Installation and connection of mobile metering unit piping',
]

const MEASUREMENT_ITEMS = [
  'Measuring oil well flow rate',
  'Monitoring parameters during measurement',
  'Depressurization and fluid drainage',
  'Obtaining and recording measurement results',
]

const DATA_ITEMS = [
  'Processing measurement results',
  'Creating and maintaining a measurement database',
  'Checking data accuracy',
  'Documenting completed work',
]

export const Metering = () => {
  const [bigPhoto, setBigPhoto] = useState<string | null>(null)

  const openPhoto = () => {
    setBigPhoto(serves_3.src)
  }

  const handleImageKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
  ) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openPhoto()
    }
  }

  return (
    <main className={Styles.wrapper}>



      {/* =====================================================
          HERO
          ===================================================== */}

      <section className={Styles.hero}>

        <motion.div
          className={Styles.heroContent}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{
            duration: 0.7,
            ease,
          }}
        >

          <ServiceBreadcrumbs current="Well flow measurement" />
          <div className={Styles.eyebrow}>
            <span />
            Mobile measurements
          </div>

          <span className={Styles.heroNumber}>
            02
          </span>

          <h1>
            Oil well flow measurement using a <em>mobile metering unit</em>
          </h1>

          <p className={Styles.heroDescription}>
            We provide a complete oil well flow measurement service using a mobile metering unit, from delivery and connection through data processing and reporting.
          </p>

          <div className={Styles.heroFacts}>

            <div>
              <strong>01</strong>
              <span>Delivery and installation</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Measurements</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Data processing</span>
            </div>

          </div>

        </motion.div>


        <motion.div
          className={Styles.heroVisual}
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease,
          }}
        >

          <div
            className={Styles.imageWrapper}
            onClick={openPhoto}
            role="button"
            tabIndex={0}
            aria-label="Open mobile metering unit image"
            onKeyDown={handleImageKeyDown}
          >

            <img
              src={serves_3.src}
              alt="Mobile metering unit for oil well flow measurement"
              className={Styles.serviceImage}
            />

            <div className={Styles.imageOverlay} />

            <div className={Styles.imageHint}>
              <span>Enlarge</span>
            </div>

          </div>

          {/* <div className={Styles.imageCaption}>
            <span>Mobile metering unit</span>
            <span>New Technologies · Ufa</span>
          </div> */}

        </motion.div>

      </section>


      {/* =====================================================
          WORKS
          ===================================================== */}

      <section className={Styles.worksSection}>

        <motion.div
          className={Styles.sectionHeading}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={fadeUp}
          transition={{
            duration: 0.65,
            ease,
          }}
        >

          <div>

            <span className={Styles.sectionLabel}>
              SCOPE OF WORK
            </span>

            <h2>
              A complete measurement service
            </h2>

          </div>

          <p>
            We manage measurements from delivery and connection of the mobile unit through data processing and reporting.
          </p>

        </motion.div>


        <div className={Styles.workList}>

          {/* =================================================
              ПОДГОТОВКА
              ================================================= */}

          <motion.div
            className={Styles.workRow}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            variants={fadeUp}
            transition={{
              duration: 0.6,
              ease,
            }}
          >

            <div className={Styles.workTitle}>

              <span>01</span>

              <h3>
                Preparation and delivery
              </h3>

            </div>

            <ul>

              {PREPARATION_ITEMS.map((item) => (
                <li key={item}>
                  <span />
                  {item}
                </li>
              ))}

            </ul>

          </motion.div>


          {/* =================================================
              ИЗМЕРЕНИЯ
              ================================================= */}

          <motion.div
            className={Styles.workRow}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            variants={fadeUp}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease,
            }}
          >

            <div className={Styles.workTitle}>

              <span>02</span>

              <h3>
                Measurements
              </h3>

            </div>

            <ul>

              {MEASUREMENT_ITEMS.map((item) => (
                <li key={item}>
                  <span />
                  {item}
                </li>
              ))}

            </ul>

          </motion.div>


          {/* =================================================
              ДАННЫЕ
              ================================================= */}

          <motion.div
            className={Styles.workRow}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            variants={fadeUp}
            transition={{
              duration: 0.6,
              delay: 0.16,
              ease,
            }}
          >

            <div className={Styles.workTitle}>

              <span>03</span>

              <h3>
                Results processing
              </h3>

            </div>

            <ul>

              {DATA_ITEMS.map((item) => (
                <li key={item}>
                  <span />
                  {item}
                </li>
              ))}

            </ul>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          RESULT
          ===================================================== */}

      <section className={Styles.resultSection}>

        <motion.div
          className={Styles.resultHeader}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={fadeUp}
          transition={{
            duration: 0.65,
            ease,
          }}
        >

          <div>
            <span className={Styles.sectionLabel}>
              RESULTS
            </span>
            <h2>
              Data ready for use
            </h2>
          </div>

        </motion.div>


        <div className={Styles.resultGrid}>

          <motion.div
            className={Styles.resultItem}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            variants={fadeUp}
            transition={{
              duration: 0.55,
              ease,
            }}
          >

            <span>01</span>

            <h3>
              Completed measurements
            </h3>

            <p>
              We obtain actual oil well flow rate data using a mobile metering unit.
            </p>

          </motion.div>


          <motion.div
            className={Styles.resultItem}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            variants={fadeUp}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease,
            }}
          >

            <span>02</span>

            <h3>
              Processed data
            </h3>

            <p>
              We check the accuracy of the collected data and compile the measurement results.
            </p>

          </motion.div>


          <motion.div
            className={Styles.resultItem}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.2,
            }}
            variants={fadeUp}
            transition={{
              duration: 0.55,
              delay: 0.16,
              ease,
            }}
          >

            <span>03</span>

            <h3>
              Documented results
            </h3>

            <p>
              We create and maintain a measurement database and prepare the required documentation.
            </p>

          </motion.div>

        </div>

      </section>


      {/* =====================================================
          RELATED SERVICES
          ===================================================== */}

      <section className={Styles.relatedSection}>

        <motion.div
          className={Styles.sectionHeading}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
          variants={fadeUp}
          transition={{
            duration: 0.65,
            ease,
          }}
        >

          <div>

            <span className={Styles.sectionLabel}>
              SEE ALSO
            </span>

            <h2>
              Other services
            </h2>

          </div>

          <p>
            Additional equipment maintenance and technical support services.
          </p>

        </motion.div>


        <CategoryCarousel
          labels={RELATED_ITEMS.map((item) => item.title)}
          trackClassName={Styles.relatedList}
          controlsClassName={Styles.relatedControls}
          ariaLabel="Other services"
          groupLabel="Select a service"
        >
          {RELATED_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={Styles.relatedItem}>
              <span className={Styles.relatedNumber}>{item.number}</span>
              <div className={Styles.relatedContent}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <span className={Styles.relatedArrow}>
                View service
                <span className={Styles.relatedArrowIcon}><ArrowUpRightIcon /></span>
              </span>
            </a>
          ))}
        </CategoryCarousel>

      </section>


      {/* =====================================================
          CTA
          ===================================================== */}

      <motion.section
        className={Styles.cta}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
        variants={fadeUp}
        transition={{
          duration: 0.7,
          ease,
        }}
      >

        <div>

          <span className={Styles.ctaLabel}>
            MOBILE MEASUREMENTS
          </span>

          <h2>
            Need flow measurement
            <br />
            for an oil well?
          </h2>

          <p>
            Describe your requirements. Specialists at New Technologies will help organize measurements and define the scope of work.
          </p>

        </div>

        <a
          href="/contact/"
          className={Styles.ctaButton}
        >
          Discuss your requirements
        </a>

      </motion.section>


      <BackToTop />


      {bigPhoto && (
        <BigPhoto
          src={bigPhoto}
          onClose={() => setBigPhoto(null)}
        />
      )}

    </main>
  )
}
