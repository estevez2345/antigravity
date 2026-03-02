import { properties } from '../../data/properties'

export default defineEventHandler(async (event) => {
    const query = getQuery(event)

    let filtered = [...properties]

    // ─── Filter by city ───
    if (query.city && typeof query.city === 'string') {
        filtered = filtered.filter(
            (p) => p.city.toLowerCase() === query.city!.toString().toLowerCase(),
        )
    }

    // ─── Filter by zone ───
    if (query.zone && typeof query.zone === 'string') {
        filtered = filtered.filter(
            (p) => p.zone.toLowerCase() === query.zone!.toString().toLowerCase(),
        )
    }

    // ─── Filter by property type ───
    if (query.propertyType && typeof query.propertyType === 'string') {
        filtered = filtered.filter(
            (p) => p.propertyType.toLowerCase() === query.propertyType!.toString().toLowerCase(),
        )
    }

    // ─── Filter by price range ───
    if (query.minPrice) {
        const min = Number(query.minPrice)
        if (!isNaN(min)) filtered = filtered.filter((p) => p.price >= min)
    }
    if (query.maxPrice) {
        const max = Number(query.maxPrice)
        if (!isNaN(max)) filtered = filtered.filter((p) => p.price <= max)
    }

    // ─── Filter by bedrooms ───
    if (query.bedrooms) {
        const beds = Number(query.bedrooms)
        if (!isNaN(beds)) filtered = filtered.filter((p) => (p.bedrooms ?? 0) >= beds)
    }

    // ─── Filter by bathrooms ───
    if (query.bathrooms) {
        const baths = Number(query.bathrooms)
        if (!isNaN(baths)) filtered = filtered.filter((p) => (p.bathrooms ?? 0) >= baths)
    }

    // ─── Filter by status ───
    if (query.status && typeof query.status === 'string') {
        filtered = filtered.filter(
            (p) => p.status.toLowerCase() === query.status!.toString().toLowerCase(),
        )
    }

    // ─── Sorting ───
    const orderBy = (query.orderBy as string) || 'recent'
    switch (orderBy) {
        case 'price_asc':
            filtered.sort((a, b) => a.price - b.price)
            break
        case 'price_desc':
            filtered.sort((a, b) => b.price - a.price)
            break
        case 'recent':
        default:
            filtered.sort(
                (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
            )
            break
    }

    return {
        total: filtered.length,
        properties: filtered,
    }
})
