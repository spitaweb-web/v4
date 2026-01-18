// /api/mp/create-preference.js
// Compatible con Vercel Serverless Functions (Node.js)

const mercadopago = require('mercadopago');

// Initialize MP
// NOTA: En producción, usar process.env.MP_ACCESS_TOKEN
if (process.env.MP_ACCESS_TOKEN) {
    mercadopago.configure({
        access_token: process.env.MP_ACCESS_TOKEN
    });
}

module.exports = async (req, res) => {
    // Manejo de CORS (opcional si está en mismo dominio, buena práctica)
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const lead = req.body;

        // URL base dinámica (o hardcodeada desde env)
        const baseUrl = process.env.BASE_URL || `https://${req.headers.host}`;

        const preference = {
            items: [
                {
                    title: 'Plan Spitaweb Infraestructura',
                    description: `Licencia mensual para: ${lead.centro} (${lead.profesionales} prof)`,
                    quantity: 1,
                    currency_id: 'ARS', // o USD si la cuenta lo permite
                    unit_price: 99000 // Ejemplo: $99.000 ARS
                }
            ],
            payer: {
                name: lead.nombre,
                email: lead.email,
                date_created: new Date().toISOString()
            },
            back_urls: {
                success: `${baseUrl}/empezar/?status=success`,
                failure: `${baseUrl}/empezar/?status=failure`,
                pending: `${baseUrl}/empezar/?status=pending`
            },
            auto_return: 'approved',
            external_reference: lead.email, // ID de rastreo simple
            metadata: {
                utm_source: lead.utm_source,
                centro: lead.centro
            },
            // Webhook Notification (opcional)
            notification_url: process.env.WEBHOOK_URL ? `${process.env.WEBHOOK_URL}/api/mp/webhook` : undefined
        };

        const response = await mercadopago.preferences.create(preference);

        return res.status(200).json({
            init_point: response.body.init_point,
            sandbox_init_point: response.body.sandbox_init_point
        });

    } catch (error) {
        console.error('MP Error:', error);
        return res.status(500).json({ 
            message: 'Error creating preference', 
            details: error.message 
        });
    }
};
