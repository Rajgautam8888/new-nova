const apps=[
 ['Settings','⚙️'],['Camera','📷'],['Photos','🌄'],['Browser','🌐'],['Maps','🗺️'],['YouTube','▶️'],['Music','🎵'],['Calculator','🧮'],['Calendar','📅'],['Phone','📞'],['Messages','💬'],['Files','📁'],['App Store','🛍️'],['Clock','⏱️'],['Notes','📝'],['Weather','🌤️']
];
const dockApps=['Phone','Browser','Music','Photos'];
const $=id=>document.getElementById(id);
function renderIcons(){ $('appGrid').innerHTML=apps.map(([n,i])=>icon(n,i)).join(''); $('dock').innerHTML=dockApps.map(n=>{let a=apps.find(x=>x[0]===n);return icon(n,a[1],true)}).join(''); }
function icon(n,i,d=false){return `<button class="appicon" onclick="openApp('${n}')"><span class="glyph">${i}</span>${d?'':`<span>${n}</span>`}</button>`}
function updateClock(){let d=new Date();$('clock').textContent=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});$('statusTime').textContent=$('clock').textContent;$('dateText').textContent=d.toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'});$('subDate').textContent=d.toLocaleDateString([], {year:'numeric',month:'long',day:'numeric'});}
setInterval(updateClock,1000);updateClock();renderIcons();
function openPanel(){$('controlPanel').classList.add('open');$('island').classList.add('active')}
function closePanel(){$('controlPanel').classList.remove('open');$('island').classList.remove('active')}
function toggleState(el){el.classList.toggle('selected');el.style.background=el.classList.contains('selected')?'#8fcaff55':'#ffffff20'}
function openApp(name){closePanel();$('appTitle').textContent=name;$('appContent').innerHTML=appMarkup(name);$('appView').classList.add('open');$('island').textContent=name;$('island').classList.add('active');}
function closeApp(){$('appView').classList.remove('open');$('island').textContent='NOVA';$('island').classList.remove('active')}
function appMarkup(n){
 if(n==='Settings')return `<div class="glasscard"><h3>Settings</h3><p class="muted">Personalize your NOVA experience.</p></div>
 ${settingRow('Wallpaper','Choose an image for your home screen','wallpaper')}
 ${settingRow('Appearance','Switch light and dark look','appearance')}
 ${settingRow('Security','Set a local demo PIN','security')}
 ${settingRow('Display','Text and screen preferences','display')}
 ${settingRow('About NOVA','Web-based phone interface','about')}`;
 if(n==='Camera')return `<div class="glasscard"><video id="cameraVideo" autoplay playsinline></video><button class="action" onclick="startCamera()">Start camera</button><button class="action" onclick="capturePhoto()">Capture</button><p class="muted" id="cameraMsg">Allow camera permission when asked. Requires HTTPS or localhost.</p><canvas id="captureCanvas" hidden></canvas></div>`;
 if(n==='Photos')return `<div class="glasscard"><h3>Recent photos</h3><div class="photoGrid" id="photoGrid"></div><p class="muted" id="photoMsg"></p></div>`;
 if(n==='Browser')return `<div class="glasscard"><h3>Web</h3><input class="field" id="webQuery" placeholder="Search or enter a website"><button class="action" onclick="browse()">Go</button></div>`;
 if(n==='Maps')return external('Open Google Maps','https://maps.google.com');
 if(n==='YouTube')return external('Open YouTube','https://youtube.com');
 if(n==='App Store')return `<div class="glasscard"><h3>App Library</h3><p class="muted">This web app cannot install Android APKs or Play Store apps. Add web apps to your browser or install supported PWAs.</p><button class="action" onclick="window.open('https://play.google.com/store','_blank')">Visit Google Play</button></div>`;
 if(n==='Phone')return `<div class="glasscard"><h3>Phone</h3><input class="field" id="phoneNum" placeholder="Phone number" inputmode="tel"><button class="action" onclick="location.href='tel:'+document.getElementById('phoneNum').value">Call using phone app</button><p class="muted">Your device asks its normal confirmation.</p></div>`;
 if(n==='Messages')return `<div class="glasscard"><h3>Messages</h3><input class="field" id="smsNum" placeholder="Phone number"><textarea class="field" id="smsText" placeholder="Message"></textarea><button class="action" onclick="location.href='sms:'+document.getElementById('smsNum').value+'?body='+encodeURIComponent(document.getElementById('smsText').value)">Open SMS app</button></div>`;
 if(n==='Calculator')return `<div class="glasscard"><input class="field" id="calcInput" placeholder="Example: (12+5)*2"><button class="action" onclick="calculate()">Calculate</button><p id="calcResult"></p></div>`;
 if(n==='Calendar')return `<div class="glasscard"><h3>Calendar</h3><input class="field" type="date"><p class="muted">Choose a date on your device.</p></div>`;
 if(n==='Music')return `<div class="glasscard"><h3>Music player</h3><input class="field" type="file" accept="audio/*" onchange="playAudio(event)"><audio id="audioPlayer" controls style="width:100%"></audio></div>`;
 if(n==='Clock')return `<div class="glasscard"><h3>Clock</h3><p>${new Date().toLocaleTimeString()}</p><p class="muted">Live time is shown on the home screen.</p></div>`;
 if(n==='Notes')return `<div class="glasscard"><h3>Notes</h3><textarea class="field" id="notes" rows="8" placeholder="Write a note..."></textarea><button class="action" onclick="localStorage.setItem('nova-notes',document.getElementById('notes').value);alert('Saved on this browser')">Save note</button></div>`;
 if(n==='Files')return `<div class="glasscard"><h3>Choose a file</h3><input class="field" type="file"></div>`;
 if(n==='Weather')return `<div class="glasscard"><h3>Weather</h3><p class="muted">Connect a weather service/API to show live forecasts. This starter does not invent weather data.</p></div>`;
 return `<div class="glasscard">${n}</div>`;
}
function settingRow(t,d,k){return `<button class="glasscard" style="width:100%;text-align:left" onclick="settingAction('${k}')"><b>${t}　›</b><p class="muted">${d}</p></button>`}
function settingAction(k){
 if(k==='wallpaper'){$('appContent').insertAdjacentHTML('beforeend',`<div class="glasscard"><input class="field" type="file" accept="image/*" onchange="setWallpaper(event)"><p class="muted">Image is stored locally in this browser.</p></div>`)}
 if(k==='appearance'){document.body.classList.toggle('lightMode');document.body.style.filter=document.body.classList.contains('lightMode')?'brightness(1.18)':'none'}
 if(k==='security'){$('appContent').insertAdjacentHTML('beforeend',`<div class="glasscard"><input class="field" id="demoPin" inputmode="numeric" maxlength="6" placeholder="Set demo PIN"><button class="action" onclick="localStorage.setItem('nova-demo-pin',document.getElementById('demoPin').value);alert('Demo PIN saved locally')">Save PIN</button><p class="muted">Demo convenience only; not secure device authentication or a real lock screen. Do not use a real password.</p></div>`)}
 if(k==='display')$('appContent').insertAdjacentHTML('beforeend',`<div class="glasscard">Text size <input type="range" min="85" max="120" value="100" oninput="document.body.style.fontSize=this.value+'%'"></div>`);
 if(k==='about')$('appContent').insertAdjacentHTML('beforeend',`<div class="glasscard">NOVA OS Web UI · Version 1.0<br><p class="muted">A browser-based interface, not an operating system.</p></div>`);
}
function external(label,url){return `<div class="glasscard"><h3>${label}</h3><button class="action" onclick="window.open('${url}','_blank','noopener')">Open</button></div>`}
function browse(){let q=$('webQuery').value.trim();if(q)window.open(/^https?:\/\//i.test(q)?q:'https://www.google.com/search?q='+encodeURIComponent(q),'_blank','noopener')}
function calculate(){try{let s=$('calcInput').value;if(!/^[0-9+\-*/().%\s]+$/.test(s))throw Error();let v=Function('"use strict";return ('+s+')')();$('calcResult').textContent=Number.isFinite(v)?v:'Invalid';}catch{$('calcResult').textContent='Invalid expression'}}
let cameraStream=null;
async function startCamera(){try{cameraStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});$('cameraVideo').srcObject=cameraStream;$('cameraMsg').textContent='Camera ready.'}catch(e){$('cameraMsg').textContent='Camera unavailable: allow permission and use HTTPS/localhost.'}}
function capturePhoto(){let v=$('cameraVideo'),c=$('captureCanvas');if(!v.videoWidth){$('cameraMsg').textContent='Start camera first.';return}c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);let data=c.toDataURL('image/jpeg',.85);let arr=JSON.parse(localStorage.getItem('nova-photos')||'[]');arr.unshift(data);localStorage.setItem('nova-photos',JSON.stringify(arr.slice(0,20)));$('cameraMsg').textContent='Photo saved in this browser. Open Photos.'}
function loadPhotos(){let arr=JSON.parse(localStorage.getItem('nova-photos')||'[]');$('photoGrid').innerHTML=arr.map((p,i)=>`<img src="${p}" alt="Saved photo ${i+1}">`).join('');$('photoMsg').textContent=arr.length?`${arr.length} saved photo(s)`:'No photos yet.'}
const originalOpenApp=openApp;openApp=function(n){originalOpenApp(n);if(n==='Photos')loadPhotos();if(n==='Notes')setTimeout(()=>{let e=$('notes');if(e)e.value=localStorage.getItem('nova-notes')||''},0)};
function setWallpaper(e){let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{document.body.style.backgroundImage=`url("${r.result}")`;try{localStorage.setItem('nova-wallpaper',r.result)}catch{alert('Image too large for browser storage; choose a smaller image')}};r.readAsDataURL(f)}
function playAudio(e){let f=e.target.files[0];if(f)$('audioPlayer').src=URL.createObjectURL(f)}
let savedWall=localStorage.getItem('nova-wallpaper');if(savedWall)document.body.style.backgroundImage=`url("${savedWall}")`;
if('serviceWorker' in navigator && location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
