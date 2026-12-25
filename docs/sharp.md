# SHARP担当の作業票

現行版は [s3-bin-2 統合記録](sharp-frozen.md) を参照。以下は確定前の作業記録。


[入口](README.md) · [製品仕様](product.md) · [逐次処理](streaming.md) · [契約](contract.md) · [引き継ぎ](integration.md)

対象は digihori/pokecom-go-plus。調査基準 b1abe5c。2026-12-21の確認時に DesktopWavOperation.kt などに未コミット変更あり。最初に AGENTS.md と git status --short を確認し、作業ツリーとHEADの差を区別する。既存編集を巻き戻したり成果物に混入させたりしない。

## S1 最優先の移植性検証

- [ ] core/src/commonMain/kotlin/com/digihori/pgp/core/wav を調査。現行のビルド設定と依存関係を確認し、最小のKotlin/JSブラウザ向け試作を作る。JS動作は未確認。
- [ ] 合成BIN → S1BinaryCodec → S1SignalEncoder → PcmWavWriter → PcmWavReader → S1SignalDecoder → S1BinaryCodec → BIN の往復を検証。JVMとJSで全バイト、ファイル名、開始・終了番地を比較。工程名S1と信号形式S1を区別する。
- [ ] DesktopWavOperation の選択処理を調べ、機種依存部分と共通化できる処理を分ける。java.nio、ファイル操作、UI、スレッドを共通層へ持ち込まない。問題があれば依存箇所と最小再現手順を先に報告する。

## S2 ROM録音の逐次復元

- [ ] PcmWavReader の全量コピーを避け、HighRateSignalInput の44.1/48kHz→16kHz変換の位相・履歴を継承。S1SignalDecoder のリーダー検出、同期、次バイト先読み、末尾無音判定を区間境界から独立させる。
- [ ] まず波形だけ逐次処理し、上限検査済みの転送バイトを蓄積して既存S1BinaryCodecで最終検証。検査済みブロック数を途中表示する場合は逐次検証も実装し、未検証分を成功表示しない。
- [ ] 現行S1形式は16bitアドレス範囲。開始番地＋長さが65,536を超える場合は拒否。120バイト単位の検査と最終ブロックの特別な終端処理を保持。長さ1、119、120、121、240、開始0の65,536バイト、範囲超過、検査値破損、終端欠落を試験。
- [ ] 合成データで長時間試験。実ROMの配布を前提にしない。録音時間の上限と単一転送のアドレス制約を混同しない。

## S3 BASICと提出条件

- [ ] OldWavCodec、OldSignalDecoder、S1BasicCodec、S2BasicCodec、source/basic/BasicProgramCodec と機種別トークン処理の依存を確認。OLD、S1、S2でBASICの双方向試験を行う。
- [ ] 機種×形式×BASIC/BIN×方向の対応表とPCM条件を提出。S1のBIN試験結果を他形式へ拡張解釈しない。開始・終了番地と実行番地を区別する。
- [ ] JS一式、manifest、合成試料生成手順、境界・長時間・破損試験結果、未対応事項を統合担当へ渡す。
