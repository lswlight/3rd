#!/usr/bin/env python3
"""Gemini에게 그림을 보여 주고 이미지 편집(GPT Image) 영어 지시문을 받아 온다 (파이썬 표준 라이브러리만).

사용자 12/4: 「너 프롬프트 잘못 쓰는데 제미나이한테 써 달라는 건 어때?」 → 「제미나이 api 있잖아」.
받은 지시문은 그대로 쓰지 않고, 그림 규칙 문장(기준 두 장·노출·가슴·자연스러운 몸)을 붙여 `지시문.py 점검`을 통과시킨 뒤 쓴다.

쓰는 법:
  python3 제미나이_지시문.py 그림.png "고칠 것(한국어)" ["지킬 것(한국어)"] [--model gemini-3.1-flash-lite]  (pro는 429, flash-latest는 자주 503)

API 키: GEMINI_API_KEY 환경 변수, 클라우드 환경에서는 프록시가 x-goog-api-key 를 넣어 줌.
"""
import base64
import json
import os
import sys
import urllib.request

API = "https://generativelanguage.googleapis.com/v1beta"

ASK = """You are an expert prompt writer for image-EDITING models (GPT Image). Look at the attached illustration.
Write ONE English edit prompt that fixes the problem below while changing nothing else.

Problem to fix (Korean): {fix}
Must keep (Korean): {keep}

Rules for the prompt:
- Describe the desired result positively and concretely (where each hand is, the exact line of an object, which way joints bend).
- State the ONE change first, then a short PRESERVE list naming the things that must stay identical (face, hair, outfit, pose, other arm, background, framing, lighting, art style).
- Edit models tend to redraw the whole picture and move arms or poses; add explicit sentences that stop that.
- No numbers for body proportions. Under 170 words. Output only the prompt text, no title, no quotes."""


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    model = "gemini-3.1-flash-lite"
    if "--model" in sys.argv:
        model = sys.argv[sys.argv.index("--model") + 1]
        args = [a for a in args if a != model]
    if len(args) < 2:
        print(__doc__)
        sys.exit(1)
    img, fix = args[0], args[1]
    keep = args[2] if len(args) > 2 else "얼굴, 머리, 옷, 몸 비율, 자세, 배경, 그림체, 조명"
    data = base64.b64encode(open(img, "rb").read()).decode()
    mime = "image/png" if img.lower().endswith(".png") else "image/jpeg" if img.lower().endswith((".jpg", ".jpeg")) else "image/webp"
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": mime, "data": data}},
                                    {"text": ASK.format(fix=fix, keep=keep)}]}]}
    req = urllib.request.Request(f"{API}/models/{model}:generateContent", data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json",
                                          "x-goog-api-key": os.environ.get("GEMINI_API_KEY") or "proxy-injected"})
    with urllib.request.urlopen(req, timeout=180) as r:
        out = json.load(r)
    print("".join(p.get("text", "") for p in out["candidates"][0]["content"]["parts"]).strip())


if __name__ == "__main__":
    main()
