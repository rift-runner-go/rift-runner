# runs in Higgsfield sandbox: python3 build2.py demo|guide
import os,subprocess,json,sys
from PIL import Image,ImageDraw,ImageFont,ImageFilter
KIND=sys.argv[1]
if KIND=='demo':
  SC=[('title',120),('home',180),('fight',240),('route',270),('meteor',240),('dark',270),('horde',210),('pact',180),('gold',240),('hidden',300),('evo',240),('race',210),('tetris',150),('jackpot',180),('boss',300),('result',150),('gcoin',120),('revive',150),('hangar',210),('wallet',210),('realm',240),('end',150)]
  SUB={
  'title':[("GNOME SURVIVAL: 리프트 러너","GNOME SURVIVAL: Rift Runner — a survival shooter on Gno.land")],
  'home':[("설치 없이 브라우저에서 바로 · 지갑 없이 시작","Runs in any desktop or mobile browser — no install, no wallet to start")],
  'fight':[("이동만 하면 자동 발사 · 몬스터는 웨이브로 몰려옵니다","Just move — weapons fire on their own while monsters come in waves")],
  'route':[("GO! GO! 빛줄기를 따라 비콘으로 · 위 안내판에 임무가 뜹니다","GO! GO! Follow the light to each beacon — the task shows at the top")],
  'meteor':[("비콘 임무 ① 운석 요격: 몬스터가 물러나고 운석이 쏟아집니다","Beacon task: Meteor intercept — monsters withdraw, meteors rain on the beacon")],
  'dark':[("비콘 임무 ② 어둠 속 신호: 소리·진동·신호 막대로 숨은 비콘 찾기","Beacon task: Signal in the dark — find the hidden beacon by sound, vibration and meter")],
  'horde':[("1분마다 10초 동안 대군이 몰아칩니다","Every minute, a 10-second horde surges in from all sides")],
  'pact':[("균열의 계약: 이득과 대가를 함께 고르는 선택","Rift Pacts: every boon comes with a price — no two runs alike")],
  'gold':[("금화를 흘리며 도망치는 골드 러너를 잡아라!","Chase down the Gold Runner before it escapes with the loot!")],
  'hidden':[("숨겨진 통로가 열리면 포탈 지배자와 보물이 기다립니다","A hidden passage opens — the Portal Lord and its treasure wait inside")],
  'evo':[("무기 6개 진화 · 5분마다 적·배경·음악이 고조","Evolve up to six weapons — every 5 minutes the battle escalates")],
  'race':[("스테이지마다 바뀌는 미니게임: 몬스터 레이스…","Mini-games that change every stage: a monster race…")],
  'tetris':[("…그리고 몬스터와 1:1 테트리스 대결","…and a 1-on-1 Tetris duel against a monster")],
  'jackpot':[("보물상자가 잭팟으로 터지면 보상이 쏟아집니다","Treasure vaults can burst into a jackpot of rewards")],
  'boss':[("13분, 성계 보스가 레이저 포격과 함께 등장","At 13:00 the system boss arrives with laser barrages")],
  'result':[("랭킹: 보스 처치 시간 → 버틴 시간 → 처치·미니게임 점수","Ranking: boss clear time, then survival time, then kills and mini-game points")],
  'gcoin':[("G 코인: 전투 중 드롭, 주우면 바로 G 잔액에 적립","G coins drop in battle and go straight into your G balance")],
  'revive':[("격추되면 G로 이어하기 · 출격당 2회","Shot down? Continue with G — twice per flight")],
  'hangar':[("G로 새 기체를 구매하고…","Spend G on new hulls…"),("…정비 상점에서 기체를 영구 강화","…and on permanent upgrades in the Refit shop")],
  'wallet':[("Adena 지갑을 연결하면 G = Onyx 테스트 GNOT","Connect Adena and G becomes Onyx test GNOT (1 G = 1,000,000 ugnot)"),
            ("입금·구매·세이브·랭킹·보상은 Gno realm이 처리","Deposits, purchases, saves, rankings and rewards run on Gno realms")],
  'realm':[("riftreward: 체인 시간으로 상한을 두는 플레이 보상","riftreward: play rewards capped by chain time — test GNOT only, no cash value"),
           ("riftrank: 체인 시간으로 기록을 검증하는 랭킹","riftrank: a leaderboard checked against chain time")],
  'end':[("{\\fs32}지금 플레이 · modudao2025-maker.github.io/gnome-survival","Built for the Gnome Tavern Hackathon · Gno.land × DoraHacks")],
  }
  BASE='f/fight/0200.jpg';ENDB='f/evo/0200.jpg';TTL=[("GNOME SURVIVAL",64,(235,245,255),'Black'),("RIFT RUNNER",30,(255,214,110),'Bold'),("",10,(0,0,0),'Bold'),("A survivors-style shooter on Gno.land",24,(170,230,255),'Medium')]
else:
  SC=[('title',120),('g_lang',150),('g_ship',200),('g_move',210),('g_card',180),('g_route',240),('g_mini',200),('g_wallet',210),('g_phone',210),('g_chain',200),('g_save',150),('end',150)]
  SUB={
  'title':[("플레이 가이드 · 1분 30초","How to play — in 90 seconds")],
  'g_lang':[("① 오른쪽 위에서 언어(한국어/English)와 소리를 고릅니다","1. Top bar: switch language (한국어 / English) and sound")],
  'g_ship':[("② 격납고에서 기체를 고르고…","2. Pick a ship in the Flight deck…"),("…출격 버튼을 누르세요 (지갑 없이 바로)","…then press Sortie — no wallet needed")],
  'g_move':[("③ 이동만 하세요: PC는 WASD·방향키, 폰은 화면 조이스틱","3. Just move: WASD or arrow keys on PC, the touch joystick on phones"),("공격은 자동 · 결정을 모아 레벨업","Weapons fire on their own — collect crystals to level up")],
  'g_card':[("④ 레벨업·보물상자에서 카드 하나를 고르세요","4. On level-up or a vault, pick one card"),("무기 최대 레벨 + 짝 액세서리 최대 → 상자에서 진화","Max a weapon and its paired accessory, then a vault evolves it")],
  'g_route':[("⑤ GO! GO! 빛줄기를 따라 비콘으로","5. Follow the GO! GO! light to the next beacon"),("위 안내판의 임무를 끝내면 비콘이 점화됩니다","Finish the task shown at the top to light the beacon")],
  'g_mini':[("⑥ 미니게임 초대가 오면 참가는 선택","6. Mini-game invites are optional — Play or keep fighting"),("고르는 동안 전투 시간은 멈춥니다","The battle clock pauses while you choose")],
  'g_wallet':[("⑦ 지갑 연결: Adena(Onyx 테스트넷) → G = 테스트 GNOT","7. Connect wallet: Adena on Onyx testnet — G becomes test GNOT"),("구글 연결은 지갑과 짝을 지어 백업용으로 씁니다","Link Google pairs with your wallet for backup")],
  'g_phone':[("⑧ 휴대폰: PC 지갑으로 한 번 연결하면 폰에서도 플레이","8. Phone: link it once from your PC wallet, then play on the phone"),("PC에서 QR을 만들어 폰 카메라로 찍으세요","Make a QR on the PC and scan it with the phone")],
  'g_chain':[("⑨ ⛓ 온체인 탭에서 realm 상태를 직접 확인","9. Open the ⛓ On-chain tab to check each realm live")],
  'g_save':[("⑩ 세이브는 JSON으로 내보내기·가져오기","10. Export or import your save as JSON anytime")],
  'end':[("{\\fs32}지금 플레이 · modudao2025-maker.github.io/gnome-survival","Testnet only · test GNOT and in-game gold have no cash value")],
  }
  BASE='f/g_move/0150.jpg';ENDB='f/g_route/0200.jpg';TTL=[("HOW TO PLAY",60,(235,245,255),'Black'),("GNOME SURVIVAL: RIFT RUNNER",28,(255,214,110),'Bold'),("",10,(0,0,0),'Bold'),("Move · Choose · Follow the beacon · Connect",24,(170,230,255),'Medium')]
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
        f=font(sz,w);bw=d.textlength(t,font=f);d.text(((1060-bw)/2,y),t,font=f,fill=col);y+=sz+14
    im.save(out,quality=95)
CD='cards_'+KIND;os.makedirs(CD,exist_ok=True)
card(BASE,TTL,CD+'/title.jpg')
card(ENDB,[("PLAY NOW",26,(255,214,110),'Bold'),("modudao2025-maker.github.io/gnome-survival",30,(235,245,255),'Bold'),("",6,(0,0,0),'Bold'),("github.com/modudao2025-maker/gnome-survival",20,(170,200,230),'Medium'),("Realms on Gno.land Onyx testnet · Korean / English",20,(170,200,230),'Medium'),("G = in-game unit for Onyx test GNOT · no cash value",20,(120,240,210),'Medium')],CD+'/end.jpg')
SD='sc_'+KIND;os.makedirs(SD,exist_ok=True)
VF=("[0:v]format=yuv420p,split[a][b];[a]scale=1280:720,boxblur=24:2,eq=brightness=-0.32:saturation=0.8[bg];"
    "[b]scale=1060:580[g];[bg][g]overlay=110:70[v0];[v0]drawbox=x=0:y=0:w=1280:h=70:color=0x050a16@0.88:t=fill,drawbox=x=0:y=650:w=1280:h=70:color=0x050a16@0.88:t=fill,"
    "drawbox=x=110:y=69:w=1060:h=1:color=0x7dffe6@0.35:t=fill,drawbox=x=110:y=650:w=1060:h=1:color=0x7dffe6@0.35:t=fill")
t=0;starts={}
only=os.environ.get('ONLY')
for name,n in SC:
    starts[name]=t;dur=n/FPS;t+=dur
    if only and name not in only.split(','):continue
    if name in('title','end'):inp=['-framerate','30','-i',CD+'/%s.jpg'%name];extra=',loop=-1:1,trim=duration=%.3f'%dur
    else:inp=['-framerate','30','-i','f/%s/%%04d.jpg'%name];extra=''
    vf=VF+extra+',fade=t=in:st=0:d=0.25,fade=t=out:st=%.3f:d=0.2[out]'%(dur-0.2)
    tmp=SD+'/%s.tmp.mp4'%name
    r=subprocess.run(['ffmpeg','-v','error','-y',*inp,'-filter_complex',vf,'-map','[out]','-frames:v',str(n),'-r','30','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',tmp])
    if r.returncode==0:os.replace(tmp,SD+'/%s.mp4'%name);print('ok',name,flush=True)
    else:print('FAIL',name,flush=True)
TOTAL=t
open('list_%s.txt'%KIND,'w').write(''.join("file '%s/%s.mp4'\n"%(SD,n) for n,_ in SC))
def ts(x):h=int(x//3600);m=int(x%3600//60);s=x%60;return '%d:%02d:%05.2f'%(h,m,s)
ass=["[Script Info]","ScriptType: v4.00+","PlayResX: 1280","PlayResY: 720","WrapStyle: 2","",
"[V4+ Styles]","Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
"Style: KO,Noto Sans KR,38,&H0080E6FF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0.5,0,1,3,1.5,8,30,30,12,1",
"Style: EN,Noto Sans KR,27,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,1,0,0,0,100,100,0,0,1,2.5,1,2,30,30,18,1","",
"[Events]","Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
for name,n in SC:
    s0=starts[name];dur=n/FPS;L=SUB[name];seg=dur/len(L)
    for k,(ko,en) in enumerate(L):
        a=s0+k*seg+0.15;b=s0+(k+1)*seg-0.1
        ass.append("Dialogue: 0,%s,%s,KO,,0,0,0,,{\\fad(150,120)}%s"%(ts(a),ts(b),ko))
        ass.append("Dialogue: 0,%s,%s,EN,,0,0,0,,{\\fad(150,120)}%s"%(ts(a),ts(b),en))
open('subs_%s.ass'%KIND,'w').write('\n'.join(ass)+'\n')
json.dump({'starts':starts,'total':TOTAL},open('times_%s.json'%KIND,'w'))
print('TOTAL',TOTAL)
