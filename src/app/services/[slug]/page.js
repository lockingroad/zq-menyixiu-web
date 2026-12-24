import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import RelatedFaqs from '@/components/RelatedFaqs';
import {
  BRAND_NAME,
  PHONE,
  PHONE_DISPLAY,
  SERVICE_PROMISES,
  SERVICE_RESPONSE_NOTE,
  SERVICE_RESPONSE_TEXT,
  serviceAreas,
  detailedRepairCases,
} from '@/lib/config';
import { SERVICE_PAGES, getServicePageBySlug } from '@/lib/service-pages';

const SITE_URL = 'https://menyixiu.cn';

export function generateStaticParams() {
  return SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);

  if (!service) return {};

  const pagePath = `/services/${service.slug}`;

  return {
    title: `${service.title}｜${BRAND_NAME}`,
    description: service.description,
    alternates: { canonical: pagePath },
    openGraph: {
      type: 'website',
      url: pagePath,
      title: service.title,
      description: service.description,
      images: [{
        url: service.heroImage?.src || '/images/logo.jpg',
        alt: service.heroImage?.alt || BRAND_NAME,
      }],
    },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getServicePageBySlug(slug);

  if (!service) notFound();

  const pageUrl = `${SITE_URL}/services/${service.slug}`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const relatedServices = service.relatedServices.map(getServicePageBySlug);
  const relatedCases = detailedRepairCases.filter(item =>
    item.serviceSlug === service.slug && service.evidence?.href !== `/cases/${item.slug}`
  );
  const sources = [
    service.evidence,
    service.videoGuide,
    ...relatedCases.map(item => ({ title: item.title, href: `/cases/${item.slug}` })),
  ].filter(Boolean);
  const promiseText = [SERVICE_RESPONSE_TEXT, ...SERVICE_PROMISES].join(' · ');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: '主营服务', item: `${SITE_URL}/#services` },
          { '@type': 'ListItem', position: 3, name: service.name, item: pageUrl },
        ],
      },
      {
        '@type': 'Service',
        '@id': serviceId,
        name: service.title,
        serviceType: service.name,
        description: service.description,
        url: pageUrl,
        image: service.heroImage ? `${SITE_URL}${service.heroImage.src}` : undefined,
        provider: { '@id': `${SITE_URL}/#business` },
        areaServed: serviceAreas.map((area) => ({
          '@type': 'AdministrativeArea',
          name: `河北省衡水市枣强县${area}`,
        })),
        availableChannel: {
          '@type': 'ServiceChannel',
          servicePhone: {
            '@type': 'ContactPoint',
            telephone: PHONE,
            contactType: 'customer service',
          },
        },
        subjectOf: sources.length ? sources.map(source => ({
          '@type': 'CreativeWork',
          name: source.title,
          url: `${SITE_URL}${source.href}`,
        })) : undefined,
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        datePublished: service.published,
        dateModified: service.updated,
        lastReviewed: service.reviewer ? service.updated : undefined,
        reviewedBy: service.reviewer ? { '@type': 'Person', name: service.reviewer } : undefined,
        breadcrumb: { '@id': breadcrumbId },
        about: { '@id': serviceId },
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <article className="service-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section
        className="service-hero"
        id="hero"
        style={{ '--service-hero-position': service.heroImage?.position }}
      >
        {service.heroImage && (
          <Image
            className="service-hero-image"
            src={service.heroImage.src}
            alt={service.heroImage.alt}
            fill
            priority
            sizes="100vw"
          />
        )}
        <div className="service-hero-overlay" />
        <div className={`container service-hero-inner${service.brief ? ' service-hero-with-brief' : ''}`}>
          <div>
            <nav className="service-breadcrumb" aria-label="面包屑">
              <Link href="/">首页</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#services">主营服务</Link>
              <span aria-hidden="true">/</span>
              <span>{service.name}</span>
            </nav>
            <p className="service-hero-brand">{BRAND_NAME}</p>
            <p className="service-hero-kicker">{service.eyebrow}</p>
            <h1>{service.title}</h1>
            <p className="service-hero-summary">{service.description}</p>
            <p className="service-hero-promise">{promiseText}</p>
            <p className="service-hero-note">{SERVICE_RESPONSE_NOTE}。</p>
            <div className="service-hero-actions">
              <a href={`tel:${PHONE}`} className="btn-hero-primary">
                拨打 {PHONE_DISPLAY}
              </a>
              <a href="#service-answer" className="btn-hero-secondary">
                {service.installationOnly ? '先看安装条件' : '先看故障判断'} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          {service.brief && (
            <aside className="service-brief" aria-label="联系前准备">
              <h2>来电时请说清这三点</h2>
              <ol>
                {service.brief.map(item => <li key={item}>{item}</li>)}
              </ol>
            </aside>
          )}
        </div>
      </section>

      <section className="section service-answer" id="service-answer">
        <div className="container service-section-layout">
          <header className="service-section-heading">
            <p className="section-kicker">直接回答</p>
            <h2>{service.answerHeading || '先判断问题在哪一段'}</h2>
          </header>
          <div className="service-answer-content">
            <p className="service-answer-lead">{service.directAnswer}</p>
            <div className="service-scope-list" aria-label={`${service.name}服务范围`}>
              {service.scope.map((item, index) => (
                <p key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {service.videoGuide && (
        <section className="service-video-guide-section" aria-label={`${service.name}视频指南`}>
          <Link href={service.videoGuide.href} className="container service-video-guide">
            <div className="service-video-guide-image">
              <Image
                src={service.videoGuide.image.src}
                alt={service.videoGuide.image.alt}
                fill
                sizes="(min-width: 768px) 360px, 100vw"
              />
              <span>播放实拍讲解</span>
            </div>
            <div className="service-video-guide-content">
              <p className="section-kicker">{service.videoGuide.eyebrow}</p>
              <h2>{service.videoGuide.title}</h2>
              <p>{service.videoGuide.description}</p>
              <strong>{service.videoGuide.linkText} <span aria-hidden="true">→</span></strong>
            </div>
          </Link>
        </section>
      )}

      <section className="section service-symptoms">
        <div className="container">
          <div className="service-wide-heading">
            <p className="section-kicker">常见现象</p>
            <h2>电话里可以先这样描述</h2>
            <p>现象越具体，越容易判断应携带的工具和适配部件。</p>
          </div>
          <div className="service-symptom-list">
            {service.symptoms.map((symptom, index) => (
              <article key={symptom.question}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{symptom.question}</h3>
                <p>{symptom.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section service-process-section">
        <div className="container service-section-layout">
          <header className="service-section-heading">
            <p className="section-kicker">处理流程</p>
            <h2>{service.installationOnly ? '从选型到试用' : '从现象到复测'}</h2>
            <p>{service.installationOnly ? '先核对原门和锁体尺寸，装好后由住户亲自试用。' : '先定位，再处理，避免只换配件却没有解决真正故障。'}</p>
          </header>
          <ol className="service-process-list">
            {service.process.map((step, index) => (
              <li key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {service.evidence && (
        <section className="section service-evidence-section">
          <div className="container service-evidence">
            <div className="service-evidence-image">
              <Image
                src={service.evidence.image.src}
                alt={service.evidence.image.alt}
                fill
                sizes="(min-width: 768px) 52vw, 100vw"
              />
            </div>
            <div className="service-evidence-content">
              <p className="section-kicker">{service.evidence.label}</p>
              <h2>{service.evidence.title}</h2>
              <p>{service.evidence.description}</p>
              <Link href={service.evidence.href}>
                {service.evidence.linkText} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {relatedCases.length > 0 && (
        <section className="section service-case-list">
          <div className="container">
            <p className="section-kicker">本地上门记录</p>
            <h2>枣强的{service.name}案例</h2>
            <div className="case-feed-grid">
              {relatedCases.map(item => (
                <Link key={item.slug} className="case-feed-card case-feed-card--linked" href={`/cases/${item.slug}`}>
                  <p className="cases-card-meta">{item.location} · {item.date}</p>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="case-feed-detail-link">查看维修详情 →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section service-faq-section" id="service-faq">
        <div className="container service-section-layout">
          <header className="service-section-heading">
            <p className="section-kicker">常见问题</p>
            <h2>{service.name} FAQ</h2>
            <p>以下回答用于初步判断，现场结果以实际检测为准。</p>
            <RelatedFaqs links={service.relatedFaqs} />
          </header>
          <div className="service-faq-list">
            {service.faqs.map((faq, index) => (
              <article key={faq.question}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{faq.question}</h3>
                  <p>{faq.answer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-related">
        <div className="container service-related-inner">
          <p>继续查看</p>
          <nav aria-label="其他主营服务">
            {relatedServices.map((item) => (
              <Link href={`/services/${item.slug}`} key={item.slug}>
                {item.navLabel} <span aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="service-final-cta">
        <div className="container service-final-cta-inner">
          <div>
            <p className="section-kicker">枣强本地师傅</p>
            <h2>{service.installationOnly ? '说清门型和新锁型号，预约上门安装' : '先说明门体和故障现象，再安排处理'}</h2>
            <p>{SERVICE_RESPONSE_TEXT}，{SERVICE_RESPONSE_NOTE}。</p>
          </div>
          <a href={`tel:${PHONE}`} className="btn-hero-primary">
            拨打 {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </article>
  );
}
