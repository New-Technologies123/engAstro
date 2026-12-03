import { formatProductTitle, productTitles, relatedProductTitles } from '../productTitles';
import type { ProductDetailContent } from '../ProductDetail';
import internalImage from '../../../../images/products/product_5.webp';
import multiphaseImage from '../../../../images/products/product_5_1.webp';

export const products = {
  internal: {
    shortName: "Oil transfer",
    category: {
      title: "Pumping stations",
      href: "/products/pumping-stations/"
    },
    eyebrow: "Internal and external oil transfer",
    ...productTitles.internal,
    description: "Transports oil, petroleum products and condensate in gathering and treatment systems, as well as within and between tank farms and external facilities.",
    image: internalImage.src,
    imageAlt: "Modular oil transfer pumping station",
    photoLabel: "Enlarge photo of the oil transfer station",
    photoCaption: "Oil transfer · pumping station",
    primaryLabel: "Station capabilities",
    note: "Centrifugal pumps · modular design · automation",
    features: {
      eyebrow: "01 / Applications",
      title: "Station capabilities",
      description: "A modular solution for process oil transfer.",
      items: [
        {
          title: "Pumping",
          text: "Operation in oil gathering, treatment and transport systems."
        },
        {
          title: "Automation",
          text: "Control systems and instrumentation monitor operating parameters."
        },
        {
          title: "Safety",
          text: "Equipped with alarms, gas detection and fire suppression."
        },
        {
          title: "Modular design",
          text: "The layout simplifies station transport and installation."
        },
        {
          title: "Pump options",
          text: "Pumping equipment is selected to suit site parameters."
        },
        {
          title: "Maintenance",
          text: "Access to equipment for operation and maintenance."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Station components",
      title: "Typical station components",
      description: "The station configuration is selected to suit the working fluid, capacity and site conditions.",
      items: [
        {
          title: "Pumping section",
          text: "Pump units, suction and discharge manifolds, shut-off valves and drain piping."
        },
        {
          title: "Safety",
          text: "Fire alarms, gas detection and foam fire suppression system."
        },
        {
          title: "Automation",
          text: "Instrumentation, booster pump control and data transmission to the supervisory control system."
        },
        {
          title: "Infrastructure",
          text: "Power supply, enclosure utilities and lifting equipment."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on pumping stations.",
      href: "/documents/?category=pumping-stations",
      documentationTitle: "Pumping station documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Pumping stations",
      title: "Related products",
      description: "A multiphase station for pumping well production.",
      ariaLabel: "Related products",
      previousLabel: "Previous product",
      nextLabel: "Next product",
      items: [
        {
          title: relatedProductTitles.multiphase,
          image: multiphaseImage.src,
          alt: formatProductTitle(productTitles.multiphase),
          href: "/products/pumping-stations/multiphase/"
        }
      ]
    },
    cta: {
      eyebrow: "Station selection",
      title: "Choose a station for your application",
      description: "Explore both pumping station configurations.",
      href: "/products/pumping-stations/",
      label: "All stations"
    }
  },
  multiphase: {
    shortName: "Multiphase pumping station",
    category: {
      title: "Pumping stations",
      href: "/products/pumping-stations/"
    },
    eyebrow: "Multiphase production pumping",
    ...productTitles.multiphase,
    description: "Pumps gas-liquid mixtures from wells without preliminary gas separation.",
    image: multiphaseImage.src,
    imageAlt: "Modular multiphase pumping station",
    photoLabel: "Enlarge photo of the multiphase station",
    photoCaption: "Multiphase station · pumping station",
    primaryLabel: "Station capabilities",
    note: "Gas-liquid mixture · modular design · emergency shutdown",
    features: {
      eyebrow: "01 / Applications",
      title: "Station capabilities",
      description: "Pumping multiphase production under oilfield conditions.",
      items: [
        {
          title: "Multiphase flow",
          text: "Handles gas-liquid mixtures without preliminary separation."
        },
        {
          title: "Pump units",
          text: "Multiphase pump units are selected to suit operating conditions."
        },
        {
          title: "Modular design",
          text: "The equipment is integrated into the pumping station."
        },
        {
          title: "Automation",
          text: "The control system monitors pump unit operation."
        },
        {
          title: "Emergency shutdown",
          text: "The emergency shutdown system protects the process."
        },
        {
          title: "Operating mode control",
          text: "Variable frequency drives help adjust the operating mode."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Station components",
      title: "Typical station components",
      description: "Integrates pumping, process and control equipment.",
      items: [
        {
          title: "Pump block",
          text: "Multiphase pump units, shut-off valves, process and drain piping."
        },
        {
          title: "Equipment enclosure",
          text: "A pumping station enclosure with heating, ventilation and power supply."
        },
        {
          title: "Monitoring and protection",
          text: "Instrumentation and automation, pump control, emergency shutdown and variable frequency drives."
        },
        {
          title: "Data transmission",
          text: "Transmission of data to the supervisory control system."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on pumping stations.",
      href: "/documents/?category=pumping-stations",
      documentationTitle: "Pumping station documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Pumping stations",
      title: "Related products",
      description: "A station for internal and external oil transfer.",
      ariaLabel: "Related products",
      previousLabel: "Previous product",
      nextLabel: "Next product",
      items: [
        {
          title: relatedProductTitles.internal,
          image: internalImage.src,
          alt: formatProductTitle(productTitles.internal),
          href: "/products/pumping-stations/internal/"
        }
      ]
    },
    cta: {
      eyebrow: "Station selection",
      title: "Choose a station for your application",
      description: "Explore both pumping station configurations.",
      href: "/products/pumping-stations/",
      label: "All stations"
    }
  }
} satisfies Record<string, ProductDetailContent>;
