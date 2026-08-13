import {NextResponse} from 'next/server';
import * as XLSX from 'xlsx';
export const runtime='nodejs';
export async function POST(req){
 try{const fd=await req.formData();const f=fd.get('masterFile');if(!f)return NextResponse.json({error:'No workbook uploaded.'},{status:400});const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});const products=[];
 for(const s of wb.SheetNames){const rows=XLSX.utils.sheet_to_json(wb.Sheets[s],{defval:''});for(const r of rows){const id=String(r['Product ID']||'').trim();const price=Number(r['Master Price']);if(!id||!Number.isFinite(price))continue;if(String(r['Status']||'Current').toLowerCase()&&!['current','active'].includes(String(r['Status']||'Current').toLowerCase()))continue;products.push({id,brand:String(r.Brand||''),name:String(r['Product name']||''),type:String(r['Product type']||''),variant:String(r['Product variant']||''),thickness:String(r.Thickness||''),price,internalRate:Number(r['Internal rate (₹/m²)'])||null,unit:String(r['Rate unit']||''),displayUnit:String(r['Customer Display Unit']||''),rateType:String(r['Rate type']||''),gst:Number(r['GST %'])||null,gstTreatment:String(r['GST treatment']||''),notes:String(r.Notes||'')});}}
 return NextResponse.json({products});}catch(e){return NextResponse.json({error:e.message},{status:500})}}
