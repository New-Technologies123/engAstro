import { ArrowUpRightIcon } from "../../ui/icon/ArrowUpRightIcon";
import { useState } from 'react'
import { motion } from 'framer-motion'

import Styles from './service.module.scss'
import { ServiceBreadcrumbs } from './ServiceBreadcrumbs'
import { CategoryCarousel } from '../../ui/carousel/CategoryCarousel'

import serves_4 from '../../../images/services/serves_4.webp'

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

const RELATED_ITEMS = [
  {
    number: '01',
    title: 'AGZU maintenance and repair',
    text: 'Equipment maintenance, overhaul and modernization.',
    href: '/services/repair/',
  },
  {
    number: '02',
    title: 'Mobile well flow measurement',
    text: 'Oil well flow measurement using mobile metering equipment.',
    href: '/services/metering/',
  },
  {
    number: '03',
    title: 'Well dewaxing',
    text: 'Removal of asphaltene, resin and paraffin deposits to restore well operating condition.',
    href: '/services/dewaxing/',
  },
]

const MECHANICAL_ITEMS = [
  'Visual inspection of the moving pulley support for bending and checks of weld condition',
  'Checking fasteners',
  'Checking gearbox oil and topping up as required',
  'Visual inspection of the wire and replacement if worn',
]

const ELECTRONICS_ITEMS = [
  'Checking minimum-load sensor operation',
  'Unit calibration',
  'Inspection of the gearbox and electric motor',
  'Inspection and maintenance of the control cabinet',
]

const SAFETY_ITEMS = [
  'Inspection and testing of unit grounding',
  'Renewal of grounding signs',
  'Checking cabinet heater operation',
  'Checking for software faults',
]

const listItems = (items: string[]) =>
  items.map((item, index) => (
    <motion.li
      key={`${item}-${index}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      transition={{
        duration: 0.45,
        delay: index * 0.04,
        ease,
      }}
    >
      <span />
      {item}
    </motion.li>
  ))

export const Service = () => {
  const [bigPhoto, setBigPhoto] = useState<string | null>(null)

  const openPhoto = () => {
    setBigPhoto(serves_4.src)
  }

  const closePhoto = () => {
    setBigPhoto(null)
  }

  return (
    <>
      <main className={Styles.wrapper}>

        {/* =========================================================
            HERO
        ========================================================= */}

        <motion.section
          className={Styles.hero}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {},
          }}
        >
          <motion.div
            className={Styles.heroContent}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.7,
              ease,
            }}
          >
            <ServiceBreadcrumbs current="UOK-NKT maintenance" />
            <div className={Styles.eyebrow}>
              <span />
              Maintenance
            </div>

            <div className={Styles.heroNumber}>03</div>

            <h1>
              Maintenance of the{' '}
              <em>UOK-NKT tubing cleaning unit</em>
            </h1>

            <p className={Styles.heroDescription}>
              Full maintenance of the installed UOK-NKT tubing cleaning unit, including inspection of all assemblies and components.
            </p>

            <div className={Styles.heroFacts}>
              <div>
                <span>01</span>
                <strong>Mechanical assemblies</strong>
              </div>

              <div>
                <span>02</span>
                <strong>Electronic systems</strong>
              </div>

              <div>
                <span>03</span>
                <strong>Safety</strong>
              </div>
            </div>
          </motion.div>

          <motion.div
            className={Styles.heroVisual}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{
              duration: 0.8,
              delay: 0.12,
              ease,
            }}
          >
            <div
              className={Styles.imageWrapper}
              onClick={openPhoto}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  openPhoto()
                }
              }}
              aria-label="Enlarge image"
            >
              <img
                src={serves_4.src}
                alt="UOK-NKT tubing cleaning unit"
                className={`${Styles.serviceImage} ${Styles.photoImage}`}
              />

              <div className={Styles.imageOverlay}>
                <div className={Styles.imageHint}>
                  <span>Enlarge</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* =========================================================
            WORKS
        ========================================================= */}

        <section className={Styles.worksSection}>
          <motion.div
            className={Styles.sectionHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{
              duration: 0.65,
              ease,
            }}
          >
            <div>
              <span className={Styles.sectionLabel}>
                MAINTENANCE STAGES
              </span>

              <h2>
                Comprehensive checks of all systems
              </h2>
            </div>

            <p>
              Maintenance includes systematic checks of the mechanical assemblies, electronic components and safety systems.
            </p>
          </motion.div>

          <div className={Styles.workList}>
            {/* 01 */}

            <motion.article
              className={Styles.workRow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{
                duration: 0.6,
                ease,
              }}
            >
              <div className={Styles.workTitle}>
                <span className={Styles.workNumber}>01</span>

                <h3>Mechanical assemblies</h3>
              </div>

              <ul>{listItems(MECHANICAL_ITEMS)}</ul>
            </motion.article>

            {/* 02 */}

            <motion.article
              className={Styles.workRow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{
                duration: 0.6,
                delay: 0.08,
                ease,
              }}
            >
              <div className={Styles.workTitle}>
                <span className={Styles.workNumber}>02</span>

                <h3>Electronic systems</h3>
              </div>

              <ul>{listItems(ELECTRONICS_ITEMS)}</ul>
            </motion.article>

            {/* 03 */}

            <motion.article
              className={Styles.workRow}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{
                duration: 0.6,
                delay: 0.16,
                ease,
              }}
            >
              <div className={Styles.workTitle}>
                <span className={Styles.workNumber}>03</span>

                <h3>Safety</h3>
              </div>

              <ul>{listItems(SAFETY_ITEMS)}</ul>
            </motion.article>
          </div>
        </section>

        {/* =========================================================
            RESULT
        ========================================================= */}

        <section className={Styles.resultSection}>
          <motion.div
            className={Styles.resultHeader}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{
              duration: 0.65,
              ease,
            }}
          >
            <div>
              <span className={Styles.sectionLabel}>RESULTS</span>
              <h2>
                Equipment ready for continued operation
              </h2>
            </div>
            
          </motion.div>

          <div className={Styles.resultGrid}>
            <motion.div
              className={Styles.resultItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{
                duration: 0.55,
                ease,
              }}
            >
              <span>01</span>

              <h3>Reliability</h3>

              <p>
                Inspection of key assemblies helps identify faults early and prevent unplanned shutdowns.
              </p>
            </motion.div>

            <motion.div
              className={Styles.resultItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease,
              }}
            >
              <span>02</span>

              <h3>Accuracy</h3>

              <p>
                Calibration and inspection of measuring components ensure correct unit operation.
              </p>
            </motion.div>

            <motion.div
              className={Styles.resultItem}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{
                duration: 0.55,
                delay: 0.16,
                ease,
              }}
            >
              <span>03</span>

              <h3>Safety</h3>

              <p>
                Checks of grounding, the control cabinet and auxiliary systems reduce operational risks.
              </p>
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            RELATED SERVICES
        ========================================================= */}

        <section className={Styles.relatedSection}>
          <motion.div
            className={Styles.sectionHeading}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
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

        {/* =========================================================
            CTA
        ========================================================= */}

        <motion.section
          className={Styles.cta}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{
            duration: 0.7,
            ease,
          }}
        >
          <div>
            <div className={Styles.ctaLabel}>
              MAINTENANCE SERVICES
            </div>

            <h2>
              Keeping equipment
              <br />
              in working order
            </h2>

            <p>
              We maintain and repair equipment for oil and gas production facilities.
            </p>
          </div>         

          <a
            href="/contact/"
            className={Styles.ctaButton}
          >
            Discuss maintenance
            <span><ArrowUpRightIcon /></span>
          </a>
        </motion.section>

        <BackToTop />

        {/* =========================================================
            BIG PHOTO
        ========================================================= */}

        {bigPhoto && (
          <BigPhoto
            src={bigPhoto}
            onClose={closePhoto}
          />
        )}
      </main>
    </>
  )
}
