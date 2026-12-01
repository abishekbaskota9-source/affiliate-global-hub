import {neon} from '@neondatabase/serverless';
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 if(!process.env.DATABASE_URL)return res.status(503).json({error:'Database not configured'});
 try{
  const sql=neon(process.env.DATABASE_URL);
  const products=await sql`select id,product_name,category,supplier_name,supplier_price_npr,suggested_price_npr,currency,source_url,market_scope,stock_status,price_checked_at,notes from catalogue_products order by created_at desc limit 200`;
  return res.status(200).json({products,notice:'Prices and stock are indicative until supplier confirmation.'});
 }catch(e){console.error('catalogue_products_api_error',e);return res.status(500).json({error:'Unable to load catalogue'});}
}
