import fs from 'node:fs';
const q=JSON.parse(fs.readFileSync('server/book-bank/topic-03.json')).questions;
let n=0,bad=0;const un=[];
const val=(s)=>Number(String(s).replace(/[^\d−-]/g,'').replace('−','-'));
const pieVals=f=>[...f.matchAll(/font-size='15' fill='#172554'>([^:]+): (\?|\d+)%?/g)].map(m=>[m[1],m[2]=='?'?null:+m[2]]);
const barVals=f=>{const v=[...f.matchAll(/font-size='14' fill='#172554'>(\d+)</g)].map(m=>+m[1]);const c=[...f.matchAll(/font-size='13' fill='#1E3A5F'>([^<]+)</g)].map(m=>m[1]);return c.map((k,i)=>[k,v[i]])};
const P=s=>+s.replace(/ /g,'');
for(const x of q){let m,r=null;const t=x.text,f=x.figure||'';
 if(m=t.match(/^Найдите (\d+)% от числа (\d+)/))r=m[1]*m[2]/100;
 else if(m=t.match(/^(\d+)% некоторого числа равны (\d+)/))r=m[2]*100/m[1];
 else if(m=t.match(/^Сколько процентов число (\d+) составляет от числа (\d+)/))r=m[1]/m[2]*100;
 else if(m=t.match(/^Число (\d+) (увеличили|уменьшили) на (\d+)%/))r=m[1]*(100+(m[2]=='увеличили'?1:-1)*m[3])/100;
 else if(m=t.match(/стоила ([\d ]+) тг. На неё объявили скидку (\d+)%/))r=P(m[1])*(100-m[2])/100;
 else if(m=t.match(/После скидки (\d+)% товар стал стоить ([\d ]+) тг/))r=P(m[2])*100/(100-m[1]);
 else if(m=t.match(/Цена товара ([\d ]+) тг. Сначала её повысили на (\d+)%, а потом снизили на (\d+)%/))r=P(m[1])*(100+ +m[2])/100*(100-m[3])/100;
 else if(m=t.match(/В классе (\d+) учеников, (\d+)% из них девочки/))r=m[1]-m[1]*m[2]/100;
 else if(m=t.match(/^Вклад ([\d ]+) тг положили на (\d+) \S+ под (\d+)%/))r=P(m[1])+P(m[1])*m[3]*m[2]/100;
 else if(m=t.match(/Один товар стоит (\d+) тг, другой (\d+) тг. На сколько процентов первый дороже/))r=(m[1]-m[2])/m[2]*100;
 else if(m=t.match(/Книга стоила (\d+) тг, а теперь стоит (\d+) тг/))r=(m[1]-m[2])/m[1]*100;
 else if(m=t.match(/Всего опросили (\d+) .* вариант «([^»]+)»/)){const d=Object.fromEntries(pieVals(f));r=m[1]*d[m[2]]/100}
 else if(m=t.match(/секторов \(«([^»]+)»\) подписан знаком/)){const pv=pieVals(f);const hidden=pv.find(z=>z[1]===null);if(!hidden||hidden[0]!==m[1]){bad++;console.log('LABEL MISMATCH',x.id)}r=100-pv.filter(z=>z[1]!==null).reduce((s,z)=>s+z[1],0)}
 else if(m=t.match(/опросили (\d+) человек. На сколько человек больше выбрали «([^»]+)», чем «([^»]+)»/)){const d=Object.fromEntries(pieVals(f));r=m[1]*(d[m[2]]-d[m[3]])/100}
 else if(m=t.match(/столбец «([^»]+)» выше столбца «([^»]+)»/)){const d=Object.fromEntries(barVals(f));r=(d[m[1]]-d[m[2]])/d[m[2]]*100}
 else if(m=t.match(/столбец «([^»]+)» ниже столбца «([^»]+)»/)){const d=Object.fromEntries(barVals(f));r=(d[m[2]]-d[m[1]])/d[m[2]]*100}
 else if(m=t.match(/выросли продажи в «([^»]+)» по сравнению с «([^»]+)»/)){const d=Object.fromEntries(barVals(f));r=(d[m[1]]-d[m[2]])/d[m[2]]*100}
 else if(m=t.match(/столбец «([^»]+)»\.$/)){const a=barVals(f);r=Object.fromEntries(a)[m[1]]/a.reduce((s,z)=>s+z[1],0)*100}
 if(r===null){un.push(x.id+' '+t);continue}
 n++;if(Math.abs(val(x.answer)-r)>1e-9){bad++;console.log('BAD',x.id,t,x.answer,r)}
 // answer must appear exactly once among options, wrong not equal numerically
 const o=[x.answer,...x.wrong].map(val);if(new Set(o).size!==5){bad++;console.log('DUP',x.id)}
}
console.log('verified',n,'bad',bad,'unparsed',un);
