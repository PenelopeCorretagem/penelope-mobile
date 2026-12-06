import { PropertyTypeKey } from '@constant/propertyTypes'
import { MEDIA_TYPES } from '@shared/constants/mediaTypes'
import type { Advertisement } from '@properties/types/advertisement'
import type { PropertyImage } from '@properties/types/property-image'
export { toAdvertisementList } from '@shared/utils/advertisementNormalizer'

export type PropertyTypeFilter = 'TODOS' | PropertyTypeKey
export type SortOrder = 'distance' | 'asc' | 'desc'

export type DeviceLocation = {
  latitude: number
  longitude: number
}

export type PropertiesFilters = {
  searchTerm: string
  city: string | null
  region: string | null
  type: PropertyTypeFilter
  sortOrder: SortOrder
  minBedrooms: number | null
  maxPrice: number | null
}

export type PropertyGroups = {
  launch: Advertisement[]
  available: Advertisement[]
  underConstruction: Advertisement[]
}

export const initialPropertiesFilters: PropertiesFilters = {
  searchTerm: '',
  city: null,
  region: null,
  type: 'TODOS',
  sortOrder: 'distance',
  minBedrooms: null,
  maxPrice: null,
}

const normalizeText = (value: unknown) => String(value ?? '').trim().toLocaleLowerCase('pt-BR')

const includesSearchTerm = (advertisement: Advertisement, searchTerm: string) => {
  const term = normalizeText(searchTerm)
  if (!term) return true

  const { property } = advertisement
  const fields = [
    property.title,
    property.subtitle,
    property.description,
    property.type.key,
    property.type.friendlyName,
    property.address?.city,
    property.address?.region,
    property.address?.uf,
    ...(property.amenities ?? []).map((amenity) => amenity.description),
  ]

  return fields.some((field) => normalizeText(field).includes(term))
}

const matchesLocationFilters = (advertisement: Advertisement, filters: PropertiesFilters) => (
  (!filters.city || advertisement.property.address?.city === filters.city)
  && (!filters.region || advertisement.property.address?.region === filters.region)
)

const getComparablePrice = (price: Advertisement['price']) => {
  if (typeof price === 'number') return Number.isFinite(price) ? price : null
  if (typeof price !== 'string' || !price.trim()) return null

  let normalizedPrice = price.trim().replace(/[^\d,.-]/g, '')
  if (normalizedPrice.includes(',') && normalizedPrice.includes('.')) {
    normalizedPrice = normalizedPrice.replace(/\./g, '').replace(',', '.')
  } else if (normalizedPrice.includes(',')) {
    normalizedPrice = /,\d{3}$/.test(normalizedPrice)
      ? normalizedPrice.replace(/,/g, '')
      : normalizedPrice.replace(',', '.')
  } else if (/^\d{1,3}(?:\.\d{3})+$/.test(normalizedPrice)) {
    normalizedPrice = normalizedPrice.replace(/\./g, '')
  }

  const parsedPrice = Number(normalizedPrice)
  return Number.isFinite(parsedPrice) ? parsedPrice : null
}

const matchesRoomAndPriceFilters = (advertisement: Advertisement, filters: PropertiesFilters) => {
  const roomCount = advertisement.property.numberOfRooms
  if (filters.minBedrooms !== null && (roomCount === undefined || roomCount < filters.minBedrooms)) {
    return false
  }

  if (filters.maxPrice !== null) {
    const price = getComparablePrice(advertisement.price)
    if (price === null || price > filters.maxPrice) return false
  }

  return true
}

export const getAdvertisementDistanceInKm = (advertisement: Advertisement, location: DeviceLocation) => {
  const latitude = advertisement.property.address?.latitude
  const longitude = advertisement.property.address?.longitude
  if (latitude === undefined || longitude === undefined) return null

  const earthRadiusKm = 6371
  const toRadians = (value: number) => value * Math.PI / 180
  const latitudeDelta = toRadians(latitude - location.latitude)
  const longitudeDelta = toRadians(longitude - location.longitude)
  const startLatitude = toRadians(location.latitude)
  const endLatitude = toRadians(latitude)
  const haversine = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(startLatitude) * Math.cos(endLatitude) * Math.sin(longitudeDelta / 2) ** 2

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine))
}

export const sortAdvertisements = (advertisements: Advertisement[], sortOrder: SortOrder, location?: DeviceLocation) => {
  if (sortOrder === 'distance') {
    if (!location) return advertisements

    return [...advertisements].sort((left, right) => {
      const leftDistance = getAdvertisementDistanceInKm(left, location)
      const rightDistance = getAdvertisementDistanceInKm(right, location)
      if (leftDistance === null) return rightDistance === null ? 0 : 1
      if (rightDistance === null) return -1
      return leftDistance - rightDistance
    })
  }

  const direction = sortOrder === 'asc' ? 1 : -1
  return [...advertisements].sort((left, right) => (
    (left.property.title ?? '').localeCompare(right.property.title ?? '', 'pt-BR') * direction
  ))
}

export const filterAdvertisements = (advertisements: Advertisement[], filters: PropertiesFilters, location?: DeviceLocation) => (
  sortAdvertisements(
    advertisements.filter((advertisement) => (
      includesSearchTerm(advertisement, filters.searchTerm)
      && matchesLocationFilters(advertisement, filters)
      && matchesRoomAndPriceFilters(advertisement, filters)
    )),
    filters.sortOrder,
    location,
  )
)

export const getFilteredGroups = (groups: PropertyGroups, filters: PropertiesFilters, location?: DeviceLocation): PropertyGroups => {
  const filteredGroups = {
    launch: filterAdvertisements(groups.launch, filters, location),
    available: filterAdvertisements(groups.available, filters, location),
    underConstruction: filterAdvertisements(groups.underConstruction, filters, location),
  }

  if (filters.type === 'TODOS') return filteredGroups

  return {
    launch: filters.type === 'LANCAMENTO' ? filteredGroups.launch : [],
    available: filters.type === 'DISPONIVEL' ? filteredGroups.available : [],
    underConstruction: filters.type === 'EM_OBRAS' ? filteredGroups.underConstruction : [],
  }
}

export const getTotalResults = (groups: PropertyGroups) => (
  groups.launch.length + groups.available.length + groups.underConstruction.length
)

const getUniqueValues = (values: Array<string | undefined>) => (
  [...new Set(values.filter((value): value is string => Boolean(value)))].sort((left, right) => (
    left.localeCompare(right, 'pt-BR')
  ))
)

export const getAvailableCities = (groups: PropertyGroups) => (
  getUniqueValues(Object.values(groups).flatMap((advertisements) => (
    advertisements.map((advertisement) => advertisement.property.address?.city)
  )))
)

export const getAvailableRegions = (groups: PropertyGroups) => (
  getUniqueValues(Object.values(groups).flatMap((advertisements) => (
    advertisements.map((advertisement) => advertisement.property.address?.region)
  )))
)

export const getCoverImageUrl = (advertisement: Advertisement) => (
  getAdvertisementImageUrls(advertisement)[0] ?? null
)

const isPropertyPhoto = (image: PropertyImage) => {
  const description = image.type?.description?.trim().toLocaleLowerCase('pt-BR')

  return image.type?.id === MEDIA_TYPES.COVER
    || image.type?.id === MEDIA_TYPES.GALLERY
    || description === 'capa'
    || description === 'cover'
    || description === 'imagem'
}

const isCoverImage = (image: PropertyImage) => {
  const description = image.type?.description?.trim().toLocaleLowerCase('pt-BR')

  return image.type?.id === MEDIA_TYPES.COVER
    || description === 'capa'
    || description === 'cover'
}

export const getAdvertisementImageUrls = (advertisement: Advertisement) => {
  const images = advertisement.property.images ?? []
  const photoImages = images.filter(isPropertyPhoto)
  const coverImages = photoImages.filter(isCoverImage)
  const otherImages = photoImages.filter((image) => !isCoverImage(image))

  return [...coverImages, ...otherImages]
    .map((image) => image.url)
    .filter((url): url is string => Boolean(url))
}

export const getAdvertisementCardImageUrls = (advertisement: Advertisement) => {
  return getAdvertisementImageUrls(advertisement)
}

export const filterFavoriteGroups = (groups: PropertyGroups, favoriteIds: number[]): PropertyGroups => {
  const favoriteIdSet = new Set(favoriteIds)

  return {
    launch: groups.launch.filter((advertisement) => favoriteIdSet.has(advertisement.id)),
    available: groups.available.filter((advertisement) => favoriteIdSet.has(advertisement.id)),
    underConstruction: groups.underConstruction.filter((advertisement) => favoriteIdSet.has(advertisement.id)),
  }
}

export const filterAdvertisementGroups = (groups: PropertyGroups, advertisementIds: number[]): PropertyGroups => {
  const advertisementIdSet = new Set(advertisementIds)

  return {
    launch: groups.launch.filter((advertisement) => advertisementIdSet.has(advertisement.id)),
    available: groups.available.filter((advertisement) => advertisementIdSet.has(advertisement.id)),
    underConstruction: groups.underConstruction.filter((advertisement) => advertisementIdSet.has(advertisement.id)),
  }
}

export const parseAdvertisementIds = (value: string | string[] | undefined): number[] => {
  const values = Array.isArray(value) ? value : value ? [value] : []

  return [...new Set(values
    .flatMap((ids) => ids.split(','))
    .map((id) => Number(id.trim()))
    .filter((id) => Number.isSafeInteger(id) && id > 0))]
}