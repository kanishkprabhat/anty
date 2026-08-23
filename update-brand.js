const fs = require('fs');
const path = require('path');

const updates = [
  {
    file: 'src/app/contact/page.tsx',
    replacements: [
      { from: 'care@lumierecandles.com', to: 'care@noorandwick.com' },
      { from: 'partnerships@lumierecandles.com', to: 'partnerships@noorandwick.com' }
    ]
  },
  {
    file: 'src/app/about/page.tsx',
    replacements: [
      { from: 'alt="LUMIÈRE Studio"', to: 'alt="Noor&Wick Studio"' },
      { from: 'LUMIÈRE was founded', to: 'Noor&amp;Wick was founded' }
    ]
  },
  {
    file: 'src/app/layout.tsx',
    replacements: [
      { from: 'title: "LUMIÈRE | Premium Luxury Candles"', to: 'title: "Noor&Wick | Premium Luxury Candles"' }
    ]
  },
  {
    file: 'src/components/Navbar.tsx',
    replacements: [
      { from: '                LUMIÈRE', to: '                NOOR&amp;WICK' },
      { from: '                  LUMIÈRE', to: '                  NOOR&amp;WICK' }
    ]
  },
  {
    file: 'src/components/home/SignatureFeature.tsx',
    replacements: [
      { from: '              LUMIÈRE', to: '              NOOR&amp;WICK' }
    ]
  },
  {
    file: 'src/components/home/SocialProof.tsx',
    replacements: [
      { from: '@LUMIERE_CANDLES', to: '@NOORANDWICK' }
    ]
  },
  {
    file: 'src/components/home/EditorialStory.tsx',
    replacements: [
      { from: 'LUMIÈRE combines', to: 'Noor&amp;Wick combines' }
    ]
  },
  {
    file: 'src/components/Footer.tsx',
    replacements: [
      { from: 'LUMIÈRE. All rights reserved.', to: 'NOOR&amp;WICK. All rights reserved.' }
    ]
  }
];

updates.forEach(({ file, replacements }) => {
  const filePath = path.join(__dirname, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  replacements.forEach(({ from, to }) => {
    content = content.replace(from, to);
  });
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${file}`);
});
