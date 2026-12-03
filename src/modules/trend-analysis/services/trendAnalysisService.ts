import { API_ROUTES } from '@constant/apiRoutes'
import { authenticatedApiRequest } from '@shared/infrastructure/apiClient'

export type MarketSnapshot = {
	id: number
	ruleVersion: string
	startYear: number
	throughYear: number
	paymentCutoff: string
}

export type MarketNeighborhood = {
	key: string
	name: string
}

export type MarketNeighborhoodsResponse = {
	snapshot: MarketSnapshot
	neighborhoods: MarketNeighborhood[]
}

export type NeighborhoodYear = {
	year: number
	sampleCount: number
	guideCount?: number | null
	medianPriceSqm: number | null
	comparisonYear: number | null
	nominalChangePct: number | null
	status: string
	comparisonStatus: string
}

export type MarketTrendSeries = {
	snapshot: MarketSnapshot
	neighborhood: MarketNeighborhood
	years: NeighborhoodYear[]
}

export type BacktestMetric = {
	mean_absolute_error: number
	root_mean_squared_error: number
	directional_accuracy: number
} | null

export type MarketForecast = {
	forecastRunId: number
	trendSnapshot: MarketSnapshot
	neighborhood: MarketNeighborhood
	modelVersion: string
	throughYear: number
	targetYear: number
	sampleCount: number
	baseMedianPriceSqm: number
	predictedChangePct: number
	predictedMedianPriceSqm: number
	recommendationSignal: 'SINAL_FAVORAVEL' | 'SINAL_NEUTRO' | 'SINAL_DESFAVORAVEL' | 'SEM_VALIDACAO'
	backtestMetrics: {
		model: BacktestMetric
		persistence: BacktestMetric
		zero_change: BacktestMetric
	}
}

export type ForecastExplanation = {
	status: 'AVAILABLE' | 'UNAVAILABLE'
	text: string | null
}

export function getMarketNeighborhoods() {
	return authenticatedApiRequest<MarketNeighborhoodsResponse>(API_ROUTES.marketTrends.neighborhoods)
}

export function getNeighborhoodTrend(key: string) {
	return authenticatedApiRequest<MarketTrendSeries>(API_ROUTES.marketTrends.seriesByNeighborhood(key))
}

export function getNeighborhoodForecast(key: string) {
	return authenticatedApiRequest<MarketForecast>(API_ROUTES.marketTrends.forecastByNeighborhood(key))
}

export function explainNeighborhoodForecast(key: string) {
	return authenticatedApiRequest<ForecastExplanation>(
		API_ROUTES.marketTrends.forecastExplanationByNeighborhood(key),
		{ method: 'POST' },
	)
}
