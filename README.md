# Pokecom GO Converter

CASIO・SHARPのポケットコンピュータ向けに、ブラウザ内でBASICやマシン語とカセット音声を相互変換するためのプロジェクトです。

[新版のローカル統合版を試す](docs/local.md)。CASIO・SHARP ともに確定版エンジンを使用しています。[全体の進捗と残作業](docs/integration.md#全体進捗)を参照してください。[公開中のCASIO版](https://pokecom-go-converter.pages.dev/) は引き続き [pokecom-go-pb](https://github.com/digihori/pokecom-go-pb/tree/main/web-converter) で管理します。

## 開発の入口

[設計資料一覧・各スレッドの開始手順](docs/README.md) に沿って、両メーカーの技術検証を並行して進めます。

| 担当 | リポジトリ | 最初の作業 |
|---|---|---|
| CASIO | [pokecom-go-pb](https://github.com/digihori/pokecom-go-pb) | [SAVE・SAVE A の復元](docs/casio.md) |
| SHARP | [pokecom-go-plus](https://github.com/digihori/pokecom-go-plus) | [Kotlin/JS での BIN 往復](docs/sharp.md) |
| 共通Web | このリポジトリ | [共通契約](docs/contract.md)と[統合手順・進捗台帳](docs/integration.md) |

## 画面モック

クローン後に [mock/index.html](mock/index.html) をブラウザで開きます。ビルドやサーバーは不要です。SHARPを選ぶと長時間録音やBINの表示を確認できます。変換・再生・ファイル保存はシミュレーションです。
