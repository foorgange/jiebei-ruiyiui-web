# 吉北高校科技成果管理系统前端

> 基于 Vue 2 与 Element UI 的科研成果管理前端，覆盖项目、成果、专家、系统管理与数据可视化。

<p align="center">
  <a href="ruoyi-ui/package.json"><img src="https://img.shields.io/badge/Vue-2.6.12-42B883?style=flat-square&amp;logo=vue.js&amp;logoColor=ffffff" alt="Vue 2.6.12"></a>
  <a href="ruoyi-ui/package.json"><img src="https://img.shields.io/badge/Element_UI-2.15.6-409EFF?style=flat-square&amp;logo=element&amp;logoColor=ffffff" alt="Element UI 2.15.6"></a>
  <a href="ruoyi-ui/package.json"><img src="https://img.shields.io/badge/Node.js-%3E%3D8.9-339933?style=flat-square&amp;logo=node.js&amp;logoColor=ffffff" alt="Node.js 8.9+"></a>
  <a href="ruoyi-ui/package.json"><img src="https://img.shields.io/badge/Vue_CLI-4.4.6-42B883?style=flat-square&amp;logo=vue.js&amp;logoColor=ffffff" alt="Vue CLI 4.4.6"></a>
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#功能模块">功能模块</a> ·
  <a href="#配置">配置</a> ·
  <a href="#常见问题">常见问题</a>
</p>

## 简介

吉北高校科技成果管理系统是一套基于 RuoYi-Vue 改造的后台管理前端，本仓库只包含 `ruoyi-ui/` 前端实现，不包含后端服务。系统围绕高校科研项目与成果管理场景，提供项目、论文、专利、附件、专家和系统权限等模块。

登录与业务数据接口需要配套后端。前端通过 Axios 封装请求，使用 Vuex 管理用户与权限状态，并提供字典、代码生成、表单构建和系统监控等管理能力。

## 功能模块

| 模块 | 主要能力 |
|---|---|
| 成果看板 | 专家、科技成果与专利统计，图表和可视化展示 |
| 项目管理 | 项目列表、模板、任务与操作日志 |
| 成果管理 | 论文、专利、附件、草稿与审核流程 |
| 专家管理 | 专家信息、注册与账号关联 |
| 系统管理 | 用户、角色、菜单、字典、配置、通知与岗位 |
| 工具与监控 | 代码生成、表单构建、服务、缓存、定时任务与日志监控 |

## 快速开始

### 环境要求

| 项目 | 要求 |
|---|---|
| Node.js | `>= 8.9` |
| npm | `>= 3.0.0`，也可使用 Yarn |
| 后端服务 | 登录与业务接口需要单独部署 |

### 安装与启动

```bash
git clone https://github.com/foorgange/jiebei-ruiyiui-web.git
cd jiebei-ruiyiui-web/ruoyi-ui
npm install
npm run dev
```

浏览器访问 `http://localhost:9202`。默认端口由 `vue.config.js` 配置。

### 构建

```bash
# 测试环境
npm run build:stage

# 生产环境
npm run build:prod
```

构建产物输出到 `dist/`，静态资源位于 `dist/static/`。

## 配置

### API 地址

Vue CLI 会加载 `.env`、`.env.[mode]` 及对应的 `.env.[mode].local` 文件。本机地址建议放在被 `.gitignore` 忽略的 `.env.*.local` 中，不要提交真实服务器信息。

```env
# ruoyi-ui/.env.development.local
VUE_APP_BASE_API=/dev-api
```

测试与生产环境分别使用 `.env.staging.local`、`.env.production.local`，按部署环境设置 `VUE_APP_BASE_API`。默认基础路径分别为 `/stage-api`、`/prod-api`。

开发环境代理在 `vue.config.js` 中配置，默认将请求转发到 `http://localhost:8090`：

```javascript
devServer: {
  proxy: {
    [process.env.VUE_APP_BASE_API]: {
      target: 'http://localhost:8090',
      changeOrigin: true,
      pathRewrite: {
        ['^' + process.env.VUE_APP_BASE_API]: ''
      }
    }
  }
}
```

后端地址不同时，修改 `target` 或本机 `.env.development.local`。

### 端口

默认端口为 `9202`，可通过命令行覆盖：

```bash
npm run dev -- --port 8080
```

也可以在 `vue.config.js` 中修改 `port`。

### 静态资源路径

`publicPath` 默认为 `/`。部署到子路径时，按部署地址修改 `vue.config.js` 中的 `publicPath`。

## 项目结构

```text
ruoyi-ui/
├── public/                 # HTML 模板与静态资源
├── src/
│   ├── api/                # 登录、系统、项目、成果与专家接口
│   ├── assets/             # 图片、图标与全局样式
│   ├── components/         # 公共组件与若依扩展
│   ├── router/             # 路由配置
│   ├── store/              # Vuex 状态与权限
│   ├── utils/              # 请求封装、字典与工具函数
│   └── views/              # 业务页面与监控页面
├── .env.development        # 开发环境基础配置
├── .env.production         # 生产环境基础配置
├── .env.staging            # 测试环境基础配置
├── package.json            # 依赖与脚本
└── vue.config.js           # 开发服务器与构建配置
```

## 开发约定

### 字典

在组件中声明需要使用的字典：

```javascript
export default {
  dicts: ['dict_type_1', 'dict_type_2']
}
```

在模板中通过字典标签或下拉选项显示：

```html
{{ dict.label.dict_type_1[value] }}

<el-select v-model="value">
  <el-option
    v-for="item in dict.type.dict_type_1"
    :key="item.value"
    :label="item.label"
    :value="item.value"
  />
</el-select>
```

### 请求封装

业务接口统一使用 `@/utils/request`：

```javascript
import request from '@/utils/request'

export function getList(query) {
  return request({
    url: '/api/list',
    method: 'get',
    params: query
  })
}

export function saveData(data) {
  return request({
    url: '/api/data',
    method: 'post',
    data
  })
}
```

## 常见问题

| 现象 | 处理方式 |
|---|---|
| 安装依赖失败 | 清理 `node_modules` 后重新执行 `npm install`；必要时更换 npm 源 |
| 无法访问后端接口 | 检查本机 `.env.*.local`、`vue.config.js` 代理目标和后端服务状态 |
| 默认端口被占用 | 使用 `npm run dev -- --port 8080` 或其他空闲端口 |
| 生产构建后样式异常 | 检查全局样式污染、`publicPath` 与浏览器缓存 |

## 许可证

本仓库未提供独立 `LICENSE` 文件，GitHub 未识别仓库级许可证。`ruoyi-ui/package.json` 声明 MIT，项目基于 [RuoYi-Vue](https://gitee.com/y_project/RuoYi-Vue) 改造；再分发时请保留上游许可并确认实际授权范围。
