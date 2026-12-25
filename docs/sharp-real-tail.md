# SHARP S1 BIN 実録音の終端処理

現行版は [s3-bin-1 確定記録](sharp-frozen.md) を参照。以下は確定前の作業記録。


共通Webのローカル版 s3-direct-tail-1（dirty）。その後、SHARP本体に反映済み。

| 機種 | 旧版のエラー位置（44.1 / 48 kHz、フレーム） | 復元範囲 | バイト数 |
|---|---|---|---|
| PC-1401 | 2307799 / 2498029 | 3E00–4456 | 1623 |
| PC-1360K | 17487598 / 19051741 | C030–F9CF | 14752 |

PC-1401では転送1658バイト目の15単位を読み終えた後、停止波が途中で片側に偏った。PC-1360Kでは14896バイト完了後に約8ビット分の短周期波が続いた。旧版は前者で半周期長の異常、後者で次バイトの開始ビット異常を報告した。

ヘッダーの長さから検査値込みの最終位置を求め、最後の1バイトだけ128フレームの一括判定を外す。従来の停止条件の最小13単位で確定し、以降は短周期の半波192個までと散発的な終端変動8回までを許容する。上限は実録音に余裕を加えたローカル設定。別のデータ波や連続信号は拒否する。FF FF、検査値、サイズの検証は既存のKotlin処理を通す。再読や従来復調の自動再試行は追加していない。

## 再現

共通Web直下で実行。最後の試験のみ私有録音が必要。参照値は旧版の従来復調で取得したBINのSHA-256。実機メモリの独立した読み出しとの比較は未実施。

```sh
node build.cjs
node tests/engine/test-sharp-direct.mjs
node tests/engine/test-sharp-boundaries.mjs
node tests/engine/test-sharp-real.mjs
```

Chromeの自動判別から保存まで、各機種の44.1 / 48 kHzで一致。BASICも3機種6本成功。この時点で対象外だったPC-1245のOLD BIN 2本も[後続版](sharp-old-bin.md)で対応済み。スマホ実機での再測定は未実施。

修正元はSHARPの core/web-s1/direct.c。共通Webの tools/legacy/sharp-direct-tail.patch を適用し、既存の compile-signal.sh で生成したWasmを使用。node tools/legacy/sharp-direct-tail.cjs ../pgp/pokecom-go-plus/core/web-s1 で同一ツールチェーンによる再生成と照合が可能。旧版 s3-detect-1 の場合は元のWasmとmanifestを照合してから更新する。通常ビルドはSHARP作業ツリー不要。
