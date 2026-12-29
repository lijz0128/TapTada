[TapTada](../README.md) / Public browser checks

Open **docs/index.html** from an unzipped copy of the repository to try it. You can also serve just the docs folder on your computer.

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open [the local preview](http://127.0.0.1:8080/) in a browser.

## Optional checks

Use Node.js 22 or later with Playwright available to Node and a Chromium installation. The website itself has no package dependencies. From the repository root, run the following command.

```sh
node checks/demo.cjs
```

If you use your own Chrome installation, set the environment variable `CHROME_PATH` to its executable. Otherwise the check uses Playwright’s Chromium. The script starts a temporary, offline browser context. It checks the desktop and mobile layouts, undo, a sample PDF download, text counting, version selection, clearing favorites on reload and the tour images. It reports HTTP requests made by the page during those checks. It does not exercise the private app.

## 中文

解压后直接打开 `docs/index.html` 就可以体验，无需装依赖。如果已有 Node.js、Playwright 与 Chromium，可运行 `node checks/demo.cjs`。脚本只检查网页体验，包括英文桌面版和中文手机布局、撤销、PDF 下载、字数统计、保存选项与刷新清空等。使用单独安装的 Chrome 时，可把 `CHROME_PATH` 指向其可执行文件。
