# SHARP BASIC 機種別の双方向変換

2026-12-23、API 0.1、共通Web通常版 s3-direct-8（dirty）。macOS、Node.js 26.5.1、Chrome 159、JDK 21。対象は合成WAV（8 kHz、8 bit、モノラル）。同じ機種でのBASIC → WAV → BASIC → WAVを検証した。実機での命令実行やテープの読み書きは未確認。

## 同一機種での結果

全14機種で、共通Workerの復元、Chromeオフライン画面のUTF-8 BAS保存、編集への受け渡し、再生成WAVの全バイト一致を確認した。以下は実装が受け付けた試料の範囲。「拒否」は該当する文字列の作成を拒否したことを表す。

|機種|形式|英小文字を含む文字列|半角カナ ｱｲｳ|日本語|Worker往復件数（各機種）|
|---|---|---|---|---|---:|
|PC-1245、1250、1251、1255|OLD|大文字化|拒否|拒否|10|
|PC-1260、1261|S1|保持|保持|拒否|12|
|PC-1350、1450、1460|S1|保持|保持|拒否|12|
|PC-1401、1402|S1|保持|拒否|拒否|11|
|PC-1360、1360K、1470U|S2|保持|保持|保持|13|

OLDで入力した "ABCabc" は "ABCABC" になる。行番号の区切りや空白も正規化される。元のテキストと再保存BASのバイト一致は保証されない。

- Workerで正常往復161件。FOR／NEXT、GOSUB／RETURN、比較演算子6種、引用符・REM、機種別特殊記号、円記号、行番号999／1000、24行の複数ブロック、S2の行参照などを確認。解析時の形式・名前・サイズと復元時のメタデータも照合。
- 異常系78件。非対応文字、OLDの行番号1000、8文字の名前、WAV末尾切断、異形式、下記の単独CHAINを検査。別途コア試験で最終検査値の破損を拒否。
- SHARP側の BasicProbe.kt で記号コード、プログラムイメージ、再コンパイル、復元と再生成を照合。JVM／Node.js／Chromeで合格。既存の test-data/basic/ai 内11本も通常版エンジンで再生成WAVが一致。

## 他機種指定時の挙動

[全196通りの記録](results/sharp-basic-pairs.csv)。CHAIN と特殊記号を併用した1試料を機種ごとに生成し、各機種指定で復元した。同一機種14組を含む50組でテキストと再生成WAVが一致。異形式122組と、S1内で記号コードの異なる24組は拒否された。この結果だけで他機種との一般的な互換性は判断できない。

S1でも PC-1260／1261／1401／1402 と PC-1350／1450／1460 で記号やトークンが異なる。記号を除いた単独の `10 CHAIN "T"` では、PC-1261が文字列として格納したCHAINをPC-1350が命令として再符号化し、BASIC_ROUND_TRIP_MISMATCH になった。変換時には元の機種を指定する。WAV作成に成功しても、実機でその命令が実行できるとは限らない。

## 再現手順

共通Web直下で実行。最後の試験はChromeとPlaywrightを使用する。

```sh
node build.cjs
MATRIX_CSV=build/basic-pairs.csv node tests/engine/test-sharp-basic.mjs
cmp build/basic-pairs.csv docs/results/sharp-basic-pairs.csv
node tests/browser/test-offline.cjs
```

SHARP側は core/web-s1/S3.md を参照。全語彙、全文字、機種別RAM容量、保護付きプログラム、実録音、実機LOAD、スマホ画面は今回の判定外。
