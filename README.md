# Playwright Tests

[Hotel Planisphere](https://hotel-example-site.takeyaqa.dev/ja/) のE2Eテストです。
Playwrightでログイン操作を検証し、GitHub Actionsで自動実行します。

## セットアップ

```bash
npm install
npx playwright install chromium
```

## テスト実行

```bash
npm test
```

ブラウザを表示して実行する場合:

```bash
npm run test:headed
```

操作を1秒ずつ遅らせ、動きを確認する場合:

```bash
npm run test:demo
```

## 環境変数

対象URLやアカウントを差し替える場合に指定します。

```bash
BASE_URL=https://hotel-example-site.takeyaqa.dev/ja/ \
TEST_EMAIL=ichiro@example.com \
TEST_PASSWORD=password \
npm test
```

未指定の場合は、対象サイトで公開されている練習用アカウントを使用します。

## GitHub Actions

`main` ブランチへのpush、`main` ブランチを対象にしたPull Request、または手動操作でテストを実行します。実行後のHTMLレポートはGitHub ActionsのArtifactsから取得できます。
