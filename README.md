# 色笺 · Chroma Note

微信小程序：选择 1–5 张图片，在本机完成色彩与画面特征分析，生成关于「质感、构图、情绪」的风格读解，并推荐同频的电影、文学与音乐。

> 分析全部在本地完成。仓库内未发现云端接口调用，图片不会上传到服务器。

## 功能

- **多图选择**：最多 5 张，可添加、预览、删除后再开始读解
- **像素采样**：离屏 canvas 将图片缩到 56×56 采样，统计主色
- **色彩与画面指标**：亮度、对比度、饱和度、冷暖、边缘密度等
- **风格读解**：由指标生成画面质感、构图、情绪描述与风格标签
- **同频推荐**：匹配电影色调原型，输出电影、文学、艺术家与歌曲
- **结果页六段**：主色调、画面质感、风格标签、电影色调、同频文学、赠你一枝花
- **导出**：复制全文与色值，保存花图到相册
- **氛围音**：内置 Satie《Gymnopédie No.1》循环播放

## 技术栈

- Taro 4.1.9 + React 18 + TypeScript + Sass
- 多端构建脚本：weapp / h5 / alipay
- 工程规范：ESLint、Stylelint、Commitlint、Husky

## 目录结构

```text
style-reader/
├── config/                     # Taro 构建配置（index / dev / prod）
├── src/
│   ├── pages/index/            # 选图页
│   ├── pages/analyzing/        # 分析动画页
│   ├── pkg-gift/pages/result/  # 读解结果与赠花页
│   ├── store/session.ts        # 本次读解的会话状态
│   ├── utils/                  # reading / references / pixels / audio / layout
│   └── assets/audio/theme.mp3  # 氛围音
├── types/global.d.ts
├── project.config.json         # 微信开发者工具配置（miniprogramRoot=./dist）
├── package.json
└── tsconfig.json
```

## 本地运行

需要 Node.js 与微信开发者工具。

```bash
npm install
npm run dev:weapp     # 开发模式，产物输出到 dist/
# 或
npm run build:weapp   # 生产构建
```

构建完成后，用微信开发者工具导入**仓库根目录**（`project.config.json` 中 `miniprogramRoot` 指向 `./dist`）。小程序不能直接打开源码运行，必须先构建。

## 说明

- 分析逻辑集中在 `src/utils/`，依赖 canvas 像素采样与本地规则计算，没有远程推理服务。
- `.env.development`、`.env.production`、`.env.test` 已入库，请确认其中不含真实密钥。
- `src/app.scss` 约 108 KB、`package-lock.json` 约 800 KB，仓库体积主要来自这两处。

## 许可

仓库未声明 License。
