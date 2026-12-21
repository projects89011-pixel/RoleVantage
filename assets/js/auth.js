import {get,put,hash} from './storage.js';
let role='student'; const $=id=>document.getElementById(id);
for(const r of ['admin','student']) $(r).onclick=()=>{role=r;for(const k of ['admin','student']) $(k).setAttribute('aria-pressed',String(k===r));$('role').textContent=r==='admin'?'Admin Login':'Student Login';$('message').textContent='';};
$('login').onsubmit=async e=>{e.preventDefault();try{const f=new FormData(e.target), email=f.get('email').trim().toLowerCase(), password=await hash(f.get('password')); let a=await get('accounts-v2');const seed=await fetch('data/accounts.json').then(r=>r.json());a=a||[];for(const x of seed.accounts){if(!a.some(y=>y.email===x.email))a.push(x)}await put('accounts-v2',a);if(!a.some(x=>x.email===email&&x.password===password&&x.role===role))throw Error('Invalid email or password.');sessionStorage.setItem('rv-session',JSON.stringify({email,role}));location.href=role==='admin'?'pages/admin.html':'pages/dashboard.html'}catch(err){$('message').textContent=err.message}};

$('student').setAttribute('aria-pressed','true');$('admin').setAttribute('aria-pressed','false');
