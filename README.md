<p align="center">
  <a href="https://musicten.github.io/vow/"><img src="docs/assets/vow.svg" width="94" alt="哇哦 · vow"></a>
</p>
<h1 align="center">哇哦 · vow</h1>
<p align="center">把原片和精修照放在一起，看清每一处变化。</p>
<p align="center">
  <a href="https://musicten.github.io/vow/"><strong>打开在线对比</strong></a> ·
  <a href="https://github.com/MusicTen/vow/archive/refs/heads/main.zip">下载离线版</a> ·
  <a href="#english">English</a>
</p>

[![哇哦的婚纱照对比界面，拖动分隔线可对照同一张照片的原片与精修效果](docs/assets/preview.jpg)](https://musicten.github.io/vow/)

影楼交付的精修照常常改过文件名。想看眼周提亮了多少、头纱纹理有没有保留，先得从几百张原片里找回同一张。**哇哦**会根据画面内容为两边的照片配对。拖动分隔线，就能在同一个位置来回看。

打开页面即可试用六组 AI 婚纱照示例。导入自己的照片时，应用只展示你提供的文件，不会自动修图或改写原件。

## 第一次选片

1. 点击右上角的 **双文件夹配对**。左边选择原图文件夹，右边选择修图文件夹，也可以把文件夹分别拖进对应区域。子文件夹里的照片也会一起读取。
2. 点击 **开始配对**。即使原片叫 `DSC_1088.jpg`、精修照叫 `海边婚礼.jpg`，也可以按画面匹配。配对完成后会替换当前列表。
3. 拖动分隔线查看同一位置的变化。双击放大，再拖动画面查看细节。遇到明显裁剪或重新构图，切换到 **并排对比** 更容易看全图。
4. 优先检查 **待核对**。在 **管理配对** 中，可以拆开误配的照片、合并落单的原片与精修照，再点击 **保存配对**。

> 想固定原片在左、精修在右，请使用 **双文件夹配对**。直接把两个文件夹拖到主画布会混合导入，找不到相似画面时还会尝试按名称或顺序分组。

## 如何判断配对结果

| 界面提示 | 含义与建议 |
| --- | --- |
| 相似度百分比 | 表示两张照片的画面相似程度，不能用来评价修图质量。 |
| 待核对 | 有多个接近的候选，或匹配把握较低。连拍时可放大查看眼神、手势和头纱位置。 |
| 仅原图 / 仅修图 | 双文件夹模式下没有找到合适的另一张，仍会保留在列表中。 |

配对先比较缩略图的明暗分布，再核对边缘和可能的裁剪区域。双文件夹模式只跨文件夹一对一匹配，文件名相同也不会强行配对。大幅裁剪、换背景和相似连拍可能造成漏配或误配。对比时两张照片同步缩放，应用不会自动校正人物位置。

## 快捷键

| 操作 | 快捷键 |
| --- | --- |
| 上一组 / 下一组 | ← / → |
| 移动分隔线 | 聚焦分隔线后按 ← / →，按住 Shift 加快移动 |
| 查看完整一侧 | 聚焦分隔线后按 Home / End |
| 交换左右显示 | X |
| 放大 / 缩小 / 适应画布 | + / − / 0，也可滚轮缩放 |
| 进入全屏 / 退出 | F / Esc |

## 隐私与离线使用

- 在线版从 GitHub Pages 加载应用和内置示例。用户选择的照片在浏览器内处理，应用不上传照片、文件名或配对结果。
- **刷新或关闭页面会清空本次导入和配对。** 保存配对只对当前页面生效。浏览器允许时，应用会记住语言和深浅主题。
- [下载仓库 ZIP](https://github.com/MusicTen/vow/archive/refs/heads/main.zip)，解压后双击 `docs/index.html` 即可离线使用。请保留整个 `docs` 文件夹。
- 建议在桌面浏览器中选择文件夹。若设备不支持文件夹选择，可以用 **导入图片**。能否打开 HEIC、RAW 等格式取决于浏览器，可先导出为 JPEG 或 PNG。

## 开发与部署

应用使用原生 HTML、CSS 和 JavaScript，无需安装前端依赖或构建。修改 `docs/` 后可直接打开页面，也可以从仓库根目录启动本地静态服务。

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

打开 [本地预览](http://127.0.0.1:8080/)。使用 Node.js 20 或更新版本运行配对测试。

```sh
node --test tests/*.test.mjs
```

| 文件 | 用途 |
| --- | --- |
| `docs/index.html`、`docs/style.css` | 页面结构、响应式布局和主题 |
| `docs/pairing.js` | 画面特征提取、相似度计算与配对 |
| `docs/app.js` | 文件导入、手动配对、对比操作、中英文界面 |
| `docs/assets/samples.js` | 六张内置示例底图，供浏览器离线生成对比效果 |
| `tests/pairing.test.mjs` | 使用合成图案验证配对逻辑，无需个人照片 |

GitHub Pages 从 `main` 分支的 `/docs` 目录发布。提交到这个目录的内容会公开，请勿放入客户照片或个人相册。

## 许可证

本项目采用 [MIT 许可证](LICENSE)。Copyright © 2026 MusicTen。

## English

[Open vow](https://musicten.github.io/vow/) to compare original wedding photos with their retouched versions. Select **EN** in the top bar, then choose **Pair folders**. Pick originals on the left and edits on the right. The app pairs photos by visual similarity even when filenames have changed.

Drag the divider to inspect skin texture, fabric or lighting. Use **Side by side** for different crops. Check uncertain pairs manually, especially for burst shots. You can try all six built-in AI examples before opening your own photos.

Photos stay in your browser. Reloading clears the session. To work offline, [download the ZIP](https://github.com/MusicTen/vow/archive/refs/heads/main.zip), extract it and open `docs/index.html` with the rest of the folder intact.

[MIT License](LICENSE) · Copyright © 2026 MusicTen.
