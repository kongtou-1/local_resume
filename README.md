# local_resume

一个基于 React、TypeScript 和 Vite 构建的本地简历编辑器。项目提供左侧编辑、右侧实时预览的工作台体验，简历数据保存在浏览器本地，适合个人维护简历、导出 JSON 备份以及打印生成 PDF。

## 功能

- 实时编辑与预览简历内容
- 支持基础信息、教育背景、工作经历、项目经历、技能和科研经历
- 支持模板切换
- 自动保存到浏览器本地存储
- 支持导入 / 导出 JSON 备份
- 支持通过浏览器打印导出 PDF
- 适配桌面端与移动端浏览

## 技术栈

- React 18
- TypeScript
- Vite
- CSS

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

预览生产构建：

```bash
npm run preview
```

## 项目结构

```text
src/
  components/       # 编辑器、预览区和模板切换组件
  data/             # 默认简历数据
  lib/              # 本地存储、导入导出和打印逻辑
  types/            # 简历数据类型
```

## 数据说明

简历内容默认保存在浏览器 `localStorage` 中，不依赖后端服务。需要迁移或备份时，可以在页面中导出 JSON 文件；在新浏览器或新设备中打开项目后，再导入该 JSON 文件即可恢复数据。
