import type { NeighborhoodYear } from '../../services/trendAnalysisService'

export type TrendFilterKey = 'period' | 'neighborhood'

export type TrendFilter = {
  key: TrendFilterKey
  labelKey: string
  options: string[]
}

export type TrendMetric = {
  title: string
  value: string
  caption: string
  icon: 'card' | 'trending-up' | 'business'
  tone: 'pink' | 'green'
  spansTwoColumns?: boolean
}

export type TrendPoint = {
  label: string
  value: number
}

export type GuidePoint = {
  year: number
  count: number | null
}

export type TrendPeriod = 'all-history' | 'last-5-years'
const GUIDE_CHART_START_YEAR = 2018

export function filterTrendYears(years: NeighborhoodYear[], period: TrendPeriod): NeighborhoodYear[] {
  const availableYears = years.filter((year) => year.medianPriceSqm !== null)
  if (period === 'all-history' || availableYears.length === 0) return availableYears
  const lastYear = Math.max(...availableYears.map((year) => year.year))
  return availableYears.filter((year) => year.year >= lastYear - 4)
}

export function deriveTrendPoints(years: NeighborhoodYear[]): TrendPoint[] {
  return years.flatMap((year) =>
    year.medianPriceSqm === null
      ? []
      : [{ label: String(year.year), value: year.medianPriceSqm }],
  )
}

export function deriveGuidePoints(years: NeighborhoodYear[], period: TrendPeriod): GuidePoint[] {
  if (years.length === 0) return []
  const lastYear = Math.max(...years.map((year) => year.year))
  return years
    .filter((year) => year.year >= GUIDE_CHART_START_YEAR
      && (period === 'all-history' || year.year >= lastYear - 4))
    .map((year) => ({ year: year.year, count: year.guideCount ?? null }))
}

export function latestAvailableYear(years: NeighborhoodYear[]): NeighborhoodYear | undefined {
  return [...years]
    .filter((year) => year.status === 'DISPONIVEL' && year.medianPriceSqm !== null)
    .sort((left, right) => right.year - left.year)[0]
}

export function formatCurrency(value: number): string {
  return `R$ ${Math.round(value).toLocaleString('pt-BR')}`
}

export function formatCurrencyAxis(value: number): string {
  return `R$ ${(value / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}k`
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(1).replace('.', ',')}%`
}
