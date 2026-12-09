import json,subprocess,sys,os
KIND=sys.argv[1]
C='https://d2ol7oe51mr4n9.cloudfront.net/user_3CLYOy400jnjvuWilYtJEJivOfO/'
M={'bgm1':'a6c6f2be-77fe-40b1-96a5-d1a26642880c','bgm2':'75105e42-0b76-4147-9123-cf98368a478a','bgm3':'e8a774d6-a823-4b5c-b87d-b7048364aa66','boss1':'99d9ed21-5698-405e-9862-6882b25361c8','hangar':'b7c1328e-4319-4487-a3d0-eaf0d65c8997','ending':'f967a294-e809-455c-b587-ff7ef34520f4'}
d=json.load(open('times_%s.json'%KIND));s=d['starts'];T=d['total']
if KIND=='demo':SEG=[('bgm1',0,s['race'],0),('bgm3',s['race'],s['boss'],10),('boss1',s['boss'],s['result'],0),('ending',s['result'],T,0)]
else:SEG=[('hangar',0,s['g_move'],0),('bgm2',s['g_move'],s['g_wallet'],0),('hangar',s['g_wallet'],T,30)]
os.makedirs('mus',exist_ok=True)
ins=[];fl=[]
for k,(tr,a,b,off) in enumerate(SEG):
    p='mus/%s.mp3'%tr
    if not os.path.exists(p):subprocess.run(['curl','-sfL','-o',p,C+M[tr]+'.mp3'],check=True)
    ins+=['-i',p];L=b-a;last=k==len(SEG)-1
    fo=2.5 if last else 1.0
    fl.append(f"[{k+1}:a]atrim={off}:{off+L+(0 if last else 1.0):.2f},asetpts=PTS-STARTPTS,afade=t=in:d={1.5 if k==0 else .8},afade=t=out:st={max(0,L-(fo if last else 0)):.2f}:d={fo},adelay={int(a*1000)}|{int(a*1000)}[a{k}]")
fl.append(''.join(f'[a{k}]' for k in range(len(SEG)))+f"amix=inputs={len(SEG)}:normalize=0,volume=0.85,atrim=0:{T:.2f}[aout]")
fl.append(f"[0:v]subtitles=subs_{KIND}.ass:fontsdir=/home/user/.fonts[vout]")
open('af_%s.txt'%KIND,'w').write(';'.join(fl))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','list_%s.txt'%KIND,'-c','copy','joined_%s.mp4'%KIND],check=True)
out='GNOME_SURVIVAL_%s.mp4'%KIND
subprocess.run(['ffmpeg','-v','error','-y','-i','joined_%s.mp4'%KIND,*ins,'-filter_complex_script','af_%s.txt'%KIND,'-map','[vout]','-map','[aout]','-c:v','libx264','-crf','20','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',out+'.tmp.mp4'],check=True)
os.replace(out+'.tmp.mp4',out)
print(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size','-of','csv=p=0',out],capture_output=True,text=True).stdout)
