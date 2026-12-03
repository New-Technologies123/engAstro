import { formatProductTitle, productCategoryTitles, productTitles } from '../content/products/productTitles';

/* ===== ДАННЫЕ МЕНЮ ===== */
export const menuData = [
    {
        title: 'Products',
        url: '/products/',
        pageType: 'products',
        children: [
            {
                title: formatProductTitle(productCategoryTitles.accountingSystem),
                url: '/products/accounting-system/',
                children: [
                    {
                        title: formatProductTitle(productTitles.stationary),
                        url: '/products/accounting-system/stationary/',
                    },
                    {
                        title: formatProductTitle(productTitles.mobile),
                        url: '/products/accounting-system/mobile/',
                    },
                ],
            },
            {
                title: formatProductTitle(productCategoryTitles.accessories),
                url: '/products/accessories/',
                children: [
                    {
                        title: formatProductTitle(productTitles.ervip),
                        url: '/products/accessories/ervip/',
                    },
                    {
                        title: formatProductTitle(productTitles.urpd),
                        url: '/products/accessories/urpd/',
                    },
                    {
                        title: formatProductTitle(productTitles.psm),
                        url: '/products/accessories/psm/',
                    },
                    {
                        title: formatProductTitle(productTitles.kmr),
                        url: '/products/accessories/kmr/',
                    },
                    {
                        title: formatProductTitle(productTitles.gidroprivod),
                        url: '/products/accessories/gidroprivod/',
                    },
                    {
                        title: formatProductTitle(productTitles.separation),
                        url: '/products/accessories/separation/',
                    },
                ],
            },
            {
                title: formatProductTitle(productCategoryTitles.measuringSystem),
                url: '/products/measuring-system/',
                children: [
                    {
                        title: formatProductTitle(productTitles.oil),
                        url: '/products/measuring-system/oil/',
                    },
                    {
                        title: formatProductTitle(productTitles.gas),
                        url: '/products/measuring-system/gas/',
                    },
                    {
                        title: formatProductTitle(productTitles.water),
                        url: '/products/measuring-system/water/',
                    },
                ],
            },
            {
                title: formatProductTitle(productCategoryTitles.preparationSystems),
                url: '/products/preparation-systems/',
                children: [
                    {
                        title: formatProductTitle(productTitles.launch),
                        url: '/products/preparation-systems/launch/',
                    },
                    {
                        title: formatProductTitle(productTitles.block),
                        url: '/products/preparation-systems/block/',
                    },
                    {
                        title: formatProductTitle(productTitles.cleaning),
                        url: '/products/preparation-systems/cleaning/',
                    },
                    {
                        title: formatProductTitle(productTitles.dosing),
                        url: '/products/preparation-systems/dosing/',
                    },
                ],
            },
            {
                title: formatProductTitle(productCategoryTitles.pumpingStations),
                url: '/products/pumping-stations/',
                children: [
                    {
                        title: formatProductTitle(productTitles.internal),
                        url: '/products/pumping-stations/internal/',
                    },
                    {
                        title: formatProductTitle(productTitles.multiphase),
                        url: '/products/pumping-stations/multiphase/',
                    },
                ],
            },
        ],
    },
    {
        title: 'Services',
        url: '/services/',
        pageType: 'services',
        children: [
            { title: 'Maintenance, overhaul services and technical upgrade of the «SPUTNIK» Automated group metering skid', url: '/services/repair', },
            { title: 'Well flow rate measurement with a mobile metering skid', url: '/services/metering' },
            { title: 'Tubing String Clarifier Maintenance', url: '/services/service' },
            { title: 'Oil Well Dewaxing Services', url: '/services/dewaxing' },
        ],
    },
];
