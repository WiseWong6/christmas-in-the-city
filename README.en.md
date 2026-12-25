# Christmas in the City

<p align="center">
  <a href="README.md">简体中文</a> · <strong>English</strong>
</p>

<p align="center">
  <a href="https://github.com/WiseWong6/christmas-in-the-city"><img src="https://img.shields.io/github/stars/WiseWong6/christmas-in-the-city?style=social" alt="Christmas in the City · GitHub Stars"></a>
  <br><br>
  <strong>WebGL 2</strong> · 8 neighborhoods · 15 shots · 24 alternate views
</p>

<p align="center">
  <a href="https://github.com/WiseWong6/christmas-in-the-city/archive/refs/heads/main.zip"><strong>Download ZIP</strong></a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#explore-the-city">Explore the city</a> ·
  <a href="#controls">Controls</a> ·
  <a href="#source-guide">Source guide</a> ·
  <a href="#about-me">About me</a>
</p>

A yellow tram rolls past the Christmas tree. If you stood under the branches and turned around, what would you see behind the camera?

Spend a minute watching a winter short set in a fictional Italian town. Then step into the scene, cross the stone bridge, climb the snowy steps and watch the Christmas market light up.

The film and the walking tour share the same city. Your browser draws the buildings, pedestrians, reflections and falling snow in real time using JavaScript and WebGL 2.

## Quick start

1. [Download the ZIP](https://github.com/WiseWong6/christmas-in-the-city/archive/refs/heads/main.zip) and extract the entire folder.
2. Open the top-level [index.html](index.html) in a desktop browser with WebGL 2 support. The film starts playing in the viewfinder, with the cathedral and yellow tram in view.
3. Click **进城漫游** (Explore the city) or open [漫游/index.html](漫游/index.html) directly. Tap the neighborhood name at the top left to open the map. Select **返回取景器** (Back to viewfinder) at the bottom to return to the film.

You can also clone the repository with Git.

```sh
git clone https://github.com/WiseWong6/christmas-in-the-city.git
```

The city runs offline with no installation or local server. Playback is silent. All visuals come from code, so you don't need any video, image, audio or 3D model files.

## Explore the city

**Look back from the steps.** In the viewfinder, press `6`, then `V` twice. The steps that filled the frame are now beneath your feet. Watch people descend the curved staircase, or hold `Shift` and drag to orbit the square.

**Cross the canal.** In the walking tour, press `2` to start at the stone bridge. Drag to turn and hold `W` to move forward. If you get lost, press `R` to return to a nearby street entrance or pick a numbered stop on the map.

**Watch the carousel light up.** Press `7` in the walking tour to visit the Christmas market. Press `N` to switch between day and night on the spot. Press `G` to fly over the rooftops, then press it again to land.

The interface is in Chinese. Match the numbers or names below to the map and the viewfinder.

| Key | Neighborhood | Key | Neighborhood |
| --- | --- | --- | --- |
| 1 | Cathedral Square · 大教堂广场 | 5 | Old Town Palace · 老城石宫 |
| 2 | Canal Bridge · 水巷石桥 | 6 | Staircase Square · 阶梯广场 |
| 3 | Alpine Village · 雪山村镇 | 7 | Christmas Market · 圣诞夜市 |
| 4 | Shopping Arcades · 拱廊商街 | 8 | Glass Galleria · 玻璃长廊 |

## Controls

| Input | Viewfinder | Walking tour |
| --- | --- | --- |
| `1` – `8` | Pause on a shot of that neighborhood | Jump to its street entrance |
| `M` | See the city from above and select a landmark | Open or close the map |
| `G` | Follow a 68-second flight around the city | Take off nearby or land |
| `H` | Hide or show the controls | Hide or show the controls |
| `W A S D` | Press `F` for free camera, then move. Use `Q` to descend and `E` to rise. | Walk. Hold `Shift` to move faster. |
| Drag / scroll | Turn / move forward or backward in free camera mode | Look around / adjust the field of view |

In the viewfinder, press `Space` to play or pause. Use `←` and `→` to step through the film one frame at a time. Press `V` to cycle through street level, reverse and overhead views. Press `Esc` to return to the film. The free camera can pass through buildings. Choose the walking tour to stay on the streets.

On a touchscreen, use the joystick on the left to walk, drag on the right to look around and pinch to change the field of view. The day and night toggle is at the top right. The flight button is at the bottom right.

## Source guide

| What to change | Where to start |
| --- | --- |
| Editing and timing | [montaggio.js](montaggio.js) lists the first frame of each of the 15 shots. The film runs for 1,435 frames at 24 fps, or 59.79 seconds. |
| Cameras and flight path | In [camera.js](camera.js), `take` sets the camera for each frame, `perspectives` holds the alternate views and `airRoute` defines the flight path. |
| City layout | In [city.js](city.js), `sites` sets the origin of each neighborhood. [stairs.js](stairs.js) builds the steps and [galleria.js](galleria.js) builds the glass arcade. |
| Materials, reflections and snow | [atelier.js](atelier.js) generates textures. [engine.js](engine.js) handles projection, water reflections, paper grain and snowflakes. |
| People and traffic | [figures.js](figures.js) draws the characters, [passi.js](passi.js) controls their gait and [life.js](life.js) draws the tram and other street details. |
| Interaction and movement | [play.js](play.js) runs the viewfinder. In the walking tour, [tour.js](漫游/tour.js) handles input, [streets.js](漫游/streets.js) checks walkable surfaces, elevation and collisions, and [renderer.js](漫游/renderer.js) adjusts the level of detail. |

To watch a pencil sketch turn into a full-color street scene, append `?frame=890` to the local viewfinder URL, press Enter, then press Space. Look for `cue === 9` in [camera.js](camera.js) to see how it works.

## About me

I'm **Wise Wong (@歪斯Wise)**. I share my work in AI, animation and visual design, along with the code and process behind it. Find me on [Xiaohongshu](https://www.xiaohongshu.com/user/profile/61f3ea4f000000001000db73) or [X / Twitter](https://x.com/killthewhys).

<a href="https://www.xiaohongshu.com/user/profile/61f3ea4f000000001000db73">
  <img src="https://raw.githubusercontent.com/WiseWong6/wise-ppt/f975e988f9453a0f3ee56166b7d1ce595662ca64/assets/social/xiaohongshu-card.jpg" width="220" alt="Click or scan to follow Wise Wong on Xiaohongshu">
</a>

## Star History

<a href="https://www.star-history.com/?repos=WiseWong6%2Fchristmas-in-the-city&amp;type=date&amp;legend=top-left">
  <img src="https://api.star-history.com/svg?repos=WiseWong6/christmas-in-the-city&amp;type=date&amp;legend=top-left" width="100%" alt="GitHub Star History for Christmas in the City">
</a>

## License

[MIT License](LICENSE) © 2026 Wise Wong
