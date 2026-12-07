# runs in Higgsfield sandbox: python3 build.py
import os,subprocess,json
from PIL import Image,ImageDraw,ImageFont,ImageFilter
SC=[('title',120),('home',210),('fight',270),('route',270),('horde',240),('pact',180),('gold',270),('evo',270),('race',240),('tetris',150),('jackpot',210),('boss',330),('result',180),('gcoin',150),('revive',150),('hangar',210),('wallet',240),('realm',240),('end',150)]
SUB={
'title':[("GNOME SURVIVAL: 리프트 러너","GNOME SURVIVAL: Rift Runner — a survival shooter on Gno.land")],
'home':[("설치 없이 브라우저에서 바로 · 지갑 없이 시작","Runs in any desktop or mobile browser — no install, no wallet to start")],
'fight':[("이동만 하면 자동 발사 · 결정을 모아 레벨업","Just move — weapons fire on their own. Grab XP crystals and level up")],
'route':[("비콘 항로를 따라가면 무작위 과제가 열립니다","Follow the beacon route — each beacon opens a random task")],
'horde':[("1분마다 10초 동안 대군이 몰아칩니다","Every minute, a 10-second horde surges in from all sides")],
'pact':[("균열의 계약: 이득과 대가를 함께 고르는 선택","Rift Pacts: every boon comes with a price — no two runs alike")],
'gold':[("금화를 흘리며 도망치는 골드 러너를 잡아라!","Chase down the Gold Runner before it escapes with the loot!")],
'evo':[("무기 6개 진화 · 5분마다 적·배경·음악이 고조","Evolve up to six weapons — every 5 minutes the battle escalates")],
'race':[("출격 중 미니게임: 세로 장애물 레이스","Mini-games mid-run: a vertical obstacle race…")],
'tetris':[("…그리고 몬스터와 1:1 테트리스 대결","…and a 1-on-1 Tetris duel against a monster")],
'jackpot':[("보물상자가 잭팟으로 터지면 보상이 쏟아집니다","Treasure vaults can burst into a jackpot of rewards")],
'boss':[("13분, 성계 보스가 레이저 포격과 함께 등장","At 13:00 the system boss arrives with laser barrages")],
'result':[("결과 화면에서 내 최고 기록과 비교","Results race your personal best — with Daily Rifts to come back for")],
'gcoin':[("G 코인: 전투 중 드롭, 주우면 바로 G 잔액에 적립","G coins drop in battle and go straight into your G balance")],
'revive':[("격추되면 G로 이어하기 · 출격당 2회, 랭킹 제외","Shot down? Continue with G — twice per flight, excluded from rankings")],
'hangar':[("G로 새 기체를 구매하고…","Spend G on new hulls…"),("…정비 상점에서 기체를 영구 강화","…and on permanent upgrades in the Refit shop")],
'wallet':[("Adena 지갑을 연결하면 G = Onyx 테스트 GNOT","Connect Adena and G becomes Onyx test GNOT (1 G = 1,000,000 ugnot)"),
          ("입금·구매·세이브·랭킹·보상은 Gno realm이 처리","Deposits, purchases, saves, rankings and rewards run on Gno realms")],
'realm':[("riftreward: 체인 시간으로 상한을 두는 플레이 보상","riftreward: play rewards capped by chain time — test GNOT only, no cash value"),
         ("riftrank: 체인 시간으로 기록을 검증하는 랭킹","riftrank: a leaderboard checked against chain time")],
'end':[("{\\fs32}지금 플레이 · modudao2025-maker.github.io/gnome-survival","Built for the Gnome Tavern Hackathon · Gno.land × DoraHacks")],
}
FPS=30;FONT=os.path.expanduser('~/.fonts/NotoSansKR.ttf')
def font(sz,w='Bold'):
    f=ImageFont.truetype(FONT,sz)
    try:f.set_variation_by_name(w)
    except Exception as e:print('var',e)
    return f
def card(base,lines,out):
    im=Image.open(base).convert('RGB').resize((1060,580)).filter(ImageFilter.GaussianBlur(6))
    im=Image.blend(im,Image.new('RGB',im.size,(4,8,20)),.62);d=ImageDraw.Draw(im)
    y=580//2-sum(l[1]+14 for l in lines)//2
    for t,sz,col,w in lines:
        f=font(sz,w);bw=d.textlength(t,font=f);d.text(((1060-bw)/2,y),t,font=f,fill=col,stroke_width=0);y+=sz+14
    im.save(out,quality=95)
os.makedirs('cards',exist_ok=True)
card('f/fight/0200.jpg',[("GNOME SURVIVAL",64,(235,245,255),'Black'),("RIFT RUNNER",30,(255,214,110),'Bold'),("",10,(0,0,0),'Bold'),("A survivors-style shooter on Gno.land",24,(170,230,255),'Medium')],'cards/title.jpg')
card('f/evo/0200.jpg',[("PLAY NOW",26,(255,214,110),'Bold'),("modudao2025-maker.github.io/gnome-survival",30,(235,245,255),'Bold'),("",6,(0,0,0),'Bold'),("github.com/modudao2025-maker/gnome-survival",20,(170,200,230),'Medium'),("Realms on Gno.land Onyx testnet · Korean / English",20,(170,200,230),'Medium'),("G = in-game unit for Onyx test GNOT · no cash value",20,(120,240,210),'Medium')],'cards/end.jpg')
for c in ['title','end']:
    os.makedirs('f/'+c,exist_ok=True)
# encode scenes
os.makedirs('sc',exist_ok=True)
VF=("[0:v]format=yuv420p,split[a][b];[a]scale=1280:720,boxblur=24:2,eq=brightness=-0.32:saturation=0.8[bg];"
    "[b]scale=1060:580[g];[bg][g]overlay=110:70[v0];[v0]drawbox=x=0:y=0:w=1280:h=70:color=0x050a16@0.88:t=fill,drawbox=x=0:y=650:w=1280:h=70:color=0x050a16@0.88:t=fill,"
    "drawbox=x=110:y=69:w=1060:h=1:color=0x7dffe6@0.35:t=fill,drawbox=x=110:y=650:w=1060:h=1:color=0x7dffe6@0.35:t=fill")
t=0;starts={}
only=os.environ.get('ONLY')
for name,n in SC:
    starts[name]=t;dur=n/FPS;t+=dur
    if only and name not in only.split(','):continue
    if name in('title','end'):inp=['-framerate','30','-i','cards/%s.jpg'%name];extra=',loop=-1:1,trim=duration=%.3f'%dur
    else:inp=['-framerate','30','-i','f/%s/%%04d.jpg'%name];extra=''
    vf=VF+extra+',fade=t=in:st=0:d=0.25,fade=t=out:st=%.3f:d=0.2[out]'%(dur-0.2)
    tmp='sc/%s.tmp.mp4'%name
    r=subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',vf,'-map','[out]','-frames:v',str(n),'-r','30','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',tmp])
    if r.returncode==0:os.replace(tmp,'sc/%s.mp4'%name);print('ok',name,flush=True)
    else:print('FAIL',name,flush=True)
TOTAL=t
open('list.txt','w').write(''.join("file 'sc/%s.mp4'\n"%n for n,_ in SC))
# ASS
def ts(x):h=int(x//3600);m=int(x%3600//60);s=x%60;return '%d:%02d:%05.2f'%(h,m,s)
ass=["[Script Info]","ScriptType: v4.00+","PlayResX: 1280","PlayResY: 720","WrapStyle: 2","",
"[V4+ Styles]","Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
"Style: KO,Noto Sans KR,40,&H0080E6FF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0.5,0,1,3,1.5,8,30,30,11,1",
"Style: EN,Noto Sans KR,28,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,2.5,1,2,30,30,17,1","",
"[Events]","Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
for name,n in SC:
    s0=starts[name];dur=n/FPS;L=SUB[name];seg=dur/len(L)
    for k,(ko,en) in enumerate(L):
        a=s0+k*seg+0.15;b=s0+(k+1)*seg-0.1
        ass.append("Dialogue: 0,%s,%s,KO,,0,0,0,,{\\fad(150,120)}%s"%(ts(a),ts(b),ko))
        ass.append("Dialogue: 0,%s,%s,EN,,0,0,0,,{\\fad(150,120)}%s"%(ts(a),ts(b),en))
open('subs.ass','w').write('\n'.join(ass)+'\n')
json.dump({'starts':starts,'total':TOTAL},open('times.json','w'))
print('TOTAL',TOTAL)
