# Web Converter の試験

すべてリポジトリのルートで実行します。最初に `node build.cjs` で配布物を生成してください。試験コードは配布物に含まれません。

| 場所 | 内容 |
|---|---|
| [engine/](engine/) | Node.js による変換、信号処理、実録音との照合 |
| [browser/](browser/) | Chrome と Playwright による画面、保存、PWA の結合試験 |
| [fixtures/](fixtures/) | 合成信号の生成、機種一覧、実録音のファイル名と期待値 |
| [mobile/](mobile/) | [実機回帰](../docs/mobile-regression.md)、長時間録音、メモリ計測 |
| [mobile-pwa/](mobile-pwa/) | [スマホの更新・配信停止試験](../docs/mobile-pwa.md) |

## 主なコマンド

基本の変換と SHARP の出力を確認します。

```sh
node tests/engine/test.cjs
node tests/engine/test-sharp-output.mjs
```

実録音の回帰試験には、リポジトリ直下の `local-data/` に CASIO 2本と SHARP 12本を用意します。別の保存先には環境変数 `POKECOM_TEST_DATA` を使用できます。[ファイル名と期待値](fixtures/test-recordings.cjs)も参照してください。

```sh
node tests/engine/test-casio-real.mjs
node tests/engine/test-sharp-real.mjs
```

Chrome と Playwright を使える環境では、次のコマンドで一時サーバーを起動し、[ローカル結合試験](../docs/local.md)を実行できます。ブラウザ用の補助モジュールはこの試験から呼び出されます。

```sh
node tests/browser/test-offline.cjs
```

[公開環境の試験](../docs/production-v1.0.0.md)は公開中の版と手元のビルドが一致するときに実行してください。
