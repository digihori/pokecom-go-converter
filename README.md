# Pokecom GO Converter

[![Pokecom GO Converter を開く。PCのBASICをWAVに変換してポケコン実機にロードし、実機の録音からソースを復元できます。](docs/images/pokecom-go-converter.png)](https://pokecom-go-converter.pages.dev/)

CASIO・SHARPのポケットコンピュータ用プログラムを、カセット録音と同じ形式のWAVに変換します。手元の録音からBASICやマシン語を取り出すこともできます。変換はブラウザ内で完結し、プログラムや音声を外部に送信しません。

**[使い方と対応機種](docs/guide-ja.md) · [English user guide](docs/guide-en.md)**

[Web Converter を開く](https://pokecom-go-converter.pages.dev/) · [v1.0.0 リリースノート](https://github.com/digihori/pokecom-go-converter/releases/tag/v1.0.0)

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

## ライセンス

Pokecom GO Converter は [MIT License](LICENSE) で公開しています。コード、ドキュメント、イラストを含む本プロジェクトのオリジナル成果物が対象です。

Copyright (c) 2026 Y Horiuchi

同梱のサードパーティ製ソフトウェアには、それぞれのライセンスが適用されます。[第三者ライセンス表記](THIRD_PARTY_NOTICES.md)をご覧ください。
