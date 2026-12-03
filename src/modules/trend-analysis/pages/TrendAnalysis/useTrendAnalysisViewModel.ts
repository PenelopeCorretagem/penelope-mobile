import { ApiRequestError } from '@shared/infrastructure/apiClient'
import { useLocalSearchParams } from 'expo-router'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getAdvertisementById } from '@properties/services/advertisementService'
import {
  explainNeighborhoodForecast,
  getMarketNeighborhoods,
  getNeighborhoodForecast,
  getNeighborhoodTrend,
  type ForecastExplanation,
  type MarketForecast,
  type MarketNeighborhood,
  type MarketTrendSeries,
} from '../../services/trendAnalysisService'
import {
  deriveGuidePoints,
  deriveTrendPoints,
  filterTrendYears,
  formatCurrency,
  formatPercent,
  latestAvailableYear,
  type TrendFilter,
  type TrendFilterKey,
  type TrendMetric,
  type TrendPeriod,
} from './TrendAnalysisModel'

const PERIOD_OPTIONS: TrendPeriod[] = ['all-history', 'last-5-years']

const normalizeNeighborhoodName = (value: string) => value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .trim()
  .toLocaleLowerCase('pt-BR')

export function useTrendAnalysisViewModel() {
  const { t } = useTranslation()
  const { propertyId: routePropertyId } = useLocalSearchParams<{ propertyId?: string | string[] }>()
  const propertyId = Array.isArray(routePropertyId) ? routePropertyId[0] : routePropertyId
  const [neighborhoods, setNeighborhoods] = useState<MarketNeighborhood[]>([])
  const [selectedNeighborhoodKey, setSelectedNeighborhoodKey] = useState('')
  const [draftNeighborhoodKey, setDraftNeighborhoodKey] = useState('')
  const [unavailablePropertyNeighborhood, setUnavailablePropertyNeighborhood] = useState<string | null>(null)
  const [period, setPeriod] = useState<TrendPeriod>('all-history')
  const [draftPeriod, setDraftPeriod] = useState<TrendPeriod>('all-history')
  const [series, setSeries] = useState<MarketTrendSeries | null>(null)
  const [forecast, setForecast] = useState<MarketForecast | null>(null)
  const [explanation, setExplanation] = useState<ForecastExplanation | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [explanationLoading, setExplanationLoading] = useState(false)
  const [expandedFilter, setExpandedFilter] = useState<TrendFilterKey | null>(null)
  const selectionSource = useRef<'default' | 'property' | 'manual'>('default')
  const draftTouched = useRef(false)

  const beginFilterEdit = useCallback(() => {
    setDraftNeighborhoodKey(selectedNeighborhoodKey)
    setDraftPeriod(period)
    draftTouched.current = false
    setExpandedFilter(null)
  }, [period, selectedNeighborhoodKey])

  useEffect(() => {
    let active = true
    getMarketNeighborhoods()
      .then((response) => {
        if (!active) return
        setNeighborhoods(response.neighborhoods)
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        setError(t('trend.forecast.loadNeighborhoodsError'))
        setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (propertyId || neighborhoods.length === 0 || selectionSource.current !== 'default') return
    const defaultKey = neighborhoods[0].key
    setSelectedNeighborhoodKey((current) => current || defaultKey)
    setDraftNeighborhoodKey((current) => current || defaultKey)
  }, [neighborhoods, propertyId])

  useEffect(() => {
    if (!propertyId) {
      if (selectionSource.current === 'property') {
        selectionSource.current = 'default'
        setUnavailablePropertyNeighborhood(null)
        setSelectedNeighborhoodKey(neighborhoods[0]?.key ?? '')
      }
      return
    }
    selectionSource.current = 'property'
    if (neighborhoods.length === 0) return

    const id = Number(propertyId)
    let active = true
    setUnavailablePropertyNeighborhood(null)
    setSelectedNeighborhoodKey('')
    setSeries(null)
    setForecast(null)
    setError(null)
    setLoading(true)

    if (!Number.isInteger(id) || id <= 0) {
      setUnavailablePropertyNeighborhood('')
      setLoading(false)
      return () => {
        active = false
      }
    }

    getAdvertisementById(id)
      .then((advertisement) => {
        if (!active || selectionSource.current !== 'property') return
        const neighborhoodName = advertisement?.property.address?.neighborhood?.trim() ?? ''
        const addressRegion = advertisement?.property.address?.region?.trim() ?? ''
        const normalizedNames = new Set([neighborhoodName, addressRegion]
          .filter(Boolean)
          .map(normalizeNeighborhoodName))
        const match = neighborhoods.find((item) => normalizedNames.has(normalizeNeighborhoodName(item.name))
          || normalizedNames.has(normalizeNeighborhoodName(item.key)))

        if (match) {
          setSelectedNeighborhoodKey(match.key)
          if (!draftTouched.current) setDraftNeighborhoodKey(match.key)
        } else {
          setUnavailablePropertyNeighborhood(neighborhoodName)
          setLoading(false)
        }
      })
      .catch(() => {
        if (!active || selectionSource.current !== 'property') return
        setUnavailablePropertyNeighborhood('')
        setLoading(false)
      })

    return () => {
      active = false
    }
  }, [neighborhoods, propertyId])

  useEffect(() => {
    if (!selectedNeighborhoodKey) {
      setSeries(null)
      setForecast(null)
      return
    }
    let active = true
    setLoading(true)
    setError(null)
    setExplanation(null)
    Promise.all([
      getNeighborhoodTrend(selectedNeighborhoodKey),
      getNeighborhoodForecast(selectedNeighborhoodKey).catch((requestError: unknown) => {
        if (requestError instanceof ApiRequestError && requestError.status === 404) return null
        throw requestError
      }),
    ])
      .then(([nextSeries, nextForecast]) => {
        if (!active) return
        setSeries(nextSeries)
        setForecast(nextForecast)
      })
      .catch(() => {
        if (!active) return
        setSeries(null)
        setForecast(null)
        setError(t('trend.forecast.loadError'))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [selectedNeighborhoodKey])

  const filterDefinitions = useMemo<TrendFilter[]>(() => [
    {
      key: 'neighborhood',
      labelKey: 'trend.filters.neighborhood.label',
      options: neighborhoods.map((item) => item.name),
    },
    { key: 'period', labelKey: 'trend.filters.period.label', options: PERIOD_OPTIONS },
  ], [neighborhoods])

  const filters: Record<TrendFilterKey, string> = {
    neighborhood: neighborhoods.find((item) => item.key === selectedNeighborhoodKey)?.name
      ?? unavailablePropertyNeighborhood
      ?? '',
    period,
  }
  const activeSeries = series?.neighborhood.key === selectedNeighborhoodKey ? series : null
  const filteredYears = useMemo(
    () => filterTrendYears(activeSeries?.years ?? [], period),
    [period, activeSeries],
  )
  const points = useMemo(() => deriveTrendPoints(filteredYears), [filteredYears])
  const guidePoints = useMemo(
    () => deriveGuidePoints(activeSeries?.years ?? [], period),
    [period, activeSeries],
  )
  const lastObservedYear = latestAvailableYear(filteredYears)
  const indicators = useMemo<TrendMetric[]>(() => {
    if (lastObservedYear?.medianPriceSqm == null) return []
    const annualChange = lastObservedYear.nominalChangePct
    const direction = annualChange === null || annualChange >= 0 ? 'up' : 'down'
    return [
      {
        title: t('trend.indicators.marketReading'),
        value: annualChange === null
          ? t('trend.indicators.noComparison')
          : t(`trend.indicators.${direction}`, {
              value: Math.abs(annualChange).toFixed(1).replace('.', ','),
            }),
        caption: lastObservedYear.comparisonYear === null
          ? t('trend.indicators.noYearBase', { year: lastObservedYear.year })
          : t('trend.indicators.yearComparison', {
              year: lastObservedYear.year,
              comparisonYear: lastObservedYear.comparisonYear,
              sampleCount: lastObservedYear.sampleCount,
            }),
        icon: 'trending-up',
        tone: 'pink',
        spansTwoColumns: true,
      },
      {
        title: t('trend.indicators.medianPrice'),
        value: formatCurrency(lastObservedYear.medianPriceSqm),
        caption: t('trend.indicators.observedArea', { year: lastObservedYear.year }),
        icon: 'card',
        tone: 'pink',
      },
    ]
  }, [lastObservedYear, t])

  const selectFilter = useCallback((key: TrendFilterKey, value: string) => {
    draftTouched.current = true
    if (key === 'period') {
      setDraftPeriod(value as TrendPeriod)
    } else {
      const selected = neighborhoods.find((item) => item.name === value)
      if (selected) {
        setDraftNeighborhoodKey(selected.key)
        setExpandedFilter(null)
      }
    }
  }, [neighborhoods])
  const toggleFilter = useCallback((key: TrendFilterKey) => {
    setExpandedFilter((current) => (current === key ? null : key))
  }, [])
  const clearFilters = useCallback(() => {
    draftTouched.current = true
    setDraftPeriod('all-history')
    setDraftNeighborhoodKey(neighborhoods[0]?.key ?? '')
  }, [neighborhoods])
  const applyFilters = useCallback(() => {
    if (draftNeighborhoodKey !== selectedNeighborhoodKey) {
      selectionSource.current = 'manual'
      setUnavailablePropertyNeighborhood(null)
      setSelectedNeighborhoodKey(draftNeighborhoodKey)
    }
    setPeriod(draftPeriod)
    setExpandedFilter(null)
  }, [draftNeighborhoodKey, draftPeriod, selectedNeighborhoodKey])

  const requestExplanation = useCallback(async () => {
    if (!forecast) return
    setExplanationLoading(true)
    try {
      setExplanation(await explainNeighborhoodForecast(forecast.neighborhood.key))
    } catch {
      setExplanation({ status: 'UNAVAILABLE', text: null })
    } finally {
      setExplanationLoading(false)
    }
  }, [forecast])

  return {
    neighborhoods,
    unavailablePropertyNeighborhood,
    series: activeSeries,
    forecast,
    explanation,
    loading,
    error,
    explanationLoading,
    indicators,
    points,
    guidePoints,
    filterDefinitions,
    filters,
    draftFilters: {
      neighborhood: neighborhoods.find((item) => item.key === draftNeighborhoodKey)?.name
        ?? unavailablePropertyNeighborhood
        ?? '',
      period: draftPeriod,
    },
    expandedFilter,
    beginFilterEdit,
    toggleFilter,
    selectFilter,
    clearFilters,
    applyFilters,
    requestExplanation,
  }
}
