import { useEffect } from 'react';
import fabric from './assets/pink.jpg';

const SERVICES = [
  { n: '01', ar: 'إزالة الشعر بالليزر', body: 'أحدث أجهزة الليزر العالمية، Candela، داخل المركز في سيدي جابر.' },
  { n: '02', ar: 'الفيلر والبوتكس', body: 'حقن الفيلر والبوتكس والخيوط الفرنسية لشد الوجه.' },
  { n: '03', ar: 'التقشير الكيميائي', body: 'تقشير كيميائي وتقشير بالكريستالات لإزالة التصبغ والبقع السوداء.' },
  { n: '04', ar: 'الميزوليبوليسيس', body: 'حقن لإذابة الدهون المتركزة.' },
  { n: '05', ar: 'نضارة البشرة', body: 'علاجات نضارة وإشراق للبشرة داخل العيادة.' },
  { n: '06', ar: 'تساقط الشعر', body: 'علاج تساقط الشعر ضمن خدمات المركز.' },
];

const FACTS = ['ليزر Candela', 'سيدي جابر · الإسكندرية', 'جلدية وتجميل'];

export function App() {
  useEffect(() => {
    const items = Array.from(document.querySelectorAll('.k-reveal'));
    document.body.classList.add('ready');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="k">
      <a className="k-skip" href="#services">تخطَّ إلى الخدمات</a>

      <header className="k-bar">
        <div className="k-bar-in">
          <span className="k-mark">Skin<span>Arts</span></span>
          <span className="k-bar-loc">سيدي جابر · الإسكندرية</span>
          <a className="k-bar-tel" href="tel:01128433133" dir="ltr">011 2843 3133</a>
        </div>
      </header>

      <section className="k-hero">
        <div className="k-hero-in">
          <div className="k-hero-main">
          <p className="k-kick">عيادة سكين أرتس للتجميل والجلدية</p>
          <h1 className="k-h1">
            <span>أفضل مركز تجميل</span>
            <span>لإزالة الشعر <em>بالليزر</em></span>
            <span className="k-h1-b">بالإسكندرية</span>
          </h1>
          <div className="k-hero-foot">
            <p className="k-hero-sub">
              نستخدم أحدث الأجهزة العالمية لإزالة الشعر بالليزر <b>Candela</b> في قلب الإسكندرية بمنطقة سيدي جابر.
              يقدم المركز علاجات مؤثرة وآمنة باستخدام أحدث الوسائل والتقنيات الحديثة.
            </p>
            <div className="k-cta">
              <a className="k-btn k-btn-solid" href="tel:01128433133">اتصل الآن</a>
              <a className="k-btn k-btn-line" href="tel:035459363" dir="ltr">03 545 9363</a>
            </div>
          </div>
          </div>
          <ul className="k-hero-side">
            {FACTS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="k-notice">
        <p>ملاحظة هامة: ليس لنا فروع أخرى بأي محافظة عدا الإسكندرية</p>
      </div>

      <figure className="k-band">
        <img src={fabric} alt="أوراق نبات وقماش كريمي" />
        <figcaption>
          <span className="k-band-l">Candela · أحدث أجهزة الليزر</span>
          <span className="k-band-r">صورة: قماش وأوراق، ملكية عامة (CC0)، ويكيميديا كومنز</span>
        </figcaption>
      </figure>

      <section className="k-services" id="services">
        <div className="k-services-head">
          <h2>الخدمات</h2>
          <p>ما يقدمه المركز، بالكلمات المنشورة على موقعه.</p>
        </div>
        <ul className="k-grid">
          {SERVICES.map((s) => (
            <li className="k-cell k-reveal" key={s.n}>
              <span className="k-cell-n">{s.n}</span>
              <h3>{s.ar}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="k-quote">
        <blockquote>
          <p dir="ltr">“The true work of art is but a shadow of the divine perfection”</p>
          <cite dir="ltr">Michelangelo</cite>
        </blockquote>
      </section>

      <section className="k-contact">
        <div className="k-contact-in">
          <h2>الحجز والاستفسار</h2>
          <div className="k-phones">
            <a href="tel:01128433133" dir="ltr">011 2843 3133</a>
            <a href="tel:035459363" dir="ltr">03 545 9363</a>
          </div>
          <ul className="k-facts">
            {FACTS.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="k-contact-note">
            العنوان التفصيلي والمواعيد غير منشورة على الموقع القديم. الاتصال هاتفياً هو طريق الحجز المنشور.
          </p>
        </div>
      </section>

      <footer className="k-foot">
        <p>تصميم عرض غير رسمي. البيانات والصور من الموقع القديم للعيادة.</p>
      </footer>
    </div>
  );
}
