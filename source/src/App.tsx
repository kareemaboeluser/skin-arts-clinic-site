import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FileCard, CopyButton } from '@instinct/files';
import heroLight from './photos/hero-light.webp';
import skinLayers from './photos/skin-layers.webp';

const WA_NUMBER = '201128433133';

type Branch = {
    id: string;
    name: string;
    address: string;
    phones: string[];
    tel: string[];
    map: string;
};

const BRANCHES: Branch[] = [
    {
        id: 'sidi-gaber',
        name: 'سيدي جابر',
        address: '٣٣٢ طريق الحرية، أمام محطة قطار سيدي جابر الرئيسية',
        phones: ['03-5459363', '011-2843-3133'],
        tel: ['+2035459363', '+201128433133'],
        map: 'https://www.google.com/maps/search/?api=1&query=Skin+Arts+Clinic+332+El+Horreya+Rd+Sidi+Gabr+Alexandria',
    },
    {
        id: 'zizinia',
        name: 'زيزينيا',
        address: '١٤٣ شارع عبد السلام عارف، زيزينيا',
        phones: ['03-5832775', '012-0889-3938'],
        tel: ['+2035832775', '+201208893938'],
        map: 'https://www.google.com/maps/search/?api=1&query=Skin+Arts+Clinic+143+Abd+El+Salam+Aref+Zizinia+Alexandria',
    },
];

const SERVICES = [
    {
        id: 'laser',
        name: 'إزالة الشعر بالليزر',
        layer: 'البصيلة',
        line: 'أجهزة Candela، وإعدادات بتتظبط على نوع البشرة ولون الشعر.',
        body: 'الليزر بيستهدف الميلانين في بصيلة الشعر. الجهاز والإعدادات بيتغيّروا حسب لون البشرة ولون الشعر، وعشان كده الكشف قبل أول جلسة مش رفاهية. عدد الجلسات والمسافة بينها بتتحدد على حسب المنطقة ونوع الشعر.',
    },
    {
        id: 'inject',
        name: 'الفيلر والبوتوكس والخيوط الفرنسية',
        layer: 'الأدمة',
        body: 'حقن لشد الوجه وتحديد الملامح. الكمية والمناطق بتتراجع قبل الجلسة، والخطة بتتكتب بالمليمتر مش بالتقدير.',
        line: 'شد الوجه وتحديد الملامح، بكميات محسوبة.',
    },
    {
        id: 'peel',
        name: 'التقشير الكيميائي والكريستالي',
        layer: 'البشرة',
        body: 'تقشير سطحي لتجديد البشرة وعلاج التصبغات والبقع السوداء. نوع التقشير وتركيزه بيتحددوا حسب حالة البشرة وحساسيتها.',
        line: 'للتصبغات والبقع وتجديد سطح البشرة.',
    },
    {
        id: 'meso',
        name: 'الميزوليبوليسيس',
        layer: 'الأدمة',
        body: 'حقن لإذابة الدهون المتركزة وعلاج السيلوليت في مناطق محددة. بيتقيّم بعد الكشف، ومش مناسب لكل جسم.',
        line: 'للدهون المتركزة والسيلوليت.',
    },
    {
        id: 'plasma',
        name: 'البلازما',
        layer: 'الأدمة',
        body: 'بلازما لنضارة البشرة، وعلاج تساقط الشعر. الجلسات بتتحدد على حسب سبب التساقط أو حالة البشرة.',
        line: 'نضارة البشرة وتساقط الشعر.',
    },
];

const LAYERS = [
    {
        id: 'epidermis',
        name: 'البشرة',
        latin: 'Epidermis',
        body: 'السطح اللي بنشوفه. التقشير الكيميائي والكريستالي بيشتغل هنا.',
    },
    {
        id: 'dermis',
        name: 'الأدمة',
        latin: 'Dermis',
        body: 'طبقة الكولاجين والإيلاستين. البلازما والميزوليبوليسيس بيشتغلوا هنا.',
    },
    {
        id: 'follicle',
        name: 'البصيلة',
        latin: 'Follicle',
        body: 'الميلانين في بصيلة الشعر هو هدف إزالة الشعر بالليزر.',
    },
];

const FAQS = [
    {
        q: 'إزاي أحجز؟',
        a: 'من زرار واتساب تحت، أو بالتليفون على أرقام الفرعين. المواعيد يوميًا من ١٠ الصبح لـ ١٠ بالليل، ما عدا الجمعة.',
    },
    {
        q: 'فيه فروع تانية؟',
        a: 'فرعين في الإسكندرية بس: سيدي جابر وزيزينيا. العيادة نفسها منزّلة تنبيه إن مفيش فروع ليها في أي محافظة تانية.',
    },
    {
        q: 'الأسعار معلنة؟',
        a: 'لأ. الأسعار مش منشورة على موقع العيادة، وبتتحدد بعد الكشف على حسب المنطقة والجلسات.',
    },
    {
        q: 'هل الليزر مناسب لكل أنواع البشرة؟',
        a: 'ده بيتحدد في الكشف. لون البشرة ولون الشعر بيأثروا على اختيار الجهاز والإعدادات، وممكن الدكتور يقرر إن نوع تاني من العلاج أنسب لحالتك.',
    },
    {
        q: 'إيه اللي بيحصل قبل الجلسة؟',
        a: 'الفريق بيشرحلك التحضير والوقت اللي بين الجلسات قبل ما تبدأ، وبتتكتب لك الخطة. لو بتاخد دواء أو عندك حساسية، قولها في الكشف.',
    },
];

const TIME_OPTIONS = ['أقرب موعد متاح', 'صباحًا', 'مساءً'];

function Arrow({ className = '' }: { className?: string }) {
    return (
        <svg className={`sa-arrow ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M20 12H5" />
            <path d="M11 6l-6 6 6 6" />
        </svg>
    );
}

function Phone({ className = '' }: { className?: string }) {
    return (
        <svg className={`sa-ico ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M7.2 3.8h2.4l1.3 3.4-1.8 1.3a11 11 0 0 0 5.4 5.4l1.3-1.8 3.4 1.3v2.4a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 5.2 6a2 2 0 0 1 2-2.2Z" />
        </svg>
    );
}

function Pin({ className = '' }: { className?: string }) {
    return (
        <svg className={`sa-ico ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 21s6.4-5.6 6.4-10.4A6.4 6.4 0 0 0 5.6 10.6C5.6 15.4 12 21 12 21Z" />
            <circle cx="12" cy="10.4" r="2.4" />
        </svg>
    );
}

function DepthObject() {
    const [active, setActive] = useState<string | null>(null);
    const wrap = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const node = wrap.current;
        if (!node) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const onMove = (event: PointerEvent) => {
            const rect = node.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            node.style.setProperty('--sa-tilt-y', `${(-x * 16).toFixed(2)}deg`);
            node.style.setProperty('--sa-tilt-x', `${(y * 12).toFixed(2)}deg`);
        };
        const onLeave = () => {
            node.style.setProperty('--sa-tilt-y', '0deg');
            node.style.setProperty('--sa-tilt-x', '0deg');
        };

        node.addEventListener('pointermove', onMove);
        node.addEventListener('pointerleave', onLeave);
        return () => {
            node.removeEventListener('pointermove', onMove);
            node.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <>
            <div className="sa-depth-wrap">
            <div className="sa-depth" ref={wrap} aria-hidden="true">
                <div className="sa-depth__stage">
                    <div className="sa-depth__spin">
                        <div className={`sa-plane sa-plane--top${active === 'epidermis' ? ' is-lit' : ''}`}>
                            <span className="sa-plane__tag">البشرة</span>
                        </div>
                        <div className={`sa-plane sa-plane--mid${active === 'dermis' ? ' is-lit' : ''}`}>
                            <span className="sa-plane__tag">الأدمة</span>
                        </div>
                        <div className={`sa-plane sa-plane--deep${active === 'follicle' ? ' is-lit' : ''}`}>
                            <span className="sa-plane__tag">البصيلة</span>
                        </div>
                        <div className="sa-depth__beam" />
                    </div>
                </div>
                <div className="sa-depth__floor" />
            </div>
            <p className="sa-depth__cap">رسم توضيحي لطبقات الجلد — مش صورة حقيقية</p>
            </div>

            <ul className="sa-layers">
                {LAYERS.map((layer, index) => (
                    <li key={layer.id}>
                        <button
                            type="button"
                            className={`sa-layer${active === layer.id ? ' is-active' : ''}`}
                            onMouseEnter={() => setActive(layer.id)}
                            onMouseLeave={() => setActive(null)}
                            onFocus={() => setActive(layer.id)}
                            onBlur={() => setActive(null)}
                            aria-pressed={active === layer.id}
                        >
                            <span className="sa-layer__idx">{['01', '02', '03'][index]}</span>
                            <span className="sa-layer__name">{layer.name}</span>
                            <span className="sa-layer__latin" dir="ltr">{layer.latin}</span>
                            <span className="sa-layer__body">{layer.body}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </>
    );
}

function Services() {
    const [open, setOpen] = useState<string | null>('laser');

    return (
        <ul className="sa-services">
            {SERVICES.map((service, index) => {
                const isOpen = open === service.id;
                return (
                    <li key={service.id} className={`sa-service${isOpen ? ' is-open' : ''}`}>
                        <h3 className="sa-service__head">
                            <button
                                type="button"
                                className="sa-service__btn"
                                aria-expanded={isOpen}
                                onClick={() => setOpen(isOpen ? null : service.id)}
                            >
                                <span className="sa-service__idx">{['01', '02', '03', '04', '05'][index]}</span>
                                <span className="sa-service__name">{service.name}</span>
                                <span className="sa-service__layer">{service.layer}</span>
                                <span className="sa-service__plus" aria-hidden="true" />
                            </button>
                        </h3>
                        <div className="sa-service__panel">
                            <div className="sa-service__inner">
                                <p className="sa-service__line">{service.line}</p>
                                <p className="sa-service__body">{service.body}</p>
                            </div>
                        </div>
                    </li>
                );
            })}
        </ul>
    );
}

function Booking() {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [service, setService] = useState(SERVICES[0].name);
    const [branch, setBranch] = useState(BRANCHES[0].name);
    const [when, setWhen] = useState(TIME_OPTIONS[0]);
    const [error, setError] = useState<string | null>(null);

    const message = useMemo(() => {
        const lines = ['السلام عليكم، عايز أحجز في عيادة سكين أرتس.'];
        lines.push(`الخدمة: ${service}`);
        lines.push(`الفرع: ${branch}`);
        lines.push(`الوقت المفضل: ${when}`);
        if (name.trim()) lines.push(`الاسم: ${name.trim()}`);
        if (phone.trim()) lines.push(`الموبايل: ${phone.trim()}`);
        return lines.join('\n');
    }, [name, phone, service, branch, when]);

    const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

    const check = () => {
        const cleanName = name.trim();
        const digits = phone.replace(/[^\d]/g, '');
        if (cleanName.length < 2) {
            setError('اكتب اسمك الأول، حرفين على الأقل.');
            return false;
        }
        if (phone.trim() && (digits.length < 8 || digits.length > 15)) {
            setError('رقم الموبايل مش مظبوط. اكتبه أرقام بس، من ٨ لـ ١٥ رقم.');
            return false;
        }
        setError(null);
        return true;
    };

    return (
        <div className="sa-book">
            <form className="sa-book__form" onSubmit={(event) => event.preventDefault()} noValidate>
                <div className="sa-field">
                    <label htmlFor="sa-name">الاسم</label>
                    <input
                        id="sa-name"
                        type="text"
                        autoComplete="name"
                        placeholder="اسمك"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        aria-invalid={Boolean(error && name.trim().length < 2)}
                    />
                </div>

                <div className="sa-field">
                    <label htmlFor="sa-phone">الموبايل <span>(اختياري)</span></label>
                    <input
                        id="sa-phone"
                        type="tel"
                        inputMode="tel"
                        dir="ltr"
                        autoComplete="tel"
                        placeholder="01xxxxxxxxx"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                    />
                </div>

                <fieldset className="sa-choice">
                    <legend>الخدمة</legend>
                    <div className="sa-chips">
                        {SERVICES.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className={`sa-chip${service === item.name ? ' is-on' : ''}`}
                                aria-pressed={service === item.name}
                                onClick={() => setService(item.name)}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="sa-choice">
                    <legend>الفرع</legend>
                    <div className="sa-chips">
                        {BRANCHES.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className={`sa-chip${branch === item.name ? ' is-on' : ''}`}
                                aria-pressed={branch === item.name}
                                onClick={() => setBranch(item.name)}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="sa-choice">
                    <legend>الوقت المفضل</legend>
                    <div className="sa-chips">
                        {TIME_OPTIONS.map((item) => (
                            <button
                                key={item}
                                type="button"
                                className={`sa-chip${when === item ? ' is-on' : ''}`}
                                aria-pressed={when === item}
                                onClick={() => setWhen(item)}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </fieldset>

                {error ? (
                    <p className="sa-error" role="alert">{error}</p>
                ) : (
                    <p className="sa-hint">الاسم والرقم بيستخدموا بس لتكوين رسالة الواتساب. مفيش أي بيانات بتتخزن، والرسالة إنت اللي بتبعتاها للعيادة.</p>
                )}
            </form>

            <div className="sa-book__out">
                <p className="sa-book__label">الرسالة اللي هتتبعت</p>
                <pre className="sa-book__msg" dir="rtl">{message}</pre>
                <div className="sa-book__actions">
                    <a
                        className="sa-btn sa-btn--beam"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => {
                            if (!check()) event.preventDefault();
                        }}
                    >
                        افتح واتساب وابعت
                        <Arrow />
                    </a>
                    <CopyButton text={message} label="انسخ الرسالة" variant="secondary" compact />
                </div>
            </div>
        </div>
    );
}

export function App() {
    return (
        <FileCard lang="ar" dir="rtl">
            <div className="sa-root">
                <header className="sa-top">
                    <a className="sa-brand" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                        <span className="sa-brand__mark" aria-hidden="true">SA</span>
                        <span className="sa-brand__txt">
                            <strong>سكين أرتس</strong>
                            <small dir="ltr">SKIN ARTS · ALEXANDRIA</small>
                        </span>
                    </a>
                    <div className="sa-top__right">
                        <a className="sa-top__tel" href="tel:+201128433133" dir="ltr">
                            <Phone />
                            <span>0112 843 3133</span>
                        </a>
                        <a className="sa-btn sa-btn--line" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                            احجز على واتساب
                        </a>
                    </div>
                </header>

                <section className="sa-hero">
                    <img className="sa-hero__img" src={heroLight} alt="ضوء أحمر على سطح جلد بإضاءة داكنة" />
                    <div className="sa-hero__veil" />
                <span className="sa-hero__side" aria-hidden="true">DERMATOLOGY &amp; LASER — ALEXANDRIA</span>
                    <div className="sa-hero__inner">
                        <p className="sa-hero__eyebrow">
                            <span className="sa-dot" aria-hidden="true" />
                            جلدية · تجميل · ليزر — سيدي جابر و زيزينيا
                        </p>
                        <h1 className="sa-hero__title">
                            دقّة الضوء
                            <br />
                            على مقاس بشرتك
                        </h1>
                        <p className="sa-hero__lead">
                            عيادة سكين أرتس. إزالة شعر بأجهزة Candela، حقن، تقشير، وبلازما — تحت إشراف
                            د. علي حمدان عمر، استشاري الجلدية والتجميل والليزر.
                        </p>
                        <div className="sa-hero__cta">
                            <a className="sa-btn sa-btn--beam" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                                احجز على واتساب
                                <Arrow />
                            </a>
                            <a className="sa-btn sa-btn--ghost" href="tel:+2035459363">
                                <Phone />
                                <bdi dir="ltr">03 5459363</bdi>
                            </a>
                        </div>
                        <dl className="sa-hero__meta">
                            <div>
                                <dt>الفرعين</dt>
                                <dd>سيدي جابر · زيزينيا</dd>
                            </div>
                            <div>
                                <dt>المواعيد</dt>
                                <dd>يوميًا من ١٠ الصبح لـ ١٠ بالليل، عدا الجمعة</dd>
                            </div>
                            <div>
                                <dt>الإشراف</dt>
                                <dd>استشاري جلدية وتجميل وليزر</dd>
                            </div>
                        </dl>
                    </div>
                </section>

                <section className="sa-section sa-section--depth">
                    <div className="sa-col sa-col--text">
                        <p className="sa-kicker">العمق</p>
                        <h2 className="sa-h2">الضوء بيمشي في خط مستقيم. اللي بيتغيّر هو العمق.</h2>
                        <p className="sa-p">
                            كل خدمة في العيادة بتحصل على عمق مختلف. عشان كده الجهاز والإعدادات بيتغيّروا
                            حسب المشكلة، وحسب لون البشرة ولون الشعر.
                        </p>
                        <p className="sa-p sa-p--muted">
                            النتيجة بتختلف من بشرة لبشرة، والخطة بتتحدد بعد الكشف — مش قبلها.
                        </p>
                    </div>
                    <DepthObject />
                </section>

                <section className="sa-section">
                    <div className="sa-col sa-col--head">
                        <p className="sa-kicker">الخدمات</p>
                        <h2 className="sa-h2">خمس خدمات، وكل واحدة ليها هدف</h2>
                        <p className="sa-p sa-p--muted">
                            دي الخدمات المنشورة على موقع العيادة. التفاصيل اللي مش منشورة — زي الأسعار
                            وعدد الجلسات — بتتحدد بعد الكشف.
                        </p>
                    </div>
                    <Services />
                </section>

                <section className="sa-band" aria-hidden="true">
                    <img className="sa-band__img" src={skinLayers} alt="" />
                    <p className="sa-band__line">الضوء بيوصل. اللي بيفرق هو إيه اللي بيلاقيه.</p>
                </section>

                <section className="sa-section">
                    <div className="sa-col sa-col--head">
                        <p className="sa-kicker">العيادة</p>
                        <h2 className="sa-h2">فرعين في الإسكندرية</h2>
                        <p className="sa-p sa-p--muted">
                            العيادة منزّلة تنبيه إن مفيش فروع ليها في أي محافظة تانية غير الإسكندرية.
                        </p>
                    </div>
                    <div className="sa-branches">
                        {BRANCHES.map((branch) => (
                            <article className="sa-branch" key={branch.id}>
                                <h3 className="sa-branch__name">{branch.name}</h3>
                                <p className="sa-branch__addr">
                                    <span className="sa-branch__pin"><Pin /></span>
                                    <span>{branch.address}</span>
                                </p>
                                <ul className="sa-branch__phones">
                                    {branch.phones.map((phoneNumber, index) => (
                                        <li key={phoneNumber}>
                                            <a href={`tel:${branch.tel[index]}`} dir="ltr">{phoneNumber}</a>
                                        </li>
                                    ))}
                                </ul>
                                <p className="sa-branch__hours">يوميًا من ١٠ الصبح لـ ١٠ بالليل، عدا الجمعة</p>
                                <a className="sa-branch__map" href={branch.map} target="_blank" rel="noopener noreferrer">
                                    افتح على الخريطة
                                    <Arrow />
                                </a>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="sa-section">
                    <div className="sa-col sa-col--head">
                        <p className="sa-kicker">قبل الحجز</p>
                        <h2 className="sa-h2">أسئلة بتتكرر</h2>
                    </div>
                    <ul className="sa-faq">
                        {FAQS.map((faq) => (
                            <li key={faq.q}>
                                <details>
                                    <summary>
                                        {faq.q}
                                        <span className="sa-faq__plus" aria-hidden="true" />
                                    </summary>
                                    <p>{faq.a}</p>
                                </details>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="sa-section sa-section--book" id="book">
                    <div className="sa-col sa-col--head">
                        <p className="sa-kicker">الحجز</p>
                        <h2 className="sa-h2">جهّز رسالتك في دقيقة</h2>
                        <p className="sa-p sa-p--muted">
                            اختار الخدمة والفرع، والرسالة بتتجهّز لوحدها. واتساب بيفتح وإنت اللي بتبعت —
                            مفيش حاجة بتتبعت من غيرك.
                        </p>
                    </div>
                    <Booking />
                </section>

                <footer className="sa-foot">
                    <div className="sa-foot__brand">
                        <span className="sa-brand__mark" aria-hidden="true">SA</span>
                        <div>
                            <strong>عيادة سكين أرتس للتجميل والجلدية</strong>
                            <p>سيدي جابر · زيزينيا — الإسكندرية</p>
                        </div>
                    </div>
                    <div className="sa-foot__cols">
                        <div>
                            <p className="sa-foot__label">تليفونات</p>
                            <a href="tel:+2035459363" dir="ltr">03-5459363</a>
                            <a href="tel:+201128433133" dir="ltr">011-2843-3133</a>
                            <a href="tel:+2035832775" dir="ltr">03-5832775</a>
                            <a href="tel:+201208893938" dir="ltr">012-0889-3938</a>
                        </div>
                        <div>
                            <p className="sa-foot__label">المواعيد</p>
                            <p>يوميًا من ١٠ الصبح لـ ١٠ بالليل</p>
                            <p>الجمعة إجازة</p>
                        </div>
                    </div>
                    <p className="sa-foot__note">
                        نموذج تصميم غير رسمي للعيادة. البيانات (العنوان، التليفونات، المواعيد، الخدمات)
                        منقولة من موقع العيادة الحالي ومن دليل طبي منشور، واتأكدت في ٥ ديسمبر ٢٠٢٦.
                        الصور توضيحية ومولّدة، مش صور من العيادة. المؤهلات وسنوات الخبرة والأسعار مش منشورة،
                        فمكتوبة هنا.
                    </p>
                </footer>
            </div>
        </FileCard>
    );
}
