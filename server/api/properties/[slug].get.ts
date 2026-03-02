import { properties } from '../../data/properties'

export default defineEventHandler(async (event) => {
    const slug = getRouterParam(event, 'slug')

    const property = properties.find((p) => p.slug === slug)

    if (!property) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Propiedad no encontrada',
        })
    }

    // ─── Similar properties: same city, different slug, similar price (±40%) ───
    const priceMin = property.price * 0.6
    const priceMax = property.price * 1.4

    const similar = properties
        .filter(
            (p) =>
                p.slug !== property.slug &&
                p.city === property.city &&
                p.price >= priceMin &&
                p.price <= priceMax &&
                p.status !== 'vendida',
        )
        .slice(0, 4)

    return {
        property,
        similar,
    }
})
