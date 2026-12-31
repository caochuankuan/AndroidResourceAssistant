(()=>{var oe={dev:"#5ee08a",network:"#4cc9f0",image:"#ff8fa3",system:"#ffc24b",discovery:"#9d4edd",game:"#ff5a3c"},_=["..X.....X..","...X...X...","..XXXXXXX..",".XX.XXX.XX.","XXXXXXXXXXX","X.XXXXXXX.X","X.X.....X.X","...XX.XX..."],U=(y,d,o)=>Math.min(o,Math.max(d,y));function le(y,d){d=d||{};let o=(d.categories||[]).slice(),l=0,h=!0,w=!1,X=0,k=0,E=0,c=null,p=null,v={sound:!1,glow:1,quality:"high",reducedMotion:!1},a=document.createElement("div");a.className="yj-ac-root",a.innerHTML=`
    <div class="yj-ac-hall"></div>
    <div class="yj-ac-floor"></div>
    <div class="yj-ac-stage">
      <div class="yj-ac-cabinet">
        <div class="yj-ac-marquee">
          <div class="yj-ac-marquee-sub">6 GAMES IN 1</div>
          <div class="yj-ac-marquee-title">YUJIAN ARCADE</div>
        </div>
        <div class="yj-ac-body">
          <div class="yj-ac-bezel">
            <div class="yj-ac-screen">
              <div class="yj-ac-screen-inner">
                <div class="yj-ac-menu">
                  <div class="yj-ac-menu-title">SELECT CATEGORY</div>
                  <div class="yj-ac-rows"></div>
                  <div class="yj-ac-hint">USE JOYSTICK TO SELECT \xB7 PRESS START TO PLAY</div>
                </div>
                <div class="yj-ac-preview">
                  <div class="yj-ac-credit">CREDIT 00</div>
                  <div class="yj-ac-canvas-wrap"><canvas width="160" height="120"></canvas></div>
                  <div class="yj-ac-best">BEST <b>000000</b></div>
                  <div class="yj-ac-tools"></div>
                </div>
              </div>
              <div class="yj-ac-scanlines"></div>
              <div class="yj-ac-glass"></div>
            </div>
          </div>
          <div class="yj-ac-panel">
            <div class="yj-ac-joystick">
              <div class="yj-ac-stick-base"></div>
              <div class="yj-ac-stick"><div class="yj-ac-ball"></div></div>
            </div>
            <div class="yj-ac-deck">
              <div class="yj-ac-coin">
                <div class="yj-ac-coin-slot"></div>
                <span>COIN</span>
              </div>
              <button class="yj-ac-start" type="button">START</button>
              <button class="yj-ac-btn is-yellow" type="button" data-act="prev"><span class="yj-ac-btn-label">B</span></button>
              <button class="yj-ac-btn is-blue" type="button" data-act="next"><span class="yj-ac-btn-label">C</span></button>
              <button class="yj-ac-btn is-red" type="button" data-act="confirm"><span class="yj-ac-btn-label">A</span></button>
            </div>
          </div>
        </div>
        <div class="yj-ac-base"></div>
      </div>
    </div>`,y.appendChild(a);let T=a.querySelector(".yj-ac-rows"),M=a.querySelector(".yj-ac-tools"),z=a.querySelector(".yj-ac-best b"),A=a.querySelector("canvas"),F=a.querySelector(".yj-ac-stick"),x=a.querySelector(".yj-ac-cabinet"),f=A.getContext("2d");function V(){if(!c){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;c=new e,p=c.createGain(),p.gain.value=.15,p.connect(c.destination)}c.state==="suspended"&&c.resume().catch(()=>{})}function b(e,t,n,i){if(!v.sound||!c||!p)return;let u=c.createOscillator(),m=c.createGain();u.type=n||"square",u.frequency.value=e,m.gain.setValueAtTime(i||.5,c.currentTime),m.gain.exponentialRampToValueAtTime(.001,c.currentTime+t),u.connect(m),m.connect(p),u.start(),u.stop(c.currentTime+t)}let $=()=>b(440,.06,"square",.4),B=()=>{b(660,.07,"square",.5),setTimeout(()=>b(880,.12,"square",.5),80)},R=()=>{b(980,.05,"square",.4),setTimeout(()=>b(1320,.12,"square",.4),60)};function J(){T.innerHTML="",o.forEach((e,t)=>{let n=document.createElement("div");n.className="yj-ac-row",n.dataset.index=String(t),n.innerHTML=`
        <span class="yj-ac-row-arrow">\u25B6</span>
        <span class="yj-ac-row-name"></span>
        <span class="yj-ac-row-meta"></span>`,n.querySelector(".yj-ac-row-name").textContent=e.name,n.querySelector(".yj-ac-row-meta").textContent=String(e.count||0).padStart(2,"0"),n.addEventListener("click",()=>{g(t,!0)}),n.addEventListener("dblclick",()=>S()),n.addEventListener("mouseenter",i=>{d.onHover&&d.onHover({label:e.name,sub:`${e.count||0} tools`,x:i.clientX,y:i.clientY})}),n.addEventListener("mouseleave",()=>{d.onHover&&d.onHover(null)}),T.appendChild(n)}),H()}function H(){Array.prototype.forEach.call(T.children,(e,t)=>{e.classList.toggle("is-active",t===l)})}function N(){let e=o[l];M.innerHTML="";let t=e&&e.tools||[];t.slice(0,4).forEach(n=>{let i=document.createElement("a");i.className="yj-ac-tool",i.href=n.href||"#",i.textContent="\u203A "+n.title,i.title=n.desc||"",M.appendChild(i)}),z.textContent=String(e?e.count||t.length:0).padStart(6,"0")}function g(e,t){if(!o.length)return;let n=(e%o.length+o.length)%o.length;E=n>l?1:n<l?-1:E,l=n,H(),N(),F.style.transform=`translateX(-50%) rotate(${E*10}deg)`,t&&$()}function S(){let e=o[l];e&&(B(),d.onSelectCategory&&d.onSelectCategory(e.id))}let s={snake:[{x:4,y:6},{x:3,y:6},{x:2,y:6}],dir:{x:1,y:0},food:{x:11,y:4},last:0};function K(e){if(e-s.last>160){s.last=e;let r={x:s.snake[0].x+s.dir.x,y:s.snake[0].y+s.dir.y};r.x<0||r.x>=16||r.y<0||r.y>=12?(s.snake=[{x:4,y:6},{x:3,y:6},{x:2,y:6}],s.dir={x:1,y:0}):(s.snake.unshift(r),r.x===s.food.x&&r.y===s.food.y?s.food={x:Math.floor(Math.random()*16),y:Math.floor(Math.random()*12)}:s.snake.pop())}f.clearRect(0,0,160,120),s.snake.forEach((r,q)=>{f.fillStyle=q===0?"#5ee08a":"#2f9e5c",f.fillRect(r.x*10+1,r.y*10+1,8,8)}),f.fillStyle="#ff5a3c",f.fillRect(s.food.x*10+2,s.food.y*10+2,6,6)}function Q(e){let u=o[l],m=oe[u.id]||"#4cc9f0",r=11,q=_.length,ce=(160-r*10)/2,se=v.reducedMotion?0:Math.round(Math.sin(e/280)*2),ae=(120-q*10)/2+se;f.clearRect(0,0,160,120),_.forEach((G,L)=>{for(let j=0;j<G.length;j++){if(G[j]!=="X")continue;let ie=(L===2||L===4)&&(j===2||j===8);f.fillStyle=ie?"#0a060d":m,f.fillRect(ce+j*10+1,ae+L*10+1,8,8)}})}function Z(e){f.imageSmoothingEnabled=!1,o.length?Q(e):K(e)}function O(){w&&(k++,Z(performance.now()),X=requestAnimationFrame(O))}function Y(){w||(w=!0,X=requestAnimationFrame(O))}function D(){w=!1,X&&(cancelAnimationFrame(X),X=0)}a.querySelector(".yj-ac-coin").addEventListener("click",()=>R()),a.querySelector(".yj-ac-deck").addEventListener("click",e=>{let t=e.target.closest(".yj-ac-btn");if(!t)return;let n=t.dataset.act;t.classList.add("is-pressed"),setTimeout(()=>t.classList.remove("is-pressed"),120),n==="prev"?g(l-1,!0):n==="next"?g(l+1,!0):n==="confirm"&&S()}),a.querySelector(".yj-ac-start").addEventListener("click",()=>{R(),S()});function I(e){if(!h)return;let t=e.target;t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA")||(e.key==="ArrowUp"?(g(l-1,!0),e.preventDefault()):e.key==="ArrowDown"?(g(l+1,!0),e.preventDefault()):(e.key==="Enter"||e.key===" ")&&(S(),e.preventDefault()))}window.addEventListener("keydown",I);function C(){let e=y.clientWidth||1,t=y.clientHeight||1;x.style.transform="none";let n=x.scrollWidth||1,i=x.scrollHeight||1,u=U(Math.min(e/n,t/i),.3,1);x.style.transform=`scale(${u})`}let W=new ResizeObserver(C);W.observe(y);function ee(e){if(Object.assign(v,e||{}),"glow"in(e||{})&&a.style.setProperty("--yj-ac-glow",U(v.glow,0,2)),"sound"in(e||{})&&(v.sound?V():c&&c.suspend()),"quality"in(e||{})){let t=v.quality==="low";A.width=t?80:160,A.height=t?60:120}}function te(e){h=!!e,h?(Y(),v.sound&&c&&c.resume()):(D(),c&&c.suspend())}function ne(){D(),window.removeEventListener("keydown",I),W.disconnect(),c&&(c.close().catch(()=>{}),c=null,p=null),a.remove(),y.innerHTML=""}J(),N(),C(),Y();let P={setProps:ee,setActive:te,resize:C,dispose:ne,get frameCount(){return k}};return y.__yjAc=P,y.__yjAcState=()=>({selected:l,active:h,running:w,rowCount:o.length}),P}window.YjScenes=window.YjScenes||{};window.YjScenes["arcade-cabinet"]={mount:le};})();
