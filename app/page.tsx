import { ApplicationBento } from "@/components/application-bento"
import { FacilityWalkthrough } from "@/components/facility-walkthrough"
import { FaqGrouped } from "@/components/faq-grouped"
import { FeaturedGrades } from "@/components/featured-grades"
import { GradeFinder } from "@/components/grade-finder"
import { HeroCarousel } from "@/components/hero-carousel"
import { KpiCounters } from "@/components/kpi-counters"
import { NewsBlock } from "@/components/news-block"
import { ProductSeriesGrid } from "@/components/product-series-grid"
import { QualitySection } from "@/components/quality-section"
import { homeQualityCards } from "@/lib/site-data"

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <GradeFinder />
      <ProductSeriesGrid />
      <FeaturedGrades />
      <KpiCounters />
      <ApplicationBento />
      <FacilityWalkthrough />
      <QualitySection cards={homeQualityCards} />
      <FaqGrouped />
      <NewsBlock />
    </>
  )
}
