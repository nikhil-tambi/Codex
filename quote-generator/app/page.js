'use client';
import {useState} from 'react';

export default function Home(){
 const [master,setMaster]=useState(null),[file,setFile]=useState(null),[text,setText]=useState(''),[instruction,setInstruction]=useState(''),[customer,setCustomer]=useState(''),[project,setProject]=useState(''),[items,setItems]=useState([]),[busy,setBusy]=useState(false),[msg,setMsg]=useState('');
 async function build(){
  if(!file && !text.trim()) return setMsg('Add a requirement first.');
  if(!master) return setMsg('Load Pricing Master Final-02 first.');
  setBusy(true);setMsg('Reading requirement and matching products…');
  const fd=new FormData(); if(file) fd.append('file',file); fd.append('text',text); fd.append('master',JSON.stringify(master));
  try{const r=await fetch('/api/extract',{method:'POST',body:fd});const j=await r.json();if(!r.ok)throw Error(j.error);setItems(j.items||[]);setMsg('Review the matches below.');}catch(e){setMsg(e.message)}finally{setBusy(false)}
 }
 function loadMaster(e){const f=e.target.files?.[0];if(!f)return;setBusy(true);const fd=new FormData();fd.append('masterFile',f);fetch('/api/master',{method:'POST',body:fd}).then(r=>r.json()).then(j=>{if(j.error)throw Error(j.error);setMaster(j.products);setMsg(`${j.products.length} active master prices loaded.`)}).catch(e=>setMsg(e.message)).finally(()=>setBusy(false))}
 async function quote(){
  if(!instruction.trim())return setMsg('Enter the pricing instruction for this quote.');
  setBusy(true);setMsg('Calculating…');
  try{const r=await fetch('/api/quote',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({customer,project,instruction,items,master})});const j=await r.json();if(!r.ok)throw Error(j.error);setItems(j.items);setMsg('Quote calculated. Review it before sending.')}catch(e){setMsg(e.message)}finally{setBusy(false)}
 }
 return <main><header><div><div className="eyebrow">TAMBI TIMBERS</div><h1>Quote Generator</h1><p>Turn a requirement into a customer-ready quote.</p></div><div className="status">{master?`Final-02 · ${master.length} prices`: 'Pricing Master not loaded'}</div></header>
 <section className="grid">
  <div className="card"><h2>1. Requirement</h2><label>Customer<input value={customer} onChange={e=>setCustomer(e.target.value)} placeholder="Customer name"/></label><label>Project<input value={project} onChange={e=>setProject(e.target.value)} placeholder="Project / site"/></label><label>Upload requirement<input type="file" accept=".pdf,.xlsx,.xls,.csv,.txt,.md" onChange={e=>setFile(e.target.files?.[0]||null)}/></label><label>Or paste it<textarea value={text} onChange={e=>setText(e.target.value)} placeholder="Paste WhatsApp text, BOQ, supplier quote…"/></label></div>
  <div className="card"><h2>2. Pricing Master</h2><p>Load the current Final-02 workbook. It is read-only here.</p><input type="file" accept=".xlsx" onChange={loadMaster}/><hr/><h2>3. This quote only</h2><label>Pricing instruction<textarea value={instruction} onChange={e=>setInstruction(e.target.value)} placeholder={'Greenply — 10% markup\nSainik 710 — 7% discount\nFlush doors — keep as is'}/></label><button onClick={build} disabled={busy}>Extract & Match</button></div>
 </section>
 {msg&&<div className="message">{msg}</div>}
 {items.length>0&&<section className="card review"><div className="reviewHead"><h2>Review</h2><button onClick={quote} disabled={busy}>Calculate Quote</button></div><table><thead><tr><th>Requirement</th><th>Matched product</th><th>Qty</th><th>Master rate</th><th>Status</th></tr></thead><tbody>{items.map((x,i)=><tr key={i}><td>{x.source_text}</td><td>{x.product_label||'—'}</td><td>{x.quantity??'—'}</td><td>{x.master_price!=null?`₹${Number(x.master_price).toLocaleString('en-IN',{maximumFractionDigits:2})}`:'—'}</td><td><span className={x.status==='matched'?'ok':'warn'}>{x.status}</span></td></tr>)}</tbody></table></section>}
 {items.some(x=>x.amount!=null)&&<section className="card"><h2>Customer Quote Preview</h2><table><thead><tr><th>Product</th><th>Specification</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>{items.filter(x=>x.amount!=null).map((x,i)=><tr key={i}><td>{x.product_label}</td><td>{x.specification||''}</td><td>{x.quantity}</td><td>₹{Number(x.rate).toLocaleString('en-IN',{maximumFractionDigits:2})}</td><td>₹{Number(x.amount).toLocaleString('en-IN',{maximumFractionDigits:2})}</td></tr>)}</tbody></table><div className="total">Total ₹{items.reduce((s,x)=>s+(Number(x.amount)||0),0).toLocaleString('en-IN',{maximumFractionDigits:2})}</div></section>}
 </main>
}
