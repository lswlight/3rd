import re,os,shutil
s=open('dokkaebi-shooter.html',encoding='utf-8').read()
assert s.count('const REVIEW = true;')==1
s=s.replace('const REVIEW = true;','const REVIEW = false;') # 출시판: 검토판 고르기 없음, 늘 잠김
s=s.replace('<meta name="claude:viewport-fit-sides" content="cover">\n','')
# 안드로이드 앱에서는 mp4만 쓴다(용량 절약)
a="for (const [ext, type] of [['mp4', 'video/mp4'], ['webm', 'video/webm']])"
assert s.count(a)==1; s=s.replace(a,"for (const [ext, type] of [['mp4', 'video/mp4']])")
app_css=open('app_css.txt',encoding='utf-8').read()
head='<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">\n<meta name="theme-color" content="#05060c">\n'
b=s.index('<main class="wrap">')
out=head+s[:b]+app_css+'</head>\n<body>\n'+s[b:]+'\n</body>\n</html>\n'
shutil.rmtree('release/www',ignore_errors=True); os.makedirs('release/www/assets')
open('release/www/index.html','w',encoding='utf-8').write(out)
names=set(re.findall(r"['\"/]([A-Za-z0-9_]+)['\"]",s))|set(re.findall(r"assets/([A-Za-z0-9_]+)\.",s))
n=0
for f in sorted(os.listdir('assets')):
    if os.path.isdir('assets/'+f) or '.' not in f: continue
    base,ext=f.rsplit('.',1)
    if ext=='webm': continue
    if base in names or base.startswith('cutv') and base in s or base.endswith('_s1') and base[:-3] in names: # _s1 = 동료 스킨(이름을 코드에서 만들어 씀)
        shutil.copy('assets/'+f,'release/www/assets/'+f); n+=1
shutil.copytree('assets/fonts','release/www/assets/fonts'); shutil.copytree('assets/eq','release/www/assets/eq'); shutil.copytree('assets/fx','release/www/assets/fx'); shutil.copytree('assets/fin','release/www/assets/fin')  # 기획 29·30 공격 이펙트 그림
print('copied',n)
# 안 쓰는 예전 컷인 영상은 빼기(새 이름 cutv*x 로 바뀜)
import re as _re
_idx=open('release/www/index.html',encoding='utf-8').read()
for _f in os.listdir('release/www/assets'):
    if _re.fullmatch(r'cutvh?\d+[a-z]?\.mp4',_f) and ("'"+_f[:-4]+"'") not in _idx: os.remove('release/www/assets/'+_f)
# APK가 커서(130MB 넘음) 폰에서 받기가 안 됨(11/29) → 출시 사본만 줄임(원본 그림은 그대로)
# 1) 이제 안 쓰는 글꼴(블랙한산스·고운돋움, 프리텐다드로 바꿈)  2) 큰 그림을 품질 80으로 다시 저장
try:
    from PIL import Image as _Im
    import io as _io
    _fd='release/www/assets/fonts/'
    for _f in os.listdir(_fd):
        if _f.startswith(('black-han-sans','gowun-dodum')): os.remove(_fd+_f)
    _n0=_n1=0
    for _f in os.listdir('release/www/assets'):
        _p='release/www/assets/'+_f; _b=os.path.getsize(_p)
        if _f.endswith('.jpg'): _fmt=('JPEG',dict(quality=80,optimize=True,progressive=True))
        elif _f.endswith('.webp') and _b>=150000 and not _re.fullmatch(r'cut\d+x\.webp',_f) and max(_Im.open(_p).size)<2000: _fmt=('WEBP',dict(quality=80,method=6))  # 캐릭터 원본 일러스트(cutNNx)와 고해상도로 키운 그림(긴 변 2000px 이상, 예: 하늬 aw40·영등 aw29·직녀 aw18/awb18p, 12/11)은 화질 그대로 · 작업 4(12/11): 품질 80 그대로, 압축만 꼼꼼히(method 4→6)
        else: continue
        _im=_Im.open(_p); _o=_io.BytesIO(); (_im.convert('RGB') if _fmt[0]=='JPEG' else _im).save(_o,_fmt[0],**_fmt[1])
        _n0+=_b
        if _o.tell()<_b: open(_p,'wb').write(_o.getvalue()); _n1+=_o.tell()
        else: _n1+=_b
    print('그림 줄임: %.1fMB → %.1fMB'%(_n0/1e6,_n1/1e6))
except ImportError:
    print('PIL 없음: 그림 줄이기 건너뜀')
