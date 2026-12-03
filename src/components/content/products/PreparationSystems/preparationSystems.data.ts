import { formatProductTitle, productTitles, relatedProductTitles } from '../productTitles';
import type { ProductDetailContent } from '../ProductDetail';
import launchImage from '../../../../images/products/product_4.webp';
import manifoldImage from '../../../../images/products/product_4_2.webp';
import cleaningImage from '../../../../images/products/product_4_3.webp';
import dosingImage from '../../../../images/products/product_4_4.webp';

export const products = {
  launch: {
    shortName: "UZPZ, UZPP",
    category: {
      title: "Treatment systems",
      href: "/products/preparation-systems/"
    },
    eyebrow: "Pipeline cleaning and inspection",
    ...productTitles.launch,
    description: "Designed for periodic launching and receiving of inspection tools, cleaning pigs and other pipeline devices.",
    image: launchImage.src,
    imageAlt: "Pipeline pig launchers and receivers",
    photoLabel: "Enlarge photo of the UZPZ and UZPP units",
    photoCaption: "UZPZ, UZPP · treatment equipment",
    primaryLabel: "Applications and features",
    note: "Launching · inspection · receiving",
    features: {
      eyebrow: "01 / Applications",
      title: "UZPZ and UZPP applications",
      description: "Operation with pipeline cleaning and inspection tools.",
      items: [
        {
          title: "Launching",
          text: "Insertion of a pipeline pig into the process pipeline."
        },
        {
          title: "Receiving",
          text: "Removal of the pig after it has passed through the pipeline section."
        },
        {
          title: "Cleaning",
          text: "Use of cleaning pigs to remove deposits."
        },
        {
          title: "Inspection",
          text: "Use of inspection tools to assess pipeline condition."
        },
        {
          title: "Multiple applications",
          text: "Operation with various types of pipeline pigs."
        },
        {
          title: "Process safety",
          text: "Designed for controlled launching and receiving."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Operating principle",
      title: "Launching, passage and receiving",
      description: "The pig passes through a pipeline section for cleaning or inspection and is then removed through the receiver.",
      items: [
        {
          title: "Preparation",
          text: "The pig is placed in the UZPZ launcher."
        },
        {
          title: "Passage",
          text: "The pig moves through the pipeline with the working fluid."
        },
        {
          title: "Receiving",
          text: "After passing through the section, the pig enters the UZPP receiver."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on equipment for oil, gas and water treatment.",
      href: "/documents/?category=preparation-systems",
      documentationTitle: "Treatment system documentation",
      documents: [
        {
          format: "PDF",
          title: "UZPZ and UZPP catalog",
          description: "PDF · pipeline pig launchers and receivers",
          href: "/survey/uzpz-uzpp.pdf",
          viewerHref: "/survey/uzpz-uzpp.pdf",
          fileName: "uzpz-uzpp.pdf",
          openLabel: "Open the UZPZ and UZPP PDF in a new tab",
          downloadLabel: "Download the UZPZ and UZPP PDF"
        }
      ]
    },
    related: {
      eyebrow: "04 / Treatment systems",
      title: "Related products",
      description: "Other solutions for treatment and equipment servicing.",
      ariaLabel: "Other treatment equipment",
      previousLabel: "Previous product",
      nextLabel: "Next product",
      items: [
        {
          title: relatedProductTitles.block,
          image: manifoldImage.src,
          alt: formatProductTitle(productTitles.block),
          href: "/products/preparation-systems/block/"
        },
        {
          title: relatedProductTitles.cleaning,
          image: cleaningImage.src,
          alt: formatProductTitle(productTitles.cleaning),
          href: "/products/preparation-systems/cleaning/"
        },
        {
          title: relatedProductTitles.dosing,
          image: dosingImage.src,
          alt: formatProductTitle(productTitles.dosing),
          href: "/products/preparation-systems/dosing/"
        }
      ]
    },
    cta: {
      eyebrow: "System selection",
      title: "Need equipment for another application?",
      description: "Browse the full range of treatment systems.",
      href: "/products/preparation-systems/",
      label: "All solutions"
    }
  },
  block: {
    shortName: "BG",
    category: {
      title: "Treatment systems",
      href: "/products/preparation-systems/"
    },
    eyebrow: "Water flow distribution",
    ...productTitles.block,
    description: "Distributes water from cluster pumping stations to injection wells to maintain reservoir pressure.",
    image: manifoldImage.src,
    imageAlt: "Water distribution manifold",
    photoLabel: "Enlarge photo of the BG manifold",
    photoCaption: "BG · treatment equipment",
    primaryLabel: "Applications and features",
    note: "Distribution · injection wells · pressure",
    features: {
      eyebrow: "01 / Applications",
      title: "Water distribution manifold applications",
      description: "Water flow distribution at a well pad.",
      items: [
        {
          title: "Flow distribution",
          text: "Supplies water from a cluster pumping station to injection wells."
        },
        {
          title: "Pressure maintenance",
          text: "Operates within the reservoir pressure maintenance system."
        },
        {
          title: "Oilfield design",
          text: "Designed for operation at oil and gas facilities."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Design",
      title: "Design features",
      description: "The manifold layout distributes water between injection well lines.",
      items: [
        {
          title: "Supply lines",
          text: "Flow is distributed between outlet lines."
        },
        {
          title: "Operating pressure",
          text: "Parameters are selected to suit well pad conditions."
        },
        {
          title: "Maintenance",
          text: "Designed for inspection during operation."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on equipment for oil, gas and water treatment.",
      href: "/documents/?category=preparation-systems",
      documentationTitle: "Treatment system documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Treatment systems",
      title: "Related products",
      description: "Other solutions for treatment and equipment servicing.",
      ariaLabel: "Other treatment equipment",
      previousLabel: "Previous product",
      nextLabel: "Next product",
      items: [
        {
          title: relatedProductTitles.launch,
          image: launchImage.src,
          alt: formatProductTitle(productTitles.launch),
          href: "/products/preparation-systems/launch/"
        },
        {
          title: relatedProductTitles.cleaning,
          image: cleaningImage.src,
          alt: formatProductTitle(productTitles.cleaning),
          href: "/products/preparation-systems/cleaning/"
        },
        {
          title: relatedProductTitles.dosing,
          image: dosingImage.src,
          alt: formatProductTitle(productTitles.dosing),
          href: "/products/preparation-systems/dosing/"
        }
      ]
    },
    cta: {
      eyebrow: "System selection",
      title: "Need equipment for another application?",
      description: "Browse the full range of treatment systems.",
      href: "/products/preparation-systems/",
      label: "All solutions"
    }
  },
  cleaning: {
    shortName: "UOK-NKT",
    category: {
      title: "Treatment systems",
      href: "/products/preparation-systems/"
    },
    eyebrow: "Production tubing cleaning",
    ...productTitles.cleaning,
    description: "Automatically cleans the inner surface of oil well production tubing by scraping paraffin deposits from the walls.",
    image: cleaningImage.src,
    imageAlt: "Production tubing cleaning unit",
    photoLabel: "Enlarge photo of the UOK-NKT unit",
    photoCaption: "UOK-NKT · treatment equipment",
    primaryLabel: "Applications and features",
    note: "Automatic cleaning · scraper position monitoring",
    features: {
      eyebrow: "01 / Applications",
      title: "UOK-NKT unit applications",
      description: "Cleaning tubing and maintaining its flow capacity.",
      items: [
        {
          title: "Tubing cleaning",
          text: "Removal of paraffin and mechanical deposits from the inner surface of production tubing."
        },
        {
          title: "Reduced blockage risk",
          text: "Cleaning reduces the risk of paraffin blockages."
        },
        {
          title: "Flow capacity",
          text: "Helps maintain the tubing flow area."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Design",
      title: "Control and configuration",
      description: "Scraper operation is automated; the scraper design is selected to suit the application.",
      items: [
        {
          title: "Wire monitoring",
          text: "A spring-loaded roller with a weight sensor helps prevent wire unwinding from the drum."
        },
        {
          title: "Automation",
          text: "Automated cleaning and blockage removal."
        },
        {
          title: "Scraper position",
          text: "Scraper position calibration with an accuracy of up to 40 cm."
        },
        {
          title: "Scraper options",
          text: "Expandable, ring, milling, blade and auger designs."
        },
        {
          title: "Sensors",
          text: "Magnets on the roller and reed switches monitor its direction of rotation."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on equipment for oil, gas and water treatment.",
      href: "/documents/?category=preparation-systems",
      documentationTitle: "UOK-NKT documentation",
      documents: [
        {
          format: "DOC",
          title: "UOK-NKT questionnaire",
          description: "DOC · technical requirements",
          href: "https://tech-new.ru/survey/wok-nkt.doc",
          viewerHref: "https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Ftech-new.ru%2Fsurvey%2Fwok-nkt.doc",
          fileName: "wok-nkt.doc",
          openLabel: "Open the UOK-NKT questionnaire in your browser",
          downloadLabel: "Download the UOK-NKT questionnaire"
        }
      ]
    },
    related: {
      eyebrow: "04 / Treatment systems",
      title: "Related products",
      description: "Treatment equipment and process piping solutions.",
      ariaLabel: "Other treatment equipment",
      previousLabel: "Previous product",
      nextLabel: "Next product",
      items: [
        {
          title: relatedProductTitles.launch,
          image: launchImage.src,
          alt: formatProductTitle(productTitles.launch),
          href: "/products/preparation-systems/launch/"
        },
        {
          title: relatedProductTitles.block,
          image: manifoldImage.src,
          alt: formatProductTitle(productTitles.block),
          href: "/products/preparation-systems/block/"
        },
        {
          title: relatedProductTitles.dosing,
          image: dosingImage.src,
          alt: formatProductTitle(productTitles.dosing),
          href: "/products/preparation-systems/dosing/"
        }
      ]
    },
    cta: {
      eyebrow: "System selection",
      title: "Need equipment for another application?",
      description: "Browse the full range of treatment systems.",
      href: "/products/preparation-systems/",
      label: "All solutions"
    }
  },
  dosing: {
    shortName: "BDR",
    category: {
      title: "Treatment systems",
      href: "/products/preparation-systems/"
    },
    eyebrow: "Chemical injection",
    ...productTitles.dosing,
    description: "Injects measured quantities of liquid demulsifiers and corrosion inhibitors into oil and gas transport and treatment systems.",
    image: dosingImage.src,
    imageAlt: "Chemical dosing unit",
    photoLabel: "Enlarge photo of the BDR unit",
    photoCaption: "BDR · treatment equipment",
    primaryLabel: "Applications and features",
    note: "Demulsifiers · corrosion inhibitors · injection monitoring",
    features: {
      eyebrow: "01 / Applications",
      title: "BDR unit applications",
      description: "Controlled chemical injection into the process.",
      items: [
        {
          title: "Dosing",
          text: "Injection of liquid demulsifiers and corrosion inhibitors."
        },
        {
          title: "Chemical treatment",
          text: "Treatment of well production in gathering, transport and treatment systems."
        },
        {
          title: "Applications",
          text: "Operation at well pads, booster pumping stations and integrated treatment units."
        }
      ]
    },
    principle: {
      eyebrow: "02 / System configuration",
      title: "Typical unit components",
      description: "Dosing, supply and monitoring equipment operates as a single process unit.",
      items: [
        {
          title: "Dosing block",
          text: "Chemical injection assembly."
        },
        {
          title: "Pumping equipment",
          text: "Pumps deliver the chemical."
        },
        {
          title: "Control",
          text: "APPS control and monitoring system."
        },
        {
          title: "Pipelines",
          text: "Chemical supply and distribution."
        },
        {
          title: "Sensors",
          text: "Pressure and flow rate monitoring."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on equipment for oil, gas and water treatment.",
      href: "/documents/?category=preparation-systems",
      documentationTitle: "BDR documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Treatment systems",
      title: "Related products",
      description: "Other solutions for process lines.",
      ariaLabel: "Other treatment equipment",
      previousLabel: "Previous product",
      nextLabel: "Next product",
      items: [
        {
          title: relatedProductTitles.launch,
          image: launchImage.src,
          alt: formatProductTitle(productTitles.launch),
          href: "/products/preparation-systems/launch/"
        },
        {
          title: relatedProductTitles.block,
          image: manifoldImage.src,
          alt: formatProductTitle(productTitles.block),
          href: "/products/preparation-systems/block/"
        },
        {
          title: relatedProductTitles.cleaning,
          image: cleaningImage.src,
          alt: formatProductTitle(productTitles.cleaning),
          href: "/products/preparation-systems/cleaning/"
        }
      ]
    },
    cta: {
      eyebrow: "System selection",
      title: "Need equipment for another application?",
      description: "Browse the full range of treatment systems.",
      href: "/products/preparation-systems/",
      label: "All solutions"
    }
  }
} satisfies Record<string, ProductDetailContent>;
