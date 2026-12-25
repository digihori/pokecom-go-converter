# Pokecom GO Converter

CASIO・SHARPのポケットコンピュータ用プログラムを、カセット録音と同じ形式のWAVに変換します。手元の録音からBASICやマシン語を取り出すこともできます。変換はブラウザ内で完結し、プログラムや音声を外部に送信しません。

**[使い方と対応機種](docs/guide-ja.md) · [English user guide](docs/guide-en.md)**

[Web Converter を開く](https://pokecom-go-converter.pages.dev/) · [v1.0.0 リリースノート](https://github.com/digihori/pokecom-go-converter/releases/tag/v1.0.0)

> **旧版をお使いの方へ**　新版では「保存一覧」と下書きの自動復元を廃止します。更新前に、編集中の原稿と保存一覧の必要なプログラムを1件ずつ「.bas 保存」で書き出してください。
> 旧版の「下書きを保存して更新」を押す前に、ファイルが開けることを確認してください。このボタンだけでは新版から下書きを読み出せません。

## まず試す

1. 「WAV 作成」でメーカーと機種を選び、データを「BASIC」にして「サンプル」を押します。
2. 「WAV をダウンロード」で音声を保存します。
3. 「WAV 解析」で同じメーカーを選び、保存したWAVを開いて「解析して復元」を押します。
4. 候補が複数ある場合は「プレビュー機種」を合わせ、復元結果を「BAS 保存」で保存します。

ポケコンが手元になくても試せます。画面上部の「？」から、オフラインでも使い方を確認できます。

| メーカー | BASIC | マシン語 |
|---|---|---|
| CASIO | PB-100・PB-110のSAVE／SAVE A | 対象外 |
| SHARP | OLD・S1・S2の14機種 | OLD BIN・S1 BINの11機種 |

対応は変換機能の範囲です。実機で確認した機種・形式、録音条件、ファイルの互換性は[利用ガイド](docs/guide-ja.md)にまとめています。

## 開発・動作確認

Node.js 26とPython 3を使う場合は、リポジトリのルートで次を実行し、[ローカル版](http://127.0.0.1:8765/)を開きます。

```sh
node build.cjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory build/local
```

- [ローカル試験](docs/local.md) · [スマートフォン検証](docs/mobile-regression.md) · [PWA更新試験](docs/mobile-pwa.md)
- [設計資料](docs/README.md) · [進捗・引き継ぎ台帳](docs/integration.md)
- エンジンの開発元　[CASIO](https://github.com/digihori/pokecom-go-pb) · [SHARP](https://github.com/digihori/pokecom-go-plus)

### リポジトリの構成

| 場所 | 内容 |
|---|---|
| [site/](site/) | Webアプリ、Service Worker、CASIO・SHARPエンジン |
| [build.cjs](build.cjs) | エンジンの照合と配布用ファイルの生成 |
| [tests/](tests/) | エンジン、ブラウザ、スマホ実機の試験と共通の試験データ定義 |
| [docs/](docs/) | 利用ガイド、設計、検証記録、[測定結果](docs/results/)、[画面モック](docs/mock/) |
| [tools/](tools/) | 旧版の保全、[実験用コード](tools/experiments/)、[旧エンジン用パッチ](tools/legacy/) |

ローカル専用の `local-data/` は実録音、`backups/` は復旧用ファイル、`build/` は生成物と試験ログの置き場です。配布するのは `build/local/` の中身だけです。
