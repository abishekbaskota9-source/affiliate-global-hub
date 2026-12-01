import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.DATABASE_URL) return res.status(503).json({ error: 'Database not configured' });
  try {
    const sql = neon(process.env.DATABASE_URL);
    const partners = await sql`select partner_name, programme_url, payout_status, commission_summary, tracking_window, minimum_payout, evidence_url, verification_note, checked_at from partner_research order by case payout_status when 'nepal_bank_confirmed' then 1 when 'bank_transfer_listed_nepal_eligibility_to_confirm' then 2 when 'wire_transfer_listed_nepal_eligibility_to_confirm' then 3 else 4 end, partner_name asc`;
    return res.status(200).json({ partners });
  } catch (error) {
    console.error('partner_research_api_error', error);
    return res.status(500).json({ error: 'Unable to load partner research' });
  }
}
