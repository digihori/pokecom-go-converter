# SHARP BASIC の逐次復元

2026-12-24、共通Webのローカル試験版。pokecom-go-plus の基準は 2d293ee1624f94a5b4d4701d39cb418cd65afb34、API 0.1、s3-basic-1、dirty。manifest SHA-256 は `2d3c9cc8be14b9f2ca821a77bde1948635fd61cc3abfe6e54c946886b3e8f6d5`。

## 実装

- Worker の analyze と decode は単一 data の RIFF/WAVE を走査し、[均等分割](streaming.md)で最大65,536フレームずつ読む。8 MiBのファイル制限を撤廃した。16 bit ステレオの1区間は最大256 KiB。各区間の処理後に中止を確認する。
- 8 / 16 / 24 / 32 / 44.1 / 48 kHz、整数PCM 8 / 16 bit、1 / 2 ch。既定のステレオ平均に加え左右指定が可能。44.1 / 48 kHz はフィルターの履歴と位相を保持して16 kHzへ変換。
- OLD は128サンプルのリングバッファに差分計算の履歴と開始信号の先読みを保持する。S1 / S2 は既存の S1BinaryStream の信号復調部分を共用。保持する転送列の上限は OLD 81,920バイト、S1 / S2 66,104バイト。最終段で形式別の検査、機種別のテキスト化、再コンパイル照合を行う。従来の一括APIは比較用に残した。
- 1入力は最大2,147,483,647フレーム。保護付きBASIC、複数テープの一括復元、RF64は対象外。実録音での精度、スマホでの復調とピークメモリは未確認。

## 再現と結果

SHARP側のJDK 21環境で `sh core/web-s1/direct.sh --offline` を実行。全14機種の一括版との照合、BINの直接復調試験、別途 `./gradlew --gradle-user-home .gradle-local --offline :core:desktopTest build` が合格。core/web-s1/build/sharp-direct/ の4ファイルを共通側 site/engine/sharp/ に取り込み、build.cjs のハッシュを更新した。

共通側の試験は次の順で実行できる。Chromeの準備と旧版指定は[ローカル試験手順](local.md)を参照。

```sh
node build.cjs
node tests/engine/test-sharp-basic.mjs
LONG_BASIC=1 node tests/engine/test-sharp-basic-stream.mjs
node tests/engine/test-sharp-direct.mjs
node tests/engine/test-sharp-boundaries.mjs
node tests/browser/test-offline.cjs
```

- [14機種の互換性](sharp-basic-compat.md)は正常161件、異常78件、機種間196通りが合格。BINの直接復調・分割境界も合格。
- PC-1245（OLD）、PC-1401（S1）、PC-1360K（S2）を代表機種とし、6周波数で1フレーム、不規則、65,536フレーム、一括投入の復元結果を従来版と比較。本文・名前・サイズが一致。信号途中の切断、RIFF長不一致、非連続入力は拒否。
- Nodeで44.1 / 48 kHzの16 bitステレオ合成WAV計6件（9,392,636〜10,612,304バイト）を復元。チャンネル指定、進捗、中止後の再実行、analyzeを検証。全体読み出しを禁止した試験で最大の読み出しは262,096バイト。
- LONG_BASIC=1 では48 kHz、16 bitステレオの60分相当（172,800,000フレーム）を3形式で確認。無音部分を要求ごとに生成する仮想ファイルを使用し、各2,637区間で末尾の合成BASICを復元。実ディスクの速度や60分連続信号の測定には使えない。
- Chromeのオフライン画面で代表3機種に8 MiB超の無音を前置し、復元・BAS保存・編集後の再生成WAVが無音前置前のWAVと一致。残り11機種は通常長で確認。
