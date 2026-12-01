import {neon} from '@neondatabase/serverless';
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 if(!process.env.DATABASE_URL)return res.status(503).json({error:'Database not configured'});
 try{
  const sql=neon(process.env.DATABASE_URL);
  const offers=await sql`select id,title,description,merchant_name,market,discount_text,commission_value,commission_currency,commission_type,expires_at,verified_at from offers where status='verified' and (expires_at is null or expires_at>now()) order by verified_at desc nulls last,created_at desc limit 100`;
  return res.status(200).json({offers});
 }catch(e){console.error('offers_api_error',e);return res.status(500).json({error:'Unable to load offers'});}
}
