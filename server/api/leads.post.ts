import { leads, properties } from '../data/properties'
import type { Lead } from '../data/properties'

export default defineEventHandler(async (event) => {
    const body = await readBody<{
        propertyId: string
        name: string
        email: string
        phone: string
        message: string
    }>(event)

    // ─── Validation ───
    if (!body.propertyId || !body.name || !body.email || !body.message) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Campos requeridos: propertyId, name, email, message',
        })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Email inválido',
        })
    }

    // Validate property exists
    const property = properties.find((p) => p.id === body.propertyId)
    if (!property) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Propiedad no encontrada',
        })
    }

    const lead: Lead = {
        id: `lead_${Date.now()}`,
        propertyId: body.propertyId,
        name: body.name,
        email: body.email,
        phone: body.phone || '',
        message: body.message,
        createdAt: new Date().toISOString(),
    }

    leads.push(lead)

    return {
        success: true,
        message: 'Lead registrado exitosamente',
        lead,
    }
})
