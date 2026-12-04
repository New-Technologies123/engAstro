import { useState } from 'react'
import { motion } from 'framer-motion'

import Styles from './service.module.scss'
import { ServiceBreadcrumbs } from './ServiceBreadcrumbs'
import { CategoryCarousel } from '../../ui/carousel/CategoryCarousel'
import { ArrowUpRightIcon } from '../../ui/icon/ArrowUpRightIcon'

import serves_5 from '../../../images/services/serves_5.webp'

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
 * Другие сервисные услуги.
 *
 * Текущая страница:
 * /services/dewaxing/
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
    title: 'AGZU repair and modernization',
    text: 'Diagnostics, overhaul and modernization to restore equipment performance.',
    href: '/services/repair/',
  },
]

const SCRAPING_ITEMS = [
  'Use of milling and blade scrapers in various diameters',
  'Use of nonmetallic scrapers for coated tubing',
  'Use of punch scrapers and wax cutters to clear blockages',
  'Scraper deployment to depths of 2,000–3,000 m',
]

const EQUIPMENT_ITEMS = [
  'Specialized all-terrain vehicles for well operations',
  'Electric submersible pump (ESP) installation for flowing wells',
  'Coated sinker bars to prevent tubing damage',
]

const SAFETY_ITEMS = [
  'Trained personnel with experience working on oil wells',
  'Use of certified equipment manufactured in-house',
  'Compliance with safety requirements during operations',
  'Monitoring of equipment and tool condition',
]

export const Dewaxing = () => {
  const [bigPhoto, setBigPhoto] = useState<string | null>(null)

  const openPhoto = () => {
    setBigPhoto(serves_5.src)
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
          <ServiceBreadcrumbs current="Dewaxing" />
          <div className={Styles.eyebrow}>
            <span />
            Oil well services
          </div>

          <span className={Styles.heroNumber}>
            04
          </span>

          <h1>
            Dewaxing of oil
            <em> wells</em>
          </h1>

          <p className={Styles.heroDescription}>
            Removal of asphaltene, resin and paraffin deposits to restore clear well access using specialized equipment, vehicles and trained personnel.
          </p>

          <div className={Styles.heroFacts}>
            <div>
              <strong>01</strong>
              <span>Deposit removal</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Tubing operations</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Specialized vehicles</span>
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
            aria-label="Open dewaxing equipment image"
            onKeyDown={handleImageKeyDown}
          >
            <img
              src={serves_5.src}
              alt="Oil well dewaxing equipment"
              className={`${Styles.serviceImage} ${Styles.photoImage}`}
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
              A comprehensive approach to dewaxing
            </h2>
          </div>

          <p>
            We remove asphaltene, resin and paraffin deposits, taking into account well condition, tubing design and operating conditions.
          </p>
        </motion.div>


        <div className={Styles.workList}>

          {/* =================================================
              СКРЕБКОВАНИЕ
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
                Scraping and deposit removal
              </h3>
            </div>

            <ul>
              {SCRAPING_ITEMS.map((item) => (
                <li key={item}>
                  <span />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>


          {/* =================================================
              ОБОРУДОВАНИЕ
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
                Equipment and vehicles
              </h3>
            </div>

            <ul>
              {EQUIPMENT_ITEMS.map((item) => (
                <li key={item}>
                  <span />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>


          {/* =================================================
              ПЕРСОНАЛ И БЕЗОПАСНОСТЬ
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
                Personnel and safety
              </h3>
            </div>

            <ul>
              {SAFETY_ITEMS.map((item) => (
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
              Restoring well operating condition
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
              Deposit removal
            </h3>

            <p>
              We remove asphaltene, resin and paraffin deposits that interfere with normal well operation.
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
              Restoring clear access
            </h3>

            <p>
              We restore tubing to operating condition and provide the clearance required for tool passage.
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
              Safe operations
            </h3>

            <p>
              Work is carried out by trained personnel using specialized equipment and vehicles.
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
            Need dewaxing
            <br />
            for an oil well?
          </h2>

          <p>
            Describe your requirements. Specialists at New Technologies will help define the scope of work and select the equipment required.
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
