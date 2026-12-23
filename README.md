# 赛马娘支援卡强度榜单（简体中文汉化版）

这是 [Euophrys/umamusume-tierlist](https://github.com/Euophrys/umamusume-tierlist)
的 fork 汉化版，由 xf8410 维护中文界面与说明。上游作者 Euophrys（Amber Flina），
原站由同作者的 [Euophrys/uma-tiers](https://github.com/Euophrys/uma-tiers)
仓库托管构建产物：<https://euophrys.github.io/uma-tiers/>

> **口径声明（重要）**：本榜单是**社区评价 / 社区模型估算**，不是官方排名，
> 也不是本项目（赛道模拟器等）的实测结论。分数来自上游的简化收益模型：
> **只看属性收益，不考虑技能**（固有、技能触发与收益、适性、跑法、
> 距离短 / 英里 / 中 / 长、场地草 / 泥都不在本工具的计算范围内）。
> 能发动不等于有效，更不等于产生收益；请勿把榜单名次当作强度定论，
> 构筑决策应结合具体赛道、规则与实测另行判断。

## 这是什么

一个在浏览器里运行的支援卡收益估算工具：选定服务器（日服 / 国际服）与
当前支援卡编组后，它逐张计算「把这张卡加入编组」带来的期望属性收益并排序，
帮助比较同类型（速度 / 耐力 / 力量 / 毅力 / 智力 / 友人）支援卡。

主要功能：

- **双服务器数据**：日服（`src/cards/jp.js`，487 张卡、含各突破数共 2435 条）
  与国际服（`src/cards/gl.js`，283 张卡、共 1415 条），界面语言与服务器可独立切换。
- **编组收益排序**：已选编组最多 6 张；榜单分数是加入该卡后的边际收益，
  不是卡的孤立强度。牵绊按满编组假设计算友情训练（彩圈）阶段。
- **剧本预设与权重**：URA、青春杯（Aoharu）、MANT、GL、GM、DYI 等剧本的
  训练收益 / 倍率预设；可自定义属性权重、牵绊增速、自选比赛场数、
  比赛加成、马娘成长率加成、友情训练判定等参数。
- **筛选与持有列表**：按稀有度（SSR / SR / R）与突破数筛选；可导入
  Gametora 导出的持有列表，只在自己拥有的卡里排榜（可另显全部满破 SSR 借用卡）。
- **预设编组**：速度/力量、速度/耐力、速度/智力、毅力/智力、青春杯种马、
  Highlander、比赛加成优先等。
- 深色模式；设置与筛选保存在浏览器 localStorage。

## 汉化说明与覆盖率

- 新增简体中文语言包 `src/i18n/locales/zh-jp.js`，并设为默认语言
  （日服、国际服首次打开均为中文，可在右上角切回 English）。
- 术语对齐项目术语表口径：支援卡、牵绊、擅长率、灵感（灵感发生率）、
  干劲、友情训练（彩圈）、初始牵绊、训练加成、友情加成、比赛加成；
  五维为速度 / 耐力 / 力量 / 毅力 / 智力（速 / 耐 / 力 / 根 / 智）。
- 界面文案覆盖率：上游语言包 `en-jp` 的全部键均已译出（含本次为消除
  硬编码新增的默认剧本说明、加载提示、满破 SSR 开关、深色模式按钮与
  算法变更横幅文案）；`index.html` 标题 / 描述与 PWA manifest 已汉化。
- **未汉化（数据层）**：卡面角色名 `char_name` 是数据字段，日服数据为日文
  假名、国际服为英文名，本次未改数据文件，避免与上游更新脚本冲突；
  剧本缩写 DYI / GM / GL / MANT / URA 上游未给出全称，保留原文不瞎翻
  （Aoharu 已译为青春杯）。卡图为上游 `public/cardImages/` 的 493 张图标。
- 新增语言的方法见上游 `src/i18n/locales/README.md`：在该目录新建
  `<语言>-<术语口径>.js` 并在 `src/i18n/locales.js` 注册即可，未译键自动
  回退到父语言包。上游作者声明不对译文内容负责，译文问题请在本 fork 提。

## 模型口径（上游说明整理）

- 事件给的属性不在主数据库里，上游在 `src/card-events.js` 中人工补入，
  格式为 `[速度, 耐力, 力量, 毅力, 智力, 体力, 技能点, 牵绊]`；
  假定取合理卡的最佳选项、走金技能路线，其余按作者最佳猜测。
  这意味着事件收益部分含人工估算，不是游戏实测值。
- 因此本榜单适合做「同编组下换哪张卡属性收益更高」的相对比较，
  不适合直接推导胜率或最终强度。

## 开发与维护（上游流程汉化）

在项目根目录可运行：

### `npm start`

用 Vite 以开发模式运行，打开 <http://localhost:3000> 查看，改动自动重载。

### `npm run build`

用 Vite 构建生产版到 `build` 文件夹（React 生产模式、压缩、文件名带哈希）。

### `npm run preview`

本地预览生产构建。`npm test` 运行 vitest 测试。

本 fork 另加了 GitHub Actions CI（`.github/workflows/ci.yml`）：
推送与 PR 时在云端执行 `npm ci`、`npm test`、`npm run build` 验证。

### 更新榜单数据

- 在根目录终端运行 `npm run update-jp` 或 `npm run update-global`
  （即上游的 `node update-jp` / `node update-global` 流程），脚本会去
  常见位置找游戏数据库；找不到时可传 `--db <路径>`。
- 运行 `npm install` 与 `npm start` 确认新卡已出现，再提交更新后的文件。

日服注意事项：若出现警告，说明新卡带了新效果——在 `db-convert.py` 中
增加对该效果的支持，尽量转换成已有效果以免改榜单计算代码
（`src/components/tierlist-calc.js`，上游作者祝你好运）；个别怪效果可忽略。
事件属性补到 `src/card-events.js`（口径见上）。

手动更新国际服：用 `db-convert.py` 处理本机 `master.mdb`
（Windows 常见路径 `C:\Users\<用户名>\AppData\LocalLow\Cygames\Umamusume\master\master.mdb`），
把生成的 `cards.js` 移到 `src/cards/` 并改名为 `gl.js`；
事件与卡图沿用日服已有资源。日服同理改名为 `jp.js`，并把卡图补进
`public/cardImages/`（上游取自 Gametora 的支援卡图标页）。

### 更新线上站点

上游站点不在本仓：先 `npm install`、`npm start` 确认无误，再
`npm run build`，fork `Euophrys/uma-tiers`，把 `build` 文件夹内容复制到
其根目录并提 PR。本汉化 fork 未部署独立站点，线上仍以上游站为准。

## 许可证

MIT License，Copyright (c) 2021 Amber Flina。原文见 `LICENSE`，
汉化与 fork 保留原作者署名与许可证全文。游戏相关名称与卡图版权归
Cygames 等权利方所有，本项目为非官方社区工具。
