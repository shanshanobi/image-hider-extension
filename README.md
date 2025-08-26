# 图片隐藏器 (Image Hider)

一个 Chrome 浏览器扩展，可以一键隐藏网页中的所有图片。

## 功能特性

- 🖼️ 隐藏网页中的所有图片类型：
  - `<img>` 标签
  - CSS 背景图片
  - SVG 图像
  - Canvas 图像
- 🌍 支持多语言：中文和英文
- 💾 记住用户设置
- ⚡ 快速切换开关

## 多语言支持

本扩展支持以下语言：

- **中文 (zh_CN)** - 默认语言
- **English (en)** - 英文

### 切换语言

1. 点击扩展图标打开弹出窗口
2. 在语言选择器中选择你喜欢的语言
3. 页面会自动重新加载并应用新语言

## 安装方法

1. 下载或克隆此项目到本地
2. 打开 Chrome 浏览器，进入 `chrome://extensions/`
3. 开启"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择项目文件夹

## 使用方法

1. 在任意网页上点击扩展图标
2. 使用开关按钮来隐藏或显示图片
3. 选择你喜欢的语言

## 文件结构

```
image-hider-extension/
├── _locales/                 # 国际化文件
│   ├── zh_CN/
│   │   └── messages.json     # 中文语言文件
│   └── en/
│       └── messages.json     # 英文语言文件
├── icons/                    # 扩展图标
├── manifest.json             # 扩展配置文件
├── popup.html               # 弹出窗口HTML
├── popup.css                # 弹出窗口样式
├── popup.js                 # 弹出窗口逻辑
├── background.js            # 后台脚本
├── content.js               # 内容脚本
└── README.md                # 说明文档
```

## 技术实现

- 使用 Chrome Extension Manifest V3
- 支持 Chrome i18n API 进行国际化
- 使用 Chrome Storage API 保存用户设置
- 通过 CSS 样式隐藏图片元素

## 许可证

MIT License
