set -e
cd ~/demo
ffmpeg -v error -y -f concat -safe 0 -i list.txt -c copy joined.mp4
B=$(python3 -c "import json;d=json.load(open('times.json'));print(d['starts']['boss'])")
E2=$(python3 -c "import json;d=json.load(open('times.json'));print(d['starts']['result'])")
T=$(python3 -c "import json;d=json.load(open('times.json'));print(d['total'])")
M=https://modudao2025-maker.github.io/gnome-survival/assets/music
[ -f bgm.mp3 ] || curl -sfL -o bgm.mp3 $M/stage1_bgm.mp3
[ -f boss.mp3 ] || curl -sfL -o boss.mp3 $M/stage1_boss.mp3
[ -f race.mp3 ] || curl -sfL -o race.mp3 $M/mini_race.mp3
python3 - <<P > af.txt
import json;d=json.load(open('times.json'));s=d['starts'];T=d['total']
B=s['boss'];E=s['result'];R0=s['race'];R1=s['jackpot']
f=[]
f.append(f"[1:a]atrim=0:{R0+1.0:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=1.5,afade=t=out:st={R0:.2f}:d=1.0[a1]")
f.append(f"[3:a]atrim=0:{R1-R0+1.0:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=0.8,afade=t=out:st={R1-R0:.2f}:d=1.0,adelay={int(R0*1000)}|{int(R0*1000)}[a2]")
f.append(f"[1:a]atrim=40:{40+B-R1+1.0:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=0.8,afade=t=out:st={B-R1:.2f}:d=1.0,adelay={int(R1*1000)}|{int(R1*1000)}[a3]")
f.append(f"[2:a]atrim=0:{E-B+1.0:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=0.6,afade=t=out:st={E-B:.2f}:d=1.0,adelay={int(B*1000)}|{int(B*1000)}[a4]")
f.append(f"[1:a]atrim=70:{70+T-E:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=1.0,afade=t=out:st={T-E-2.5:.2f}:d=2.5,adelay={int(E*1000)}|{int(E*1000)}[a5]")
f.append("[a1][a2][a3][a4][a5]amix=inputs=5:normalize=0,volume=0.85,atrim=0:%.2f[aout]"%T)
f.append("[0:v]subtitles=subs.ass:fontsdir=/home/user/.fonts[vout]")
print(';'.join(f))
P
ffmpeg -v error -y -i joined.mp4 -i bgm.mp3 -i boss.mp3 -i race.mp3 -filter_complex_script af.txt -map "[vout]" -map "[aout]" -c:v libx264 -crf 20 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart demo.tmp.mp4
mv demo.tmp.mp4 GNOME_SURVIVAL_demo.mp4
ffprobe -v error -show_entries format=duration,size -of csv=p=0 GNOME_SURVIVAL_demo.mp4
