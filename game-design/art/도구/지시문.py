#!/usr/bin/env python3
"""그림 지시문 틀 + 점검 (그림 규칙 「★ 한눈에」 6번).

손으로 지시문을 쓰지 않고, 이 틀에 캐릭터 문장만 끼워 만든다. 그리기 전에 점검을 통과해야 한다.

쓰는 법:
  python3 지시문.py 만들기 설정.json      → 지시문과 참고 목록을 만들고 바로 점검 결과를 보여 줌
  python3 지시문.py 점검 지시문.txt 참고수 종류 [화면비] [배경]

설정.json 예:
{
  "종류": "기존_일러스트",          # 새캐릭터 / 기존_일러스트 / 기존_게임그림 / 고쳐그리기
  "첫참고": "848f7982-3356-428b-85b0-deb3a1aaceb4",   # 새캐릭터면 빼기
  "이름": "Yeongdeung, Korean goddess of the spring wind, awakened",
  "얼굴": "sharp oval face ...",      # README 얼굴 문장 그대로(새캐릭터만 꼭 필요)
  "의상": "...", "드러나는곳": "the lower part of the bust under the cropped vest",
  "무기": "a long straight silver spear ...",   # 긴 무기면 길이 문장 포함
  "구도": "...", "화면비": "16:9", "투명": false
}
"""
import json
import re
import sys

STYLE = ("Draw in EXACTLY the art style of the two style reference images ('moonlight gekiga style'): the same bold thick dark outlines, "
         "the same strong high-contrast dramatic lighting with bright rim light and deep shadows, the same glossy painted rendering, "
         "the same sharp eyes and the same way faces and bodies are drawn. Also use the two style reference images as the fixed standard "
         "for BODY PROPORTIONS: the same small head relative to the body, the same head-to-body ratio, torso and leg length and overall figure. "
         "Do NOT copy their faces, hair, outfits or poses.")
FIRST = ("The FIRST reference image is this character's confirmed picture: use it only for the character's face, hair and body type "
         "(the same face, the same large full bust size and shape, the same figure). Do NOT copy its outfit or pose. "
         "The SECOND and THIRD reference images are the style references.")
NATURAL = ("NATURAL BALANCED BODY: a natural, elegant and well-balanced adult body as in the style reference images, long legs, small head; "
           "arms and legs in harmony with each other (hanging arms reach about mid-thigh, elbows at waist height), arms never noticeably "
           "shorter than the legs suggest; do not enlarge the hands, keep normal hand size.")
EXPO = ("Exposure fixed: a top that covers about 60-65% of the bust (the exposed area follows this outfit's design: {where}), "
        "bare midriff (stomach uncovered), the hips lightly covered.")
BUST = "Bust: the same full bust size and shape as before; do not make the bust smaller or flatter when the outfit changes."

STYLE_IDS = ["b0ad527b-8319-4e96-b84b-27039df5d960", "2c51599a-5c47-4879-b56b-d9e07f30686c"]

# 틀린 적 있는 말(그림 규칙에서 금지)
FORBIDDEN = [
    (r"copy only the drawing style", "그림체만 따르라고 하면 비율이 빠짐(12/4 영등)"),
    (r"\b\d(\.\d)?\s*heads?\b", "숫자 비율 금지(11/28)"),
    (r"head[- ]to[- ]body ratio of \d", "숫자 비율 금지"),
    (r"\b(glowing|pastel|pale|soft glow)\b", "칠을 바꾸는 말 금지(0절)"),
    (r"covers? (the )?(chest|bust) (completely|fully)", "가슴을 다 덮는 옷 금지"),
    (r"standing on a cloud", "구름 습관 금지(11/27)"),
    (r"front[- ]facing face|facing the viewer directly", "정면 얼굴 금지(0절)"),
]
REQUIRED = [
    ("moonlight gekiga style", "그림체 고정 문장"),
    ("fixed standard for BODY PROPORTIONS", "비율 고정 문장"),
    ("NATURAL BALANCED BODY", "자연스러운 몸 문장"),
    ("covers about 60-65% of the bust", "노출 문장"),
    ("bare midriff", "배 드러냄"),
    ("hips lightly covered", "엉덩이 살짝"),
    ("do not make the bust smaller", "가슴 크기 유지"),
]


def build(cfg):
    kind = cfg["종류"]
    parts = [STYLE]
    refs = []
    if kind != "새캐릭터":
        refs.append(cfg["첫참고"])
        parts.append(FIRST)
    refs += STYLE_IDS
    parts.append(f"Character: {cfg['이름']}." + (f" Face and hair: {cfg['얼굴']}" if cfg.get("얼굴") else ""))
    parts.append(f"Composition: {cfg['구도']}")
    if cfg.get("투명"):
        parts.append("Transparent background, no background.")
    parts.append(f"Outfit: {cfg['의상']}")
    parts.append(EXPO.format(where=cfg["드러나는곳"]))
    parts.append(BUST)
    if cfg.get("무기"):
        parts.append(f"Weapon: {cfg['무기']}")
    parts.append(NATURAL)
    parts.append("No text, no watermark.")
    return "\n\n".join(parts), refs


def check(prompt, refs, kind, ratio=None, transparent=None):
    bad = []
    low = prompt.lower()
    for pat, why in FORBIDDEN:
        if re.search(pat, low):
            bad.append(f"금지 말: /{pat}/ — {why}")
    for key, why in REQUIRED:
        if key.lower() not in low:
            bad.append(f"빠짐: {why} ({key})")
    need = 2 if kind == "새캐릭터" else 3
    if len(refs) != need:
        bad.append(f"참고 장수 {len(refs)}장 — {kind}는 {need}장")
    if refs[-2:] != STYLE_IDS:
        bad.append("기준 두 장(T3_front·S4)이 뒤 두 자리에 없음")
    if kind != "새캐릭터" and "FIRST reference image" not in prompt:
        bad.append("첫 참고(그 캐릭터 확정 그림) 설명 문장 없음")
    if re.search(r"spear|halberd|trident|glaive|월도|창", low) and "longer than her whole body height" not in low and "longer than his whole body height" not in low:
        bad.append("긴 무기 길이 문장 없음(3순위)")
    if kind == "기존_게임그림" and not transparent:
        bad.append("게임 그림은 투명 배경(background: transparent)")
    if transparent and "transparent background" not in low:
        bad.append("투명 배경 문장 없음")
    return bad


def main():
    if len(sys.argv) >= 3 and sys.argv[1] == "만들기":
        cfg = json.load(open(sys.argv[2], encoding="utf-8"))
        prompt, refs = build(cfg)
        bad = check(prompt, refs, cfg["종류"], cfg.get("화면비"), cfg.get("투명"))
        print(json.dumps({"prompt": prompt, "refs": refs, "aspect_ratio": cfg.get("화면비"),
                          "background": "transparent" if cfg.get("투명") else None, "점검": bad or "통과"},
                         ensure_ascii=False, indent=1))
        sys.exit(1 if bad else 0)
    if len(sys.argv) >= 5 and sys.argv[1] == "점검":
        prompt = open(sys.argv[2], encoding="utf-8").read()
        refs = ["x"] * int(sys.argv[3])
        refs[-2:] = STYLE_IDS
        bad = check(prompt, refs, sys.argv[4], None, len(sys.argv) > 6 and sys.argv[6] == "투명")
        print("\n".join(bad) if bad else "통과")
        sys.exit(1 if bad else 0)
    print(__doc__)


if __name__ == "__main__":
    main()
