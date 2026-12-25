# SHARP の直接復調と16 kHz経由の比較

2026-12-23、iPhone SE（第3世代）、iOS 27.2.1、Safari 前景。[通常版](mobile-locked.md)の結果を再利用し、s3-direct-1 は同一条件で各1回実施。信号と背景に疑似雑音を加えた合成 WAV（16 bitステレオ、右）を使用。両レートで名前 ROM、0000〜FFFF、形式、最終フレーム、全65,536バイトが一致。

|kHz|通常版 秒|直接 秒|読み出し 秒|直接復元中の最大 MiB|記録|
|---|---:|---:|---:|---:|---|
|44.1|8.809|9.855|0.715|60.60|[進捗](results/direct-44100-progress.csv)・[メモリ](results/direct-44100-memory.csv)|
|48|9.018|10.267|0.793|54.89|[進捗](results/direct-48000-progress.csv)・[メモリ](results/direct-48000-memory.csv)|

復元中の WebContent の Physical Footprint は Activity Monitor で約1秒ごとに観測した最大値。瞬間ピークは不明。読み出しは別実行で端末内の合成 File を分割取得した。

|kHz|120分内の信号 秒/音声分 通常→直接|単独24秒の信号 feed ms 通常→直接|背景24秒の feed ms 通常→直接|
|---|---:|---:|---:|
|44.1|0.167 → 0.169|286 → 63|13 → 15|
|48|0.168 → 0.168|296 → 69|9 → 18|

録音上の76〜110分内の最初と最後の通知を比較した概算。連続処理中の信号速度はほぼ同じで、背景雑音部分は通常版が速かった。単独試験は信号先頭から状態を初期化するため、通常版で開始位置により再利用が効きにくい条件を含む。短区間の優位は120分全体では得られず、通常版を維持する。実録音と振幅・速度の大きい変動は未検証。

## 再現

SHARP 側の core/web-s1/DIRECT.md に従い direct.sh で別ビルドを生成する。共通 Web の一時コピーで site/engine/sharp を build/sharp-direct の中身に差し替え、build.cjs の SHARP 用ハッシュを試験用 manifest.json の SHA-256 に合わせる。node build.cjs の後、[雑音入り試験](mobile-noise.md)の TEST_NOISE=1 と TEST_PROFILE=1 の手順を使用する。測定では速度内訳に decoder.direct を追加し両レートで true を確認した。通常版と公開環境には試験エンジンを反映していない。

[背景雑音のスキップと交差検出の改修後の比較](mobile-direct2.md)
