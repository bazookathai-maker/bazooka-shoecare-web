/** On Cloud editorial article. React and the HTML pre-render both read this. */
export const ON_CLOUD_TITLE = 'วิธีทำความสะอาดรองเท้า ON CLOUD ใน 6 ขั้นตอน';

export const ON_CLOUD_DESCRIPTION =
  'ดูแลรองเท้า ON CLOUD คู่โปรดให้กลับมาสะอาดและพร้อมใช้งานอีกครั้ง ด้วย 6 ขั้นตอนง่ายๆ พร้อมวิธีปกป้องรองเท้าจากน้ำและคราบสกปรก';

export const ON_CLOUD_COVER = '/images/articles/on-cloud-thumbnail.webp';

export const ON_CLOUD_COVER_POSITION = 'center 26%';

export const ON_CLOUD_COVER_ALT =
  'รองเท้าวิ่ง On Cloud พร้อมแปรงและโฟมทำความสะอาดรองเท้า BAZOOKA';

const ON_WASH_GUIDE = 'https://www.on.com/en-us/stories/how-to-wash-running-shoes';
const ON_CARE_FAQ = 'https://www.on.com/en-us/faq/product-advice-sizing-stock';
const ON_LIGHTSPRAY = 'https://www.on.com/en-us/explore/lightspray';

const link = (text, href) => ({ text, href });

export const onCloudEditorial = {
  dek: 'คู่มือดูแลและทำความสะอาดรองเท้า On Cloud คู่โปรดของคุณ',
  lede: ON_CLOUD_DESCRIPTION,
  tocLabel: 'สารบัญ',
  hideTocLabel: true,
  tocItems: [
    { id: 'tools', label: 'อุปกรณ์ที่ต้องเตรียม' },
    { id: 'cleaning', label: 'วิธีทำความสะอาดรองเท้า' },
    { id: 'before-after', label: 'ผลลัพธ์ Before & After' },
    { id: 'video-reviews', label: 'วิดีโอรีวิว' },
  ],
  productNote: 'ผลิตภัณฑ์ที่ขั้นตอนในบทความนี้กล่าวถึง On ไม่ได้ระบุชื่อสินค้าเหล่านี้',
  hero: {
    src: '/images/articles/how-to-clean-on-cloud-shoes.jpg',
    alt: 'รองเท้า On Cloud ที่เลอะฝุ่น พร้อมโฟมทำความสะอาด สเปรย์กันน้ำ แปรงขนเหลือง แปรงขนขาว และผ้าของ BAZOOKA',
    width: 1024,
    height: 683,
    fit: 'cover',
    position: 'center 58%',
  },
  sections: [
    {
      id: 'tools',
      title: 'อุปกรณ์ที่ต้องเตรียม',
      align: 'start',
      items: [
        'โฟมทำความสะอาด BAZOOKA',
        'แปรงขนอ่อน',
        'แปรงขนแข็ง',
        'ผ้าไมโครไฟเบอร์',
        'สเปรย์กันน้ำ BAZOOKA',
      ],
      media: {
        src: '/images/articles/on-cloud-tools.webp',
        alt: 'ชุดอุปกรณ์ BAZOOKA สำหรับทำความสะอาดรองเท้า ON CLOUD ได้แก่โฟม แปรงขนอ่อน แปรงขนแข็ง ผ้าไมโครไฟเบอร์ และสเปรย์กันน้ำ',
      },
    },
    {
      id: 'cleaning',
      title: 'วิธีทำความสะอาดรองเท้า',
      steps: [
        {
          title: 'ขั้นตอนที่ 1 — ปัดฝุ่นและคราบดิน',
          align: 'end',
          paragraphs: [
            'ใช้แปรงขนอ่อนปัดเศษฝุ่นและคราบดินออกจากรองเท้าตอนแห้ง ส่วนขอบและพื้นยางรองเท้าให้ใช้แปรงขนแข็งขัด',
          ],
          media: {
            src: '/images/articles/on-cloud-step-1-dry-brushing.webp',
            alt: 'การใช้แปรงปัดฝุ่นและคราบสกปรกบนรองเท้า ON CLOUD ขณะรองเท้ายังแห้ง',
          },
        },
        {
          title: 'ขั้นตอนที่ 2 — ถอดและซักเชือกรองเท้า',
          paragraphs: [
            'ถอดเชือกรองเท้าออก กดโฟมทำความสะอาด BAZOOKA ลงบนเชือกแล้วซักด้วยมือ หรือแช่น้ำ จากนั้นล้างให้สะอาดและตากให้แห้ง',
          ],
          pair: [
            {
              src: '/images/articles/on-cloud-step-2-remove-laces-insoles.webp',
              alt: 'รองเท้า ON CLOUD ที่คลายเชือกออกเพื่อเตรียมทำความสะอาด',
            },
            {
              src: '/images/articles/on-cloud-step-2-wash-laces.webp',
              alt: 'การซักเชือกรองเท้า ON CLOUD ด้วยโฟมทำความสะอาด BAZOOKA',
            },
          ],
        },
        {
          title: 'ขั้นตอนที่ 3 — ขัดทำความสะอาดรองเท้า',
          paragraphs: [
            'กดโฟมทำความสะอาด BAZOOKA ลงบนแปรงขนอ่อน แล้วขัดเบาๆ ให้ทั่วบริเวณรองเท้า สำหรับขอบและพื้นยางรองเท้าให้ใช้แปรงขนแข็งขัด',
          ],
          pair: [
            {
              src: '/images/articles/on-cloud-step-3-apply-cleaning-foam.webp',
              alt: 'กดโฟมทำความสะอาดรองเท้า BAZOOKA ลงบนแปรงขนอ่อนก่อนทำความสะอาดรองเท้า ON CLOUD',
            },
            {
              src: '/images/articles/on-cloud-step-3-cleaning-upper.webp',
              alt: 'ใช้แปรงขนอ่อนร่วมกับโฟม BAZOOKA ขัดทำความสะอาดหน้าผ้ารองเท้า ON CLOUD',
              position: 'center 68%',
            },
          ],
        },
        {
          title: 'ขั้นตอนที่ 4 — เช็ดโฟมและคราบสกปรกออก',
          align: 'start',
          paragraphs: [
            'ใช้ผ้าเช็ดโฟมและคราบสกปรกออกให้หมดทั่วทั้งรองเท้า',
          ],
          media: {
            src: '/images/articles/on-cloud-step-3-wipe-clean.webp',
            alt: 'ใช้ผ้าไมโครไฟเบอร์สีขาวเช็ดโฟมและคราบสกปรกออกจากหน้าผ้ารองเท้า ON CLOUD',
          },
        },
        {
          title: 'ขั้นตอนที่ 5 — ผึ่งลมให้แห้งสนิท',
          align: 'end',
          paragraphs: [
            'นำรองเท้าไปผึ่งในที่ร่มที่มีอากาศถ่ายเทจนแห้งสนิท',
          ],
          media: {
            src: '/images/articles/on-cloud-step-5-air-dry.webp',
            alt: 'รองเท้า ON CLOUD ผึ่งลมในที่ร่มจนแห้งสนิท',
          },
        },
        {
          title: 'ขั้นตอนที่ 6 — ฉีดสเปรย์กันน้ำ',
          align: 'start',
          paragraphs: [
            'เมื่อรองเท้าแห้งสนิทแล้ว ฉีด BAZOOKA Protector Spray เพื่อช่วยป้องกันน้ำและคราบสกปรก',
          ],
          media: {
            src: '/images/articles/on-cloud-step-6-protector.webp',
            alt: 'การฉีด BAZOOKA Protector Spray บนรองเท้า ON CLOUD ที่แห้งสนิทแล้ว',
          },
        },
      ],
    },
    {
      id: 'before-after',
      title: 'ผลลัพธ์ก่อนและหลังทำความสะอาด',
      compare: {
        src: '/images/articles/on-cloud-before-after.webp',
        alt: 'เปรียบเทียบรองเท้า ON CLOUD ก่อนและหลังทำความสะอาดด้วย BAZOOKA โดยรองเท้าด้านบนมีคราบสกปรกและรองเท้าด้านล่างผ่านการทำความสะอาดแล้ว',
        width: 522,
        height: 641,
        marks: [
          { label: 'BEFORE', at: 43 },
          { label: 'AFTER', at: 74 },
        ],
      },
    },
  ],
  reviews: {
    id: 'video-reviews',
    title: 'วิดีโอรีวิว',
    clips: [
      { id: 'review-1', src: '/videos/articles/on-cloud-review-01.mp4', poster: '/images/articles/on-cloud-review-01-poster.webp', posterAlt: 'อินฟลูเอนเซอร์รีวิวการทำความสะอาดรองเท้า ON CLOUD ด้วยผลิตภัณฑ์ BAZOOKA', title: 'รีวิวทำความสะอาดรองเท้า ON CLOUD ด้วย BAZOOKA', description: 'รีวิวการใช้งานผลิตภัณฑ์ BAZOOKA สำหรับดูแลและทำความสะอาดรองเท้า ON CLOUD พร้อมผลลัพธ์หลังทำความสะอาด' },
      { id: 'review-2', src: '/videos/articles/on-cloud-review-02.mp4', poster: '/images/articles/on-cloud-review-02-poster.webp', posterAlt: 'รองเท้า ON CLOUD วางคู่กับโฟมและแปรง BAZOOKA พร้อมมือที่ใส่ถุงมือเตรียมทำความสะอาด', title: 'รีวิวการดูแลรองเท้า ON CLOUD ด้วย BAZOOKA', description: 'วิดีโอรีวิวการใช้งานผลิตภัณฑ์ BAZOOKA สำหรับดูแลรองเท้า ON CLOUD' },
    ],
  },
  tips: {
    id: 'tips',
    title: 'ทริคถนอมรองเท้าเพิ่มเติม',
    items: [
      {
        title: 'เลี่ยงเครื่องซักและเครื่องอบ',
        paragraphs: [
          [
            'แรงปั่นและความร้อนอาจทำให้กาวและโครงสร้างรองเท้าเสื่อมไว ซักมือเมื่อเลอะจริงๆ ก็พอ อ่านเพิ่มได้ที่ ',
            link('บทความวิธีล้างรองเท้าวิ่งของ On', ON_WASH_GUIDE),
            ' และ ',
            link('คำถามเรื่องการดูแลรองเท้า On', ON_CARE_FAQ),
          ],
        ],
      },
      {
        title: 'รุ่น LightSpray',
        paragraphs: [
          [
            'ปัดฝุ่นแห้งเป็นหลัก หากเลอะให้เช็ดเบาๆ ด้วยน้ำอุ่น และห้ามซักเครื่อง วัสดุรุ่นนี้ยังไม่กันน้ำ อ่านได้ที่ ',
            link('คำแนะนำรองเท้า LightSpray ของ On', ON_LIGHTSPRAY),
          ],
        ],
      },
      {
        title: 'รุ่นกันน้ำและวัสดุพิเศษ',
        paragraphs: [
          'หากมีเมมเบรนกันน้ำหรือผ้าตาข่ายแบบพิเศษ ให้เช็กคำแนะนำของรุ่นนั้นก่อนทำความสะอาด',
        ],
      },
    ],
  },
};

export const onCloudBlocks = [];
