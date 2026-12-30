# 防空发展史 · 静态站点

按“陆基 / 海基 / 空基”三个作战域整理的防空发展史静态站点。双击 `index.html` 即可离线打开。

## 规模

- 3 个作战域：陆基 22、海基 16、空基 9，共 47 个型号页
- 14 个国家/地区页
- 163 个静态 HTML 页面
- 54 张展示图（已统一加“防空发展史”水印；原图在 `../参考资料/原图/`，不随发布包分发）
- 首页：8 个最新型号随机轮播 + 14 张代表型号卡片

## 页面结构

```text
index.html                                     首页
domains/<domain>/index.html                    作战域页（land / naval / air）
domains/<domain>/<country>/index.html          国家页
domains/<domain>/<country>/<model>/index.html  型号概览
domains/<domain>/<country>/<model>/content.html  型号详解
domains/<domain>/<country>/<model>/gallery.html  高清大图
world/index.html                               世界防空矩阵
compare.html                                   对比系统
gallery/index.html                             总图包
methodology.html                               研究方法
```

## 数据文件

- `assets/data/systems.js`：对比系统 47 条
- `assets/data/featured.js`：首页代表型号卡片 14 条
- `assets/data/hero.js`：首页轮播 8 条
- `assets/data/variants.js`：国家页子型号下拉目录
- `assets/images/<model>/`：型号展示图（水印版）
- `参考资料.md`：逐型号来源 + 逐图片清单

## 打开方式

直接双击 `index.html`。如果浏览器限制本地文件，在 `网站/` 下运行：

```bash
python3 -m http.server 8000
# http://127.0.0.1:8000/
```

## 图片规则

- 只用确认型号、无水印的公开图；没有就留空。
- 铠甲-M（Pantsir-M）无确认型号无水印图，页面留空。
- S-500 公开图 900×600，裁去右上角俄军徽标后 780×580，标“低清”。
- 展示图统一加“防空发展史”水印；原图在 `../参考资料/原图/`。

## 常见问题

**为什么同一国家出现多次？**
同一国家在陆基/海基/空基里是独立的国家页；比如中国陆基和中国海基装备线完全不同。

**为什么对比表里空基的速度只有 0.6–0.8 Mach？**
空基的“射程/射高/速度”是探测距离/巡逻高度/平台巡航速度，不与拦截弹直接比较。

**数据能直接引用吗？**
是公开资料整理，标注了来源与置信度；关键数据请回到原始来源核对。

## 版本

- v1.0.0（2026-12-14）：初版；3 作战域、14 国家页、47 型号页、世界矩阵、对比系统、总图包、研究方法；54 张公开图（水印版）。
