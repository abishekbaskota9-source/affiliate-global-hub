import {neon} from '@neondatabase/serverless';
export default async function handler(req,res){
 if(req.method!=='GET')return res.status(405).send('Method not allowed');
 if(!process.env.DATABASE_URL)return res.status(503).send('Database not configured');
 const id=String(req.query?.id||'');if(!/^[0-9a-f-]{36}$/i.test(id))return res.status(400).send('Invalid offer');
 try{const sql=neon(process.env.DATABASE_URL);const rows=await sql`select id,destination_url from offers where id=${id} and status='verified' and (expires_at is null or expires_at>now()) limit 1`;
 if(!rows.length)return res.status(404).send('Offer unavailable');const dest=new URL(rows[0].destination_url);if(!['http:','https:'].includes(dest.protocol))return res.status(400).send('Invalid destination');
 await sql`insert into click_events(offer_id,referrer) values(${id},${String(req.headers.referer||'').slice(0,1000)})`;return res.redirect(302,dest.toString());}
 catch(e){console.error('click_api_error',e);return res.status(500).send('Unable to process offer click');}
}