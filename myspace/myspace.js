/* ================= My space：トップ画面 ================= */
/* 毎日変わる言葉 [英語, 日本語, 誰の言葉] */
const MS_QUOTES=[
  ['Well done is better than well said.','立派に言うより、立派にやるほうがいい。','Benjamin Franklin'],
  ['The best way out is always through.','抜け出す一番の道は、やり抜くこと。','Robert Frost'],
  ["It always seems impossible until it's done.",'何事も、成し遂げるまでは不可能に見える。','Nelson Mandela'],
  ['Do what you can, with what you have, where you are.','今いる場所で、今あるもので、できることを。','Theodore Roosevelt'],
  ['Little by little, one travels far.','少しずつでも、人は遠くまで行ける。','Spanish proverb'],
  ['Happiness depends upon ourselves.','幸せは、自分自身しだい。','Aristotle'],
  ['The secret of getting ahead is getting started.','前に進む秘訣は、まず始めること。','Mark Twain'],
  ['Done is better than perfect.','完璧を目指すより、まず終わらせよう。','Sheryl Sandberg'],
  ['Slow and steady wins the race.','ゆっくりでも着実な者が勝つ。','Aesop'],
  ['Fall seven times, stand up eight.','七転び八起き。','Japanese proverb'],
  ['Make each day your masterpiece.','毎日を、自分の最高傑作に。','John Wooden'],
  ['Dream big. Start small. Act now.','大きく夢見て、小さく始め、今すぐ動こう。','Robin Sharma'],
  ['Smile, breathe, and go slowly.','ほほえんで、息をして、ゆっくり進もう。','Thich Nhat Hanh'],
  ['Well begun is half done.','始めよければ、半ば成功。','Aristotle'],
  ['Nothing will work unless you do.','あなたが動かなければ、何も動かない。','Maya Angelou'],
  ['Keep your face to the sunshine.','いつも顔を太陽のほうへ。','Helen Keller'],
  ['Change your thoughts and you change your world.','考え方を変えれば、世界が変わる。','Norman Vincent Peale'],
  ['Inspiration exists, but it has to find you working.','ひらめきは、手を動かしているときにやってくる。','Pablo Picasso'],
  ['Learning never exhausts the mind.','学ぶことで、心がすり減ることはない。','Leonardo da Vinci'],
  ['Energy and persistence conquer all things.','気力と粘り強さは、すべてに打ち勝つ。','Benjamin Franklin'],
  ['Persistence is power.','継続は力なり。','Japanese proverb'],
  ['Everything you can imagine is real.','想像できることは、すべて現実になりうる。','Pablo Picasso'],
  ['Wherever you go, go with all your heart.','どこへ行くにも、心をこめて行きなさい。','Confucius'],
  ['Begin anywhere.','どこからでも、始めればいい。','John Cage'],
  ['Act as if what you do makes a difference. It does.','自分の行動に意味があると思って動こう。実際、意味があるのだから。','William James'],
  ['In the middle of difficulty lies opportunity.','困難のただ中にこそ、チャンスがある。','Albert Einstein'],
  ['Happiness is not by chance, but by choice.','幸せは偶然ではなく、自分で選ぶもの。','Jim Rohn'],
  ['Simplicity is the keynote of all true elegance.','シンプルさこそ、本当のエレガンスの要。','Coco Chanel'],
  ['Kindness is always fashionable.','やさしさは、いつだっておしゃれ。','Amelia Barr'],
  ['The journey is the reward.','旅そのものが、ごほうび。','Steve Jobs'],
  ['Stay hungry, stay foolish.','ハングリーであれ、愚かであれ。','Steve Jobs'],
  ['Seize the day.','今日という日をつかめ。','Horace'],
  ['Knowledge is power.','知識は力なり。','Francis Bacon'],
  ['Fortune favors the bold.','幸運は、勇気ある者に味方する。','Virgil'],
  ['Rome was not built in a day.','ローマは一日にして成らず。','Proverb'],
  ['Where there is a will, there is a way.','意志あるところに、道は開ける。','Proverb'],
  ['Less is more.','少ないほうが、豊か。','Mies van der Rohe'],
  ['Never forget the beginner’s spirit.','初心忘るべからず。','Zeami'],
  ['One time, one meeting.','一期一会。','Japanese saying'],
  ['Life is either a daring adventure or nothing.','人生は、大胆な冒険か、何もないかのどちらか。','Helen Keller'],
  ['Turn your wounds into wisdom.','傷を、知恵に変えよう。','Oprah Winfrey'],
  ['The only way to do great work is to love what you do.','すばらしい仕事をする唯一の方法は、その仕事を愛すること。','Steve Jobs'],
  ['It does not matter how slowly you go as long as you do not stop.','止まらない限り、どれだけゆっくりでもかまわない。','Confucius'],
  ['Hope is a waking dream.','希望とは、目覚めて見る夢。','Aristotle'],
  ['You miss 100% of the shots you don’t take.','打たないシュートは、100%外れる。','Wayne Gretzky'],
  ['What we think, we become.','私たちは、考えたとおりの人になる。','Buddha'],
  ['Believe you can and you’re halfway there.','できると信じれば、もう半分まで来ている。','Theodore Roosevelt'],
  ['One day at a time.','一日ずつ、一歩ずつ。','Proverb'],
  ['Haste makes waste.','急いては事を仕損じる。','Proverb'],
  ['Action is the foundational key to all success.','行動こそ、すべての成功の土台。','Pablo Picasso'],
];
const MS_ORDER=['doing','review','todo','hold','done'];
const MS_TINTS=['#14264a','#0f1b2d','#1f3a5f','#1d3b34','#3a2a4a','#4a2d24','#2b2a28','#6b5a48'];
const MS_ACCENTS=['#b6dc4c','#e9c46a','#f4a261','#e07a5f','#8ecae6','#f2a7c3','#c9b8f5','#ffffff'];
function msSet(){S.settings.ms??={};const m=S.settings.ms;m.tint??=MS_TINTS[0];m.alpha??=.8;m.accent??=MS_ACCENTS[0];return m}
const msDayNo=()=>Math.floor(new Date(today()+'T00:00:00Z').getTime()/864e5);
let msQi=null,msQday=null;

function pHome(){
  const m=msSet();
  const menu=[['home','Home','ホーム'],['today','Today','今日のタスク'],['memo','Memo','メモ'],['calendar','Calendar','カレンダー']];
  $('#main').innerHTML=`<div class="ms noen" style="--tint:${m.tint};--ta:${m.alpha};--acc:${m.accent}">
    <div class="ms-shade"></div>
    <header class="ms-top">
      <button class="ms-logo" onclick="go('home')">My space</button>
      <nav class="ms-cats">${S.categories.map(c=>`<button onclick="go('cat','${c.id}')">${esc(c.name)}</button>`).join('')}</nav>
      <div class="ms-acts"><button class="ms-cta" onclick="homeTask()">＋ New Task</button><button class="ms-ic" title="背景・デザインを変える" onclick="event.stopPropagation();toggleBgPop()">🎨</button></div>
    </header>
    <section class="ms-l">
      <div class="ms-q" onclick="msNextQuote()" title="クリックで次の言葉"><h1 id="msq"></h1><p id="msqj"></p></div>
      <div class="ms-clock"><div class="t" id="mst"></div><div class="d" id="msd"></div></div>
      <nav class="ms-menu">${menu.map(([v,en,ja])=>`<button class="${v==='home'?'on':''}" onclick="go('${v}')"><span>${en}<small>${ja}</small></span><span class="ar">›</span></button>`).join('')}
        <button onclick="toggleMenu(true)"><span>More<small>同期・バックアップ</small></span><span class="ar">›</span></button></nav>
    </section>
    <section class="ms-sched"><div class="h"><b>Upcoming</b><small>近い予定</small></div><div id="mssched"></div></section>
    <div class="weather ms-wx noen" id="weather"><div class="msg">天気を読み込み中…</div></div>
    <button class="ms-down" onclick="$('#msmore').scrollIntoView({behavior:'smooth'})">Scroll Down <span>⌄</span></button>
  </div>
  <div class="ms-more" id="msmore"><div class="page">
    <div class="hquick">
      <button class="qbtn" onclick="homeTask()"><span class="qi">✓</span><span><b>Task</b><small>タスクを追加</small></span><span class="qp">＋</span></button>
      <button class="qbtn" onclick="homeMemo()"><span class="qi">📝</span><span><b>Memo</b><small>サッとメモ</small></span><span class="qp">＋</span></button>
    </div>
    <div class="gallery">
      ${S.categories.map(c=>{const ts=tasksOf(c.id),dn=ts.filter(t=>t.status==='done').length,nx=ts.filter(t=>t.status!=='done');
        return `<button class="gcard" onclick="go('cat','${c.id}')"><div class="cv" style="background:${bg(c.cover)} center/cover"></div>
        <div class="bd"><div class="nm">${c.icon?`<span>${c.icon}</span>`:''}${esc(c.name)}</div>
        <div class="bar"><i style="width:${ts.length?dn/ts.length*100:0}%"></i></div>
        <div class="mini">${nx.length?`次：${esc(nx[0].title)}`:'すべて完了 ✨'}</div>
        <div class="mini">${dn}/${ts.length} 完了</div></div></button>`}).join('')}
      <button class="gcard new" onclick="newCat()">＋ 新しい分類</button>
    </div></div></div>`;
  msQuote();msClock();msSched();drawWeather();
}

/* 言葉 */
function msQuote(){const el=$('#msq');if(!el)return;const N=MS_QUOTES.length,d=msDayNo();msQday=d;
  const [en,ja,by]=MS_QUOTES[(((msQi??d*7)%N)+N)%N];
  el.textContent=en;$('#msqj').innerHTML=`${esc(ja)}<span>— ${esc(by)}</span>`;msFit()}
function msNextQuote(){msQi=(msQi??msDayNo()*7)+1;msQuote()}
/* 長い言葉は3行に収まるまで小さく・スマホは斜めの色の高さを合わせる */
function msFit(){const el=$('#msq');if(!el)return;el.style.fontSize='';let fs=parseFloat(getComputedStyle(el).fontSize);
  const lh=()=>parseFloat(getComputedStyle(el).lineHeight)||fs*1.08;
  while(el.offsetHeight>lh()*3.3&&fs>22){fs-=2;el.style.fontSize=fs+'px'}
  const sh=$('.ms-shade'),l=$('.ms-l');if(!sh||!l)return;
  if(innerWidth<=760)sh.style.height=(l.offsetTop+l.offsetHeight+70)+'px';else sh.style.height=''}
addEventListener('resize',()=>{if(route.v==='home')msFit()});

/* 時計 */
function msClock(){const t=$('#mst');if(!t)return;const d=new Date(),p=n=>String(n).padStart(2,'0');
  t.innerHTML=`${p(d.getHours())}<i>:</i>${p(d.getMinutes())}<small>${p(d.getSeconds())}</small>`;
  const ds=d.toLocaleDateString('en-US',{weekday:'long'})+', '+d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
  const dd=$('#msd');if(dd.dataset.v!==ds){dd.dataset.v=ds;dd.innerHTML=`${ds}<span>${d.getMonth()+1}月${d.getDate()}日（${'日月火水木金土'[d.getDay()]}）</span>`}
  if(msQday!==null&&msQday!==msDayNo()){msQi=null;msQuote();msSched()}}
setInterval(msClock,1000);

/* 近い予定：期限が近いタスク（期限切れ含む）＋Googleカレンダーの予定（ログイン中） */
let MS_ITEMS=[];
function msSched(){const el=$('#mssched');if(!el)return;const t0=today(),lim=dstr(new Date(Date.now()+14*864e5));
  const items=[];
  S.tasks.filter(t=>t.status!=='done'&&t.due&&t.due<=lim&&cat(t.catId)).forEach(t=>{const c=cat(t.catId);
    items.push({d:t.due,tm:t.time||'',title:t.title,late:t.due<t0,sub:(c.icon?c.icon+' ':'')+c.name,color:(STATUS_PILL[t.status]||[])[2]||'#999',task:t.id})});
  let note='';
  if(gApiMode()&&S.settings.gcals.length){
    if(tokOK()&&gHasScope()){const now=new Date(),ms=[[now.getFullYear(),now.getMonth()]],n2=new Date(Date.now()+7*864e5);
      if(n2.getMonth()!==now.getMonth())ms.push([n2.getFullYear(),n2.getMonth()]);
      ms.forEach(([y,m])=>{const G=GEV[y+'-'+m];if(!G||(!G.loading&&Date.now()-G.at>5*60e3))gLoadMonth(y,m).then(()=>msSched())});
      for(let i=0;i<7;i++){const dd=new Date(Date.now()+i*864e5),ds=dstr(dd);
        gEventsOn(dd.getFullYear()+'-'+dd.getMonth(),ds).forEach(e=>{if(e.id===HOLIDAY_CAL)return;if(i===0&&!e.all&&e.end&&e.end<now)return;
          if(!e.all&&e.start&&dstr(e.start)!==ds)return;
          items.push({d:ds,tm:e.all?'':hm(e.start),title:e.title,sub:'Google',color:e.color,link:e.link})})}}
    else note=`<button class="ms-login" onclick="gAuth(true)">Googleにログインすると、カレンダーの予定も出ます ›</button>`}
  items.sort((a,b)=>(b.late?1:0)-(a.late?1:0)||a.d.localeCompare(b.d)||(a.tm||'').localeCompare(b.tm||''));
  MS_ITEMS=items.slice(0,12);
  const wd=ds=>ds===t0?'今日':ds===dstr(new Date(Date.now()+864e5))?'明日':'日月火水木金土'[new Date(ds+'T00:00').getDay()];
  el.innerHTML=(MS_ITEMS.length?MS_ITEMS.map((x,i)=>`<button class="ms-it ${x.late?'late':''}" onclick="msOpen(${i})">
      <span class="dt"><b>${fmtDate(x.d)}</b><small>${x.late?'期限切れ':wd(x.d)}</small></span><span class="bar" style="background:${x.color}"></span>
      <span class="tx"><b>${esc(x.title)}</b><small>${x.tm?esc(x.tm)+'　':''}${esc(x.sub)}</small></span></button>`).join('')
    :'<div class="ms-empty">2週間以内の予定はありません</div>')+note}
function msOpen(i){const x=MS_ITEMS[i];if(!x)return;if(x.task)openTask(x.task);else if(x.link)window.open(x.link,'_blank','noopener')}

/* 右端のステータスタブ（PCはカーソルを近づけると・スマホはタップで開く） */
function msStatusTabs(){$('#msst')?.remove();if(!['home','status'].includes(route.v))return;
  const cnt=id=>S.tasks.filter(t=>t.status===id&&cat(t.catId)).length;
  document.body.insertAdjacentHTML('beforeend',`<div class="ms-st noen" id="msst" style="--acc:${msSet().accent}">
    <button class="ms-st-h" onclick="event.stopPropagation();$('#msst').classList.toggle('open')" aria-label="ステータス別に見る"><span>STATUS</span></button>
    <div class="ms-st-p">${MS_ORDER.map(id=>{const s=STATUSES.find(x=>x.id===id),p=STATUS_PILL[id]||['','','#999'];
      return `<button class="${route.v==='status'&&route.id===id?'on':''}" onclick="go('status','${id}')"><i style="background:${p[2]}"></i>${s.label}<small>${cnt(id)}</small></button>`}).join('')}</div></div>`)}
document.addEventListener('click',e=>{const s=$('#msst');if(s&&!s.contains(e.target))s.classList.remove('open')});

/* ステータスごとのページ */
function pStatus(){const id=STATUSES.some(x=>x.id===route.id)?route.id:'doing',st=STATUSES.find(x=>x.id===id),p=STATUS_PILL[id]||['','','#999'];
  const ts=S.tasks.filter(t=>t.status===id&&cat(t.catId)).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999'));
  const groups=S.categories.map(c=>{const a=ts.filter(t=>t.catId===c.id);
    return a.length?`<div class="section-h"><h2>${c.icon?c.icon+' ':''}${esc(c.name)}</h2><span class="s">${a.length}件</span></div>${listHTML(a)}`:''}).join('');
  $('#main').innerHTML=`<div class="page ms-sp">
    <div class="ms-sp-h noen"><span class="dot" style="background:${p[2]}"></span><div><small>STATUS</small><h1>${st.label}</h1></div><span class="n">${ts.length}<small>件</small></span></div>
    <div class="ms-sp-tabs noen">${MS_ORDER.map(x=>{const s=STATUSES.find(y=>y.id===x),q=STATUS_PILL[x]||p;
      return `<button class="${x===id?'on':''}" onclick="go('status','${x}')"><i style="background:${q[2]}"></i>${s.label}</button>`}).join('')}</div>
    ${groups||listHTML([],st.label+'のタスクはありません')}
  </div>`}

/* 背景ボタンの中に出す My space のデザイン設定 */
function msPopHTML(){const m=msSet();
  const sw=(k,list)=>`<div class="sw">${list.map(c=>`<button class="${c===m[k]?'on':''}" style="background:${c}" onclick="event.stopPropagation();msSetv('${k}','${c}')"></button>`).join('')}</div>`;
  return `<div class="bgimg" style="margin-top:0;border-top:none;padding-top:4px"><b style="font-size:13px">My space のデザイン</b>
    <div style="font-size:12px;margin-top:8px">斜めの左側の色</div>${sw('tint',MS_TINTS)}
    <div style="font-size:12px;margin-top:8px">左側の濃さ</div><div class="r" style="gap:6px;margin-top:6px;flex-wrap:wrap">${[[.5,'うすく'],[.65,'ふつう'],[.8,'こく'],[.95,'しっかり']].map(([a,l])=>`<button class="mini-btn ${m.alpha===a?'on':''}" onclick="event.stopPropagation();msSetv('alpha',${a})">${l}</button>`).join('')}</div>
    <div style="font-size:12px;margin-top:8px">アクセントの色</div>${sw('accent',MS_ACCENTS)}
    <div style="font-size:11.5px;color:#888;margin-top:8px;line-height:1.6">下の「背景画像」で画面全体の写真を変えられます。最初はMyWorkspaceのホームと同じ背景です。</div></div>`}
function msSetv(k,v){msSet()[k]=v;save();const el=$('.ms');if(el)el.style.setProperty({tint:'--tint',alpha:'--ta',accent:'--acc'}[k],v);
  $('#msst')?.style.setProperty('--acc',msSet().accent);const kk=bgKind;$('#bgpop')?.remove();toggleBgPop(kk)}
