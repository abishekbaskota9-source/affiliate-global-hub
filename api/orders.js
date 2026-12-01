import {neon} from '@neondatabase/serverless';
import {randomUUID} from 'node:crypto';
export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
 if(!process.env.DATABASE_URL)return res.status(503).json({error:'Database not configured'});
 const body=req.body||{};
 const name=String(body.customer_name||'').trim().slice(0,120);
 const phone=String(body.customer_phone||'').trim().slice(0,30);
 const address=String(body.delivery_address||'').trim().slice(0,500);
 const area=String(body.delivery_area||'').trim().slice(0,120);
 const note=String(body.customer_note||'').trim().slice(0,1000);
 const items=Array.isArray(body.items)?body.items:[];
 if(name.length<2||!/^[+0-9()\s-]{7,30}$/.test(phone)||address.length<5||!items.length||items.length>10)return res.status(400).json({error:'Enter name, valid phone, delivery address and 1–10 products.'});
 const normalized=items.map(x=>({id:String(x.product_id||''),quantity:Number(x.quantity)}));
 if(normalized.some(x=>! /^[0-9a-f-]{36}$/i.test(x.id)||!Number.isInteger(x.quantity)||x.quantity<1||x.quantity>20)||new Set(normalized.map(x=>x.id)).size!==normalized.length)return res.status(400).json({error:'Invalid product or quantity.'});
 try{
  const sql=neon(process.env.DATABASE_URL);
  const products=[];
  for(const item of normalized){
   const found=await sql`select id,product_name,supplier_name,supplier_price_npr,suggested_price_npr,stock_status from catalogue_products where id=${item.id} limit 1`;
   if(!found.length)return res.status(400).json({error:'One selected product is no longer available in the catalogue.'});
   if(found[0].suggested_price_npr===null)return res.status(409).json({error:'A selected product has no confirmed selling price. Please enquire first.'});
   products.push({...found[0],quantity:item.quantity});
  }
  const subtotal=products.reduce((sum,p)=>sum+Number(p.suggested_price_npr)*p.quantity,0);
  const orderId=randomUUID(),trackingToken=randomUUID();
  const queries=[sql`insert into sales_orders(id,tracking_token,customer_name,customer_phone,delivery_address,delivery_area,customer_note,subtotal_npr,total_npr,order_status,supplier_confirmation_status) values(${orderId},${trackingToken},${name},${phone},${address},${area||null},${note||null},${subtotal},${subtotal},'pending_supplier_confirmation','pending')`];
  for(const p of products)queries.push(sql`insert into sales_order_items(order_id,product_id,product_name_snapshot,supplier_name_snapshot,supplier_price_npr,sale_price_npr,quantity,line_total_npr) values(${orderId},${p.id},${p.product_name},${p.supplier_name},${p.supplier_price_npr},${p.suggested_price_npr},${p.quantity},${Number(p.suggested_price_npr)*p.quantity})`);
  await sql.transaction(queries);
  const created=await sql`select order_number from sales_orders where id=${orderId} limit 1`;
  return res.status(201).json({success:true,order_id:orderId,order_number:created[0]?.order_number,tracking_token:trackingToken,provisional_total_npr:subtotal,order_status:'pending_supplier_confirmation',message:'Order request received. We will confirm supplier stock, final price and delivery before accepting payment.'});
 }catch(e){console.error('orders_api_error',e);return res.status(500).json({error:'Unable to create order request.'});}
}
