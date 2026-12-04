# 自托管字体说明

本站原本通过 Google Fonts CDN 加载字体。V1.2 起改为本地同源加载，消除外部依赖与渲染阻塞。

## 文件清单

| 文件 | 字体 | 字重 | 来源 |
|---|---|---|---|
| `dm-sans-latin.woff2` | DM Sans（可变字体） | 400–600 | Google Fonts `dmsans` v17 |
| `dm-sans-latin-ext.woff2` | DM Sans 拉丁扩展区 | 400–600 | 同上 |
| `italiana-latin.woff2` | Italiana | 400 | Google Fonts `italiana` v21 |
| `noto-sans-sc.woff2` | Noto Sans SC（子集，可变） | 400–500 | Google Fonts `notosanssc` v41，按本站字符集裁剪 |

`OFL-*.txt` 为各字体的 SIL Open Font License 许可证原文，随字体一同分发。

## 字符覆盖

`noto-sans-sc.woff2` 覆盖 1007 个字符（含全站所有中文、数字、标点），由页面实际渲染的文本提取而来，不是全量字体。

## 更新字体子集

站内新增较多中文内容、且出现了字体回退（新字符显示为系统字体）时，重新生成子集：

```bash
# 1. 安装工具
pip install fonttools brotli

# 2. 下载完整可变字体（约 17MB，无需提交到仓库）
curl -L -o NotoSansSC-full.ttf \
  "https://cdn.jsdelivr.net/gh/google/fonts@main/ofl/notosanssc/NotoSansSC%5Bwght%5D.ttf"

# 3. 收集字符并生成子集（脚本会扫描全站 HTML/JS 文本）
python tools/subset-fonts.py
```

`tools/subset-fonts.py` 会输出 `assets/fonts/noto-sans-sc.woff2` 并打印字符覆盖率，覆盖率应为 100%（换行符与 `✕` 除外，原字体本身不含该符号）。

## 注意

- 若临时新增文字后忘记重新生成子集，浏览器会自动回退到 PingFang SC / 微软雅黑，页面不会报错，只是字形略有差异。上线前建议跑一次脚本。
- 不要改动手写体 `font-family` 名称（`DM Sans` / `Italiana` / `Noto Sans SC`），页面 CSS 依赖这些名称。
