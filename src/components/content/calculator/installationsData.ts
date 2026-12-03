export const installations = [
    {
      id: 1,
      name: 'Metering unit',
      quantityOptions: [
        { label: 1, price: 14000000 },
        { label: 4, price: 15000000 },
        { label: 6, price: 16000000 },
        { label: 8, price: 18000000 },
        { label: 10, price: 19000000 },
        { label: 12, price: 20000000 },
        { label: 14, price: 21000000 }
      ],
      heatingOptions: [
        { label: '40', price: 0 },
        { label: '63', price: 500000 }
      ],
      volumeOptions: [
        { label: '400', price: 561324 },
        { label: '800', price: 1100000 },
        { label: '1500', price: 1300000 }
      ],
      densityOptions: [
        { label: 'Single-sided', price: 0 },
        { label: 'Double-sided', price: 0 }
      ],      
      max_gasOptions: [
        { label: 'Not required', price: 0 },
        { label: 'Up to 40 000', price: 0 },
        { label: 'Over 40 000 up to 80 000', price: 0 },
        { label: 'Over 80 000 up to 150 000', price: 0 },
        { label: 'Over 150 000 up to 300 000', price: 0 },
        { label: 'Over 300 000 up to 500 000', price: 0 }
      ],
      max_gas_1Options: [
        { label: 'Not required', price: 0 },
        { label: 'Up to 500 000', price: 0 },
        { label: 'Over 500 000 up to 1 500 000', price: 0 }
      ],
      // pressureOptions: [
      //   { label: '5х3,1', price: 1700000 },
      //   { label: '5,5х3,1', price: 1850000 },
      //   { label: '6х3,1', price: 2000000 },
      //   { label: '6,5х3,1', price: 2150000 },
      //   { label: '7х3,1', price: 2300000 },
      //   { label: '7,5х3,1', price: 2450000 },
      //   { label: '8х3,1', price: 2600000 },
      //   { label: '8,5х3,1', price: 2750000 },
      //   { label: '9х3,1', price: 2900000 },
      //   { label: '9,5х3,1', price: 3050000 },
      //   { label: '10х3,1', price: 3200000 },
      //   { label: '10,5х3,1', price: 3350000 },
      //   { label: '11х3,1', price: 3500000 },
      //   { label: '11,5х3,1', price: 3650000 },
      //   { label: '12х3,1', price: 3800000 },
      //   { label: '12,5х3,1', price: 3950000 }
      // ],
      // pressure1Options: [
      //   { label: 'Not required', price: 0 },
      //   { label: '3х3,1', price: 465000 },
      //   { label: '4х3,1', price: 620000 },
      //   { label: '6х3,1', price: 930000 }
      // ],
      pollutionOptions: [
        { label: 'No water cut meter', price: 0 },
        { label: 'Microwave water cut meter', price: 300000 },
        { label: 'Optical water cut meter', price: 800000 },
        { label: 'Capacitance water cut meter', price: 300000 },
        { label: 'Combined water cut meter (capacitance + optical)', price: 800000 }
      ],
      vagometer1Options: [
        { label: 'Not required', price: 0 },
        { label: 'EMIS-MASS liquid flow meter', price: 296000 },
        { label: 'ERVIP flow meter ', price: 120000 },
        { label: 'Micro Motion liquid flow meter ', price: 2000000 },
        { label: 'Multiphase flow meter', price: 20000000 }
      ],
      vagometerOptions: [
        { label: 'Not required', price: 0 },
        { label: 'ERVIP flow meter ', price: 120000 },
        { label: 'SVG.M vortex flow meter', price: 290000 }
      ],      
      vagometer2Options: [
        { label: 'Not required', price: 0 },
        { label: 'ERVIP flow meter ', price: 120000 },       
        { label: 'TOR50 (redundant liquid meter) ', price: 35000 }
      ],      
      closetOptions: [
        { label: 'Control cabinet', price: 350000 },
        { label: 'Power cabinet', price: 120000 },
        { label: 'Fire alarm cabinet', price: 90000 }
      ],
      fittingsOptions: [
        { label: 'Wedge gate valves', price: 0 },
        { label: 'Disc gate valves', price: 0 }
      ]
    }
  ];