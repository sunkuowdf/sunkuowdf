# 部署与自定义指南

本仓库同时驱动两套对外展示：
1. **GitHub 个人主页（Profile README）**：位于 `README.md`，通过 `<picture>` 自适应浅色/深色主题与移动端宽度，自动更新 SVG 卡片。
2. **个人主页网站（GitHub Pages）**：位于根目录 `index.html` + `assets/site.css` + `assets/site.js`，采用与 GitHub 卡片完全一致的暖纸杂志风设计，内置中英双语切换、深浅色切换、交互式 3D State Manifold 画布和 CodePulse 架构/评测面板。

---

## 一、快速推送到 GitHub（当前默认用户名：`sunkuo-bupt`）

1. 在 GitHub 上新建一个**与你的用户名完全同名的公开仓库**：`sunkuo-bupt/sunkuo-bupt`。
2. 将本项目推送到 `main` 分支：

```bash
git remote add origin https://github.com/sunkuo-bupt/sunkuo-bupt.git
git push -u origin main
```

3. 打开仓库的 **Settings → Pages**：
   - 将 **Build and deployment → Source** 设为 **GitHub Actions**。
4. 打开仓库的 **Settings → Actions → General**：
   - 将 **Workflow permissions** 设为 **Read and write permissions**（用于每天定时更新统计 SVG）。
5. 进入仓库 **Actions** 页面，手动运行一次 **Update profile stats**，即可拉取你的真实 GitHub 数据并发布 GitHub Pages 站点（`https://sunkuo-bupt.github.io/sunkuo-bupt/`）。

> 提示：如果后续更换 GitHub 用户名，运行 `python3 .github/scripts/sync_username.py <新用户名>` 即可一键同步所有配置、链接与 SVG。
> 如果希望个人网站直接绑定在根路径 `https://sunkuo-bupt.github.io/`，只需再创建一个 `sunkuo-bupt.github.io` 仓库并把 `index.html`、`assets/` 和 `.nojekyll` 放进去即可，零改动生效。

## 二、本地预览与测试

```bash
# 离线重新生成全部 10 张 SVG 卡片
python3 -B .github/scripts/generate_profile_cards.py --offline

# 运行单元测试
python3 -B -m unittest discover -s .github/scripts -v

# 启动本地静态服务器预览个人主页网站
python3 -m http.server 8080
```
