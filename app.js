const express = require('express');

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;
const verifyToken = process.env.VERIFY_TOKEN || 'jawla_pos_verify_2026';

// Health check (GET /health)
app.get('/health', (req, res) => {
  return res.status(200).json({ status: 'ok' });
});

// Privacy Policy for Meta App Configuration (GET /privacy-policy)
app.get('/privacy-policy', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Privacy Policy - Jawla Super Mart</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; line-height: 1.6; color: #1f2937; }
    h1, h2 { color: #111827; }
  </style>
</head>
<body>
  <h1>Privacy Policy — Jawla Super Mart</h1>
  <p><strong>Effective Date:</strong> December 2026</p>
  <p>Jawla Super Mart (Nanauta, Uttar Pradesh, India) respects your privacy. This policy explains how we handle customer information when sending digital invoices, receipts, and order notifications via WhatsApp and SMS.</p>

  <h2>1. Information We Collect</h2>
  <ul>
    <li>Customer name and mobile phone number provided at checkout or billing.</li>
    <li>Purchase invoice details (bill number, items, total amount, and timestamp).</li>
    <li>Message delivery status events provided by the WhatsApp Business Cloud API.</li>
  </ul>

  <h2>2. How We Use Information</h2>
  <ul>
    <li>To deliver digital bills and receipts for purchases made at Jawla Super Mart.</li>
    <li>To trigger SMS delivery fallback if a WhatsApp bill cannot be delivered.</li>
    <li>To respond to customer support inquiries related to purchases.</li>
  </ul>

  <h2>3. Data Sharing &amp; Retention</h2>
  <p>We do not sell or rent customer personal information to third parties. Message delivery is processed securely through Meta Platforms (WhatsApp Business Cloud API) and registered SMS gateways solely for delivering your transaction receipts. Invoice records are retained only as required for billing, accounting, and statutory compliance.</p>

  <h2>4. Data Deletion &amp; Contact</h2>
  <p>To request access, correction, or deletion of your contact or messaging data, please contact us at <a href="mailto:jawlasupermart@gmail.com">jawlasupermart@gmail.com</a>.</p>
</body>
</html>`);
});

// User Data Deletion Instructions (GET /data-deletion)
app.get('/data-deletion', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>User Data Deletion - Jawla Super Mart</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; max-width: 760px; margin: 40px auto; padding: 0 20px; line-height: 1.6; color: #1f2937; }
  </style>
</head>
<body>
  <h1>User Data Deletion Instructions — Jawla Super Mart</h1>
  <p>If you wish to delete your phone number or messaging records associated with Jawla Super Mart WhatsApp notifications, please email <a href="mailto:jawlasupermart@gmail.com">jawlasupermart@gmail.com</a> with your mobile number and request details. Requests are processed within 7 business days.</p>
</body>
</html>`);
});

// Meta Webhook Verification (GET /)
app.get('/', (req, res) => {
  const {
    'hub.mode': mode,
    'hub.challenge': challenge,
    'hub.verify_token': token,
  } = req.query;

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('WEBHOOK VERIFIED');
    return res.status(200).send(challenge);
  }

  return res.status(403).end();
});

// Receive WhatsApp Delivery Statuses & Incoming Messages (POST /)
app.post('/', (req, res) => {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
  console.log(`\n\nWebhook received ${timestamp}\n`);
  console.log(JSON.stringify(req.body, null, 2));
  return res.status(200).end();
});

app.listen(port, () => {
  console.log(`\nListening on port ${port}\n`);
});
