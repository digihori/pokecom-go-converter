# 共通版の公開前確認

2026-12-25 JST、対象は b22b85b。GitHub は Public。Web は旧 CASIO 版のまま。デプロイ・タグ作成なし。

## 1. Mac での最終回帰と配布候補

- node build.cjs で両エンジンの固定 SHA、manifest、各モジュールを検証。資産識別子は 998bd0aadc68cfe5c8860d5d。
- local-data の全14本を Node.js と Chrome で確認。SHARP 12本はオフラインの判別・保存に合格。CASIO 2本は PB-100 と PB-110 の双方で C1 基準と表示・BAS 保存を確認。
- Node.js の試験12本は全て終了コード0。tests/engine/test.cjs、tests/engine/test-client.cjs と、test- で始まる sharp-real、casio-real、wave、sharp-output、machine-code、prefix、levels、sharp-basic、sharp-direct、old-bin の各 mjs を実行した。
- Chrome の tests/browser/test-offline.cjs で日英表示、診断、変換、キャンセル、ファイル入出力、オフライン起動を確認。外部リクエストなし。RECOVERY=1 の別試験で旧版からの更新、旧版への復旧、保存一覧と下書きの保持を確認。
- [スマホ実機の試験](mobile-regression.md)は 2e9f95c 時点。今回の端末接続なし。以降の site 差分は app.js、index.html、style.css。今回の結果にスマホ再試験は含めない。
- build/preflight-b22/candidate.zip は build/local の36資産と sw.js、_headers の計38ファイル。展開内容を全件照合。試験コード、実録音、バックアップを含まない。ローカル全参照の履歴に local-data、backups 配下や WAV、ZIP のパスなし。
- 候補 ZIP の SHA-256 は 84c43b64beb4f7cc2d3cc046a9aea00a4b7859843138612d50ba684bc2ba8765。再ビルド時は build/local で以下を実行し、余分なファイルもないことを確認する。

```sh
shasum -a 256 -c ../preflight-b22/SHA256SUMS
find . -type f | wc -l
```

## 2. 復旧先と保全

[旧版の保全・復旧手順](recovery.md)に従って再取得。08:06:10 UTC と 08:15:01 UTC の配信内容は全件一致。両方の SHA256SUMS を確認。旧版の識別子は 7e8e9a48df13abdd103f5194。

- [x] Pages 管理画面で Production の ID・日時・URL を確認し、Git 管理外の backups/production.txt に記録。Git 未接続、本番ブランチ main。現行の1件のみで復旧メニューは未表示。次回配信後に旧版のメニューを確認し、使えない場合は保全済み ZIP を使用する。
- [ ] 別媒体に backups/offline-recovery-7e8e9a48df13abdd103f5194.zip をコピーし、コピー先の SHA-256 が 5f8984de737fdbc106576033c48d4c6693e6a3076aea5b58c5f1f433de052f90 と一致することを確認。展開後は内部の restore.zip だけが復旧用配布物。外側の ZIP は配布しない。

## 3. 移行案内

旧版の更新通知には保存一覧廃止の説明がない。新版のヘルプは更新後にしか読めないため、公開前に以下を案内する。案内文は未送信。

> 旧CASIO版をご利用の方へ。「下書きを保存して更新」を押す前に、まず編集中の原稿を「↓ .bas 保存」で書き出してください。次に「保存一覧」から必要なプログラムを一つずつ開き、別々のファイル名で保存してください。ファイルを確認してから更新してください。新版では保存一覧と下書きの自動復元がなくなります。保存した原稿は「ファイルを開く」で読み込めます。

[日本語ガイド](guide-ja.md)・[English guide](guide-en.md)と旧版のボタン名を照合した。利用者への告知と本番反映は別途指示後に行う。
