# 共通契約 v0.1 案

[作業入口](README.md) · [逐次処理](streaming.md) · [台帳](integration.md)

## 境界

共通UI → メーカー別Worker → 各リポジトリのKotlin/JSアダプタ → 共通層のコーデック。Kotlinランタイムや内部クラスをメーカー間で共有しない。以下は新規契約案。既存の convert 関数は移行中も残す。

| UIからの操作 | 引数の要点 | 結果 |
|---|---|---|
| getVersion | なし | 契約版、エンジン版、ソースSHA |
| capabilities | なし | 機種ごとの形式・方向・データ種別・入力PCM制約・対応メタデータ |
| validate | 機種、形式、内容、設定 | 容量、診断 |
| encode | validateと同じ | WAV、メタデータ |
| analyze | File、機種、チャンネル指定または自動 | 診断、区間、形式候補 |
| decode | analyzeと同じ、必要なら形式指定 | 内容、メタデータ、診断 |
| cancel | 対象と同じjobId | cancelled |

要求例（decode時は別途同じオブジェクトの file に File を設定する）

```json
{"api":"0.1","jobId":"j1","vendor":"casio","op":"decode","model":"PB-100","channel":"auto"}
```

応答例（説明用）

```json
{"api":"0.1","jobId":"j1","vendor":"casio","event":"result","format":"SAVE","kind":"basic","text":"10 END","meta":{"name":"TEST"},"diagnostics":[]}
```

- vendor は casio / sharp。機種IDと形式IDは capabilities の値を使用。BASICは text、BINとWAVは bytes（ArrayBuffer）。JSON例は説明用で実通信は postMessage。転送後に元バッファが切り離されるため編集用データの所有権に注意。
- 応答は progress（processedFrames、totalFrames）を0回以上、その後 result / error / cancelled のどれか1回。Worker強制終了時はUIで終了扱い。旧jobIdの遅延応答は破棄。
- meta は name、startAddress、endAddress（両端を含む）、対応時のみ entryAddress、サイズ、区間など。アドレスは整数で、表示時に16進化。未取得値を0で代用しない。
- diagnostics は code、severity、params、任意の frameOffset（元録音の0始まり）、blockIndex（0始まり）、address、line（1始まり）。例は UNSUPPORTED_FORMAT、TRUNCATED_INPUT、CHECKSUM_ERROR、LIMIT_EXCEEDED。翻訳はUIが担当。
- Worker内部で start(format, options) → feed(pcmBytes, firstFrame) を1回以上 → finish()。途中で cancel() の場合は破棄。format はPCM表現、周波数、チャンネル数、フレーム幅、総フレーム数を含む。ブラウザAPIはKotlin共通層に入れない。

## 受け渡し

各担当は独立ビルド可能なJS一式と manifest.json を提出。manifest に api、vendor、version、sourceCommit、entry、読み込み順の files と各SHA-256、対応表を記録。未コミットの試作は dirty と差分概要を付け、本番採用しない。統合側は同じ要求例で両Workerを試験し、版不一致時は変換を開始しない。

変更時は提案者が変更理由・入出力例・互換性・必要なテストを統合担当に渡す。統合担当がこの文書と共通試験を更新し、両担当へ同じ版を通知。破壊的変更では版を上げ、両方の試験が通るまで旧組合せを維持する。

## ローカル試験版の自動判別

[自動判別](local.md#wavの自動判別)の経路選択は共通UIで行う。各試行は独立した jobId を使う。SHARP の analyze / decode に限り、任意の `detect:true` を指定すると選択した信号形式に対する `models`（候補ID）と `model`（プレビュー対象）を返す。S1／S2 BASIC は物理形式を共有するため、結果の format が要求機種の形式と異なることがある。BASIC の decode では `interpretations` に機種別の model、text、name、size を含める。analyze は本文を返さない。CASIO は既存の復元結果と capabilities から共通側で候補を作る。

## 診断の補足

SHARPの診断は従来の code を維持する。params.cause があれば画面では具体的な原因を優先する。ソース上の row と column は1始まりで、BASICの行番号とは異なる。params.reason、maxLine、channel、sampleRate は取得時だけ利用する。録音レベルは共通Webの追加測定で、各社の復元成功判定には使わない。[表示と検証](local.md#エラー診断)を参照。
