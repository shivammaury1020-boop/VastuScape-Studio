import test from 'node:test';
import assert from 'node:assert/strict';
import handler from './validate-enquiry';

test('Netlify function rejects non-POST requests with 405', async () => {
  const res = await handler(new Request('https://example.netlify.app/api/enquiries/validate', { method: 'GET' }));
  assert.equal(res.status, 405);
});

test('Netlify function rejects spam honeypot payloads with 400', async () => {
  const res = await handler(
    new Request('https://example.netlify.app/api/enquiries/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-nf-client-connection-ip': '203.0.113.10' },
      body: JSON.stringify({
        type: 'contact',
        payload: {
          name: 'Bot',
          email: 'bot@example.com',
          phone: '9876543210',
          subject: 'Spam',
          message: 'Automated spam message content here',
          honeypot: 'http://spam.example',
        },
      }),
    })
  );
  assert.equal(res.status, 400);
});

test('Netlify function validates consultation request and returns VS reference ID', async () => {
  const res = await handler(
    new Request('https://example.netlify.app/api/enquiries/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-nf-client-connection-ip': '203.0.113.11' },
      body: JSON.stringify({
        type: 'consultation',
        payload: {
          name: 'Ananya Verma',
          phone: '+91 98101 23456',
          email: 'ananya@example.com',
          projectType: 'Residential',
          propertyType: '3 BHK Apartment',
          location: 'Noida',
          budget: '₹10–20 Lakhs',
          preferredDate: '2026-12-28',
          preferredTime: 'Morning (10:00 AM – 12:30 PM)',
          description: 'Full residential interior design with warm neutral materials.',
          honeypot: '',
          formOpenedAt: Date.now() - 5000,
        },
      }),
    })
  );
  assert.equal(res.status, 200);
  const json = (await res.json()) as { ok: boolean; referenceId: string };
  assert.equal(json.ok, true);
  assert.match(json.referenceId, /^VS-[0-9]{8}-[A-Z0-9]{6}$/);
});
