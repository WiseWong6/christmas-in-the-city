# Christmas in the City · 圣诞的城市

<p align="center">
  <a href="https://github.com/WiseWong6/christmas-in-the-city"><img src="https://img.shields.io/github/stars/WiseWong6/christmas-in-the-city?style=social" alt="Christmas in the City · GitHub Stars"></a>
  <br><br>
  <strong>WebGL 2</strong>　·　8 个街区　·　15 段镜头　·　24 个取景角度
</p>

<p align="center">
  <a href="https://github.com/WiseWong6/christmas-in-the-city/archive/refs/heads/main.zip"><strong>下载源码 / Download ZIP</strong></a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="#进城走走">进城走走</a> ·
  <a href="#操作指南">操作指南</a> ·
  <a href="#源码导览">源码导览</a> ·
  <a href="#关于作者">关于作者</a>
</p>

黄色电车从圣诞树前驶过。如果站到树下，转过身去，镜头背后又是什么样子？

这是一座用 JavaScript 和 WebGL 2 画出来的意大利冬日小城。你可以花一分钟看完这部短片，也可以走进画面，过石桥，爬上积雪的台阶，等夜市亮灯。

建筑、行人、河面的倒影和落雪都由浏览器实时绘制。取景器和漫游共用同一座城。

*Watch a one-minute winter short, then step into the streets and explore on foot. Every scene is drawn in real time. Download the ZIP, extract it and open `index.html` in a WebGL 2 browser. The city runs offline.*

## 快速开始

1. [下载源码](https://github.com/WiseWong6/christmas-in-the-city/archive/refs/heads/main.zip)，解压整个文件夹。
2. 用支持 WebGL 2 的桌面浏览器打开根目录的 [index.html](index.html)，进入「圣诞邮城」取景器。看到大教堂和黄色电车，短片就开始了。
3. 点击「进城漫游」，或直接打开 [漫游/index.html](漫游/index.html)，进入「圣诞的城市」。点左上角的街区名可以打开地图，地图下方能返回取景器。

也可以用 Git 下载。

```sh
git clone https://github.com/WiseWong6/christmas-in-the-city.git
```

无需安装依赖或启动服务器。仓库只提供网页源码，离线播放为静音，无需视频、图片、音频或模型文件。

## 进城走走

**站到台阶上，回头看广场。** 在取景器里按 `6`，再按两次 `V`。刚才从正面看到的台阶到了脚下，能看到行人沿着弧形石阶往下走。按住 `Shift` 拖动鼠标，绕着广场找一个喜欢的角度。

**沿着水巷走到对岸。** 进入漫游，按 `2` 到水巷石桥。拖动画面转向，用 `W` 往前走。迷路时按 `R` 回到附近街口，或者点地图上的编号直接换一站。

**等旋转木马亮起来。** 在漫游里按 `7` 去圣诞夜市。按 `N` 可以在同一位置看白天和夜晚。按 `G` 跟随镜头飞过屋顶，再按一次就能落回街头。

| 按键 | 街区 | 按键 | 街区 |
| --- | --- | --- | --- |
| 1 | 大教堂广场 | 5 | 老城石宫 |
| 2 | 水巷石桥 | 6 | 阶梯广场 |
| 3 | 雪山村镇 | 7 | 圣诞夜市 |
| 4 | 拱廊商街 | 8 | 玻璃长廊 |

## 操作指南

| 操作 | 取景器 | 进城漫游 |
| --- | --- | --- |
| `1` – `8` | 暂停在对应街区的镜头 | 到达对应街口 |
| `M` | 俯瞰全城，点击地标取景 | 打开或关闭地图 |
| `G` | 沿 68 秒航线环城飞行 | 从附近起飞，再按一次落地 |
| `H` | 隐藏或恢复界面 | 隐藏或恢复界面 |
| `W A S D` | 按 `F` 进入自由取景后移动，`Q` 下降，`E` 上升 | 步行，按住 `Shift` 加速 |
| 拖动、滚轮 | 自由取景时转向、前后移动 | 环顾、调节视野 |

取景器里，空格播放或暂停，`←` / `→` 逐帧查看，`V` 轮换街道、反向和高处三个视角，`Esc` 返回短片。自由取景允许穿过建筑，想沿路行走请切到漫游。

触屏漫游时，左手拖动摇杆行走，右手拖动画面转向，双指捏合调整视野。右上角切换昼夜，右下角起飞或落地。

## 源码导览

| 想改什么 | 从哪里开始 |
| --- | --- |
| 镜头顺序与时长 | [montaggio.js](montaggio.js) 记录 15 段镜头的起始帧。全片 1,435 帧，24 fps，约 59.79 秒。 |
| 机位和飞行路线 | [camera.js](camera.js) 中的 `take` 决定每帧的镜头，`perspectives` 保存额外机位，`airRoute` 控制飞越路线。 |
| 城市布局 | [city.js](city.js) 的 `sites` 标出八个街区的原点。[stairs.js](stairs.js) 生成阶梯，[galleria.js](galleria.js) 搭建玻璃长廊。 |
| 材质、倒影与落雪 | [atelier.js](atelier.js) 生成纹理，[engine.js](engine.js) 负责投影、水面反射、纸纹和雪粒。 |
| 人物和交通 | [figures.js](figures.js) 绘制人物，[passi.js](passi.js) 控制步态，[life.js](life.js) 绘制电车等街景元素。 |
| 交互与行走 | [play.js](play.js) 管理取景器。[tour.js](漫游/tour.js) 处理漫游输入，[streets.js](漫游/streets.js) 判断道路、高差和碰撞，[renderer.js](漫游/renderer.js) 控制街景细节。 |

想看一座广场怎么从线稿变成彩色街景，可以在本地取景器地址末尾加上 `?frame=890`，回车后按空格播放。对应的代码在 [camera.js](camera.js) 的 `cue === 9` 分支。

## 关于作者

我是 **@歪斯Wise**，平时分享 AI 创作、代码动画和视觉设计。想看更多作品和制作过程，可以在[小红书](https://www.xiaohongshu.com/user/profile/61f3ea4f000000001000db73)或 [X / Twitter](https://x.com/killthewhys) 关注我。

<a href="https://www.xiaohongshu.com/user/profile/61f3ea4f000000001000db73">
  <img src="https://raw.githubusercontent.com/WiseWong6/wise-ppt/f975e988f9453a0f3ee56166b7d1ce595662ca64/assets/social/xiaohongshu-card.jpg" width="220" alt="歪斯Wise 的小红书名片，点击或扫码关注">
</a>

## Star 增长趋势 / Star History

喜欢这座雪城，欢迎在[仓库首页](https://github.com/WiseWong6/christmas-in-the-city)右上角点一颗 **Star**，下次想回来逛逛就能找到它。

<a href="https://www.star-history.com/?repos=WiseWong6%2Fchristmas-in-the-city&amp;type=date&amp;legend=top-left">
  <img src="https://api.star-history.com/svg?repos=WiseWong6/christmas-in-the-city&amp;type=date&amp;legend=top-left" width="100%" alt="Christmas in the City 的 GitHub Star 增长趋势">
</a>

## 许可 / License

[MIT License](LICENSE) © 2026 Wise Wong
