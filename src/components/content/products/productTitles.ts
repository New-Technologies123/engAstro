// Approved product names from the original navigation, shared by menus and page headings.
export const productTitles = {
  stationary: {
    title: "\"Sputnik-massomer NT.1\"",
    accent: "the stationary automated group metering skid"
  },
  mobile: {
    title: "\"Sputnik-massomer NT.1\"",
    accent: "the mobile automated group metering skid"
  },
  ervip: {
    title: "Vortex flow meter",
    accent: "ERVIP"
  },
  urpd: {
    title: "Differential pressure",
    accent: "adjusting device"
  },
  psm: {
    title: "Multi-stream switching",
    accent: "manifold"
  },
  kmr: {
    title: "Magnetically adjusted",
    accent: "flow control valve"
  },
  gidroprivod: {
    title: "Hydraulic",
    accent: "drive"
  },
  separation: {
    title: "Separation",
    accent: "tank"
  },
  oil: {
    title: "Crude oil",
    accent: "custody transfer metering system"
  },
  gas: {
    title: "Gas",
    accent: "custody transfer metering system"
  },
  water: {
    title: "Water quantity",
    accent: "metering system"
  },
  launch: {
    title: "Pig launcher and receiver",
    accent: "of intratubal cleaning and diagnostic facilities"
  },
  block: {
    title: "Valve",
    accent: "manifold"
  },
  cleaning: {
    title: "Tubing String",
    accent: "Clarifier"
  },
  dosing: {
    title: "Chemical injection",
    accent: "skid"
  },
  internal: {
    title: "Modular internal and external",
    accent: "pumping station"
  },
  multiphase: {
    title: "Modular multiphase",
    accent: "pump station"
  }
} as const;

// Compact labels used only in related-product cards.
export const relatedProductTitles = {
  stationary: 'Stationary metering skid',
  mobile: 'Mobile metering skid',
  ervip: 'ERVIP flow meter',
  urpd: 'URPD',
  psm: 'PSM',
  kmr: 'KMR',
  gidroprivod: 'Hydraulic drive',
  separation: 'Separation tank',
  oil: 'Oil metering (SIKN)',
  gas: 'Gas metering (SIKG)',
  water: 'Water metering (SIKV)',
  launch: 'Pig launcher / receiver',
  block: 'Valve manifold',
  cleaning: 'Tubing clarifier',
  dosing: 'Chemical injection skid',
  internal: 'Oil pumping station',
  multiphase: 'Multiphase pump station',
} as const satisfies Record<keyof typeof productTitles, string>;

export const productCategoryTitles = {
  accountingSystem: {
    title: "Automated group",
    accent: "metering unit"
  },
  accessories: {
    title: "Components for",
    accent: "automated group metering system"
  },
  measuringSystem: {
    title: "Hydrocarbon and formation fluid",
    accent: "metering system"
  },
  preparationSystems: {
    title: "Oil, gas and water",
    accent: "treatment systems"
  },
  pumpingStations: {
    title: "Oil, water and petroleum products",
    accent: "pumping stations"
  }
} as const;

export const formatProductTitle = ({ title, accent }: { title: string; accent: string }) =>
  `${title} ${accent}`;
