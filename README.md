<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>BAIXADARJ | WL STAFF</title>
<style>
:root{--red:#d71920;--bg:#090909;--line:#343434}*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at top,#390b0d 0,#100809 43%,#080808 80%);color:#f5f5f5;font-family:Arial,Helvetica,sans-serif;min-height:100vh}
header{padding:22px max(5%,calc((100% - 1100px)/2));display:flex;justify-content:space-between;align-items:center;background:#080808ed;border-bottom:1px solid #542024}
.brand{font-size:25px;font-weight:1000;letter-spacing:3px}.brand span,h1 span{color:var(--red)}.tag{font-size:11px;letter-spacing:2px;color:#ccc;border:1px solid #5b2426;padding:9px 12px}
main{max-width:1050px;margin:42px auto;padding:0 22px}.hero{text-align:center;margin-bottom:30px}
.eyebrow{font-size:12px;color:#ff6469;font-weight:bold;letter-spacing:4px}h1{font-size:clamp(40px,7vw,68px);margin:12px 0 8px;letter-spacing:2px}
.subtitle{color:#bbb;line-height:1.6;max-width:680px;margin:auto}.layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:20px;align-items:start}
aside,.form-card{background:linear-gradient(145deg,#191919,#101010);border:1px solid var(--line);border-radius:12px}
aside{padding:22px;position:sticky;top:15px}aside h2{font-size:14px;letter-spacing:2px;color:#ff6469;margin:0 0 18px}
.step{display:flex;gap:11px;margin:17px 0;color:#ccc;font-size:13px;line-height:1.45}.num{width:25px;height:25px;flex:none;border:1px solid #852d32;color:#ff686e;border-radius:50%;display:grid;place-items:center;font-weight:bold}
.note{border-top:1px solid var(--line);padding-top:15px;margin-top:22px;color:#999;font-size:12px;line-height:1.6}
.form-card{padding:28px}.section-title{font-size:18px;margin:0 0 5px}.section-desc{font-size:12px;color:#999;margin:0 0 22px}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:15px;margin-bottom:22px}label{display:block;font-size:12px;color:#ddd;font-weight:bold;margin-bottom:8px}
input,textarea{width:100%;background:#090909;border:1px solid #3a3a3a;border-radius:7px;color:#fff;padding:13px;font:14px Arial;outline:none}
input:focus,textarea:focus{border-color:var(--red);box-shadow:0 0 0 2px #d7192022}.question{padding:16px 0;border-top:1px solid #2b2b2b}
.question label{font-size:14px;line-height:1.5;margin-bottom:10px}.question textarea{min-height:86px;resize:vertical}
button{border:0;border-radius:7px;background:var(--red);color:#fff;padding:15px 20px;font-size:13px;font-weight:900;letter-spacing:1px;cursor:pointer}
button:hover{background:#f02a32}button:disabled{opacity:.6;cursor:wait}.submit{width:100%;margin-top:20px}
#status{display:none;margin-top:16px;padding:13px;border-radius:7px;font-size:13px;line-height:1.5}
#status.ok{display:block;background:#102417;border:1px solid #28633b;color:#b9f2c8}#status.err{display:block;background:#2a1011;border:1px solid #7d292d;color:#ffc3c5}
footer{text-align:center;padding:30px 15px;color:#777;font-size:11px;letter-spacing:2px}
@media(max-width:760px){header{padding:18px 5%}.tag{display:none}main{margin:27px auto;padding:0 14px}.layout{grid-template-columns:1fr}aside{position:static}.form-card{padding:20px 16px}.fields{grid-template-columns:1fr}h1{font-size:46px}}
</style>
</head>
<body>
<header><div class="brand">BAIXA<span>DARJ</span></div><div class="tag">PROCESSO SELETIVO • EQUIPE STAFF</div></header>
<main>
<section class="hero"><div class="eyebrow">RECRUTAMENTO OFICIAL</div><h1>WL <span>STAFF</span></h1>
<p class="subtitle">Faça parte da equipe da BAIXADARJ. Responda com atenção e demonstre responsabilidade, respeito e compromisso com a cidade.</p></section>
<div class="layout">
<aside><h2>COMO PARTICIPAR</h2>
<div class="step"><div class="num">1</div><div>Preencha seu nome e sua idade.</div></div>
<div class="step"><div class="num">2</div><div>Responda às 10 perguntas com suas próprias palavras.</div></div>
<div class="step"><div class="num">3</div><div>Clique em enviar. Sua inscrição será encaminhada ao Discord da equipe.</div></div>
<div class="note">Envie apenas uma inscrição por vez. Não coloque senhas ou dados pessoais nas respostas.</div></aside>
<section class="form-card">
<h2 class="section-title">FORMULÁRIO DE INSCRIÇÃO</h2><p class="section-desc">Todos os campos são obrigatórios.</p>
<form id="wlForm">
<div class="fields">
<div><label for="nome">NOME / NICK</label><input id="nome" required maxlength="60" placeholder="Digite seu nome ou nick"></div>
<div><label for="idade">IDADE</label><input id="idade" required type="number" min="13" max="99" placeholder="Sua idade"></div>
</div>
<div id="questions"></div>
<button class="submit" id="sendBtn" type="submit">ENVIAR WL STAFF</button>
<div id="status" role="status" aria-live="polite"></div>
</form></section></div></main>
<footer>BAIXADARJ • RESPEITO • RESPONSABILIDADE • COMPROMISSO</footer>
<script>
const perguntas=[
"Por que você deseja fazer parte da equipe STAFF da BAIXADARJ?",
"O que significa ser um STAFF dentro de uma cidade de RP?",
"Se um jogador abrir um ticket reclamando de outro jogador, como você deve agir?",
"Se um amigo seu cometer uma infração dentro da cidade, você aplicaria a punição normalmente? Explique.",
"O que você faria se presenciasse outro STAFF abusando dos poderes?",
"Se dois jogadores começarem uma discussão no chat, como você resolveria essa situação?",
"O que é abuso de comando e por que um STAFF não deve fazer isso?",
"Se você estiver em atendimento e um jogador começar a te desrespeitar, como reagiria?",
"Como você organiza seu tempo para cumprir suas responsabilidades como STAFF?",
"Por que devemos escolher você para fazer parte da equipe STAFF da BAIXADARJ?"
];
const questions=document.getElementById("questions");
perguntas.forEach((q,i)=>{const d=document.createElement("div");d.className="question";const l=document.createElement("label");l.htmlFor="a"+i;l.textContent=(i+1)+". "+q;const t=document.createElement("textarea");t.id="a"+i;t.required=true;t.maxLength=500;t.placeholder="Digite sua resposta...";d.append(l,t);questions.appendChild(d)});
const form=document.getElementById("wlForm"),btn=document.getElementById("sendBtn"),statusBox=document.getElementById("status");
form.addEventListener("submit",async e=>{
 e.preventDefault();btn.disabled=true;btn.textContent="ENVIANDO...";statusBox.className="";statusBox.style.display="none";
 const data={nome:document.getElementById("nome").value.trim(),idade:document.getElementById("idade").value,respostas:perguntas.map((_,i)=>document.getElementById("a"+i).value.trim())};
 try{
  const res=await fetch("/.netlify/functions/submit-wl",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
  const result=await res.json();if(!res.ok)throw new Error(result.error||"Não foi possível enviar agora.");
  statusBox.textContent="WL enviada com sucesso! A equipe da BAIXADARJ recebeu sua inscrição pelo Discord.";
  statusBox.className="ok";statusBox.style.display="block";form.reset();
 }catch(err){statusBox.textContent=err.message||"Erro ao enviar. Tente novamente mais tarde.";statusBox.className="err";statusBox.style.display="block";}
 finally{btn.disabled=false;btn.textContent="ENVIAR WL STAFF";}
});
</script>
</body></html>
