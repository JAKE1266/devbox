# 更新日志

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 格式,
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.0.0] - 2026-11-30

### 新增
- 浏览器优先、Node 18 自动回退的 WebCrypto 适配层
- 首个 1.0.0 版本发布
- `v*` 标签推送触发三版本 CI

### 变更
- GitHub Actions 升级至 checkout v7 与 setup-node v7

### 修复
- 修复 Node 18 下 SHA 哈希与 UUID 生成因全局 `crypto` 缺失而失败
- 修正 README 中 CI 平台与 Node 版本描述

## [0.1.0] - 2026-11-21

### 新增
- 核心功能实现(纯标准库,零第三方依赖)
- CLI 命令行入口
- 35 个单元测试
- GitHub Actions 三系统 × 多版本 CI
- 中文 README 与 MIT 许可证

### 变更
- 补齐徽章、项目结构与本日志,与其他仓库文档标准统一
