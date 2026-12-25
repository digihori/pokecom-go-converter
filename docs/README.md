# Web Converter 拡張計画と引き継ぎ

利用者向けの資料は[日本語ガイド](guide-ja.md)と[English user guide](guide-en.md)を参照してください。

2026-12-21 作成。作業票は設計時点の計画です。最新状況は[全体進捗](integration.md#全体進捗)を参照してください。旧CASIO版の資料は [PB の web-converter](https://github.com/digihori/pokecom-go-pb/blob/df3e2d666ff691b413bdb169cc139fd7fc25baad/web-converter/README.md) を参照してください。[共通版](https://pokecom-go-converter.pages.dev/)の[公開後試験](production-v1.0.0.md)と[測定結果](results/)を収録しています。[画面モック](mock/index.html) はダウンロードしてブラウザで開ける。

| 読む順 | 資料 | 用途 |
|---|---|---|
| 1 | [製品仕様と構成](product.md) | 初版の範囲、画面、既存利用者の移行 |
| 2 | [WAV逐次処理](streaming.md) | C案、メモリ、境界、長時間試験 |
| 3 | [エンジン間の共通契約](contract.md) | Worker通信、成果物、変更手順 |
| 4 | [CASIO作業票](casio.md) または [SHARP作業票](sharp.md) | 各リポジトリの着手点と合格条件 |
| 5 | [統合手順と引き継ぎ台帳](integration.md) | 依存関係、受け渡し、公開判定 |

## 次スレッドでの開始方法

下の文を各スレッドに貼る。現時点ではこのフォルダが設計の正本。別の環境で参照する場合はフォルダ一式を渡す。Gitの基準コミットは資料追加前のコードを指す。

### SHARPスレッド（最初に開始）

> 作業先は ~/work/pgp/pokecom-go-plus です。そこの AGENTS.md と、~/work/pokecom-go-converter/docs/README.md から共通資料・sharp.md・integration.md を読んでください。既存の未コミット変更を保護し、まず S1 の BIN→WAV→BIN を Kotlin/JS で検証する S1 工程を進めてください。結果を台帳の引き継ぎ書式で報告してください。公開はしません。

### CASIOスレッド（並行可能）

> ~/work/pokecom-go-pb で ~/work/pokecom-go-converter/docs/README.md から共通資料・casio.md・integration.md を読んでください。まず C1 として現行エンコードの回帰基準を固定し、PB の SAVE / SAVE A の WAV→BASIC を Kotlin/JS で検証してください。共通UIや公開環境は変更せず、台帳の引き継ぎ書式で報告してください。

### 共通Web・統合スレッド

> ~/work/pokecom-go-converter/docs/README.md から設計一式を読み、integration.md の台帳と各担当の報告を照合してください。まず共通契約とテスト用データを確定し、ローカルで統合してください。未着のエンジンには模擬応答を使い、実機能の合格とは区別してください。本番公開は別途指示を待ってください。

運用資料は[公開版の保全・移行・復旧](recovery.md)を参照してください。

## 開発・動作確認

Node.js 26とPython 3を使う場合は、リポジトリのルートで次を実行し、[ローカル版](http://127.0.0.1:8765/)を開きます。

```sh
node build.cjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory build/local
```

- [ローカル試験](local.md) · [スマートフォン検証](mobile-regression.md) · [PWA更新試験](mobile-pwa.md)
- [進捗・引き継ぎ台帳](integration.md)
- エンジンの開発元　[CASIO](https://github.com/digihori/pokecom-go-pb) · [SHARP](https://github.com/digihori/pokecom-go-plus)

### リポジトリの構成

| 場所 | 内容 |
|---|---|
| [site/](../site/) | Webアプリ、Service Worker、CASIO・SHARPエンジン |
| [build.cjs](../build.cjs) | エンジンの照合と配布用ファイルの生成 |
| [tests/](../tests/) | エンジン、ブラウザ、スマホ実機の試験と共通の試験データ定義 |
| `docs/` | 利用ガイド、設計、検証記録、[測定結果](results/)、[画面モック](mock/) |
| [tools/](../tools/) | 旧版の保全、[実験用コード](../tools/experiments/)、[旧エンジン用パッチ](../tools/legacy/) |

ローカル専用の `local-data/` は実録音、`backups/` は復旧用ファイル、`build/` は生成物と試験ログの置き場です。配布するのは `build/local/` の中身だけです。
