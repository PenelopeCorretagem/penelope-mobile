import type { Advertisement } from '@properties/types/advertisement'
import type { BadgeType, PropertyBadge } from '@properties/types/badge'
import { getAdvertisementImageUrls } from '../Properties/PropertiesModel'

export type BadgeIcon = 'school' | 'medkit' | 'medical' | 'leaf' | 'bus' | 'shield'

export const badgeIcons: Record<BadgeType, BadgeIcon> = {
  EDUCATION: 'school',
  HEALTH_PRIMARY_CARE: 'medkit',
  HEALTH_GENERAL_HOSPITAL: 'medical',
  GREEN_PARK_NEARBY: 'leaf',
  TRANSPORT_ACCESS: 'bus',
  SAFETY_OCCURRENCES: 'shield',
}

export const isBadgeAvailable = (badge: PropertyBadge): badge is PropertyBadge & { score: number } =>
  badge.status === 'CALCULATED' && badge.score !== null && badge.score >= 6

export const hasLowBadgeScore = (badge: PropertyBadge) =>
  badge.reason === 'BELOW_MINIMUM_SCORE' || (badge.score !== null && badge.score < 6)

export const formatBadgeScore = (badge: PropertyBadge) =>
  isBadgeAvailable(badge) ? `${Math.min(10, Math.ceil(badge.score))}/10` : null

export const getRouteId = (value: string | string[] | undefined) => {
  const routeValue = Array.isArray(value) ? value[0] : value
  const id = Number(routeValue)

  return Number.isInteger(id) && id > 0 ? id : null
}

export const formatPrice = (price: Advertisement['price']) => {
  if (price === undefined || price === null || price === '') return null

  if (typeof price === 'number') {
    return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  return price
}

export const getLocationLabel = (advertisement: Advertisement) => {
  const { city, region, uf } = advertisement.property.address ?? {}

  return [city, region, uf].filter(Boolean).join(' - ') || null
}

export const getDetailsPresentation = (advertisement: Advertisement) => {
  const { property } = advertisement
  const imageUrls = getAdvertisementImageUrls(advertisement)

  return {
    imageUrls,
    imageUrl: imageUrls[0],
    typeLabel: property.type?.friendlyName ?? property.type?.key ?? null,
    dormitories: property.numberOfRooms,
    firstThreeAmenities: (property.amenities ?? []).slice(0, 3),
    hasCoordinates: Boolean(property.address?.latitude && property.address?.longitude),
  }
}

export const getGoogleMapsUrl = (advertisement: Advertisement) => {
  const { latitude, longitude } = advertisement.property.address ?? {}

  return `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
}

export const getStaticMapUrl = (advertisement: Advertisement) => {
  const { latitude, longitude } = advertisement.property.address ?? {}
  const apiKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY

  if (!apiKey) return undefined

  return `https://maps.googleapis.com/maps/api/staticmap?center=${latitude},${longitude}&zoom=15&size=400x300&markers=color:red%7C${latitude},${longitude}&key=${apiKey}`
}

export const getYouTubeVideoId = (url: string) => {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/)

  return match?.[1] ?? null
}

export const getYouTubeWatchUrl = (url: string) => {
  const videoId = getYouTubeVideoId(url)

  return videoId ? `https://www.youtube.com/watch?v=${videoId}` : url
}
