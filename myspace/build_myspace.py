"""My space を MyWorkspace (../index.html) から作る。
使い方: python3 myspace/build_myspace.py   （リポジトリのルートで実行）
MyWorkspace側の修正をそのまま取り込めるよう、元のHTMLに差分を当てて myspace/index.html を書き出す。"""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / 'index.html').read_text(encoding='utf-8')
here = pathlib.Path(__file__).resolve().parent

def rep(old, new, count=1):
    global src
    n = src.count(old)
    assert n == count, f'{n} matches for: {old[:70]}'
    src = src.replace(old, new)

rep('<title>My Workspace</title>', '<title>My space</title>')
rep('content="My Workspace"', 'content="My space"')
rep('href="icon.png"', 'href="../icon.png"', 2)
rep('family=Zen+Kaku+Gothic+New', 'family=Poppins:wght@400;500;600;700&family=Zen+Kaku+Gothic+New')
rep('<div class="brand">My Workspace</div>', '<div class="brand ms-brand">My space</div>')
# ホームの背景は My space 専用（最初は MyWorkspace のホームと同じ）
rep("const bgKey=()=>route.v==='cat'?route.id:route.v;",
    "const bgKey=()=>route.v==='cat'?route.id:route.v==='home'?'mshome':route.v;")
rep("return k in I?I[k]:I['*']||null}",
    "return k in I?I[k]:k==='mshome'&&'home' in I?I.home:I['*']||null}")
rep("const c=S.settings.bg[bgKey()]||'',im=curImg()",
    "const c=S.settings.bg[bgKey()]||(bgKey()==='mshome'&&!(S.settings.bgImg&&'mshome' in S.settings.bgImg)&&S.settings.bg.home)||'',im=curImg()")
rep("${wx||curImg()?.cat?'':", "${!wx&&route.v==='home'?msPopHTML():''}${wx?'':")
# 「背景にする」状態のページでも、背景の色・画像を選べるようにする（選ぶとバナーは「分ける」に戻る）
rep('(()=>{const im=curImg();return `<div class="bgimg"><b style="font-size:13px">背景画像', '(()=>{const im=curImg()?.cat?null:curImg();return `<div class="bgimg"><b style="font-size:13px">背景画像')
rep("if(c&&curImg())setImg(null,true);paintBg();}", "if(c&&curImg()?.cat){pobj(bgKey()).blend='';save();render();toggleBgPop(bgKind);return}if(c&&curImg())setImg(null,true);paintBg();}")
rep("function pickBgImg(){pickImage((src,cv)=>{setImg({src,tone:avgTone(cv),fade:0})}", "function pickBgImg(){pickImage((src,cv)=>{const bc=curImg()?.cat;if(bc)pobj(bgKey()).blend='';setImg({src,tone:avgTone(cv),fade:0},bc);if(bc){save();render();toggleBgPop()}}")
rep("e.classList.contains('greet')", "e.classList.contains('greet')||e.classList.contains('noen')")
rep("({home:pHome,today:pToday,memo:pMemo,calendar:pCal,cat:pCat})[route.v]();applyBg();renderWidgets();enify(document.body)}",
    "document.body.classList.toggle('ms-home',route.v==='home');({home:pHome,today:pToday,memo:pMemo,calendar:pCal,cat:pCat,status:pStatus})[route.v]();applyBg();renderWidgets();enify(document.body);msStatusTabs();msFit()}")

# ページの見出しの絵文字を文字の左横に
rep('<div class="page-icon">☀️</div><h1 class="title en" style="font-size:40px">Today</h1>', '<div class="ptitle"><div class="page-icon">☀️</div><h1 class="title en" style="font-size:40px">Today</h1></div>')
rep("    ${c.icon?`<div class=\"page-icon\" onclick=\"editCat(", "    <div class=\"ptitle\">${c.icon?`<div class=\"page-icon\" onclick=\"editCat(")
rep("'<div style=\"height:28px\"></div>'}", "''}")
rep("</h1>\n    <p class=\"lead\">${ts.filter(t=>t.status==='done').length}", "</h1></div>\n    <p class=\"lead\">${ts.filter(t=>t.status==='done').length}")
# Googleログインは MyWorkspace の登録済みアドレス経由で受け取り、My space に戻ってくる（追加のGoogle設定がいらない）
rep("localStorage.setItem('myworkspace.oauth',JSON.stringify({st,silent:!interactive}))", "localStorage.setItem('myworkspace.oauth',JSON.stringify({st,silent:!interactive,back:location.origin+location.pathname}))")
rep("redirect_uri:location.origin+location.pathname", "redirect_uri:location.origin+location.pathname.replace(/myspace\\/(index\\.html)?$/,'')")
rep('</style>\n</head>', (here / 'myspace.css').read_text(encoding='utf-8') + '\n</style>\n</head>')
# 同じ名前の関数は後に書いた方が使われる（pHome を差し替え）
rep('\nfunction $(s){return document.querySelector(s)}', '\n' + (here / 'myspace.js').read_text(encoding='utf-8') + '\nfunction $(s){return document.querySelector(s)}')

(here / 'index.html').write_text(src, encoding='utf-8')
print('wrote', here / 'index.html', len(src))
