const currencies=['ARS','CLP','BRL','USD'];
function cents(text){
 if(typeof text!=='string'||!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(text))return null;
 const [whole,fraction='']=text.replace(/\./g,'').split(',');return BigInt(whole)*100n+BigInt(fraction.padEnd(2,'0'));
}
export function calculateTotals(items){
 const originals=new Map();let converted=0n,count=0,missing=0,estimates=0,invalid=0;
 for(const item of items){
  if(item.deleted)continue;count++;
  const amount=currencies.includes(item.currency)?cents(item.amount):null;
  if(amount!==null)originals.set(item.currency,(originals.get(item.currency)||0n)+amount);else invalid++;
  if(item.currency==='BRL'&&amount!==null){converted+=amount;continue}
  const total=item.conversion?.total;
  if(typeof total==='number'&&Number.isFinite(total)&&total>=0&&total<=1e15){converted+=BigInt(total.toFixed(2).replace('.',''));if(item.conversion.mode==='current')estimates++}
  else missing++;
 }
 return {originals,converted,count,missing,estimates,invalid};
}
export function formatCents(value){return (value/100n).toLocaleString('pt-BR')+','+(value%100n).toString().padStart(2,'0')}
export function renderTotals(target,items){
 const totals=calculateTotals(items);target.replaceChildren();
 const cell=(label,text)=>{const box=document.createElement('div'),caption=document.createElement('span'),value=document.createElement('strong');box.className='totals-cell';caption.textContent=label;value.textContent=text;box.append(caption,value);return box};
 const original=currencies.filter(c=>totals.originals.has(c)).map(c=>(c==='BRL'?'R$':c)+' '+formatCents(totals.originals.get(c))).join(' · ');
 const note=document.createElement('p');note.className='totals-note';note.textContent='Totais dos itens exibidos · '+totals.count+' lançamento(s) ativo(s)'+(totals.missing?' · '+totals.missing+' sem conversão':'')+(totals.estimates?' · '+totals.estimates+' com cotação atual':'')+(totals.invalid?' · '+totals.invalid+' valor(es) original(is) incompleto(s)':'')+(totals.originals.size>1?' · Valores originais separados por moeda.':'')+(totals.missing?' · Total em reais parcial.':'');
 target.append(cell('Total lançado por moeda',original||'—'),cell(totals.missing?'Total em reais (parcial)':'Total em reais',(totals.estimates?'≈ ':'')+'R$ '+formatCents(totals.converted)),note);
}
