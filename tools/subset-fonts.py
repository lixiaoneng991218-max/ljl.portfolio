#!/usr/bin/env python3
"""按站内实际用字重新生成 Noto Sans SC 子集。

用法（在仓库根目录执行）：
    python tools/subset-fonts.py [完整字体路径]

默认读取 ./NotoSansSC-full.ttf，输出 assets/fonts/noto-sans-sc.woff2。
完整字体可临时下载，不必提交到仓库：
    curl -L -o NotoSansSC-full.ttf "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf"
"""

import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "assets", "fonts", "noto-sans-sc.woff2")

# 固定包含的字符：ASCII、Latin-1、中文标点、全角符号
BASE_RANGES = [
    (0x20, 0x7E),
    (0xA0, 0xFF),
    (0x2000, 0x206F),
    (0x3000, 0x303F),
    (0xFF00, 0xFF65),
]


def collect_chars():
    chars = set()
    for lo, hi in BASE_RANGES:
        chars.update(chr(c) for c in range(lo, hi + 1))

    targets = []
    for name in os.listdir(ROOT):
        if name.endswith(".html"):
            targets.append(os.path.join(ROOT, name))
    js_dir = os.path.join(ROOT, "assets", "js")
    if os.path.isdir(js_dir):
        for name in os.listdir(js_dir):
            if name.endswith(".js"):
                targets.append(os.path.join(js_dir, name))

    for path in targets:
        with open(path, encoding="utf-8", errors="ignore") as fh:
            text = fh.read()
        text = re.sub(r"<[^>]*>", " ", text)          # 去掉标签
        text = re.sub(r"\\u([0-9a-fA-F]{4})", lambda m: chr(int(m.group(1), 16)), text)
        for ch in text:
            if ord(ch) > 0x2E7F:
                chars.add(ch)
    return chars


def main():
    font = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "NotoSansSC-full.ttf")
    if not os.path.exists(font):
        sys.exit(f"找不到完整字体文件：{font}\n请先下载，见文件头注释。")

    chars = collect_chars()
    text = "".join(sorted(chars))
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as fh:
        fh.write(text)
        text_file = fh.name

    print(f"字符数：{len(text)}（其中中文 {sum(1 for c in text if ord(c) > 0x2E7F)}）")

    cmd = [
        sys.executable, "-m", "fontTools.subset", font,
        f"--text-file={text_file}",
        "--flavor=woff2",
        f"--output-file={OUT}",
        "--layout-features=*",
        "--notdef-glyph", "--notdef-outline", "--recommended-glyphs",
        "--drop-tables+=DSIG",
        "--name-IDs=*",
    ]
    subprocess.run(cmd, check=True)
    os.unlink(text_file)

    size = os.path.getsize(OUT)
    print(f"已生成：{OUT}  {size} 字节 ({size/1024:.0f} KB)")


if __name__ == "__main__":
    main()
