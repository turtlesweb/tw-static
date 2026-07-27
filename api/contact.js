/**
 * Serverless Contact Form Handler for Netlify / Vercel
 * Safely forwards contact submissions to a private Discord Webhook URL.
 */

export default async function handler(req, res) {
    // Enable CORS for same-origin or specified hosts
    if (req.method === 'OPTIONS') {
        return res ? res.status(200).end() : new Response(null, { status: 200 });
    }

    if (req.method !== 'POST') {
        const errorBody = { success: false, message: 'Method Not Allowed' };
        return res ? res.status(405).json(errorBody) : new Response(JSON.stringify(errorBody), { status: 405 });
    }

    try {
        let body = req.body;
        if (typeof body === 'string') {
            try { body = JSON.parse(body); } catch (e) {}
        }

        const { name, email, subject, message, submittedAt } = body || {};

        if (!email || !message) {
            const missingBody = { success: false, message: 'Missing required fields: email and message.' };
            return res ? res.status(400).json(missingBody) : new Response(JSON.stringify(missingBody), { status: 400 });
        }

        // Retrieve Discord Webhook URL from environment variables
        const discordWebhookUrl = process.env.DISCORD_WEBHOOK_URL;

        if (!discordWebhookUrl) {
            console.warn('[Contact API] DISCORD_WEBHOOK_URL environment variable is not configured.');
            // Return success for testing environments if webhook is not set yet
            const fallbackMsg = { success: true, message: 'Form received (Webhook environment variable not set yet).' };
            return res ? res.status(200).json(fallbackMsg) : new Response(JSON.stringify(fallbackMsg), { status: 200 });
        }

        // Format Discord Embed
        const embedPayload = {
            username: 'Turtles Web Bot',
            avatar_url: 'https://turtlesweb.com/assets/images/logo.png',
            embeds: [
                {
                    title: `📩 New Contact Form Submission: ${subject || 'General'}`,
                    color: 0x111111,
                    fields: [
                        { name: 'Name', value: name || 'Not provided', inline: true },
                        { name: 'Email', value: email || 'Not provided', inline: true },
                        { name: 'Subject', value: subject || 'General', inline: false },
                        { name: 'Message', value: message || 'No content', inline: false },
                    ],
                    footer: { text: 'Turtles Web Static Site' },
                    timestamp: submittedAt || new Date().toISOString()
                }
            ]
        };

        // Forward to Discord
        const discordResponse = await fetch(discordWebhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(embedPayload)
        });

        if (!discordResponse.ok) {
            const errorText = await discordResponse.text();
            console.error('[Contact API] Discord Webhook Error:', errorText);
            const errRes = { success: false, message: 'Failed to deliver message to Discord.' };
            return res ? res.status(502).json(errRes) : new Response(JSON.stringify(errRes), { status: 502 });
        }

        const successBody = { success: true, message: 'Message delivered successfully to Discord!' };
        return res ? res.status(200).json(successBody) : new Response(JSON.stringify(successBody), { status: 200 });

    } catch (err) {
        console.error('[Contact API] Exception:', err);
        const serverErr = { success: false, message: 'Internal Server Error' };
        return res ? res.status(500).json(serverErr) : new Response(JSON.stringify(serverErr), { status: 500 });
    }
}
