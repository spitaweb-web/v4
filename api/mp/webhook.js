// /api/mp/webhook.js
// Recibe notificaciones de pago

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).send('Method Not Allowed');
    }

    const { type, data } = req.body;

    try {
        if (type === 'payment') {
            // Aquí se debería consultar la API de MP para verificar el estado
            // const payment = await mercadopago.payment.get(data.id);
            // if (payment.body.status === 'approved') { ... activar licencia ... }
            console.log(`Pago recibido ID: ${data.id}`);
        }
        
        // Siempre responder 200 a MP para evitar reintentos
        return res.status(200).json({ status: 'ok' });
    } catch (error) {
        console.error('Webhook error:', error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};
