# 公開版の保全・移行・復旧

対象は https://pokecom-go-converter.pages.dev/ の既存プロジェクト。公開・復旧操作は承認後に限る。GitHub は Private のまま運用できる。配信するファイルはブラウザから取得できるため、秘密情報や試料を含めない。[Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/)

## 保全記録

- 公開 CASIO 版の取得先はローカルの `backups/20261225T080610Z-7e8e9a48df13abdd103f5194/`。Git 管理外。別媒体への保管は未実施。
- `restore.zip` の SHA-256 は `481f2871037abd08473dffe9adec0ac5b8332940a569300e8cb12a113972ee74`。
- オフライン対象19資産と sw.js は配信内容から取得。旧版のビルド規則で再計算した識別子と取得前後の sw.js を照合済み。Pages が消費する _headers は手元の設定を応答ヘッダーと照合して同梱。ZIP の直下に index.html がある。
- inventory.json は取得日時・応答ヘッダーの記録。キャッシュ対象外の追加ファイル、Pages 側の設定や利用者のブラウザ内データは保全範囲外。キャッシュ識別子は Pages のデプロイ ID とは異なる。

## 公開前の確認とローカル再試験

1. Pages 管理画面で現行の成功済み Production の ID、日時、URL、復旧操作の可否を記録する。管理画面で確認済み。現行版のみのため復旧メニューは次回配信後に再確認する。[確認記録](preflight.md)を参照。
2. 旧版配信中に限り `python3 tools/backup-public.py` で再取得できる。識別子が異なる場合は作業を止め、現行版を再確認する。保全一式を別媒体にも複製する。
3. Playwright と Chrome が使える環境で以下を実行する。別の取得分を使う場合は snap を差し替える。

```sh
set -eu
snap=backups/20261225T080610Z-7e8e9a48df13abdd103f5194
(cd "$snap" && shasum -a 256 -c SHA256SUMS)
node build.cjs
old=$(mktemp -d)
unzip -q "$snap/restore.zip" -d "$old"
diff -qr "$snap/site" "$old"
RECOVERY=1 LEGACY_SITE="$old" node tests/browser/test-offline.cjs
```

Chrome の一時プロファイルと同一 localhost オリジンで合格。ZIP 展開版 → 共通版 998bd0aadc68cfe5c8860d5d → ZIP 展開版の順で実際の sw.js を使用。manifest の id・start_url・scope はすべて ./ を維持。共通版の36資産と復旧後の19資産、各版のオフライン再起動、共通版の BAS/WAV 出力、旧版での下書きと一覧の読み出しを確認した。旧版が更新ボタンで再保存する下書き日時だけは移行時に変わる。以降は IndexedDB のキー・全項目が一致。実サイトでの切替は未実施。

## 移行と切り戻し

- 事前に利用者へ、旧版の下書きを先に BAS 保存し、必要な一覧項目も個別に保存するよう案内する。共通版は旧データを保持するが一覧・下書き復元機能を提供しない。共通版での編集も更新前にファイルへ保存する。
- 公開指示後は既存プロジェクトの同一 URL に検証済み build/local の中身だけを反映する。リポジトリ全体、local-data、backups は含めない。オンラインで旧タブの更新を適用し、版、両社の変換、保存、オフライン再起動を確認する。
- 起動不能、変換や保存の重大な異常、旧データ消失の疑い、オフライン更新不良があれば展開を停止し、版・症状・端末を記録する。サイトデータや IndexedDB を消去しない。
- 復旧指示後に Workers & Pages の当該プロジェクトで Deployments を開き、控えた旧 Production のメニューから Rollback to this deployment を選ぶ。利用できない場合は照合済み restore.zip の内容を同じプロジェクトに戻す。[Cloudflare の復旧手順](https://developers.cloudflare.com/pages/configuration/rollbacks/)
- 公開 URL の sw.js と保全版を比較する。端末をオンラインに戻し、更新適用後に全タブを閉じて開き直す。旧版19資産、下書き・保存一覧、CASIO の出力、オフライン再起動を再確認する。オフライン端末への反映は再接続後になる。サーバーの復旧で端末から消えたデータは戻らない。
