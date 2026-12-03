import { formatProductTitle, productTitles, relatedProductTitles } from '../productTitles';
import type { ProductDetailContent } from '../ProductDetail';
import oilImage from '../../../../images/products/product_3.webp';
import gasImage from '../../../../images/products/product_3_1.webp';
import waterImage from '../../../../images/products/product_3_2.webp';

export const products = {
  oil: {
    shortName: "SIKN",
    category: {
      title: "Measurement systems",
      href: "/products/measuring-system/"
    },
    eyebrow: "Oil measurement and metering",
    ...productTitles.oil,
    description: "A system for automated measurement of oil and petroleum product quantities and their key quality parameters.",
    image: oilImage.src,
    imageAlt: "SIKN oil quantity and quality measurement system",
    photoLabel: "Enlarge photo of the SIKN system",
    photoCaption: "SIKN · oil measurement system",
    primaryLabel: "System applications",
    note: "Quantity · quality · data transmission",
    features: {
      eyebrow: "01 / Applications",
      title: "SIKN capabilities",
      description: "Oil quantity measurement and quality monitoring.",
      items: [
        {
          title: "Quantity measurement",
          text: "Automated measurement of oil and petroleum product quantities."
        },
        {
          title: "Quality monitoring",
          text: "Measurement of oil density, viscosity and water content."
        },
        {
          title: "Fluid parameters",
          text: "Measurement of working fluid pressure and temperature."
        },
        {
          title: "Sampling",
          text: "Collection of a composite oil sample for quality monitoring."
        },
        {
          title: "Data transmission",
          text: "Transmission of results to the automation system and operator workstation."
        },
        {
          title: "Configuration",
          text: "Supports volumetric, mass or ultrasonic flowmeters."
        }
      ]
    },
    principle: {
      eyebrow: "02 / System operation",
      title: "Measurement and data processing",
      description: "The system measures oil quantity, monitors its properties and transmits the results to the automation system.",
      items: [
        {
          title: "Measurement",
          text: "Flowmeters determine the quantity of oil passing through the system."
        },
        {
          title: "Quality monitoring",
          text: "Instruments and sampling equipment provide data on composition and properties."
        },
        {
          title: "Operator workstation",
          text: "Results are archived and displayed to the operator."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on measurement systems.",
      href: "/documents/?category=measuring-system",
      documentationTitle: "Measurement system documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Measurement systems",
      title: "Related products",
      description: "Gas and water measurement systems.",
      ariaLabel: "Other measurement systems",
      previousLabel: "Previous system",
      nextLabel: "Next system",
      items: [
        {
          title: relatedProductTitles.gas,
          image: gasImage.src,
          alt: formatProductTitle(productTitles.gas),
          href: "/products/measuring-system/gas/"
        },
        {
          title: relatedProductTitles.water,
          image: waterImage.src,
          alt: formatProductTitle(productTitles.water),
          href: "/products/measuring-system/water/"
        }
      ]
    },
    cta: {
      eyebrow: "System selection",
      title: "Need a system for another fluid?",
      description: "Browse all measurement systems.",
      href: "/products/measuring-system/",
      label: "All systems"
    }
  },
  gas: {
    shortName: "SIKG",
    category: {
      title: "Measurement systems",
      href: "/products/measuring-system/"
    },
    eyebrow: "Gas measurement and metering",
    ...productTitles.gas,
    description: "A system for automated metering of natural and petroleum gas, including component composition analysis during transport, storage and processing.",
    image: gasImage.src,
    imageAlt: "SIKG gas quantity measurement system",
    photoLabel: "Enlarge photo of the SIKG system",
    photoCaption: "SIKG · gas measurement system",
    primaryLabel: "System applications",
    note: "Metering · composition monitoring · data transmission",
    features: {
      eyebrow: "01 / Applications",
      title: "SIKG capabilities",
      description: "Data on gas quantity, composition and process parameters.",
      items: [
        {
          title: "Gas metering",
          text: "Automated metering of natural and petroleum gas."
        },
        {
          title: "Custody transfer metering",
          text: "Data for commercial settlements between companies."
        },
        {
          title: "Composition monitoring",
          text: "Determination of gas component composition."
        },
        {
          title: "Applications",
          text: "Operation at integrated gas treatment units and transfer points between gas production and transmission companies."
        },
        {
          title: "Flow parameters",
          text: "Measurement of gas pressure, temperature and other parameters."
        },
        {
          title: "Data transmission",
          text: "Transmission of data to dispatch and process monitoring systems."
        }
      ]
    },
    principle: {
      eyebrow: "02 / System configuration",
      title: "Typical system components",
      description: "The SIKG configuration is selected to suit the working fluid, process layout and site metering requirements.",
      items: [
        {
          title: "Flow measurement",
          text: "Gas flowmeters and flow computers."
        },
        {
          title: "Fluid monitoring",
          text: "Pressure regulators and gas composition analyzers."
        },
        {
          title: "Data processing",
          text: "Control hardware and software."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on measurement systems.",
      href: "/documents/?category=measuring-system",
      documentationTitle: "Measurement system documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Measurement systems",
      title: "Related products",
      description: "Oil and water measurement systems.",
      ariaLabel: "Other measurement systems",
      previousLabel: "Previous system",
      nextLabel: "Next system",
      items: [
        {
          title: relatedProductTitles.oil,
          image: oilImage.src,
          alt: formatProductTitle(productTitles.oil),
          href: "/products/measuring-system/oil/"
        },
        {
          title: relatedProductTitles.water,
          image: waterImage.src,
          alt: formatProductTitle(productTitles.water),
          href: "/products/measuring-system/water/"
        }
      ]
    },
    cta: {
      eyebrow: "System selection",
      title: "Need a system for another fluid?",
      description: "Browse all measurement systems.",
      href: "/products/measuring-system/",
      label: "All systems"
    }
  },
  water: {
    shortName: "SIKV",
    category: {
      title: "Measurement systems",
      href: "/products/measuring-system/"
    },
    eyebrow: "Water measurement and metering",
    ...productTitles.water,
    description: "An integrated set of instruments and equipment for measuring water mass or volumetric flow rate, pressure and temperature.",
    image: waterImage.src,
    imageAlt: "SIKV water quantity measurement system",
    photoLabel: "Enlarge photo of the SIKV system",
    photoCaption: "SIKV · water measurement system",
    primaryLabel: "System applications",
    note: "Flow rate · pressure · temperature",
    features: {
      eyebrow: "01 / Applications",
      title: "SIKV capabilities",
      description: "Water flow and parameter data for process metering.",
      items: [
        {
          title: "Flow measurement",
          text: "Measurement of water mass or volumetric flow rate."
        },
        {
          title: "Flow parameters",
          text: "Monitoring of water pressure and temperature."
        },
        {
          title: "Process metering",
          text: "Used in production, transport and treatment systems."
        },
        {
          title: "Data transmission",
          text: "Transmission of measured parameters to the automation system."
        },
        {
          title: "Data archiving",
          text: "Storage of measurement results for subsequent analysis."
        },
        {
          title: "Monitoring",
          text: "Real-time monitoring of system operation."
        }
      ]
    },
    principle: {
      eyebrow: "02 / System configuration",
      title: "Typical system components",
      description: "Measurement equipment, information processing and process piping operate as a single system.",
      items: [
        {
          title: "Metering lines",
          text: "Metering line block (BIL)."
        },
        {
          title: "Information processing",
          text: "Information processing system (SOI)."
        },
        {
          title: "Process piping",
          text: "Process and drain piping."
        }
      ]
    },
    resources: {
      eyebrow: "03 / Materials",
      title: "Documentation",
      description: "View materials on measurement systems.",
      href: "/documents/?category=measuring-system",
      documentationTitle: "Measurement system documentation",
      documents: []
    },
    related: {
      eyebrow: "04 / Measurement systems",
      title: "Related products",
      description: "Oil and gas measurement systems.",
      ariaLabel: "Other measurement systems",
      previousLabel: "Previous system",
      nextLabel: "Next system",
      items: [
        {
          title: relatedProductTitles.oil,
          image: oilImage.src,
          alt: formatProductTitle(productTitles.oil),
          href: "/products/measuring-system/oil/"
        },
        {
          title: relatedProductTitles.gas,
          image: gasImage.src,
          alt: formatProductTitle(productTitles.gas),
          href: "/products/measuring-system/gas/"
        }
      ]
    },
    cta: {
      eyebrow: "System selection",
      title: "Need a system for another fluid?",
      description: "Browse all measurement systems.",
      href: "/products/measuring-system/",
      label: "All systems"
    }
  }
} satisfies Record<string, ProductDetailContent>;
