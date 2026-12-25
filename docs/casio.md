# CASIO担当の作業票

[入口](README.md) · [製品仕様](product.md) · [逐次処理](streaming.md) · [契約](contract.md) · [引き継ぎ](integration.md)

対象は digihori/pokecom-go-pb。調査基準 df3e2d6。担当は pb-core、pb-session とCASIO用JSアダプタ・テスト。共通画面、PWA、他社エンジンは統合担当と分離する。

## C1 現状固定と往復試験

- [ ] [現行Web版](https://github.com/digihori/pokecom-go-pb/blob/df3e2d666ff691b413bdb169cc139fd7fc25baad/web-converter/README.md) の手順と [Converter.kt](https://github.com/digihori/pokecom-go-pb/blob/df3e2d666ff691b413bdb169cc139fd7fc25baad/web-converter/src/jsMain/kotlin/Converter.kt) を確認。SAVE、SAVE A、構文チェック、バンク選択とステップ数表示を回帰試験する。共通Webは標準544・拡張1,568を使用量の目安とし、超過によるWAV出力の制限は行わない。
- [ ] [PbWav.kt](https://github.com/digihori/pokecom-go-pb/blob/df3e2d666ff691b413bdb169cc139fd7fc25baad/pb-session/src/commonMain/kotlin/org/digihori/pb/session/PbWav.kt) の read、analyze、decodeProgram を確認。まず短い既知WAVをKotlin/JSで復元し、JVM結果と比較する。
- [ ] PB-100／PB-110の機種を明示。SAVEは単一プログラムを復元し、元の保存バンク番号を推測しない。SAVE Aは空バンクを含む10バンクの位置を保持し、ProgramBankFileで再入力可能なテキストにする。

リポジトリ直下での現行試験例（JDK 21）

```sh
./gradlew -PincludeWeb=true -PincludePlayer=false :web-converter:localDist :pb-core:jvmTest :pb-session:jvmTest
node web-converter/test.cjs
```

## C2 逐次化

- [ ] 現行の一括入力制限は64MiB、800万フレーム。単に解除せず、Web向け逐次経路を追加。既存アプリの一括APIと保護条件を維持する。
- [ ] リードイン、SAVEの行境界分割、SAVE Aの連続データ、無効フレーム、左右チャンネルの選択を試験。解析区間、バイト数、診断の位置を元録音基準で返す。
- [ ] 変数用PUTをBASICとして返さない。未対応形式を明示。[実機検証記録](https://github.com/digihori/pokecom-go-pb/blob/df3e2d666ff691b413bdb169cc139fd7fc25baad/docs/develop/cassette-wav-output.md) の22,050Hz・8bit・モノラル正弦波を維持する。

## C3 提出条件

- [ ] SAVE は 10 END、SAVE A は次の入力で、作成→解析→再作成後のプログラムとバンク配置を比較。

```text
[P0]
10 X=1
[P1]
10 END
```

- [ ] 利用可能なら実機録音 casio-bas-save.wav、casio-bas-savea.wav と旧矩形波を追加検証。個人ファイルは配布物やGitに含めない。
- [ ] 分割一致試験、破損診断、既存出力の回帰結果、JS一式、manifest、再現手順を統合担当へ渡す。
