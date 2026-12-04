import { useState } from 'react'
import { motion } from 'framer-motion'

import Styles from './service.module.scss'
import { ServiceBreadcrumbs } from './ServiceBreadcrumbs'
import { CategoryCarousel } from '../../ui/carousel/CategoryCarousel'
import { ArrowUpRightIcon } from '../../ui/icon/ArrowUpRightIcon'

import serves_1 from '../../../images/services/serves_12.png'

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
 * Актуальные сервисные услуги.
 *
 * Текущая страница:
 * /services/repair/
 *
 * Поэтому здесь показываем остальные три страницы.
 */
const RELATED_ITEMS = [
  {
    number: '01',
    title: 'Mobile well flow measurement',
    text: 'Well flow measurements using mobile equipment at oilfield sites.',
    href: '/services/metering/',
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

const REPAIR_ITEMS = [
  'Repair or replacement of the separation vessel',
  'Repair or replacement of flanges and valves',
  'Repair or replacement of the PSM well selector',
  'Repair or replacement of the TOR 1-50 meter',
  'Replacement of gate valves and piping',
  'Restoration of the vessel bottom and shell',
  'Replacement of the hydraulic drive and components',
  'Electrical installation work',
]

const SERVICE_ITEMS = [
  'Scheduled maintenance in accordance with operating instructions',
  'Replacement of consumables',
  'Diagnostics and test measurements',
  'Issuing an equipment condition report',
]

const MODERNIZATION_ITEMS = [
  'Upgrading to meet GOST R 8.1016-2022',
  'Replacement of measuring instruments',
  'Control cabinet upgrades',
  'Software modifications',
  'Equipment modernization',
]

export const Repair = () => {
  const [bigPhoto, setBigPhoto] = useState<string | null>(null)

  const openPhoto = () => {
    setBigPhoto(serves_1.src)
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
          <ServiceBreadcrumbs current="AGZU repair" />
          <div className={Styles.eyebrow}>
            <span />
            Maintenance services
          </div>

          <span className={Styles.heroNumber}>
            01
          </span>
          <h1>
            Maintenance, overhaul and modernization of <em>automated group metering units (AGZU)</em>
          </h1>
          <p className={Styles.heroDescription}>
            We keep AGZU equipment running reliably through regular maintenance, overhaul and modernization in accordance with modern standards and GOST requirements.
          </p>

          <div className={Styles.heroFacts}>
            <div>
              <strong>01</strong>
              <span>Diagnostics</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Repair</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Modernization</span>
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
            aria-label="Open equipment image"
            onKeyDown={handleImageKeyDown}
          >
            <img
              src={serves_1.src}
              alt="AGZU maintenance and repair"
              className={Styles.serviceImage}
            />
            <div className={Styles.imageOverlay} />
            <div className={Styles.imageHint}>
              <span>Enlarge</span>
            </div>
          </div>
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
              What maintenance includes
            </h2>
          </div>
          <p>
            The scope of work depends on equipment condition and the requirements of each site.
          </p>
        </motion.div>


        <div className={Styles.workList}>
          {/* =================================================
              КАПИТАЛЬНЫЙ РЕМОНТ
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
                Overhaul
              </h3>
            </div>
            <ul>
              {REPAIR_ITEMS.map((item) => (
                <li key={item}>
                  <span />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>


          {/* =================================================
              ТЕХНИЧЕСКОЕ ОБСЛУЖИВАНИЕ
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
                Maintenance
              </h3>
            </div>
            <ul>
              {SERVICE_ITEMS.map((item) => (
                <li key={item}>
                  <span />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>


          {/* =================================================
              МОДЕРНИЗАЦИЯ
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
                Equipment modernization
              </h3>
            </div>
            <ul>
              {MODERNIZATION_ITEMS.map((item) => (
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
              Equipment ready for operation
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
              Restored equipment
            </h3>
            <p>
              We restore the performance of the main AGZU assemblies and systems.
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
              Compliance with requirements
            </h3>
            <p>
              We carry out work in accordance with applicable regulations and standards.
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
              Operational readiness
            </h3>
            <p>
              We perform the required equipment inspections, diagnostics and test measurements.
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
            SERVICE AND TECHNICAL SUPPORT
          </span>

          <h2>
            Need diagnostics
            <br />
            or an AGZU upgrade?
          </h2>

          <p>
            Describe your requirements. Specialists at New Technologies will help define the scope of work.
          </p>

        </div>

        <a href="/contact/" className={Styles.ctaButton}>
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
