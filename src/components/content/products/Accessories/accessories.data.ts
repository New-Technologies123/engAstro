import { formatProductTitle, productTitles, relatedProductTitles } from '../productTitles';
import type { ProductDetailContent } from '../ProductDetail';
import ervipImage from '../../../../images/products/product_2.webp';
import urpdImage from '../../../../images/products/urpd.webp';
import psmImage from '../../../../images/products/product_2_2.webp';
import kmrImage from '../../../../images/products/product_2_3.webp';
import hydraulicDriveImage from '../../../../images/products/product_2_4.webp';
import separationImage from '../../../../images/products/product_2_5.webp';

export const products = {
  ervip: {
    shortName: "ERVIP",
    category: {
      title: "Metering unit components",
      href: "/products/accessories/"
    },
    eyebrow: "Components for metering units",
    ...productTitles.ervip,
    description: "An industrial instrument for measuring liquid and gas flow in Sputnik automated metering units.",
    image: ervipImage.src,
    imageAlt: "ERVIP vortex flowmeter",
    photoLabel: "Enlarge photo: ERVIP",
    photoCaption: "ERVIP · equipment photo",
    primaryLabel: "Applications and features",
    note: "Component for Sputnik automatic group metering units",
    features: {
      eyebrow: "01 / Features",
      title: "Applications and features",
      description: "Key features of ERVIP in a metering unit.",
      items: [
        {
          title: "Measurement accuracy",
          text: "Consistent liquid and gas flow readings."
        },
        {
          title: "Reliability",
          text: "Designed for industrial operation."
        },
        {
          title: "Service life",
          text: "Up to 12 years of operation."
        },
        {
          title: "Contaminated fluids",
          text: "Designed to operate under challenging flow conditions."
        },
        {
          title: "Verification interval",
          text: "Up to 4 years between verifications."
        },
        {
          title: "Adjustment",
          text: "The measurement range can be adjusted to suit the application."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Equipment operation",
      title: "Operating principle",
      description: "Flow around a bluff body generates a Karman vortex street. The vortex shedding frequency is related to flow velocity and is used to determine the flow rate.",
      items: [
        {
          title: "Flow",
          text: "The fluid passes through the measuring section."
        },
        {
          title: "Vortices",
          text: "A vortex street forms behind the bluff body."
        },
        {
          title: "Signal",
          text: "A piezoelectric element transmits pulses to the flowmeter electronics."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Equipment documents",
      description: "Materials to help you learn about and select a component.",
      href: "/documents/?category=accessories",
      documentationTitle: "Component documentation",
      documents: [
        {
          format: "DOC",
          title: "Questionnaire ERVIP",
          description: "DOC · technical requirements",
          href: "/survey/ervip.doc",
          viewerHref: "https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Ftech-new.ru%2Fsurvey%2Fervip.doc",
          fileName: "ervip.doc"
        }
      ]
    },
    related: {
      eyebrow: "04 / Components",
      title: "Related products",
      description: "Other components for Sputnik automatic group metering units.",
      ariaLabel: "Other metering unit components",
      previousLabel: "Previous component",
      nextLabel: "Next component",
      items: [
        {
          title: relatedProductTitles.urpd,
          image: urpdImage.src,
          alt: formatProductTitle(productTitles.urpd),
          href: "/products/accessories/urpd/"
        },
        {
          title: relatedProductTitles.psm,
          image: psmImage.src,
          alt: formatProductTitle(productTitles.psm),
          href: "/products/accessories/psm/"
        },
        {
          title: relatedProductTitles.kmr,
          image: kmrImage.src,
          alt: formatProductTitle(productTitles.kmr),
          href: "/products/accessories/kmr/"
        },
        {
          title: relatedProductTitles.gidroprivod,
          image: hydraulicDriveImage.src,
          alt: formatProductTitle(productTitles.gidroprivod),
          href: "/products/accessories/gidroprivod/"
        },
        {
          title: relatedProductTitles.separation,
          image: separationImage.src,
          alt: formatProductTitle(productTitles.separation),
          href: "/products/accessories/separation/"
        }
      ]
    },
    cta: {
      eyebrow: "Equipment selection",
      title: "Need components for a metering unit?",
      description: "Browse the full equipment range.",
      href: "/products/accessories/",
      label: "All components"
    }
  },
  urpd: {
    shortName: "URPD",
    category: {
      title: "Metering unit components",
      href: "/products/accessories/"
    },
    eyebrow: "Components for metering units",
    ...productTitles.urpd,
    description: "Operates in the level and differential pressure control system of Sputnik metering units. The leak-tight closure contains no rubber components.",
    image: urpdImage.src,
    imageAlt: "URPD differential pressure regulator",
    photoLabel: "Enlarge photo: URPD",
    photoCaption: "URPD · equipment photo",
    primaryLabel: "Applications and features",
    note: "Component for Sputnik automatic group metering units",
    features: {
      eyebrow: "01 / Features",
      title: "Applications and features",
      description: "Key features of URPD in a metering unit.",
      items: [
        {
          title: "Leak-tight closure",
          text: "The closure and sealing rings are made of stainless steel."
        },
        {
          title: "No rubber components",
          text: "The sealing assembly contains no rubber elements."
        },
        {
          title: "Regulation",
          text: "Helps regulate pressure and level."
        },
        {
          title: "Maintenance",
          text: "Designed for maintenance within an automatic group metering unit."
        },
        {
          title: "Compatibility",
          text: "Designed for Sputnik metering units."
        },
        {
          title: "Industrial design",
          text: "Used in well production metering systems."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Equipment operation",
      title: "Operating principle",
      description: "The leak-tight closure presses against the sealing rings. The steel components support differential pressure regulation without rubber parts.",
      items: [
        {
          title: "Regulation",
          text: "The device operates in the pressure and level control circuit."
        },
        {
          title: "Sealing",
          text: "The closure engages with steel rings."
        },
        {
          title: "Materials",
          text: "The assembly contains no rubber components."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Equipment documents",
      description: "Materials to help you learn about and select a component.",
      href: "/documents/?category=accessories",
      documentationTitle: "Component documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Components",
      title: "Related products",
      description: "Other components for Sputnik automatic group metering units.",
      ariaLabel: "Other metering unit components",
      previousLabel: "Previous component",
      nextLabel: "Next component",
      items: [
        {
          title: relatedProductTitles.ervip,
          image: ervipImage.src,
          alt: formatProductTitle(productTitles.ervip),
          href: "/products/accessories/ervip/"
        },
        {
          title: relatedProductTitles.psm,
          image: psmImage.src,
          alt: formatProductTitle(productTitles.psm),
          href: "/products/accessories/psm/"
        },
        {
          title: relatedProductTitles.kmr,
          image: kmrImage.src,
          alt: formatProductTitle(productTitles.kmr),
          href: "/products/accessories/kmr/"
        },
        {
          title: relatedProductTitles.gidroprivod,
          image: hydraulicDriveImage.src,
          alt: formatProductTitle(productTitles.gidroprivod),
          href: "/products/accessories/gidroprivod/"
        },
        {
          title: relatedProductTitles.separation,
          image: separationImage.src,
          alt: formatProductTitle(productTitles.separation),
          href: "/products/accessories/separation/"
        }
      ]
    },
    cta: {
      eyebrow: "Equipment selection",
      title: "Need components for a metering unit?",
      description: "Browse the full equipment range.",
      href: "/products/accessories/",
      label: "All components"
    }
  },
  psm: {
    shortName: "PSM",
    category: {
      title: "Metering unit components",
      href: "/products/accessories/"
    },
    eyebrow: "Components for metering units",
    ...productTitles.psm,
    description: "Designed for manual and automatic well selection for measurement in Sputnik metering units. The shaft and carriage undergo special treatment.",
    image: psmImage.src,
    imageAlt: "PSM multiport well selector",
    photoLabel: "Enlarge photo: PSM",
    photoCaption: "PSM · equipment photo",
    primaryLabel: "Applications and features",
    note: "Component for Sputnik automatic group metering units",
    features: {
      eyebrow: "01 / Features",
      title: "Applications and features",
      description: "Key features of PSM in a metering unit.",
      items: [
        {
          title: "Well selection",
          text: "Routes the selected well to the metering line."
        },
        {
          title: "Manual control",
          text: "Supports manual well switching."
        },
        {
          title: "Automatic control",
          text: "Operates in the automatic mode of the metering unit."
        },
        {
          title: "Component treatment",
          text: "The shaft and carriage undergo special treatment."
        },
        {
          title: "Corrosion resistance",
          text: "The working area of the body has a corrosion-resistant steel overlay."
        },
        {
          title: "Metering unit integration",
          text: "Used in Sputnik metering units."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Equipment operation",
      title: "Operating principle",
      description: "The PSM routes flow from the selected well to the metering line of the automatic group metering unit. It supports both manual and automatic control.",
      items: [
        {
          title: "Selection",
          text: "The well for the current measurement is selected."
        },
        {
          title: "Switching",
          text: "The mechanism redirects the flow."
        },
        {
          title: "Measurement",
          text: "Production from the selected well is routed for measurement."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Equipment documents",
      description: "Materials to help you learn about and select a component.",
      href: "/documents/?category=accessories",
      documentationTitle: "Component documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Components",
      title: "Related products",
      description: "Other components for Sputnik automatic group metering units.",
      ariaLabel: "Other metering unit components",
      previousLabel: "Previous component",
      nextLabel: "Next component",
      items: [
        {
          title: relatedProductTitles.ervip,
          image: ervipImage.src,
          alt: formatProductTitle(productTitles.ervip),
          href: "/products/accessories/ervip/"
        },
        {
          title: relatedProductTitles.urpd,
          image: urpdImage.src,
          alt: formatProductTitle(productTitles.urpd),
          href: "/products/accessories/urpd/"
        },
        {
          title: relatedProductTitles.kmr,
          image: kmrImage.src,
          alt: formatProductTitle(productTitles.kmr),
          href: "/products/accessories/kmr/"
        },
        {
          title: relatedProductTitles.gidroprivod,
          image: hydraulicDriveImage.src,
          alt: formatProductTitle(productTitles.gidroprivod),
          href: "/products/accessories/gidroprivod/"
        },
        {
          title: relatedProductTitles.separation,
          image: separationImage.src,
          alt: formatProductTitle(productTitles.separation),
          href: "/products/accessories/separation/"
        }
      ]
    },
    cta: {
      eyebrow: "Equipment selection",
      title: "Need components for a metering unit?",
      description: "Browse the full equipment range.",
      href: "/products/accessories/",
      label: "All components"
    }
  },
  kmr: {
    shortName: "KMR",
    category: {
      title: "Metering unit components",
      href: "/products/accessories/"
    },
    eyebrow: "Components for metering units",
    ...productTitles.kmr,
    description: "Controls liquid flow in Sputnik group metering units, replacing standard RR flow regulators.",
    image: kmrImage.src,
    imageAlt: "KMR magnetically controlled valve",
    photoLabel: "Enlarge photo: KMR",
    photoCaption: "KMR · equipment photo",
    primaryLabel: "Applications and features",
    note: "Component for Sputnik automatic group metering units",
    features: {
      eyebrow: "01 / Features",
      title: "Applications and features",
      description: "Key features of KMR in a metering unit.",
      items: [
        {
          title: "Flow regulation",
          text: "Controls the flow of the working fluid."
        },
        {
          title: "Adjustment",
          text: "The position of the regulating element is adjusted to suit the application."
        },
        {
          title: "Metering unit operation",
          text: "Used in group metering units."
        },
        {
          title: "Regulator replacement",
          text: "Replaces a standard RR flow regulator."
        },
        {
          title: "Industrial design",
          text: "Designed for process metering systems."
        },
        {
          title: "Maintenance",
          text: "Minimal maintenance requirements."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Equipment operation",
      title: "Operating principle",
      description: "The valve adjusts the position of its regulating element in the liquid stream to maintain the required flow rate within a group metering unit.",
      items: [
        {
          title: "Flow",
          text: "Liquid passes through the valve."
        },
        {
          title: "Position",
          text: "The regulating element changes the flow area."
        },
        {
          title: "Flow rate",
          text: "The flow rate of the working fluid changes."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Equipment documents",
      description: "Materials to help you learn about and select a component.",
      href: "/documents/?category=accessories",
      documentationTitle: "Component documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Components",
      title: "Related products",
      description: "Other components for Sputnik automatic group metering units.",
      ariaLabel: "Other metering unit components",
      previousLabel: "Previous component",
      nextLabel: "Next component",
      items: [
        {
          title: relatedProductTitles.ervip,
          image: ervipImage.src,
          alt: formatProductTitle(productTitles.ervip),
          href: "/products/accessories/ervip/"
        },
        {
          title: relatedProductTitles.urpd,
          image: urpdImage.src,
          alt: formatProductTitle(productTitles.urpd),
          href: "/products/accessories/urpd/"
        },
        {
          title: relatedProductTitles.psm,
          image: psmImage.src,
          alt: formatProductTitle(productTitles.psm),
          href: "/products/accessories/psm/"
        },
        {
          title: relatedProductTitles.gidroprivod,
          image: hydraulicDriveImage.src,
          alt: formatProductTitle(productTitles.gidroprivod),
          href: "/products/accessories/gidroprivod/"
        },
        {
          title: relatedProductTitles.separation,
          image: separationImage.src,
          alt: formatProductTitle(productTitles.separation),
          href: "/products/accessories/separation/"
        }
      ]
    },
    cta: {
      eyebrow: "Equipment selection",
      title: "Need components for a metering unit?",
      description: "Browse the full equipment range.",
      href: "/products/accessories/",
      label: "All components"
    }
  },
  gidroprivod: {
    shortName: "Hydraulic drive",
    category: {
      title: "Metering unit components",
      href: "/products/accessories/"
    },
    eyebrow: "Components for metering units",
    ...productTitles.gidroprivod,
    description: "Generates hydraulic pressure in the power cylinder of the PSM multiport well selector.",
    image: hydraulicDriveImage.src,
    imageAlt: "GP hydraulic drive for a well selector",
    photoLabel: "Enlarge photo: Hydraulic drive",
    photoCaption: "Hydraulic drive · equipment photo",
    primaryLabel: "Applications and features",
    note: "Component for Sputnik automatic group metering units",
    features: {
      eyebrow: "01 / Features",
      title: "Applications and features",
      description: "Key features of Hydraulic drive in a metering unit.",
      items: [
        {
          title: "PSM operation",
          text: "Actuates the well selector mechanism."
        },
        {
          title: "Hydraulic pressure",
          text: "Generates pressure in the power cylinder."
        },
        {
          title: "Industrial design",
          text: "Operates as part of an automated unit."
        },
        {
          title: "Reliability",
          text: "Designed to withstand the operating loads of the system."
        },
        {
          title: "Maintenance",
          text: "Designed for operation within an automatic group metering unit."
        },
        {
          title: "Compatibility",
          text: "Designed for the PSM multiport well selector."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Equipment operation",
      title: "Operating principle",
      description: "The hydraulic drive generates pressure in the hydraulic power cylinder. The resulting force moves the PSM well selector mechanism.",
      items: [
        {
          title: "Pressure",
          text: "The hydraulic drive pressurizes the working fluid."
        },
        {
          title: "Force",
          text: "The power cylinder converts pressure into motion."
        },
        {
          title: "Switching",
          text: "The PSM mechanism changes position."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Equipment documents",
      description: "Materials to help you learn about and select a component.",
      href: "/documents/?category=accessories",
      documentationTitle: "Component documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Components",
      title: "Related products",
      description: "Other components for Sputnik automatic group metering units.",
      ariaLabel: "Other metering unit components",
      previousLabel: "Previous component",
      nextLabel: "Next component",
      items: [
        {
          title: relatedProductTitles.ervip,
          image: ervipImage.src,
          alt: formatProductTitle(productTitles.ervip),
          href: "/products/accessories/ervip/"
        },
        {
          title: relatedProductTitles.urpd,
          image: urpdImage.src,
          alt: formatProductTitle(productTitles.urpd),
          href: "/products/accessories/urpd/"
        },
        {
          title: relatedProductTitles.psm,
          image: psmImage.src,
          alt: formatProductTitle(productTitles.psm),
          href: "/products/accessories/psm/"
        },
        {
          title: relatedProductTitles.kmr,
          image: kmrImage.src,
          alt: formatProductTitle(productTitles.kmr),
          href: "/products/accessories/kmr/"
        },
        {
          title: relatedProductTitles.separation,
          image: separationImage.src,
          alt: formatProductTitle(productTitles.separation),
          href: "/products/accessories/separation/"
        }
      ]
    },
    cta: {
      eyebrow: "Equipment selection",
      title: "Need components for a metering unit?",
      description: "Browse the full equipment range.",
      href: "/products/accessories/",
      label: "All components"
    }
  },
  separation: {
    shortName: "Separation vessel",
    category: {
      title: "Metering unit components",
      href: "/products/accessories/"
    },
    eyebrow: "Components for metering units",
    ...productTitles.separation,
    description: "Separates the oil and gas mixture into liquid and gas phases in Sputnik metering units.",
    image: separationImage.src,
    imageAlt: "Separation vessel for an automatic group metering unit",
    photoLabel: "Enlarge photo: Separation vessel",
    photoCaption: "Separation vessel · equipment photo",
    primaryLabel: "Applications and features",
    note: "Component for Sputnik automatic group metering units",
    features: {
      eyebrow: "01 / Features",
      title: "Applications and features",
      description: "Key features of Separation vessel in a metering unit.",
      items: [
        {
          title: "Phase separation",
          text: "Separates the oil and gas mixture into liquid and gas phases."
        },
        {
          title: "Metering unit operation",
          text: "Used in Sputnik metering units."
        },
        {
          title: "Gravity separation",
          text: "Separation occurs as the flow velocity changes."
        },
        {
          title: "Industrial design",
          text: "Designed for industrial process facilities."
        },
        {
          title: "Measurement process",
          text: "Prepares the phases for subsequent measurement."
        },
        {
          title: "Maintenance",
          text: "Operates as part of a well production metering system."
        }
      ]
    },
    principle: {
      eyebrow: "02 / Equipment operation",
      title: "Operating principle",
      description: "As the mixture passes through the vessel, its velocity changes. Gravity separates the liquid and gas phases for subsequent measurement.",
      items: [
        {
          title: "Inlet",
          text: "The oil and gas mixture enters the vessel."
        },
        {
          title: "Deceleration",
          text: "The flow velocity changes inside the vessel."
        },
        {
          title: "Separation",
          text: "Liquid and gas separate from each other."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Equipment documents",
      description: "Materials to help you learn about and select a component.",
      href: "/documents/?category=accessories",
      documentationTitle: "Component documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Components",
      title: "Related products",
      description: "Other components for Sputnik automatic group metering units.",
      ariaLabel: "Other metering unit components",
      previousLabel: "Previous component",
      nextLabel: "Next component",
      items: [
        {
          title: relatedProductTitles.ervip,
          image: ervipImage.src,
          alt: formatProductTitle(productTitles.ervip),
          href: "/products/accessories/ervip/"
        },
        {
          title: relatedProductTitles.urpd,
          image: urpdImage.src,
          alt: formatProductTitle(productTitles.urpd),
          href: "/products/accessories/urpd/"
        },
        {
          title: relatedProductTitles.psm,
          image: psmImage.src,
          alt: formatProductTitle(productTitles.psm),
          href: "/products/accessories/psm/"
        },
        {
          title: relatedProductTitles.kmr,
          image: kmrImage.src,
          alt: formatProductTitle(productTitles.kmr),
          href: "/products/accessories/kmr/"
        },
        {
          title: relatedProductTitles.gidroprivod,
          image: hydraulicDriveImage.src,
          alt: formatProductTitle(productTitles.gidroprivod),
          href: "/products/accessories/gidroprivod/"
        }
      ]
    },
    cta: {
      eyebrow: "Equipment selection",
      title: "Need components for a metering unit?",
      description: "Browse the full equipment range.",
      href: "/products/accessories/",
      label: "All components"
    }
  }
} satisfies Record<string, ProductDetailContent>;
