# v1.0.0 公開後の確認

[公開サイト](https://pokecom-go-converter.pages.dev/) · [リリース](https://github.com/digihori/pokecom-go-converter/releases/tag/v1.0.0)

Mac の Chrome で、一時プロファイルを使用。既存利用者のデータや本番の配信設定は変更していない。

| 試験 | 結果 |
|---|---|
| HTTPS 初回起動 | sw.js とキャッシュ36資産すべての SHA-256 が a164044 のビルドと一致。最新版への更新確認で待機中の新版なし |
| オンライン再生 | PC-1245、PC-1401、PC-1360K の BASIC と PC-1245、PC-1401 の BIN で 48 kHz 出力と再生時の 4 kHz 成分を確認。スピーカー出力はミュート |
| Chrome 終了後の再起動 | 同じプロファイルをオフライン・名前解決無効で起動。Service Worker がページを返し、36資産のハッシュが再度一致 |
| CASIO 実録音2本 | SAVE と SAVE A を PB-100、PB-110 の手動指定で各1回中止後に再実行。4件とも本文が C1 基準と一致、保存 BAS も表示と一致 |
| SHARP 実録音12本 | OLD・S1・S2 BASIC、OLD・S1 BIN の形式自動判別に成功。候補機種を選択し、保存した BAS・BIN の SHA-256 が全件基準と一致 |
| その他 | 日英切替、ヘルプ、機種候補、メーカー相違・無音・切断などの診断に合格。試験中に外部宛ての HTTP 通信や GET 以外のリクエストを観測せず |

実録音はオフライン再起動後にのみ読み込んだ。比較基準は tests/fixtures/test-recordings.cjs。スマホ実機は今回未接続のため、[公開前の実機試験](mobile-regression.md)と区別する。

## 更新

別の試験用 Chrome で初回のみ公開 URL への応答を旧版バックアップに差し替えた。旧版で一覧に 10 END、下書きに 10 X=1 を保存。差し替えを解除し、公開サーバーに更新を問い合わせた。更新通知時には旧版 7e8e9a48df13abdd103f5194 と新版 998bd0aadc68cfe5c8860d5d の両キャッシュが存在した。画面の更新操作後は新版だけになり、IndexedDB に両方の本文が残った。新版のエディターには下書きを自動復元しない。

## 再現

公開版と一致するソース、Chrome、Playwright が必要。1回目は local-data の14本、2回目は Git 管理外の旧版バックアップを使う。

```sh
node build.cjs
node tests/browser/test-production.cjs
PRODUCTION_BACKUP=backups/20261225T080610Z-7e8e9a48df13abdd103f5194 node tests/browser/test-production.cjs
```
