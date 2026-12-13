(function(){var d=document;function ls(k,v){try{if(arguments.length===1)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return null;}function keep(e,k){var s=ls(k);if(s)e.value=s;e.addEventListener('input',function(){ls(k,e.value||null);});}function el(t,c,x){var e=d.createElement(t);e.className=c||'';if(x)e.textContent=x;return e;}function toast(m){d.getElementById('toast').textContent=m;}function copyText(t){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(function(){return true},function(){return false});return Promise.resolve(false);}function copied(ok){if(ok)toast('Copied. Paste it into your AI.');else{var range=d.createRange();range.selectNodeContents(d.getElementById('out'));var selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);toast('Prompt selected. Use your device’s Copy command.');}}window.CB={ls:ls,keep:keep,el:el,toast:toast,copyText:copyText,copied:copied};})();
(function(){var C=window.CB,d=document,F=['goal','ctx','shape','tone','never'],out=d.getElementById('out'),rules=d.getElementById('rules'),RK='cb-build-rules';
function v(i){return d.getElementById(i).value.trim()}
function getRules(){return Array.prototype.map.call(rules.querySelectorAll('.rule'),function(r){var a=r.querySelectorAll('input');return[a[0].value.trim(),a[1].value.trim()]})}
function saveRules(){C.ls(RK,JSON.stringify(getRules()))}
function addRule(a,b){var r=C.el('div','rule'),n=rules.children.length+1;
 r.innerHTML='<label>If <input type="text" aria-label="If, rule '+n+'" placeholder="this happens"></label><label>then <input type="text" aria-label="Then, rule '+n+'" placeholder="do this"></label>';
 var x=C.el('button','btn ghost sm','Remove');x.type='button';x.addEventListener('click',function(){r.remove();saveRules();draw()});r.appendChild(x);
 var ins=r.querySelectorAll('input');ins[0].value=a||'';ins[1].value=b||'';Array.prototype.forEach.call(ins,function(i){i.addEventListener('input',function(){saveRules();draw()})});rules.appendChild(r)}
function text(){var g=v('goal');if(!g)return '';var t='I need your help with this: '+g+(/[.!?]$/.test(g)?'':'.')+'\n\nBefore you start, ask me up to 3 short questions if anything important is missing. If nothing is missing, start right away.';
 if(v('ctx'))t+='\n\nWhat you should know:\n'+v('ctx');
 t+='\n\nWhat I want back:\n'+(v('shape')||'A clear, finished result I can use as it is.');
 if(v('tone'))t+='\n\nTone: '+v('tone');
 t+='\n\nRules:\n- If you are not sure about a fact, say so instead of guessing.\n- Keep to what I asked. If you think something else would help, mention it at the end in one line.';
 if(v('never'))t+='\n- Never: '+v('never');
 var rs=getRules().filter(function(r){return r[0]&&r[1]});if(rs.length)t+='\n\nFollow these exactly:\n'+rs.map(function(r){return '- If '+r[0]+', then '+r[1]+'.'}).join('\n');
 t+='\n\nWhen you finish, check your answer against everything above and fix anything that does not match.';return t}
function draw(){var t=text();out.textContent=t||'Start with the first box: what do you want the AI to do?'}
F.forEach(function(i){var ta=d.getElementById(i);C.keep(ta,'cb-build-'+i);ta.addEventListener('input',draw)});
var saved=[];try{var parsed=JSON.parse(C.ls(RK)||'[]');if(Array.isArray(parsed)) saved=parsed.filter(function(r){return Array.isArray(r)&&typeof r[0]==='string'&&typeof r[1]==='string'});}catch(e){}saved.forEach(function(r){addRule(r[0],r[1])});
d.getElementById('addrule').addEventListener('click',function(){addRule();rules.lastChild.querySelector('input').focus()});
d.getElementById('clearb').addEventListener('click',function(){F.forEach(function(i){d.getElementById(i).value='';C.ls('cb-build-'+i,null)});rules.textContent='';C.ls(RK,null);draw();C.toast('Cleared.')});
d.getElementById('copyb').addEventListener('click',function(){var t=text();if(!t){C.toast('Say what you want the AI to do first.');return}C.copyText(t).then(C.copied)});
draw()})();