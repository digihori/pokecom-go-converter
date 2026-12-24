"use strict";

// The pinned PB engine returns English parser messages and Japanese bank/file
// messages. Keep the adapter here so the signed-off engine stays byte-identical.
const pbSyntax = new Map([
    ["A BASIC line number is required","BASICの行番号を指定してください。"],
    ["A numeric condition requires an explicit string comparison","文字列を条件に使うには比較式が必要です。"],
    ["A string value is required","文字列を指定してください。"],
    ["Both operands of a comparison must have the same type","比較する値の型をそろえてください。"],
    ["Both operands of a string comparison must be strings","文字列同士を比較してください。"],
    ["Character cannot be displayed by the PB LCD","液晶に表示できない文字があります。"],
    ["Character has no PB-100 comparison rank","PB-100で比較できない文字があります。"],
    ["Close STR$ at this boundary","STR$ の括弧を閉じてください。"],
    ["Conditional nesting exceeds the current host limit","条件の入れ子が深すぎます。条件を分けてください。"],
    ["Expression exceeds the current host limit","式が長すぎます。短い式に分けてください。"],
    ["Expression nesting exceeds the current host limit","式の入れ子が深すぎます。式を分けてください。"],
    ["Expression parsing exceeds the current host work limit","式の解析上限を超えています。式を分けてください。"],
    ["Source exceeds the current host limit","ソースの処理上限を超えています。"],
    ["Source revision does not match","ソースの版が一致しません。再度読み込んでください。"],
    ["String/numeric expression nesting or work exceeds the host bound","文字列または数値の式が複雑すぎます。式を分けてください。"],
    ["Text exceeds the host input limit","入力テキストが長すぎます。"],
    ["Too many expanded instructions for the current host limit","展開後の命令数が上限を超えています。"],
    ["Too many expression tokens for the current host limit","式の要素が多すぎます。式を分けてください。"],
    ["Too many statements for the current host limit","文の数が上限を超えています。"],
    ["Close MID at this boundary","MID の括弧を閉じてください。"],
    ["Close RND or group the position expression","RND の括弧を閉じるか、位置の式を括弧で囲んでください。"],
    ["Close the variable index with a parenthesis","添字の括弧を閉じてください。"],
    ["Closing parenthesis is required at this boundary","閉じ括弧が必要です。"],
    ["Closing quote is required","文字列の引用符を閉じてください。"],
    ["DATA requires literal values","DATA に定数を指定してください。"],
    ["Empty statement","空の文があります。"],
    ["Expected a quoted string, string variable or MID","引用符付きの文字列、文字列変数、MID のいずれかを指定してください。"],
    ["Expression is incomplete","式が途中で終わっています。"],
    ["FOR requires TO","FOR に TO が必要です。"],
    ["FOR requires variable=initial TO limit [STEP increment]","FOR 変数=初期値 TO 終値 [STEP 増分] の形式で記述してください。"],
    ["IF requires THEN or semicolon","IF の条件の後に THEN またはセミコロンが必要です。"],
    ["IF requires a consequent","IF の条件が成立したときの処理が必要です。"],
    ["INPUT prompt must be a quoted string","INPUT の案内文を引用符で囲んでください。"],
    ["INPUT prompt requires a variable","INPUT の案内文の後に変数が必要です。"],
    ["INPUT requires a variable","INPUT に変数を指定してください。"],
    ["Invalid PUT or GET arguments","PUT または GET の引数を確認してください。"],
    ["Invalid numeric literal","数値の書式を確認してください。"],
    ["LET requires an assignment","LET に代入式が必要です。"],
    ["Line number must be 1..9999","行番号は1〜9999で指定してください。"],
    ["MID requires an opening parenthesis","MID に開き括弧が必要です。"],
    ["MODE requires a signed value or parenthesized expression","MODE に符号付きの値か括弧で囲んだ式を指定してください。"],
    ["No program lines were found","プログラム行がありません。"],
    ["ON requires GOTO or GOSUB","ON に GOTO または GOSUB が必要です。"],
    ["PB escape cannot be used at this position in an expression","この位置ではPBのエスケープ表記を使えません。"],
    ["PB-100 requires a line number or bank after THEN","PB-100では THEN の後に行番号またはバンクが必要です。"],
    ["PRINT CSR requires a value","PRINT CSR に値が必要です。"],
    ["PRINT requires a value","PRINT に値が必要です。"],
    ["Put quotes around the entire DATA string","DATA の文字列全体を引用符で囲んでください。"],
    ["READ requires a variable","READ に変数を指定してください。"],
    ["REM is unavailable on PB-100","PB-100では REM を使えません。"],
    ["REM must immediately follow the line number","REM は行番号の直後に記述してください。"],
    ["RESTORE# is a data bank command","RESTORE# はデータバンク用の命令です。"],
    ["RND requires two arguments separated by a comma","RND に2つの引数をカンマで区切って指定してください。"],
    ["SET requires E0–E8, F0–F9, or N","SET に E0〜E8、F0〜F9、N のいずれかを指定してください。"],
    ["STR$ requires a number, numeric variable or function first","STR$ の先頭に数値、数値変数または関数が必要です。"],
    ["STR$ requires an opening parenthesis","STR$ に開き括弧が必要です。"],
    ["Statement is not supported in the current BASIC subset","この文には未対応です。機種と命令を確認してください。"],
    ["Unexpected expression token","式に予期しない記号があります。"],
    ["Unexpected output token","出力文に予期しない記号があります。"],
    ["Unexpected string expression token","文字列の式に予期しない記号があります。"],
    ["Unknown or incomplete PB escape","PBのエスケープ表記を確認してください。"],
    ["Unsupported LCD character","液晶で使えない文字があります。"],
    ["Unsupported expression character","式に使えない文字があります。"],
    ["Use parentheses for a signed argument to this function","符号付きの引数を括弧で囲んでください。"]
]);
const pbInput = new Map([
    ["テープ名は半角英数字で1〜8文字です。","Use 1–8 ASCII letters or digits for the tape name."],
    ["この機種では変換できない文字または命令があります。","Unsupported character or command for this model."],
    ["バンク見出しまたは行番号付きのソースが必要です。","Start with a bank heading such as [P0] or a BASIC line number."],
    ["1〜9999の行番号とプログラムの本文が必要です。","Enter a line number from 1 to 9999 followed by a statement."],
    ["プログラムがありません。","No program found."],
    ["プログラムを入力してください。","Enter a program."],
    ["ソースが長すぎます（上限 65,536 文字）。","Source exceeds 65,536 characters."]
]);
function pbDetail(line) {
    const prefix=line.match(/^(?:(P\d) (\d*) +|(\d+)行目: *)/);
    const at=prefix?.[1]?prefix[1]+(prefix[2]?" · BASIC "+prefix[2]:"")+" · ":prefix?.[3]?sourceLocation(prefix[3])+" · ":"";
    const reason=line.slice(prefix?.[0].length || 0);
    if(pbSyntax.has(reason)) return at+tr(pbSyntax.get(reason),reason);
    if(pbInput.has(reason)) return at+tr(reason,pbInput.get(reason));
    let m=reason.match(/^容量を (\d+) ステップ超過/);
    if(m) return at+tr(reason+" メモリ設定またはプログラムの長さを確認してください。",
        "Memory exceeded by "+m[1]+" steps. Check the memory setting or shorten the program.");
    m=reason.match(/^行番号 (\d+) が重複/);
    if(m) return at+tr(reason,"Duplicate BASIC line "+m[1]+".");
    m=reason.match(/^バンク (P\d) が重複/);
    if(m) return at+tr(reason,"Duplicate bank "+m[1]+".");
    m=reason.match(/^Duplicate BASIC line (\d+)/);
    if(m)return at+tr("行番号 "+m[1]+" が重複しています。",reason);
    return at+tr("入力と対象機種を確認してください。","Check the input and selected model.");
}
function sourceLocation(row,column){
    return tr("ソース "+row+"行目"+(column?" "+column+"列目":""),"Source line "+row+(column?", column "+column:""));
}
const compileMessages={
    LINE_REQUIRED:["先頭に行番号が必要です。","Start the line with a BASIC line number."],
    LINE_SPACE:["行番号の後に空白かコロンを入れてください。","Add a space or colon after the line number."],
    LINE_LONG:["1行が長すぎます。複数行に分けてください。","Encoded line is too long. Split it into shorter lines."],
    CHARACTER:["この機種で使用できない文字または記号があります。","This model cannot encode a character or symbol here."],
    QUOTE:["文字列の引用符を閉じてください。","Close the quoted string."],
    REFERENCE:["参照先を0〜65535で指定してください。","Use a line reference from 0 to 65535."],
    LINE_NUMBER:["行番号の形式を確認してください。","Check the BASIC line number."]
};
const diagnosticMessages = {
    WORKER_ERROR:["エンジンを読み込めません","Could not load the conversion engine."],
    API_MISMATCH:["エンジンの版が一致しません","Engine version mismatch."],
    ADDRESS_RANGE:["開始番地とサイズを確認してください","Check the start address and size."],
    INVALID_NAME:["テープ名を確認してください","Check the tape name."],
    CHECKSUM_ERROR:["検査値が一致しません","Checksum mismatch."],
    TRUNCATED_INPUT:["入力が途中で切れています","The recording ends unexpectedly."],
    MISSING_TERMINATOR:["終端記号が正しくありません","Missing or invalid end marker."],
    TRAILING_DATA:["終端後に余分なデータがあります","Unexpected data after the end marker."],
    INVALID_HEADER:["ヘッダーの内容を確認してください","Check the file header."],
    LIMIT_EXCEEDED:["処理上限を超えました","Processing limit exceeded."],
    UNSUPPORTED_FORMAT:["形式または機種を確認してください","Check the format and model."],
    BASIC_COMPILE_ERROR:["BASIC の行番号・構文を確認してください","Check BASIC line numbers and syntax."],
    SYNCHRONIZATION_LOST:["同期信号を確認してください","Check the synchronization signal."],
    VALIDATION_ERROR:["ソース、容量、テープ名を確認してください","Check the source, memory usage and tape name."],
    INVALID_INPUT:["入力データを確認してください","Check the input data."],
    INVALID_LENGTH:["データ長が正しくありません","Invalid data length."],
    FORMAT_MISMATCH:["選択した形式と一致しません","The selected format does not match."],
    UNSUPPORTED_MODEL:["未対応の機種です","Unsupported model."],
    UNSUPPORTED_OPERATION:["未対応の操作です","Unsupported operation."],
    READ_ERROR:["ファイルを読み込めません","Could not read the file."],
    BUSY:["処理中です","The engine is busy."],
    INTERNAL_ERROR:["エンジン内部でエラーが発生しました","Internal engine error."]
};
Object.assign(diagnosticMessages,{
    VENDOR_MISMATCH:["同期音が選択したメーカーと一致しません。メーカーの設定を確認してください。","The sync tone does not match the selected brand. Check the brand setting."],
    HEADER_NOT_RECOGNIZED:["同期音の後のヘッダを認識できません。機種とデータ種別が分かる場合は自動判別を外してください。","Could not recognize the header after the sync tone. If you know the model and data type, turn off automatic detection."],
    UNSUPPORTED_TAPE:["未対応のテープ形式です。","Unsupported tape format."],
    NO_SIGNAL:["カセット信号を検出できません。","No cassette signal detected."],
    INVALID_FRAME:["信号フレームが不正です。","Invalid signal frame."],
    INVALID_CASSETTE:["カセットのデータ構成を読み取れません。","Invalid cassette data structure."],
    INVALID_TERMINATOR:["終端記号が不正です。","Invalid end marker."],
    SIGNAL_DECODE:["信号を復調できません。","Could not decode the signal."],
    TRANSFER_DECODE:["転送データを読み取れません。","Could not read the transfer data."],
    INVALID_CHANNEL:["指定したチャンネルがありません。","The selected channel is unavailable."],
    UNSUPPORTED_PCM:["この音声形式には対応していません。","Unsupported audio encoding."],
    INVALID_CHUNK:["WAVの区間データが不正です。","Invalid WAV chunk."],
    INVALID_ARGUMENT:["指定した値を確認してください。","Check the supplied value."],
    EMPTY_BASIC:["BASICの本文がありません。","No BASIC statements found."],
    INVALID_OLD_BASIC:["OLD形式に変換できません。","Cannot convert this OLD BASIC program."],
    BASIC_DECODE_ERROR:["BASICの命令を読み取れません。","Cannot read the BASIC tokens."],
    BASIC_ROUND_TRIP_MISMATCH:["復元したBASICを再変換すると元のデータと一致しません。","Recompiled BASIC differs from the recorded bytes."],
    UNDEFINED_BYTE:["未定義のバイトがあります。","Unknown byte in the transfer."],
    UNSUPPORTED_PUT:["CASIOの PUT は復元対象外です。","CASIO PUT recordings are unsupported."],
    PROTECTED_BASIC:["保護されたBASICは復元対象外です。","Protected BASIC is unsupported."],
    INVALID_SAMPLE:["音声に有限値でないサンプルがあります。","The recording contains non-finite samples."]
});
diagnosticMessages.CHECKSUM_MISMATCH=diagnosticMessages.CHECKSUM_ERROR;
function recoveryAdvice(code){
    switch(code){
        case "INVALID_CHANNEL": return tr("モノラルは左または自動を選んでください。","For mono, choose Left or Auto.");
        case "NO_SIGNAL": case "SYNCHRONIZATION_LOST": case "SIGNAL_DECODE": case "INVALID_FRAME":
            return tr("先頭の同期音を含めて録音し、ステレオなら左右を別々に試してください。",
                "Include the leading sync tone. For stereo, try each channel separately.");
        case "CHECKSUM_ERROR": case "CHECKSUM_MISMATCH": case "INVALID_CASSETTE": case "TRANSFER_DECODE":
            return tr("録音の音切れや雑音を確認し、別のチャンネルか再録音で試してください。",
                "Check for dropouts or noise. Try the other channel or record again.");
        case "TRUNCATED_INPUT": case "INVALID_TERMINATOR": case "MISSING_TERMINATOR":
            return tr("末尾の信号が切れていない元のWAVを選んでください。","Use the original WAV with the complete ending signal.");
        case "TRAILING_DATA":
            return tr("1回分の転送だけを含む録音を選んでください。","Choose a recording containing a single transfer.");
        case "UNSUPPORTED_FORMAT": case "INVALID_HEADER": case "INVALID_LENGTH": case "INVALID_CHUNK":
        case "UNSUPPORTED_PCM": case "INVALID_SAMPLE":
            return tr("WAVの形式と機種を確認してください。録音の書き出しには非圧縮PCM 16 bit・44.1または48 kHzを使えます。",
                "Check the WAV format and model. Export as uncompressed 16-bit PCM at 44.1 or 48 kHz.");
        case "BASIC_DECODE_ERROR": case "BASIC_ROUND_TRIP_MISMATCH": case "UNDEFINED_BYTE": case "FORMAT_MISMATCH":
            return tr("録音元の機種を指定するか、自動判別を試してください。","Select the original model or try automatic detection.");
        case "WORKER_ERROR": case "API_MISMATCH": case "INTERNAL_ERROR":
            return tr("オンラインで再読み込みし、更新があれば適用してください。","Reload while online and apply any available update.");
        case "READ_ERROR": return tr("ファイルを選び直してください。","Select the file again.");
        case "UNSUPPORTED_PUT": return tr("SAVE または SAVE A の録音を選んでください。","Choose a SAVE or SAVE A recording.");
        default:return "";
    }
}
function diagnostic(data){
    const output=[],advice=new Set();
    const fallback=tr("変換できませんでした。入力と機種を確認してください。","Conversion failed. Check the input and model.");
    for(const d of data.diagnostics||[]){
        const p=d.params||{}, rate=p.sampleRate||data.meta?.pcm?.sampleRate;
        const code=data.format==="PUT"?"UNSUPPORTED_PUT":p.cause||d.code;
        const msg=diagnosticMessages[code];
        const where=[];
        if(p.row) where.push(sourceLocation(p.row,p.column));
        if(d.frameOffset!=null){
            if(rate)where.push((d.frameOffset/rate).toFixed(3)+tr(" 秒"," s"));
            where.push(tr("フレーム ","frame ")+d.frameOffset);
        }
        if(d.blockIndex!=null)where.push(tr("ブロック ","block ")+d.blockIndex);
        if(p.channel!=null)where.push("ch "+(p.channel+1));
        let description=msg?tr(...msg):fallback;
        if(p.maxLine)description=tr("行番号は1〜"+p.maxLine+"で指定してください。","Use a BASIC line number from 1 to "+p.maxLine+".");
        else if(compileMessages[p.reason])description=tr(...compileMessages[p.reason]);
        output.push([...where,description,code].join(" · "));
        if(p.detail)output.push(...String(p.detail).split("\n").map(pbDetail));
        const action=recoveryAdvice(code);
        if(action)advice.add(action);
    }
    if(data.omitted)output.push(tr("ほか"+data.omitted+"件を省略",data.omitted+" additional issues omitted"));
    if(data.levels)output.push(...levelReport(data.levels));
    return [...output,...advice].join("\n")||fallback;
}
function levelReport(levels){
    return levels.map(({peak,flat,rails},index)=>{
        const name=levels.length===1?tr("モノラル","Mono"):index===0?tr("左","Left"):tr("右","Right");
        const level=peak===0?tr("無音","Silence"):(20*Math.log10(peak)).toFixed(1)+" dBFS";
        let note="";
        if(flat) note=tr("信号に変化がありません。接続を確認してください。","No signal variation. Check the connection.");
        else if(peak<0.01) note=tr("ピークが低めです。録音レベルを確認してください。","Low peak. Check the recording level.");
        else if(rails>=3) note=tr("上限または下限が連続しています。音割れの可能性があります。","Repeated full-scale samples. Check for possible clipping.");
        return [name+tr("ピーク"," peak"),level,note].filter(Boolean).join(" · ");
    });
}

function failureReport(data){
    return (data.route?data.route+"\n":"")+diagnostic(data);
}

function machineCodeMessage(error){
    const messages={
        empty:["データがありません。","No data found."],
        extension:["BIN、DMP、HEX、IHX のいずれかを選んでください。","Choose a BIN, DMP, HEX or IHX file."],
        size:["テキスト形式の入力は4 MiBまでです。","Text input is limited to 4 MiB."],
        utf8:["UTF-8形式のファイルを選んでください。","Choose a UTF-8 file."],
        range:["16ビットのアドレス範囲（0000〜FFFF）を超えています。","Data exceeds the 16-bit address range (0000–FFFF)."],
        overlap:["データの番地が重複しています。","Data addresses overlap."],
        address:["先頭に4桁の16進番地と空白またはコロンが必要です。","Start with a four-digit hex address followed by a space or colon."],
        suffix:["末尾のチェックサムは16進2桁で指定してください。","Use two hex digits for the trailing checksum."],
        data:["データは1バイトごとに16進2桁で指定してください。","Use two hex digits per byte."],
        record:["Intel HEX レコードの書式が正しくありません。","Invalid Intel HEX record."],
        length:["Intel HEX のデータ長が一致しません。","Intel HEX length mismatch."],
        checksum:["Intel HEX のチェックサムが一致しません。","Intel HEX checksum mismatch."],
        control:["Intel HEX の制御レコードが正しくありません。","Invalid Intel HEX control record."],
        type:["未対応の Intel HEX レコード種別です。","Unsupported Intel HEX record type."],
        missingEnd:["Intel HEX の終了レコードがありません。","Missing Intel HEX end record."],
        afterEnd:["Intel HEX の終了レコードの後にデータがあります。","Unexpected record after Intel HEX end record."]
    };
    const prefix=error.line?tr(error.line+"行目","Line "+error.line)+" · ":"";
    return prefix+tr(...(Object.hasOwn(messages,error.message)?messages[error.message]:["読み込めませんでした。","Could not read the file."]));
}
