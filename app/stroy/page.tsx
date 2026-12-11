import type { Metadata } from "next"
import StroyLandingClient from "./stroy-landing-client"
import stroyItemsData from "./items-data.json"

export const metadata: Metadata = {
  title: "Плитка и керамогранит для строителей в СПб — Плитки СПб",
  description: "Плитка и керамогранит для строительных бригад в Санкт-Петербурге и Ленинградской области. Подберём плитку для объекта, уточним цену и наличие. Оплата по счёту, самовывоз и доставка по согласованию.",
  alternates: {
    canonical: "https://plitki-spb.ru/stroy",
  },
  openGraph: {
    title: "Плитка и керамогранит для строителей в СПб — Плитки СПб",
    description: "Подбор плитки и керамогранита для организаций в Санкт-Петербурге и Ленинградской области. Цена и наличие по запросу.",
    url: "https://plitki-spb.ru/stroy",
    siteName: "Плитки СПб",
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Плитка и керамогранит для строителей в СПб — Плитки СПб",
    description: "Плитка и керамогранит для подрядчиков. Уточним цену, наличие, самовывоз и доставку.",
  },
}

export default function StroyPage() {
  // Historical data is not a current supplier price list.
  const products = stroyItemsData.map(({ t, b, n, s, k, g, img, ph }) =>
    ({ t, b, n, s, k, g, img, ph }),
  )
  const itemPayload = JSON.stringify(products).replace(/</g, "\\u003c")

  return (
    <>
      <script id="stroy-items-data" type="application/json" dangerouslySetInnerHTML={{ __html: itemPayload }} />
      <StroyLandingClient initialItems={products.slice(0, 40)} />
    </>
  )
}
