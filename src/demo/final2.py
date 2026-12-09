import json,subprocess,sys,os
KIND=sys.argv[1]
C='https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/'
M={'bgm1':'a6c6f2be-77fe-40b1-96a5-d1a26642880c','bgm2':'75105e42-0b76-4147-9123-cf98368a478a','bgm3':'e8a774d6-a823-4b5c-b87d-b7048364aa66','boss1':'99d9ed21-5698-405e-9862-6882b25361c8','hangar':'b7c1328e-4319-4487-a3d0-eaf0d65c8997','ending':'f967a294-e809-455c-b587-ff7ef34520f4'}
d=json.load(open('times_%s.json'%KIND));s=d['starts'];T=d['total']
if KIND=='demo':SEG=[('bgm1',0,s['race'],0),('bgm3',s['race'],s['boss'],10),('boss1',s['boss'],s['result'],0),('ending',s['result'],T,0)]
else:SEG=[('hangar',0,s['g_move'],0),('bgm2',s['g_move'],s['g_wallet'],0),('hangar',s['g_wallet'],T,30)]
os.makedirs('mus',exist_ok=True)
# 내레이션(ElevenLabs) 자르는 지점: 줄 사이 침묵 위치
CUT={'demo':[2.49,7.25,10.83,14.01,17.31,21.48,24.60,28.47,31.43,35.74,38.99,42.63,44.84,47.85,52.68,55.40,58.25,60.77,63.75,68.12,72.21],
     'guide':[3.42,7.05,11.10,17.47,22.40,27.19,31.90,36.20,40.67,45.07,48.18]}[KIND]
VOS=[n for n,_ in json.load(open('times_%s.json'%KIND)).get('order',[])] or list(s.keys())
ins=[];fl=[]
for k,(tr,a,b,off) in enumerate(SEG):
    p='mus/%s.mp3'%tr
    if not os.path.exists(p):subprocess.run(['curl','-sfL','-o',p,C+M[tr]+'.mp3'],check=True)
    ins+=['-i',p];L=b-a;last=k==len(SEG)-1
    fo=2.5 if last else 1.0
    fl.append(f"[{k+1}:a]atrim={off}:{off+L+(0 if last else 1.0):.2f},asetpts=PTS-STARTPTS,afade=t=in:d={1.5 if k==0 else .8},afade=t=out:st={max(0,L-(fo if last else 0)):.2f}:d={fo},adelay={int(a*1000)}|{int(a*1000)}[a{k}]")
n=len(SEG);ins+=['-i','vo/%s.mp3'%KIND];vi=n+1;edges=[0]+CUT+[999]
names=sorted(s.keys(),key=lambda k:s[k])
assert len(names)==len(edges)-1,(len(names),len(edges))
nxt=vi+1
for j,nm in enumerate(names):
    st=s[nm]+0.35;ov='vo/%s_%s.mp3'%(KIND,nm)
    if os.path.exists(ov):
        ins+=['-i',ov];fl.append(f"[{nxt}:a]asetpts=PTS-STARTPTS,adelay={int(st*1000)}|{int(st*1000)}[v{j}]");nxt+=1;continue
    a0=max(0,edges[j]-0.05) if j else 0;b0=edges[j+1]+0.08
    fl.append(f"[{vi}:a]atrim={a0:.2f}:{b0:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=0.03,afade=t=out:st={max(0,b0-a0-0.1):.2f}:d=0.1,adelay={int(st*1000)}|{int(st*1000)}[v{j}]")
fl.append(''.join(f'[v{j}]' for j in range(len(names)))+f"amix=inputs={len(names)}:normalize=0,volume=1.35[vo]")
fl.append(''.join(f'[a{k}]' for k in range(n))+f"amix=inputs={n}:normalize=0,volume=0.42[mu]")
fl.append(f"[mu][vo]amix=inputs=2:normalize=0,alimiter=limit=0.95,atrim=0:{T:.2f}[aout]")
fl.append(f"[0:v]subtitles=subs_{KIND}.ass:fontsdir=/home/user/.fonts[vout]")
open('af_%s.txt'%KIND,'w').write(';'.join(fl))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','list_%s.txt'%KIND,'-c','copy','joined_%s.mp4'%KIND],check=True)
out='Rift_Runner_%s.mp4'%KIND
subprocess.run(['ffmpeg','-v','error','-y','-i','joined_%s.mp4'%KIND,*ins,'-filter_complex_script','af_%s.txt'%KIND,'-map','[vout]','-map','[aout]','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',out+'.tmp.mp4'],check=True)
os.replace(out+'.tmp.mp4',out)
print(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size','-of','csv=p=0',out],capture_output=True,text=True).stdout)
