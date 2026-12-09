# runs in Higgsfield sandbox: builds picture guide pages + PDF from guide video frames
import os
from PIL import Image,ImageDraw,ImageFont
FONT=os.path.expanduser('~/.fonts/NotoSansKR.ttf')
def font(sz,w='Bold'):
    f=ImageFont.truetype(FONT,sz)
    try:f.set_variation_by_name(w)
    except Exception:pass
    return f
P=[
 ('g_lang',100,'1','언어와 소리 고르기','Pick language and sound','오른쪽 위 버튼에서 한국어/English, 소리·음악을 켜고 끕니다.','Use the top bar to switch Korean / English and turn sound or music on and off.'),
 ('g_ship',100,'2','기체 고르기','Pick a ship','격납고(Flight deck)에서 기체 카드를 누르면 선택됩니다. 잠긴 기체는 조건을 채우거나 G로 삽니다.','Tap a ship card in the Flight deck. Locked ships unlock by goals or with G.'),
 ('g_ship',180,'3','출격','Sortie','큰 출격 버튼을 누르면 바로 시작합니다. 지갑은 필요 없습니다.','Press the big Sortie button to start. No wallet needed.'),
 ('g_move',150,'4','이동만 하세요','Just move','PC는 WASD·방향키, 휴대폰은 화면 조이스틱. 무기는 자동으로 발사되고, 결정을 모으면 레벨업합니다.','WASD or arrow keys on PC, the touch joystick on phones. Weapons fire on their own; crystals level you up.'),
 ('g_card',80,'5','카드 하나 고르기','Pick one card','레벨업·보물상자에서 카드 하나를 고릅니다. 무기 최대 레벨 + 짝 액세서리 최대 → 상자에서 진화.','On level-up or a vault, pick one card. Max a weapon and its paired accessory, then a vault evolves it.'),
 ('g_route',200,'6','비콘 따라가기','Follow the beacon','GO! GO! 빛줄기를 따라 비콘으로. 위 안내판에 뜬 임무를 끝내면 비콘이 점화됩니다.','Follow the GO! GO! light. Finish the task shown at the top to light the beacon.'),
 ('g_mini',60,'7','미니게임은 선택','Mini-games are optional','초대가 오면 참가하거나 건너뛰세요. 고르는 동안 전투 시간은 멈춥니다.','Play or skip the invite. The battle clock pauses while you choose.'),
 ('g_wallet',60,'8','지갑 연결 (선택)','Connect a wallet (optional)','Adena(Onyx 테스트넷)를 연결하면 G = 테스트 GNOT. 구글 연결은 지갑과 짝을 지어 백업용입니다.','Connect Adena on Onyx testnet and G becomes test GNOT. Link Google pairs with the wallet as a backup.'),
 ('g_phone',100,'9','휴대폰 연결','Link your phone','PC 지갑으로 한 번 연결하면 휴대폰에서도 같은 계정으로 플레이합니다 (모바일 패스 → QR).','Link once from your PC wallet, then play the same account on your phone (Mobile Pass → QR).'),
 ('g_chain',150,'10','온체인 탭 확인','Check the On-chain tab','온체인 탭에서 진화 규칙·상점·랭킹·보상 realm 상태를 직접 확인합니다.','See the live state of the evolution, shop, ranking and reward realms.'),
 ('g_save',120,'11','세이브 내보내기','Export your save','세이브는 JSON 파일로 내보내고 가져올 수 있습니다.','Export or import your save as a JSON file anytime.'),
]
W,H=1280,1000
os.makedirs('gpics',exist_ok=True);pages=[]
for k,(sc,fr,num,ko,en,dko,den) in enumerate(P):
    im=Image.new('RGB',(W,H),(7,12,26));d=ImageDraw.Draw(im)
    d.rectangle([0,0,W,118],fill=(11,20,40));d.rectangle([0,117,W,119],fill=(125,255,230))
    d.ellipse([36,24,106,94],fill=(255,214,110));f=font(34 if len(num)<2 else 30,'Black');bb=d.textbbox((0,0),num,font=f);d.text((71-(bb[0]+bb[2])/2,59-(bb[1]+bb[3])/2),num,font=f,fill=(10,14,30))
    d.text((130,20),ko,font=font(40,'Black'),fill=(255,230,150));d.text((132,72),en,font=font(26,'Medium'),fill=(170,230,255))
    d.text((W-250,42),'%d / %d'%(k+1,len(P)),font=font(24,'Medium'),fill=(120,150,190))
    shot=Image.open('f/%s/%04d.jpg'%(sc,fr)).convert('RGB').resize((1180,646))
    im.paste(shot,(50,140));d.rectangle([49,139,1230,786],outline=(60,90,130),width=2)
    def wrap(t,f,maxw):
        out=[];line=''
        for w in t.split(' '):
            c=(line+' '+w).strip()
            if d.textlength(c,font=f)>maxw and line:out.append(line);line=w
            else:line=c
        out.append(line);return out
    y=808
    for ln in wrap(dko,font(30,'Bold'),1180):d.text((50,y),ln,font=font(30,'Bold'),fill=(235,245,255));y+=42
    y+=6
    for ln in wrap(den,font(24,'Regular'),1180):d.text((50,y),ln,font=font(24,'Regular'),fill=(160,190,220));y+=34
    d.text((50,H-36),'GNOME SURVIVAL: Rift Runner · modudao2025-maker.github.io/gnome-survival',font=font(18,'Medium'),fill=(90,115,150))
    p='gpics/guide_%02d.jpg'%(k+1);im.save(p,quality=88);pages.append(im)
pages[0].save('GNOME_SURVIVAL_guide.pdf',save_all=True,append_images=pages[1:],resolution=150)
print('ok',len(pages))
