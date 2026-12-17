// [назва, ціна, 1 = орієнтовна ціна для демо, опис, мотив вишивки, фото]
// Ціни салатів: обкладинка актуального «Меню» в Instagram @star_dvir, 17.12.2026. Решта цін орієнтовні.
window.MENU=[
["Фірмове",[["Стародвірський борщ",160,1,"З копченою грушею, вишнею та власною приправою. Подаємо з пампушкою, салом, часником і сметаною","borsch","borsch.jpg"],["Часникова пампушка",25,1,"Можна додатково, і не тільки до борщу","bun"]]],
["Вареники",[["Вареники з м’ясом",150,1,"Варені або смажені, як маленькі чебуреки","var","varenyky.jpg"],["Вареники з картоплею, сиром і білими грибами",140,1,"З пудрою білих грибів","var"],["Вареники з маком",130,1,"","var"],["Вареники з халвою",140,1,"","var"],["Вареники з горіхами",140,1,"","var"]]],
["Салати",[["Шляхетний",270,0,"","leaf"],["Козацький",210,0,"","leaf"],["Цезар по-стародвірськи",220,0,"","leaf"],["Цезар з куркою",220,0,"Курка, перепелине яйце, помідор, соус, сир","leaf"],["Цезар з креветками або лососем",290,0,"Креветки або лосось, перепелине яйце, помідор, соус, сир","leaf"],["Сільський овочевий",90,0,"Капуста з огірком або помідор, огірок, солодкий перець і цибуля","leaf"]]],
["Основні страви",[["Деруни з грибами",150,1,"","pan"],["Пательня з ананасом",240,1,"Подаємо гарячою, просто на дошці","pan","pan.jpg"],["Піца з лимоном і салатом",280,1,"","pizza","pizza.jpg"]]],
["До молока",[["Пиріжок з маком",40,1,"","poppy"],["Горнятко меду",40,1,"","pot"],["Склянка холодного молока",35,1,"","cup"]]]];

window.ITEMS=MENU.flatMap(g=>g[1]);
window.SD={
 now(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Kyiv',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:p.year+'-'+p.month+'-'+p.day,m:+p.hour*60+ +p.minute}},
 days(n){const[y,m,d]=SD.now().d.split('-').map(Number);return Array.from({length:n},(_,i)=>{const t=new Date(Date.UTC(y,m-1,d+i));const f=o=>t.toLocaleDateString('uk-UA',{timeZone:'UTC',...o});return{id:t.toISOString().slice(0,10),label:i==0?'Сьогодні':i==1?'Завтра':f({weekday:'short',day:'numeric',month:'short'}).replace('.',''),full:f({day:'numeric',month:'long'})}})},
 // час кожні 30 хв, 10:00–21:30; на сьогодні не раніше ніж за годину
 slots(day){const n=SD.now(),o=[];for(let t=600;t<=1290;t+=30)if(day!==n.d||t>=n.m+60)o.push(SD.hm(t));return o},
 hm:t=>String(t/60|0).padStart(2,'0')+':'+String(t%60).padStart(2,'0'),
 uah:n=>n.toLocaleString('uk-UA')+' ₴',
 price:i=>(i[2]?'≈ ':'')+SD.uah(i[1]),
 phone(v){const d=v.replace(/\D/g,'');return /^(38)?0\d{9}$/.test(d)?d.slice(-10):null},
 plural:(n,a,b,c)=>n%10==1&&n%100!=11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c,
 sum(c){let s=0,a=false;for(const k in c){s+=ITEMS[k][1]*c[k];a=a||!!ITEMS[k][2]}return{s,txt:(a?'≈ ':'')+SD.uah(s)}},
 code:()=>'СД-'+(1000+Math.random()*9000|0)
};
