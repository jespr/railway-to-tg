const BOT_TOKEN = Bun.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = Bun.env.TELEGRAM_CHAT_ID;

Bun.serve({
  port: Bun.env.PORT || 3000,
  async fetch(req) {
    if (req.method === 'POST' && new URL(req.url).pathname === '/webhook') {
      const body = await req.json();

      if (body.type === 'DEPLOY' && body.status === 'SUCCESS') {
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: `✅ Deploy to ${body.environment?.name || 'production'} succeeded!`
          })
        });
      }
      return new Response('OK');
    }
    return new Response('Not found', { status: 404 });
  }
});
