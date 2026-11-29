/* eslint-disable */
require('dotenv').config();
const axios = require('axios');

const escapeHtml = (value) =>
    String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).send('Method not allowed');
    }

    // Only accept JSON. A JSON POST from another site needs a CORS preflight,
    // which this route never approves, so other sites can't submit to it with
    // a plain HTML form.
    if (!String(req.headers['content-type'] || '').startsWith('application/json')) {
        return res.status(415).send('Unsupported media type');
    }

    const { name, email, text, website } = req.body || {};

    // Honeypot: `website` is hidden from people, so only bots fill it in.
    // Pretend it worked so they don't retry.
    if (website) {
        return res.status(200).send('success');
    }

    if (!name || !email || !text) {
        return res.status(400).send('Missing fields');
    }

    try {
        await axios.post(
            'https://api.resend.com/emails',
            {
                from: process.env.CONTACT_FROM,
                to: process.env.CONTACT_TO,
                reply_to: email,
                subject: `New message from: ${name}`,
                text: `Name: ${name}\nEmail: ${email}\n\n${text}`,
                html: `
                    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
                    <p style="white-space: pre-wrap">${escapeHtml(text)}</p>
                `,
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        return res.status(200).send('success');
    } catch (err) {
        console.error('Resend error:', err.response ? err.response.data : err.message);
        return res.status(500).send('Failed to send email');
    }
};
