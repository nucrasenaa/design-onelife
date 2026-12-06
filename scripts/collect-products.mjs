import { mkdir, writeFile } from 'node:fs/promises';
const publicDir = new URL('../public/products/', import.meta.url);

const imageSources = {
  'business-card.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/WMW_business_card.png/1280px-WMW_business_card.png',
  'postcard.jpg': 'https://www.moo.com/dam/jcr:0bc8afa8-8c00-444d-8c75-5ba4ab51cfcd/0702WF-TR-752x564-Postcards.jpg',
  'moo-business.jpg': 'https://www.moo.com/dam/jcr:0c8f313a-e90d-4340-a117-26933ae5aefb/0702WF-TR-752x564-Business-Cards.jpg',
  'moo-flyer.jpg': 'https://www.moo.com/dam/jcr:2f1a9790-5cdb-4edc-9598-4976abb0d5ed/0702WF-TR-752x564-Flyers.jpg',
  'moo-sticker.jpg': 'https://www.moo.com/dam/jcr:8d848e0a-9b7d-4de0-803d-8322489badac/CP-0113-TR-752x564-Stickers_cropped.jpg',
  'moo-notebook.jpg': 'https://www.moo.com/dam/jcr:9a303deb-e089-416f-bbf2-47b5b71090bf/0687WF-TR-752x564-Softcover-Notebooks.jpg',
  'moo-card.jpg': 'https://www.moo.com/dam/jcr:974b2f52-80a6-4d5c-95c4-65924d7442b3/0702WF-TR-752x564-Greeting-Cards.jpg',
  'moo-letterhead.jpg': 'https://www.moo.com/dam/jcr:e9e6f1ee-11de-4773-94dd-84a67cdabd29/0702WF-TR-752x564-Letterhead0.jpg',
  'brochure.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Mahkato_Wacipi_51st_Annual_Traditional_Powwow_trifold_program_brochure_side_one_cropped.jpg/1280px-Mahkato_Wacipi_51st_Annual_Traditional_Powwow_trifold_program_brochure_side_one_cropped.jpg',
  'flyer.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/First_flight2.jpg/1280px-First_flight2.jpg',
  'stamp.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Turkish_postage_stamp%2C_Selimiye_Mosque%2C_Scott_No._J61%2C_issued_1913.jpg/1280px-Turkish_postage_stamp%2C_Selimiye_Mosque%2C_Scott_No._J61%2C_issued_1913.jpg',
  'poster.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Britain_Needs_You_at_Once_-_WWI_recruitment_poster_-_Parliamentary_Recruiting_Committee_Poster_No._108.jpg/1280px-Britain_Needs_You_at_Once_-_WWI_recruitment_poster_-_Parliamentary_Recruiting_Committee_Poster_No._108.jpg',
  'sticker.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Sticker_mule_custom_stickers.jpg/1280px-Sticker_mule_custom_stickers.jpg',
  'label.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Jade_label_under_keyboard.agr.jpg/1280px-Jade_label_under_keyboard.agr.jpg',
  'notebook.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Spiralbinder%C3%BCcken_--_2022_--_9739_%28bw%29.jpg/1280px-Spiralbinder%C3%BCcken_--_2022_--_9739_%28bw%29.jpg',
  'envelope.jpg': 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Briefumschlag_%28fcm%29.jpg/1280px-Briefumschlag_%28fcm%29.jpg',
  'press.jpg': 'https://www.moo.com/dam/jcr:db8df51f-0ce7-4100-9491-f51b555e8c1b/0650WF-Category-Hero-Updates-All-Products-CH-1280x7000.jpg',
};

const imageFor = (key) => `/products/${key}`;
const products = [];
let nextId = 1;

function add(item) {
  products.push({ id: `design-${String(nextId++).padStart(2, '0')}`, ...item });
}

[
  ['Logo Design Package', 'ออกแบบโลโก้แพ็กเกจ', 'เริ่มต้น ฿8,000', 'โลโก้แบบกำหนดแนวทาง พร้อมไฟล์ใช้งานสำหรับธุรกิจเริ่มต้น', 'poster.jpg'],
  ['Brand Identity Package', 'ชุดอัตลักษณ์แบรนด์', 'เริ่มต้น ฿18,000', 'โลโก้ สี ฟอนต์ นามบัตร และคู่มือแนวทางแบรนด์ในชุดเดียว', 'business-card.jpg'],
  ['Rebrand / Refresh', 'ปรับภาพลักษณ์แบรนด์', 'เริ่มต้น ฿12,000', 'ปรับโลโก้เดิมให้ร่วมสมัยขึ้น โดยยังรักษาความจำของแบรนด์', 'stamp.jpg'],
  ['Single Design', 'ออกแบบกราฟิกเดี่ยว', 'เริ่มต้น ฿3,000', 'งานกราฟิกหนึ่งชิ้นสำหรับสื่อขาย สื่อออนไลน์ หรือสื่อสิ่งพิมพ์', 'flyer.jpg'],
].forEach(([englishName, name, priceLabel, description, image]) => add({
  name,
  englishName,
  category: 'identity',
  categoryLabel: 'โลโก้และอัตลักษณ์',
  priceLabel,
  description,
  format: 'บริการออกแบบ · ราคาเริ่มต้น',
  image: imageFor(image),
  source: 'Thai Business Help pricing',
  sourceUrl: 'https://thaibusinesshelp.com/pricing',
}));

const cardOptions = [
  { label: 'นามบัตรกระดาษอาร์ต 250 แกรม', english: '250 g art paper business card', price: [900, 1750, 2500], image: 'business-card.jpg', detail: 'พิมพ์สีเต็มบนกระดาษอาร์ต 250 แกรม ตัดตรง เหมาะกับงานเริ่มต้น' },
  { label: 'นามบัตรอาร์ต 250 แกรม เคลือบด้าน', english: '250 g matte laminated business card', price: [1000, 2000, 3000], image: 'business-card.jpg', detail: 'กระดาษอาร์ต 250 แกรม เคลือบด้าน ช่วยให้จับถนัดและลดแสงสะท้อน' },
  { label: 'นามบัตรกระดาษอาร์ต 300 แกรม', english: '300 g art paper business card', price: [1000, 2000, 3000], image: 'business-card.jpg', detail: 'กระดาษหนาขึ้นสำหรับภาพลักษณ์ที่จริงจัง พิมพ์หน้าเดียวหรือสองหน้าได้' },
  { label: 'นามบัตรอาร์ต 300 แกรม เคลือบด้าน', english: '300 g matte laminated business card', price: [1100, 2250, 3500], image: 'business-card.jpg', detail: 'งานพิมพ์นามบัตร 300 แกรม พร้อมเคลือบด้านสำหรับแบรนด์และทีมงาน' },
  { label: 'นามบัตรอาร์ต 300 แกรม เคลือบด้าน + Spot UV', english: '300 g matte laminated + spot UV card', price: [1400, 3000, 4000], image: 'business-card.jpg', detail: 'เพิ่ม Spot UV สองด้านให้จุดสำคัญของโลโก้หรือตัวอักษรสะดุดตา' },
];
const cardQuantities = [200, 500, 1000];
for (const option of cardOptions) {
  cardQuantities.forEach((quantity, index) => add({
    name: `${option.label} ${quantity} ใบ`,
    englishName: `${option.english}, ${quantity} pcs`,
    category: 'business-card',
    categoryLabel: 'นามบัตร',
    priceLabel: `฿${option.price[index].toLocaleString('th-TH')}`,
    description: option.detail,
    format: `${quantity} ใบ · งานพิมพ์นามบัตร`,
    image: imageFor(option.image),
    source: 'Infi Print price list',
    sourceUrl: 'https://infiprint.com/en/pricelist.html',
  }));
}

const expressOptions = [
  { label: 'นามบัตรด่วน 300 แกรม', english: 'express 300 g art paper', price: [1000, 1300] },
  { label: 'นามบัตรด่วน 300 แกรม เคลือบด้าน', english: 'express 300 g matte laminated', price: [1100, 1400] },
];
for (const option of expressOptions) {
  [100, 200].forEach((quantity, index) => add({
    name: `${option.label} ${quantity} ใบ`,
    englishName: `${option.english}, ${quantity} pcs`,
    category: 'business-card',
    categoryLabel: 'นามบัตร',
    priceLabel: `฿${option.price[index].toLocaleString('th-TH')}`,
    description: `${option.label} สำหรับงานที่ต้องการรอบผลิตสั้น พร้อมเตรียมไฟล์ก่อนส่งพิมพ์`,
    format: `${quantity} ใบ · ระยะผลิตอ้างอิง 1–2 วัน`,
    image: imageFor('business-card.jpg'),
    source: 'Infi Print price list',
    sourceUrl: 'https://infiprint.com/en/pricelist.html',
  }));
}

const brochureOptions = [
  { label: 'โบรชัวร์ A5 กระดาษอาร์ต 130 แกรม', english: 'A5 130 g art paper brochure', prices: [4890, 6380, 9490], image: 'brochure.jpg' },
  { label: 'โบรชัวร์ A5 กระดาษอาร์ต 160 แกรม', english: 'A5 160 g art paper brochure', prices: [5090, 6540, 9890], image: 'brochure.jpg' },
  { label: 'โบรชัวร์ A4 กระดาษอาร์ต 130 แกรม', english: 'A4 130 g art paper brochure', prices: [4990, 7380, 11690], image: 'brochure.jpg' },
  { label: 'โบรชัวร์ A4 กระดาษอาร์ต 160 แกรม', english: 'A4 160 g art paper brochure', prices: [5080, 7700, 12490], image: 'brochure.jpg' },
  { label: 'โบรชัวร์ A3 กระดาษอาร์ต 130 แกรม', english: 'A3 130 g art paper brochure', prices: [6890, 10290, 17900], image: 'brochure.jpg' },
  { label: 'โบรชัวร์ A3 กระดาษอาร์ต 160 แกรม', english: 'A3 160 g art paper brochure', prices: [7090, 10960, 19500], image: 'brochure.jpg' },
];
const brochureQuantities = [1000, 4000, 10000];
for (const option of brochureOptions) {
  brochureQuantities.forEach((quantity, index) => add({
    name: `${option.label} ${quantity} ใบ`,
    englishName: `${option.english}, ${quantity} pcs`,
    category: 'brochure',
    categoryLabel: 'โบรชัวร์',
    priceLabel: `฿${option.prices[index].toLocaleString('th-TH')}`,
    description: 'โบรชัวร์พิมพ์สองด้านสำหรับแนะนำสินค้า บริการ เมนู หรือข้อมูลกิจการ',
    format: `${quantity.toLocaleString('th-TH')} ใบ · พิมพ์สองด้าน`,
    image: imageFor(option.image),
    source: 'Infi Print price list',
    sourceUrl: 'https://infiprint.com/en/pricelist.html',
  }));
}

[
  ['นามบัตร Basic', 'Business card Basic', '฿590', 'นามบัตรงานพิมพ์พื้นฐานสำหรับเริ่มต้นแนะนำตัวและติดต่อธุรกิจ', 'business-card.jpg'],
  ['ฉลากสินค้า', 'Label sticker', '฿890', 'ฉลากสินค้าพิมพ์สีสำหรับติดบนบรรจุภัณฑ์และสินค้าหน้าร้าน', 'label.jpg'],
  ['ป้ายแท็กสินค้า', 'Product tag', '฿790', 'ป้ายแท็กสินค้าเพื่อเล่าเรื่องแบรนด์และข้อมูลสินค้าบนชั้นวาง', 'label.jpg'],
  ['การ์ดขอบคุณ', 'Thank you card', '฿690', 'การ์ดขอบคุณสำหรับใส่ไปกับออเดอร์หรือส่งต่อความรู้สึกหลังการขาย', 'business-card.jpg'],
].forEach(([name, englishName, priceLabel, description, image]) => add({
  name,
  englishName,
  category: 'labels',
  categoryLabel: 'ฉลากและป้าย',
  priceLabel,
  description,
  format: 'ราคาเริ่มต้นจากรายการต้นทาง',
  image: imageFor(image),
  source: 'Thai Printing Center',
  sourceUrl: 'https://page.line.me/hni4116f',
}));

[
  ['Business Cards', 'Business cards', '$23', 'Premium business cards with multiple paper stocks, sizes and finishes.', 'moo-business.jpg'],
  ['Postcards', 'Postcards', '$24', 'Double-sided postcards for promotions, inserts and direct mail.', 'postcard.jpg'],
  ['Brochures', 'Brochures', '$40', 'Custom brochures for event handouts, product information and marketing.', 'brochure.jpg'],
  ['Flyers', 'Flyers', '$36', 'Short-run flyers available across several sizes and paper stocks.', 'moo-flyer.jpg'],
  ['Stickers and Labels', 'Stickers and labels', '$14', 'Custom stickers for packaging, labelling and brand details.', 'moo-sticker.jpg'],
  ['Name Tags', 'Name tag stickers', '$23', 'Write-on name tag stickers for events and teams.', 'label.jpg'],
  ['Holiday Cards', 'Holiday cards', '$42', 'Printed greeting cards for seasonal notes and customer messages.', 'moo-card.jpg'],
  ['Return Address Labels', 'Return address labels', '$26.40', 'Tear-proof address labels for orders and envelopes.', 'envelope.jpg'],
  ['Hardcover Notebook', 'Hardcover notebook', '$24', 'A tactile notebook that carries a visual identity beyond the first meeting.', 'moo-notebook.jpg'],
].forEach(([name, englishName, priceLabel, description, image]) => add({
  name,
  englishName,
  category: 'stationery',
  categoryLabel: 'สื่อสิ่งพิมพ์',
  priceLabel: `เริ่มต้น ${priceLabel}`,
  description,
  format: 'ราคาเริ่มต้นจากรายการต้นทาง · สกุลเงิน USD',
  image: imageFor(image),
  source: 'MOO product catalogue',
  sourceUrl: 'https://www.moo.com/us/products',
}));

await mkdir(publicDir, { recursive: true });
for (const [filename, url] of Object.entries(imageSources)) {
  const response = await fetch(url, { headers: { 'user-agent': 'Design-onelife catalogue demo' } });
  if (!response.ok) throw new Error(`Could not download ${filename}: ${response.status}`);
  await writeFile(new URL(filename, publicDir), Buffer.from(await response.arrayBuffer()));
}

const output = `export type Product = {\n  id: string;\n  name: string;\n  englishName: string;\n  category: string;\n  categoryLabel: string;\n  priceLabel: string;\n  description: string;\n  format: string;\n  image: string;\n  source: string;\n  sourceUrl: string;\n};\n\nexport const products: Product[] = ${JSON.stringify(products, null, 2)};\n`;
await writeFile(new URL('../lib/products.ts', import.meta.url), output);
console.log(`Generated ${products.length} products and ${Object.keys(imageSources).length} local product images.`);
