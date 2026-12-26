# SHARP Web エンジン確定記録

## s3-bin-2 ローカル統合版

SHARP の実装コミットは `829120b4e676f8bfd078563f758900566747cbdd`。API 0.1、dirty=false、manifest SHA-256 は `97c2d764f6e5dd96e64966b7de775b43559bb635265ec4333a28bb3493311173`。下記の direct.sh で再生成し、共通Webに導入。

S1 BIN の型 67 の直後は BASIC と同じく名前を右側に 00 で7バイトまで埋め、逆順にして F5 を付加する。たとえば ABC は `00 00 00 00 43 42 41 F5`、ABCDEFG は `47 46 45 44 43 42 41 F5`。旧版の `00 43 42 41 00 00 00 F5` も読み込める。Web の入力文字種は従来の半角英数字を維持。この版の確認時点では7文字での実機ロードは未確認だった。その後の実機でのテープ名指定ロードは[統合記録](integration.md#ポケコン実機へのロード結果ユーザー確認)を参照。

共通Webの tests/engine/test-sharp-direct.mjs で全10機種の名前の往復と8文字の拒否を確認。旧版で生成した0〜6文字のWAV、SHARP実録音12本、Chromeオフラインでの ROM1234.HEX の取り込みとWAV往復も合格。

## s3-bin-1 旧版の記録

2026-12-24、pokecom-go-plus のmain で確定し、GitHub に push 済み。公開・デプロイは未実施。

| 項目 | 採用値 |
|---|---|
| 実装コミット | `6431ca7d87f47e9dc92feb1f98d3e9bd5d46d61b` |
| API / vendor / version | 0.1 / sharp / s3-bin-1 |
| dirty / entry | false / sharp.js |
| 共通Webの採用物 | [manifest.json](../site/engine/sharp/manifest.json) と同じフォルダのJS 3本 |
| manifest SHA-256 | `839a6b1445abf894539137640f1325265321066f0f3918e05721bb34021f9fcf` |
| 保管ZIP | `build/release/sharp-s3-bin-1-6431ca7.zip` |
| ZIP SHA-256 | `5c7d84ae0a0f1362c637eb75666c944219395780e27e0d54c37fc415acf6cac7` |

## 実装と適用範囲

- [直接復調の終端処理](sharp-real-tail.md)を core/web-s1/direct.c に反映。C を Wasm SIMD にコンパイルして sharp-s1.js に同梱する。PC-1401 と PC-1360K の終端変動を扱い、途中切断や後続データを拒否する。
- [PC-1245 OLD BIN](sharp-old-bin.md) は Sharp.kt と BasicStream.kt から OldWavCodec と OldPayloadDecoder を使用する。S1 BIN 10機種、OLD BIN 1機種、BASIC 14機種が双方向対応。共通Webの tools/ に残る旧版の生成JS向けパッチは使用しない。
- 共通Webの build.cjs は版、コミット、dirty、manifest と各ファイルのSHA-256を検査する。CASIO C3とランタイムを共有しない。録音や実機データは配布物に含めない。

## 再ビルドと検証

SHARP リポジトリの上記コミットで JDK 21、Gradle Wrapper 8.14.4、Kotlin/JS 2.4.21、Node.js、wasm32 SIMD 対応 clang を使用。依存関係がキャッシュ済みの場合のコマンドを示す。

```sh
./gradlew --gradle-user-home .gradle-local --offline :core:desktopTest build
sh core/web-s1/verify.sh --offline
sh core/web-s1/direct.sh --offline --rerun-tasks
```

全体ビルドとコア試験は成功。Android Lint では Kotlin メタデータの版差（2.4.0 と 2.2.0）が報告された。JVM と Node.js の比較、直接復調の分割、停止波、連結、極性、チャンネル、OLD BIN の末尾検査に合格。

出力は core/web-s1/build/sharp-direct/。独立した作業ディレクトリに同コミットの必要なファイルだけをチェックアウトして再ビルドした。sharp-s1.js と sharp.js はバイト一致。kotlin-kotlin-stdlib.js は initMetadata の配列順序だけが5行異なり、そのハッシュと manifest が変化した。再ビルド品での自動置換は避け、照合済みの採用物を使用する。

共通Webでは [ローカル試験](local.md) を実施。manifest の synthetic-only はSHARPのパッケージ生成時の試験範囲を示す。採用物で別途 SHARP 12本とCASIO 2本の実録音、旧版からの更新、Chrome のオフライン自動判別・保存、診断、キャンセル、日英切替を確認。最新ビルドでのスマホとポケコン本体へのロードは未確認。
