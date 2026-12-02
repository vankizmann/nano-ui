import { withBase } from "vitepress";

// Shared data for the live demos. An example in docs/examples imports the
// lists it offers or shows from "@demo-data" and returns them from a computed.
// The lists between the region markers are printed on the "Demo data" page of
// the guide (docs/guide/demo-data.md), so a reader can look up what an import
// holds; add a row to the table there when adding a list here. Below them are
// the large row sets for tables and the virtual scroller.

// #region lists
export const Sizes = {
    'xs': 'XS', 'sm': 'SM', 'md': 'MD', 'lg': 'LG', 'xl': 'XL',
};

export const Types = {
    'primary': 'Primary', 'secondary': 'Secondary', 'success': 'Success',
    'warning': 'Warning', 'danger': 'Danger', 'info': 'Info', 'default': 'Default',
};

export const Variants = {
    'primary': 'Primary', 'secondary': 'Secondary', 'success': 'Success',
    'warning': 'Warning', 'danger': 'Danger', 'info': 'Info',
};

export const Aligns = {
    'vertical': 'Vertical', 'horizontal': 'Horizontal',
};

export const Triggers = {
    'click': 'Click', 'hover': 'Hover',
};

export const Icons = {
    'fa fa-search': 'Search', 'fa fa-star': 'Star', 'fa fa-check': 'Check',
    'fa fa-trash': 'Trash',
};

export const DrawerPositions = {
    'left': 'Left',
    'right': 'Right',
};

export const Positions = {
    'before': 'Before', 'after': 'After',
};

export const Kinds = {
    'classic': 'Classic', 'fieldset': 'Fieldset',
};

export const NativeTypes = {
    'text': 'Text', 'password': 'Password', 'email': 'Email', 'number': 'Number',
};

export const NumberFormats = {
    ':count': 'Plain', '$:count': 'Dollar', ':count €': 'Euro', ':count %': 'Percent',
};

export const Counts = {
    'One': 1, 'Two': 2, 'Three': 3,
};

export const Roles = {
    admin: 'Admin', editor: 'Editor', viewer: 'Viewer',
};

export const Languages = {
    en: 'English', de: 'German', fr: 'French',
};

export const Options = {
    'option1': 'Option 1',
    'option2': 'Option 2',
    'option3': 'Option 3',
    'option4': 'Option 4',
    'option5': 'Option 5',
};

export const Users = [
    { id: 1, name: 'Ada Lovelace' },
    { id: 2, name: 'Grace Hopper' },
    { id: 3, name: 'Alan Turing' },
    { id: 4, name: 'Margaret Hamilton' },
];

export const CascaderOptions = [
    {
        value: 'electronics',
        label: 'Electronics',
        children: [
            {
                value: 'smartphones',
                label: 'Smartphones',
                children: [
                    { value: 'apple', label: 'Apple' },
                    { value: 'samsung', label: 'Samsung' },
                    { value: 'xiaomi', label: 'Xiaomi' },
                ],
            },
            {
                value: 'laptops',
                label: 'Laptops',
                children: [
                    { value: 'dell', label: 'Dell' },
                    { value: 'hp', label: 'HP' },
                    { value: 'lenovo', label: 'Lenovo' },
                ],
            },
        ],
    },
    {
        value: 'clothing',
        label: 'Clothing',
        children: [
            {
                value: 'mens',
                label: 'Men\'s',
                children: [
                    { value: 'shirts', label: 'Shirts' },
                    { value: 'pants', label: 'Pants' },
                    { value: 'shoes', label: 'Shoes' },
                ],
            },
            {
                value: 'womens',
                label: 'Women\'s',
                children: [
                    { value: 'dresses', label: 'Dresses' },
                    { value: 'skirts', label: 'Skirts' },
                    { value: 'womens-shoes', label: 'Shoes' },
                ],
            },
        ],
    },
];

export const DurationOptions = [
    60, 300, 900, 1800, 3600, 7200, 86400,
];

export const TransferOptions = [
    { id: 1, label: 'Option 1' },
    { id: 2, label: 'Option 2' },
    { id: 3, label: 'Option 3' },
    { id: 4, label: 'Option 4' },
    { id: 5, label: 'Option 5' },
    { id: 6, label: 'Option 6' },
    { id: 7, label: 'Option 7' },
    { id: 8, label: 'Option 8' },
];

export const Countries = [
    { code: 'at', name: 'Austria' },
    { code: 'be', name: 'Belgium' },
    { code: 'dk', name: 'Denmark' },
    { code: 'fr', name: 'France' },
    { code: 'de', name: 'Germany' },
    { code: 'it', name: 'Italy' },
    { code: 'nl', name: 'Netherlands' },
    { code: 'es', name: 'Spain' },
];

export const SliderSteps = [
    0, 1, 2,
];

export const SliderLabels = [
    'Low', 'Medium', 'High',
];

export const Tags = [
    { label: 'JavaScript', type: 'warning', icon: 'fab fa-js' },
    { label: 'Python', type: 'primary', icon: 'fab fa-python' },
    { label: 'HTML', type: 'danger', icon: 'fab fa-html5' },
    { label: 'CSS', type: 'info', icon: 'fab fa-css3-alt' },
    { label: 'Vue.js', type: 'success', icon: 'fab fa-vuejs' },
];

export const Colors = Array.from({ length: 19 }, (value, index) => index + 1);

export const PreviewFiles = {
    image: 'https://github.com/vankizmann/coloa/blob/main/demo/test.jpg?raw=true',
    video: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    document: 'document.pdf',
};

export const FormConfig = {
    'NFormItem:name': {
        props: { label: 'Name' },
        content: {
            'NInput': { binds: { modelValue: '$model.name' } },
        },
    },
    'NFormItem:newsletter': {
        props: { label: 'Newsletter' },
        content: {
            'NSwitch': { binds: { modelValue: '$model.newsletter' }, content: 'Send me the newsletter' },
        },
    },
    'NFormItem:email': {
        vIf: '$model.newsletter',
        props: { label: 'Email' },
        content: {
            'NInput': { binds: { modelValue: '$model.email' }, props: { placeholder: 'you@example.com' } },
        },
    },
};

export const NotifyPositions = {
    'top-start': 'Top start', 'top-center': 'Top center', 'top-end': 'Top end',
    'bottom-start': 'Bottom start', 'bottom-center': 'Bottom center', 'bottom-end': 'Bottom end',
};

export const PopoverPositions = {
    'top-start': 'Top start', 'top-center': 'Top center', 'top-end': 'Top end',
    'bottom-start': 'Bottom start', 'bottom-center': 'Bottom center', 'bottom-end': 'Bottom end',
    'left-start': 'Left start', 'left-center': 'Left center', 'left-end': 'Left end',
    'right-start': 'Right start', 'right-center': 'Right center', 'right-end': 'Right end',
};

export const ScopeConfig = {
    'NFormItem:count': {
        props: { label: 'Count' },
        content: {
            'NInputNumber': { binds: { modelValue: '$model.count' }, props: { max: '$scope.limit' } },
        },
    },
    'NFormItem:reset': {
        content: {
            'NButton': {
                props: { type: 'primary', disabled: '!$model.count' },
                events: {
                    click: function () {
                        // Handlers run with the scope object as this.
                        this.reset();
                    },
                },
                content: 'Reset',
            },
        },
    },
};

export const ResizerGroup = ['panels'];
// #endregion lists

export const RegionList : any[] = [
    {
        'name': 'Baden-Württemberg',
        'population': '11.070.000',
        'size': '35.751 qkm',
        'flag': withBase('/demo/baden-wuerttemberg.png'),
        'cities': [
            {
                name: 'Stuttgart',
                population: '635.000',
                size: '207,4 qkm',
                flag: withBase('/demo/baden-wuerttemberg.png')
            },
            {
                name: 'Karlsruhe',
                population: '313.000',
                size: '173,5 qkm',
                flag: withBase('/demo/baden-wuerttemberg.png')
            },
            {
                name: 'Mannheim',
                population: '309.000',
                size: '145 qkm',
                flag: withBase('/demo/baden-wuerttemberg.png')
            }
        ]
    },
    {
        'name': 'Bayern',
        'population': '13.140.000',
        'size': '70.542 qkm',
        'flag': withBase('/demo/bayern.png'),
        'cities': [
            {
                name: 'München',
                population: '1.472.000',
                size: '310,7 qkm',
                flag: withBase('/demo/bayern.png'),
            },
            {
                name: 'Nürnberg',
                population: '518.000',
                size: '186,5 qkm',
                flag: withBase('/demo/bayern.png'),
            },
            {
                name: 'Augsburg',
                population: '296.000',
                size: '147,8 qkm',
                flag: withBase('/demo/bayern.png'),
            }
        ]
    },
    {
        'name': 'Berlin',
        'population': '3.670.000',
        'size': '891,7 qkm',
        'flag': withBase('/demo/berlin.png'),
        'cities': [
            {
                name: 'Berlin',
                population: '3.670.000',
                size: '891,7 qkm',
                flag: withBase('/demo/berlin.png'),
            }
        ]
    },
    {
        'name': 'Brandenburg',
        'population': '2.531.000',
        'size': '29.654 qkm',
        'flag': withBase('/demo/brandenburg.png'),
        'cities': [
            {
                name: 'Potsdam',
                population: '182.000',
                size: '188,2 qkm',
                flag: withBase('/demo/brandenburg.png'),
            },
            {
                name: 'Cottbus',
                population: '100.000',
                size: '164,2 qkm',
                flag: withBase('/demo/brandenburg.png'),
            },
            {
                name: 'Brandenburg an der Havel',
                population: '72.000',
                size: '228,8 qkm',
                flag: withBase('/demo/brandenburg.png'),
            }
        ]
    },
    {
        'name': 'Bremen',
        'population': '680.000',
        'size': '419,4 qkm',
        'flag': withBase('/demo/bremen.png'),
        'cities': [
            {
                name: 'Bremen',
                population: '569.000',
                size: '326,7 qkm',
                flag: withBase('/demo/bremen.png'),
            },
            {
                name: 'Bremerhaven',
                population: '113.000',
                size: '93,8 qkm',
                flag: withBase('/demo/bremen.png'),
            }
        ]
    },
    {
        'name': 'Hamburg',
        'population': '1.841.000',
        'size': '755,2 qkm',
        'flag': withBase('/demo/hamburg.png'),
        'cities': [
            {
                name: 'Hamburg',
                population: '1.841.000',
                size: '755,2 qkm',
                flag: withBase('/demo/hamburg.png'),
            }
        ]
    },
    {
        'name': 'Hessen',
        'population': '6.288.000',
        'size': '21.115 qkm',
        'flag': withBase('/demo/hessen.png'),
        'cities': [
            {
                name: 'Frankfurt am Main',
                population: '763.000',
                size: '248,3 qkm',
                flag: withBase('/demo/hessen.png'),
            },
            {
                name: 'Wiesbaden',
                population: '278.000',
                size: '203,9 qkm',
                flag: withBase('/demo/hessen.png'),
            },
            {
                name: 'Kassel',
                population: '202.000',
                size: '106,8 qkm',
                flag: withBase('/demo/hessen.png'),
            }
        ]
    },
    {
        'name': 'Niedersachsen',
        'population': '8.003.000',
        'size': '47.709 qkm',
        'flag': withBase('/demo/niedersachsen.png'),
        'cities': [
            {
                name: 'Hannover',
                population: '534.000',
                size: '204 qkm',
                flag: withBase('/demo/niedersachsen.png'),
            },
            {
                name: 'Braunschweig',
                population: '249.000',
                size: '192 qkm',
                flag: withBase('/demo/niedersachsen.png'),
            },
            {
                name: 'Oldenburg',
                population: '169.000',
                size: '102,9 qkm',
                flag: withBase('/demo/niedersachsen.png'),
            }
        ]
    },
    {
        'name': 'Mecklenburg-Vorpommern',
        'population': '1.610.000',
        'size': '23.294 qkm',
        'flag': withBase('/demo/mecklenburg-vorpommern.png'),
        'cities': [
            {
                name: 'Rostock',
                population: '209.000',
                size: '181,4 qkm',
                flag: withBase('/demo/mecklenburg-vorpommern.png'),
            },
            {
                name: 'Schwerin',
                population: '95.000',
                size: '130,5 qkm',
                flag: withBase('/demo/mecklenburg-vorpommern.png'),
            },
            {
                name: 'Neubrandenburg',
                population: '64.000',
                size: '85,7 qkm',
                flag: withBase('/demo/mecklenburg-vorpommern.png'),
            }
        ]
    },
    {
        'name': 'Nordrhein-Westfalen',
        'population': '17.930.000',
        'size': '34.110 qkm',
        'flag': withBase('/demo/nordrhein-westphalen.png'),
        'cities': [
            {
                name: 'Köln',
                population: '1.087.000',
                size: '405,2 qkm',
                flag: withBase('/demo/nordrhein-westphalen.png'),
            },
            {
                name: 'Düsseldorf',
                population: '619.000',
                size: '217,4 qkm',
                flag: withBase('/demo/nordrhein-westphalen.png'),
            },
            {
                name: 'Dortmund',
                population: '587.000',
                size: '280,7 qkm',
                flag: withBase('/demo/nordrhein-westphalen.png'),
            }
        ]
    },
    {
        'name': 'Rheinland-Pfalz',
        'population': '4.093.000',
        'size': '19.854 qkm',
        'flag': withBase('/demo/rheinland-pfalz.png'),
        'cities': [
            {
                name: 'Mainz',
                population: '218.000',
                size: '97,8 qkm',
                flag: withBase('/demo/rheinland-pfalz.png'),
            },
            {
                name: 'Ludwigshafen',
                population: '172.000',
                size: '77,7 qkm',
                flag: withBase('/demo/rheinland-pfalz.png'),
            },
            {
                name: 'Koblenz',
                population: '114.000',
                size: '105,2 qkm',
                flag: withBase('/demo/rheinland-pfalz.png'),
            }
        ]
    },
    {
        'name': 'Saarland',
        'population': '983.000',
        'size': '2.570 qkm',
        'flag': withBase('/demo/saarland.png'),
        'cities': [
            {
                name: 'Saarbrücken',
                population: '181.000',
                size: '167,1 qkm',
                flag: withBase('/demo/saarland.png'),
            },
            {
                name: 'Neunkirchen',
                population: '46.000',
                size: '75,1 qkm',
                flag: withBase('/demo/saarland.png'),
            },
            {
                name: 'Homburg',
                population: '42.000',
                size: '82,7 qkm',
                flag: withBase('/demo/saarland.png'),
            }
        ]
    },
    {
        'name': 'Sachsen',
        'population': '4.056.000',
        'size': '18.449 qkm',
        'flag': withBase('/demo/sachsen.png'),
        'cities': [
            {
                name: 'Leipzig',
                population: '593.000',
                size: '297,4 qkm',
                flag: withBase('/demo/sachsen.png'),
            },
            {
                name: 'Dresden',
                population: '554.000',
                size: '328,3 qkm',
                flag: withBase('/demo/sachsen.png'),
            },
            {
                name: 'Chemnitz',
                population: '247.000',
                size: '221 qkm',
                flag: withBase('/demo/sachsen.png'),
            }
        ]
    },
    {
        'name': 'Sachsen-Anhalt',
        'population': '2.180.000',
        'size': '20.454 qkm',
        'flag': withBase('/demo/sachsen-anhalt.png'),
        'cities': [
            {
                name: 'Halle (Saale)',
                population: '238.000',
                size: '135 qkm',
                flag: withBase('/demo/sachsen-anhalt.png'),
            },
            {
                name: 'Magdeburg',
                population: '238.000',
                size: '201 qkm',
                flag: withBase('/demo/sachsen-anhalt.png'),
            },
            {
                name: 'Dessau-Roßlau',
                population: '80.000',
                size: '245 qkm',
                flag: withBase('/demo/sachsen-anhalt.png'),
            }
        ]
    },
    {
        'name': 'Schleswig-Holstein',
        'population': '2.910.000',
        'size': '15.804 qkm',
        'flag': withBase('/demo/schleswig-holstein.png'),
        'cities': [
            {
                name: 'Kiel',
                population: '248.000',
                size: '118,6 qkm',
                flag: withBase('/demo/schleswig-holstein.png'),
            },
            {
                name: 'Lübeck',
                population: '217.000',
                size: '214,2 qkm',
                flag: withBase('/demo/schleswig-holstein.png'),
            },
            {
                name: 'Flensburg',
                population: '90.000',
                size: '56,7 qkm',
                flag: withBase('/demo/schleswig-holstein.png'),
            }
        ]
    },
    {
        'name': 'Thüringen',
        'population': '2.133.000',
        'size': '16.202 qkm',
        'flag': withBase('/demo/thueringen.png'),
        'cities': [
            {
                name: 'Erfurt',
                population: '214.000',
                size: '269,2 qkm',
                flag: withBase('/demo/thueringen.png'),
            },
            {
                name: 'Jena',
                population: '111.000',
                size: '114,8 qkm',
                flag: withBase('/demo/thueringen.png'),
            },
            {
                name: 'Gera',
                population: '94.000',
                size: '152 qkm',
                flag: withBase('/demo/thueringen.png'),
            }
        ]
    }
];

let counter = 0;

const uid = () : string => {
    return 'demo-' + (++ counter);
};

// The regions and their cities as one flat list with ids, split in two
// halves, for demos that need two lists (transfer, draggable).
export function chunkedList() : any[][] {

    const items = RegionList.map((region) => {

        const cities = region.cities.map((city : any) => {
            return {
                id: uid(), ...city,
            };
        });

        return {
            id: uid(), ...region, cities: cities,
        };
    });

    const half = Math.ceil(items.length / 2);

    return [
        items.slice(0, half),
        items.slice(half),
    ];
}

const cache : any = {};

export function largeList(count : number = 10000) : any[] {

    if ( cache[count] ) {
        return cache[count];
    }

    const items = Array.from({ length: count }, (value, index) => {
        return {
            id: uid(), name: `Item with index (${index})`, image: `https://picsum.photos/300/300.jpg?${index}`,
        };
    });

    return cache[count] = items;
}