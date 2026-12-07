const t = (text) => ({ text });
const parts = (...items) => ({ parts: items });
const fig = (alt, caption) => ({ alt, caption });
const vid = (fields) => fields;

const STUDIO_NOTE =
  'Studio photo of a different pair, not the shoes in the video, and not a before-and-after.';
const PRODUCT_PHOTO = 'A BAZOOKA product photo already on the site.';
const STUDS_PHOTO = 'A BAZOOKA product photo already on the site, not a photo of studs.';

export const journalEnB = {
  'shoe-cleaner': {
    title: 'Shoe cleaner',
    description:
      'Shoe-cleaning foam is a dry cleaner. It can be used without soaking the pair, and also with water, on fabric, canvas, synthetic leather, and leather that can take water.',
    category: 'Cleaner',
    coverAlt: 'A white BAZOOKA Cleaner foam bottle with a pump, standing on a round platform',
    products: ['BAZOOKA shoe-cleaning foam', 'BAZOOKA shoe-cleaning foam set'],
    blocks: [
      t('BAZOOKA shoe cleaner is shoe-cleaning foam. The product page calls it a dry cleaner. It can be used dry, without soaking the pair, and also with water. It is for shoes, bags, and hats. For shoes, the listed materials are leather that can take water, synthetic leather, fabric, and canvas.'),
      fig('BAZOOKA shoe-cleaning foam', 'Studio photo of the shoe-cleaning foam, not a demonstration on a shoe.'),
      t('This product is the shoe-cleaning foam'),
      parts(
        'The product name is ',
        'shoe-cleaning foam',
        '. The same page calls it a dry cleaner, so it is not a different formula from the word “cleaner” in this article. The product page also lists coconut-oil extract and jojoba oil.',
      ),
      t('Use it without soaking'),
      t('The product page says it can be used dry and with water. Dry use here means not soaking the pair. It does not mean putting the shoes in a washing machine. This article does not say whether machine washing is suitable.'),
      t('How to use shoe cleaner'),
      t('Step 1: Check the material'),
      t('Use it on leather that can take water, synthetic leather, fabric, and canvas, as the product page says. It is not recommended for velvet that cannot take water.'),
      t('Step 2: Use foam on the marks'),
      t('Use foam on the marked areas, either without soaking the pair or with water. The product page does not say how long to leave the foam on.'),
      t('Step 3: On white fabric, wipe the foam away as the note says'),
      parts(
        'If the fabric is white, the product page says to wipe the foam away with a damp white cloth, then wipe with a dry cloth and let the shoes dry. This is the method for white canvas shoes in ',
        'how to clean white canvas shoes',
      ),
      t('What is in the set'),
      parts(
        'The shoe-cleaning foam set',
        ' and the ',
        'foam twin pack',
        ' say the set includes cleaner, a microfiber cloth, and a soft brush. Use that cloth and brush to help with marks. A single bottle does not include the cloth and brush from this listing.',
      ),
      vid({
        posterAlt:
          'A white fabric shoe on stone, with a spray can, a foam bottle, a small spray bottle, a white cloth, and a wooden BAZOOKA brush',
        title: 'Looking after white shoes',
        description:
          'The clip opens with text about looking after white shoes, shows a white fabric shoe with marks on the sole, then pumps BAZOOKA foam onto the shoe, holds a wooden brush beside the shoe, and wipes with a white cloth. It then holds a Protector Spray can beside the shoe, with text about a water-repellent coating spray, and sprays Refresh Spray into the shoe.',
        caption:
          'On-screen text is split into cleaning, water-repellent coating spray, and deodorizing. When water is poured, it falls on the grass beside the shoe. The clip does not show that every mark came off or that the shoe is waterproof.',
      }),
      t('What it can be used on'),
      t('The foam page lists shoes, bags, and hats, and lists leather that can take water, synthetic leather, fabric, and canvas. It is not recommended for velvet that cannot take water.'),
      parts(
        'The single-bottle page uses the word velvet. The ',
        'Complete Sneaker Care',
        ' page, which includes the same cleaner in a set, adds that it is not recommended for suede. For suede, use the method in ',
        'how to clean suede shoes',
        '. Do not use this foam as the main method.',
      ),
      t('Precautions'),
      t('Foam helps clean marks on the materials listed on the product page. Marks set into the fabric may remain. Do not read “dry clean” as machine washing, and do not use it on velvet that cannot take water.'),
      t('FAQ'),
      t('What is shoe cleaner?'),
      t('It is shoe-cleaning foam that the page calls a dry cleaner, for fabric, canvas, synthetic leather, and leather that can take water.'),
      t('Are the foam and the cleaner different products?'),
      t('They are not different formulas. The product name is foam, and the product details call it a dry cleaner.'),
      t('Is there a shoe cleaner that does not need soaking?'),
      t('The product page says it can be used dry, which means not soaking the pair. It can also be used with water.'),
      t('Is shoe-cleaning foam good?'),
      t('This article states what the product page says it does and which materials it lists. It does not score the product or compare it with other brands.'),
      t('How do you use shoe cleaner?'),
      t('Check that the material matches the product page, use foam on the marks, and if the fabric is white wipe the foam away with a damp white cloth, then wipe with a dry cloth and let the shoes dry.'),
      t('Which shoe cleaner is the right one?'),
      t('The foam formula is the same. The difference is a single bottle, a set with a microfiber cloth and soft brush, or the twin pack. Choose based on the tools you already have.'),
      t('What can shoe cleaner be used on?'),
      t('Shoes, bags, and hats, as the product page says. The listed shoe materials are leather that can take water, synthetic leather, fabric, and canvas.'),
      t('Can you clean shoes without soaking them?'),
      t('Yes, following “dry clean” on the product page, which means not soaking the pair.'),
    ],
  },
  'running-shoe-clean': {
    title: 'How to clean running shoes',
    description:
      'Brush off loose debris first, then use shoe-cleaning foam on marks on fabric or canvas. If you have a soft brush, brush lightly. Wipe foam off white fabric as the product page says. Treat odor separately with deodorizing spray.',
    category: 'Running shoes',
    coverAlt: 'A hand brushing foam onto a white fabric shoe with a soft brush, with a cloth and a BAZOOKA foam bottle beside it',
    videoCaption:
      'The video shows a BAZOOKA foam bottle, a soft brush, and foam being brushed onto a running-shoe upper, then a deodorizing spray bottle. The shoes in the video are not the same pair as the photos, and the clip does not prove that every mark came off or that the shoes are waterproof.',
    products: [],
    blocks: [
      t('To clean running shoes, brush off loose dust or grit first, then use shoe-cleaning foam on marks on fabric or canvas. If you have a soft brush, brush lightly on the upper. For white fabric, wipe the foam away as the foam page notes. When the shoes are not wet, use deodorizing spray separately.'),
      t('What you use'),
      parts(
        'The foam is ',
        'shoe-cleaning foam',
        '. The product page calls it a dry cleaner. It can be used without soaking the pair, and also with water. The listed materials are fabric, canvas, synthetic leather, and leather that can take water.',
      ),
      parts(
        'The soft brush and microfiber cloth are in the ',
        'shoe-cleaning foam set',
        '. The page says the set has 1 foam, 1 microfiber cloth, and 1 soft brush. A single bottle does not include the cloth and brush from this listing.',
      ),
      parts(
        'For odor, use ',
        'shoe deodorizing spray',
        ', which is a different product from the foam. The product page says to spray the surface where you want to treat odor. This spray does not dry shoes that are still wet.',
      ),
      t('Steps for cleaning running shoes'),
      t('Step 1: Brush off loose debris'),
      t('Brush off loose dust, grit, or mud before using a brush. The existing clip does not show this step separately.'),
      t('Step 2: Use foam and a soft brush on the upper'),
      fig(
        'BAZOOKA foam sprayed onto a soft brush, beside another pair of running shoes',
        `${STUDIO_NOTE} This photo shows foam being sprayed onto a soft brush.`,
      ),
      fig(
        'Foam brushed onto a running-shoe upper in a studio photo',
        `${STUDIO_NOTE} This photo shows foam being brushed onto the upper with a soft brush.`,
      ),
      parts(
        'Use ',
        'shoe-cleaning foam',
        ' with the ',
        'soft brush in the set',
        '. Brush lightly on the upper. The running-shoe clip shows foam being brushed onto the upper with a soft brush. The photos above are a different pair.',
      ),
      t('Step 3: Wipe the foam away if the upper is white'),
      fig('A running shoe wiped with a cloth in a studio photo', `${STUDIO_NOTE} This photo shows wiping with a cloth.`),
      parts(
        'The foam-page note for white fabric is to wipe the foam away with a damp white cloth, then wipe with a dry cloth and let the shoes dry. For the white-canvas notes on yellowing and black marks, see ',
        'how to clean white canvas shoes',
      ),
      t('Step 4: Spray deodorizer when the shoes are not wet'),
      parts(
        'When the shoes are not wet, spray ',
        'shoe deodorizing spray',
        ' on the surface where you want to treat odor, as the product page says. The clip shows the spray bottle, but it does not show it being sprayed onto the shoe. The odor method is in ',
        'how to remove shoe odor',
      ),
      t('Precautions by material'),
      t('The foam page lists fabric, canvas, synthetic leather, and leather that can take water, and it is not recommended for velvet that cannot take water. The same page does not give a separate method for mesh, rubber soles, or a model-specific waterproof material on running shoes.'),
      t('Use the soft brush from the foam set on the upper. Do not use a suede brush on running shoes. Surface marks can be wiped away in part. Set-in marks may remain. This clip does not prove that every mark came off or that the shoes are waterproof.'),
      t('After cleaning'),
      parts(
        'Wipe as the white-fabric note says, then let the shoes dry before wearing or storing them. Deodorizing spray does not dry the shoes. If you spray water-repellent spray, do it when the shoes are clean and dry, as in the ',
        'water-repellent spray article',
        '. Spray distance and the time to wait before wearing are on that product page.',
      ),
      t('FAQ'),
      t('How do you clean running shoes?'),
      t('Brush off loose debris, use foam and a soft brush on the upper, and if the fabric is white wipe the foam away with a damp white cloth, then wipe with a dry cloth and let them dry.'),
      t('Can running shoes use the same foam as canvas shoes?'),
      t('Yes, when the material matches the foam page: fabric, canvas, synthetic leather, or leather that can take water. White canvas shoes have a separate note about wiping foam away.'),
      t('Where do you use the soft brush on running shoes?'),
      t('Brush the foam lightly on the upper. This brush comes with the foam set. It is not a suede brush.'),
      t('What if running shoes smell after a run?'),
      t('Spray deodorizing spray on the surface when the shoes are not wet. Foam is for marks. The spray is for odor.'),
      t('Will marks on running shoes come off completely?'),
      t('Brushing foam helps with marks on the surface. Set-in marks may still show. The clip is not proof that every mark came off.'),
    ],
  },
  'on-cloud-clean': {
    title: 'How to clean ON CLOUD shoes in 6 steps',
    description:
      'Bring your favorite ON CLOUD shoes back clean and ready to wear with 6 simple steps, including how to protect them from water and dirt.',
    category: 'Running shoes',
    coverAlt: 'ON CLOUD shoe with BAZOOKA cleaning foam and shoe cleaning accessories.',
    products: [],
    blocks: [],
    editorial: {
      dek: 'A care and cleaning guide for your favorite On Cloud shoes',
      lede: 'Bring your favorite ON CLOUD shoes back clean and ready to wear with 6 simple steps, including how to protect them from water and dirt.',
      tocLabel: 'Table of Contents',
      hideTocLabel: true,
      tocItems: [
        { id: 'tools', label: 'What to prepare' },
        { id: 'cleaning', label: 'How to clean the shoes' },
        { id: 'video-reviews', label: 'Video Reviews' },
      ],
      productNote: 'Products named by the steps in this article. On does not name these products.',
        hero: {
          src: '/images/articles/on-cloud-hero.webp',
          alt: 'ON CLOUD shoes with BAZOOKA cleaning foam, protector spray, brushes and microfiber cloth.',
          width: 1024,
          height: 683,
          fit: 'natural',
        },
      sections: [
        {
          id: 'tools',
          title: 'What to prepare',
          align: 'start',
          items: [
            'BAZOOKA cleaning foam',
            'Soft brush',
            'Stiff brush',
            'Microfiber cloth',
            'BAZOOKA water-repellent spray',
          ],
          media: {
            src: '/images/articles/on-cloud-tools.webp',
            alt: 'BAZOOKA shoe-care tools for On Cloud shoes: cleaning foam, a soft brush, a stiff brush, a microfiber cloth, and water-repellent spray',
          },
        },
        {
          id: 'cleaning',
          title: 'How to clean the shoes',
          steps: [
            {
              title: 'Step 1. Brush off dust and soil',
              align: 'end',
              paragraphs: [
                'Use a soft brush to brush dust and soil off the shoes while they are dry. On the edges and the rubber sole, use a stiff brush and scrub.',
              ],
              media: {
                src: '/images/articles/on-cloud-step-1-dry-brushing.webp',
                alt: 'Brushing dust and dirt off dry On Cloud shoes before cleaning.',
              },
            },
            {
              title: 'Step 2. Remove and wash the laces',
              paragraphs: [
                'Take the laces off. Press BAZOOKA cleaning foam onto the laces and wash them by hand, or soak them in water. Then rinse them clean and air-dry them.',
              ],
              pair: [
                {
                  src: '/images/articles/on-cloud-step-2-remove-laces-insoles.webp',
                  alt: 'On Cloud shoe with loosened laces in preparation for cleaning.',
                },
                {
                  src: '/images/articles/on-cloud-step-2-wash-laces.webp',
                  alt: 'Washing On Cloud laces with BAZOOKA cleaning foam.',
                },
              ],
            },
            {
              title: 'Step 3. Scrub the shoes clean',
              paragraphs: [
                'Press BAZOOKA cleaning foam onto a soft brush and scrub gently across the shoes. On the edges and the rubber sole, use a stiff brush and scrub.',
              ],
              pair: [
                {
                  src: '/images/articles/on-cloud-step-3-apply-cleaning-foam.webp',
                  alt: 'Applying BAZOOKA cleaning foam to a soft-bristled brush before cleaning On Cloud shoes.',
                },
                {
                  src: '/images/articles/on-cloud-step-3-cleaning-upper.webp',
                  alt: 'Cleaning the fabric upper of On Cloud shoes using BAZOOKA cleaning foam and a soft-bristled brush.',
                  position: 'center 68%',
                },
              ],
            },
            {
              title: 'Step 4. Wipe away the foam and the dirt',
              align: 'start',
              paragraphs: [
                'Use a cloth to wipe the foam and the dirt off the whole shoe.',
              ],
              media: {
                src: '/images/articles/on-cloud-step-3-wipe-clean.webp',
                alt: 'Wiping away cleaning foam and dirt from the fabric upper of On Cloud shoes with a white microfiber cloth.',
              },
            },
            {
              title: 'Step 5. Air-dry until fully dry',
              align: 'end',
              paragraphs: [
                'After cleaning, leave the shoes to air-dry in a shady place with good airflow until they are fully dry. Do not dry them in direct sun or use heat to speed the drying, because that can affect the color, the material, and the shape of the shoes.',
              ],
              media: {
                src: '/images/articles/on-cloud-step-5-air-dry.webp',
                alt: 'On Cloud shoes air-drying in the shade until fully dry.',
              },
            },
            {
              title: 'Step 6. Spray a water-repellent',
              align: 'start',
              paragraphs: [
                'Once the shoes are fully dry, spray BAZOOKA Protector Spray to help protect them from water and dirt.',
              ],
              media: {
                src: '/images/articles/on-cloud-step-6-protector.webp',
                alt: 'Spraying BAZOOKA Protector Spray onto fully dry On Cloud shoes.',
              },
            },
            {
              title: 'Before and after cleaning',
              layout: 'before-after',
              pair: [
                {
                  label: 'Before',
                  src: '/images/articles/on-cloud-before.webp',
                  alt: 'Cream ON CLOUD shoes before cleaning, with mustard laces, on a gray surface.',
                },
                {
                  label: 'After',
                  src: '/images/articles/on-cloud-after.webp',
                  alt: 'Cream ON CLOUD shoes after cleaning, with mustard laces, on a gray surface.',
                },
              ],
            },
          ],
        },
      ],
      reviews: {
        id: 'video-reviews',
        title: 'Video Reviews',
        clips: [
          { id: 'review-1', src: '/videos/articles/on-cloud-review-01.mp4', poster: '/images/articles/on-cloud-review-01-poster.webp', posterAlt: 'Influencer reviewing On Cloud shoe cleaning with BAZOOKA shoe care products.', title: 'On Cloud Shoe Cleaning Review with BAZOOKA', description: 'An influencer review demonstrating how BAZOOKA shoe care products are used to clean On Cloud shoes, including the results after cleaning.' },
          { id: 'review-2', src: '/videos/articles/on-cloud-review-02.mp4', poster: '/images/articles/on-cloud-review-02-poster.webp', posterAlt: 'On Cloud shoe laid out with BAZOOKA cleaning foam and brushes, with a gloved hand preparing to clean it.', title: 'On Cloud Shoe Care Review with BAZOOKA', description: 'A video review of BAZOOKA shoe care products for On Cloud shoes.' },
        ],
      },
      tips: {
        id: 'tips',
        title: 'Extra care tips',
        items: [
          {
            title: 'Skip the washing machine and the dryer',
            paragraphs: [[
              'The spin and the heat can wear out the glue and the shoe\u2019s structure sooner. A hand wash when the shoes are actually dirty is enough. Read more in ',
              { text: 'On\u2019s guide to washing running shoes', href: 'https://www.on.com/en-us/stories/how-to-wash-running-shoes' },
              ' and ',
              { text: 'On\u2019s shoe-care FAQ', href: 'https://www.on.com/en-us/faq/product-advice-sizing-stock' },
              '.',
            ]],
          },
          {
            title: 'LightSpray',
            paragraphs: [[
              'Brush off dry dust, and if they are dirty wipe gently with warm water. Do not machine-wash them. This material is not waterproof yet. Read ',
              { text: 'On\u2019s LightSpray shoe guidance', href: 'https://www.on.com/en-us/explore/lightspray' },
              '.',
            ]],
          },
          {
            title: 'Waterproof models and special materials',
            paragraphs: [
              'If the model has a waterproof membrane or a special mesh, check that model\u2019s own instructions before cleaning.',
            ],
          },
        ],
      },
      productHighlight: {
        id: 'products',
        title: 'BAZOOKA products for ON CLOUD shoes',
        intro: 'Products used by the steps in this article. On does not name these products.',
        functionLabel: 'What it does',
        pointsLabel: 'Highlights',
        materialsLabel: 'Suitable materials',
        volumeLabel: 'Volume',
        benefitLabel: 'How it helps with ON CLOUD shoes',
        cta: 'View product details',
        items: [
          {
            href: '/products/126',
            image: '/images/cleaner-2.jpg',
            alt: 'BAZOOKA shoe cleaning foam',
            name: 'BAZOOKA shoe cleaning foam',
            body: 'Bazooka Cleaner is a dry cleaner with a natural formula\n\n🍃A natural formula (from coconut oil and jojoba oil extracts) helps preserve the shoe surface so it does not wear down from cleaning chemicals 👟\n\n- Can be used both dry and with water\n- Easy to use on shoes, bags, and hats\n\nSuitable materials\n- Any leather (that can get wet), synthetic leather\n- Fabric - canvas\n\nVolume 150 ml, enough to clean about 10-15 pairs of shoes',
          },
          {
            href: '/products/128',
            image: '/images/protector-spray.jpg',
            alt: 'BAZOOKA water-repellent shoe spray',
            name: 'BAZOOKA Protector Spray',
            body: 'Bazooka Protector Spray, a coating spray for water and dirt\n\n- A formula from Japan\n- A nano-level surface-contact coating that helps keep liquids from soaking in\n- Preserves the surface of the shoe material. The coating does not change the material surface (for example, making it fuzzy or waxy)\n- Helps protect shoes from dulling caused by UV\n- Helps keep shoes from getting dirty from liquid dirt, and makes that dirt easier to clean\n- Suitable materials - genuine leather - synthetic leather - suede (especially recommended, because when it gets wet it marks and cannot be cleaned) – fabric\n- One coat lasts 1 month-1 year (depending on use and storage)\n- Volume 250 ml, enough for about 5-7 pairs of shoes',
          },
        ],
      },
    },
  },
  'studs-clean': {
    title: 'How to clean studs',
    description:
      'Knock soil and mud off the sole and the studs, wipe the upper with a mild cleaner as Nike and adidas recommend, then dry them in the shade away from heat.',
    category: 'Studs',
    coverAlt: 'A white BAZOOKA Cleaner foam bottle with a pump, standing on a round platform',
    products: [],
    blocks: [
      t('Nike and adidas advice for cleaning studs is to knock soil and mud off the sole and the studs after use, wipe the upper with a mild cleaner, rinse the cleaner off, and dry them in the shade away from a hairdryer, a dryer, and direct sun. Genuine leather, knit, and water temperature are not handled the same way by every brand.'),
      t('What if studs are muddy?'),
      parts(
        'Nike and adidas say to start immediately after use. Knock the soles together, then pick soil out of the studs. Nike mentions a stick, a spatula, or a screwdriver. adidas mentions an ice-cream stick, a screwdriver, or a spatula. These two pages do not describe how to remove screw-in studs. The details are in ',
        'Nike’s guide to cleaning studs',
        ' and ',
        'adidas’s guide to cleaning studs',
      ),
      t('Clean the upper with a mild cleaner'),
      t('Nike says to mix a mild laundry detergent with warm water and wipe marks on the upper with a cloth dampened with that mixture. adidas says to use a mild laundry detergent with a cloth, then rinse with a cloth dampened with warm water until the foam is gone. PUMA’s general shoe guide uses mild soap and cold water. This article therefore does not set one water temperature.'),
      t('Wipe the cleaner off'),
      t('After wiping the upper, Nike and adidas say to rinse the cleaner off until no foam remains, on both the upper and the sole.'),
      t('Dry in the shade and store them when dry'),
      parts(
        'Dry the shoes in the shade. Nike says to stuff them with newspaper to help hold the shape. adidas says to wait until they are fully dry before storing them in a breathable bag. Both brands say not to use a hairdryer, a dryer, or direct sun. PUMA’s general shoe guide says to remove the insole, stuff the shoe with newspaper, and keep it away from radiators, dryers, and heaters. Read the PUMA guide at ',
        'PUMA shoe care',
      ),
      t('Looking after football boots with studs'),
      parts(
        'The method on this page is for football boots with studs, following the Nike and adidas sources above. Running shoes are a different type. The running-shoe steps are in ',
        'how to clean running shoes',
        ', and they are not the method for studs.',
      ),
      t('Precautions by material'),
      t('Genuine leather'),
      parts(
        'adidas’s leather page says to brush mud along the seams, wipe with a damp cloth, and dry slowly indoors near a fan. Do not soak a leather pair, do not use hot air, and do not dry them in direct sun. The same page says to use leather conditioner a few times a season. Read it at ',
        'adidas leather studs',
        '. PUMA’s general shoe guide says to use a cloth with mild soap and cold water, and not to soak leather. That guide is not specific to studs.',
      ),
      t('Synthetic leather'),
      parts(
        'Nike says a Tiempo FlyTouch upper can be scrubbed a little harder than knit, then wiped with a cloth dampened with mild cleaner. The Tiempo Maestro Elite answer is shorter: wipe dust off, remove debris from the studs, dry naturally, and avoid direct heat. It does not say to use cleaner. Read it at ',
        'Nike’s Tiempo page',
        '. PUMA’s general shoe guide says to use a cloth or a soft brush with mild soap and cold water.',
      ),
      t('Knit'),
      t('Nike says to use a soft brush on Flyknit and Gripknit, not a stiff brush, not to soak the upper, to wipe with a cloth dampened with mild cleaner, and to let them dry. In the sources that could be opened, there is no knit method for adidas or PUMA studs.'),
      t('Soles and studs'),
      t('Nike says to brush the sole lightly with mild cleaner. adidas says to knock and pick debris out. These two sources do not separate screw-in studs from molded studs, so this article does not describe removing studs.'),
      t('How to wash studs'),
      t('Nike says not to put a pair of studs in a washing machine or a dryer, because it can damage the upper and the sole plate. PUMA says not to machine-wash or tumble-dry shoes in its general guide. adidas’s studs article does not write a sentence forbidding the whole pair, but it says to remove the laces and insoles and machine-wash those on a cold, gentle cycle. Nike laces can be washed separately by hand or on a cold, gentle cycle, and the laces must not be tumble-dried.'),
      t('Related BAZOOKA products'),
      t('The information in this section comes from BAZOOKA product pages. Nike, adidas, and PUMA do not name these products, and this does not mean the foam is suitable for every pair of studs.'),
      fig('A bottle of BAZOOKA shoe-cleaning foam', `${STUDS_PHOTO} Shoe-cleaning foam.`),
      parts(
        'Shoe-cleaning foam',
        ' is a dry cleaner with a coconut-oil and jojoba formula. The product page says it can be used without soaking the pair, and also with water. The listed materials are fabric, canvas, synthetic leather, and leather that can take water. It is not recommended for velvet that cannot take water. The same page does not mention studs or knit, and it does not say this foam is the mild cleaner named by Nike or adidas.',
      ),
      fig(
        'A BAZOOKA shoe-cleaning foam set with a soft brush and a cloth',
        `${STUDS_PHOTO} Foam set, microfiber cloth, and soft brush.`,
      ),
      parts(
        'The shoe-cleaning foam set',
        ' has 1 foam, 1 microfiber cloth, and 1 soft brush, as the product page says. This brush is the soft brush for the foam set. It is not a tool for picking out studs.',
      ),
      fig('BAZOOKA shoe deodorizing spray', `${STUDS_PHOTO} Shoe deodorizing spray.`),
      parts(
        'Shoe deodorizing spray',
        ' is a bamboo extract. The product page says to spray the surface where you want to treat odor when the shoes are not wet. This spray does not wash mud off, and it does not dry shoes that are still wet. How to use the spray is in ',
        'how to remove shoe odor',
      ),
      t('FAQ'),
      t('How do you clean studs?'),
      t('Knock soil and mud off the sole and the studs, wipe the upper with a mild cleaner, rinse the cleaner off, and dry them in the shade away from a hairdryer, a dryer, and direct sun, following Nike and adidas.'),
      t('Are genuine-leather and synthetic studs cared for differently?'),
      t('Yes. adidas and PUMA say not to soak genuine leather. The PUMA note is general shoe advice. Nike says FlyTouch synthetic leather can be scrubbed a little harder than knit, then wiped with a cloth dampened with mild cleaner.'),
      t('Can studs be machine-washed?'),
      t('Nike says not to put a pair of studs in a washing machine or a dryer. PUMA says not to machine-wash shoes in its general guide. adidas says to wash only the laces and insoles on a cold, gentle cycle, and it does not write a sentence forbidding the whole pair.'),
      t('What if mud is stuck in the studs?'),
      t('Knock the soles together, then pick the debris out as Nike and adidas describe. These two sources do not describe how to remove screw-in studs.'),
      t('What if studs smell stale?'),
      parts(
        'Nike says to clean them and dry them fully before wearing or storing them. The BAZOOKA product page says to spray deodorizing spray on the surface when the shoes are not wet. This spray does not wash mud off and does not dry the shoes. Spray details are on the ',
        'shoe deodorizing spray',
        ' page.',
      ),
    ],
  },
  'crocs-wash': {
    title: 'How to clean Crocs',
    description:
      'All-Croslite foam styles can be washed with mild soap and cold water, or on a gentle machine cycle, then air-dried. Canvas styles are brushed lightly and can be soaked for no more than 20 minutes, following Crocs.',
    category: 'CROCS',
    coverAlt: 'A white BAZOOKA Cleaner foam bottle on a green surface',
    products: [],
    blocks: [
      parts(
        'How you clean Crocs depends on the material. Crocs’ FAQ says all-Croslite foam styles, such as clogs and slides, can be hand-washed or spot-cleaned with mild soap and cold water, or washed on a gentle machine cycle. Canvas styles should be brushed with a soft brush, and if they need more cleaning they can be soaked in cold water for no more than 20 minutes. Every style should only be air-dried. Do not use heat. Read it on the ',
        'Crocs FAQ',
      ),
      t('What you use'),
      t('Croslite foam styles use mild soap and cold water. Canvas styles use a soft brush, cold water, and, if you soak them, a small amount of mild laundry detergent or white vinegar, as the Crocs page says, plus white paper to hold the shape. Faux-suede styles use a soft brush, a microfiber cloth, cold water, and soap or a mild cleaner. That page does not name a BAZOOKA product.'),
      t('How to wash Crocs made of Croslite foam'),
      t('Step 1: Hand-wash or spot-clean'),
      t('The Crocs page says clogs, slides, and styles made entirely of Croslite foam should be hand-washed or spot-cleaned with mild soap and cold water.'),
      t('Step 2: A washing machine is only for all-Croslite foam styles'),
      t('The same page says a gentle machine cycle can be used for styles made entirely of Croslite foam. That sentence does not cover canvas or faux-suede styles.'),
      t('Step 3: Air-dry without heat'),
      t('After cleaning, every style must only be air-dried. High heat can shrink the shoes or make them lose their shape. Crocs says not to leave the shoes in high heat or in a hot car.'),
      t('How to clean canvas Crocs'),
      t('Step 1: Brush lightly'),
      t('The Crocs page uses the Classic Crafted Clog as a canvas example. Use a soft brush on the surface, and do not scrub so hard that the fabric is damaged.'),
      t('Step 2: Remove anything that comes off, then soak for no more than 20 minutes'),
      t('If they need more cleaning, remove anything that comes off and wash those pieces separately. They can be soaked in cold water for no more than 20 minutes, and a little mild laundry detergent or white vinegar can be added. Crocs says a long soak can make the color run or the shape distort.'),
      t('Step 3: Rinse the cleaner off, then stuff them with paper to hold the shape'),
      t('Rinse with clean water until no cleaner remains. Stuff them with white tissue to help hold the shape, then dry them somewhere cool with airflow. Avoid direct sun and high heat. The cleaner Crocs recommends is clear soap or a mild detergent, and it says to avoid enzyme soap or strong soap because it can cause yellowing.'),
      t('Faux suede, animal hair, and fleece'),
      t('Crocs separates the method for faux suede, such as the Classic Crafted Vegan Suede Clog: brush dust off with a dry brush or a soft cloth first, use soap or mild laundry detergent mixed with cold water, brush along the nap with a soft brush, blot with a microfiber cloth without wringing it, then stuff the shoe to hold the shape and dry it in the shade. Read that method on the Crocs page itself. BAZOOKA’s suede-brush method is a different article.'),
      parts(
        'Ordinary suede that uses the bristle side and the rubber side is in ',
        'how to clean suede shoes',
        '. The Crocs page also says animal hair should be brushed and then treated with a water-repellent spray, while fleece uses mild soap with a damp cloth, or a gentle machine cycle with as little heat as possible. This article does not say that a BAZOOKA spray is the spray in that sentence.',
      ),
      t('Precautions'),
      t('Every style should only be air-dried. High heat can shrink them or distort the shape, both while drying and if they are left in a hot car. Canvas and faux-suede styles should avoid enzyme soap or strong soap. Canvas styles should not be soaked for more than 20 minutes.'),
      t('A synthetic wedge or low heel should have dust wiped off with a damp cloth, and should avoid cleaners with solvents because they can damage the glue that holds the sole. Crocs does not say to use the canvas soak method on this kind of sole.'),
      t('Can BAZOOKA foam be used on Crocs?'),
      fig(
        'A white BAZOOKA Cleaner foam bottle on a green surface',
        'A studio photo of a BAZOOKA foam bottle. It is not a Croc, and it does not show how to wash Crocs.',
      ),
      parts(
        'Shoe-cleaning foam',
        ' lists fabric, canvas, synthetic leather, and leather that can take water, and it is not recommended for velvet that cannot take water. The same page does not mention Croslite foam or Crocs. The method in this article therefore follows the Crocs page. It does not use BAZOOKA foam as the way to wash Croslite foam styles. Foam details are in ',
        'shoe cleaner',
      ),
      parts(
        'If the shoes are ordinary canvas, not a Crocs canvas style, the foam sequence is in ',
        'how to clean white canvas shoes',
      ),
      t('FAQ'),
      t('How do you clean Crocs?'),
      t('If the style is all Croslite foam, hand-wash or wipe it with mild soap and cold water, or use a gentle machine cycle. If it is canvas, brush lightly and soak for no more than 20 minutes, then air-dry.'),
      t('Can Crocs be machine-washed?'),
      t('The Crocs page names a gentle machine cycle for styles made entirely of Croslite foam, and for fleece with as little heat as possible. Canvas styles on the same page are brushed and soaked. It does not say to put them in a washing machine.'),
      t('Can Crocs be dried in the sun?'),
      t('No. Crocs says to dry them somewhere cool or in the shade, and says high heat can shrink the shoes or make them lose their shape.'),
      t('Do canvas Crocs and foam styles use the same method?'),
      t('No. All-Croslite foam styles are washed with mild soap and cold water, or on a gentle machine cycle. Canvas styles are brushed with a soft brush and can be soaked in cold water for no more than 20 minutes.'),
      t('Can BAZOOKA foam be used on Crocs?'),
      t('The BAZOOKA foam page does not mention Crocs or Croslite foam. This article therefore does not use that foam as the way to wash Croslite foam styles.'),
    ],
  },
};
