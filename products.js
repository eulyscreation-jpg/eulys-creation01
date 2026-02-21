
// Prices are in JMD
const PRODUCTS = [
  {
    id: 'tumbler',
    name: 'Tumbler',
    description: 'Stainless steel, custom design',
    variants: [
      { name: '20oz', price: 4000 },
      { name: '12oz', price: 3200 }
    ]
  },
  {
    id: 'sublimation-mugs',
    name: 'Sublimation Mugs',
    description: '11oz mugs – Magic or Regular',
    variants: [
      { name: '11oz Magic Mug', price: 3000 },
      { name: '11oz Regular Mug', price: 2500 }
    ]
  },
  { id: 'bobo-balloon', name: 'Bobo Balloon', price: 2500 },
  { id: 'bobo-balloon-basket', name: 'Bobo Balloon Basket', price: 9500 },
  {
    id: 'tshirt-printing',
    name: 'T‑Shirt Printing',
    description: 'Print size options',
    variants: [
      { name: '8.5×11', price: 800 },
      { name: '10×14', price: 1000 }
    ]
  },
  { id: 'dtf-logo-only', name: 'DTF Logo Printing Only', price: 650 },
  {
    id: 'shirts',
    name: 'Shirts',
    description: 'Choose size and shirt type',
    variantSets: [
      { key: 'Size', options: ['S','M','L','XL','XXL'] },
      { key: 'Shirt Type', options: [
        { label: 'Round Neck T‑Shirt', price: 1500 },
        { label: 'Polo', price: 3000 },
        { label: 'Polo Jersey', price: 300 }, // Confirm if 300 is correct
        { label: 'Oxford', price: 2900 }
      ]}
    ]
  },
  { id: 'plastic-jars-16', name: 'Plastic Jars (16oz)', price: 2300 },
  { id: 'plastic-jars-20', name: 'Plastic Jars (20oz)', price: 2500 },
  { id: 'tote-bag-beige', name: 'Tote Bags – beige', price: 2600 },
  { id: 'pillows', name: 'Pillows', price: 2500 },
  { id: 'dtf-ready-prints', name: 'DTF Ready Prints', price: 500 },
  { id: 'sublimation-puzzles', name: 'Sublimation Puzzles', price: 2000 },
  { id: 'rock-slate-frame', name: 'Rock Slate Picture Frame', price: 3000 },
  { id: 'sublimation-keyrings', name: 'Sublimation Keyrings', price: 500 }
];
