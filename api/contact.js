// api/contact.js — Vercel Serverless Function
// Handles POST /api/contact from the ImmunVerify landing page.
// Submissions are validated and logged to the Vercel function log.
// To persist submissions in future, replace the console.log with a
// database write (e.g. Vercel KV, Airtable, Supabase).

export default async function handler(req, res) {
  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, organization, interest, message } = req.body;

  // Validate required fields
  if (!name || !email || !interest || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Build the submission record
  const submission = {
    id: Date.now().toString(),
    name,
    email,
    organization: organization || '',
    interest,
    message,
    timestamp: new Date().toISOString(),
  };

  // Log to Vercel function logs (visible in the Vercel dashboard → Functions tab)
  console.log('[ImmunVerify] New contact submission:', JSON.stringify(submission, null, 2));

  return res.status(200).json({ success: true, message: 'Submission received' });
}
