# 統合手順とスレッド間の引き継ぎ台帳

[入口](README.md) · [製品仕様](product.md) · [共通契約](contract.md) · [CASIO](casio.md) · [SHARP](sharp.md)

## 全体進捗

2026-12-24 JST、共通Web・CASIO・SHARPの3スレッドを照合。工程3のローカル統合が進み、工程4の実機判定に一部着手。公開判定は保留。以後、各担当の報告をこの台帳に集約する。

| 担当 | 完了・確認済み | 残作業 |
|---|---|---|
| CASIO | pokecom-go-pb の実装 1b4c380 と資料 320b27f は main に push 済み。共通Chromeで PB-100／110 の SAVE／SAVE A 往復、実録音2本の表示と保存がC1基準に一致。合成120分はエンジン単体で確認 | ロック復帰、実機 LOAD／LOAD A |
| SHARP | pokecom-go-plus の 確定版 s3-bin-1 を共通側に導入。[BASIC 14機種](sharp-basic-compat.md)の合成往復、[OLD／S1／S2逐次復元](sharp-basic-stream.md)、S1 BIN 10機種、[PC-1245 OLD BIN 双方向変換](sharp-old-bin.md)対応。PC-1360K の雑音入り合成120分は[共通版](sharp-boundaries.md)と[iPhone前景の測定版](mobile-direct8.md)で確認 | [確定版](sharp-frozen.md)で実録音12本合格。高レートのロック復帰 |
| 共通Web | [Chromeローカル試験](local.md)で旧版からの更新、保存データ・下書き保持、オフライン変換、メーカー切替、中止・再実行、ファイル保存、[日英UI](local.md#表示言語と画面)、[日英のエラー診断・録音レベル](local.md#エラー診断)、[WAVの自動判別・機種候補](local.md#wavの自動判別)を確認 | API 0.1案の確定、AndroidとiPhoneでのPWA更新・オフライン確認 |

両manifestと収録ファイルのハッシュを再照合。機能試験は各報告時点の結果。iPhoneの[ロック復帰試験](mobile-report.md)は旧版 s3-probe-1 の8 kHz合成BINに限定。CASIOや現行高レート版には適用しない。

CASIOはBASICのみで、録音は長くても10分程度を想定する。長時間ファイルの試験は公開判定から除外し、既存の120分測定は参考記録として残す。

SHARPのBIN・ROM録音は通常最長60分程度を想定する。120分は最悪条件を想定した任意の負荷試験とし、公開の必須条件から外す。

### 次の作業

1. [iPhone Safari 実録音試験](iphone-real.md)でCASIO 2本・SHARP 12本の自動判別と手動指定に合格。[選択メーカー内でのヘッダ判別と実機比較](iphone-prefix.md)を追加。[Android Chrome実機](android-prefix.md)でも同じ14本の自動判別に合格。両OSのPWA更新・オフライン、画面ロック復帰は別途確認する。共通側の変更はこのスレッドで取りまとめ、同一ファイルの並行編集を避ける。
2. [SHARP実録音12本](sharp-old-bin.md)は復元済み。今後は独立した原本との照合を行う。
3. 両社の確定版でPCのローカル結合試験を実施済み。下記の公開前確認と復旧準備を行う。公開・デプロイは別途指示待ち。

## 作業順と担当

1. **準備**　統合担当が契約案、共通試験入力、出力例を確定。CASIOのC1とSHARPのS1は独立して先行可能。JS移植の障害を早期に共有する。
2. **並行開発**　CASIOはC2→C3、SHARPはS2→S3。統合担当は共通読み込み、模擬Worker、日英表示、PWA移行試験を進める。両担当の成果物が揃うまで模擬試験と実エンジン試験を区別する。
3. **ローカル統合**　pokecom-go-converter へ現行UIと試験を移し、PB単体の回帰確認後にSHARPを追加。移行完了まで現行 web-converter を維持。
4. **実機判定**　両メーカーの往復、スマホ、SHARP BINの長時間録音、オフライン、更新時の保存データを確認。未合格項目と利用制限を明記。
5. **公開**　公開指示後にのみ既存Pagesプロジェクトへ反映。既存サイト更新とGitへのpushは別操作。自動デプロイは未決定。

## スレッドをまたぐルール

会話履歴の自動共有を前提にしない。各担当は下の書式で自リポジトリの作業記録に残し、統合スレッドにそのパスと版を渡す。別環境なら記録そのものを渡す。共通契約とこの台帳は統合担当だけが更新し、機種別の実装から他リポジトリの作業ツリーを直接参照しない。設計の正本を移す場合は旧入口に移転先と版を残す。

| 担当 | 基準 | 状態 | 採用SHA・成果物 | 次の判断 |
|---|---|---|---|---|
| CASIO | df3e2d6 | C1〜C3 確定ZIPでローカル結合済み | [0.1.0-c3](local.md#casio-c3) 1b4c380d3aab38557a6088150fbf246679f987b0 dirty=false | スマホ・実機LOAD／LOAD A |
| SHARP | 2d293ee | 120分合成 BIN [PC](sharp120.md)・[iPhone 前景・ロック復帰](mobile-report.md)・[高レート再検証](mobile-fast.md)・[信号処理高速化](mobile-signal.md)・[雑音入り](mobile-noise.md)・[同期後の高速化](mobile-locked.md)・[通常版の直接復調と回帰試験](sharp-direct-local.md)・[BASIC 14機種の互換性](sharp-basic-compat.md)・[直接復調の分割境界と診断](sharp-boundaries.md) ・[S1 BIN実録音4本](sharp-real-tail.md) | [s3-bin-1](sharp-frozen.md) 6431ca7d87f47e9dc92feb1f98d3e9bd5d46d61b dirty=false | 実機読み出しとの照合 |
| 共通Web | a68c59d | Chrome ローカル試験済み | [記録と再現手順](local.md) | 実端末・契約確定 |

### 報告テンプレート

```text
日付・担当・完了工程・次工程 =
リポジトリ・ブランチ・基準SHA・成果SHA・未コミット差分 =
契約版・エンジン版・対応機種と形式 =
成果物とmanifestの場所・SHA-256 =
ビルド環境・再現コマンド =
試験入力・期待値・実測値・未実施項目 =
端末・ブラウザ・録音長・処理時間・ピークメモリ =
既知の制約・契約変更案・他担当への依頼 =
```

## 結合・公開前の確認

- [x] 採用する各エンジンの完全なコミットSHAを固定。各自のGradle Wrapperで別々にビルドし、manifestと配布ファイルのハッシュを検証。将来のCIも独立checkoutで同じ手順を使う。
- [ ] 現行の web-converter/test.cjs と test-offline.cjs を移行。両Workerのロード、切替、キャンセル、古い結果の破棄、診断コピー、BAS/BIN/WAV保存、入力の外部送信がないことを確認。
- [ ] 旧版で下書きと保存データを作成し、同じオリジンで更新。旧データがCASIOに残り、SHARPと混ざらないことを確認。Service Workerの資産一覧に両エンジンと翻訳を含め、全取得成功後に版を切替。変換中の強制更新を避ける。
- [ ] 初回オンライン準備後にネットワークを切り、再起動して両メーカーを初めて選ぶ場合も変換可能か試す。PC、iOS、Androidで結果を区別して記録する。
- [ ] [分割試験](streaming.md) とSHARP BINの通常想定（最長60分程度）での検証結果、PB実機のLOAD／LOAD A、SHARPのBASIC／BINの実機結果を記録。未検証の機種は対応済み表示にしない。
- [ ] 公開前に前版の配布物と復旧手順を保存。更新失敗時は前版を同じURLに再配置し、再起動・キャッシュ更新・保存データの読み出しを再確認する。
