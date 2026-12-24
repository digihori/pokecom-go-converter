# 共通 Web ローカル統合版

2026-12-22。公開・push なし。PB の現行 UI・保存処理・PWA・テストを移行し、メーカー別の実エンジンを同梱した。モックは変更していない。

SHARP BINの通常想定は最長60分程度。[120分の逐次復元・メモリ測定](sharp120.md) は最悪条件での負荷試験として記録する。PC の Chrome で合成 WAV を検証。[iPhone SE の前景試験・メモリ測定・ロック復帰](mobile-report.md)も実施。[44.1 / 48 kHz の iPhone 前景試験](mobile-high.md)では全バイトが一致したが、旧版では復元に約31分を要した。[逐次処理の改修後の再検証](mobile-fast.md)と[信号処理の高速化・実機再試験](mobile-signal.md)、[雑音入りの実測](mobile-noise.md)・[同期後の高速化](mobile-locked.md)も参照。

2026-12-23、[SHARP直接復調を通常ビルドに反映](sharp-direct-local.md)。高レート16 bitのS1 BINはSIMD対応時に直接復調し、1区間を先読みする。

[SHARP BASIC 14機種の互換性と再現手順](sharp-basic-compat.md)・[直接復調の分割境界と診断](sharp-boundaries.md)

## WAVの自動判別

「WAV 解析」で録音元のメーカーとファイルを選び「解析して復元」を押す。自動判別は選択したメーカー内で行う。手動指定では事前判別を省き、指定機種・データ種別で復元する。

専用Worker（prefix.mjs）がPCMを最大0.25秒ずつ読み、無音を飛ばして同期音（CASIO 2,400 Hz、SHARP 4,000 Hz）を探す。別メーカーの同期音なら停止する。リーダー音の終了から最大3秒分のPCMで先頭の形式コードを調べ、対応する復調処理を1回起動する。無音・同期音の長さに制限はなく、3秒は実時間の上限ではない。S1とS2のBASICは共通経路で本復調し、最終的な形式と機種候補を確認する。エンジンは従来どおり先頭から読み直す。判別・復調中は中止できる。

先頭判別には振幅のしきい値（フルスケールの±1.5%）と同期音の周波数許容幅（±5%）がある。微弱な信号、速度ずれ、片側に別信号がある場合はチャンネルを指定するか、自動判別を外す。[iPhoneでの処理時間比較](iphone-prefix.md)も参照。

| 判別結果 | プレビュー機種の根拠 |
|---|---|
| CASIO SAVE / SAVE A | 形式に対応するPB-100とPB-110。切替時に指定機種で再復元する。構文診断で原文を修正しない |
| SHARP OLD / S1 / S2 BASIC | 転送種別 02 / 07 / 27（16進）を確認し、機種別に復元・再コンパイルしてバイト一致したもの。機種切替時は復調済みの結果を使用 |
| SHARP OLD BIN | [PC-1245のWAV作成・逐次復元](sharp-old-bin.md)。テープ名は英数字で最大7文字 |
| SHARP S1 BIN | 検査に通ったBINの形式に対応する10機種。番地やデータから機種固有の動作は保証できない |

録音元は断定しない。現在の機種が候補にあれば維持し、なければ最初の候補をプレビューする。候補で本文が変わる場合は注意を表示する。作成画面へ渡す際に対象機種を確認する。複数テープの一括抽出と保護付きBASICは対象外。[SHARP実録音の試験結果](sharp-real-tail.md)を参照。[iPhone Safari実機で14本の自動判別と手動指定を確認](iphone-real.md)。[Android Chrome実機で同じ14本の自動判別を確認](android-prefix.md)。

2026-12-24、`node test-sharp-basic.mjs` で14機種の試料を全196通りの個別指定結果と照合。候補と本文が一致。PC-1261の CHAIN を PC-1350 として再符号化できない場合も除外した。`node test-offline.cjs` でメーカー不一致の拒否、機種切替、手動指定、日英表示、破損時の診断、オフライン動作を試験。SHARP側は JDK 21 で `sh core/web-s1/direct.sh --offline` を使用。CASIOの確定ZIPは変更なし。

## 表示言語と画面

右上で「自動」「日本語」「English」を選択。「自動」はブラウザの優先言語を順に調べ、日本語・英語のいずれもない場合は英語で表示する。選択を localStorage の `pokecom-converter.language` に保存。保存が許可されない場合も開いている画面では切り替えられる。IndexedDB の形式は変更していない。

画面上部でWAVの作成・解析を切り替える。PC幅では解析結果と入力欄を左右に配置。スマホ幅では作成後に再生・ダウンロード欄へ、解析成功後に復元結果へボタンで移動できる。移動だけでは再生しない。

WAVとBINはファイル選択とドラッグ＆ドロップに対応。BINは開始アドレスに合わせて先頭最大96バイトを16進表示する。

復元結果の上に録音情報を表示し、CASIOの区間ごとの時刻・バイト数・フレームは「区間の詳細」にまとめた。診断コピーには元の区間データも含める。ヘルプ、保存通知、進捗、共通診断、読み上げラベルも切替対象。[エラー診断](#エラー診断)も言語変更時に再表示する。

`node test-offline.cjs` は日英切替、オフライン再起動、下書き・ファイル名・復元本文の保持を試験する。`UI_PREVIEW=1` を付けると build/ に英語の作成画面（幅320・390・820・1280px）と日本語の解析画面（幅390px）を保存する。Chrome の画面幅試験で、スマホ実機の確認は別途行う。

## エラー診断

- WAV作成時はCASIOのバンク・BASIC行番号と、ソース上の行・列を区別する。SHARPのコンパイル失敗では取得できた行・列と理由を表示する。入力内容は変更しない。作成画面でも診断をコピーできる。
- 復元時は取得できた時刻、元PCMフレーム番号、ブロック番号、チャンネル、エラーコードと再試行方法を表示する。フレームとブロックは0始まり。手動指定では指定した経路の診断を表示する。
- 自動判別は同期音なし、メーカー不一致、ヘッダ認識失敗、未対応形式を区別する。別メーカーへの再試行は行わない。判別後の復調エラーは経路と診断を表示する。
- 診断はコピーできる。表示言語の切替で再解析は行わず、再試行やファイル変更で前回の診断を消去する。
- 無信号・同期不良・検査値不一致などの場合は、別のWorkerが録音全体を最大65,536フレームずつ再読する。追加測定は中止可能。成功時やRIFFの長さが不正な場合は実行しない。測定に失敗しても元の診断を残す。
- ピークはチャンネルごとの最大絶対値をフルスケール基準のdBFSで示す。全ゼロ、一定値、−40 dBFS未満、同一極性の上限または下限が3サンプル以上続く場合に案内を出す。これらは目安。矩形波も上限に達する場合がある。測定だけで音割れや失敗原因を確定せず、音量の補正は行わない。
- 現行版の診断コード、CASIOの構文・入力文言71種と可変の容量・重複エラーを日英で扱う。既知の文言を共通側で対応付け、新しい未登録の文言には選択言語で一般案内を表示する。例外の全文を診断に含めない。エンジン更新時には対応表も点検する。
- `node test-client.cjs` と `node test-levels.mjs` で辞書と信号測定を試験。Chromeの `node test-offline.cjs` には、日英の行・列表示、バンクと構文、無音、切断、検査値不一致、診断コピーの照合を含める。コピー試験ではテスト用クリップボードを使用する。

## 起動と試験

リポジトリ直下で実行。Node.js 26.5.1、Chrome 159、macOS で確認。別リポジトリ、Gradle、CDN は起動に不要。

```sh
node build.cjs
node test-prefix.mjs
node test.cjs
node test-wave.mjs
node test-client.cjs
node test-sharp-direct.mjs
node test-sharp-boundaries.mjs
node test-sharp-basic.mjs
node test-sharp-stream.mjs
TEST_NOISE=1 node test-sharp-stream.mjs
python3 -m http.server 8765 --bind 127.0.0.1 --directory build/local
```

[ブラウザで開く](http://127.0.0.1:8765/)。file URL は利用不可。画面からメーカー・機種・データ・操作を選ぶ。WAV 解析はファイルを選び「解析して復元」。作成画面に渡す前に必要なファイルを保存する。

Chrome と Playwright がある環境で `node test-offline.cjs` を実行。旧サイトからの更新を試す場合は、テスト専用の旧静的サイトコピーを用意し `LEGACY_SITE=旧サイトのディレクトリ node test-offline.cjs` を実行。テスト用サーバーはループバックの一時ポートを使用する。

## 実録音の回帰試験

リポジトリ直下の `local-data/` に下記14本を直接置く。このディレクトリは Git 管理外。録音はテストからローカルファイルとして読み、公開用の site/、build/local/、オフラインキャッシュには含めない。

- SHARP 12本。ファイル名は `{bas,bin}-real-{1245,1401,1360k}-{44k,48k}.wav` の全組合せ。形式、機種候補、入力レート、サイズ、本文またはBINの SHA-256、BINの番地を照合する。
- CASIO 2本。`casio-bas-save.wav` と `casio-bas-savea.wav` を PB-100 と PB-110 で復元し、形式とC1の本文 SHA-256 を照合する。

```sh
node build.cjs
node test-sharp-real.mjs
node test-casio-real.mjs
node test-offline.cjs
```

メーカー別試験は不足ファイルがあれば失敗する。Chrome 試験は既定の場所にそのメーカーの録音が1本もない場合のみ、そのメーカーの実録音試験を省略する。一部だけあれば不足を報告する。録音の置き場所を変える場合は共通の環境変数 `POKECOM_TEST_DATA`、またはメーカー別試験の第1引数でディレクトリを指定できる。CASIO は既存の `CASIO_RECORDINGS` も共通設定より優先する。

## 引き継ぎ

- 共通 Web 基準 a68c59d9a43004d796e2b02eddb2c02147e52415。API 0.1 案のローカル試験。build.cjs で manifest と全 JS の SHA-256 を検証し、build/local/ の PWA 資産一覧・キャッシュ版を生成。Worker は実行前に API・メーカー・版・基準 SHA を照合する。
- CASIO [確定版](#casio-c3) 1b4c380d3aab38557a6088150fbf246679f987b0、0.1.0-c3、dirty=false。site/engine/casio/manifest.json の SHA-256 は d5d3f0fe73a7d00aca42804bede7b75a5371eb5c6ce9704091aba0b0a99ae6be。C3 Worker が RIFF と逐次処理を担当。PB-100、PB-110 の SAVE と SAVE A。旧 convert の回帰試験は worker.js 経由。
- SHARP [確定版](sharp-frozen.md) 6431ca7d87f47e9dc92feb1f98d3e9bd5d46d61b、s3-bin-1、dirty=false。site/engine/sharp/manifest.json の SHA-256 は 839a6b1445abf894539137640f1325265321066f0f3918e05721bb34021f9fcf。共通側で sharp-worker.mjs を追加。14機種 BASIC、うち10機種 S1 BIN、PC-1245 は OLD BIN 双方向。自動判別と手動指定に対応。BIN は wave.mjs で均等分割し、WebAssembly SIMD 有効時の S1 BIN 高レート16 bitは最大262,144フレーム（ステレオ1 MiB）、その他は最大65,536フレーム単位で供給。内部処理は最大65,536フレームずつ。位置は元の PCM 基準。[BASICは全形式で逐次復元](sharp-basic-stream.md)。左右平均またはチャンネル指定。BIN は16ビット番地内のみ、実行番地なし。
- Chrome 390×844 相当で旧版の保存・下書き・再起動・更新、オフライン状態の PB-100・PB-110 SAVE／SAVE A、PC-1245・1350・1360K BASIC、PC-1360K BIN（FF00〜FFFF）、範囲超過、中止と再実行、編集への受け渡し、再生成 WAV 一致、BAS／BIN／WAV 保存を確認。旧版の IndexedDB と scope を維持。BASIC 下書きはメーカー・機種別、BIN はタブ内だけ。テストで外部 HTTP 通信を検出せず。版不一致と遅延応答は模擬 Worker の単体試験。RIFF 異常長、奇数長チャンク、重複 data、分割境界は単体試験。
- 未判定はAndroid実機・iPhoneの高レート入力でのロック復帰、SHARPの追加実録音、全機種実機、正式なリリース更新。SHARP の入力 PCM は合成試験の 8 kHz・8 bit・モノラルを基準にし、高レート等は試験扱い。機種ごとの実機試験前に本番へ反映しない。

## CASIO C3

2026-12-22、pokecom-go-pb main の[引き継ぎ資料と測定記録](https://github.com/digihori/pokecom-go-pb/tree/320b27fd9429fd34e6301f1e50244e09f330b904/docs/develop)を確認。資料コミットと実装の sourceCommit は別。再コンパイルせず web-converter/build/c3/casio-c3-d5d3f0fe73a7.zip（SHA-256 `c096921cdfb213ced23deb91e5eb759a3f7bd5c85a0a2f6c0cb3efbd3362f191`）を展開。Git 登録済み web-converter-casio-c3-manifest.json とバイト一致。site/engine/casio/ の全9ファイルをキャッシュ対象に指定し、SHARP のランタイムと分離した。SHARP 担当の直近の報告は上記検証版まで。

旧 PB 静的サイトのコピーを LEGACY_SITE に指定し、上記 Chrome 試験を実施。CASIO の録音だけ別の場所を使う場合は `CASIO_RECORDINGS=録音のディレクトリ LEGACY_SITE=旧サイトのディレクトリ node test-offline.cjs`。音源は配布物に含めない。オフラインで SHARP から CASIO に戻り、casio-bas-save.wav と casio-bas-savea.wav を PB-100 / PB-110 で復元。4件とも開始直後に中止して再実行し、表示本文の SHA-256 は C1 と一致し、保存 BAS も表示原文と一致。340行は補正せず、再作成時の構文診断と復元成功を分離する。

解析は File を渡し、チャンネル・パス別の進捗を表示。作成用の時間制限は適用しない。CASIO の合成120分測定はエンジン単体の参考記録。BASIC録音は長くても10分程度を想定し、長時間試験は不要。画面ロック・復帰、PB 実機 LOAD / LOAD A は未確認。PUT / GET、複数テープ抽出、部分復旧、RF64、複数 data は対象外。
