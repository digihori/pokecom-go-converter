# 共通Web通常版のSHARP直接復調

2026-12-23、共通Web main（基準 a68c59d）の通常ビルドに適用。API 0.1。SHARP main の基準 2d293ee1624f94a5b4d4701d39cb418cd65afb34、s3-direct-8、dirty。ローカル統合のみ。正式リリースと実録音検証は未実施。

## 受け渡しと経路

SHARP側で `sh core/web-s1/direct.sh --offline` により生成する build/sharp-direct/ を共通側 site/engine/sharp/ に同梱した。manifest SHA-256 は `e43c774ea76fddad14483a481b1c894eb46b69b038330e6d5f2fed40fa357768`。共通ビルドでmanifestと各ファイルを検証し、配布物からオフラインキャッシュの版を生成する。共通側の再ビルドに他リポジトリは不要。

- S1 BIN 10機種の復元・解析で44.1／48 kHz、16 bit、モノラル／ステレオを直接復調する。チャンネル自動は左、右の順で各ストリームに明示する。元のフレーム位置で進捗と診断を扱う。
- 直接復調時のみ次の1区間を先読みする。1区間は最大262,144フレーム、ステレオ16 bitで1 MiB。Wasm側は65,536フレームずつ処理する。
- 8 bitや他レート、Wasmなし、Wasmコンパイル不可では従来経路を使う。信号異常を理由に同一チャンネルを別方式で再試行しない。BASIC 14機種とBIN作成、CASIO C3の対応範囲は維持。manifestのPCM対応表は従来の合成往復基準のまま。

## 回帰試験

macOS、Node.js 26.5.1、Chrome 159.0.8154.113。共通Web直下で実行。ブラウザ試験にはPlaywrightとChromeを使用。

```sh
node build.cjs
node tests/engine/test.cjs
node tests/engine/test-wave.mjs
node tests/engine/test-client.cjs
node tests/engine/test-sharp-direct.mjs
node tests/engine/test-sharp-stream.mjs
TEST_NOISE=1 node tests/engine/test-sharp-stream.mjs
node tests/browser/test-offline.cjs
node tests/browser/test-sharp120.cjs
```

全件合格。新規の tests/engine/test-sharp-direct.mjs は実Workerの復調経路、番地、全バイト、信号破損時のエラー、8 bitとWasm利用不可時の互換性を確認する。120分のNode試験は両高レートで雑音あり／なし、中止後再実行、自動選択で左から右への再試行を確認。SHARP側の verify-direct.cjs も合格。

更新前の s3-probe-5 のビルドを LEGACY_SITE に指定した tests/browser/test-offline.cjs も合格。保存内容の復帰、オフライン再起動、更新、SHARP OLD／S1／S2 BASIC、BIN、PB-100／PB-110 SAVE／SAVE A、中止、ダウンロードを確認。外部通信の検出なし。

## Chromeでの120分合成WAV

PC-1360K。各1回、雑音なし。ROM、0000〜FFFF、最終フレームと保存した65,536バイトが一致した。SHA-256 は `d50c6246dd3d41aaffb8e563b5e61b9ba2ddb5937107421e5db9a3bd4caa1b85`。

|kHz|PCM|復元 秒|Renderer RSS 観測最大 MiB|Worker JSヒープ 観測最大 MiB|
|---:|---|---:|---:|---:|
|8|8 bit mono|0.403|512.05|2.34|
|44.1|16 bit stereo|0.560|517.30|1.62|
|48|16 bit stereo|0.635|515.34|1.60|

RSSはRenderer全体の合計で、変換による増分は示さない。短時間の標本で瞬間最大は未確定。[同一エンジンでのiPhone測定](mobile-direct8.md)は統合前の試験コピーの結果。今回の通常版でのスマホ再試験、画面ロック復帰、実録音、実機LOADは未実施。
