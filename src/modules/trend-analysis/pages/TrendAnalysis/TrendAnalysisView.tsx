import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native'
import AlertView from '@shared/components/feedback/Alert'
import Text from '@shared/components/ui/Text'
import { colors, spacing, styles as sharedStyles } from '@shared/styles/style'
import TrendFilterControl from '../../components/TrendFilterControl'
import { formatCurrency, formatCurrencyAxis } from './TrendAnalysisModel'
import { useTrendAnalysisViewModel } from './useTrendAnalysisViewModel'
import { useTranslation } from 'react-i18next'

const GUIDE_COLUMN_WIDTH = 62

export default function TrendAnalysisView() {
  const [filtersExpanded, setFiltersExpanded] = useState(false)
  const { t, i18n } = useTranslation()
  const { width } = useWindowDimensions()
  const {
    points,
    guidePoints,
    indicators,
    neighborhoods,
    unavailablePropertyNeighborhood,
    series,
    forecast,
    explanation,
    loading,
    error,
    explanationLoading,
    filters: filterValues,
    draftFilters: draftFilterValues,
    filterDefinitions,
    expandedFilter,
    beginFilterEdit,
    clearFilters,
    toggleFilter,
    selectFilter,
    applyFilters,
    requestExplanation,
  } = useTrendAnalysisViewModel()

  const chartWidth = Math.max(width - spacing.lg * 2 - spacing.md * 2, 260)
  const guideChartWidth = Math.max(
    chartWidth,
    guidePoints.length * GUIDE_COLUMN_WIDTH + Math.max(0, guidePoints.length - 1) * spacing.sm,
  )
  const plotWidth = chartWidth - 34
  const plotHeight = 112
  const maxValue = points.length > 0 ? Math.max(...points.map((point) => point.value)) : 0
  const minValue = points.length > 0 ? Math.min(...points.map((point) => point.value)) : 0
  const valueRange = Math.max(maxValue - minValue, 1)
  const pointPositions = points.map((point, index) => ({
    x: index * (plotWidth / Math.max(points.length - 1, 1)),
    y: plotHeight - ((point.value - minValue) / valueRange) * plotHeight,
  }))
  const hasGuideCounts = guidePoints.some((point) => point.count !== null)
  const maxGuideCount = Math.max(1, ...guidePoints.map((point) => point.count ?? 0))
  const signalText = forecast?.recommendationSignal === 'SINAL_FAVORAVEL'
    ? t('trend.forecast.signal.favorable')
    : forecast?.recommendationSignal === 'SINAL_DESFAVORAVEL'
      ? t('trend.forecast.signal.unfavorable')
      : forecast?.recommendationSignal === 'SINAL_NEUTRO'
        ? t('trend.forecast.signal.neutral')
        : t('trend.forecast.signal.unvalidated')

  return (
    <>
      <AlertView
        message={t('trend.warning')}
        persistenceKey="trend-analysis-warning"
        presentation="modal"
        variant="info"
      />
      <ScrollView contentContainerStyle={styles.content} style={sharedStyles.screen} showsVerticalScrollIndicator={false}>
        <View style={styles.marketSection}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>{t('trend.title')}</Text>
          <Pressable
            accessibilityLabel={filtersExpanded ? t('search.closeFilters') : t('search.openFilters')}
            accessibilityRole="button"
            accessibilityState={{ expanded: filtersExpanded }}
            onPress={() => {
              if (!filtersExpanded) beginFilterEdit()
              setFiltersExpanded((current) => !current)
            }}
            style={styles.filterButton}
          >
            <Ionicons name="funnel-outline" size={18} color={colors.primary} />
          </Pressable>
        </View>
        <View style={styles.contextHeader}>
          <View style={styles.contextCopy}>
            <Text style={styles.eyebrow}>{t('trend.marketView')}</Text>
            <Text style={styles.contextText}>
              {t('trend.context', {
                neighborhood: filterValues.neighborhood || t('trend.neighborhoodFallback'),
                period: t(`trend.filters.period.options.${filterValues.period}`),
              })}
              {series ? ` · ${t('trend.paymentCutoff', { period: series.snapshot.paymentCutoff })}` : ''}
            </Text>
          </View>
        </View>
        {loading && <Text style={styles.chartNote}>{t('trend.forecast.loading')}</Text>}
        {error && <Text accessibilityRole="alert" style={styles.analysisText}>{t('trend.forecast.loadError')}</Text>}
        {!loading && !error && neighborhoods.length === 0 && (
          <Text style={styles.chartNote}>{t('trend.forecast.noNeighborhoods')}</Text>
        )}
        {unavailablePropertyNeighborhood !== null && (
          <Text accessibilityRole="alert" style={styles.chartNote}>
            {t('trend.forecast.propertyNeighborhoodUnavailable')}
          </Text>
        )}
        {filtersExpanded && (
          <View style={styles.filtersOverlay}>
            <View style={styles.filtersHeading}>
              <View style={styles.sectionHeading}><Ionicons name="funnel-outline" size={18} color={colors.primary} /><Text style={styles.sectionTitle}>{t('trend.filterTitle')}</Text></View>
              <Pressable accessibilityLabel={t('common.clearFilters')} accessibilityRole="button" onPress={clearFilters}><Text style={styles.clearText}>{t('common.clearFilters')}</Text></Pressable>
            </View>
            <View style={styles.divider} />
            {filterDefinitions.map((filter) => (
              <TrendFilterControl
                key={filter.key}
                expanded={expandedFilter === filter.key}
                filter={filter}
                value={draftFilterValues[filter.key]}
                onSelect={selectFilter}
                onToggle={toggleFilter}
              />
            ))}
            <Text style={styles.filterNote}>{t('trend.forecast.filterNote')}</Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                applyFilters()
                setFiltersExpanded(false)
              }}
              style={styles.applyFiltersButton}
            >
              <Ionicons name="checkmark" size={17} color={colors.white} />
              <Text style={styles.applyFiltersText}>{t('common.applyFilters')}</Text>
            </Pressable>
          </View>
        )}
        <View style={styles.indicators}>
          {indicators.map((indicator, index) => (
            <View
              key={indicator.title}
              style={[styles.indicatorCard, index === 0 && styles.readingCard]}
            >
              <View style={styles.indicatorHeader}>
                <Text style={styles.indicatorTitle}>{indicator.title}</Text>
                <View style={[styles.iconBadge, indicator.tone === 'green' && styles.greenIcon]}>
                  <Ionicons name={indicator.icon} size={16} color={indicator.tone === 'green' ? '#009b68' : colors.primary} />
                </View>
              </View>
              <Text style={[styles.indicatorValue, indicator.tone === 'green' && styles.greenValue]}>
                {indicator.value}
              </Text>
              <Text style={styles.indicatorCaption}>{indicator.caption}</Text>
            </View>
          ))}
        </View>
        <View accessible accessibilityLabel={t('trend.forecast.title')} accessibilityRole="summary" style={styles.analysisCard}>
          <View style={styles.analysisHeading}>
            <Ionicons name="sparkles-outline" size={20} color={colors.primary} />
            <Text style={styles.analysisTitle}>{t('trend.forecast.title')}</Text>
          </View>
          {forecast ? (
            <>
              <Text style={styles.indicatorValue}>{signalText}</Text>
              {forecast.recommendationSignal === 'SINAL_NEUTRO' && (
                <Text style={styles.chartNote}>{t('trend.forecast.signal.neutralDescription')}</Text>
              )}
              <Text style={styles.analysisText}>
                {t('trend.forecast.change', {
                  year: forecast.targetYear,
                  value: `${forecast.predictedChangePct >= 0 ? '+' : ''}${forecast.predictedChangePct.toFixed(2).replace('.', ',')}`,
                })}
                {' '}{t('trend.forecast.median', {
                  value: formatCurrency(forecast.predictedMedianPriceSqm),
                  count: forecast.sampleCount,
                  year: forecast.throughYear,
                })}
              </Text>
              <Text style={styles.chartNote}>
                {t('trend.forecast.disclaimer')}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityState={{ disabled: explanationLoading }}
                disabled={explanationLoading}
                onPress={requestExplanation}
                style={styles.analysisHeading}
              >
                <Ionicons name="sparkles-outline" size={18} color={colors.primary} />
                <Text style={styles.clearText}>
                  {explanationLoading ? t('trend.forecast.explaining') : t('trend.forecast.explain')}
                </Text>
              </Pressable>
              {explanation?.status === 'AVAILABLE' && explanation.text && (
                <Text style={styles.analysisText}>{explanation.text}</Text>
              )}
              {explanation?.status === 'UNAVAILABLE' && (
                <Text style={styles.chartNote}>{t('trend.forecast.explanationUnavailable')}</Text>
              )}
            </>
          ) : (
            <Text style={styles.analysisText}>
              {t('trend.forecast.noForecast')}
            </Text>
          )}
        </View>
        <View style={styles.chartCard}>
          <View style={styles.chartHeading}>
            <View>
              <Text style={styles.sectionTitle}>{t('trend.priceEvolution')}</Text>
              <Text style={styles.chartSubtitle}>{t('trend.median')}</Text>
            </View>
            <View style={styles.chartIcon}>
              <Ionicons name="bar-chart-outline" size={18} color={colors.primary} />
            </View>
          </View>
          {points.length >= 2 ? <View
            accessibilityLabel={t('trend.chart')}
            accessibilityRole="image"
            style={[styles.chart, { height: 178 }]}
          >
            {[0, 1, 2, 3].map((line) => (
              <View key={line} style={[styles.gridLine, { top: 18 + line * 30 }]} />
            ))}
            <View style={[styles.yLabels, { height: plotHeight }]}>
              <Text style={styles.axisLabel}>{formatCurrencyAxis(maxValue)}</Text>
              <Text style={styles.axisLabel}>{formatCurrencyAxis((maxValue + minValue) / 2)}</Text>
              <Text style={styles.axisLabel}>{formatCurrencyAxis(minValue)}</Text>
            </View>
            <View style={[styles.plot, { width: plotWidth, height: plotHeight }]}>
              <View style={styles.areaFill} />
              {pointPositions.map((point, index) => {
                const next = pointPositions[index + 1]
                if (!next) return null
                const segmentLength = Math.hypot(next.x - point.x, next.y - point.y)
                const angle = Math.atan2(next.y - point.y, next.x - point.x)
                return (
                  <View
                    key={`segment-${points[index].label}`}
                    style={[
                      styles.lineSegment,
                      { left: point.x, top: point.y, width: segmentLength, transform: [{ rotate: `${angle}rad` }] },
                    ]}
                  />
                )
              })}
              {pointPositions.map((point, index) => (
                <View key={points[index].label} style={[styles.point, { left: point.x - 4, top: point.y - 4 }]} />
              ))}
            </View>
            <View style={[styles.xLabels, { width: plotWidth }]}>
              {points.map((point, index) => (
                <Text key={point.label} style={[styles.axisLabel, index === points.length - 1 && styles.lastAxisLabel]}>
                  {point.label}
                </Text>
              ))}
            </View>
          </View> : (
            <Text style={styles.chartNote}>{t('trend.forecast.insufficientHistory')}</Text>
          )}
          <View style={styles.legend}>
            <View style={styles.legendDot} />
            <Text style={styles.legendText}>{t('trend.legend')}</Text>
          </View>
          <Text style={styles.chartNote}>{t('trend.chartNote')}</Text>
        </View>
        <View style={styles.chartCard}>
          <View style={styles.chartHeading}>
            <View style={styles.guideHeading}>
              <Text style={styles.sectionTitle}>{t('trend.guides.title')}</Text>
              <Text style={styles.chartSubtitle}>{t('trend.guides.subtitle')}</Text>
            </View>
            <View style={styles.chartIcon}>
              <Ionicons name="bar-chart-outline" size={18} color={colors.primary} />
            </View>
          </View>
          {loading ? (
            <Text style={styles.chartNote}>{t('trend.forecast.loading')}</Text>
          ) : !error && hasGuideCounts ? (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator
              contentContainerStyle={[styles.guideChart, { width: guideChartWidth }]}
            >
              {guidePoints.map((point) => {
                const countLabel = point.count === null
                  ? t('trend.guides.unavailable')
                  : point.count.toLocaleString(i18n.language)
                return (
                  <View
                    key={point.year}
                    accessible
                    accessibilityLabel={t('trend.guides.barLabel', { year: point.year, count: countLabel })}
                    style={styles.guideColumn}
                  >
                    <Text style={styles.guideValue}>{countLabel}</Text>
                    <View style={styles.guideTrack}>
                      {point.count !== null && (
                        <View style={[styles.guideBar, { height: (point.count / maxGuideCount) * 120 }]} />
                      )}
                    </View>
                    <Text style={styles.guideYear}>{point.year}</Text>
                  </View>
                )
              })}
            </ScrollView>
          ) : (
            <Text style={styles.chartNote}>{t('trend.guides.noData')}</Text>
          )}
          <Text style={styles.guideNote}>{t('trend.guides.note')}</Text>
        </View>
        </View>
      </ScrollView>
    </>
  )
}

const styles = StyleSheet.create({
  content: { padding: spacing.lg, gap: spacing.md },
  guideHeading: { flex: 1, minWidth: 0 },
  guideChart: { flexDirection: 'row', justifyContent: 'space-between', paddingTop: spacing.md, paddingBottom: spacing.sm },
  guideColumn: { alignItems: 'center', width: GUIDE_COLUMN_WIDTH },
  guideValue: { color: colors.text, fontSize: 11, fontWeight: '600', minHeight: 18, textAlign: 'center' },
  guideTrack: { alignItems: 'center', borderBottomColor: '#dfe5ee', borderBottomWidth: 1, height: 121, justifyContent: 'flex-end', width: '100%' },
  guideBar: { backgroundColor: colors.primary, borderTopLeftRadius: 4, borderTopRightRadius: 4, width: 28 },
  guideYear: { color: colors.secondaryLight, fontSize: 11, marginTop: 4, textAlign: 'center' },
  guideNote: { color: colors.secondaryLight, fontSize: 11, lineHeight: 16, marginTop: spacing.sm },
  marketSection: { gap: spacing.md, position: 'relative' }, pageHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, contextHeader: { alignItems: 'center', backgroundColor: colors.white, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', padding: spacing.md }, contextCopy: { flex: 1, gap: 3 }, eyebrow: { color: colors.primary, fontSize: 10, fontWeight: '700', letterSpacing: 0.8 }, pageTitle: { color: colors.text, fontSize: 21, fontWeight: '700' }, contextText: { color: colors.secondaryLight, fontSize: 12 }, filterButton: { alignItems: 'center', backgroundColor: '#fff0f8', borderRadius: 8, height: 36, justifyContent: 'center', width: 36 },
  filtersOverlay: { backgroundColor: colors.white, borderColor: '#dfe5ee', borderRadius: 16, borderWidth: 1, elevation: 10, left: 0, padding: spacing.md, position: 'absolute', right: 0, shadowColor: '#1e293b', shadowOffset: { height: 5, width: 0 }, shadowOpacity: 0.16, shadowRadius: 10, top: 52, zIndex: 10 }, filtersHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, applyFiltersButton: { alignItems: 'center', alignSelf: 'stretch', backgroundColor: colors.primary, borderRadius: 8, flexDirection: 'row', gap: spacing.sm, justifyContent: 'center', marginTop: spacing.sm, minHeight: 40, paddingHorizontal: spacing.md }, applyFiltersText: { color: colors.white, fontSize: 13, fontWeight: '700' },
  sectionHeading: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm }, sectionTitle: { color: colors.text, fontSize: 15, fontWeight: '700', textAlign: 'left' }, clearText: { color: colors.primary, fontSize: 12, fontWeight: '700' }, divider: { backgroundColor: '#edf0f5', height: 1, marginVertical: spacing.sm }, filterNote: { color: '#8a98ab', fontSize: 11, lineHeight: 16, marginTop: spacing.sm, textAlign: 'center' },
  indicators: { flexDirection: 'row', gap: spacing.sm }, indicatorCard: { backgroundColor: colors.white, borderColor: '#e7e1e5', borderRadius: 16, borderWidth: 1, elevation: 1, flex: 1, minHeight: 132, minWidth: 0, padding: spacing.md, shadowColor: '#2f2430', shadowOffset: { height: 2, width: 0 }, shadowOpacity: 0.06, shadowRadius: 5 }, readingCard: { backgroundColor: '#fff7fb', borderColor: '#edc8de' }, indicatorHeader: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm, minHeight: 28 }, iconBadge: { alignItems: 'center', backgroundColor: '#fff0f8', borderRadius: 8, flexShrink: 0, height: 28, justifyContent: 'center', width: 28 }, greenIcon: { backgroundColor: '#e6faf2' }, indicatorTitle: { color: colors.secondaryLight, flex: 1, flexShrink: 1, fontSize: 11, fontWeight: '600', lineHeight: 15, textAlign: 'left' }, indicatorValue: { color: colors.primary, fontSize: 18, fontWeight: '700', lineHeight: 23, marginTop: spacing.sm, minHeight: 23, textAlign: 'left' }, greenValue: { color: '#009b68' }, indicatorCaption: { color: '#8a98ab', flex: 1, fontSize: 10, lineHeight: 15, marginTop: spacing.sm, textAlign: 'left' },
  chartCard: { backgroundColor: colors.white, borderRadius: 16, padding: spacing.md }, chartHeading: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }, chartSubtitle: { color: colors.mutedText, fontSize: 12, marginTop: 3, textAlign: 'left' }, chartIcon: { alignItems: 'center', backgroundColor: '#fff0f8', borderRadius: 8, height: 30, justifyContent: 'center', width: 30 }, chart: { marginTop: spacing.md, position: 'relative' }, gridLine: { backgroundColor: '#e7ebf1', height: 1, left: 34, position: 'absolute', right: 0 }, yLabels: { justifyContent: 'space-between', left: 0, position: 'absolute', top: 12, width: 32 }, axisLabel: { color: '#9aa6b8', fontSize: 9 }, lastAxisLabel: { color: colors.primary, fontWeight: '700' }, plot: { left: 34, overflow: 'hidden', position: 'absolute', top: 14 }, areaFill: { backgroundColor: '#f6ddec', bottom: 0, left: 0, opacity: 0.72, position: 'absolute', right: 0, top: 42 }, lineSegment: { backgroundColor: colors.primary, height: 3, position: 'absolute', transformOrigin: 'left center' }, point: { backgroundColor: colors.white, borderColor: colors.primary, borderRadius: 6, borderWidth: 3, height: 8, position: 'absolute', width: 8 }, xLabels: { bottom: 0, flexDirection: 'row', justifyContent: 'space-between', left: 34, position: 'absolute' }, legend: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm, justifyContent: 'center', marginTop: spacing.sm }, legendDot: { backgroundColor: colors.primary, borderRadius: 5, height: 10, width: 10 }, legendText: { color: colors.secondaryLight, fontSize: 11, fontWeight: '600' }, chartNote: { color: '#9aa6b8', fontSize: 10, marginTop: spacing.md, textAlign: 'center' }, analysisCard: { backgroundColor: '#fff7fb', borderColor: '#edc8de', borderRadius: 16, borderWidth: 1, elevation: 1, gap: spacing.sm, padding: spacing.md, shadowColor: '#2f2430', shadowOffset: { height: 2, width: 0 }, shadowOpacity: 0.06, shadowRadius: 5 }, analysisHeading: { alignItems: 'center', flexDirection: 'row', gap: spacing.sm }, analysisTitle: { color: colors.primary, fontSize: 15, fontWeight: '700' }, analysisText: { color: colors.secondaryLight, fontSize: 12, lineHeight: 18 },
})
