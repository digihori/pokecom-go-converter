# SHARP直接復調の分割境界と診断

2026-12-23。共通Web通常版 s3-direct-8、API 0.1。PC-1360K、S1 BIN。8 kHzの合成波形を44.1／48 kHz、16 bitに展開し、先頭137フレームと末尾4096フレームの無音を追加した。実録音は使用していない。

## 試験条件

- 本体長1、119、120、121、240バイトをすべて終了番地FFFFに合わせた。本文全バイト、ROM名、開始・終了番地を比較。
- 121バイトの波形で、120バイト目直後の検査値、最終検査値、FF FFの各バイトを個別に1ビット変更。残り1件は終端と最終検査値の計3バイトを削除。いずれもRIFFの宣言長は正常。
- 一括、均等、固定シード654の不規則長、リーダー・ビット・バイト・検査値・無音・末尾直前の強制分割、1フレームずつで比較。2レート × 10試料 × 5方式の100件が一致。エラー位置は先頭の無音、リーダー32768サンプルと1バイト256サンプルから算出。終端記号の異常は終端の先頭、欠落は入力末尾を期待値とした。
- Workerでは5種類の破損を各レートでモノラルと左無音・右信号のステレオ自動選択に通し、20件で診断種別・元フレーム・周波数を確認した。
- 262144フレームの上限とその2倍の前後各1フレームおよび同値を2レートで試験。12件で実際のFile.slice範囲が期待する均等分割と一致し、BINも一致。

## 判明した問題と修正

Kotlinのエラー文の先頭に処理段階名 TRANSFER_DECODE が付くため、共通Workerが具体的な原因を失っていた。S1 BINで判別可能な原因を取り出し、検査値不一致は契約の CHECKSUM_ERROR に変換した。終端記号の異常は MISSING_TERMINATOR、欠落は TRUNCATED_INPUT として通知する。チャンネル自動選択では、先に同期を失った場合に後続チャンネルで判明した転送エラーと位置を優先する。

## 再現

共通Web直下で実行。オフライン画面試験にはPlaywrightとChromeを使用。

```sh
node build.cjs
node tests/engine/test-sharp-boundaries.mjs
node tests/engine/test-client.cjs
node tests/engine/test-sharp-direct.mjs
node tests/engine/test-wave.mjs
node tests/engine/test-sharp-basic.mjs
node tests/browser/test-offline.cjs
TEST_NOISE=1 node tests/engine/test-sharp-stream.mjs
```

Chromeオフライン画面で左無音・右検査値破損の48 kHz入力を試験し、検査値エラー、日本語の説明、元フレームと秒表示を確認。破損した復元結果は表示されなかった。BASIC全14機種、CASIO、オフライン再起動と更新、両高レートの120分雑音入り合成入力の中止・再実行・全65,536バイト照合も合格。実機録音とスマホ通常版の確認は別工程。
