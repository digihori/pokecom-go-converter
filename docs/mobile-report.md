# iPhone SE 実機での SHARP BIN 120分試験

2026-12-23、iPhone SE（第3世代）、iOS 27.2.1、Safari。共通 Web のローカルビルド、SHARP s3-probe-1（dirty）。[PC の測定](sharp120.md)とは別に、実機のブラウザで実行した。

## 前景での復元

PC-1360K、信号形式 S1 BIN。8 kHz・8 bit・モノラルの合成 WAV は 57,600,044 バイト、7,200 秒。iPhone 側の実エンジンで合成した約35分19秒の信号を、75分＋137フレームの位置に置き、前後は無音。合成 File を共通画面の入力欄に設定し、通常の解析ボタンから実 Worker を起動した。手動のファイルピッカー、実録音、実 ROM、実時間の120分再生、オフライン再起動は対象外。

| 条件 | 復元時間 | 読み取り | 検証 |
|---|---:|---:|---|
| 通常 | 33.779 秒 | 57,600,000 フレーム | PASS |
| Activity Monitor 記録中 | 36.169 秒 | 57,600,000 フレーム | PASS |

2件ともテープ名 ROM、0x0000〜0xFFFF、結果バッファの全65,536バイトが (73 × i + 128) mod 256 に一致。時間は解析開始から結果確認までの端末時計で、約100 ms間隔で完了を確認。試料生成・ファイル保存は含まない。ダウンロードしたファイルとの比較は未実施。HTTP の専用試験ページで自動処理したため、Web インスペクタやリモートオートメーションは不要。

## 再現手順

Mac と iPhone を同じ信頼できる LAN に接続し、共通 Web リポジトリ直下で実行する。

```sh
node build.cjs
TEST_HOST="$(ipconfig getifaddr en0)" node tests/mobile/mobile-test.cjs
```

en0 は使用中の LAN インターフェースに合わせる。表示された一時 URL を iPhone の Safari で開く。USB ペアリング済みであれば環境変数 IOS_UDID を指定して Xcode の devicectl から開くこともできる。アドレスとポートは起動ごとに変わる。テスト専用の HTTP サーバーは60分で停止する。試験後はタブを閉じ、必要に応じてサーバーを Ctrl+C で終了する。

テスト用ページには同一オリジンへの計測通知を許可し、テストスクリプトを追加する。送信対象は試験イベント、時間、進捗、表示状態、サイズ、成否。試料の波形や BIN は送信しない。配布用サイトの CSP とキャッシュ資産にこの仕組みを含めない。実ファイルを読み込ませない。

## 画面ロックの試験方法

通常は「PASS」後、URL に #lock を付けた場合（自動起動では LOCK_ONLY=1）は lock-ready 後に「ロック試験」をタップ。進捗が10%を超えたらサイドボタンで画面をロックし、15秒後にロック解除して同じタブへ戻る。Mac 側の lock-start、hidden、visible、progress、PASS または FAIL を記録する。復帰時に loaded が再度出る場合はページ再起動として扱い、新規試験の PASS と途中復帰を区別する。手動のロック時刻も記録する。visibilitychange はタブ切り替えでも発生するため、これだけでロックを認定しない。

### 再試験結果 — 復帰後の完走を確認

2026-12-23、同じ iPhone で利用者がサイドボタンでロックし、解除後に同じ Safari タブへ復帰。試験ログと利用者の復帰報告を照合した。[全13イベント](results/mobile-lock.csv) の記録は同一試行で、ページ再起動・再実行・進捗の巻き戻りなし。

| 状態 | 開始からの秒数 | 処理済みフレーム |
|---|---:|---:|
| 非表示 | 9.845 | 18,479,187 |
| 再表示 | 37.795 | 19,920,825 |
| PASS | 60.261 | 57,600,000 |

非表示区間は27.950秒。再表示から22.466秒後に、テープ名・両端番地・全65,536バイトの一致を確認した。前後で表示進捗が1,441,638フレーム増えたが、非表示中の中間通知はない。処理継続時間や完全停止の有無は不明。バックグラウンドでの連続実行は保証しない。ロック試験では Instruments を併用せず、以下のメモリ値は前景試験のもの。

初回のロック操作は利用者の復帰報告と端末の visible 表示を確認した。旧サーバーの記録が通常試験で途切れており、解析中のロック時刻と復帰後の成否は判定できなかった。初回は判定保留。Android と高レートのロック復帰は未実施。[44.1 / 48 kHz の iPhone 前景試験](mobile-high.md)は別途実施した。

修正版は結果を表示したままにし、同じ URL の localStorage に計測イベントを最大80件保持する。端末側で復元失敗やページ再起動も確認する。サーバーの標準出力を一時ファイルに保存して `node tests/mobile/check-mobile-lock.cjs < 試験ログ` で照合する。先頭行には専用 URL があるため元ログを共有しない。実際のロック操作は利用者の報告と照合する。

## WebKit メモリ

Xcode Instruments「Activity Monitor」の activity-monitor-process-live を使用。タブを開く前後の WebContent プロセスの差分と CPU 時間の増加で試験タブを特定。専用 Worker を含む WebContent プロセスの値であり、JS ヒープ単独、Safari 全体、端末全体とは別。iOS と macOS でメモリ指標が異なるため PC の RSS と直接比較しない。

| 時点 | Physical Footprint（MiB） |
|---|---:|
| 読み込み・試料作成中の最大 | 119.13 |
| 解析直前 | 26.53 |
| 解析中の最大 | 44.44 |
| 解析中の中央値 | 31.34 |
| 解析後の最終観測 | 29.75 |

復元中は直前から最大17.91 MiB増。開始直後のピーク後、中盤は概ね29〜34 MiBで推移し、結果表示付近で約40 MiBとなった。別指標の Real Mem は復元区間で最大211.77 MiB、試料生成を含む最大228.75 MiB。指標は加算しない。試料を端末上で生成しており、通常のファイル選択と初期メモリが異なる。

[進捗データ](results/mobile-progress.csv)・[メモリ時系列](results/mobile-memory.csv)。Mac が受け取った start と PASS の時刻を基準に、復元期間に重なるサンプル36件を集計した。約1秒間隔の観測で、通信遅延・サンプル境界のずれや瞬時ピークの見落としがあり得る。前後を含め55件。1回の測定からリークの有無や長時間の上限は判定できない。

### 測定値の再抽出

Activity Monitor の記録開始後に試験ページを開く。試験前後の WebContent PID を比較する。全プロセスの生トレースには他アプリ情報もあるため一時保存に限定し、共有対象を試験用 WebContent の値に絞る。Python 3.11 以降で、PID とサーバーログの ISO 時刻を環境変数に指定して実行する。

```sh
xcrun xctrace export --input phone.trace --toc --output phone.xml
xcrun xctrace export --input phone.trace --xpath '/trace-toc/run[@number="1"]/data/table[@schema="activity-monitor-process-live"]' --output table.xml
python3 tests/mobile/mobile-memory.py phone.xml table.xml "$WEB_PID" "$START" "$END" > mobile-memory.csv
```
