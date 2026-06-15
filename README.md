# Discord Attendance Bot

出欠確認用のDiscordボット。ボタンで参加・遅刻・欠席を記録し、一覧表示できます。

## コマンド

| コマンド | 内容 |
|---|---|
| `/attendance start` | 出欠確認を開始（ボタン付きメッセージを投稿） |
| `/attendance output` | 現在の参加・遅刻者を名前で一覧表示 |
| `/attendance close` | 出欠データをリセットしてボタンを無効化 |

## 必要なもの

- [Node.js](https://nodejs.org/) v18 以上

## セットアップ

### 1. Discordボットを作成する

1. [Discord Developer Portal](https://discord.com/developers/applications) にアクセス
2. 「New Application」でアプリを作成
3. 左メニューの「Bot」→「Add Bot」でボットを作成
4. 「Token」セクションの「Reset Token」でトークンをコピーしておく
5. 「Privileged Gateway Intents」は不要（変更不要）

### 2. ボットをサーバーに招待する

1. 左メニューの「OAuth2」→「URL Generator」を開く
2. Scopes で `bot` と `applications.commands` にチェック
3. Bot Permissions で `Send Messages`・`View Channels` にチェック
4. 生成されたURLをブラウザで開いてサーバーに招待

### 3. 環境変数を設定する

`.env.sample` をコピーして `.env` という名前で保存する。

```
DISCORD_TOKEN=   # Developer Portal → Bot → Token
CLIENT_ID=       # Developer Portal → General Information → Application ID
GUILD_ID=        # Discordでサーバー名を右クリック → IDをコピー（※要開発者モード）
```

> **開発者モードの有効化**：Discord設定 → 詳細設定 → 開発者モード をオン

### 4. 依存パッケージをインストールする

```bash
npm install
```

### 5. スラッシュコマンドを登録する

```bash
node deploy-commands.js
```

コマンドは指定したサーバーにのみ登録されます（即時反映）。

### 6. ボットを起動する

```bash
node index.js
```

`Logged in as ボット名#XXXX` と表示されれば起動成功。

Discordで `/attendance` と入力するとコマンドが表示されます。

## 注意事項

- 出欠データはメモリ上に保存されるため、ボットを再起動するとリセットされます。
- `.env` は `.gitignore` で除外されています。Gitにコミットしないよう注意してください。
