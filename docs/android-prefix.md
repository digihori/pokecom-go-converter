# Android Chrome 実録音14本の自動判別

新旧とも14本合格。初回表示までの復調試行が計32回から14回になり、合計時間は60.0%短縮した。新版の事前判別は576〜813 ms。[個別結果](results/android-prefix.csv)の delta_ms は新版から旧版を引いた値。

| 対象 | 本数 | 旧版合計（秒） | 新版合計（秒） | 変化 |
|---|---:|---:|---:|---:|
| CASIO SAVE / SAVE A | 2 | 4.944 | 6.435 | 30.2%増 |
| PC-1245 OLD BASIC | 2 | 2.574 | 4.117 | 59.9%増 |
| PC-1401 / PC-1360K S1・S2 BASIC | 4 | 28.663 | 18.756 | 34.6%減 |
| PC-1245 OLD BIN | 2 | 10.696 | 5.748 | 46.3%減 |
| PC-1401 S1 BIN | 2 | 8.766 | 2.213 | 74.8%減 |
| PC-1360K S1 BIN | 2 | 48.124 | 4.247 | 91.2%減 |
| 全体 | 14 | 103.767 | 41.516 | 60.0%減 |

旧版でも復調が1回だった4本は606〜885 ms増加した。残り10本は短縮し、特に約400秒のPC-1360K BIN 2本で合計43.877秒短縮した。全体の短縮率は試料構成に依存する。

## 測定条件

2026-12-24、ANE-LX2J、Android 9、Chrome 138.0.7204.179（表示幅360 CSS px）。[iPhoneの前後比較](iphone-prefix.md)と同じ順序で local-data のCASIO 2本、SHARP 12本を使用。共通Webのローカル変更版を先に、次に旧版 07afa5c を測定した。エンジンは共通で CASIO 0.1.0-c3、SHARP s3-bin-1。各条件1回で、端末の温度などによる変動は分離していない。

録音元メーカー、機種欄の先頭、BASIC、自動チャンネル、自動判別オンを指定し、日英を交互に切り替えた。SAVEとPC-1360K BIN 44.1 kHzは中止後に再実行した。前景で解析ボタンを押してから初回結果の表示までを端末上で約20 ms間隔で観測。事前判別時間はWorkerの起動を含み、復調ジョブを要求するまで。USB転送、候補変更、出力照合は時間に含めていない。

形式、サンプルレート、機種候補、BINの番地、画面の横方向のはみ出しを確認。BAS／BIN保存用Blobを tests/fixtures/test-recordings.cjs のSHA-256と照合済みの基準データと全バイト比較した。CASIOはPB-100とPB-110の両方で確認。独立した原本との照合、ファイル選択画面の操作、端末への実保存、PWA更新・オフライン、画面ロック、メモリ測定は対象外。

## 再現方法

USBデバッグ承認済みのAndroid実機1台を接続し、Chromeを前景に保つ。リポジトリ直下で実行する。旧版の読み込みには Git の 07afa5c が必要。比較に使う共通Webのファイルを旧版に差し替えて試験用サーバーのメモリ上で配信する。

```sh
node build.cjs
TEST_ANDROID=1 node tests/mobile/mobile-real.mjs > build/android-prefix.log
TEST_ANDROID=1 TEST_BASELINE=1 node tests/mobile/mobile-real.mjs > build/android-selected.log
```

Macのループバックで待ち受け、adb reverse によって試験用のポートだけをUSB転送する。試験サーバーの終了時に転送を解除する。試験スクリプトと実録音は配布資産に含めない。
