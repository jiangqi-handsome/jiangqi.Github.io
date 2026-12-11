
# 前端交互与视觉效果实验室

> 收集 HTML、CSS、JavaScript、Canvas、SVG、WebGL 与 Three.js 的练习作品和可交互小实验。

这里按效果和技术分类整理了前端组件、动画、图形实验与常用函数，适合浏览源码、复用灵感或继续扩展。

## ✨ 项目内容

| 分类 | 内容 |
| --- | --- |
| [交互组件](src/Component/) | 卡片、按钮、导航栏、汉堡菜单、主题切换与登录界面 |
| [轮播与加载](src/javaScript_UlCode/) | 左右轮播、循环轮播、加载动画 |
| [动画与函数](src/function/) | 缓动、节流、防抖及其他 JavaScript 小函数 |
| [Canvas](src/canvas/) | 粒子效果 |
| [SVG](src/svg/) | 磨砂玻璃与流体扭曲效果 |
| [GSAP](src/GSAP/) | GSAP 动画实验 |
| [Three.js](src/three/) | 3D 几何体、环绕球体与银河背景 |
| [WebGL](src/webGL/) · [Shader](src/native-webgl-shaders/) | WebGL 与原生着色器实验 |
| [学习笔记配图](docs/image/) | CSS、JavaScript、Canvas、SVG 等知识整理 |

## 🎨 效果示例

- [3D 卡片](src/Component/3d-Card.html) · [卡片翻转](src/Component/Card-flip-effect.html) · [按钮动画](src/Component/Button-animation.html)
- [图标导航栏](src/Component/Icon-Navigation-Bar.html) · [CSS 主题切换](src/Component/Thems-Switching__CSS.html) · [JavaScript 主题切换](src/Component/Thems-Switching__javaScript.html)
- [粒子效果](src/canvas/Particle_effects.html) · [SVG 磨砂效果](src/svg/Frosted-dlass.html) · [SVG 流体扭曲](src/svg/flud-distortion.html)
- [3D 几何体旋转](src/three/3D-Geometric_model_rotation.html) · [银河背景](src/three/3d-Galaxy_background/Galaxy.html) · [WebGL 矩形](src/webGL/Rectangle.html)

## 🚀 如何预览

大多数示例是独立的 HTML 页面。可直接打开对应文件；若页面使用模块或本地资源，请在仓库根目录启动静态服务器：

```bash
python3 -m http.server 8000
```

然后在浏览器打开 `http://localhost:8000/`，进入 `src/` 并选择想查看的示例。

## 📁 目录结构

```text
docs/       学习记录与知识配图
public/     静态资源
src/
  Component/          交互组件
  GSAP/               GSAP 动画
  canvas/             Canvas 实验
  function/           JavaScript 函数
  javaScript_UlCode/  轮播与加载效果
  native-webgl-shaders/ WebGL / Shader 实验
  sass/               Sass 样式练习
  svg/                SVG 效果
  three/              Three.js 场景
  webGL/              WebGL 示例
```

## 🧰 技术

以原生 HTML、CSS、JavaScript 为主，并包含 Sass、GSAP、Canvas、SVG、WebGL 和 Three.js 相关示例。各示例以目录中的 HTML 文件为入口。
