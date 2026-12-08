import type { Metadata } from "next"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

const SITE_URL = "https://plitki-spb.ru"

export const metadata: Metadata = {
  title: "Блог о плитке и керамограните | Плитки СПб",
  description: "Инструкции по укладке плитки, советы по выбору и уходу, обзоры коллекций Kerama Marazzi, Cersanit, Азори, Нефрит-Керамика. Полезные статьи от склада в СПб.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Блог о плитке и керамограните | Плитки СПб",
    description: "Инструкции по укладке, советы по уходу, сертификаты качества — полезные материалы от магазина плитки Плитки СПб, склад в СПб.",
    url: `${SITE_URL}/blog`,
    siteName: "Плитки СПб",
    locale: "ru_RU",
    type: "website",
  },
}

const articles = [
  { href: "/blog/kak-ukladyvat-plitku", title: "Как укладывать плитку своими руками", desc: "Официальная инструкция Cersanit: подготовка основания, выбор клея и затирки, пошаговая укладка настенной плитки и керамогранита.", date: "2025-01-15", time: "7 мин" },
  { href: "/blog/kak-ukladyvat-mozaiku", title: "Как укладывать керамическую мозаику", desc: "Инструкция по укладке мозаики Cersanit на сетке: подготовка, нанесение клея, затирка, рекомендации по размеру рабочей зоны.", date: "2025-01-20", time: "4 мин" },
  { href: "/blog/rekomendatsii-po-zatirke", title: "Рекомендации по затирке швов плитки", desc: "Как выбрать затирку, подготовить швы и нанести состав. Как удалить остатки затирки с поверхности плитки без повреждений.", date: "2025-02-01", time: "5 мин" },
  { href: "/blog/sertifikaty-kachestva", title: "Сертификаты качества и безопасности Cersanit", desc: "Все продукты Cersanit сертифицированы в России. Рассказываем какие сертификаты подтверждают качество плитки и керамогранита.", date: "2025-02-10", time: "3 мин" },
  { href: "/blog/trendy-plitki-2025", title: "Тренды плитки и керамогранита 2025", desc: "Какие форматы, цвета и фактуры плитки популярны в 2025 году. Обзор актуальных коллекций Cersanit для ванной, кухни и гостиной.", date: "2025-02-15", time: "6 мин" },
  { href: "/blog/kak-rezat-keramogranit", title: "Как резать керамогранит в домашних условиях", desc: "Какой инструмент выбрать для резки керамогранита. Плиткорез, болгарка или гидроабразивная резка — плюсы и минусы каждого метода.", date: "2025-02-20", time: "5 мин" },
  { href: "/blog/formaty-plitki", title: "Форматы плитки: как выбрать размер для комнаты", desc: "30x60, 60x60, 60x120 — чем отличаются форматы и как размер плитки влияет на восприятие пространства в ванной и на кухне.", date: "2025-03-01", time: "4 мин" },
  { href: "/blog/kak-vybrat-plitku-dlya-vannoj", title: "Как выбрать плитку для ванной комнаты", desc: "На что обратить внимание при выборе плитки для ванной: скользкость, влагостойкость, размер, дизайн. Советы от официального дилера Cersanit.", date: "2025-03-05", time: "6 мин" },
  { href: "/blog/plitka-dlya-kuhni-kak-vybrat", title: "Плитка для кухни: как выбрать фартук и пол", desc: "Какую плитку выбрать для кухонного фартука и пола. Требования к износостойкости, простоте ухода и сочетанию с интерьером.", date: "2025-03-10", time: "5 мин" },
  { href: "/blog/keramogranit-ili-laminat", title: "Керамогранит или ламинат: что лучше для пола", desc: "Сравниваем керамогранит и ламинат по долговечности, уходу, цене и внешнему виду. Что выбрать для квартиры в СПб.", date: "2025-03-15", time: "5 мин" },
  { href: "/blog/kak-uhazhivat-za-keramogranitom", title: "Как ухаживать за керамогранитом", desc: "Правила ежедневного и генерального ухода за керамогранитом Cersanit. Чем мыть, что нельзя использовать, как убрать известковый налёт.", date: "2025-03-20", time: "4 мин" },
  { href: "/blog/skolko-plitki-nuzhno-kupit", title: "Сколько плитки нужно купить: расчёт с запасом", desc: "Как рассчитать количество плитки для ванной или кухни. Формула расчёта, процент на подрезку, рекомендации по запасу.", date: "2025-03-25", time: "4 мин" },
  { href: "/blog/keramogranit-dlya-balkona-i-terraisy", title: "Керамогранит для балкона и террасы: морозостойкий и нескользкий", desc: "Какую плитку выбрать для балкона и террасы в Санкт-Петербурге. Морозостойкость, нескользящая поверхность, уход.", date: "2026-03-07", time: "5 мин" },
  { href: "/blog/plitka-pod-mramor-v-interere", title: "Плитка под мрамор: лучшие коллекции 2025–2026 от всех брендов", desc: "Сравнение Calacatta Cersanit, Kerama Marazzi, Gracia Ceramica — какая плитка под мрамор лучше. Цены от 650 ₽/м².", date: "2026-03-17", time: "8 мин" },
  { href: "/blog/kak-sozdat-dizajn-vannoj-v-stile-loft", title: "Дизайн ванной в стиле лофт: плитка под бетон и кирпич", desc: "Как создать ванную лофт: плитка под бетон, кирпич, лучшие коллекции разных брендов, схемы комбинирования.", date: "2026-03-17", time: "7 мин" },
  { href: "/blog/nefrit-keramika-obzor", title: "Плитка Нефрит-Керамика: коллекции, цены, где купить в СПб", desc: "Обзор форматов и дизайнов Нефрит-Керамика. Проверяйте цену и остаток товара в карточке каталога.", date: "2026-03-17", time: "6 мин" },
  { href: "/blog/kerama-marazzi-kollektsii", title: "Плитка Kerama Marazzi: лучшие коллекции и цены в СПб", desc: "Обзор коллекций Kerama Marazzi: керамогранит, настенная плитка и мозаика. Характеристики и наличие — в каталоге.", date: "2026-03-17", time: "8 мин" },
  { href: "/blog/azori-plitka-obzor", title: "Плитка Азори: коллекции РИВЕР, ПАТАГОНИЯ, САЛЬВАДОР — обзор и цены", desc: "Обзор лучших коллекций Азори с описанием и ценами. Товары Азори в каталоге Плитки СПб.", date: "2026-03-17", time: "7 мин" },
  { href: "/blog/morozostojkaya-plitka-dlya-ulicy", title: "Морозостойкая плитка для улицы: что выбрать в Санкт-Петербурге", desc: "Читайте на нашем сайте.", date: "2026-07-14", time: "5 мин" },
  { href: "/blog/kak-vybrat-zatirku-po-cvetu", title: "Как выбрать цвет затирки: советы по подбору к плитке", desc: "Читайте на нашем сайте.", date: "2026-07-21", time: "5 мин" },
  { href: "/blog/plitka-dlya-doma-chastnogo", title: "Плитка для частного дома: что выбрать для каждой комнаты", desc: "Читайте на нашем сайте.", date: "2026-07-28", time: "5 мин" },
  { href: "/blog/kak-ukladyvat-keramogranit-elochkoy", title: "Укладка керамогранита ёлочкой и диагональю: пошаговая инструкция", desc: "Читайте на нашем сайте.", date: "2026-08-04", time: "5 мин" },
  { href: "/blog/kak-vybrat-keramogranit-dlya-pola", title: "Как выбрать керамогранит для пола: полный гид покупателя 2026", desc: "Читайте на нашем сайте.", date: "2026-08-11", time: "5 мин" },
  { href: "/blog/mozaika-v-vannoj-dizajn-idei", title: "Мозаика в ванной: идеи дизайна и советы по укладке", desc: "Читайте на нашем сайте.", date: "2026-08-18", time: "5 мин" },
  { href: "/blog/plitka-v-stile-skandinavskogo-dizajna", title: "Плитка в скандинавском стиле: светлая, матовая, минималистичная", desc: "Читайте на нашем сайте.", date: "2026-08-25", time: "5 мин" },
  { href: "/blog/kak-rasschitat-kolichestvo-kleya-dlya-plitki", title: "Как рассчитать количество клея для плитки и керамогранита", desc: "Читайте на нашем сайте.", date: "2026-09-01", time: "5 мин" },
  { href: "/blog/plitka-na-kuhne-fartuk-idei", title: "Плитка на кухне: 10 идей для фартука в 2026 году", desc: "Читайте на нашем сайте.", date: "2026-09-08", time: "5 мин" },
  { href: "/blog/krupnoformatnaya-plitka-60x120-preimushchestva", title: "Крупноформатная плитка 60x120: преимущества и особенности укладки", desc: "Читайте на нашем сайте.", date: "2026-09-15", time: "5 мин" },
  { href: "/blog/kak-ukhozhat-za-mozoaika", title: "Как ухаживать за мозаикой в ванной: советы по чистке", desc: "Читайте на нашем сайте.", date: "2026-09-22", time: "5 мин" },
  { href: "/blog/plitka-dlya-malenkoj-vannoj", title: "Плитка для маленькой ванной: как визуально увеличить пространство", desc: "Читайте на нашем сайте.", date: "2026-10-06", time: "5 мин" },
  { href: "/blog/keramogranit-pod-parket-v-interere", title: "Керамогранит под паркет: натуральный вид без забот об уходе", desc: "Читайте на нашем сайте.", date: "2026-10-13", time: "5 мин" },
  { href: "/blog/chto-takoe-rektifikat-i-zachem-on-nuzhen", title: "Что такое ректификат в плитке и зачем он нужен", desc: "Читайте на нашем сайте.", date: "2026-10-20", time: "5 мин" },
  { href: "/blog/kak-vybrat-plitku-dlya-doma-s-detmi", title: "Плитка в доме с детьми: нескользкая, прочная, практичная", desc: "Читайте на нашем сайте.", date: "2026-10-27", time: "5 мин" },
  { href: "/blog/skolko-stoit-ukladka-plitki-v-spb", title: "Сколько стоит укладка плитки в Санкт-Петербурге в 2026 году", desc: "Читайте на нашем сайте.", date: "2026-11-03", time: "5 мин" },
  { href: "/blog/keramicheskaya-plitka-ili-keramogranit-razlichiya", title: "Керамическая плитка или керамогранит: в чём разница", desc: "Читайте на нашем сайте.", date: "2026-11-10", time: "5 мин" },
  { href: "/blog/kak-oformit-sovmeshhenny-sanuzl", title: "Как оформить совмещённый санузел плиткой: идеи и советы", desc: "Читайте на нашем сайте.", date: "2026-11-17", time: "5 мин" },
  { href: "/blog/plitka-v-spalne-na-pole", title: "Плитка в спальне вместо ламината: плюсы и минусы", desc: "Читайте на нашем сайте.", date: "2026-11-24", time: "5 мин" },
  { href: "/blog/gde-kupit-plitku-v-spb-nedorogo", title: "Где купить плитку в Санкт-Петербурге недорого: советы покупателю", desc: "Читайте на нашем сайте.", date: "2026-12-02", time: "5 мин" },
  { href: "/blog/plitka-cersanit-otzyvy-pokupatelej", title: "Плитка Cersanit: отзывы покупателей и опыт использования", desc: "Читайте на нашем сайте.", date: "2026-12-08", time: "5 мин" },
]

export default function BlogIndex() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": articles.map((article, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `${SITE_URL}${article.href}`
    }))
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="bg-muted/50 border-b border-border"><div className="mx-auto max-w-7xl px-4 py-3"><nav className="flex items-center gap-1.5 text-sm text-muted-foreground"><Link href="/" className="hover:text-primary transition-colors">Главная</Link><ChevronRight className="h-3.5 w-3.5" /><span className="text-foreground font-medium">Блог</span></nav></div></div>
      <section className="bg-primary text-primary-foreground py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold">Блог о плитке и керамограните</h1>
          <p className="mt-4 text-primary-foreground/80 text-lg max-w-2xl">Инструкции по укладке, советы по уходу, сертификаты качества — полезные материалы от магазина плитки Плитки СПб, склад в СПб.</p>
        </div>
      </section>
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map(a => (
              <Link key={a.href} href={a.href} className="group flex flex-col gap-3 p-6 rounded-xl border border-border bg-card hover:shadow-lg transition-all duration-300">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{a.time} чтения</span>
                </div>
                <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-snug">{a.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">{a.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">Читать <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
