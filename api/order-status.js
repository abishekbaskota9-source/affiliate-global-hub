import {neon} from '@neondatabase/serverless';
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
 const token=String(req.query?.token||'');
 if(!/^[0-9a-f-]{36}$/i.test(token))return res.status(400).json({error:'Invalid tracking code'});
 if(!process.env.DATABASE_URL)return res.status(503).json({error:'Database not configured'});
 try{
  const sql=neon(process.env.DATABASE_URL);
  const rows=await sql`select order_number,order_status,supplier_confirmation_status,payment_status,subtotal_npr,total_npr,created_at,updated_at,supplier_confirmation_note from sales_orders where tracking_token=${token} limit 1`;
  if(!rows.length)return res.status(404).json({error:'Order not found'});
  const items=await sql`select product_name_snapshot,quantity,sale_price_npr,line_total_npr from sales_order_items where order_id=(select id from sales_orders where tracking_token=${token} limit 1) order by created_at`;
  return res.status(200).json({order:rows[0],items});
 }catch(e){console.error('order_status_api_error',e);return res.status(500).json({error:'Unable to load order status'});}
}
