import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: 'Database not configured' });
  try {
    const sql = neon(process.env.DATABASE_URL);
    const networks = await sql`select id, partner_name, network_name, status, integration_type, payout_preference, created_at, updated_at from partner_integrations order by network_name asc`;
    return res.status(200).json({ networks });
  } catch (error) {
    console.error('networks_api_error', error);
    return res.status(500).json({ error: 'Unable to load network status' });
  }
}
