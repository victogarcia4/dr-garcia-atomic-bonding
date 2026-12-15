"""Render a narrated chemistry lesson. Units correspond to 120 pixels at 1080p."""
from pathlib import Path
import os, sys, json, time, subprocess
from functools import lru_cache
from math import sin,cos,pi
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageOps
import imageio_ffmpeg
from lesson import title,topic
import optics as gl
from optics import rot
os.chdir(Path(__file__).resolve().parent)
sc=json.loads(Path('cache/scenes.json').read_text())
W,H=1920,1080
gl.init(W,H)
fps=24
ink='#003768'
teal='#006960'
wine='#B30838'
red='eb363d'
white='d7e8f9'
blue='1976cb'
green='17ac78'
gold='ffa61a'
slate='344a68'
aqua='0896a5'
purple='795bbc'
rod='879eb6'
@lru_cache(None)
def color(c):return tuple(v/255 for v in bytes.fromhex(c))
@lru_cache(None)
def font(size,b):return ImageFont.truetype('C:/Windows/Fonts/'+('segoeuib' if b else 'segoeui')+'.ttf',size)
def text(x,y,s,size=44,col=ink,a='mm',b=True):
    pen.text((x,y),s,font=font(size,b),fill=col,anchor=a)
def tag(x,y,s,size=40,col=ink):
    w=pen.textlength(s,font=font(size,True))/2+25
    pen.rounded_rectangle((x-w,y-size*.8-6,x+w,y+size*.8+6),23,fill='white',outline='#b1cadb',width=3)
    text(x,y-3,s,size,col)
def point(x,y):return (960+120*x,540-120*y)
def ball(p,r,c):
    items.append((*p,r,*color(c),0))
def link(p,q,r=.1,c=rod):
    n=max(2,int(sum((x-y)**2 for x,y in zip(p,q))**.5/(r*.38)))
    for j in range(n+1):
        t=j/n
        items.append((p[0]*(1-t)+q[0]*t,p[1]*(1-t)+q[1]*t,p[2]*(1-t)+q[2]*t,r,*color(c),0))
def ease(t):
    u=min(1,max(0,t))
    return u*u*(3-2*u)
def step(j,span=2.0,delay=0):
    return ease((now-ch['lines'][j][0]-delay)/span)
def water(p,s=1,z=0,y=0):
    a=np.array(p)
    ball(a,.55*s,red)
    for sign in [-1,1]:
        h=a+rot(y,0,z)@np.array([.79*sign,-.612,0])*1.1*s
        ball(h,.36*s,white)
        link(a,h,.128*s)
def lattice(p,s,angle,stretch=1):
    for i,j,k in np.ndindex(4,4,4):
        a=np.array([i-1.5,j-1.5,k-1.5])
        b=(i+j+k)%2
        ball(p+rot(angle,.31,.13)@a*s*stretch,(.58 if b else .4)*s,green if b else blue)
def credit():
    im=Image.open('../app/assets/author-victor-garcia.png').convert('RGB')
    im=ImageOps.fit(im,(161,161))
    mask=Image.new('L',im.size)
    ImageDraw.Draw(mask).ellipse((0,0,160,160),fill=255)
    pen.ellipse((870,150,1050,330),fill='#C7EAFB')
    overlay.paste(im,(880,160),mask)
    text(960,412,'Created by',42,teal)
    text(960,507,'Dr. Victor Garcia Martinez, MSN-FNP, RN',64)
    text(960,602,'Associate Professor',47)
    text(960,678,'Lone Star College-North Harris',47)
    text(960,826,'US English narration   /   Kokoro af_heart',35,teal)
    if topic==2:text(960,885,'Human deoxyhemoglobin   /   RCSB PDB 4HHB',33,teal)
last=None
def frame(t,clean=False):
    global items,pen,overlay,now,ch,last
    gl.begin()
    items=[]
    now=t
    n=next((i for i,c in enumerate(sc) if c['end']>t),len(sc))
    if n==len(sc):
        if last!='credits':
            overlay=Image.new('RGBA',(W,H))
            pen=ImageDraw.Draw(overlay)
            credit()
            gl.overlay.write(overlay.tobytes())
            last='credits'
        return gl.end()
    ch=sc[n]
    u=t-ch['start']
    line=max(0,sum(t>=l[0] for l in ch['lines'])-1)
    overlay=Image.new('RGBA',(W,H))
    pen=ImageDraw.Draw(overlay)
    label=scene(n,u,line)
    gl.show(items)
    if not clean:
        pen.rectangle((86,66,99,181),fill=wine)
        text(132,83,f'BIOL 2401    /    CHEMISTRY                                    {n+1:02}   OF   {len(sc):02}',30,teal,'lm')
        name=ch['title']
        text(128,147,name,70 if len(name)<32 else 60,ink,'lm')
        text(1828,82,'CH 02',34,ink,'rm')
        if label:text(960,898,label,46 if len(label)<55 else 40)
        pen.rounded_rectangle((85,980,1835,989),4,fill='#c0d5e4')
        pen.rounded_rectangle((85,980,89+1746*t/sc[-1]['end'],989),4,fill=teal)
    else:overlay=Image.new('RGBA',(W,H))
    gl.overlay.write(overlay.tobytes())
    return gl.end(aperture=.16,fade=1 if clean else .15+.85*ease(min(u,ch['end']-t)/.37))
def save(t,path,clean=False):
    Image.frombytes('RGBA',(W,H),frame(t,clean)).transpose(Image.Transpose.FLIP_TOP_BOTTOM).convert('RGB').resize((1280,720),Image.Resampling.LANCZOS).save(path,quality=94)
def main():
    start=time.time()
    if 'render' not in sys.argv:
        grid=Image.new('RGB',(1200,225*len(sc)))
        for i,c in enumerate(sc):
            for j,f in enumerate([.15,.52,.84]):
                t=c['start']+f*(c['end']-c['start'])
                path=f'cache/test{i}-{j}.jpg'
                save(t,path)
                grid.paste(Image.open(path).resize((400,225)),(j*400,i*225))
                if j==1:save(t,f'../app/media/s{i}.jpg')
        save(3,'../app/media/cover.jpg')
        save(3,'../app/media/preview.jpg',True)
        save(sc[-1]['end']+2,'cache/credit.jpg')
        grid.save('cache/grid.jpg',quality=91)
        return
    total=round((sc[-1]['end']+4)*fps)
    pipe=subprocess.Popen([imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','24','-i','-','-vf','vflip,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','16','-threads','6','cache/clean.mp4'],stdin=subprocess.PIPE)
    for i in range(total):
        pipe.stdin.write(frame(i/fps))
        if i%240==0:print(i,total,round(time.time()-start,1),flush=True)
    pipe.stdin.close()
    assert pipe.wait()==0

def scene(n,t,l):
    if n==0:
        lattice(np.zeros(3),.86,.23+t*.23)
        for i in range(8):
            a=pi*i/4+.21+.09*sin(t+i)
            water([4.6*cos(a),1.94*sin(a),1.4*sin(a*2)],.75+.22*cos(a),a+.2*t,cos(a+t*.32))
        return 'Why does salt dissolve in water?'
    if n in [1,2]:
        f=step(0,2.7,.65) if n==2 else 0
        for sign,c,label in [(-1,blue,'Na'),(1,green,'Cl')]:
            x=sign*3
            ball((x,0,0),.72,c)
            cx,cy=point(x,0)
            pen.ellipse((cx-205,cy-205,cx+205,cy+205),outline='#7893ae',width=5)
            text(cx,cy-4,label+('⁺' if sign<0 else '⁻')*(f>.97),53,'white')
            if sign==1:
                for i in range(1,8):
                    a=pi+i*pi/4+.045*sin(t*1.8+i)
                    ball((x+1.71*cos(a),1.71*sin(a),.05),.158,gold)
            tag(cx,808,('Sodium  •  1 valence electron' if sign<0 else 'Chlorine  •  7 valence electrons') if f<.97 else ('Cation  •  11 p⁺, 10 e⁻' if sign<0 else 'Anion  •  17 p⁺, 18 e⁻'),34)
        ball((-1.29+2.58*f,.6*sin(f*pi)+.032*sin(t*2),.1),.16,gold)
        return 'Outer electrons only' if n==1 else ('One electron moves from Na to Cl' if f<.97 else 'Na⁺ and Cl⁻ have opposite charges')
    if n==3:
        lattice(np.zeros(3),.89,.25+t*.21,1+.15*(1-step(0,4)))
        tag(326,490,'Na⁺   Sodium',40,'#145caa')
        tag(1560,490,'Cl⁻   Chloride',40,teal)
        return 'NaCl    /    1 sodium ion per chloride ion'
    if n==4:
        o=l>=2
        d=1.25+(1-step(0,3))*1.8
        for sign in [-1,1]:
            ball([sign*d,0,0],.95 if o else .84,red if o else white)
            lineY=sign*.21 if o else 0
            link([-1.25,lineY,0],[1.25,lineY,0],.10 if o else .14,slate) if step(0,3)==1 else None
            if not o:ball([sign*(d-1.25),sign*.22,.34],.142,gold)
        tag(960,300,'O₂   /   Double bond' if o else 'H₂   /   Single bond')
        return 'Two shared pairs' if o else 'One shared pair'
    if n==5:
        water([0,.52,0],2.03,0,.52*sin(.5*t))
        tag(960,298,'Oxygen   δ−',41,wine)
        for x in [495,1425]:tag(x,716,'Hydrogen   δ+',39)
        return 'Partial charges   /   Net charge of zero'
    if n==6:
        f=.5+.5*cos(t*1.2)
        for x in [-2.35-.52*f,2.35+.52*f]:
            water([x,0,0],1.37,.659 if x<0 else 2.47,.07*sin(t))
        if f<.68:
            for x in np.linspace(-.53,1.42,8):ball([x,0,0],.063,teal[1:])
        tag(960,301,'Hydrogen bond' if f<.68 else 'Molecules drift apart',42,teal)
        return 'Solid links within each molecule are covalent'
    for sign,c in [(-1,blue),(1,green)]:
        x=sign*3.08
        ball((x,0,0),.58 if sign<0 else .73,c)
        text(*point(x,0),'Na⁺' if sign<0 else 'Cl⁻',44,'white')
        for i in range(5):
            a=2*pi*i/5+t*.195
            r=1.92+.65*(1-step(0,3))
            water([x+r*cos(a),r*sin(a),0],.52,a+(pi/2 if sign<0 else -pi/2))
    return 'Oxygen faces Na⁺                 Hydrogen faces Cl⁻'
main()

