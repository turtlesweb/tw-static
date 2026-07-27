/**
 * Cloudflare Pages Function: /api/contact
 * Handles contact form submissions and proxies them securely to Discord Webhook.
 * 
 * Cloudflare Pages natively executes files in /functions for serverless backend API endpoints when deployed via Git.
 */

export async function onRequestOptions() {
    return new Response(null, {
        status: 200,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
        },
    });
}

export async function onRequestPost(context) {
    const { request, env } = context;

    try {
        let body;
        try {
            body = await request.json();
        } catch (e) {
            return new Response(
                JSON.stringify({ success: false, message: 'Invalid JSON payload.' }),
                { 
                    status: 400, 
                    headers: { 
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    } 
                }
            );
        }

        const { name, email, subject, message, submittedAt } = body || {};

        if (!email || !message) {
            return new Response(
                JSON.stringify({ success: false, message: 'Missing required fields: email and message.' }),
                { 
                    status: 400, 
                    headers: { 
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    } 
                }
            );
        }

        // Retrieve Discord Webhook URL from Cloudflare Pages Environment Variable
        const discordWebhookUrl = env.DISCORD_WEBHOOK_URL;

        if (!discordWebhookUrl) {
            console.warn('[Cloudflare Pages Function] DISCORD_WEBHOOK_URL environment variable is not configured.');
            return new Response(
                JSON.stringify({ 
                    success: true, 
                    message: 'Form received successfully (DISCORD_WEBHOOK_URL env var not configured yet in Cloudflare Dashboard).' 
                }),
                { 
                    status: 200, 
                    headers: { 
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    } 
                }
            );
        }

        // Format Discord Embed payload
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
                    footer: { text: 'Turtles Web Static Site (Cloudflare Pages)' },
                    timestamp: submittedAt || new Date().toISOString()
                }
            ]
        };

        const discordResponse = await fetch(discordWebhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(embedPayload)
        });

        if (!discordResponse.ok) {
            const errorText = await discordResponse.text();
            console.error('[Cloudflare Pages Function] Discord Webhook Error:', errorText);
            return new Response(
                JSON.stringify({ success: false, message: 'Failed to deliver message to Discord.' }),
                { 
                    status: 502, 
                    headers: { 
                        'Content-Type': 'application/json',
                        'Access-Control-Allow-Origin': '*'
                    } 
                }
            );
        }

        return new Response(
            JSON.stringify({ success: true, message: 'Message delivered successfully to Discord!' }),
            { 
                status: 200, 
                headers: { 
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                } 
            }
        );

    } catch (err) {
        console.error('[Cloudflare Pages Function] Exception:', err);
        return new Response(
            JSON.stringify({ success: false, message: 'Internal Server Error' }),
            { 
                status: 500, 
                headers: { 
                    'Content-Type': 'application/json',
                    'Access-Control-Allow-Origin': '*'
                } 
            }
        );
    }
}
