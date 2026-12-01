import {neon} from '@neondatabase/serverless';
export default async function handler(req,res){
 if(!process.env.ADMIN_API_KEY)return res.status(503).json({error:'Admin workflow is not enabled. Set ADMIN_API_KEY in the Vercel project environment.'});
 const auth=String(req.headers.authorization||'');
 if(auth!==`Bearer ${process.env.ADMIN_API_KEY}`)return res.status(401).json({error:'Unauthorized'});
 if(!process.env.DATABASE_URL)return res.status(503).json({error:'Database not configured'});
 const sql=neon(process.env.DATABASE_URL);
 try{
  if(req.method==='GET'){
   const rows=await sql`select o.id,o.order_number,o.customer_name,o.customer_phone,o.delivery_address,o.delivery_area,o.created_at,o.subtotal_npr,o.order_status,o.supplier_confirmation_status,json_agg(json_build_object('product',i.product_name_snapshot,'supplier',i.supplier_name_snapshot,'quantity',i.quantity,'supplier_price_npr',i.supplier_price_npr,'sale_price_npr',i.sale_price_npr)) as items from sales_orders o join sales_order_items i on i.order_id=o.id where o.supplier_confirmation_status in ('pending','price_changed') group by o.id order by o.created_at asc limit 100`;
   return res.status(200).json({pending_orders:rows});
  }
  if(req.method==='POST'){
   const id=String(req.body?.order_id||''),action=String(req.body?.action||''),note=String(req.body?.note||'').trim().slice(0,1000);
   if(!/^[0-9a-f-]{36}$/i.test(id)||!['confirmed','unavailable','price_changed'].includes(action))return res.status(400).json({error:'Provide order_id and action: confirmed, unavailable, or price_changed.'});
   const status=action==='confirmed'?'confirmed':action==='unavailable'?'rejected':'pending_supplier_confirmation';
   const rows=await sql`update sales_orders set supplier_confirmation_status=${action},order_status=${status},supplier_confirmed_at=now(),supplier_confirmation_note=${note||null},updated_at=now() where id=${id} and supplier_confirmation_status in ('pending','price_changed') returning id,order_number,order_status,supplier_confirmation_status`;
   if(!rows.length)return res.status(404).json({error:'Pending order not found'});
   return res.status(200).json({success:true,order:rows[0]});
  }
  return res.status(405).json({error:'Method not allowed'});
 }catch(e){console.error('supplier_confirmation_api_error',e);return res.status(500).json({error:'Unable to update supplier confirmation'});}
}
