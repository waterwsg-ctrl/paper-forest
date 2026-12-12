# 纸艺森林探险 · 点点的暗号

**[打开互动故事，跟小禾出发 →](https://waterwsg-ctrl.github.io/paper-forest/)**

木路牌上钉着一封豆子大的求助信。迷路的萤火虫点点想找到妈妈，可是天黑了，整片森林都在发光。你能认出她们的暗号吗？

[![小禾在纸艺森林里遇见点点](preview.jpg)](https://waterwsg-ctrl.github.io/paper-forest/)

等森林展开，选择「跟小禾出发」就能看完九场对话和最后的回信。全程约四分钟，请使用支持 WebGL 2 的手机或电脑浏览器。

- **听故事**　点气泡进入下一句，右上角可以暂停、继续或开关配音。
- **自己走**　使用方向键、WASD 或触屏圆盘。想继续剧情时，选择「自动带路」。
- **看风景**　拖动场景调整镜头，也可以手动切换日光和暮色。

## 本地运行

网页和全部运行资源都在 `docs/`，无需安装 npm 依赖或配置语音服务。在仓库根目录运行

```sh
python3 -m http.server 8340 --bind 127.0.0.1 --directory docs
```

打开 [http://127.0.0.1:8340/](http://127.0.0.1:8340/)。页面使用 ES 模块，请通过 HTTP 访问。

## 修改故事

| 文件 | 用途 |
| --- | --- |
| [story.js](docs/story.js) · [layout.js](docs/layout.js) | 九个停靠点、台词、阅读时长与行走路线 |
| [scene.js](docs/scene.js) · [props.js](docs/props.js) | 镜头、昼夜变化、道具与萤火虫的闪光节奏 |
| [art.js](docs/art.js) · [hero.js](docs/hero.js) | 纸艺图案与主角动作 |
| [dialogue.js](docs/dialogue.js) · [portraits.js](docs/portraits.js) | 对话框、换行与说话者头像 |
| [clips.js](docs/clips.js) · [narration.js](docs/narration.js) | 配音索引、播放与暂停 |

配音使用火山引擎豆包语音合成 2.0 预先生成，共 38 句主线对白、17 句探索对白和 1 封回信。修改台词时，请同步更新 `clips.js` 中的角色名、原文、时长和文件名，并在 `docs/voice/` 中放入相应录音。最后一条录音用于片尾回信。

使用 GitHub Pages 部署时，在仓库的 **Settings → Pages** 选择 **Deploy from a branch**，指定 `main` 分支的 `/docs` 目录并保存。

## 致谢与许可

- 本项目的原创程序代码采用 [MIT 许可](LICENSE)。故事文本、插画、预览图和配音素材不在该代码许可范围内。
- 纸艺、折叠、光影及行走系统基于 Shikhar 的 [Papercraft](https://github.com/xikhar/papercraft)，包含改编的 `harness.js` 及随附库，保留 [MIT 许可](docs/lib/LICENSE-papercraft.txt)。
- 3D 渲染使用 [Three.js](https://threejs.org/)，保留 [MIT 许可](docs/lib/LICENSE-three.txt)。
- 对话字体使用[霞鹜文楷](https://github.com/lxgw/LxgwWenKai)的网页子集，遵循 [SIL OFL 1.1](docs/lib/LICENSE-LXGWWenKai.txt)。
