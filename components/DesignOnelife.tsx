'use client';

import { useEffect, useMemo, useState } from 'react';
import { company } from '@/lib/site';
import { products, type Product } from '@/lib/products';

const categoryLinks = [
  { key: 'identity', label: 'โลโก้และอัตลักษณ์' },
  { key: 'business-card', label: 'นามบัตร' },
  { key: 'brochure', label: 'โบรชัวร์' },
  { key: 'labels', label: 'ฉลากและป้าย' },
  { key: 'stationery', label: 'สื่อสิ่งพิมพ์' },
];

function ProductCard({ product, onOpen, featured = false }: { product: Product; onOpen: (product: Product) => void; featured?: boolean }) {
  return (
    <button className="product-card" type="button" onClick={() => onOpen(product)} aria-label={`เปิดรายละเอียด ${product.name}`}>
      <span className="product-card-image">
        <img src={product.image} alt={product.name} width="720" height="540" loading={featured ? 'eager' : 'lazy'} fetchPriority={featured ? 'high' : 'auto'} />
      </span>
      <span className="product-card-body">
        <span className="product-card-category">{product.categoryLabel}</span>
        <span className="product-card-title">{product.name}</span>
        <span className="product-card-foot"><span>ดูรายละเอียด</span><strong>{product.priceLabel}</strong></span>
      </span>
    </button>
  );
}

function ProductDialog({ product, onClose }: { product: Product; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    const previousOverflow = document.body.style.overflow;
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const subject = encodeURIComponent(`สอบถามงาน ${product.name}`);
  const titleId = `product-dialog-title-${product.id}`;

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={onClose}>
      <section className="product-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} onMouseDown={(event) => event.stopPropagation()}>
        <button className="dialog-close" type="button" onClick={onClose} aria-label="ปิดรายละเอียด">ปิด</button>
        <div className="dialog-image"><img src={product.image} alt={product.name} width="960" height="720" /></div>
        <div className="dialog-content">
          <p className="dialog-category">{product.categoryLabel}</p>
          <h2 id={titleId}>{product.name}</h2>
          <p className="dialog-english">{product.englishName}</p>
          <dl className="dialog-details">
            <div><dt>ราคาเดโม</dt><dd>{product.priceLabel}</dd></div>
            <div><dt>รูปแบบ</dt><dd>{product.format}</dd></div>
          </dl>
          <p className="dialog-description">{product.description}</p>
          <p className="dialog-note">ราคาถูกปรับให้อยู่ในช่วง ฿300 ถึง ฿2,000 สำหรับเดโม ควรคุยรายละเอียด ขนาด และรอบผลิตกับ Design onelife ก่อนสั่งงานจริง</p>
          <div className="dialog-actions">
            <a className="button button--primary" href={`tel:${company.phone}`}>โทรคุยงาน</a>
            <a className="button button--quiet" href={`mailto:${company.email}?subject=${subject}`}>ส่งอีเมล</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function DesignOnelife() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const featuredProducts = products.slice(0, 3);
  const heroProduct = products.find((product) => product.category === 'business-card') || products[0];

  const visibleProducts = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatches = activeCategory === 'all' || product.category === activeCategory;
      const textMatches = !normalized || [product.name, product.englishName, product.categoryLabel].join(' ').toLowerCase().includes(normalized);
      return categoryMatches && textMatches;
    });
  }, [activeCategory, searchTerm]);

  const countFor = (key: string) => key === 'all' ? products.length : products.filter((product) => product.category === key).length;

  const chooseCategory = (key: string) => {
    setActiveCategory(key);
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <a className="skip-link" href="#main">ข้ามไปยังเนื้อหา</a>
      <header className="site-header">
        <div className="container nav-inner">
          <a className="wordmark" href="#top" aria-label="Design onelife กลับด้านบน"><span>design</span><span>onelife</span></a>
          <nav className="site-nav" aria-label="เมนูหลัก">
            <a href="#services">บริการ</a>
            <a href="#catalogue">แคตตาล็อก</a>
            <a href="#process">ขั้นตอน</a>
          </nav>
          <a className="nav-action" href={`tel:${company.phone}`}>คุยเรื่องงาน</a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-mark">Design onelife</p>
              <h1>ทำให้ไอเดีย <span className="misreg" data-text="อยู่ในมือ">อยู่ในมือ</span></h1>
              <p className="lead">ออกแบบกราฟิก โลโก้ และงานพิมพ์ให้ธุรกิจของคุณเริ่มใช้งานได้จริง</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#catalogue">ดูงานที่สั่งได้</a>
                <a className="button button--quiet" href={`mailto:${company.email}`}>ส่งบรีฟทางอีเมล</a>
              </div>
            </div>
            <figure className="hero-poster grained">
              <img src="/products/poster.jpg" alt="โปสเตอร์งานพิมพ์ตัวอย่าง" width="1200" height="900" fetchPriority="high" />
              <figcaption><strong>งานเริ่มจากกระดาษ</strong><span>ภาพตัวอย่างงานพิมพ์จาก Wikimedia Commons</span></figcaption>
              <div className="hero-plate hero-plate--blue">logo<br />stamp<br />print</div>
              <div className="hero-plate hero-plate--pink">01</div>
            </figure>
          </div>
        </section>

        <section className="services-section" id="services" aria-labelledby="services-title">
          <div className="container services-grid">
            <div className="section-head">
              <h2 id="services-title">กระดาษที่ทำงานแทนคุณ</h2>
              <p>ตั้งแต่ชื่อบนหน้าร้านจนถึงสิ่งที่ลูกค้าหยิบกลับบ้าน งานออกแบบจะต้องชัดก่อนออกจากสตูดิโอ</p>
            </div>
            <ul className="service-index">
              <li><button type="button" onClick={() => chooseCategory('identity')}><strong>01</strong><span>โลโก้</span><small>บรีฟ</small></button></li>
              <li><button type="button" onClick={() => chooseCategory('business-card')}><strong>02</strong><span>นามบัตร</span><small>จำแบรนด์</small></button></li>
              <li><button type="button" onClick={() => chooseCategory('labels')}><strong>03</strong><span>ฉลาก</span><small>ชัดเจน</small></button></li>
              <li><button type="button" onClick={() => chooseCategory('brochure')}><strong>04</strong><span>โบรชัวร์</span><small>อ่านจบ</small></button></li>
            </ul>
          </div>
        </section>

        <section className="featured-section" aria-labelledby="featured-title">
          <div className="container">
            <div className="section-head section-head--split">
              <h2 id="featured-title">ชิ้นที่เริ่มคุยกันได้</h2>
              <p>เปิดดูราคาเดโม แล้วส่งชื่อรายการที่ชอบมาให้สตูดิโอช่วยปรับเป็นงานของคุณ</p>
            </div>
            <div className="featured-grid">
              {featuredProducts.map((product) => <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} featured />)}
            </div>
          </div>
        </section>

        <section className="catalogue-section" id="catalogue" aria-labelledby="catalogue-title">
          <div className="container">
            <div className="catalogue-head">
              <div className="section-head"><h2 id="catalogue-title">รายการงานที่หยิบไปต่อได้</h2><p>รวม {products.length} รายการจริงจากแหล่งอ้างอิงงานออกแบบและงานพิมพ์ เพื่อใช้เป็นจุดตั้งต้นของใบเสนอราคา</p></div>
              <label className="search-field"><span>ค้นหารายการ</span><input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="เช่น นามบัตร หรือ flyer" type="search" /></label>
            </div>
            <div className="filter-row" role="group" aria-label="กรองหมวดงาน">
              <button className={`filter-button ${activeCategory === 'all' ? 'is-active' : ''}`} type="button" onClick={() => setActiveCategory('all')}>ทั้งหมด <span>{countFor('all')}</span></button>
              {categoryLinks.map((category) => <button key={category.key} className={`filter-button ${activeCategory === category.key ? 'is-active' : ''}`} type="button" onClick={() => setActiveCategory(category.key)}>{category.label} <span>{countFor(category.key)}</span></button>)}
            </div>
            <p className="catalogue-status" role="status">แสดง {visibleProducts.length} จาก {products.length} รายการ</p>
            <div className="product-grid">
              {visibleProducts.map((product) => <ProductCard key={product.id} product={product} onOpen={setSelectedProduct} />)}
            </div>
            {visibleProducts.length === 0 ? <p className="empty-state">ยังไม่พบรายการ ลองค้นด้วยคำสั้นลงหรือเลือกหมวดอื่น</p> : null}
          </div>
        </section>

        <section className="process-section" id="process" aria-labelledby="process-title">
          <div className="container process-grid">
            <div className="process-copy"><h2 id="process-title">สามจังหวะก่อนงานออกจากโต๊ะ</h2><p className="lead">คุยให้เข้าใจ วางระบบให้เห็น แล้วค่อยส่งไฟล์ที่ใช้ได้จริง</p></div>
            <ol className="process-list">
              <li><h3>คุยโจทย์</h3><p>รู้ว่าต้องสื่ออะไร ใครเป็นคนอ่าน และงานจะไปอยู่ที่ไหน</p><span className="process-object process-object--blue">brief</span></li>
              <li><h3>วางภาพ</h3><p>ลองน้ำหนักตัวอักษร สี และสัดส่วนให้เห็นก่อนตัดสินใจ</p><span className="process-object process-object--pink">type<br />colour</span></li>
              <li><h3>ส่งต่อ</h3><p>จัดไฟล์สำหรับใช้งานจริง ทั้งออนไลน์และงานพิมพ์ที่เลือกไว้</p><span className="process-object process-object--paper">ready</span></li>
            </ol>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div><h2 id="contact-title">มีงานอยู่ในหัวแล้ว</h2><p className="lead">ส่งชื่อธุรกิจ ขนาดงาน หรือภาพที่ชอบมาได้เลย เดี๋ยวคุยต่อให้เป็นชิ้นงาน</p></div>
            <div className="contact-details">
              <p><strong>{company.thaiName}</strong><span>{company.englishName}</span></p>
              <p><span>{company.address}</span><span>เลขนิติบุคคล {company.registration}</span></p>
              <div className="contact-actions"><a className="button button--quiet" href={`tel:${company.phone}`}>{company.phone}</a><a className="button button--quiet" href={`mailto:${company.email}`}>ส่งอีเมล</a></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-mast"><span className="wordmark wordmark--footer"><span>design</span><span>onelife</span></span><p>กราฟิกที่อยู่กับธุรกิจไปนานกว่าหนึ่งวัน</p></div>
          <div className="footer-links"><a href="#services">บริการ</a><a href="#catalogue">แคตตาล็อก</a><a href="#contact">ติดต่อ</a></div>
          <p className="footer-note">รายการและภาพอ้างอิงจาก <a href="https://infiprint.com/en/pricelist.html">Infi Print</a>, <a href="https://page.line.me/hni4116f">Thai Printing Center</a> และ <a href="https://www.moo.com/us/products">MOO</a>, ราคาเดโมปรับให้อยู่ในช่วง ฿300 ถึง ฿2,000, ภาพสินค้า: Wikimedia Commons และ MOO</p>
        </div>
      </footer>

      {selectedProduct ? <ProductDialog product={selectedProduct} onClose={() => setSelectedProduct(null)} /> : null}
    </>
  );
}
