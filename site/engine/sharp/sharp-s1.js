(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'sharp-s1'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'sharp-s1'.");
    }
    globalThis['sharp-s1'] = factory(typeof globalThis['sharp-s1'] === 'undefined' ? {} : globalThis['sharp-s1'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit_instance = kotlin_kotlin.$_$.o;
  var Enum = kotlin_kotlin.$_$.a6;
  var protoOf = kotlin_kotlin.$_$.f4;
  var initMetadataForClass = kotlin_kotlin.$_$.w3;
  var VOID = kotlin_kotlin.$_$.b;
  var initMetadataForObject = kotlin_kotlin.$_$.y3;
  var toString = kotlin_kotlin.$_$.i4;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.w;
  var isBlank = kotlin_kotlin.$_$.x4;
  var getStringHashCode = kotlin_kotlin.$_$.u3;
  var Long = kotlin_kotlin.$_$.b6;
  var compare = kotlin_kotlin.$_$.x2;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.e1;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.p;
  var distinct = kotlin_kotlin.$_$.k1;
  var toSet = kotlin_kotlin.$_$.r2;
  var Collection = kotlin_kotlin.$_$.y;
  var isInterface = kotlin_kotlin.$_$.a4;
  var hashCode = kotlin_kotlin.$_$.v3;
  var getBooleanHashCode = kotlin_kotlin.$_$.s3;
  var equals = kotlin_kotlin.$_$.r3;
  var equalsLong = kotlin_kotlin.$_$.b3;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.q;
  var checkIndexOverflow = kotlin_kotlin.$_$.d1;
  var setOf = kotlin_kotlin.$_$.j2;
  var numberRangeToNumber = kotlin_kotlin.$_$.b4;
  var listOf = kotlin_kotlin.$_$.b2;
  var listOf_0 = kotlin_kotlin.$_$.c2;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.g6;
  var plus = kotlin_kotlin.$_$.g2;
  var mapCapacity = kotlin_kotlin.$_$.d2;
  var coerceAtLeast = kotlin_kotlin.$_$.l4;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r;
  var toString_0 = kotlin_kotlin.$_$.u5;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.c;
  var padStart = kotlin_kotlin.$_$.g5;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.v;
  var get_lastIndex = kotlin_kotlin.$_$.w1;
  var charSequenceLength = kotlin_kotlin.$_$.n3;
  var FunctionAdapter = kotlin_kotlin.$_$.j3;
  var Comparator = kotlin_kotlin.$_$.z5;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.s;
  var charSequenceGet = kotlin_kotlin.$_$.m3;
  var Char__rangeTo_impl_tkncvp = kotlin_kotlin.$_$.g;
  var Char = kotlin_kotlin.$_$.y5;
  var Char__plus_impl_qi7pgj = kotlin_kotlin.$_$.f;
  var constructCallableReference = kotlin_kotlin.$_$.p3;
  var sortedWith = kotlin_kotlin.$_$.k2;
  var first = kotlin_kotlin.$_$.u4;
  var compareValues = kotlin_kotlin.$_$.s2;
  var lazy = kotlin_kotlin.$_$.f6;
  var to = kotlin_kotlin.$_$.h6;
  var mapOf = kotlin_kotlin.$_$.e2;
  var KProperty1 = kotlin_kotlin.$_$.q4;
  var getPropertyCallableRef = kotlin_kotlin.$_$.t3;
  var isDigit = kotlin_kotlin.$_$.y4;
  var toIntOrNull = kotlin_kotlin.$_$.t5;
  var mutableListOf = kotlin_kotlin.$_$.f2;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.x;
  var uppercaseChar = kotlin_kotlin.$_$.x5;
  var get_indices = kotlin_kotlin.$_$.w4;
  var charCodeAt = kotlin_kotlin.$_$.l3;
  var THROW_CCE = kotlin_kotlin.$_$.c6;
  var toString_1 = kotlin_kotlin.$_$.i;
  var last = kotlin_kotlin.$_$.z1;
  var addAll = kotlin_kotlin.$_$.a1;
  var toByte = kotlin_kotlin.$_$.g4;
  var toByteArray = kotlin_kotlin.$_$.m2;
  var Companion_instance = kotlin_kotlin.$_$.m;
  var initMetadataForCompanion = kotlin_kotlin.$_$.x3;
  var enumEntries = kotlin_kotlin.$_$.t2;
  var charArrayOf = kotlin_kotlin.$_$.k3;
  var split = kotlin_kotlin.$_$.m5;
  var regionMatches = kotlin_kotlin.$_$.h5;
  var Char__toInt_impl_vasixd = kotlin_kotlin.$_$.h;
  var isLetter = kotlin_kotlin.$_$.a5;
  var getOrNull = kotlin_kotlin.$_$.v4;
  var Regex_init_$Create$ = kotlin_kotlin.$_$.t;
  var numberToChar = kotlin_kotlin.$_$.c4;
  var isCharSequence = kotlin_kotlin.$_$.z3;
  var trimStart = kotlin_kotlin.$_$.w5;
  var drop = kotlin_kotlin.$_$.s4;
  var startsWith = kotlin_kotlin.$_$.o5;
  var first_0 = kotlin_kotlin.$_$.q1;
  var KtMap = kotlin_kotlin.$_$.z;
  var getValue = kotlin_kotlin.$_$.r1;
  var last_0 = kotlin_kotlin.$_$.e5;
  var isLetterOrDigit = kotlin_kotlin.$_$.z4;
  var trimEnd = kotlin_kotlin.$_$.v5;
  var last_1 = kotlin_kotlin.$_$.a2;
  var joinToString = kotlin_kotlin.$_$.u1;
  var isWhitespace = kotlin_kotlin.$_$.b5;
  var substring = kotlin_kotlin.$_$.q5;
  var lastOrNull = kotlin_kotlin.$_$.y1;
  var drop_0 = kotlin_kotlin.$_$.l1;
  var Char__hashCode_impl_otmys = kotlin_kotlin.$_$.d;
  var toMap = kotlin_kotlin.$_$.o2;
  var toMap_0 = kotlin_kotlin.$_$.p2;
  var removePrefix = kotlin_kotlin.$_$.i5;
  var replace = kotlin_kotlin.$_$.j5;
  var replace_0 = kotlin_kotlin.$_$.k5;
  var Companion_instance_0 = kotlin_kotlin.$_$.n;
  var decodeToString = kotlin_kotlin.$_$.r4;
  var _Result___init__impl__xyqfz8 = kotlin_kotlin.$_$.j;
  var createFailure = kotlin_kotlin.$_$.d6;
  var _Result___get_value__impl__bjfvqg = kotlin_kotlin.$_$.l;
  var _Result___get_isFailure__impl__jpiriv = kotlin_kotlin.$_$.k;
  var encodeToByteArray = kotlin_kotlin.$_$.t4;
  var toIntOrNull_0 = kotlin_kotlin.$_$.s5;
  var startsWith_0 = kotlin_kotlin.$_$.n5;
  var substring_0 = kotlin_kotlin.$_$.p5;
  var toList = kotlin_kotlin.$_$.n2;
  var fromInt = kotlin_kotlin.$_$.c3;
  var multiply = kotlin_kotlin.$_$.e3;
  var divide = kotlin_kotlin.$_$.a3;
  var convertToInt = kotlin_kotlin.$_$.z2;
  var get_indices_0 = kotlin_kotlin.$_$.t1;
  var get_lastIndex_0 = kotlin_kotlin.$_$.x1;
  var coerceIn = kotlin_kotlin.$_$.n4;
  var roundToInt = kotlin_kotlin.$_$.k4;
  var toShort = kotlin_kotlin.$_$.h4;
  var coerceAtMost = kotlin_kotlin.$_$.m4;
  var add = kotlin_kotlin.$_$.u2;
  var subtract = kotlin_kotlin.$_$.h3;
  var modulo = kotlin_kotlin.$_$.d3;
  var toNumber = kotlin_kotlin.$_$.i3;
  var sum = kotlin_kotlin.$_$.l2;
  var copyOfRange = kotlin_kotlin.$_$.g1;
  var contentEquals = kotlin_kotlin.$_$.f1;
  var asReversed = kotlin_kotlin.$_$.c1;
  var emptyMap = kotlin_kotlin.$_$.n1;
  var arrayCopy = kotlin_kotlin.$_$.b1;
  var lastIndexOf = kotlin_kotlin.$_$.d5;
  var get_lastIndex_1 = kotlin_kotlin.$_$.c5;
  var take = kotlin_kotlin.$_$.r5;
  var reversed = kotlin_kotlin.$_$.l5;
  var Char__minus_impl_a2frrh = kotlin_kotlin.$_$.e;
  var numberToInt = kotlin_kotlin.$_$.d4;
  var abs = kotlin_kotlin.$_$.j4;
  var get_lastIndex_2 = kotlin_kotlin.$_$.v1;
  var until = kotlin_kotlin.$_$.p4;
  var emptyList = kotlin_kotlin.$_$.m1;
  var toMutableList = kotlin_kotlin.$_$.q2;
  var StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.u;
  var bitwiseAnd = kotlin_kotlin.$_$.v2;
  var shiftLeft = kotlin_kotlin.$_$.f3;
  var bitwiseOr = kotlin_kotlin.$_$.w2;
  var get_indices_1 = kotlin_kotlin.$_$.s1;
  var shiftRightUnsigned = kotlin_kotlin.$_$.g3;
  var convertToByte = kotlin_kotlin.$_$.y2;
  var padEnd = kotlin_kotlin.$_$.f5;
  var reversed_0 = kotlin_kotlin.$_$.i2;
  var primitiveArrayConcat = kotlin_kotlin.$_$.a;
  var objectCreate = kotlin_kotlin.$_$.e4;
  var ensureNotNull = kotlin_kotlin.$_$.e6;
  var step = kotlin_kotlin.$_$.o4;
  var first_1 = kotlin_kotlin.$_$.p1;
  var copyOf = kotlin_kotlin.$_$.h1;
  var copyOf_0 = kotlin_kotlin.$_$.i1;
  var fill = kotlin_kotlin.$_$.o1;
  var plus_0 = kotlin_kotlin.$_$.h2;
  var compareTo = kotlin_kotlin.$_$.o3;
  var defineProp = kotlin_kotlin.$_$.q3;
  var copyToArray = kotlin_kotlin.$_$.j1;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(OperatingMode, 'OperatingMode', VOID, Enum);
  initMetadataForClass(MachineFamily, 'MachineFamily', VOID, Enum);
  initMetadataForClass(MachineGeneration, 'MachineGeneration', VOID, Enum);
  initMetadataForObject(None, 'None');
  initMetadataForClass(Banked, 'Banked');
  initMetadataForClass(MachineRomLayout, 'MachineRomLayout', VOID, Enum);
  initMetadataForClass(MachineKeyboardLayout, 'MachineKeyboardLayout', VOID, Enum);
  initMetadataForClass(MachineBasicDialect, 'MachineBasicDialect', VOID, Enum);
  initMetadataForClass(MachineMemoryRegionKind, 'MachineMemoryRegionKind', VOID, Enum);
  initMetadataForClass(MachineMemoryRegion, 'MachineMemoryRegion');
  initMetadataForClass(MachineDefinition, 'MachineDefinition');
  initMetadataForObject(MachineCatalog, 'MachineCatalog');
  initMetadataForObject(Pc1245BasicDetokenizer, 'Pc1245BasicDetokenizer');
  initMetadataForClass(Success, 'Success');
  initMetadataForClass(Failure, 'Failure');
  initMetadataForClass(Pc1245BasicDetokenizeError, 'Pc1245BasicDetokenizeError');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Pc1245BasicDialect, 'Pc1245BasicDialect');
  initMetadataForClass(Success_0, 'Success');
  initMetadataForClass(Failure_0, 'Failure');
  initMetadataForObject(Pc1245BasicTokenizer, 'Pc1245BasicTokenizer');
  initMetadataForClass(Success_1, 'Success');
  initMetadataForClass(Failure_1, 'Failure');
  initMetadataForClass(Pc1245BasicTokenizeError, 'Pc1245BasicTokenizeError');
  initMetadataForObject(Pc1245RomDefinition, 'Pc1245RomDefinition');
  initMetadataForCompanion(Companion);
  initMetadataForClass(Pc1251FamilyModel, 'Pc1251FamilyModel', VOID, Enum);
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Pc1261BasicTokenizer, 'Pc1261BasicTokenizer');
  initMetadataForObject(Pc1261RomDefinition, 'Pc1261RomDefinition');
  initMetadataForClass(Success_2, 'Success');
  initMetadataForClass(Failure_2, 'Failure');
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Pc1350BasicTokenizer, 'Pc1350BasicTokenizer');
  initMetadataForClass(Success_3, 'Success');
  initMetadataForClass(Failure_3, 'Failure');
  initMetadataForClass(Pc1350BasicTokenizeError, 'Pc1350BasicTokenizeError');
  initMetadataForClass(Success_4, 'Success');
  initMetadataForClass(Failure_4, 'Failure');
  initMetadataForClass(Pc1350BasicDetokenizeError, 'Pc1350BasicDetokenizeError');
  initMetadataForObject(Pc1350RomDefinition, 'Pc1350RomDefinition');
  initMetadataForClass(Success_5, 'Success');
  initMetadataForClass(Failure_5, 'Failure');
  initMetadataForClass(sam$kotlin_Comparator$0_2, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Pc1360BasicCodec, 'Pc1360BasicCodec');
  initMetadataForClass(Success_6, 'Success');
  initMetadataForClass(Failure_6, 'Failure');
  initMetadataForClass(Pc1360BasicTokenizeError, 'Pc1360BasicTokenizeError');
  initMetadataForClass(Success_7, 'Success');
  initMetadataForClass(Failure_7, 'Failure');
  initMetadataForClass(Pc1360BasicDetokenizeError, 'Pc1360BasicDetokenizeError');
  initMetadataForObject(Pc1360RomDefinition, 'Pc1360RomDefinition');
  initMetadataForObject(S2JapaneseText, 'S2JapaneseText');
  initMetadataForClass(sam$kotlin_Comparator$0_3, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Pc1401BasicTokenizer, 'Pc1401BasicTokenizer');
  initMetadataForObject(Pc1401RomDefinition, 'Pc1401RomDefinition');
  initMetadataForObject(Pc1470BasicCodec, 'Pc1470BasicCodec');
  initMetadataForClass(sam$kotlin_Comparator$0_4, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(Pc14xxBasicTokenizer, 'Pc14xxBasicTokenizer');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Pc14xxModel, 'Pc14xxModel', VOID, Enum);
  initMetadataForClass(MachineId, 'MachineId');
  initMetadataForClass(RomComponentId, 'RomComponentId');
  initMetadataForClass(BasicDialectId, 'BasicDialectId');
  initMetadataForClass(BasicProgramFormat, 'BasicProgramFormat');
  initMetadataForClass(BasicLineNumberEncoding, 'BasicLineNumberEncoding', VOID, Enum);
  initMetadataForClass(Character, 'Character');
  initMetadataForClass(Special, 'Special');
  initMetadataForClass(Keyword, 'Keyword');
  initMetadataForClass(BasicDialect, 'BasicDialect');
  initMetadataForObject(BasicProgramCodec, 'BasicProgramCodec');
  initMetadataForClass(Success_8, 'Success');
  initMetadataForClass(Failure_8, 'Failure');
  initMetadataForObject(InvalidUtf8, 'InvalidUtf8');
  initMetadataForClass(Parse, 'Parse');
  initMetadataForClass(Tokenize, 'Tokenize');
  initMetadataForClass(S1Tokenize, 'S1Tokenize');
  initMetadataForClass(S2Tokenize, 'S2Tokenize');
  initMetadataForClass(UnsupportedMachine, 'UnsupportedMachine');
  initMetadataForClass(Success_9, 'Success');
  initMetadataForClass(Failure_9, 'Failure');
  initMetadataForClass(UnsupportedMachine_0, 'UnsupportedMachine');
  initMetadataForClass(GenericFailure, 'GenericFailure');
  initMetadataForObject(BasicSymbolEncoding, 'BasicSymbolEncoding');
  initMetadataForClass(Success_10, 'Success');
  initMetadataForClass(Failure_10, 'Failure');
  initMetadataForObject(BasicTextParser, 'BasicTextParser');
  initMetadataForClass(BasicTextDocument, 'BasicTextDocument');
  initMetadataForClass(BasicTextToken, 'BasicTextToken');
  initMetadataForClass(Character_0, 'Character');
  initMetadataForClass(Special_0, 'Special');
  initMetadataForClass(RawByte, 'RawByte');
  initMetadataForObject(LineBreak, 'LineBreak');
  initMetadataForClass(BasicSpecialSymbol, 'BasicSpecialSymbol', VOID, Enum);
  initMetadataForClass(Success_11, 'Success');
  initMetadataForClass(Failure_11, 'Failure');
  initMetadataForClass(BasicTextParseError, 'BasicTextParseError');
  initMetadataForClass(HighRateSignalInput, 'HighRateSignalInput');
  initMetadataForClass(Success_12, 'Success');
  initMetadataForClass(Failure_12, 'Failure');
  initMetadataForClass(DecodedBody, 'DecodedBody');
  initMetadataForObject(OldPayloadDecoder, 'OldPayloadDecoder');
  initMetadataForClass(OldPayloadDecoding, 'OldPayloadDecoding');
  initMetadataForClass(NormalizedFilename, 'NormalizedFilename');
  initMetadataForObject(OldPayloadEncoder, 'OldPayloadEncoder');
  initMetadataForClass(OldPayloadEncoding, 'OldPayloadEncoding');
  initMetadataForObject(OldSignalDecoder, 'OldSignalDecoder');
  initMetadataForClass(SignalNibble, 'SignalNibble', VOID, Enum);
  initMetadataForClass(SignalSyncPoint, 'SignalSyncPoint');
  initMetadataForClass(OldSignalDecoding, 'OldSignalDecoding');
  initMetadataForObject(OldSignalEncoder, 'OldSignalEncoder');
  initMetadataForClass(OldSignalEncoding, 'OldSignalEncoding');
  initMetadataForObject(OldTransferChecksum, 'OldTransferChecksum');
  initMetadataForClass(OldChecksumAccumulator, 'OldChecksumAccumulator', OldChecksumAccumulator);
  initMetadataForObject(OldWavCodec, 'OldWavCodec');
  initMetadataForClass(OldWavEncoding, 'OldWavEncoding');
  initMetadataForObject(PcmWavReader, 'PcmWavReader');
  initMetadataForClass(WavPcmData, 'WavPcmData');
  initMetadataForObject(PcmNormalizer, 'PcmNormalizer');
  initMetadataForClass(NormalizedPcmData, 'NormalizedPcmData');
  initMetadataForObject(PcmWavWriter, 'PcmWavWriter');
  initMetadataForClass(WavEncoding, 'WavEncoding');
  initMetadataForObject(S1BasicCodec, 'S1BasicCodec');
  initMetadataForClass(S1BasicEncoding, 'S1BasicEncoding');
  initMetadataForClass(S1BasicDecoding, 'S1BasicDecoding');
  initMetadataForObject(S1BinaryCodec, 'S1BinaryCodec');
  initMetadataForClass(S1BinaryEncoding, 'S1BinaryEncoding');
  initMetadataForClass(S1BinaryDecoding, 'S1BinaryDecoding');
  initMetadataForClass(S1BinaryStream, 'S1BinaryStream');
  initMetadataForClass(Entry, 'Entry', Entry);
  initMetadataForClass(StreamingFir, 'StreamingFir');
  initMetadataForObject(S1SignalDecoder, 'S1SignalDecoder');
  initMetadataForClass(S1SignalDecoding, 'S1SignalDecoding');
  initMetadataForObject(S1SignalEncoder, 'S1SignalEncoder');
  initMetadataForClass(S1SignalEncoding, 'S1SignalEncoding');
  initMetadataForClass(S2BasicType, 'S2BasicType', VOID, Enum);
  initMetadataForObject(S2BasicCodec, 'S2BasicCodec');
  initMetadataForClass(S2BasicEncoding, 'S2BasicEncoding');
  initMetadataForClass(S2BasicDecoding, 'S2BasicDecoding');
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(OldPayloadType, 'OldPayloadType', VOID, Enum);
  initMetadataForClass(CodecDataKind, 'CodecDataKind', VOID, Enum);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(CodecDataRange, 'CodecDataRange');
  initMetadataForClass(CodecDataMapping, 'CodecDataMapping');
  initMetadataForClass(CodecDiagnosticSeverity, 'CodecDiagnosticSeverity', VOID, Enum);
  initMetadataForClass(CodecStage, 'CodecStage', VOID, Enum);
  initMetadataForClass(CodecDiagnosticCode, 'CodecDiagnosticCode', VOID, Enum);
  initMetadataForClass(CodecDiagnostic, 'CodecDiagnostic');
  initMetadataForClass(Success_13, 'Success');
  initMetadataForClass(Failure_13, 'Failure');
  initMetadataForClass(LogicalByteSequence, 'LogicalByteSequence');
  initMetadataForClass(RawTransferByteSequence, 'RawTransferByteSequence');
  initMetadataForClass(PcmSampleSequence, 'PcmSampleSequence');
  initMetadataForClass(WavByteSequence, 'WavByteSequence');
  initMetadataForClass(OldTransferPayload, 'OldTransferPayload');
  initMetadataForClass(WavAudioEncoding, 'WavAudioEncoding', VOID, Enum);
  initMetadataForClass(WavPcmFormat, 'WavPcmFormat');
  initMetadataForClass(BasicTape, 'BasicTape');
  initMetadataForClass(OldBasicStream, 'OldBasicStream');
  initMetadataForClass(BasicStream, 'BasicStream');
  initMetadataForClass(DirectBinStream, 'DirectBinStream');
  initMetadataForClass(BasicResult, 'BasicResult');
  initMetadataForClass(BinResult, 'BinResult');
  initMetadataForClass(BinStream, 'BinStream');
  initMetadataForClass(WasmSignal, 'WasmSignal');
  initMetadataForClass(Success_14, 'Success');
  initMetadataForClass(Failure_14, 'Failure');
  initMetadataForObject(DesktopOldBasicTransferAdapter, 'DesktopOldBasicTransferAdapter');
  //endregion
  var static_init_called;
  function static_init() {
    if (static_init_called)
      return Unit_instance;
    static_init_called = true;
    OperatingMode_CALCULATOR_instance = new OperatingMode('CALCULATOR', 0);
    OperatingMode_RUN_instance = new OperatingMode('RUN', 1);
    OperatingMode_PROGRAM_instance = new OperatingMode('PROGRAM', 2);
    OperatingMode_RESERVE_instance = new OperatingMode('RESERVE', 3);
    OperatingMode_AER_instance = new OperatingMode('AER', 4);
  }
  var OperatingMode_CALCULATOR_instance;
  var OperatingMode_RUN_instance;
  var OperatingMode_PROGRAM_instance;
  var OperatingMode_RESERVE_instance;
  var OperatingMode_AER_instance;
  function OperatingMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_0;
  function static_init_0() {
    if (static_init_called_0)
      return Unit_instance;
    static_init_called_0 = true;
    MachineFamily_PC_1245_instance = new MachineFamily('PC_1245', 0);
    MachineFamily_PC_1251_instance = new MachineFamily('PC_1251', 1);
    MachineFamily_PC_1261_instance = new MachineFamily('PC_1261', 2);
    MachineFamily_PC_1350_instance = new MachineFamily('PC_1350', 3);
    MachineFamily_PC_1360_instance = new MachineFamily('PC_1360', 4);
    MachineFamily_PC_1401_instance = new MachineFamily('PC_1401', 5);
    MachineFamily_PC_1450_instance = new MachineFamily('PC_1450', 6);
    MachineFamily_PC_1460_instance = new MachineFamily('PC_1460', 7);
    MachineFamily_PC_1470U_instance = new MachineFamily('PC_1470U', 8);
  }
  var MachineFamily_PC_1245_instance;
  var MachineFamily_PC_1251_instance;
  var MachineFamily_PC_1261_instance;
  var MachineFamily_PC_1350_instance;
  var MachineFamily_PC_1360_instance;
  var MachineFamily_PC_1401_instance;
  var MachineFamily_PC_1450_instance;
  var MachineFamily_PC_1460_instance;
  var MachineFamily_PC_1470U_instance;
  function MachineFamily(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_1;
  function static_init_1() {
    if (static_init_called_1)
      return Unit_instance;
    static_init_called_1 = true;
    MachineGeneration_OLD_instance = new MachineGeneration('OLD', 0);
    MachineGeneration_S1_instance = new MachineGeneration('S1', 1);
    MachineGeneration_S2_instance = new MachineGeneration('S2', 2);
  }
  var MachineGeneration_OLD_instance;
  var MachineGeneration_S1_instance;
  var MachineGeneration_S2_instance;
  function MachineGeneration(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function None() {
  }
  protoOf(None).toString = function () {
    return 'None';
  };
  protoOf(None).hashCode = function () {
    return -37447274;
  };
  protoOf(None).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof None))
      return false;
    return true;
  };
  var None_instance;
  function None_getInstance() {
    return None_instance;
  }
  function Banked(windowStart, windowEndInclusive, bankCount) {
    this.jb_1 = windowStart;
    this.kb_1 = windowEndInclusive;
    this.lb_1 = bankCount;
    var containsArg = this.jb_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg ? containsArg <= 65535 : false)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var containsLower = this.jb_1;
    var containsArg_0 = this.kb_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(containsLower <= containsArg_0 ? containsArg_0 <= 65535 : false)) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.lb_1 > 1)) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
  }
  protoOf(Banked).toString = function () {
    return 'Banked(windowStart=' + this.jb_1 + ', windowEndInclusive=' + this.kb_1 + ', bankCount=' + this.lb_1 + ')';
  };
  protoOf(Banked).hashCode = function () {
    var result = this.jb_1;
    result = imul(result, 31) + this.kb_1 | 0;
    result = imul(result, 31) + this.lb_1 | 0;
    return result;
  };
  protoOf(Banked).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Banked))
      return false;
    if (!(this.jb_1 === other.jb_1))
      return false;
    if (!(this.kb_1 === other.kb_1))
      return false;
    if (!(this.lb_1 === other.lb_1))
      return false;
    return true;
  };
  var static_init_called_2;
  function static_init_2() {
    if (static_init_called_2)
      return Unit_instance;
    static_init_called_2 = true;
    MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_16K_instance = new MachineRomLayout('SC61860_INTERNAL_8K_EXTERNAL_16K', 0);
    MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_instance = new MachineRomLayout('SC61860_INTERNAL_8K_EXTERNAL_32K', 1);
    MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X8_instance = new MachineRomLayout('SC61860_INTERNAL_8K_BANKED_16K_X8', 2);
    MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X4_instance = new MachineRomLayout('SC61860_INTERNAL_8K_BANKED_16K_X4', 3);
  }
  var MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_16K_instance;
  var MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_instance;
  var MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X8_instance;
  var MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X4_instance;
  function MachineRomLayout(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_3;
  function static_init_3() {
    if (static_init_called_3)
      return Unit_instance;
    static_init_called_3 = true;
    MachineKeyboardLayout_PC_1245_instance = new MachineKeyboardLayout('PC_1245', 0);
    MachineKeyboardLayout_PC_1251_instance = new MachineKeyboardLayout('PC_1251', 1);
    MachineKeyboardLayout_PC_1261_instance = new MachineKeyboardLayout('PC_1261', 2);
    MachineKeyboardLayout_PC_1350_instance = new MachineKeyboardLayout('PC_1350', 3);
    MachineKeyboardLayout_PC_1360_instance = new MachineKeyboardLayout('PC_1360', 4);
    MachineKeyboardLayout_PC_1401_instance = new MachineKeyboardLayout('PC_1401', 5);
    MachineKeyboardLayout_PC_1450_instance = new MachineKeyboardLayout('PC_1450', 6);
    MachineKeyboardLayout_PC_1460_instance = new MachineKeyboardLayout('PC_1460', 7);
    MachineKeyboardLayout_PC_1470U_instance = new MachineKeyboardLayout('PC_1470U', 8);
  }
  var MachineKeyboardLayout_PC_1245_instance;
  var MachineKeyboardLayout_PC_1251_instance;
  var MachineKeyboardLayout_PC_1261_instance;
  var MachineKeyboardLayout_PC_1350_instance;
  var MachineKeyboardLayout_PC_1360_instance;
  var MachineKeyboardLayout_PC_1401_instance;
  var MachineKeyboardLayout_PC_1450_instance;
  var MachineKeyboardLayout_PC_1460_instance;
  var MachineKeyboardLayout_PC_1470U_instance;
  function MachineKeyboardLayout(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_4;
  function static_init_4() {
    if (static_init_called_4)
      return Unit_instance;
    static_init_called_4 = true;
    MachineBasicDialect_OLD_instance = new MachineBasicDialect('OLD', 0);
    MachineBasicDialect_S1_instance = new MachineBasicDialect('S1', 1);
    MachineBasicDialect_S2_instance = new MachineBasicDialect('S2', 2);
  }
  var MachineBasicDialect_OLD_instance;
  var MachineBasicDialect_S1_instance;
  var MachineBasicDialect_S2_instance;
  function MachineBasicDialect(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_5;
  function static_init_5() {
    if (static_init_called_5)
      return Unit_instance;
    static_init_called_5 = true;
    MachineMemoryRegionKind_ROM_instance = new MachineMemoryRegionKind('ROM', 0);
    MachineMemoryRegionKind_RAM_instance = new MachineMemoryRegionKind('RAM', 1);
    MachineMemoryRegionKind_DISPLAY_instance = new MachineMemoryRegionKind('DISPLAY', 2);
    MachineMemoryRegionKind_MIRROR_instance = new MachineMemoryRegionKind('MIRROR', 3);
  }
  var MachineMemoryRegionKind_ROM_instance;
  var MachineMemoryRegionKind_RAM_instance;
  var MachineMemoryRegionKind_DISPLAY_instance;
  var MachineMemoryRegionKind_MIRROR_instance;
  function MachineMemoryRegionKind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function MachineMemoryRegion(id, displayName, startAddress, endAddressInclusive, kind, mirrorsRegionId) {
    mirrorsRegionId = mirrorsRegionId === VOID ? null : mirrorsRegionId;
    this.mb_1 = id;
    this.nb_1 = displayName;
    this.ob_1 = startAddress;
    this.pb_1 = endAddressInclusive;
    this.qb_1 = kind;
    this.rb_1 = mirrorsRegionId;
    // Inline function 'kotlin.text.isNotBlank' call
    var this_0 = this.mb_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.text.isNotBlank' call
    var this_1 = this.nb_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_1)) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var containsArg = this.ob_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg ? containsArg <= 65535 : false)) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    var containsLower = this.ob_1;
    var containsArg_0 = this.pb_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(containsLower <= containsArg_0 ? containsArg_0 <= 65535 : false)) {
      var message_2 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_2));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.qb_1.equals(MachineMemoryRegionKind_MIRROR_getInstance()) || this.rb_1 == null)) {
      var message_3 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_3));
    }
    var tmp;
    if (!this.qb_1.equals(MachineMemoryRegionKind_MIRROR_getInstance())) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.isNullOrBlank' call
      var this_2 = this.rb_1;
      tmp = !(this_2 == null || isBlank(this_2));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message_4 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_4));
    }
  }
  protoOf(MachineMemoryRegion).sb = function (id, displayName, startAddress, endAddressInclusive, kind, mirrorsRegionId) {
    return new MachineMemoryRegion(id, displayName, startAddress, endAddressInclusive, kind, mirrorsRegionId);
  };
  protoOf(MachineMemoryRegion).tb = function (id, displayName, startAddress, endAddressInclusive, kind, mirrorsRegionId, $super) {
    id = id === VOID ? this.mb_1 : id;
    displayName = displayName === VOID ? this.nb_1 : displayName;
    startAddress = startAddress === VOID ? this.ob_1 : startAddress;
    endAddressInclusive = endAddressInclusive === VOID ? this.pb_1 : endAddressInclusive;
    kind = kind === VOID ? this.qb_1 : kind;
    mirrorsRegionId = mirrorsRegionId === VOID ? this.rb_1 : mirrorsRegionId;
    return $super === VOID ? this.sb(id, displayName, startAddress, endAddressInclusive, kind, mirrorsRegionId) : $super.sb.call(this, id, displayName, startAddress, endAddressInclusive, kind, mirrorsRegionId);
  };
  protoOf(MachineMemoryRegion).toString = function () {
    return 'MachineMemoryRegion(id=' + this.mb_1 + ', displayName=' + this.nb_1 + ', startAddress=' + this.ob_1 + ', endAddressInclusive=' + this.pb_1 + ', kind=' + this.qb_1.toString() + ', mirrorsRegionId=' + this.rb_1 + ')';
  };
  protoOf(MachineMemoryRegion).hashCode = function () {
    var result = getStringHashCode(this.mb_1);
    result = imul(result, 31) + getStringHashCode(this.nb_1) | 0;
    result = imul(result, 31) + this.ob_1 | 0;
    result = imul(result, 31) + this.pb_1 | 0;
    result = imul(result, 31) + this.qb_1.hashCode() | 0;
    result = imul(result, 31) + (this.rb_1 == null ? 0 : getStringHashCode(this.rb_1)) | 0;
    return result;
  };
  protoOf(MachineMemoryRegion).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MachineMemoryRegion))
      return false;
    if (!(this.mb_1 === other.mb_1))
      return false;
    if (!(this.nb_1 === other.nb_1))
      return false;
    if (!(this.ob_1 === other.ob_1))
      return false;
    if (!(this.pb_1 === other.pb_1))
      return false;
    if (!this.qb_1.equals(other.qb_1))
      return false;
    if (!(this.rb_1 == other.rb_1))
      return false;
    return true;
  };
  function MachineDefinition(id, displayName, family, generation, memoryBanking, romLayout, keyboardLayout, basicDialect, characterColumns, characterRows, supportedOperatingModes, cyclesPerSecond, automaticKeyHoldCycles, automaticKeyGapCycles, supportsConfigurableRam, memoryRegions) {
    this.ub_1 = id;
    this.vb_1 = displayName;
    this.wb_1 = family;
    this.xb_1 = generation;
    this.yb_1 = memoryBanking;
    this.zb_1 = romLayout;
    this.ac_1 = keyboardLayout;
    this.bc_1 = basicDialect;
    this.cc_1 = characterColumns;
    this.dc_1 = characterRows;
    this.ec_1 = supportedOperatingModes;
    this.fc_1 = cyclesPerSecond;
    this.gc_1 = automaticKeyHoldCycles;
    this.hc_1 = automaticKeyGapCycles;
    this.ic_1 = supportsConfigurableRam;
    this.jc_1 = memoryRegions;
    // Inline function 'kotlin.text.isNotBlank' call
    var this_0 = this.vb_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.cc_1 > 0)) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.dc_1 > 0)) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!this.ec_1.p()) {
      var message_2 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_2));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(compare(this.fc_1, new Long(0, 0)) > 0)) {
      var message_3 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_3));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(compare(this.gc_1, new Long(0, 0)) > 0)) {
      var message_4 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_4));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(compare(this.hc_1, new Long(0, 0)) >= 0)) {
      var message_5 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_5));
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!this.jc_1.p()) {
      var message_6 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_6));
    }
    // Inline function 'kotlin.collections.map' call
    var this_1 = this.jc_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s = this_1.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$29 = item.mb_1;
      destination.i(tmp$ret$29);
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(distinct(destination).m() === this.jc_1.m())) {
      var message_7 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_7));
    }
    // Inline function 'kotlin.collections.map' call
    var this_2 = this.jc_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_0 = this_2.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var tmp$ret$35 = item_0.mb_1;
      destination_0.i(tmp$ret$35);
    }
    var regionIds = toSet(destination_0);
    var tmp0 = this.jc_1;
    var tmp$ret$36;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$36 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_1 = tmp0.j();
      while (_iterator__ex2g4s_1.k()) {
        var element = _iterator__ex2g4s_1.l();
        if (!(element.rb_1 == null || regionIds.m1(element.rb_1))) {
          tmp$ret$36 = false;
          break $l$block_0;
        }
      }
      tmp$ret$36 = true;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp$ret$36) {
      var message_8 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_8));
    }
  }
  protoOf(MachineDefinition).kc = function (id, displayName, family, generation, memoryBanking, romLayout, keyboardLayout, basicDialect, characterColumns, characterRows, supportedOperatingModes, cyclesPerSecond, automaticKeyHoldCycles, automaticKeyGapCycles, supportsConfigurableRam, memoryRegions) {
    return new MachineDefinition(id, displayName, family, generation, memoryBanking, romLayout, keyboardLayout, basicDialect, characterColumns, characterRows, supportedOperatingModes, cyclesPerSecond, automaticKeyHoldCycles, automaticKeyGapCycles, supportsConfigurableRam, memoryRegions);
  };
  protoOf(MachineDefinition).lc = function (id, displayName, family, generation, memoryBanking, romLayout, keyboardLayout, basicDialect, characterColumns, characterRows, supportedOperatingModes, cyclesPerSecond, automaticKeyHoldCycles, automaticKeyGapCycles, supportsConfigurableRam, memoryRegions, $super) {
    id = id === VOID ? this.ub_1 : id;
    displayName = displayName === VOID ? this.vb_1 : displayName;
    family = family === VOID ? this.wb_1 : family;
    generation = generation === VOID ? this.xb_1 : generation;
    memoryBanking = memoryBanking === VOID ? this.yb_1 : memoryBanking;
    romLayout = romLayout === VOID ? this.zb_1 : romLayout;
    keyboardLayout = keyboardLayout === VOID ? this.ac_1 : keyboardLayout;
    basicDialect = basicDialect === VOID ? this.bc_1 : basicDialect;
    characterColumns = characterColumns === VOID ? this.cc_1 : characterColumns;
    characterRows = characterRows === VOID ? this.dc_1 : characterRows;
    supportedOperatingModes = supportedOperatingModes === VOID ? this.ec_1 : supportedOperatingModes;
    cyclesPerSecond = cyclesPerSecond === VOID ? this.fc_1 : cyclesPerSecond;
    automaticKeyHoldCycles = automaticKeyHoldCycles === VOID ? this.gc_1 : automaticKeyHoldCycles;
    automaticKeyGapCycles = automaticKeyGapCycles === VOID ? this.hc_1 : automaticKeyGapCycles;
    supportsConfigurableRam = supportsConfigurableRam === VOID ? this.ic_1 : supportsConfigurableRam;
    memoryRegions = memoryRegions === VOID ? this.jc_1 : memoryRegions;
    return $super === VOID ? this.kc(id, displayName, family, generation, memoryBanking, romLayout, keyboardLayout, basicDialect, characterColumns, characterRows, supportedOperatingModes, cyclesPerSecond, automaticKeyHoldCycles, automaticKeyGapCycles, supportsConfigurableRam, memoryRegions) : $super.kc.call(this, id, displayName, family, generation, memoryBanking, romLayout, keyboardLayout, basicDialect, characterColumns, characterRows, supportedOperatingModes, cyclesPerSecond, automaticKeyHoldCycles, automaticKeyGapCycles, supportsConfigurableRam, memoryRegions);
  };
  protoOf(MachineDefinition).toString = function () {
    return 'MachineDefinition(id=' + this.ub_1.toString() + ', displayName=' + this.vb_1 + ', family=' + this.wb_1.toString() + ', generation=' + this.xb_1.toString() + ', memoryBanking=' + toString(this.yb_1) + ', romLayout=' + this.zb_1.toString() + ', keyboardLayout=' + this.ac_1.toString() + ', basicDialect=' + this.bc_1.toString() + ', characterColumns=' + this.cc_1 + ', characterRows=' + this.dc_1 + ', supportedOperatingModes=' + toString(this.ec_1) + ', cyclesPerSecond=' + this.fc_1.toString() + ', automaticKeyHoldCycles=' + this.gc_1.toString() + ', automaticKeyGapCycles=' + this.hc_1.toString() + ', supportsConfigurableRam=' + this.ic_1 + ', memoryRegions=' + toString(this.jc_1) + ')';
  };
  protoOf(MachineDefinition).hashCode = function () {
    var result = this.ub_1.hashCode();
    result = imul(result, 31) + getStringHashCode(this.vb_1) | 0;
    result = imul(result, 31) + this.wb_1.hashCode() | 0;
    result = imul(result, 31) + this.xb_1.hashCode() | 0;
    result = imul(result, 31) + hashCode(this.yb_1) | 0;
    result = imul(result, 31) + this.zb_1.hashCode() | 0;
    result = imul(result, 31) + this.ac_1.hashCode() | 0;
    result = imul(result, 31) + this.bc_1.hashCode() | 0;
    result = imul(result, 31) + this.cc_1 | 0;
    result = imul(result, 31) + this.dc_1 | 0;
    result = imul(result, 31) + hashCode(this.ec_1) | 0;
    result = imul(result, 31) + this.fc_1.hashCode() | 0;
    result = imul(result, 31) + this.gc_1.hashCode() | 0;
    result = imul(result, 31) + this.hc_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ic_1) | 0;
    result = imul(result, 31) + hashCode(this.jc_1) | 0;
    return result;
  };
  protoOf(MachineDefinition).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MachineDefinition))
      return false;
    if (!this.ub_1.equals(other.ub_1))
      return false;
    if (!(this.vb_1 === other.vb_1))
      return false;
    if (!this.wb_1.equals(other.wb_1))
      return false;
    if (!this.xb_1.equals(other.xb_1))
      return false;
    if (!equals(this.yb_1, other.yb_1))
      return false;
    if (!this.zb_1.equals(other.zb_1))
      return false;
    if (!this.ac_1.equals(other.ac_1))
      return false;
    if (!this.bc_1.equals(other.bc_1))
      return false;
    if (!(this.cc_1 === other.cc_1))
      return false;
    if (!(this.dc_1 === other.dc_1))
      return false;
    if (!equals(this.ec_1, other.ec_1))
      return false;
    if (!equalsLong(this.fc_1, other.fc_1))
      return false;
    if (!equalsLong(this.gc_1, other.gc_1))
      return false;
    if (!equalsLong(this.hc_1, other.hc_1))
      return false;
    if (!(this.ic_1 === other.ic_1))
      return false;
    if (!equals(this.jc_1, other.jc_1))
      return false;
    return true;
  };
  function oldMachineRegions($this, ramStart, ramAliases) {
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$_0();
    this_0.i(new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()));
    this_0.i(new MachineMemoryRegion('external-rom', 'External ROM', 16384, 32767, MachineMemoryRegionKind_ROM_getInstance()));
    this_0.i(new MachineMemoryRegion('rom-mirror', 'ROM read mirror', 8192, 16383, MachineMemoryRegionKind_MIRROR_getInstance(), 'external-rom'));
    this_0.i(new MachineMemoryRegion('ram', 'RAM', ramStart, 51199, MachineMemoryRegionKind_RAM_getInstance()));
    this_0.i(new MachineMemoryRegion('display', 'Display memory', 63488, 63743, MachineMemoryRegionKind_DISPLAY_getInstance()));
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = ramAliases.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this_0.i(new MachineMemoryRegion('ram-mirror-' + index_0, 'RAM mirror', item.u_1, item.v_1, MachineMemoryRegionKind_MIRROR_getInstance(), 'ram'));
    }
    this_0.i(new MachineMemoryRegion('display-mirror-e', 'Display mirror', 59392, 61439, MachineMemoryRegionKind_MIRROR_getInstance(), 'display'));
    this_0.i(new MachineMemoryRegion('display-mirror-f', 'Display mirror', 63744, 65535, MachineMemoryRegionKind_MIRROR_getInstance(), 'display'));
    return this_0.b4();
  }
  function MachineCatalog() {
    MachineCatalog_instance = this;
    this.mc_1 = new MachineDefinition(Pc1245RomDefinition_getInstance().bd_1, 'PC-1245', MachineFamily_PC_1245_getInstance(), MachineGeneration_OLD_getInstance(), None_instance, MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_16K_getInstance(), MachineKeyboardLayout_PC_1245_getInstance(), MachineBasicDialect_OLD_getInstance(), 16, 1, setOf([OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance()]), new Long(192000, 0), new Long(11520, 0), new Long(19200, 0), false, oldMachineRegions(this, 49152, listOf(numberRangeToNumber(53248, 55295))));
    var tmp = this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_entries();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = item.od_1.ld_1.toUpperCase();
      var tmp_1 = MachineFamily_PC_1251_getInstance();
      var tmp_2 = MachineGeneration_OLD_getInstance();
      var tmp_3 = None_instance;
      var tmp_4 = MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_16K_getInstance();
      var tmp_5 = MachineKeyboardLayout_PC_1251_getInstance();
      var tmp_6 = MachineBasicDialect_OLD_getInstance();
      var tmp_7 = setOf([OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance(), OperatingMode_RESERVE_getInstance()]);
      var tmp_8 = new Long(192000, 0);
      var tmp_9 = new Long(38400, 0);
      var tmp_10 = new Long(19200, 0);
      var tmp_11 = MachineCatalog_getInstance();
      var tmp_12;
      switch (item.x1_1) {
        case 0:
          tmp_12 = listOf(numberRangeToNumber(53248, 55295));
          break;
        case 1:
          tmp_12 = listOf_0([numberRangeToNumber(45056, 47103), numberRangeToNumber(36864, 38911), numberRangeToNumber(38912, 40959), numberRangeToNumber(53248, 55295)]);
          break;
        case 2:
          tmp_12 = listOf_0([numberRangeToNumber(32768, 40959), numberRangeToNumber(53248, 55295)]);
          break;
        default:
          noWhenBranchMatchedException();
          break;
      }
      var tmp$ret$2 = new MachineDefinition(item.od_1, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, 24, 1, tmp_7, tmp_8, tmp_9, tmp_10, true, oldMachineRegions(tmp_11, item.pd_1, tmp_12));
      destination.i(tmp$ret$2);
    }
    tmp.nc_1 = destination;
    this.oc_1 = new MachineDefinition(Pc1350RomDefinition_getInstance().qd_1, 'PC-1350', MachineFamily_PC_1350_getInstance(), MachineGeneration_S1_getInstance(), None_instance, MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_getInstance(), MachineKeyboardLayout_PC_1350_getInstance(), MachineBasicDialect_S1_getInstance(), 25, 4, setOf([OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance()]), new Long(256000, 0), new Long(15360, 0), new Long(25600, 0), false, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('ram', 'RAM', 8192, 32767, MachineMemoryRegionKind_RAM_getInstance()), new MachineMemoryRegion('display', 'Display memory', 28672, 30843, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('external-rom', 'External ROM', 32768, 65535, MachineMemoryRegionKind_ROM_getInstance())]));
    this.pc_1 = new MachineDefinition(Pc1261RomDefinition_getInstance().yd_1, 'PC-1261', MachineFamily_PC_1261_getInstance(), MachineGeneration_S1_getInstance(), None_instance, MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_getInstance(), MachineKeyboardLayout_PC_1261_getInstance(), MachineBasicDialect_S1_getInstance(), 24, 2, setOf([OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance(), OperatingMode_RESERVE_getInstance()]), new Long(256000, 0), new Long(15360, 0), new Long(25600, 0), true, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('display', 'Display memory', 8192, 10367, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('display-mirror', 'Display memory mirror', 12288, 14463, MachineMemoryRegionKind_MIRROR_getInstance(), 'display'), new MachineMemoryRegion('ram', 'RAM', 16384, 26623, MachineMemoryRegionKind_RAM_getInstance()), new MachineMemoryRegion('external-rom', 'External ROM', 32768, 65535, MachineMemoryRegionKind_ROM_getInstance())]));
    this.qc_1 = new MachineDefinition(Pc1401RomDefinition_getInstance().ee_1, 'PC-1401', MachineFamily_PC_1401_getInstance(), MachineGeneration_S1_getInstance(), None_instance, MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_getInstance(), MachineKeyboardLayout_PC_1401_getInstance(), MachineBasicDialect_S1_getInstance(), 16, 1, setOf([OperatingMode_CALCULATOR_getInstance(), OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance()]), new Long(192000, 0), new Long(40000, 0), new Long(20000, 0), true, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('display', 'Display memory', 24576, 26623, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('display-mirror', 'Display memory mirror', 28672, 30719, MachineMemoryRegionKind_MIRROR_getInstance(), 'display'), new MachineMemoryRegion('ram', 'RAM', 14336, 18431, MachineMemoryRegionKind_RAM_getInstance()), new MachineMemoryRegion('external-rom', 'External ROM', 32768, 65535, MachineMemoryRegionKind_ROM_getInstance())]));
    this.rc_1 = new MachineDefinition(Pc1360RomDefinition_getInstance().ke_1, 'PC-1360', MachineFamily_PC_1360_getInstance(), MachineGeneration_S2_getInstance(), new Banked(16384, 32767, 8), MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X8_getInstance(), MachineKeyboardLayout_PC_1360_getInstance(), MachineBasicDialect_S2_getInstance(), 25, 4, setOf([OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance()]), new Long(256000, 0), new Long(15360, 0), new Long(25600, 0), false, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('control', 'Control and display memory', 8192, 16383, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('banked-rom', 'Banked ROM window', 16384, 32767, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('ram', 'RAM', 32768, 65535, MachineMemoryRegionKind_RAM_getInstance())]));
    this.sc_1 = new MachineDefinition(Pc14xxModel_PC_1450_getInstance().ve_1, 'PC-1450', MachineFamily_PC_1450_getInstance(), MachineGeneration_S1_getInstance(), None_instance, MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_getInstance(), MachineKeyboardLayout_PC_1450_getInstance(), MachineBasicDialect_S1_getInstance(), 16, 1, setOf([OperatingMode_CALCULATOR_getInstance(), OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance()]), new Long(256000, 0), new Long(40000, 0), new Long(25600, 0), false, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('ram', 'RAM (fixed 16 KiB card)', 8192, 24575, MachineMemoryRegionKind_RAM_getInstance()), new MachineMemoryRegion('control', 'Compatibility control/RAM window', 24576, 32767, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('display', 'Display memory', 28672, 28796, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('external-rom', 'External ROM', 32768, 65535, MachineMemoryRegionKind_ROM_getInstance())]));
    this.tc_1 = new MachineDefinition(Pc14xxModel_PC_1460_getInstance().ve_1, 'PC-1460', MachineFamily_PC_1460_getInstance(), MachineGeneration_S1_getInstance(), new Banked(16384, 32767, 4), MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X4_getInstance(), MachineKeyboardLayout_PC_1460_getInstance(), MachineBasicDialect_S1_getInstance(), 24, 1, setOf([OperatingMode_CALCULATOR_getInstance(), OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance()]), new Long(256000, 0), new Long(40000, 0), new Long(25600, 0), false, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('control', 'Control / LCD', 8192, 16383, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('banked-rom', 'Banked ROM window', 16384, 32767, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('ram', 'RAM (fixed 32 KiB card)', 32768, 65535, MachineMemoryRegionKind_RAM_getInstance())]));
    this.uc_1 = new MachineDefinition(Pc14xxModel_PC_1470U_getInstance().ve_1, 'PC-1470U', MachineFamily_PC_1470U_getInstance(), MachineGeneration_S2_getInstance(), new Banked(16384, 32767, 8), MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X8_getInstance(), MachineKeyboardLayout_PC_1470U_getInstance(), MachineBasicDialect_S2_getInstance(), 24, 2, setOf([OperatingMode_CALCULATOR_getInstance(), OperatingMode_AER_getInstance(), OperatingMode_RUN_getInstance(), OperatingMode_PROGRAM_getInstance()]), new Long(256000, 0), new Long(40000, 0), new Long(25600, 0), false, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('control', 'Control / LCD', 8192, 16383, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('banked-rom', 'Banked ROM window', 16384, 32767, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('ram', 'RAM (32 KiB compatibility window)', 32768, 65535, MachineMemoryRegionKind_RAM_getInstance())]));
    var tmp_13 = this;
    var tmp_14 = new MachineId('pc-1260');
    // Inline function 'kotlin.collections.map' call
    var this_1 = this.pc_1.jc_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_0 = this_1.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var tmp$ret$7 = item_0.mb_1 === 'ram' ? item_0.tb(VOID, VOID, 22528) : item_0;
      destination_0.i(tmp$ret$7);
    }
    tmp_13.vc_1 = this.pc_1.lc(tmp_14, 'PC-1260', VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_0);
    var tmp_15 = this;
    var tmp_16 = new MachineId('pc-1402');
    // Inline function 'kotlin.collections.map' call
    var this_2 = this.qc_1.jc_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_1 = this_2.j();
    while (_iterator__ex2g4s_1.k()) {
      var item_1 = _iterator__ex2g4s_1.l();
      var tmp$ret$10 = item_1.mb_1 === 'ram' ? item_1.tb(VOID, VOID, 8192) : item_1;
      destination_1.i(tmp$ret$10);
    }
    tmp_15.wc_1 = this.qc_1.lc(tmp_16, 'PC-1402', VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, destination_1);
    this.xc_1 = this.rc_1.lc(Pc1360RomDefinition_getInstance().le_1, 'PC-1360K', VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, listOf_0([new MachineMemoryRegion('internal-rom', 'Internal ROM', 0, 8191, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('kanji-work', 'Kanji work RAM (2 KiB)', 8192, 10239, MachineMemoryRegionKind_RAM_getInstance()), new MachineMemoryRegion('control', 'Control and display memory', 10240, 16383, MachineMemoryRegionKind_DISPLAY_getInstance()), new MachineMemoryRegion('banked-rom', 'Banked ROM window', 16384, 32767, MachineMemoryRegionKind_ROM_getInstance()), new MachineMemoryRegion('ram', 'RAM', 32768, 65535, MachineMemoryRegionKind_RAM_getInstance())]));
    this.yc_1 = plus(plus(listOf(this.mc_1), this.nc_1), listOf_0([this.vc_1, this.pc_1, this.oc_1, this.rc_1, this.xc_1, this.qc_1, this.wc_1, this.sc_1, this.tc_1, this.uc_1]));
    this.zc_1 = this.mc_1;
    var tmp_17 = this;
    // Inline function 'kotlin.collections.associateBy' call
    var this_3 = this.yc_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_3, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination_2 = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s_2 = this_3.j();
    while (_iterator__ex2g4s_2.k()) {
      var element = _iterator__ex2g4s_2.l();
      var tmp$ret$13 = element.ub_1;
      destination_2.u3(tmp$ret$13, element);
    }
    tmp_17.ad_1 = destination_2;
  }
  protoOf(MachineCatalog).df = function (machineId) {
    return this.ad_1.s1(machineId);
  };
  protoOf(MachineCatalog).ef = function (machineId) {
    var tmp0 = this.df(machineId);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Unsupported machine: ' + machineId.ld_1;
        throw IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  };
  var MachineCatalog_instance;
  function MachineCatalog_getInstance() {
    if (MachineCatalog_instance == null)
      new MachineCatalog();
    return MachineCatalog_instance;
  }
  function OperatingMode_CALCULATOR_getInstance() {
    static_init();
    return OperatingMode_CALCULATOR_instance;
  }
  function OperatingMode_RUN_getInstance() {
    static_init();
    return OperatingMode_RUN_instance;
  }
  function OperatingMode_PROGRAM_getInstance() {
    static_init();
    return OperatingMode_PROGRAM_instance;
  }
  function OperatingMode_RESERVE_getInstance() {
    static_init();
    return OperatingMode_RESERVE_instance;
  }
  function OperatingMode_AER_getInstance() {
    static_init();
    return OperatingMode_AER_instance;
  }
  function MachineFamily_PC_1245_getInstance() {
    static_init_0();
    return MachineFamily_PC_1245_instance;
  }
  function MachineFamily_PC_1251_getInstance() {
    static_init_0();
    return MachineFamily_PC_1251_instance;
  }
  function MachineFamily_PC_1261_getInstance() {
    static_init_0();
    return MachineFamily_PC_1261_instance;
  }
  function MachineFamily_PC_1350_getInstance() {
    static_init_0();
    return MachineFamily_PC_1350_instance;
  }
  function MachineFamily_PC_1360_getInstance() {
    static_init_0();
    return MachineFamily_PC_1360_instance;
  }
  function MachineFamily_PC_1401_getInstance() {
    static_init_0();
    return MachineFamily_PC_1401_instance;
  }
  function MachineFamily_PC_1450_getInstance() {
    static_init_0();
    return MachineFamily_PC_1450_instance;
  }
  function MachineFamily_PC_1460_getInstance() {
    static_init_0();
    return MachineFamily_PC_1460_instance;
  }
  function MachineFamily_PC_1470U_getInstance() {
    static_init_0();
    return MachineFamily_PC_1470U_instance;
  }
  function MachineGeneration_OLD_getInstance() {
    static_init_1();
    return MachineGeneration_OLD_instance;
  }
  function MachineGeneration_S1_getInstance() {
    static_init_1();
    return MachineGeneration_S1_instance;
  }
  function MachineGeneration_S2_getInstance() {
    static_init_1();
    return MachineGeneration_S2_instance;
  }
  function MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_16K_getInstance() {
    static_init_2();
    return MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_16K_instance;
  }
  function MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_getInstance() {
    static_init_2();
    return MachineRomLayout_SC61860_INTERNAL_8K_EXTERNAL_32K_instance;
  }
  function MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X8_getInstance() {
    static_init_2();
    return MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X8_instance;
  }
  function MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X4_getInstance() {
    static_init_2();
    return MachineRomLayout_SC61860_INTERNAL_8K_BANKED_16K_X4_instance;
  }
  function MachineKeyboardLayout_PC_1245_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1245_instance;
  }
  function MachineKeyboardLayout_PC_1251_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1251_instance;
  }
  function MachineKeyboardLayout_PC_1261_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1261_instance;
  }
  function MachineKeyboardLayout_PC_1350_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1350_instance;
  }
  function MachineKeyboardLayout_PC_1360_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1360_instance;
  }
  function MachineKeyboardLayout_PC_1401_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1401_instance;
  }
  function MachineKeyboardLayout_PC_1450_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1450_instance;
  }
  function MachineKeyboardLayout_PC_1460_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1460_instance;
  }
  function MachineKeyboardLayout_PC_1470U_getInstance() {
    static_init_3();
    return MachineKeyboardLayout_PC_1470U_instance;
  }
  function MachineBasicDialect_OLD_getInstance() {
    static_init_4();
    return MachineBasicDialect_OLD_instance;
  }
  function MachineBasicDialect_S1_getInstance() {
    static_init_4();
    return MachineBasicDialect_S1_instance;
  }
  function MachineBasicDialect_S2_getInstance() {
    static_init_4();
    return MachineBasicDialect_S2_instance;
  }
  function MachineMemoryRegionKind_ROM_getInstance() {
    static_init_5();
    return MachineMemoryRegionKind_ROM_instance;
  }
  function MachineMemoryRegionKind_RAM_getInstance() {
    static_init_5();
    return MachineMemoryRegionKind_RAM_instance;
  }
  function MachineMemoryRegionKind_DISPLAY_getInstance() {
    static_init_5();
    return MachineMemoryRegionKind_DISPLAY_instance;
  }
  function MachineMemoryRegionKind_MIRROR_getInstance() {
    static_init_5();
    return MachineMemoryRegionKind_MIRROR_instance;
  }
  function decodeLineNumber($this, high, low) {
    if (!((high & 240) === 224))
      return null;
    var hundreds = high & 15;
    var tens = low >>> 4 | 0;
    var ones = low & 15;
    if (hundreds > 9 || tens > 9 || ones > 9)
      return null;
    var value = (imul(hundreds, 100) + imul(tens, 10) | 0) + ones | 0;
    // Inline function 'kotlin.takeIf' call
    var tmp;
    if (1 <= value ? value <= Pc1245BasicDialect_getInstance().ag().lf_1.if_1 : false) {
      tmp = value;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function textForm($this, $receiver) {
    return BasicSymbolEncoding_getInstance().eg($receiver);
  }
  function rawByte($this, value) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = toString_0(value, 16).toUpperCase();
    return '\\x' + padStart(tmp$ret$0, 2, _Char___init__impl__6a9atx(48));
  }
  function unsigned($this, $receiver) {
    return $receiver & 255;
  }
  function failure($this, offset, message) {
    return new Failure(new Pc1245BasicDetokenizeError(offset, message));
  }
  function Pc1245BasicDetokenizer() {
    Pc1245BasicDetokenizer_instance = this;
    this.fg_1 = setOf(['>=', '<=', '<>']);
  }
  protoOf(Pc1245BasicDetokenizer).gg = function (program) {
    var format = Pc1245BasicDialect_getInstance().ag().lf_1;
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (program.length === 0) {
      tmp = true;
    } else {
      tmp = !(unsigned(this, program[0]) === format.ff_1);
    }
    if (tmp) {
      return failure(this, 0, 'PC-1245 BASIC program must start with 0xFF');
    }
    var output = StringBuilder_init_$Create$();
    var offset = 1;
    while (offset < program.length) {
      if (unsigned(this, program[offset]) === format.gf_1) {
        if (!(offset === get_lastIndex(program))) {
          return failure(this, offset + 1 | 0, 'Data follows the BASIC program end marker');
        }
        return new Success(output.toString());
      }
      if ((offset + 1 | 0) >= program.length)
        return failure(this, offset, 'Truncated BASIC line number');
      var high = unsigned(this, program[offset]);
      var low = unsigned(this, program[offset + 1 | 0]);
      var tmp0_elvis_lhs = decodeLineNumber(this, high, low);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        return failure(this, offset, 'Invalid OLD-family BASIC line number');
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var lineNumber = tmp_0;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(output) > 0) {
        output.u6(_Char___init__impl__6a9atx(10));
      }
      output.m7(lineNumber).u6(_Char___init__impl__6a9atx(32));
      offset = offset + 2 | 0;
      var inString = false;
      var inRemark = false;
      var afterKeyword = false;
      var literalBeforeKeyword = false;
      var terminated = false;
      $l$loop_0: while (offset < program.length) {
        var code = unsigned(this, program[offset]);
        if (code === format.hf_1) {
          terminated = true;
          offset = offset + 1 | 0;
          break $l$loop_0;
        }
        if (code === format.gf_1) {
          return failure(this, offset, 'BASIC line is missing its 0x00 terminator');
        }
        var meaning = Pc1245BasicDialect_getInstance().ag().hg(code);
        if (inString || inRemark) {
          if (meaning instanceof Character) {
            output.u6(meaning.jg_1 === _Char___init__impl__6a9atx(92) ? _Char___init__impl__6a9atx(165) : meaning.jg_1);
            if (meaning.jg_1 === _Char___init__impl__6a9atx(34) && inString) {
              inString = false;
              literalBeforeKeyword = true;
            }
          } else {
            if (meaning instanceof Special)
              output.t6(textForm(this, meaning.ig_1));
            else {
              var tmp_1;
              if (meaning instanceof Keyword) {
                tmp_1 = true;
              } else {
                tmp_1 = meaning == null;
              }
              if (tmp_1)
                output.t6(rawByte(this, code));
              else {
                noWhenBranchMatchedException();
              }
            }
          }
          offset = offset + 1 | 0;
          continue $l$loop_0;
        }
        if (meaning instanceof Keyword) {
          var symbolicOperator = this.fg_1.m1(meaning.kg_1);
          if (!symbolicOperator && (afterKeyword || literalBeforeKeyword)) {
            output.u6(_Char___init__impl__6a9atx(32));
          }
          output.t6(meaning.kg_1);
          afterKeyword = !symbolicOperator;
          literalBeforeKeyword = false;
          if (meaning.kg_1 === 'REM') {
            output.u6(_Char___init__impl__6a9atx(32));
            inRemark = true;
            afterKeyword = false;
          }
        } else {
          if (meaning instanceof Character) {
            if (afterKeyword) {
              output.u6(_Char___init__impl__6a9atx(32));
            }
            output.u6(meaning.jg_1 === _Char___init__impl__6a9atx(92) ? _Char___init__impl__6a9atx(165) : meaning.jg_1);
            afterKeyword = false;
            literalBeforeKeyword = true;
            if (meaning.jg_1 === _Char___init__impl__6a9atx(34))
              inString = true;
          } else {
            if (meaning instanceof Special) {
              if (afterKeyword) {
                output.u6(_Char___init__impl__6a9atx(32));
              }
              output.t6(textForm(this, meaning.ig_1));
              afterKeyword = false;
              literalBeforeKeyword = true;
            } else {
              if (meaning == null) {
                if (afterKeyword) {
                  output.u6(_Char___init__impl__6a9atx(32));
                }
                output.t6(rawByte(this, code));
                afterKeyword = false;
                literalBeforeKeyword = true;
              } else {
                noWhenBranchMatchedException();
              }
            }
          }
        }
        offset = offset + 1 | 0;
      }
      if (!terminated)
        return failure(this, offset, 'Truncated BASIC line');
    }
    return failure(this, program.length, 'PC-1245 BASIC program has no final 0xFF marker');
  };
  var Pc1245BasicDetokenizer_instance;
  function Pc1245BasicDetokenizer_getInstance() {
    if (Pc1245BasicDetokenizer_instance == null)
      new Pc1245BasicDetokenizer();
    return Pc1245BasicDetokenizer_instance;
  }
  function Success(source) {
    this.lg_1 = source;
  }
  protoOf(Success).toString = function () {
    return 'Success(source=' + this.lg_1 + ')';
  };
  protoOf(Success).hashCode = function () {
    return getStringHashCode(this.lg_1);
  };
  protoOf(Success).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success))
      return false;
    if (!(this.lg_1 === other.lg_1))
      return false;
    return true;
  };
  function Failure(error) {
    this.mg_1 = error;
  }
  protoOf(Failure).toString = function () {
    return 'Failure(error=' + this.mg_1.toString() + ')';
  };
  protoOf(Failure).hashCode = function () {
    return this.mg_1.hashCode();
  };
  protoOf(Failure).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure))
      return false;
    if (!this.mg_1.equals(other.mg_1))
      return false;
    return true;
  };
  function Pc1245BasicDetokenizeError(offset, message) {
    this.ng_1 = offset;
    this.og_1 = message;
  }
  protoOf(Pc1245BasicDetokenizeError).toString = function () {
    return 'Pc1245BasicDetokenizeError(offset=' + this.ng_1 + ', message=' + this.og_1 + ')';
  };
  protoOf(Pc1245BasicDetokenizeError).hashCode = function () {
    var result = this.ng_1;
    result = imul(result, 31) + getStringHashCode(this.og_1) | 0;
    return result;
  };
  protoOf(Pc1245BasicDetokenizeError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pc1245BasicDetokenizeError))
      return false;
    if (!(this.ng_1 === other.ng_1))
      return false;
    if (!(this.og_1 === other.og_1))
      return false;
    return true;
  };
  function sam$kotlin_Comparator$0(function_0) {
    this.pg_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).q8 = function (a, b) {
    return this.pg_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.q8(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).g2 = function () {
    return this.pg_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode(this.g2());
  };
  function Pc1245BasicDialect$definition$delegate$lambda() {
    var tmp = new BasicDialectId('old.pc-1245');
    var tmp_0 = new BasicProgramFormat(255, 255, 0, 999, BasicLineNumberEncoding_OLD_PACKED_DECIMAL_3_DIGIT_getInstance());
    // Inline function 'kotlin.collections.buildMap' call
    // Inline function 'kotlin.collections.buildMapInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = LinkedHashMap_init_$Create$_0();
    this_0.u3(17, new Character(_Char___init__impl__6a9atx(32)));
    this_0.u3(18, new Character(_Char___init__impl__6a9atx(34)));
    this_0.u3(19, new Character(_Char___init__impl__6a9atx(63)));
    this_0.u3(20, new Character(_Char___init__impl__6a9atx(33)));
    this_0.u3(21, new Character(_Char___init__impl__6a9atx(35)));
    this_0.u3(22, new Character(_Char___init__impl__6a9atx(37)));
    this_0.u3(23, new Character(_Char___init__impl__6a9atx(92)));
    this_0.u3(24, new Character(_Char___init__impl__6a9atx(36)));
    this_0.u3(25, new Special(BasicSpecialSymbol_PI_getInstance()));
    this_0.u3(26, new Special(BasicSpecialSymbol_SQUARE_ROOT_getInstance()));
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(',;:@&')) {
      var item = charSequenceGet(',;:@&', inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      this_0.u3(27 + _unary__edvuaz | 0, new Character(item));
    }
    // Inline function 'kotlin.text.forEachIndexed' call
    var index_0 = 0;
    var indexedObject = '()><=+-*/^';
    var inductionVariable_0 = 0;
    while (inductionVariable_0 < charSequenceLength(indexedObject)) {
      var item_0 = charSequenceGet(indexedObject, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      this_0.u3(48 + _unary__edvuaz_0 | 0, new Character(item_0));
    }
    // Inline function 'kotlin.text.forEachIndexed' call
    var index_1 = 0;
    var indexedObject_0 = '0123456789.';
    var inductionVariable_1 = 0;
    while (inductionVariable_1 < charSequenceLength(indexedObject_0)) {
      var item_1 = charSequenceGet(indexedObject_0, inductionVariable_1);
      inductionVariable_1 = inductionVariable_1 + 1 | 0;
      var _unary__edvuaz_1 = index_1;
      index_1 = _unary__edvuaz_1 + 1 | 0;
      this_0.u3(64 + _unary__edvuaz_1 | 0, new Character(item_1));
    }
    this_0.u3(75, new Special(BasicSpecialSymbol_EXPONENT_getInstance()));
    this_0.u3(76, new Special(BasicSpecialSymbol_BLOCK_getInstance()));
    this_0.u3(77, new Character(_Char___init__impl__6a9atx(126)));
    this_0.u3(80, new Character(_Char___init__impl__6a9atx(32)));
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_2 = 0;
    var progression = Char__rangeTo_impl_tkncvp(_Char___init__impl__6a9atx(65), _Char___init__impl__6a9atx(90));
    var inductionVariable_2 = progression.fa_1;
    var last = progression.ga_1;
    if (inductionVariable_2 <= last)
      do {
        var item_2 = new Char(inductionVariable_2);
        inductionVariable_2 = Char__plus_impl_qi7pgj(inductionVariable_2, 1);
        var _unary__edvuaz_2 = index_2;
        index_2 = _unary__edvuaz_2 + 1 | 0;
        var tmp0 = checkIndexOverflow(_unary__edvuaz_2);
        var character = item_2.a1_1;
        this_0.u3(81 + tmp0 | 0, new Character(character));
      }
       while (!equals(item_2, new Char(last)));
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = Pc1245BasicDialect_getInstance().zf_1.v1().j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.collections.component1' call
      var code = element.o1();
      // Inline function 'kotlin.collections.component2' call
      var keyword = element.p1();
      this_0.u3(code, new Keyword(keyword));
    }
    var tmp_1 = this_0.b4();
    // Inline function 'kotlin.collections.buildMap' call
    // Inline function 'kotlin.collections.buildMapInternal' call
    // Inline function 'kotlin.apply' call
    var this_1 = LinkedHashMap_init_$Create$_0();
    this_1.u3(new Char(_Char___init__impl__6a9atx(32)), 17);
    this_1.u3(new Char(_Char___init__impl__6a9atx(34)), 18);
    this_1.u3(new Char(_Char___init__impl__6a9atx(63)), 19);
    this_1.u3(new Char(_Char___init__impl__6a9atx(33)), 20);
    this_1.u3(new Char(_Char___init__impl__6a9atx(35)), 21);
    this_1.u3(new Char(_Char___init__impl__6a9atx(37)), 22);
    this_1.u3(new Char(_Char___init__impl__6a9atx(92)), 23);
    this_1.u3(new Char(_Char___init__impl__6a9atx(36)), 24);
    // Inline function 'kotlin.text.forEachIndexed' call
    var index_3 = 0;
    var inductionVariable_3 = 0;
    while (inductionVariable_3 < charSequenceLength(',;:@&')) {
      var item_3 = charSequenceGet(',;:@&', inductionVariable_3);
      inductionVariable_3 = inductionVariable_3 + 1 | 0;
      var _unary__edvuaz_3 = index_3;
      index_3 = _unary__edvuaz_3 + 1 | 0;
      this_1.u3(new Char(item_3), 27 + _unary__edvuaz_3 | 0);
    }
    // Inline function 'kotlin.text.forEachIndexed' call
    var index_4 = 0;
    var indexedObject_1 = '()><=+-*/^';
    var inductionVariable_4 = 0;
    while (inductionVariable_4 < charSequenceLength(indexedObject_1)) {
      var item_4 = charSequenceGet(indexedObject_1, inductionVariable_4);
      inductionVariable_4 = inductionVariable_4 + 1 | 0;
      var _unary__edvuaz_4 = index_4;
      index_4 = _unary__edvuaz_4 + 1 | 0;
      this_1.u3(new Char(item_4), 48 + _unary__edvuaz_4 | 0);
    }
    // Inline function 'kotlin.text.forEachIndexed' call
    var index_5 = 0;
    var indexedObject_2 = '0123456789.';
    var inductionVariable_5 = 0;
    while (inductionVariable_5 < charSequenceLength(indexedObject_2)) {
      var item_5 = charSequenceGet(indexedObject_2, inductionVariable_5);
      inductionVariable_5 = inductionVariable_5 + 1 | 0;
      var _unary__edvuaz_5 = index_5;
      index_5 = _unary__edvuaz_5 + 1 | 0;
      this_1.u3(new Char(item_5), 64 + _unary__edvuaz_5 | 0);
    }
    this_1.u3(new Char(_Char___init__impl__6a9atx(126)), 77);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_6 = 0;
    var progression_0 = Char__rangeTo_impl_tkncvp(_Char___init__impl__6a9atx(65), _Char___init__impl__6a9atx(90));
    var inductionVariable_6 = progression_0.fa_1;
    var last_0 = progression_0.ga_1;
    if (inductionVariable_6 <= last_0)
      do {
        var item_6 = new Char(inductionVariable_6);
        inductionVariable_6 = Char__plus_impl_qi7pgj(inductionVariable_6, 1);
        var _unary__edvuaz_6 = index_6;
        index_6 = _unary__edvuaz_6 + 1 | 0;
        var tmp0_0 = checkIndexOverflow(_unary__edvuaz_6);
        var character_0 = item_6.a1_1;
        this_1.u3(new Char(character_0), 81 + tmp0_0 | 0);
      }
       while (!equals(item_6, new Char(last_0)));
    var tmp$ret$17 = this_1.b4();
    return new BasicDialect(tmp, tmp_0, tmp_1, tmp$ret$17, BasicSymbolEncoding_getInstance().bg_1);
  }
  function Pc1245BasicDialect$_get_definition_$ref_fn863m() {
    return constructCallableReference(function (p0) {
      return p0.ag();
    }, 1, 0, 0);
  }
  function Pc1245BasicDialect$keywordsByInitial$delegate$lambda() {
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_0 = Pc1245BasicDialect_getInstance().zf_1.v1();
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = Pc1245BasicDialect$keywordsByInitial$delegate$lambda$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0(tmp);
    // Inline function 'kotlin.collections.groupBy' call
    var tmp0 = sortedWith(this_0, tmp$ret$1);
    // Inline function 'kotlin.collections.groupByTo' call
    var destination = LinkedHashMap_init_$Create$_0();
    var _iterator__ex2g4s = tmp0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var key = new Char(first(element.p1()));
      // Inline function 'kotlin.collections.getOrPut' call
      var value = destination.s1(key);
      var tmp_0;
      if (value == null) {
        var answer = ArrayList_init_$Create$_0();
        destination.u3(key, answer);
        tmp_0 = answer;
      } else {
        tmp_0 = value;
      }
      var list = tmp_0;
      list.i(element);
    }
    return destination;
  }
  function Pc1245BasicDialect$keywordsByInitial$delegate$lambda$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.p1().length;
    var tmp$ret$2 = a.p1().length;
    return compareValues(tmp, tmp$ret$2);
  }
  function Pc1245BasicDialect$_get_keywordsByInitial_$ref_dgej3u() {
    return constructCallableReference(function (p0) {
      return p0.qg();
    }, 1, 0, 1);
  }
  function Pc1245BasicDialect() {
    Pc1245BasicDialect_instance = this;
    var tmp = this;
    tmp.qf_1 = lazy(Pc1245BasicDialect$definition$delegate$lambda);
    this.rf_1 = 49152;
    this.sf_1 = 50913;
    this.tf_1 = 50914;
    this.uf_1 = 50915;
    this.vf_1 = 50916;
    this.wf_1 = 50942;
    this.xf_1 = 50913;
    var tmp_0 = this;
    tmp_0.yf_1 = lazy(Pc1245BasicDialect$keywordsByInitial$delegate$lambda);
    this.zf_1 = mapOf([to(125, 'ASC'), to(126, 'VAL'), to(127, 'LEN'), to(129, 'AND'), to(130, '>='), to(131, '<='), to(132, '<>'), to(133, 'OR'), to(134, 'NOT'), to(135, 'SQR'), to(136, 'CHR$'), to(137, 'COM$'), to(138, 'INKEY$'), to(139, 'STR$'), to(140, 'LEFT$'), to(141, 'RIGHT$'), to(142, 'MID$'), to(144, 'TO'), to(145, 'STEP'), to(146, 'THEN'), to(147, 'RANDOM'), to(149, 'WAIT'), to(150, 'ERROR'), to(153, 'KEY'), to(155, 'SETCOM'), to(158, 'ROM'), to(159, 'LPRINT'), to(160, 'SIN'), to(161, 'COS'), to(162, 'TAN'), to(163, 'ASN'), to(164, 'ACS'), to(165, 'ATN'), to(166, 'EXP'), to(167, 'LN'), to(168, 'LOG'), to(169, 'INT'), to(170, 'ABS'), to(171, 'SGN'), to(172, 'DEG'), to(173, 'DMS'), to(174, 'RND'), to(175, 'PEEK'), to(176, 'RUN'), to(177, 'NEW'), to(178, 'MEM'), to(179, 'LIST'), to(180, 'CONT'), to(181, 'DEBUG'), to(182, 'CSAVE'), to(183, 'CLOAD'), to(184, 'MERGE'), to(185, 'TRON'), to(186, 'TROFF'), to(187, 'PASS'), to(188, 'LLIST'), to(189, 'PI'), to(190, 'OUTSTAT'), to(191, 'INSTAT'), to(192, 'GRAD'), to(193, 'PRINT'), to(194, 'INPUT'), to(195, 'RADIAN'), to(196, 'DEGREE'), to(197, 'CLEAR'), to(201, 'CALL'), to(202, 'DIM'), to(203, 'DATA'), to(204, 'ON'), to(205, 'OFF'), to(206, 'POKE'), to(207, 'READ'), to(208, 'IF'), to(209, 'FOR'), to(210, 'LET'), to(211, 'REM'), to(212, 'END'), to(213, 'NEXT'), to(214, 'STOP'), to(215, 'GOTO'), to(216, 'GOSUB'), to(217, 'CHAIN'), to(218, 'PAUSE'), to(219, 'BEEP'), to(220, 'AREAD'), to(221, 'USING'), to(222, 'RETURN'), to(223, 'RESTORE')]);
  }
  protoOf(Pc1245BasicDialect).ag = function () {
    var tmp0 = this.qf_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('definition', 1, tmp, Pc1245BasicDialect$_get_definition_$ref_fn863m(), null);
    return tmp0.p1();
  };
  protoOf(Pc1245BasicDialect).qg = function () {
    var tmp0 = this.yf_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('keywordsByInitial', 1, tmp, Pc1245BasicDialect$_get_keywordsByInitial_$ref_dgej3u(), null);
    return tmp0.p1();
  };
  var Pc1245BasicDialect_instance;
  function Pc1245BasicDialect_getInstance() {
    if (Pc1245BasicDialect_instance == null)
      new Pc1245BasicDialect();
    return Pc1245BasicDialect_instance;
  }
  function Success_0(bytes) {
    this.rg_1 = bytes;
  }
  protoOf(Success_0).toString = function () {
    return 'Success(bytes=' + toString(this.rg_1) + ')';
  };
  protoOf(Success_0).hashCode = function () {
    return hashCode(this.rg_1);
  };
  protoOf(Success_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_0))
      return false;
    if (!equals(this.rg_1, other.rg_1))
      return false;
    return true;
  };
  function Failure_0(error) {
    this.sg_1 = error;
  }
  protoOf(Failure_0).toString = function () {
    return 'Failure(error=' + this.sg_1.toString() + ')';
  };
  protoOf(Failure_0).hashCode = function () {
    return this.sg_1.hashCode();
  };
  protoOf(Failure_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_0))
      return false;
    if (!this.sg_1.equals(other.sg_1))
      return false;
    return true;
  };
  function encodeLine($this, tokens) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = tokens.j();
      while (_iterator__ex2g4s.k()) {
        var item = _iterator__ex2g4s.l();
        if (!isSpace(Pc1245BasicTokenizer_instance, item)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    var index_0 = tmp$ret$0;
    var first = tokens.n(index_0);
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    $l$loop: while (index_0 < tokens.m()) {
      var tmp = tokens.n(index_0).tg_1;
      var tmp0_safe_receiver = tmp instanceof Character_0 ? tmp : null;
      var character = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.wg_1;
      var tmp_0;
      var tmp_1 = character;
      if ((tmp_1 == null ? null : new Char(tmp_1)) == null) {
        tmp_0 = null;
      } else {
        tmp_0 = isDigit(character);
      }
      if (!(tmp_0 === true))
        break $l$loop;
      this_0.u6(character);
      index_0 = index_0 + 1 | 0;
    }
    var digits = this_0.toString();
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(digits) === 0)
      return failure_0($this, first, 'BASIC line must start with a line number');
    var tmp0_elvis_lhs = toIntOrNull(digits);
    var tmp_2;
    if (tmp0_elvis_lhs == null) {
      return failure_0($this, first, 'Invalid BASIC line number');
    } else {
      tmp_2 = tmp0_elvis_lhs;
    }
    var lineNumber = tmp_2;
    if (!(1 <= lineNumber ? lineNumber <= Pc1245BasicDialect_getInstance().ag().lf_1.if_1 : false)) {
      return failure_0($this, first, 'BASIC line number must be between 1 and 999');
    }
    if (index_0 < tokens.m() && !isSpace($this, tokens.n(index_0)) && !isCharacter($this, tokens.n(index_0), _Char___init__impl__6a9atx(58))) {
      return failure_0($this, tokens.n(index_0), "Line number must be followed by whitespace or ':'");
    }
    while (index_0 < tokens.m() && isSpace($this, tokens.n(index_0))) {
      index_0 = index_0 + 1 | 0;
    }
    if (index_0 < tokens.m() && isCharacter($this, tokens.n(index_0), _Char___init__impl__6a9atx(58))) {
      index_0 = index_0 + 1 | 0;
      while (index_0 < tokens.m() && isSpace($this, tokens.n(index_0))) {
        index_0 = index_0 + 1 | 0;
      }
    }
    var output = mutableListOf([224 | (lineNumber / 100 | 0), ((lineNumber / 10 | 0) % 10 | 0) << 4 | (lineNumber % 10 | 0)]);
    var inString = false;
    var inRemark = false;
    var skipRemarkSeparator = false;
    $l$loop_3: while (index_0 < tokens.m()) {
      var token = tokens.n(index_0);
      var element = token.tg_1;
      if (element instanceof RawByte) {
        if (element.zg_1 === 0 || element.zg_1 === 255) {
          return failure_0($this, token, 'Raw byte would conflict with BASIC program framing');
        }
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = element.zg_1;
        output.i(element_0);
        index_0 = index_0 + 1 | 0;
      } else {
        if (element instanceof Special_0) {
          var tmp1_elvis_lhs = Pc1245BasicDialect_getInstance().ag().yg(element.xg_1);
          var tmp_3;
          if (tmp1_elvis_lhs == null) {
            return failure_0($this, token, 'Special symbol is not supported by PC-1245');
          } else {
            tmp_3 = tmp1_elvis_lhs;
          }
          // Inline function 'kotlin.collections.plusAssign' call
          var element_1 = tmp_3;
          output.i(element_1);
          index_0 = index_0 + 1 | 0;
        } else {
          if (equals(element, LineBreak_instance)) {
            // Inline function 'kotlin.error' call
            var message = 'Line breaks must be removed before line encoding';
            throw IllegalStateException_init_$Create$(toString(message));
          } else {
            if (element instanceof Character_0) {
              var character_0 = element.wg_1;
              if (character_0 === _Char___init__impl__6a9atx(34)) {
                var tmp2_elvis_lhs = requireCharacterCode($this, token, character_0);
                var tmp_4;
                if (tmp2_elvis_lhs == null) {
                  return unsupportedCharacter($this, token);
                } else {
                  tmp_4 = tmp2_elvis_lhs;
                }
                // Inline function 'kotlin.collections.plusAssign' call
                var element_2 = tmp_4;
                output.i(element_2);
                inString = !inString;
                skipRemarkSeparator = false;
                index_0 = index_0 + 1 | 0;
                continue $l$loop_3;
              }
              if (inString || inRemark) {
                if (inRemark && skipRemarkSeparator && character_0 === _Char___init__impl__6a9atx(32)) {
                  skipRemarkSeparator = false;
                  index_0 = index_0 + 1 | 0;
                  continue $l$loop_3;
                }
                skipRemarkSeparator = false;
                var tmp3_elvis_lhs = requireCharacterCode($this, token, character_0);
                var tmp_5;
                if (tmp3_elvis_lhs == null) {
                  return unsupportedCharacter($this, token);
                } else {
                  tmp_5 = tmp3_elvis_lhs;
                }
                // Inline function 'kotlin.collections.plusAssign' call
                var element_3 = tmp_5;
                output.i(element_3);
                index_0 = index_0 + 1 | 0;
                continue $l$loop_3;
              }
              if (character_0 === _Char___init__impl__6a9atx(32)) {
                index_0 = index_0 + 1 | 0;
                continue $l$loop_3;
              }
              var keyword = matchKeyword($this, tokens, index_0, character_0);
              if (!(keyword == null)) {
                // Inline function 'kotlin.collections.plusAssign' call
                var element_4 = keyword.o1();
                output.i(element_4);
                index_0 = index_0 + keyword.p1().length | 0;
                inRemark = keyword.p1() === 'REM';
                skipRemarkSeparator = inRemark;
              } else {
                var tmp4_elvis_lhs = requireCharacterCode($this, token, character_0);
                var tmp_6;
                if (tmp4_elvis_lhs == null) {
                  return unsupportedCharacter($this, token);
                } else {
                  tmp_6 = tmp4_elvis_lhs;
                }
                // Inline function 'kotlin.collections.plusAssign' call
                var element_5 = tmp_6;
                output.i(element_5);
                index_0 = index_0 + 1 | 0;
              }
            } else {
              noWhenBranchMatchedException();
            }
          }
        }
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var element_6 = Pc1245BasicDialect_getInstance().ag().lf_1.hf_1;
    output.i(element_6);
    return new Success_0(output);
  }
  function matchKeyword($this, tokens, start, first) {
    var tmp0_safe_receiver = Pc1245BasicDialect_getInstance().qg().s1(new Char(uppercaseChar(first)));
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      var tmp$ret$0;
      $l$block_1: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0_safe_receiver.j();
        while (_iterator__ex2g4s.k()) {
          var element = _iterator__ex2g4s.l();
          // Inline function 'kotlin.collections.component2' call
          var text = element.p1();
          var tmp_0;
          if (text.length <= (tokens.m() - start | 0)) {
            var tmp0 = get_indices(text);
            var tmp$ret$3;
            $l$block_0: {
              // Inline function 'kotlin.collections.all' call
              var tmp_1;
              if (isInterface(tmp0, Collection)) {
                tmp_1 = tmp0.p();
              } else {
                tmp_1 = false;
              }
              if (tmp_1) {
                tmp$ret$3 = true;
                break $l$block_0;
              }
              var inductionVariable = tmp0.u_1;
              var last = tmp0.v_1;
              if (inductionVariable <= last)
                do {
                  var element_0 = inductionVariable;
                  inductionVariable = inductionVariable + 1 | 0;
                  var offset = element_0;
                  var tmp_2 = tokens.n(start + offset | 0).tg_1;
                  var tmp0_safe_receiver_0 = tmp_2 instanceof Character_0 ? tmp_2 : null;
                  var character = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.wg_1;
                  var tmp_3;
                  var tmp_4 = character;
                  if ((tmp_4 == null ? null : new Char(tmp_4)) == null) {
                    tmp_3 = null;
                  } else {
                    tmp_3 = uppercaseChar(character);
                  }
                  var tmp_5 = tmp_3;
                  if (!equals(tmp_5 == null ? null : new Char(tmp_5), new Char(charCodeAt(text, offset)))) {
                    tmp$ret$3 = false;
                    break $l$block_0;
                  }
                }
                 while (!(element_0 === last));
              tmp$ret$3 = true;
            }
            tmp_0 = tmp$ret$3;
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$0 = element;
            break $l$block_1;
          }
        }
        tmp$ret$0 = null;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  }
  function requireCharacterCode($this, token, character) {
    return Pc1245BasicDialect_getInstance().ag().ah(character);
  }
  function unsupportedCharacter($this, token) {
    var tmp = token.tg_1;
    var character = (tmp instanceof Character_0 ? tmp : THROW_CCE()).wg_1;
    return failure_0($this, token, "Character '" + toString_1(character) + "' is not supported by PC-1245");
  }
  function splitLines($this, tokens) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tmp$ret$0 = ArrayList_init_$Create$_0();
    var lines = mutableListOf([tmp$ret$0]);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tokens.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (equals(element.tg_1, LineBreak_instance)) {
        // Inline function 'kotlin.collections.mutableListOf' call
        var tmp$ret$3 = ArrayList_init_$Create$_0();
        lines.i(tmp$ret$3);
      } else {
        // Inline function 'kotlin.collections.plusAssign' call
        last(lines).i(element);
      }
    }
    return lines;
  }
  function isSpace($this, $receiver) {
    return isCharacter($this, $receiver, _Char___init__impl__6a9atx(32));
  }
  function isCharacter($this, $receiver, expected) {
    var tmp = $receiver.tg_1;
    var tmp0_safe_receiver = tmp instanceof Character_0 ? tmp : null;
    var tmp_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.wg_1;
    return equals(tmp_0 == null ? null : new Char(tmp_0), new Char(expected));
  }
  function failure_0($this, token, message) {
    return new Failure_0(new Pc1245BasicTokenizeError(token.ug_1, token.vg_1, message));
  }
  function Pc1245BasicTokenizer() {
  }
  protoOf(Pc1245BasicTokenizer).bh = function (document) {
    var output = mutableListOf([Pc1245BasicDialect_getInstance().ag().lf_1.ff_1]);
    var lines = splitLines(this, document.ch_1);
    var _iterator__ex2g4s = lines.j();
    $l$loop: while (_iterator__ex2g4s.k()) {
      var line = _iterator__ex2g4s.l();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp;
        if (isInterface(line, Collection)) {
          tmp = line.p();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = line.j();
        while (_iterator__ex2g4s_0.k()) {
          var element = _iterator__ex2g4s_0.l();
          if (!isSpace(Pc1245BasicTokenizer_instance, element)) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      if (tmp$ret$0)
        continue $l$loop;
      var encoded = encodeLine(this, line);
      if (encoded instanceof Failure_0)
        return new Failure_1(encoded.sg_1);
      // Inline function 'kotlin.collections.plusAssign' call
      var elements = (encoded instanceof Success_0 ? encoded : THROW_CCE()).rg_1;
      addAll(output, elements);
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = Pc1245BasicDialect_getInstance().ag().lf_1.gf_1;
    output.i(element_0);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(output, 10));
    var _iterator__ex2g4s_1 = output.j();
    while (_iterator__ex2g4s_1.k()) {
      var item = _iterator__ex2g4s_1.l();
      var tmp$ret$6 = toByte(item);
      destination.i(tmp$ret$6);
    }
    return new Success_1(toByteArray(destination));
  };
  var Pc1245BasicTokenizer_instance;
  function Pc1245BasicTokenizer_getInstance() {
    return Pc1245BasicTokenizer_instance;
  }
  function Success_1(bytes) {
    this.eh_1 = bytes;
  }
  protoOf(Success_1).toString = function () {
    return 'Success(bytes=' + toString(this.eh_1) + ')';
  };
  protoOf(Success_1).hashCode = function () {
    return hashCode(this.eh_1);
  };
  protoOf(Success_1).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_1))
      return false;
    if (!equals(this.eh_1, other.eh_1))
      return false;
    return true;
  };
  function Failure_1(error) {
    this.fh_1 = error;
  }
  protoOf(Failure_1).toString = function () {
    return 'Failure(error=' + this.fh_1.toString() + ')';
  };
  protoOf(Failure_1).hashCode = function () {
    return this.fh_1.hashCode();
  };
  protoOf(Failure_1).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_1))
      return false;
    if (!this.fh_1.equals(other.fh_1))
      return false;
    return true;
  };
  function Pc1245BasicTokenizeError(line, column, message) {
    this.gh_1 = line;
    this.hh_1 = column;
    this.ih_1 = message;
  }
  protoOf(Pc1245BasicTokenizeError).toString = function () {
    return 'Pc1245BasicTokenizeError(line=' + this.gh_1 + ', column=' + this.hh_1 + ', message=' + this.ih_1 + ')';
  };
  protoOf(Pc1245BasicTokenizeError).hashCode = function () {
    var result = this.gh_1;
    result = imul(result, 31) + this.hh_1 | 0;
    result = imul(result, 31) + getStringHashCode(this.ih_1) | 0;
    return result;
  };
  protoOf(Pc1245BasicTokenizeError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pc1245BasicTokenizeError))
      return false;
    if (!(this.gh_1 === other.gh_1))
      return false;
    if (!(this.hh_1 === other.hh_1))
      return false;
    if (!(this.ih_1 === other.ih_1))
      return false;
    return true;
  };
  function Pc1245RomDefinition() {
    Pc1245RomDefinition_instance = this;
    this.bd_1 = new MachineId('pc-1245');
    this.cd_1 = new RomComponentId('internal');
    this.dd_1 = new RomComponentId('external');
    this.ed_1 = 8192;
    this.fd_1 = 16384;
    this.gd_1 = 32768;
    this.hd_1 = 65536;
    this.id_1 = listOf_0([32768, 65536]);
    this.jd_1 = 0;
    this.kd_1 = 16384;
  }
  var Pc1245RomDefinition_instance;
  function Pc1245RomDefinition_getInstance() {
    if (Pc1245RomDefinition_instance == null)
      new Pc1245RomDefinition();
    return Pc1245RomDefinition_instance;
  }
  var static_init_called_6;
  function static_init_6() {
    if (static_init_called_6)
      return Unit_instance;
    static_init_called_6 = true;
    Pc1251FamilyModel_PC_1250_instance = new Pc1251FamilyModel('PC_1250', 0, new MachineId('pc-1250'), 49152);
    Pc1251FamilyModel_PC_1251_instance = new Pc1251FamilyModel('PC_1251', 1, new MachineId('pc-1251'), 47104);
    Pc1251FamilyModel_PC_1255_instance = new Pc1251FamilyModel('PC_1255', 2, new MachineId('pc-1255'), 40960);
    if (Companion_instance_1 == null) {
      Companion_instance;
      new Companion();
    }
  }
  var Pc1251FamilyModel_PC_1250_instance;
  var Pc1251FamilyModel_PC_1251_instance;
  var Pc1251FamilyModel_PC_1255_instance;
  function Companion() {
  }
  var Companion_instance_1;
  function values() {
    static_init_6();
    return [Pc1251FamilyModel_PC_1250_getInstance(), Pc1251FamilyModel_PC_1251_getInstance(), Pc1251FamilyModel_PC_1255_getInstance()];
  }
  function get_entries() {
    static_init_6();
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var $ENTRIES;
  function Pc1251FamilyModel(name, ordinal, machineId, physicalRamStart) {
    Enum.call(this, name, ordinal);
    this.od_1 = machineId;
    this.pd_1 = physicalRamStart;
  }
  function Pc1251FamilyModel_PC_1250_getInstance() {
    static_init_6();
    return Pc1251FamilyModel_PC_1250_instance;
  }
  function Pc1251FamilyModel_PC_1251_getInstance() {
    static_init_6();
    return Pc1251FamilyModel_PC_1251_instance;
  }
  function Pc1251FamilyModel_PC_1255_getInstance() {
    static_init_6();
    return Pc1251FamilyModel_PC_1255_instance;
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.jh_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).q8 = function (a, b) {
    return this.jh_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.q8(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).g2 = function () {
    return this.jh_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_0).hashCode = function () {
    return hashCode(this.g2());
  };
  function Pc1261BasicTokenizer$KEYWORDS$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.g9_1.length;
    var tmp$ret$2 = a.g9_1.length;
    return compareValues(tmp, tmp$ret$2);
  }
  function Pc1261BasicTokenizer() {
    Pc1261BasicTokenizer_instance = this;
    var tmp = this;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$_0();
    var groups = listOf_0([to(145, 'LN LOG EXP SQR SIN COS TAN INT ABS SGN DEG DMS ASN ACS ATN'), to(160, 'RND AND OR NOT ASC VAL LEN PEEK CHR$ STR$ MID$ LEFT$ RIGHT$ INKEY$ PI MEM'), to(176, 'RUN NEW CONT PASS LIST LLIST CSAVE CLOAD _ _ _ _ _ _ _ _'), to(192, 'RANDOM DEGREE RADIAN GRAD BEEP WAIT GOTO TRON TROFF CLEAR USING DIM CALL POKE CLS CURSOR'), to(208, 'TO STEP THEN ON IF FOR LET REM END NEXT STOP READ DATA PAUSE PRINT INPUT'), to(224, 'GOSUB AREAD LPRINT RETURN RESTORE _ _ _ _ _ _ _ _ _ _ _')]);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = groups.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var base = element.i9();
      var words = element.j9();
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s_0 = split(words, charArrayOf([_Char___init__impl__6a9atx(32)])).j();
      while (_iterator__ex2g4s_0.k()) {
        var item = _iterator__ex2g4s_0.l();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var index_0 = checkIndexOverflow(_unary__edvuaz);
        if (!(item === '_')) {
          this_0.i(to(item, base + index_0 | 0));
        }
      }
    }
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_1 = this_0.b4();
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_0 = Pc1261BasicTokenizer$KEYWORDS$lambda;
    var tmp$ret$9 = new sam$kotlin_Comparator$0_0(tmp_0);
    tmp.kh_1 = sortedWith(this_1, tmp$ret$9);
  }
  protoOf(Pc1261BasicTokenizer).bh = function (document) {
    return Pc1350BasicTokenizer_getInstance().nh(document, this.kh_1, VOID, BasicSymbolEncoding_getInstance().cg_1);
  };
  protoOf(Pc1261BasicTokenizer).gg = function (bytes) {
    var tmp = Pc1350BasicTokenizer_getInstance();
    // Inline function 'kotlin.collections.associate' call
    var this_0 = this.kh_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var name = element.i9();
      var code = element.j9();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(code, name);
      destination.u3(pair.g9_1, pair.h9_1);
    }
    return tmp.ph(bytes, destination, VOID, BasicSymbolEncoding_getInstance().oh(BasicSymbolEncoding_getInstance().cg_1));
  };
  var Pc1261BasicTokenizer_instance;
  function Pc1261BasicTokenizer_getInstance() {
    if (Pc1261BasicTokenizer_instance == null)
      new Pc1261BasicTokenizer();
    return Pc1261BasicTokenizer_instance;
  }
  function Pc1261RomDefinition() {
    Pc1261RomDefinition_instance = this;
    this.yd_1 = new MachineId('pc-1261');
    this.zd_1 = new RomComponentId('internal');
    this.ae_1 = new RomComponentId('external');
    this.be_1 = 8192;
    this.ce_1 = 32768;
    this.de_1 = 65536;
  }
  var Pc1261RomDefinition_instance;
  function Pc1261RomDefinition_getInstance() {
    if (Pc1261RomDefinition_instance == null)
      new Pc1261RomDefinition();
    return Pc1261RomDefinition_instance;
  }
  function Success_2(bytes) {
    this.qh_1 = bytes;
  }
  protoOf(Success_2).toString = function () {
    return 'Success(bytes=' + toString(this.qh_1) + ')';
  };
  protoOf(Success_2).hashCode = function () {
    return hashCode(this.qh_1);
  };
  protoOf(Success_2).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_2))
      return false;
    if (!equals(this.qh_1, other.qh_1))
      return false;
    return true;
  };
  function Failure_2(error) {
    this.rh_1 = error;
  }
  protoOf(Failure_2).toString = function () {
    return 'Failure(error=' + this.rh_1.toString() + ')';
  };
  protoOf(Failure_2).hashCode = function () {
    return this.rh_1.hashCode();
  };
  protoOf(Failure_2).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_2))
      return false;
    if (!this.rh_1.equals(other.rh_1))
      return false;
    return true;
  };
  function encodeBody($this, body, sourceLine, keywords, allowKana, specialCodes) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var output = ArrayList_init_$Create$_0();
    var index = 0;
    var inString = false;
    var inRemark = false;
    $l$loop_1: while (index < body.length) {
      var char = charCodeAt(body, index);
      if (char === _Char___init__impl__6a9atx(34)) {
        // Inline function 'kotlin.requireNotNull' call
        var tmp0 = encodeCharacter($this, char, allowKana, specialCodes);
        var tmp$ret$2;
        $l$block: {
          // Inline function 'kotlin.requireNotNull' call
          if (tmp0 == null) {
            var message = 'Required value was null.';
            throw IllegalArgumentException_init_$Create$(toString(message));
          } else {
            tmp$ret$2 = tmp0;
            break $l$block;
          }
        }
        // Inline function 'kotlin.collections.plusAssign' call
        var elements = tmp$ret$2;
        addAll(output, elements);
        inString = !inString;
        index = index + 1 | 0;
        continue $l$loop_1;
      }
      if (!inString && !inRemark && char === _Char___init__impl__6a9atx(32)) {
        index = index + 1 | 0;
        continue $l$loop_1;
      }
      if (!inString && !inRemark) {
        var tmp$ret$5;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = keywords.j();
          while (_iterator__ex2g4s.k()) {
            var element = _iterator__ex2g4s.l();
            var word = element.i9();
            if (regionMatches(body, index, word, 0, word.length, true) && keywordBoundary(Pc1350BasicTokenizer_getInstance(), body, index, word)) {
              tmp$ret$5 = element;
              break $l$block_0;
            }
          }
          tmp$ret$5 = null;
        }
        var keyword = tmp$ret$5;
        if (!(keyword == null)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_0 = keyword.h9_1;
          output.i(element_0);
          if (keyword.g9_1 === 'REM')
            inRemark = true;
          index = index + keyword.g9_1.length | 0;
          continue $l$loop_1;
        }
      }
      var encodedCharacter = encodeCharacter($this, char, allowKana, specialCodes);
      if (encodedCharacter == null)
        return new Failure_2(new Pc1350BasicTokenizeError(sourceLine, index + 1 | 0, "Character '" + toString_1(char) + "' is not supported yet"));
      // Inline function 'kotlin.collections.plusAssign' call
      addAll(output, encodedCharacter);
      index = index + 1 | 0;
    }
    return new Success_2(output);
  }
  function encodeCharacter($this, character, allowKana, specialCodes) {
    var tmp;
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(character);
    if (specialCodes.m1(tmp$ret$0 - 57344 | 0)) {
      // Inline function 'kotlin.code' call
      var tmp$ret$1 = Char__toInt_impl_vasixd(character);
      tmp = listOf(tmp$ret$1 - 57344 | 0);
    } else {
      // Inline function 'kotlin.code' call
      var containsArg = Char__toInt_impl_vasixd(character);
      if (32 <= containsArg ? containsArg <= 126 : false) {
        // Inline function 'kotlin.code' call
        var tmp$ret$3 = Char__toInt_impl_vasixd(character);
        tmp = listOf(tmp$ret$3);
      } else {
        var tmp_0;
        if (allowKana) {
          // Inline function 'kotlin.code' call
          var containsArg_0 = Char__toInt_impl_vasixd(character);
          tmp_0 = 65377 <= containsArg_0 ? containsArg_0 <= 65439 : false;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          // Inline function 'kotlin.code' call
          var tmp$ret$5 = Char__toInt_impl_vasixd(character);
          tmp = listOf_0([254, (161 + tmp$ret$5 | 0) - 65377 | 0]);
        } else {
          tmp = null;
        }
      }
    }
    return tmp;
  }
  function keywordBoundary($this, text, start, keyword) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.none' call
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(keyword)) {
        var element = charSequenceGet(keyword, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (isLetter(element)) {
          tmp$ret$0 = false;
          break $l$block;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0)
      return true;
    var end = start + keyword.length | 0;
    var before = getOrNull(text, start - 1 | 0);
    var after = getOrNull(text, end);
    var tmp;
    var tmp_0;
    var tmp_1 = before;
    if ((tmp_1 == null ? null : new Char(tmp_1)) == null) {
      tmp_0 = null;
    } else {
      var tmp_2 = before;
      // Inline function 'kotlin.let' call
      var it = (tmp_2 == null ? null : new Char(tmp_2)).a1_1;
      tmp_0 = (!isLetter(it) && !(it === _Char___init__impl__6a9atx(36)));
    }
    var tmp1_elvis_lhs = tmp_0;
    if (tmp1_elvis_lhs == null ? true : tmp1_elvis_lhs) {
      var tmp_3;
      var tmp_4 = after;
      if ((tmp_4 == null ? null : new Char(tmp_4)) == null) {
        tmp_3 = null;
      } else {
        var tmp_5 = after;
        // Inline function 'kotlin.let' call
        var it_0 = (tmp_5 == null ? null : new Char(tmp_5)).a1_1;
        tmp_3 = (!isLetter(it_0) && !(it_0 === _Char___init__impl__6a9atx(36)));
      }
      var tmp3_elvis_lhs = tmp_3;
      tmp = tmp3_elvis_lhs == null ? true : tmp3_elvis_lhs;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function failure_1($this, line, column, message) {
    return new Failure_3(new Pc1350BasicTokenizeError(line, column, message));
  }
  function decodeFailure($this, offset, message) {
    return new Failure_4(new Pc1350BasicDetokenizeError(offset, message));
  }
  function rawByte_0($this, value) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = toString_0(value, 16).toUpperCase();
    return '\\x' + padStart(tmp$ret$0, 2, _Char___init__impl__6a9atx(48));
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.sh_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).q8 = function (a, b) {
    return this.sh_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.q8(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).g2 = function () {
    return this.sh_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_1).hashCode = function () {
    return hashCode(this.g2());
  };
  function Pc1350BasicTokenizer$KEYWORDS$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.g9_1.length;
    var tmp$ret$2 = a.g9_1.length;
    return compareValues(tmp, tmp$ret$2);
  }
  function Pc1350BasicTokenizer() {
    Pc1350BasicTokenizer_instance = this;
    var tmp = this;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$_0();
    var groups = listOf_0([to(145, 'LN LOG EXP SQR SIN COS TAN INT ABS SGN DEG DMS ASN ACS ATN'), to(160, 'RND AND OR NOT ASC VAL LEN PEEK CHR$ STR$ MID$ LEFT$ RIGHT$ INKEY$ PI MEM'), to(176, 'RUN NEW CONT PASS LIST LLIST CSAVE CLOAD MARGE _ _ OPEN CLOSE SAVE LOAD CONSOLE'), to(192, 'RANDOM DEGREE RADIAN GRAD BEEP WAIT GOTO TRON TROFF CLEAR USING DIM CALL POKE CLS CURSOR'), to(208, 'TO STEP THEN ON IF FOR LET REM END NEXT STOP READ DATA PAUSE PRINT INPUT'), to(224, 'GOSUB AREAD LPRINT RETURN RESTORE CHAIN GCURSOR GPRINT LINE POINT PSET PRESET BASIC TEXT OPEN$ _')]);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = groups.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var base = element.i9();
      var words = element.j9();
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s_0 = split(words, charArrayOf([_Char___init__impl__6a9atx(32)])).j();
      while (_iterator__ex2g4s_0.k()) {
        var item = _iterator__ex2g4s_0.l();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var index_0 = checkIndexOverflow(_unary__edvuaz);
        if (!(item === '_')) {
          this_0.i(to(item, base + index_0 | 0));
        }
      }
    }
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_1 = this_0.b4();
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_0 = Pc1350BasicTokenizer$KEYWORDS$lambda;
    var tmp$ret$9 = new sam$kotlin_Comparator$0_1(tmp_0);
    tmp.lh_1 = sortedWith(this_1, tmp$ret$9);
    this.mh_1 = Regex_init_$Create$('(\\d+)(?:\\s+|(?=:)|$)(.*)');
  }
  protoOf(Pc1350BasicTokenizer).bh = function (document) {
    return this.nh(document, this.lh_1);
  };
  protoOf(Pc1350BasicTokenizer).gg = function (bytes) {
    // Inline function 'kotlin.collections.associate' call
    var this_0 = this.lh_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var name = element.i9();
      var code = element.j9();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(code, name);
      destination.u3(pair.g9_1, pair.h9_1);
    }
    return this.ph(bytes, destination);
  };
  protoOf(Pc1350BasicTokenizer).th = function (document, keywords, allowKana, specialCodes) {
    var lines = mutableListOf([StringBuilder_init_$Create$()]);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = document.ch_1.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var element_0 = element.tg_1;
      if (equals(element_0, LineBreak_instance)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_1 = StringBuilder_init_$Create$();
        lines.i(element_1);
      } else {
        if (element_0 instanceof Character_0)
          last(lines).u6(element_0.wg_1);
        else {
          if (element_0 instanceof RawByte)
            return failure_1(Pc1350BasicTokenizer_getInstance(), element.ug_1, element.vg_1, 'Raw bytes are not supported by the S1 tokenizer');
          else {
            if (element_0 instanceof Special_0) {
              var tmp0_elvis_lhs = specialCodes.s1(element_0.xg_1);
              var tmp;
              if (tmp0_elvis_lhs == null) {
                return failure_1(Pc1350BasicTokenizer_getInstance(), element.ug_1, element.vg_1, 'Special symbol ' + element_0.xg_1.toString() + ' is not supported yet');
              } else {
                tmp = tmp0_elvis_lhs;
              }
              var code = tmp;
              last(lines).u6(numberToChar(57344 + code | 0));
            } else {
              noWhenBranchMatchedException();
            }
          }
        }
      }
    }
    var output = mutableListOf([255]);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = lines.j();
    while (_iterator__ex2g4s_0.k()) {
      var item = _iterator__ex2g4s_0.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp0 = checkIndexOverflow(_unary__edvuaz);
      $l$block: {
        // Inline function 'kotlin.text.trimStart' call
        var this_0 = item.toString();
        var text = toString(trimStart(isCharSequence(this_0) ? this_0 : THROW_CCE()));
        if (isBlank(text)) {
          break $l$block;
        }
        var tmp0_elvis_lhs_0 = Pc1350BasicTokenizer_getInstance().mh_1.y7(text);
        var tmp_0;
        if (tmp0_elvis_lhs_0 == null) {
          return failure_1(Pc1350BasicTokenizer_getInstance(), tmp0 + 1 | 0, 1, 'BASIC line must start with a line number');
        } else {
          tmp_0 = tmp0_elvis_lhs_0;
        }
        var match = tmp_0;
        var tmp1_elvis_lhs = toIntOrNull(match.n8().n(1));
        var tmp_1;
        if (tmp1_elvis_lhs == null) {
          return failure_1(Pc1350BasicTokenizer_getInstance(), tmp0 + 1 | 0, 1, 'Invalid BASIC line number');
        } else {
          tmp_1 = tmp1_elvis_lhs;
        }
        var lineNumber = tmp_1;
        if (!(1 <= lineNumber ? lineNumber <= 65279 : false))
          return failure_1(Pc1350BasicTokenizer_getInstance(), tmp0 + 1 | 0, 1, 'BASIC line number must be between 1 and 65279');
        var body = match.n8().n(2);
        if (startsWith(body, _Char___init__impl__6a9atx(58)))
          body = drop(body, 1);
        // Inline function 'kotlin.text.trimStart' call
        var this_1 = body;
        body = toString(trimStart(isCharSequence(this_1) ? this_1 : THROW_CCE()));
        var encoded = encodeBody(Pc1350BasicTokenizer_getInstance(), body, tmp0 + 1 | 0, keywords, allowKana, toSet(specialCodes.u1()));
        if (encoded instanceof Failure_2)
          return new Failure_3(encoded.rh_1);
        var bytes = (encoded instanceof Success_2 ? encoded : THROW_CCE()).qh_1;
        if ((bytes.m() + 1 | 0) > 255)
          return failure_1(Pc1350BasicTokenizer_getInstance(), tmp0 + 1 | 0, 1, 'Encoded S1 line is too long');
        // Inline function 'kotlin.collections.plusAssign' call
        var element_2 = lineNumber >>> 8 | 0;
        output.i(element_2);
        // Inline function 'kotlin.collections.plusAssign' call
        var element_3 = lineNumber & 255;
        output.i(element_3);
        // Inline function 'kotlin.collections.plusAssign' call
        var element_4 = bytes.m() + 1 | 0;
        output.i(element_4);
        // Inline function 'kotlin.collections.plusAssign' call
        addAll(output, bytes);
        // Inline function 'kotlin.collections.plusAssign' call
        output.i(13);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    output.i(255);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(output, 10));
    var _iterator__ex2g4s_1 = output.j();
    while (_iterator__ex2g4s_1.k()) {
      var item_0 = _iterator__ex2g4s_1.l();
      var tmp$ret$15 = toByte(item_0);
      destination.i(tmp$ret$15);
    }
    return new Success_3(toByteArray(destination));
  };
  protoOf(Pc1350BasicTokenizer).nh = function (document, keywords, allowKana, specialCodes, $super) {
    allowKana = allowKana === VOID ? true : allowKana;
    specialCodes = specialCodes === VOID ? BasicSymbolEncoding_getInstance().dg_1 : specialCodes;
    return $super === VOID ? this.th(document, keywords, allowKana, specialCodes) : $super.th.call(this, document, keywords, allowKana, specialCodes);
  };
  protoOf(Pc1350BasicTokenizer).uh = function (bytes, tokenNames, allowKana, specialNames) {
    if (bytes.length < 2 || !((first_0(bytes) & 255) === 255)) {
      return decodeFailure(this, 0, 'Missing S1 start marker');
    }
    // Inline function 'kotlin.collections.mutableListOf' call
    var lines = ArrayList_init_$Create$_0();
    var offset = 1;
    while (offset < get_lastIndex(bytes)) {
      if ((offset + 3 | 0) > get_lastIndex(bytes))
        return decodeFailure(this, offset, 'Truncated S1 line header');
      var lineNumber = (bytes[offset] & 255) << 8 | bytes[offset + 1 | 0] & 255;
      var length = bytes[offset + 2 | 0] & 255;
      if (length < 1 || ((offset + 3 | 0) + length | 0) > bytes.length) {
        return decodeFailure(this, offset + 2 | 0, 'Invalid S1 line length');
      }
      var end = (offset + 3 | 0) + length | 0;
      if (!((bytes[end - 1 | 0] & 255) === 13)) {
        return decodeFailure(this, end - 1 | 0, 'Missing S1 line terminator');
      }
      var body = StringBuilder_init_$Create$();
      var position = offset + 3 | 0;
      var quoted = false;
      var remark = false;
      var afterKeyword = false;
      while (position < (end - 1 | 0)) {
        var value = bytes[position] & 255;
        var keyword = !quoted && !remark ? tokenNames.s1(value) : null;
        if (!(keyword == null)) {
          var tmp;
          // Inline function 'kotlin.text.isNotEmpty' call
          if (charSequenceLength(body) > 0) {
            // Keep a keyword after a dollar-suffixed keyword or variable separate.
            tmp = isLetterOrDigit(last_0(body)) || last_0(body) === _Char___init__impl__6a9atx(36);
          } else {
            tmp = false;
          }
          if (tmp) {
            body.u6(_Char___init__impl__6a9atx(32));
          }
          body.t6(keyword);
          afterKeyword = true;
          if (keyword === 'REM') {
            if ((position + 1 | 0) >= (end - 1 | 0) || !((bytes[position + 1 | 0] & 255) === 32)) {
              body.u6(_Char___init__impl__6a9atx(32));
            }
            remark = true;
            afterKeyword = false;
          }
        } else {
          if (value === 34) {
            body.u6(_Char___init__impl__6a9atx(34));
            quoted = !quoted;
            afterKeyword = false;
          } else {
            if (32 <= value ? value <= 126 : false) {
              var character = numberToChar(value);
              if (afterKeyword && (isLetter(character) || character === _Char___init__impl__6a9atx(36))) {
                body.u6(_Char___init__impl__6a9atx(32));
              }
              body.u6(character === _Char___init__impl__6a9atx(92) ? _Char___init__impl__6a9atx(165) : character);
              afterKeyword = false;
            } else {
              var tmp_0;
              // Inline function 'kotlin.collections.contains' call
              // Inline function 'kotlin.collections.containsKey' call
              if ((isInterface(specialNames, KtMap) ? specialNames : THROW_CCE()).q1(value)) {
                var tmp_1;
                if (allowKana && value === 254 && (position + 1 | 0) < (end - 1 | 0)) {
                  var containsArg = bytes[position + 1 | 0] & 255;
                  tmp_1 = 161 <= containsArg ? containsArg <= 223 : false;
                } else {
                  tmp_1 = false;
                }
                tmp_0 = !tmp_1;
              } else {
                tmp_0 = false;
              }
              if (tmp_0) {
                body.t6(getValue(specialNames, value));
                afterKeyword = false;
              } else {
                if (allowKana && value === 254 && (position + 1 | 0) < (end - 1 | 0)) {
                  var kana = bytes[position + 1 | 0] & 255;
                  if (161 <= kana ? kana <= 223 : false) {
                    body.u6(numberToChar((65377 + kana | 0) - 161 | 0));
                    position = position + 1 | 0;
                  } else {
                    body.t6(rawByte_0(this, value));
                  }
                  afterKeyword = false;
                } else {
                  body.t6(rawByte_0(this, value));
                  afterKeyword = false;
                }
              }
            }
          }
        }
        position = position + 1 | 0;
      }
      // Inline function 'kotlin.text.trimEnd' call
      var this_0 = body.toString();
      // Inline function 'kotlin.collections.plusAssign' call
      var element = '' + lineNumber + ' ' + toString(trimEnd(isCharSequence(this_0) ? this_0 : THROW_CCE()));
      lines.i(element);
      offset = end;
    }
    if (!(offset === get_lastIndex(bytes)) || !((last_1(bytes) & 255) === 255)) {
      return decodeFailure(this, offset, 'Missing S1 end marker');
    }
    return new Success_4(joinToString(lines, '\n'));
  };
  protoOf(Pc1350BasicTokenizer).ph = function (bytes, tokenNames, allowKana, specialNames, $super) {
    allowKana = allowKana === VOID ? true : allowKana;
    specialNames = specialNames === VOID ? BasicSymbolEncoding_getInstance().oh(BasicSymbolEncoding_getInstance().dg_1) : specialNames;
    return $super === VOID ? this.uh(bytes, tokenNames, allowKana, specialNames) : $super.uh.call(this, bytes, tokenNames, allowKana, specialNames);
  };
  var Pc1350BasicTokenizer_instance;
  function Pc1350BasicTokenizer_getInstance() {
    if (Pc1350BasicTokenizer_instance == null)
      new Pc1350BasicTokenizer();
    return Pc1350BasicTokenizer_instance;
  }
  function Success_3(bytes) {
    this.vh_1 = bytes;
  }
  protoOf(Success_3).toString = function () {
    return 'Success(bytes=' + toString(this.vh_1) + ')';
  };
  protoOf(Success_3).hashCode = function () {
    return hashCode(this.vh_1);
  };
  protoOf(Success_3).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_3))
      return false;
    if (!equals(this.vh_1, other.vh_1))
      return false;
    return true;
  };
  function Failure_3(error) {
    this.wh_1 = error;
  }
  protoOf(Failure_3).toString = function () {
    return 'Failure(error=' + this.wh_1.toString() + ')';
  };
  protoOf(Failure_3).hashCode = function () {
    return this.wh_1.hashCode();
  };
  protoOf(Failure_3).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_3))
      return false;
    if (!this.wh_1.equals(other.wh_1))
      return false;
    return true;
  };
  function Pc1350BasicTokenizeError(line, column, message) {
    this.xh_1 = line;
    this.yh_1 = column;
    this.zh_1 = message;
  }
  protoOf(Pc1350BasicTokenizeError).toString = function () {
    return 'Pc1350BasicTokenizeError(line=' + this.xh_1 + ', column=' + this.yh_1 + ', message=' + this.zh_1 + ')';
  };
  protoOf(Pc1350BasicTokenizeError).hashCode = function () {
    var result = this.xh_1;
    result = imul(result, 31) + this.yh_1 | 0;
    result = imul(result, 31) + getStringHashCode(this.zh_1) | 0;
    return result;
  };
  protoOf(Pc1350BasicTokenizeError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pc1350BasicTokenizeError))
      return false;
    if (!(this.xh_1 === other.xh_1))
      return false;
    if (!(this.yh_1 === other.yh_1))
      return false;
    if (!(this.zh_1 === other.zh_1))
      return false;
    return true;
  };
  function Success_4(source) {
    this.ai_1 = source;
  }
  protoOf(Success_4).toString = function () {
    return 'Success(source=' + this.ai_1 + ')';
  };
  protoOf(Success_4).hashCode = function () {
    return getStringHashCode(this.ai_1);
  };
  protoOf(Success_4).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_4))
      return false;
    if (!(this.ai_1 === other.ai_1))
      return false;
    return true;
  };
  function Failure_4(error) {
    this.bi_1 = error;
  }
  protoOf(Failure_4).toString = function () {
    return 'Failure(error=' + this.bi_1.toString() + ')';
  };
  protoOf(Failure_4).hashCode = function () {
    return this.bi_1.hashCode();
  };
  protoOf(Failure_4).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_4))
      return false;
    if (!this.bi_1.equals(other.bi_1))
      return false;
    return true;
  };
  function Pc1350BasicDetokenizeError(offset, message) {
    this.ci_1 = offset;
    this.di_1 = message;
  }
  protoOf(Pc1350BasicDetokenizeError).toString = function () {
    return 'Pc1350BasicDetokenizeError(offset=' + this.ci_1 + ', message=' + this.di_1 + ')';
  };
  protoOf(Pc1350BasicDetokenizeError).hashCode = function () {
    var result = this.ci_1;
    result = imul(result, 31) + getStringHashCode(this.di_1) | 0;
    return result;
  };
  protoOf(Pc1350BasicDetokenizeError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pc1350BasicDetokenizeError))
      return false;
    if (!(this.ci_1 === other.ci_1))
      return false;
    if (!(this.di_1 === other.di_1))
      return false;
    return true;
  };
  function Pc1350RomDefinition() {
    Pc1350RomDefinition_instance = this;
    this.qd_1 = new MachineId('pc-1350');
    this.rd_1 = new RomComponentId('internal');
    this.sd_1 = new RomComponentId('external');
    this.td_1 = 8192;
    this.ud_1 = 32768;
    this.vd_1 = 65536;
    this.wd_1 = 0;
    this.xd_1 = 32768;
  }
  var Pc1350RomDefinition_instance;
  function Pc1350RomDefinition_getInstance() {
    if (Pc1350RomDefinition_instance == null)
      new Pc1350RomDefinition();
    return Pc1350RomDefinition_instance;
  }
  function Success_5(bytes) {
    this.ei_1 = bytes;
  }
  protoOf(Success_5).toString = function () {
    return 'Success(bytes=' + toString(this.ei_1) + ')';
  };
  protoOf(Success_5).hashCode = function () {
    return hashCode(this.ei_1);
  };
  protoOf(Success_5).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_5))
      return false;
    if (!equals(this.ei_1, other.ei_1))
      return false;
    return true;
  };
  function Failure_5(error) {
    this.fi_1 = error;
  }
  protoOf(Failure_5).toString = function () {
    return 'Failure(error=' + this.fi_1.toString() + ')';
  };
  protoOf(Failure_5).hashCode = function () {
    return this.fi_1.hashCode();
  };
  protoOf(Failure_5).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_5))
      return false;
    if (!this.fi_1.equals(other.fi_1))
      return false;
    return true;
  };
  function encodeBody_0($this, elements, line, keywords) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(elements, 10));
    var _iterator__ex2g4s = elements.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp = item.g9_1;
      var tmp0_safe_receiver = tmp instanceof Character_0 ? tmp : null;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.wg_1;
      var tmp_0;
      var tmp_1 = tmp1_elvis_lhs;
      if ((tmp_1 == null ? null : new Char(tmp_1)) == null) {
        tmp_0 = _Char___init__impl__6a9atx(0);
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      var tmp$ret$2 = new Char(tmp_0);
      destination.i(tmp$ret$2);
    }
    var chars = joinToString(destination, '');
    // Inline function 'kotlin.collections.mutableListOf' call
    var output = ArrayList_init_$Create$_0();
    var i = 0;
    var quoted = false;
    var remark = false;
    var lineReference = 0;
    var onPending = false;
    $l$loop_2: while (i < elements.m()) {
      var _destruct__k2r9zo = elements.n(i);
      var element = _destruct__k2r9zo.i9();
      var column = _destruct__k2r9zo.j9();
      var tmp0_safe_receiver_0 = element instanceof Character_0 ? element : null;
      var char = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.wg_1;
      var tmp_2;
      if (!quoted && !remark) {
        var tmp_3;
        var tmp_4 = char;
        if ((tmp_4 == null ? null : new Char(tmp_4)) == null) {
          tmp_3 = null;
        } else {
          tmp_3 = isWhitespace(char);
        }
        tmp_2 = tmp_3 === true;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        i = i + 1 | 0;
        continue $l$loop_2;
      }
      if (!quoted && !remark) {
        var tmp$ret$4;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_0 = keywords.j();
          while (_iterator__ex2g4s_0.k()) {
            var element_0 = _iterator__ex2g4s_0.l();
            var word = element_0.i9();
            if (regionMatches(chars, i, word, 0, word.length, true) && boundary(Pc1360BasicCodec_getInstance(), chars, i, word)) {
              tmp$ret$4 = element_0;
              break $l$block;
            }
          }
          tmp$ret$4 = null;
        }
        var keyword = tmp$ret$4;
        if (!(keyword == null)) {
          // Inline function 'kotlin.collections.plusAssign' call
          output.i(254);
          // Inline function 'kotlin.collections.plusAssign' call
          var element_1 = keyword.h9_1;
          output.i(element_1);
          remark = keyword.g9_1 === 'REM';
          var tmp_5;
          switch (keyword.g9_1) {
            case 'ON':
              onPending = true;
              tmp_5 = 0;
              break;
            case 'GOTO':
            case 'GOSUB':
              // Inline function 'kotlin.also' call

              var this_0 = onPending ? 2 : 1;
              onPending = false;
              tmp_5 = this_0;
              break;
            case 'THEN':
              tmp_5 = 1;
              break;
            default:
              tmp_5 = 0;
              break;
          }
          lineReference = tmp_5;
          i = i + keyword.g9_1.length | 0;
          var tmp_6;
          if (remark) {
            var tmp3_safe_receiver = getOrNull(chars, i);
            var tmp_7;
            var tmp_8 = tmp3_safe_receiver;
            if ((tmp_8 == null ? null : new Char(tmp_8)) == null) {
              tmp_7 = null;
            } else {
              var tmp_9 = tmp3_safe_receiver;
              // Inline function 'kotlin.let' call
              var it = (tmp_9 == null ? null : new Char(tmp_9)).a1_1;
              tmp_7 = it === _Char___init__impl__6a9atx(32) || it === _Char___init__impl__6a9atx(9);
            }
            tmp_6 = tmp_7 === true;
          } else {
            tmp_6 = false;
          }
          if (tmp_6) {
            i = i + 1 | 0;
          }
          continue $l$loop_2;
        }
        var tmp_10;
        var tmp_11;
        if (!(lineReference === 0)) {
          var tmp_12 = char;
          tmp_11 = !((tmp_12 == null ? null : new Char(tmp_12)) == null);
        } else {
          tmp_11 = false;
        }
        if (tmp_11) {
          tmp_10 = _Char___init__impl__6a9atx(48) <= char ? char <= _Char___init__impl__6a9atx(57) : false;
        } else {
          tmp_10 = false;
        }
        if (tmp_10) {
          var end = i;
          $l$loop_1: while (true) {
            var tmp_13;
            if (end < elements.m()) {
              var tmp_14 = elements.n(end).g9_1;
              var tmp4_safe_receiver = tmp_14 instanceof Character_0 ? tmp_14 : null;
              var tmp5_safe_receiver = tmp4_safe_receiver == null ? null : tmp4_safe_receiver.wg_1;
              var tmp_15;
              var tmp_16 = tmp5_safe_receiver;
              if ((tmp_16 == null ? null : new Char(tmp_16)) == null) {
                tmp_15 = null;
              } else {
                tmp_15 = isDigit(tmp5_safe_receiver);
              }
              tmp_13 = tmp_15 === true;
            } else {
              tmp_13 = false;
            }
            if (!tmp_13) {
              break $l$loop_1;
            }
            end = end + 1 | 0;
          }
          var tmp6_safe_receiver = toIntOrNull(substring(chars, i, end));
          var tmp_17;
          if (tmp6_safe_receiver == null) {
            tmp_17 = null;
          } else {
            // Inline function 'kotlin.takeIf' call
            var tmp_18;
            if (0 <= tmp6_safe_receiver ? tmp6_safe_receiver <= 65535 : false) {
              tmp_18 = tmp6_safe_receiver;
            } else {
              tmp_18 = null;
            }
            tmp_17 = tmp_18;
          }
          var tmp7_elvis_lhs = tmp_17;
          var tmp_19;
          if (tmp7_elvis_lhs == null) {
            return new Failure_5(new Pc1360BasicTokenizeError(line, column, 'S2 line reference must be between 0 and 65535'));
          } else {
            tmp_19 = tmp7_elvis_lhs;
          }
          var number = tmp_19;
          // Inline function 'kotlin.collections.plusAssign' call
          output.i(31);
          // Inline function 'kotlin.collections.plusAssign' call
          var element_2 = number >>> 8 | 0;
          output.i(element_2);
          // Inline function 'kotlin.collections.plusAssign' call
          var element_3 = number & 255;
          output.i(element_3);
          if (lineReference === 1)
            lineReference = 0;
          i = end;
          continue $l$loop_2;
        }
      }
      var tmp_20;
      if (!quoted && !remark && !(lineReference === 0)) {
        var tmp_21;
        if (lineReference === 2) {
          var tmp_22 = char;
          tmp_21 = equals(tmp_22 == null ? null : new Char(tmp_22), new Char(_Char___init__impl__6a9atx(44)));
        } else {
          tmp_21 = false;
        }
        tmp_20 = !tmp_21;
      } else {
        tmp_20 = false;
      }
      if (tmp_20)
        lineReference = 0;
      var tmp_23;
      if (!quoted && !remark) {
        var tmp_24 = char;
        tmp_23 = equals(tmp_24 == null ? null : new Char(tmp_24), new Char(_Char___init__impl__6a9atx(58)));
      } else {
        tmp_23 = false;
      }
      if (tmp_23)
        onPending = false;
      if (element instanceof Character_0) {
        if (element.wg_1 === _Char___init__impl__6a9atx(34)) {
          // Inline function 'kotlin.collections.plusAssign' call
          output.i(34);
          if (!remark)
            quoted = !quoted;
        } else {
          // Inline function 'kotlin.code' call
          var this_1 = element.wg_1;
          var containsArg = Char__toInt_impl_vasixd(this_1);
          if (32 <= containsArg ? containsArg <= 126 : false) {
            // Inline function 'kotlin.code' call
            var this_2 = element.wg_1;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_4 = Char__toInt_impl_vasixd(this_2);
            output.i(element_4);
          } else {
            // Inline function 'kotlin.code' call
            var this_3 = element.wg_1;
            var containsArg_0 = Char__toInt_impl_vasixd(this_3);
            if (65377 <= containsArg_0 ? containsArg_0 <= 65439 : false) {
              // Inline function 'kotlin.code' call
              var this_4 = element.wg_1;
              // Inline function 'kotlin.collections.plusAssign' call
              var element_5 = (161 + Char__toInt_impl_vasixd(this_4) | 0) - 65377 | 0;
              output.i(element_5);
            } else {
              var tmp9_elvis_lhs = S2JapaneseText_getInstance().li(element.wg_1);
              var tmp_25;
              if (tmp9_elvis_lhs == null) {
                return new Failure_5(new Pc1360BasicTokenizeError(line, column, "Character '" + toString_1(element.wg_1) + "' is not representable in S2 CP932 text"));
              } else {
                tmp_25 = tmp9_elvis_lhs;
              }
              var pair = tmp_25;
              // Inline function 'kotlin.collections.plusAssign' call
              var element_6 = pair >>> 8 | 0;
              output.i(element_6);
              // Inline function 'kotlin.collections.plusAssign' call
              var element_7 = pair & 255;
              output.i(element_7);
            }
          }
        }
      } else {
        if (element instanceof RawByte) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_8 = element.zg_1;
          output.i(element_8);
        } else {
          if (element instanceof Special_0) {
            var tmp10_elvis_lhs = $this.gi_1.s1(element.xg_1);
            var tmp_26;
            if (tmp10_elvis_lhs == null) {
              return new Failure_5(new Pc1360BasicTokenizeError(line, column, 'Special symbol ' + element.xg_1.toString() + ' is not supported'));
            } else {
              tmp_26 = tmp10_elvis_lhs;
            }
            var code = tmp_26;
            // Inline function 'kotlin.collections.plusAssign' call
            output.i(code);
          } else {
            if (!equals(element, LineBreak_instance)) {
              noWhenBranchMatchedException();
            }
          }
        }
      }
      i = i + 1 | 0;
    }
    if (quoted) {
      var tmp11_safe_receiver = lastOrNull(elements);
      var tmp12_elvis_lhs = tmp11_safe_receiver == null ? null : tmp11_safe_receiver.h9_1;
      return new Failure_5(new Pc1360BasicTokenizeError(line, tmp12_elvis_lhs == null ? 1 : tmp12_elvis_lhs, 'Unterminated string'));
    }
    return new Success_5(output);
  }
  function boundary($this, text, start, keyword) {
    var before = getOrNull(text, start - 1 | 0);
    var after = getOrNull(text, start + keyword.length | 0);
    if (setOf(['GOTO', 'GOSUB', 'IF', 'FOR', 'TO', 'STEP', 'THEN', 'ON', 'LET', 'REM', 'PRINT', 'INPUT', 'READ', 'DATA', 'NEXT', 'STOP', 'RETURN', 'RESTORE', 'PAUSE', 'WAIT', 'DIM', 'CALL', 'POKE', 'CLEAR', 'RANDOM', 'TRON', 'TROFF', 'RUN', 'NEW', 'CONT', 'PASS', 'LIST', 'LLIST', 'CSAVE', 'CLOAD', 'AREAD', 'LPRINT']).m1(keyword))
      return true;
    var tmp;
    var tmp_0;
    var tmp_1 = before;
    if ((tmp_1 == null ? null : new Char(tmp_1)) == null) {
      tmp_0 = true;
    } else {
      var tmp_2;
      if (!isLetterOrDigit(before)) {
        var tmp_3 = before;
        tmp_2 = !equals(tmp_3 == null ? null : new Char(tmp_3), new Char(_Char___init__impl__6a9atx(36)));
      } else {
        tmp_2 = false;
      }
      tmp_0 = tmp_2;
    }
    if (tmp_0) {
      var tmp_4;
      var tmp_5 = after;
      if ((tmp_5 == null ? null : new Char(tmp_5)) == null) {
        tmp_4 = true;
      } else {
        var tmp_6;
        if (!isLetterOrDigit(after)) {
          var tmp_7 = after;
          tmp_6 = !equals(tmp_7 == null ? null : new Char(tmp_7), new Char(_Char___init__impl__6a9atx(36)));
        } else {
          tmp_6 = false;
        }
        tmp_4 = tmp_6;
      }
      tmp = tmp_4;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function failure_2($this, l, c, m) {
    return new Failure_6(new Pc1360BasicTokenizeError(l, c, m));
  }
  function decodeFailure_0($this, o, m) {
    return new Failure_7(new Pc1360BasicDetokenizeError(o, m));
  }
  function sam$kotlin_Comparator$0_2(function_0) {
    this.mi_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_2).q8 = function (a, b) {
    return this.mi_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).compare = function (a, b) {
    return this.q8(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_2).g2 = function () {
    return this.mi_1;
  };
  protoOf(sam$kotlin_Comparator$0_2).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_2).hashCode = function () {
    return hashCode(this.g2());
  };
  function Pc1360BasicCodec$tokenize$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.g9_1.length;
    var tmp$ret$2 = a.g9_1.length;
    return compareValues(tmp, tmp$ret$2);
  }
  function Pc1360BasicCodec$tokenize$lambda_0(it) {
    var tmp = it.g9_1;
    return toString_1((tmp instanceof Character_0 ? tmp : THROW_CCE()).wg_1);
  }
  function Pc1360BasicCodec() {
    Pc1360BasicCodec_instance = this;
    this.gi_1 = BasicSymbolEncoding_getInstance().dg_1;
    this.hi_1 = BasicSymbolEncoding_getInstance().oh(this.gi_1);
    this.ii_1 = mapOf([to(16, 'RUN'), to(17, 'NEW'), to(18, 'CONT'), to(19, 'PASS'), to(20, 'LIST'), to(21, 'LLIST'), to(22, 'CLOAD'), to(23, 'MERGE'), to(24, 'LOAD'), to(25, 'RENUM'), to(26, 'AUTO'), to(27, 'DELETE'), to(28, 'FILES'), to(29, 'INIT'), to(30, 'CONVERT'), to(32, 'CSAVE'), to(33, 'OPEN'), to(34, 'CLOSE'), to(35, 'SAVE'), to(36, 'CONSOLE'), to(37, 'RANDOM'), to(38, 'DEGREE'), to(39, 'RADIAN'), to(40, 'GRAD'), to(41, 'BEEP'), to(42, 'WAIT'), to(43, 'GOTO'), to(44, 'TRON'), to(45, 'TROFF'), to(46, 'CLEAR'), to(47, 'USING'), to(48, 'DIM'), to(49, 'CALL'), to(50, 'POKE'), to(51, 'GPRINT'), to(52, 'PSET'), to(53, 'PRESET'), to(54, 'BASIC'), to(55, 'TEXT'), to(56, 'WIDTH'), to(58, 'ERASE'), to(59, 'LFILES'), to(60, 'KILL'), to(61, 'COPY'), to(62, 'NAME'), to(63, 'SET'), to(64, 'LTEXT'), to(65, 'GRAPH'), to(66, 'LF'), to(67, 'CSIZE'), to(68, 'COLOR'), to(70, 'DEFDBL'), to(71, 'DEFSNG'), to(80, 'CLS'), to(81, 'CURSOR'), to(82, 'TO'), to(83, 'STEP'), to(84, 'THEN'), to(85, 'ON'), to(86, 'IF'), to(87, 'FOR'), to(88, 'LET'), to(89, 'REM'), to(90, 'END'), to(91, 'NEXT'), to(92, 'STOP'), to(93, 'READ'), to(94, 'DATA'), to(95, 'PAUSE'), to(96, 'PRINT'), to(97, 'INPUT'), to(98, 'GOSUB'), to(99, 'AREAD'), to(100, 'LPRINT'), to(101, 'RETURN'), to(102, 'RESTORE'), to(103, 'CHAIN'), to(104, 'GCURSOR'), to(105, 'LINE'), to(106, 'LLINE'), to(107, 'RLINE'), to(108, 'GLCURSOR'), to(109, 'SORGN'), to(110, 'CROTATE'), to(111, 'CIRCLE'), to(112, 'PAINT'), to(113, 'OUTPUT'), to(114, 'APPEND'), to(115, 'AS'), to(116, 'ARUN'), to(117, 'AUTOGOTO'), to(120, 'ERROR'), to(128, 'MDF'), to(129, 'REC'), to(130, 'POL'), to(131, 'ROT'), to(132, 'DECI'), to(133, 'HEX'), to(134, 'TEN'), to(135, 'RCP'), to(136, 'SQU'), to(137, 'CUR'), to(138, 'HSN'), to(139, 'HCS'), to(140, 'HTN'), to(141, 'AHS'), to(142, 'AHC'), to(143, 'AHT'), to(144, 'FACT'), to(145, 'LN'), to(146, 'LOG'), to(147, 'EXP'), to(148, 'SQR'), to(149, 'SIN'), to(150, 'COS'), to(151, 'TAN'), to(152, 'INT'), to(153, 'ABS'), to(154, 'SGN'), to(155, 'DEG'), to(156, 'DMS'), to(157, 'ASN'), to(158, 'ACS'), to(159, 'ATN'), to(160, 'RND'), to(161, 'AND'), to(162, 'OR'), to(163, 'NOT'), to(164, 'PEEK'), to(165, 'XOR'), to(173, 'POINT'), to(174, 'PI'), to(175, 'MEM'), to(176, 'EOF'), to(177, 'DSKF'), to(178, 'LOF'), to(179, 'LOC'), to(182, 'NCR'), to(183, 'NRR'), to(192, 'ERN'), to(193, 'ERL'), to(208, 'ASC'), to(209, 'VAL'), to(210, 'LEN'), to(212, 'KLEN'), to(224, 'AKCNV$'), to(225, 'KACNV$'), to(226, 'JIS$'), to(232, 'OPEN$'), to(233, 'INKEY$'), to(234, 'MID$'), to(235, 'LEFT$'), to(236, 'RIGHT$'), to(237, 'KMID$'), to(238, 'KLEFT$'), to(239, 'KRIGHT$'), to(240, 'CHR$'), to(241, 'STR$'), to(242, 'HEX$')]);
  }
  protoOf(Pc1360BasicCodec).ni = function (document, tokenNames) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tmp$ret$0 = ArrayList_init_$Create$_0();
    var lines = mutableListOf([tmp$ret$0]);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = document.ch_1.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      if (equals(element.tg_1, LineBreak_instance)) {
        // Inline function 'kotlin.collections.mutableListOf' call
        var tmp$ret$3 = ArrayList_init_$Create$_0();
        lines.i(tmp$ret$3);
      } else {
        var tmp0 = last(lines);
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = to(element.tg_1, element.vg_1);
        tmp0.i(element_0);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(tokenNames.m());
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = tokenNames.v1().j();
    while (_iterator__ex2g4s_0.k()) {
      var item = _iterator__ex2g4s_0.l();
      // Inline function 'kotlin.collections.component1' call
      var code = item.o1();
      // Inline function 'kotlin.collections.component2' call
      var name = item.p1();
      var tmp$ret$8 = to(name, code);
      destination.i(tmp$ret$8);
    }
    // Inline function 'kotlin.collections.sortedByDescending' call
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = Pc1360BasicCodec$tokenize$lambda;
    var tmp$ret$12 = new sam$kotlin_Comparator$0_2(tmp);
    var keywords = sortedWith(destination, tmp$ret$12);
    var output = mutableListOf([255]);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_1 = lines.j();
    while (_iterator__ex2g4s_1.k()) {
      var item_0 = _iterator__ex2g4s_1.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp0_0 = checkIndexOverflow(_unary__edvuaz);
      $l$block: {
        if (item_0.p()) {
          break $l$block;
        }
        var position = 0;
        $l$loop: while (true) {
          var tmp_0;
          if (position < item_0.m()) {
            var tmp_1 = item_0.n(position).g9_1;
            var tmp0_safe_receiver = tmp_1 instanceof Character_0 ? tmp_1 : null;
            var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.wg_1;
            var tmp_2;
            var tmp_3 = tmp1_safe_receiver;
            if ((tmp_3 == null ? null : new Char(tmp_3)) == null) {
              tmp_2 = null;
            } else {
              tmp_2 = isWhitespace(tmp1_safe_receiver);
            }
            tmp_0 = tmp_2 === true;
          } else {
            tmp_0 = false;
          }
          if (!tmp_0) {
            break $l$loop;
          }
          position = position + 1 | 0;
        }
        var numberStart = position;
        $l$loop_0: while (true) {
          var tmp_4;
          if (position < item_0.m()) {
            var tmp_5 = item_0.n(position).g9_1;
            var tmp2_safe_receiver = tmp_5 instanceof Character_0 ? tmp_5 : null;
            var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.wg_1;
            var tmp_6;
            var tmp_7 = tmp3_safe_receiver;
            if ((tmp_7 == null ? null : new Char(tmp_7)) == null) {
              tmp_6 = null;
            } else {
              tmp_6 = isDigit(tmp3_safe_receiver);
            }
            tmp_4 = tmp_6 === true;
          } else {
            tmp_4 = false;
          }
          if (!tmp_4) {
            break $l$loop_0;
          }
          position = position + 1 | 0;
        }
        if (position === numberStart)
          return failure_2(Pc1360BasicCodec_getInstance(), tmp0_0 + 1 | 0, 1, 'BASIC line must start with a line number');
        var tmp_8 = item_0.l3(numberStart, position);
        var tmp4_elvis_lhs = toIntOrNull(joinToString(tmp_8, '', VOID, VOID, VOID, VOID, Pc1360BasicCodec$tokenize$lambda_0));
        var tmp_9;
        if (tmp4_elvis_lhs == null) {
          return failure_2(Pc1360BasicCodec_getInstance(), tmp0_0 + 1 | 0, 1, 'Invalid BASIC line number');
        } else {
          tmp_9 = tmp4_elvis_lhs;
        }
        var lineNumber = tmp_9;
        if (!(1 <= lineNumber ? lineNumber <= 65279 : false))
          return failure_2(Pc1360BasicCodec_getInstance(), tmp0_0 + 1 | 0, 1, 'BASIC line number must be between 1 and 65279');
        $l$loop_1: while (true) {
          var tmp_10;
          if (position < item_0.m()) {
            var tmp_11 = item_0.n(position).g9_1;
            var tmp5_safe_receiver = tmp_11 instanceof Character_0 ? tmp_11 : null;
            var tmp6_safe_receiver = tmp5_safe_receiver == null ? null : tmp5_safe_receiver.wg_1;
            var tmp_12;
            var tmp_13 = tmp6_safe_receiver;
            if ((tmp_13 == null ? null : new Char(tmp_13)) == null) {
              tmp_12 = null;
            } else {
              var tmp_14 = tmp6_safe_receiver;
              // Inline function 'kotlin.let' call
              var it = (tmp_14 == null ? null : new Char(tmp_14)).a1_1;
              tmp_12 = it === _Char___init__impl__6a9atx(58) || isWhitespace(it);
            }
            tmp_10 = tmp_12 === true;
          } else {
            tmp_10 = false;
          }
          if (!tmp_10) {
            break $l$loop_1;
          }
          position = position + 1 | 0;
        }
        var bodyElements = drop_0(item_0, position);
        var encoded = encodeBody_0(Pc1360BasicCodec_getInstance(), bodyElements, tmp0_0 + 1 | 0, keywords);
        if (encoded instanceof Failure_5)
          return new Failure_6(encoded.fi_1);
        var bytes = (encoded instanceof Success_5 ? encoded : THROW_CCE()).ei_1;
        if ((bytes.m() + 1 | 0) > 255)
          return failure_2(Pc1360BasicCodec_getInstance(), tmp0_0 + 1 | 0, 1, 'Encoded S2 line is too long');
        // Inline function 'kotlin.collections.plusAssign' call
        var element_1 = lineNumber >>> 8 | 0;
        output.i(element_1);
        // Inline function 'kotlin.collections.plusAssign' call
        var element_2 = lineNumber & 255;
        output.i(element_2);
        // Inline function 'kotlin.collections.plusAssign' call
        var element_3 = bytes.m() + 1 | 0;
        output.i(element_3);
        // Inline function 'kotlin.collections.plusAssign' call
        addAll(output, bytes);
        // Inline function 'kotlin.collections.plusAssign' call
        output.i(13);
      }
    }
    // Inline function 'kotlin.collections.plusAssign' call
    output.i(255);
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$(collectionSizeOrDefault(output, 10));
    var _iterator__ex2g4s_2 = output.j();
    while (_iterator__ex2g4s_2.k()) {
      var item_1 = _iterator__ex2g4s_2.l();
      var tmp$ret$25 = toByte(item_1);
      destination_0.i(tmp$ret$25);
    }
    return new Success_6(toByteArray(destination_0));
  };
  protoOf(Pc1360BasicCodec).oi = function (document, tokenNames, $super) {
    tokenNames = tokenNames === VOID ? this.ii_1 : tokenNames;
    return $super === VOID ? this.ni(document, tokenNames) : $super.ni.call(this, document, tokenNames);
  };
  protoOf(Pc1360BasicCodec).pi = function (bytes, tokenNames) {
    if (bytes.length < 2 || !((first_0(bytes) & 255) === 255))
      return decodeFailure_0(this, 0, 'Missing S2 start marker');
    // Inline function 'kotlin.collections.mutableListOf' call
    var lines = ArrayList_init_$Create$_0();
    var offset = 1;
    while (offset < get_lastIndex(bytes)) {
      if ((offset + 3 | 0) > get_lastIndex(bytes))
        return decodeFailure_0(this, offset, 'Truncated S2 line header');
      var number = (bytes[offset] & 255) << 8 | bytes[offset + 1 | 0] & 255;
      var length = bytes[offset + 2 | 0] & 255;
      if (length < 1 || ((offset + 3 | 0) + length | 0) > bytes.length)
        return decodeFailure_0(this, offset + 2 | 0, 'Invalid S2 line length');
      var end = (offset + 3 | 0) + length | 0;
      if (!((bytes[end - 1 | 0] & 255) === 13))
        return decodeFailure_0(this, end - 1 | 0, 'Missing S2 line terminator');
      var body = StringBuilder_init_$Create$();
      var p = offset + 3 | 0;
      var quoted = false;
      var remark = false;
      $l$loop_1: while (p < (end - 1 | 0)) {
        var value = bytes[p] & 255;
        if (!quoted && !remark && value === 254 && (p + 1 | 0) >= (end - 1 | 0))
          return decodeFailure_0(this, p, 'Truncated S2 token');
        if (!quoted && !remark && value === 31 && (p + 2 | 0) >= (end - 1 | 0))
          return decodeFailure_0(this, p, 'Truncated S2 line reference');
        var japanese = (p + 1 | 0) < (end - 1 | 0) ? S2JapaneseText_getInstance().qi(value, bytes[p + 1 | 0] & 255) : null;
        if (!quoted && !remark && value === 254 && (p + 1 | 0) < (end - 1 | 0)) {
          var tmp0_elvis_lhs = tokenNames.s1(bytes[p + 1 | 0] & 255);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            return decodeFailure_0(this, p, 'Unknown S2 token');
          } else {
            tmp = tmp0_elvis_lhs;
          }
          var keyword = tmp;
          var tmp_0;
          // Inline function 'kotlin.text.isNotEmpty' call
          if (charSequenceLength(body) > 0) {
            tmp_0 = isLetterOrDigit(last_0(body));
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            body.u6(_Char___init__impl__6a9atx(32));
          }
          body.t6(keyword);
          var tmp_1;
          if (!(keyword === 'REM') && (p + 2 | 0) < (end - 1 | 0)) {
            // Inline function 'kotlin.let' call
            var it = numberToChar(bytes[p + 2 | 0] & 255);
            tmp_1 = isLetterOrDigit(it) || it === _Char___init__impl__6a9atx(36);
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            body.u6(_Char___init__impl__6a9atx(32));
          }
          if (keyword === 'REM') {
            body.u6(_Char___init__impl__6a9atx(32));
            remark = true;
          }
          p = p + 2 | 0;
          continue $l$loop_1;
        } else {
          if (!quoted && !remark && value === 31 && (p + 2 | 0) < (end - 1 | 0)) {
            var tmp_2;
            // Inline function 'kotlin.text.isNotEmpty' call
            if (charSequenceLength(body) > 0) {
              tmp_2 = !(last_0(body) === _Char___init__impl__6a9atx(32));
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              body.u6(_Char___init__impl__6a9atx(32));
            }
            body.m7((bytes[p + 1 | 0] & 255) << 8 | bytes[p + 2 | 0] & 255);
            p = p + 3 | 0;
            continue $l$loop_1;
          } else {
            var tmp_3;
            var tmp_4 = japanese;
            if (!((tmp_4 == null ? null : new Char(tmp_4)) == null)) {
              tmp_3 = !setOf([249, 250, 251, 252]).m1(value);
            } else {
              tmp_3 = false;
            }
            if (tmp_3) {
              if (setOf([new Char(_Char___init__impl__6a9atx(960)), new Char(_Char___init__impl__6a9atx(8730)), new Char(_Char___init__impl__6a9atx(165)), new Char(_Char___init__impl__6a9atx(65509))]).m1(new Char(japanese))) {
                // Inline function 'kotlin.text.uppercase' call
                // Inline function 'kotlin.js.asDynamic' call
                var tmp$ret$5 = toString_0(value, 16).toUpperCase();
                body.t6('\\x' + padStart(tmp$ret$5, 2, _Char___init__impl__6a9atx(48)));
                // Inline function 'kotlin.text.uppercase' call
                // Inline function 'kotlin.js.asDynamic' call
                var tmp$ret$7 = toString_0(bytes[p + 1 | 0] & 255, 16).toUpperCase();
                body.t6('\\x' + padStart(tmp$ret$7, 2, _Char___init__impl__6a9atx(48)));
              } else
                body.u6(japanese);
              p = p + 2 | 0;
              continue $l$loop_1;
            } else {
              if (value === 34) {
                body.u6(_Char___init__impl__6a9atx(34));
                if (!remark)
                  quoted = !quoted;
              } else {
                if (32 <= value ? value <= 126 : false)
                  body.u6(value === 92 ? _Char___init__impl__6a9atx(165) : numberToChar(value));
                else {
                  if (161 <= value ? value <= 223 : false)
                    body.u6(numberToChar((65377 + value | 0) - 161 | 0));
                  else {
                    // Inline function 'kotlin.collections.contains' call
                    // Inline function 'kotlin.collections.containsKey' call
                    var this_0 = this.hi_1;
                    if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).q1(value))
                      body.t6(getValue(this.hi_1, value));
                    else {
                      // Inline function 'kotlin.text.uppercase' call
                      // Inline function 'kotlin.js.asDynamic' call
                      var tmp$ret$11 = toString_0(value, 16).toUpperCase();
                      body.t6('\\x' + padStart(tmp$ret$11, 2, _Char___init__impl__6a9atx(48)));
                    }
                  }
                }
              }
            }
          }
        }
        p = p + 1 | 0;
      }
      // Inline function 'kotlin.text.trimEnd' call
      var this_1 = body.toString();
      // Inline function 'kotlin.collections.plusAssign' call
      var element = '' + number + ':' + toString(trimEnd(isCharSequence(this_1) ? this_1 : THROW_CCE()));
      lines.i(element);
      offset = end;
    }
    if (!(offset === get_lastIndex(bytes)) || !((last_1(bytes) & 255) === 255))
      return decodeFailure_0(this, offset, 'Missing S2 end marker');
    return new Success_7(joinToString(lines, '\n'));
  };
  protoOf(Pc1360BasicCodec).ri = function (bytes, tokenNames, $super) {
    tokenNames = tokenNames === VOID ? this.ii_1 : tokenNames;
    return $super === VOID ? this.pi(bytes, tokenNames) : $super.pi.call(this, bytes, tokenNames);
  };
  var Pc1360BasicCodec_instance;
  function Pc1360BasicCodec_getInstance() {
    if (Pc1360BasicCodec_instance == null)
      new Pc1360BasicCodec();
    return Pc1360BasicCodec_instance;
  }
  function Success_6(bytes) {
    this.si_1 = bytes;
  }
  protoOf(Success_6).toString = function () {
    return 'Success(bytes=' + toString(this.si_1) + ')';
  };
  protoOf(Success_6).hashCode = function () {
    return hashCode(this.si_1);
  };
  protoOf(Success_6).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_6))
      return false;
    if (!equals(this.si_1, other.si_1))
      return false;
    return true;
  };
  function Failure_6(error) {
    this.ti_1 = error;
  }
  protoOf(Failure_6).toString = function () {
    return 'Failure(error=' + this.ti_1.toString() + ')';
  };
  protoOf(Failure_6).hashCode = function () {
    return this.ti_1.hashCode();
  };
  protoOf(Failure_6).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_6))
      return false;
    if (!this.ti_1.equals(other.ti_1))
      return false;
    return true;
  };
  function Pc1360BasicTokenizeError(line, column, message) {
    this.ui_1 = line;
    this.vi_1 = column;
    this.wi_1 = message;
  }
  protoOf(Pc1360BasicTokenizeError).toString = function () {
    return 'Pc1360BasicTokenizeError(line=' + this.ui_1 + ', column=' + this.vi_1 + ', message=' + this.wi_1 + ')';
  };
  protoOf(Pc1360BasicTokenizeError).hashCode = function () {
    var result = this.ui_1;
    result = imul(result, 31) + this.vi_1 | 0;
    result = imul(result, 31) + getStringHashCode(this.wi_1) | 0;
    return result;
  };
  protoOf(Pc1360BasicTokenizeError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pc1360BasicTokenizeError))
      return false;
    if (!(this.ui_1 === other.ui_1))
      return false;
    if (!(this.vi_1 === other.vi_1))
      return false;
    if (!(this.wi_1 === other.wi_1))
      return false;
    return true;
  };
  function Success_7(source) {
    this.xi_1 = source;
  }
  protoOf(Success_7).toString = function () {
    return 'Success(source=' + this.xi_1 + ')';
  };
  protoOf(Success_7).hashCode = function () {
    return getStringHashCode(this.xi_1);
  };
  protoOf(Success_7).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_7))
      return false;
    if (!(this.xi_1 === other.xi_1))
      return false;
    return true;
  };
  function Failure_7(error) {
    this.yi_1 = error;
  }
  protoOf(Failure_7).toString = function () {
    return 'Failure(error=' + this.yi_1.toString() + ')';
  };
  protoOf(Failure_7).hashCode = function () {
    return this.yi_1.hashCode();
  };
  protoOf(Failure_7).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_7))
      return false;
    if (!this.yi_1.equals(other.yi_1))
      return false;
    return true;
  };
  function Pc1360BasicDetokenizeError(offset, message) {
    this.zi_1 = offset;
    this.aj_1 = message;
  }
  protoOf(Pc1360BasicDetokenizeError).toString = function () {
    return 'Pc1360BasicDetokenizeError(offset=' + this.zi_1 + ', message=' + this.aj_1 + ')';
  };
  protoOf(Pc1360BasicDetokenizeError).hashCode = function () {
    var result = this.zi_1;
    result = imul(result, 31) + getStringHashCode(this.aj_1) | 0;
    return result;
  };
  protoOf(Pc1360BasicDetokenizeError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pc1360BasicDetokenizeError))
      return false;
    if (!(this.zi_1 === other.zi_1))
      return false;
    if (!(this.aj_1 === other.aj_1))
      return false;
    return true;
  };
  function Pc1360RomDefinition() {
    Pc1360RomDefinition_instance = this;
    this.ke_1 = new MachineId('pc-1360');
    this.le_1 = new MachineId('pc-1360k');
    this.me_1 = new RomComponentId('internal');
    this.ne_1 = 4;
    this.oe_1 = 65536;
    this.pe_1 = 8192;
    this.qe_1 = 16384;
    this.re_1 = 8;
    this.se_1 = 131072;
  }
  var Pc1360RomDefinition_instance;
  function Pc1360RomDefinition_getInstance() {
    if (Pc1360RomDefinition_instance == null)
      new Pc1360RomDefinition();
    return Pc1360RomDefinition_instance;
  }
  function _get_encoded__7kix4t($this) {
    var tmp0 = $this.ji_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('encoded', 1, tmp, S2JapaneseText$_get_encoded_$ref_s01faj(), null);
    return tmp0.p1();
  }
  function S2JapaneseText$encoded$delegate$lambda() {
    // Inline function 'kotlin.collections.buildMap' call
    // Inline function 'kotlin.collections.buildMapInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = LinkedHashMap_init_$Create$_0();
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var indexedObject = '\u3000\u3001\u3002\uFF0C\uFF0E\u30FB\uFF1A\uFF1B\uFF1F\uFF01\u309B\u309C\xB4\uFF40\xA8\uFF3E\uFFE3\uFF3F\u30FD\u30FE\u309D\u309E\u3003\u4EDD\u3005\u3006\u3007\u30FC\u2015\u2010\uFF0F\uFF3C\uFF5E\u2225\uFF5C\u2026\u2025\u2018\u2019\u201C\u201D\uFF08\uFF09\u3014\u3015\uFF3B\uFF3D\uFF5B\uFF5D\u3008\u3009\u300A\u300B\u300C\u300D\u300E\u300F\u3010\u3011\uFF0B\uFF0D\xB1\xD7\xF7\uFF1D\u2260\uFF1C\uFF1E\u2266\u2267\u221E\u2234\u2642\u2640\xB0\u2032\u2033\u2103\uFFE5\uFF04\uFFE0\uFFE1\uFF05\uFF03\uFF06\uFF0A\uFF20\xA7\u2606\u2605\u25CB\u25CF\u25CE\u25C7\u25C6\u25A1\u25A0\u25B3\u25B2\u25BD\u25BC\u203B\u3012\u2192\u2190\u2191\u2193\u3013\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2208\u220B\u2286\u2287\u2282\u2283\u222A\u2229\x00\x00\x00\x00\x00\x00\x00\x00\u2227\u2228\uFFE2\u21D2\u21D4\u2200\u2203\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2220\u22A5\u2312\u2202\u2207\u2261\u2252\u226A\u226B\u221A\u223D\u221D\u2235\u222B\u222C\x00\x00\x00\x00\x00\x00\x00\u212B\u2030\u266F\u266D\u266A\u2020\u2021\xB6\x00\x00\x00\x00\u25EF\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\uFF10\uFF11\uFF12\uFF13\uFF14\uFF15\uFF16\uFF17\uFF18\uFF19\x00\x00\x00\x00\x00\x00\x00\uFF21\uFF22\uFF23\uFF24\uFF25\uFF26\uFF27\uFF28\uFF29\uFF2A\uFF2B\uFF2C\uFF2D\uFF2E\uFF2F\uFF30\uFF31\uFF32\uFF33\uFF34\uFF35\uFF36\uFF37\uFF38\uFF39\uFF3A\x00\x00\x00\x00\x00\x00\uFF41\uFF42\uFF43\uFF44\uFF45\uFF46\uFF47\uFF48\uFF49\uFF4A\uFF4B\uFF4C\uFF4D\uFF4E\uFF4F\uFF50\uFF51\uFF52\uFF53\uFF54\uFF55\uFF56\uFF57\uFF58\uFF59\uFF5A\x00\x00\x00\x00\u3041\u3042\u3043\u3044\u3045\u3046\u3047\u3048\u3049\u304A\u304B\u304C\u304D\u304E\u304F\u3050\u3051\u3052\u3053\u3054\u3055\u3056\u3057\u3058\u3059\u305A\u305B\u305C\u305D\u305E\u305F\u3060\u3061\u3062\u3063\u3064\u3065\u3066\u3067\u3068\u3069\u306A\u306B\u306C\u306D\u306E\u306F\u3070\u3071\u3072\u3073\u3074\u3075\u3076\u3077\u3078\u3079\u307A\u307B\u307C\u307D\u307E\u307F\u3080\u3081\u3082\u3083\u3084\u3085\u3086\u3087\u3088\u3089\u308A\u308B\u308C\u308D\u308E\u308F\u3090\u3091\u3092\u3093\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u30A1\u30A2\u30A3\u30A4\u30A5\u30A6\u30A7\u30A8\u30A9\u30AA\u30AB\u30AC\u30AD\u30AE\u30AF\u30B0\u30B1\u30B2\u30B3\u30B4\u30B5\u30B6\u30B7\u30B8\u30B9\u30BA\u30BB\u30BC\u30BD\u30BE\u30BF\u30C0\u30C1\u30C2\u30C3\u30C4\u30C5\u30C6\u30C7\u30C8\u30C9\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D0\u30D1\u30D2\u30D3\u30D4\u30D5\u30D6\u30D7\u30D8\u30D9\u30DA\u30DB\u30DC\u30DD\u30DE\u30DF\u30E0\u30E1\u30E2\u30E3\u30E4\u30E5\u30E6\u30E7\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EE\u30EF\u30F0\u30F1\u30F2\u30F3\u30F4\u30F5\u30F6\x00\x00\x00\x00\x00\x00\x00\x00\u0391\u0392\u0393\u0394\u0395\u0396\u0397\u0398\u0399\u039A\u039B\u039C\u039D\u039E\u039F\u03A0\u03A1\u03A3\u03A4\u03A5\u03A6\u03A7\u03A8\u03A9\x00\x00\x00\x00\x00\x00\x00\x00\u03B1\u03B2\u03B3\u03B4\u03B5\u03B6\u03B7\u03B8\u03B9\u03BA\u03BB\u03BC\u03BD\u03BE\u03BF\u03C0\u03C1\u03C3\u03C4\u03C5\u03C6\u03C7\u03C8\u03C9\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u0410\u0411\u0412\u0413\u0414\u0415\u0401\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u0430\u0431\u0432\u0433\u0434\u0435\u0451\u0436\u0437\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u043F\u0440\u0441\u0442\u0443\u0444\u0445\u0446\u0447\u0448\u0449\u044A\u044B\u044C\u044D\u044E\u044F\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2500\u2502\u250C\u2510\u2518\u2514\u251C\u252C\u2524\u2534\u253C\u2501\u2503\u250F\u2513\u251B\u2517\u2523\u2533\u252B\u253B\u254B\u2520\u252F\u2528\u2537\u253F\u251D\u2530\u2525\u2538\u2542\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2460\u2461\u2462\u2463\u2464\u2465\u2466\u2467\u2468\u2469\u246A\u246B\u246C\u246D\u246E\u246F\u2470\u2471\u2472\u2473\u2160\u2161\u2162\u2163\u2164\u2165\u2166\u2167\u2168\u2169\x00\u3349\u3314\u3322\u334D\u3318\u3327\u3303\u3336\u3351\u3357\u330D\u3326\u3323\u332B\u334A\u333B\u339C\u339D\u339E\u338E\u338F\u33C4\u33A1\x00\x00\x00\x00\x00\x00\x00\x00\u337B\u301D\u301F\u2116\u33CD\u2121\u32A4\u32A5\u32A6\u32A7\u32A8\u3231\u3232\u3239\u337E\u337D\u337C\u2252\u2261\u222B\u222E\u2211\u221A\u22A5\u2220\u221F\u22BF\u2235\u2229\u222A\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u4E9C\u5516\u5A03\u963F\u54C0\u611B\u6328\u59F6\u9022\u8475\u831C\u7A50\u60AA\u63E1\u6E25\u65ED\u8466\u82A6\u9BF5\u6893\u5727\u65A1\u6271\u5B9B\u59D0\u867B\u98F4\u7D62\u7DBE\u9B8E\u6216\u7C9F\u88B7\u5B89\u5EB5\u6309\u6697\u6848\u95C7\u978D\u674F\u4EE5\u4F0A\u4F4D\u4F9D\u5049\u56F2\u5937\u59D4\u5A01\u5C09\u60DF\u610F\u6170\u6613\u6905\u70BA\u754F\u7570\u79FB\u7DAD\u7DEF\u80C3\u840E\u8863\u8B02\u9055\u907A\u533B\u4E95\u4EA5\u57DF\u80B2\u90C1\u78EF\u4E00\u58F1\u6EA2\u9038\u7A32\u8328\u828B\u9C2F\u5141\u5370\u54BD\u54E1\u56E0\u59FB\u5F15\u98F2\u6DEB\u80E4\u852D\u9662\u9670\u96A0\u97FB\u540B\u53F3\u5B87\u70CF\u7FBD\u8FC2\u96E8\u536F\u9D5C\u7ABA\u4E11\u7893\u81FC\u6E26\u5618\u5504\u6B1D\u851A\u9C3B\u59E5\u53A9\u6D66\u74DC\u958F\u5642\u4E91\u904B\u96F2\u834F\u990C\u53E1\u55B6\u5B30\u5F71\u6620\u66F3\u6804\u6C38\u6CF3\u6D29\u745B\u76C8\u7A4E\u9834\u82F1\u885B\u8A60\u92ED\u6DB2\u75AB\u76CA\u99C5\u60A6\u8B01\u8D8A\u95B2\u698E\u53AD\u5186\u5712\u5830\u5944\u5BB4\u5EF6\u6028\u63A9\u63F4\u6CBF\u6F14\u708E\u7114\u7159\u71D5\u733F\u7E01\u8276\u82D1\u8597\u9060\u925B\u9D1B\u5869\u65BC\u6C5A\u7525\u51F9\u592E\u5965\u5F80\u5FDC\u62BC\u65FA\u6A2A\u6B27\u6BB4\u738B\u7FC1\u8956\u9D2C\u9D0E\u9EC4\u5CA1\u6C96\u837B\u5104\u5C4B\u61B6\u81C6\u6876\u7261\u4E59\u4FFA\u5378\u6069\u6E29\u7A4F\u97F3\u4E0B\u5316\u4EEE\u4F55\u4F3D\u4FA1\u4F73\u52A0\u53EF\u5609\u590F\u5AC1\u5BB6\u5BE1\u79D1\u6687\u679C\u67B6\u6B4C\u6CB3\u706B\u73C2\u798D\u79BE\u7A3C\u7B87\u82B1\u82DB\u8304\u8377\u83EF\u83D3\u8766\u8AB2\u5629\u8CA8\u8FE6\u904E\u971E\u868A\u4FC4\u5CE8\u6211\u7259\u753B\u81E5\u82BD\u86FE\u8CC0\u96C5\u9913\u99D5\u4ECB\u4F1A\u89E3\u56DE\u584A\u58CA\u5EFB\u5FEB\u602A\u6094\u6062\u61D0\u6212\u62D0\u6539\u9B41\u6666\u68B0\u6D77\u7070\u754C\u7686\u7D75\u82A5\u87F9\u958B\u968E\u8C9D\u51F1\u52BE\u5916\u54B3\u5BB3\u5D16\u6168\u6982\u6DAF\u788D\u84CB\u8857\u8A72\u93A7\u9AB8\u6D6C\u99A8\u86D9\u57A3\u67FF\u86CE\u920E\u5283\u5687\u5404\u5ED3\u62E1\u64B9\u683C\u6838\u6BBB\u7372\u78BA\u7A6B\u899A\u89D2\u8D6B\u8F03\u90ED\u95A3\u9694\u9769\u5B66\u5CB3\u697D\u984D\u984E\u639B\u7B20\u6A2B\u6A7F\u68B6\u9C0D\u6F5F\u5272\u559D\u6070\u62EC\u6D3B\u6E07\u6ED1\u845B\u8910\u8F44\u4E14\u9C39\u53F6\u691B\u6A3A\u9784\u682A\u515C\u7AC3\u84B2\u91DC\u938C\u565B\u9D28\u6822\u8305\u8431\u7CA5\u5208\u82C5\u74E6\u4E7E\u4F83\u51A0\u5BD2\u520A\u52D8\u52E7\u5DFB\u559A\u582A\u59E6\u5B8C\u5B98\u5BDB\u5E72\u5E79\u60A3\u611F\u6163\u61BE\u63DB\u6562\u67D1\u6853\u68FA\u6B3E\u6B53\u6C57\u6F22\u6F97\u6F45\u74B0\u7518\u76E3\u770B\u7AFF\u7BA1\u7C21\u7DE9\u7F36\u7FF0\u809D\u8266\u839E\u89B3\u8ACC\u8CAB\u9084\u9451\u9593\u9591\u95A2\u9665\u97D3\u9928\u8218\u4E38\u542B\u5CB8\u5DCC\u73A9\u764C\u773C\u5CA9\u7FEB\u8D0B\u96C1\u9811\u9854\u9858\u4F01\u4F0E\u5371\u559C\u5668\u57FA\u5947\u5B09\u5BC4\u5C90\u5E0C\u5E7E\u5FCC\u63EE\u673A\u65D7\u65E2\u671F\u68CB\u68C4\u6A5F\u5E30\u6BC5\u6C17\u6C7D\u757F\u7948\u5B63\u7A00\u7D00\u5FBD\u898F\u8A18\u8CB4\u8D77\u8ECC\u8F1D\u98E2\u9A0E\u9B3C\u4E80\u507D\u5100\u5993\u5B9C\u622F\u6280\u64EC\u6B3A\u72A0\u7591\u7947\u7FA9\u87FB\u8ABC\u8B70\u63AC\u83CA\u97A0\u5409\u5403\u55AB\u6854\u6A58\u8A70\u7827\u6775\u9ECD\u5374\u5BA2\u811A\u8650\u9006\u4E18\u4E45\u4EC7\u4F11\u53CA\u5438\u5BAE\u5F13\u6025\u6551\u673D\u6C42\u6C72\u6CE3\u7078\u7403\u7A76\u7AAE\u7B08\u7D1A\u7CFE\u7D66\u65E7\u725B\u53BB\u5C45\u5DE8\u62D2\u62E0\u6319\u6E20\u865A\u8A31\u8DDD\u92F8\u6F01\u79A6\u9B5A\u4EA8\u4EAB\u4EAC\u4F9B\u4FA0\u50D1\u5147\u7AF6\u5171\u51F6\u5354\u5321\u537F\u53EB\u55AC\u5883\u5CE1\u5F37\u5F4A\u602F\u6050\u606D\u631F\u6559\u6A4B\u6CC1\u72C2\u72ED\u77EF\u80F8\u8105\u8208\u854E\u90F7\u93E1\u97FF\u9957\u9A5A\u4EF0\u51DD\u5C2D\u6681\u696D\u5C40\u66F2\u6975\u7389\u6850\u7C81\u50C5\u52E4\u5747\u5DFE\u9326\u65A4\u6B23\u6B3D\u7434\u7981\u79BD\u7B4B\u7DCA\u82B9\u83CC\u887F\u895F\u8B39\u8FD1\u91D1\u541F\u9280\u4E5D\u5036\u53E5\u533A\u72D7\u7396\u77E9\u82E6\u8EAF\u99C6\u99C8\u99D2\u5177\u611A\u865E\u55B0\u7A7A\u5076\u5BD3\u9047\u9685\u4E32\u6ADB\u91E7\u5C51\u5C48\u6398\u7A9F\u6C93\u9774\u8F61\u7AAA\u718A\u9688\u7C82\u6817\u7E70\u6851\u936C\u52F2\u541B\u85AB\u8A13\u7FA4\u8ECD\u90E1\u5366\u8888\u7941\u4FC2\u50BE\u5211\u5144\u5553\u572D\u73EA\u578B\u5951\u5F62\u5F84\u6075\u6176\u6167\u61A9\u63B2\u643A\u656C\u666F\u6842\u6E13\u7566\u7A3D\u7CFB\u7D4C\u7D99\u7E4B\u7F6B\u830E\u834A\u86CD\u8A08\u8A63\u8B66\u8EFD\u981A\u9D8F\u82B8\u8FCE\u9BE8\u5287\u621F\u6483\u6FC0\u9699\u6841\u5091\u6B20\u6C7A\u6F54\u7A74\u7D50\u8840\u8A23\u6708\u4EF6\u5039\u5026\u5065\u517C\u5238\u5263\u55A7\u570F\u5805\u5ACC\u5EFA\u61B2\u61F8\u62F3\u6372\u691C\u6A29\u727D\u72AC\u732E\u7814\u786F\u7D79\u770C\u80A9\u898B\u8B19\u8CE2\u8ED2\u9063\u9375\u967A\u9855\u9A13\u9E78\u5143\u539F\u53B3\u5E7B\u5F26\u6E1B\u6E90\u7384\u73FE\u7D43\u8237\u8A00\u8AFA\u9650\u4E4E\u500B\u53E4\u547C\u56FA\u59D1\u5B64\u5DF1\u5EAB\u5F27\u6238\u6545\u67AF\u6E56\u72D0\u7CCA\u88B4\u80A1\u80E1\u83F0\u864E\u8A87\u8DE8\u9237\u96C7\u9867\u9F13\u4E94\u4E92\u4F0D\u5348\u5449\u543E\u5A2F\u5F8C\u5FA1\u609F\u68A7\u6A8E\u745A\u7881\u8A9E\u8AA4\u8B77\u9190\u4E5E\u9BC9\u4EA4\u4F7C\u4FAF\u5019\u5016\u5149\u516C\u529F\u52B9\u52FE\u539A\u53E3\u5411\u540E\u5589\u5751\u57A2\u597D\u5B54\u5B5D\u5B8F\u5DE5\u5DE7\u5DF7\u5E78\u5E83\u5E9A\u5EB7\u5F18\u6052\u614C\u6297\u62D8\u63A7\u653B\u6602\u6643\u66F4\u676D\u6821\u6897\u69CB\u6C5F\u6D2A\u6D69\u6E2F\u6E9D\u7532\u7687\u786C\u7A3F\u7CE0\u7D05\u7D18\u7D5E\u7DB1\u8015\u8003\u80AF\u80B1\u8154\u818F\u822A\u8352\u884C\u8861\u8B1B\u8CA2\u8CFC\u90CA\u9175\u9271\u783F\u92FC\u95A4\u964D\u9805\u9999\u9AD8\u9D3B\u525B\u52AB\u53F7\u5408\u58D5\u62F7\u6FE0\u8C6A\u8F5F\u9EB9\u514B\u523B\u544A\u56FD\u7A40\u9177\u9D60\u9ED2\u7344\u6F09\u8170\u7511\u5FFD\u60DA\u9AA8\u72DB\u8FBC\u6B64\u9803\u4ECA\u56F0\u5764\u58BE\u5A5A\u6068\u61C7\u660F\u6606\u6839\u68B1\u6DF7\u75D5\u7D3A\u826E\u9B42\u4E9B\u4F50\u53C9\u5506\u5D6F\u5DE6\u5DEE\u67FB\u6C99\u7473\u7802\u8A50\u9396\u88DF\u5750\u5EA7\u632B\u50B5\u50AC\u518D\u6700\u54C9\u585E\u59BB\u5BB0\u5F69\u624D\u63A1\u683D\u6B73\u6E08\u707D\u91C7\u7280\u7815\u7826\u796D\u658E\u7D30\u83DC\u88C1\u8F09\u969B\u5264\u5728\u6750\u7F6A\u8CA1\u51B4\u5742\u962A\u583A\u698A\u80B4\u54B2\u5D0E\u57FC\u7895\u9DFA\u4F5C\u524A\u548B\u643E\u6628\u6714\u67F5\u7A84\u7B56\u7D22\u932F\u685C\u9BAD\u7B39\u5319\u518A\u5237\u5BDF\u62F6\u64AE\u64E6\u672D\u6BBA\u85A9\u96D1\u7690\u9BD6\u634C\u9306\u9BAB\u76BF\u6652\u4E09\u5098\u53C2\u5C71\u60E8\u6492\u6563\u685F\u71E6\u73CA\u7523\u7B97\u7E82\u8695\u8B83\u8CDB\u9178\u9910\u65AC\u66AB\u6B8B\u4ED5\u4ED4\u4F3A\u4F7F\u523A\u53F8\u53F2\u55E3\u56DB\u58EB\u59CB\u59C9\u59FF\u5B50\u5C4D\u5E02\u5E2B\u5FD7\u601D\u6307\u652F\u5B5C\u65AF\u65BD\u65E8\u679D\u6B62\u6B7B\u6C0F\u7345\u7949\u79C1\u7CF8\u7D19\u7D2B\u80A2\u8102\u81F3\u8996\u8A5E\u8A69\u8A66\u8A8C\u8AEE\u8CC7\u8CDC\u96CC\u98FC\u6B6F\u4E8B\u4F3C\u4F8D\u5150\u5B57\u5BFA\u6148\u6301\u6642\u6B21\u6ECB\u6CBB\u723E\u74BD\u75D4\u78C1\u793A\u800C\u8033\u81EA\u8494\u8F9E\u6C50\u9E7F\u5F0F\u8B58\u9D2B\u7AFA\u8EF8\u5B8D\u96EB\u4E03\u53F1\u57F7\u5931\u5AC9\u5BA4\u6089\u6E7F\u6F06\u75BE\u8CEA\u5B9F\u8500\u7BE0\u5072\u67F4\u829D\u5C61\u854A\u7E1E\u820E\u5199\u5C04\u6368\u8D66\u659C\u716E\u793E\u7D17\u8005\u8B1D\u8ECA\u906E\u86C7\u90AA\u501F\u52FA\u5C3A\u6753\u707C\u7235\u914C\u91C8\u932B\u82E5\u5BC2\u5F31\u60F9\u4E3B\u53D6\u5B88\u624B\u6731\u6B8A\u72E9\u73E0\u7A2E\u816B\u8DA3\u9152\u9996\u5112\u53D7\u546A\u5BFF\u6388\u6A39\u7DAC\u9700\u56DA\u53CE\u5468\u5B97\u5C31\u5DDE\u4FEE\u6101\u62FE\u6D32\u79C0\u79CB\u7D42\u7E4D\u7FD2\u81ED\u821F\u8490\u8846\u8972\u8B90\u8E74\u8F2F\u9031\u914B\u916C\u96C6\u919C\u4EC0\u4F4F\u5145\u5341\u5F93\u620E\u67D4\u6C41\u6E0B\u7363\u7E26\u91CD\u9283\u53D4\u5919\u5BBF\u6DD1\u795D\u7E2E\u7C9B\u587E\u719F\u51FA\u8853\u8FF0\u4FCA\u5CFB\u6625\u77AC\u7AE3\u821C\u99FF\u51C6\u5FAA\u65EC\u696F\u6B89\u6DF3\u6E96\u6F64\u76FE\u7D14\u5DE1\u9075\u9187\u9806\u51E6\u521D\u6240\u6691\u66D9\u6E1A\u5EB6\u7DD2\u7F72\u66F8\u85AF\u85F7\u8AF8\u52A9\u53D9\u5973\u5E8F\u5F90\u6055\u92E4\u9664\u50B7\u511F\u52DD\u5320\u5347\u53EC\u54E8\u5546\u5531\u5617\u5968\u59BE\u5A3C\u5BB5\u5C06\u5C0F\u5C11\u5C1A\u5E84\u5E8A\u5EE0\u5F70\u627F\u6284\u62DB\u638C\u6377\u6607\u660C\u662D\u6676\u677E\u68A2\u6A1F\u6A35\u6CBC\u6D88\u6E09\u6E58\u713C\u7126\u7167\u75C7\u7701\u785D\u7901\u7965\u79F0\u7AE0\u7B11\u7CA7\u7D39\u8096\u83D6\u848B\u8549\u885D\u88F3\u8A1F\u8A3C\u8A54\u8A73\u8C61\u8CDE\u91A4\u9266\u937E\u9418\u969C\u9798\u4E0A\u4E08\u4E1E\u4E57\u5197\u5270\u57CE\u5834\u58CC\u5B22\u5E38\u60C5\u64FE\u6761\u6756\u6D44\u72B6\u7573\u7A63\u84B8\u8B72\u91B8\u9320\u5631\u57F4\u98FE\u62ED\u690D\u6B96\u71ED\u7E54\u8077\u8272\u89E6\u98DF\u8755\u8FB1\u5C3B\u4F38\u4FE1\u4FB5\u5507\u5A20\u5BDD\u5BE9\u5FC3\u614E\u632F\u65B0\u664B\u68EE\u699B\u6D78\u6DF1\u7533\u75B9\u771F\u795E\u79E6\u7D33\u81E3\u82AF\u85AA\u89AA\u8A3A\u8EAB\u8F9B\u9032\u91DD\u9707\u4EBA\u4EC1\u5203\u5875\u58EC\u5C0B\u751A\u5C3D\u814E\u8A0A\u8FC5\u9663\u976D\u7B25\u8ACF\u9808\u9162\u56F3\u53A8\u9017\u5439\u5782\u5E25\u63A8\u6C34\u708A\u7761\u7C8B\u7FE0\u8870\u9042\u9154\u9310\u9318\u968F\u745E\u9AC4\u5D07\u5D69\u6570\u67A2\u8DA8\u96DB\u636E\u6749\u6919\u83C5\u9817\u96C0\u88FE\u6F84\u647A\u5BF8\u4E16\u702C\u755D\u662F\u51C4\u5236\u52E2\u59D3\u5F81\u6027\u6210\u653F\u6574\u661F\u6674\u68F2\u6816\u6B63\u6E05\u7272\u751F\u76DB\u7CBE\u8056\u58F0\u88FD\u897F\u8AA0\u8A93\u8ACB\u901D\u9192\u9752\u9759\u6589\u7A0E\u8106\u96BB\u5E2D\u60DC\u621A\u65A5\u6614\u6790\u77F3\u7A4D\u7C4D\u7E3E\u810A\u8CAC\u8D64\u8DE1\u8E5F\u78A9\u5207\u62D9\u63A5\u6442\u6298\u8A2D\u7A83\u7BC0\u8AAC\u96EA\u7D76\u820C\u8749\u4ED9\u5148\u5343\u5360\u5BA3\u5C02\u5C16\u5DDD\u6226\u6247\u64B0\u6813\u6834\u6CC9\u6D45\u6D17\u67D3\u6F5C\u714E\u717D\u65CB\u7A7F\u7BAD\u7DDA\u7E4A\u7FA8\u817A\u821B\u8239\u85A6\u8A6E\u8CCE\u8DF5\u9078\u9077\u92AD\u9291\u9583\u9BAE\u524D\u5584\u6F38\u7136\u5168\u7985\u7E55\u81B3\u7CCE\u564C\u5851\u5CA8\u63AA\u66FE\u66FD\u695A\u72D9\u758F\u758E\u790E\u7956\u79DF\u7C97\u7D20\u7D44\u8607\u8A34\u963B\u9061\u9F20\u50E7\u5275\u53CC\u53E2\u5009\u55AA\u58EE\u594F\u723D\u5B8B\u5C64\u531D\u60E3\u60F3\u635C\u6383\u633F\u63BB\u64CD\u65E9\u66F9\u5DE3\u69CD\u69FD\u6F15\u71E5\u4E89\u75E9\u76F8\u7A93\u7CDF\u7DCF\u7D9C\u8061\u8349\u8358\u846C\u84BC\u85FB\u88C5\u8D70\u9001\u906D\u9397\u971C\u9A12\u50CF\u5897\u618E\u81D3\u8535\u8D08\u9020\u4FC3\u5074\u5247\u5373\u606F\u6349\u675F\u6E2C\u8DB3\u901F\u4FD7\u5C5E\u8CCA\u65CF\u7D9A\u5352\u8896\u5176\u63C3\u5B58\u5B6B\u5C0A\u640D\u6751\u905C\u4ED6\u591A\u592A\u6C70\u8A51\u553E\u5815\u59A5\u60F0\u6253\u67C1\u8235\u6955\u9640\u99C4\u9A28\u4F53\u5806\u5BFE\u8010\u5CB1\u5E2F\u5F85\u6020\u614B\u6234\u66FF\u6CF0\u6EDE\u80CE\u817F\u82D4\u888B\u8CB8\u9000\u902E\u968A\u9EDB\u9BDB\u4EE3\u53F0\u5927\u7B2C\u918D\u984C\u9DF9\u6EDD\u7027\u5353\u5544\u5B85\u6258\u629E\u62D3\u6CA2\u6FEF\u7422\u8A17\u9438\u6FC1\u8AFE\u8338\u51E7\u86F8\u53EA\u53E9\u4F46\u9054\u8FB0\u596A\u8131\u5DFD\u7AEA\u8FBF\u68DA\u8C37\u72F8\u9C48\u6A3D\u8AB0\u4E39\u5358\u5606\u5766\u62C5\u63A2\u65E6\u6B4E\u6DE1\u6E5B\u70AD\u77ED\u7AEF\u7BAA\u7DBB\u803D\u80C6\u86CB\u8A95\u935B\u56E3\u58C7\u5F3E\u65AD\u6696\u6A80\u6BB5\u7537\u8AC7\u5024\u77E5\u5730\u5F1B\u6065\u667A\u6C60\u75F4\u7A1A\u7F6E\u81F4\u8718\u9045\u99B3\u7BC9\u755C\u7AF9\u7B51\u84C4\u9010\u79E9\u7A92\u8336\u5AE1\u7740\u4E2D\u4EF2\u5B99\u5FE0\u62BD\u663C\u67F1\u6CE8\u866B\u8877\u8A3B\u914E\u92F3\u99D0\u6A17\u7026\u732A\u82E7\u8457\u8CAF\u4E01\u5146\u51CB\u558B\u5BF5\u5E16\u5E33\u5E81\u5F14\u5F35\u5F6B\u5FB4\u61F2\u6311\u66A2\u671D\u6F6E\u7252\u753A\u773A\u8074\u8139\u8178\u8776\u8ABF\u8ADC\u8D85\u8DF3\u929A\u9577\u9802\u9CE5\u52C5\u6357\u76F4\u6715\u6C88\u73CD\u8CC3\u93AE\u9673\u6D25\u589C\u690E\u69CC\u8FFD\u939A\u75DB\u901A\u585A\u6802\u63B4\u69FB\u4F43\u6F2C\u67D8\u8FBB\u8526\u7DB4\u9354\u693F\u6F70\u576A\u58F7\u5B2C\u7D2C\u722A\u540A\u91E3\u9DB4\u4EAD\u4F4E\u505C\u5075\u5243\u8C9E\u5448\u5824\u5B9A\u5E1D\u5E95\u5EAD\u5EF7\u5F1F\u608C\u62B5\u633A\u63D0\u68AF\u6C40\u7887\u798E\u7A0B\u7DE0\u8247\u8A02\u8AE6\u8E44\u9013\u90B8\u912D\u91D8\u9F0E\u6CE5\u6458\u64E2\u6575\u6EF4\u7684\u7B1B\u9069\u93D1\u6EBA\u54F2\u5FB9\u64A4\u8F4D\u8FED\u9244\u5178\u586B\u5929\u5C55\u5E97\u6DFB\u7E8F\u751C\u8CBC\u8EE2\u985B\u70B9\u4F1D\u6BBF\u6FB1\u7530\u96FB\u514E\u5410\u5835\u5857\u59AC\u5C60\u5F92\u6597\u675C\u6E21\u767B\u83DF\u8CED\u9014\u90FD\u934D\u7825\u783A\u52AA\u5EA6\u571F\u5974\u6012\u5012\u515A\u51AC\u51CD\u5200\u5510\u5854\u5858\u5957\u5B95\u5CF6\u5D8B\u60BC\u6295\u642D\u6771\u6843\u68BC\u68DF\u76D7\u6DD8\u6E6F\u6D9B\u706F\u71C8\u5F53\u75D8\u7977\u7B49\u7B54\u7B52\u7CD6\u7D71\u5230\u8463\u8569\u85E4\u8A0E\u8B04\u8C46\u8E0F\u9003\u900F\u9419\u9676\u982D\u9A30\u95D8\u50CD\u52D5\u540C\u5802\u5C0E\u61A7\u649E\u6D1E\u77B3\u7AE5\u80F4\u8404\u9053\u9285\u5CE0\u9D07\u533F\u5F97\u5FB3\u6D9C\u7279\u7763\u79BF\u7BE4\u6BD2\u72EC\u8AAD\u6803\u6A61\u51F8\u7A81\u6934\u5C4A\u9CF6\u82EB\u5BC5\u9149\u701E\u5678\u5C6F\u60C7\u6566\u6C8C\u8C5A\u9041\u9813\u5451\u66C7\u920D\u5948\u90A3\u5185\u4E4D\u51EA\u8599\u8B0E\u7058\u637A\u934B\u6962\u99B4\u7E04\u7577\u5357\u6960\u8EDF\u96E3\u6C5D\u4E8C\u5C3C\u5F10\u8FE9\u5302\u8CD1\u8089\u8679\u5EFF\u65E5\u4E73\u5165\u5982\u5C3F\u97EE\u4EFB\u598A\u5FCD\u8A8D\u6FE1\u79B0\u7962\u5BE7\u8471\u732B\u71B1\u5E74\u5FF5\u637B\u649A\u71C3\u7C98\u4E43\u5EFC\u4E4B\u57DC\u56A2\u60A9\u6FC3\u7D0D\u80FD\u8133\u81BF\u8FB2\u8997\u86A4\u5DF4\u628A\u64AD\u8987\u6777\u6CE2\u6D3E\u7436\u7834\u5A46\u7F75\u82AD\u99AC\u4FF3\u5EC3\u62DD\u6392\u6557\u676F\u76C3\u724C\u80CC\u80BA\u8F29\u914D\u500D\u57F9\u5A92\u6885\u6973\u7164\u72FD\u8CB7\u58F2\u8CE0\u966A\u9019\u877F\u79E4\u77E7\u8429\u4F2F\u5265\u535A\u62CD\u67CF\u6CCA\u767D\u7B94\u7C95\u8236\u8584\u8FEB\u66DD\u6F20\u7206\u7E1B\u83AB\u99C1\u9EA6\u51FD\u7BB1\u7872\u7BB8\u8087\u7B48\u6AE8\u5E61\u808C\u7551\u7560\u516B\u9262\u6E8C\u767A\u9197\u9AEA\u4F10\u7F70\u629C\u7B4F\u95A5\u9CE9\u567A\u5859\u86E4\u96BC\u4F34\u5224\u534A\u53CD\u53DB\u5E06\u642C\u6591\u677F\u6C3E\u6C4E\u7248\u72AF\u73ED\u7554\u7E41\u822C\u85E9\u8CA9\u7BC4\u91C6\u7169\u9812\u98EF\u633D\u6669\u756A\u76E4\u78D0\u8543\u86EE\u532A\u5351\u5426\u5983\u5E87\u5F7C\u60B2\u6249\u6279\u62AB\u6590\u6BD4\u6CCC\u75B2\u76AE\u7891\u79D8\u7DCB\u7F77\u80A5\u88AB\u8AB9\u8CBB\u907F\u975E\u98DB\u6A0B\u7C38\u5099\u5C3E\u5FAE\u6787\u6BD8\u7435\u7709\u7F8E\u9F3B\u67CA\u7A17\u5339\u758B\u9AED\u5F66\u819D\u83F1\u8098\u5F3C\u5FC5\u7562\u7B46\u903C\u6867\u59EB\u5A9B\u7D10\u767E\u8B2C\u4FF5\u5F6A\u6A19\u6C37\u6F02\u74E2\u7968\u8868\u8A55\u8C79\u5EDF\u63CF\u75C5\u79D2\u82D7\u9328\u92F2\u849C\u86ED\u9C2D\u54C1\u5F6C\u658C\u6D5C\u7015\u8CA7\u8CD3\u983B\u654F\u74F6\u4E0D\u4ED8\u57E0\u592B\u5A66\u5BCC\u51A8\u5E03\u5E9C\u6016\u6276\u6577\u65A7\u666E\u6D6E\u7236\u7B26\u8150\u819A\u8299\u8B5C\u8CA0\u8CE6\u8D74\u961C\u9644\u4FAE\u64AB\u6B66\u821E\u8461\u856A\u90E8\u5C01\u6953\u98A8\u847A\u8557\u4F0F\u526F\u5FA9\u5E45\u670D\u798F\u8179\u8907\u8986\u6DF5\u5F17\u6255\u6CB8\u4ECF\u7269\u9B92\u5206\u543B\u5674\u58B3\u61A4\u626E\u711A\u596E\u7C89\u7CDE\u7D1B\u96F0\u6587\u805E\u4E19\u4F75\u5175\u5840\u5E63\u5E73\u5F0A\u67C4\u4E26\u853D\u9589\u965B\u7C73\u9801\u50FB\u58C1\u7656\u78A7\u5225\u77A5\u8511\u7B86\u504F\u5909\u7247\u7BC7\u7DE8\u8FBA\u8FD4\u904D\u4FBF\u52C9\u5A29\u5F01\u97AD\u4FDD\u8217\u92EA\u5703\u6355\u6B69\u752B\u88DC\u8F14\u7A42\u52DF\u5893\u6155\u620A\u66AE\u6BCD\u7C3F\u83E9\u5023\u4FF8\u5305\u5446\u5831\u5949\u5B9D\u5CF0\u5CEF\u5D29\u5E96\u62B1\u6367\u653E\u65B9\u670B\u6CD5\u6CE1\u70F9\u7832\u7E2B\u80DE\u82B3\u840C\u84EC\u8702\u8912\u8A2A\u8C4A\u90A6\u92D2\u98FD\u9CF3\u9D6C\u4E4F\u4EA1\u508D\u5256\u574A\u59A8\u5E3D\u5FD8\u5FD9\u623F\u66B4\u671B\u67D0\u68D2\u5192\u7D21\u80AA\u81A8\u8B00\u8C8C\u8CBF\u927E\u9632\u5420\u982C\u5317\u50D5\u535C\u58A8\u64B2\u6734\u7267\u7766\u7A46\u91E6\u52C3\u6CA1\u6B86\u5800\u5E4C\u5954\u672C\u7FFB\u51E1\u76C6\u6469\u78E8\u9B54\u9EBB\u57CB\u59B9\u6627\u679A\u6BCE\u54E9\u69D9\u5E55\u819C\u6795\u9BAA\u67FE\u9C52\u685D\u4EA6\u4FE3\u53C8\u62B9\u672B\u6CAB\u8FC4\u4FAD\u7E6D\u9EBF\u4E07\u6162\u6E80\u6F2B\u8513\u5473\u672A\u9B45\u5DF3\u7B95\u5CAC\u5BC6\u871C\u6E4A\u84D1\u7A14\u8108\u5999\u7C8D\u6C11\u7720\u52D9\u5922\u7121\u725F\u77DB\u9727\u9D61\u690B\u5A7F\u5A18\u51A5\u540D\u547D\u660E\u76DF\u8FF7\u9298\u9CF4\u59EA\u725D\u6EC5\u514D\u68C9\u7DBF\u7DEC\u9762\u9EBA\u6478\u6A21\u8302\u5984\u5B5F\u6BDB\u731B\u76F2\u7DB2\u8017\u8499\u5132\u6728\u9ED9\u76EE\u6762\u52FF\u9905\u5C24\u623B\u7C7E\u8CB0\u554F\u60B6\u7D0B\u9580\u5301\u4E5F\u51B6\u591C\u723A\u8036\u91CE\u5F25\u77E2\u5384\u5F79\u7D04\u85AC\u8A33\u8E8D\u9756\u67F3\u85AE\u9453\u6109\u6108\u6CB9\u7652\u8AED\u8F38\u552F\u4F51\u512A\u52C7\u53CB\u5BA5\u5E7D\u60A0\u6182\u63D6\u6709\u67DA\u6E67\u6D8C\u7336\u7337\u7531\u7950\u88D5\u8A98\u904A\u9091\u90F5\u96C4\u878D\u5915\u4E88\u4F59\u4E0E\u8A89\u8F3F\u9810\u50AD\u5E7C\u5996\u5BB9\u5EB8\u63DA\u63FA\u64C1\u66DC\u694A\u69D8\u6D0B\u6EB6\u7194\u7528\u7AAF\u7F8A\u8000\u8449\u84C9\u8981\u8B21\u8E0A\u9065\u967D\u990A\u617E\u6291\u6B32\u6C83\u6D74\u7FCC\u7FFC\u6DC0\u7F85\u87BA\u88F8\u6765\u83B1\u983C\u96F7\u6D1B\u7D61\u843D\u916A\u4E71\u5375\u5D50\u6B04\u6FEB\u85CD\u862D\u89A7\u5229\u540F\u5C65\u674E\u68A8\u7406\u7483\u75E2\u88CF\u88E1\u91CC\u96E2\u9678\u5F8B\u7387\u7ACB\u844E\u63A0\u7565\u5289\u6D41\u6E9C\u7409\u7559\u786B\u7C92\u9686\u7ADC\u9F8D\u4FB6\u616E\u65C5\u865C\u4E86\u4EAE\u50DA\u4E21\u51CC\u5BEE\u6599\u6881\u6DBC\u731F\u7642\u77AD\u7A1C\u7CE7\u826F\u8AD2\u907C\u91CF\u9675\u9818\u529B\u7DD1\u502B\u5398\u6797\u6DCB\u71D0\u7433\u81E8\u8F2A\u96A3\u9C57\u9E9F\u7460\u5841\u6D99\u7D2F\u985E\u4EE4\u4F36\u4F8B\u51B7\u52B1\u5DBA\u601C\u73B2\u793C\u82D3\u9234\u96B7\u96F6\u970A\u9E97\u9F62\u66A6\u6B74\u5217\u52A3\u70C8\u88C2\u5EC9\u604B\u6190\u6F23\u7149\u7C3E\u7DF4\u806F\u84EE\u9023\u932C\u5442\u9B6F\u6AD3\u7089\u8CC2\u8DEF\u9732\u52B4\u5A41\u5ECA\u5F04\u6717\u697C\u6994\u6D6A\u6F0F\u7262\u72FC\u7BED\u8001\u807E\u874B\u90CE\u516D\u9E93\u7984\u808B\u9332\u8AD6\u502D\u548C\u8A71\u6B6A\u8CC4\u8107\u60D1\u67A0\u9DF2\u4E99\u4E98\u9C10\u8A6B\u85C1\u8568\u6900\u6E7E\u7897\u8155\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u5F0C\u4E10\u4E15\u4E2A\u4E31\u4E36\u4E3C\u4E3F\u4E42\u4E56\u4E58\u4E82\u4E85\u8C6B\u4E8A\u8212\u5F0D\u4E8E\u4E9E\u4E9F\u4EA0\u4EA2\u4EB0\u4EB3\u4EB6\u4ECE\u4ECD\u4EC4\u4EC6\u4EC2\u4ED7\u4EDE\u4EED\u4EDF\u4EF7\u4F09\u4F5A\u4F30\u4F5B\u4F5D\u4F57\u4F47\u4F76\u4F88\u4F8F\u4F98\u4F7B\u4F69\u4F70\u4F91\u4F6F\u4F86\u4F96\u5118\u4FD4\u4FDF\u4FCE\u4FD8\u4FDB\u4FD1\u4FDA\u4FD0\u4FE4\u4FE5\u501A\u5028\u5014\u502A\u5025\u5005\u4F1C\u4FF6\u5021\u5029\u502C\u4FFE\u4FEF\u5011\u5006\u5043\u5047\u6703\u5055\u5050\u5048\u505A\u5056\u506C\u5078\u5080\u509A\u5085\u50B4\u50B2\u50C9\u50CA\u50B3\u50C2\u50D6\u50DE\u50E5\u50ED\u50E3\u50EE\u50F9\u50F5\u5109\u5101\u5102\u5116\u5115\u5114\u511A\u5121\u513A\u5137\u513C\u513B\u513F\u5140\u5152\u514C\u5154\u5162\u7AF8\u5169\u516A\u516E\u5180\u5182\u56D8\u518C\u5189\u518F\u5191\u5193\u5195\u5196\u51A4\u51A6\u51A2\u51A9\u51AA\u51AB\u51B3\u51B1\u51B2\u51B0\u51B5\u51BD\u51C5\u51C9\u51DB\u51E0\u8655\u51E9\u51ED\u51F0\u51F5\u51FE\u5204\u520B\u5214\u520E\u5227\u522A\u522E\u5233\u5239\u524F\u5244\u524B\u524C\u525E\u5254\u526A\u5274\u5269\u5273\u527F\u527D\u528D\u5294\u5292\u5271\u5288\u5291\u8FA8\u8FA7\u52AC\u52AD\u52BC\u52B5\u52C1\u52CD\u52D7\u52DE\u52E3\u52E6\u98ED\u52E0\u52F3\u52F5\u52F8\u52F9\u5306\u5308\u7538\u530D\u5310\u530F\u5315\u531A\u5323\u532F\u5331\u5333\u5338\u5340\u5346\u5345\u4E17\u5349\u534D\u51D6\u535E\u5369\u536E\u5918\u537B\u5377\u5382\u5396\u53A0\u53A6\u53A5\u53AE\u53B0\u53B6\u53C3\u7C12\u96D9\u53DF\u66FC\u71EE\u53EE\u53E8\u53ED\u53FA\u5401\u543D\u5440\u542C\u542D\u543C\u542E\u5436\u5429\u541D\u544E\u548F\u5475\u548E\u545F\u5471\u5477\u5470\u5492\u547B\u5480\u5476\u5484\u5490\u5486\u54C7\u54A2\u54B8\u54A5\u54AC\u54C4\u54C8\u54A8\u54AB\u54C2\u54A4\u54BE\u54BC\u54D8\u54E5\u54E6\u550F\u5514\u54FD\u54EE\u54ED\u54FA\u54E2\u5539\u5540\u5563\u554C\u552E\u555C\u5545\u5556\u5557\u5538\u5533\u555D\u5599\u5580\u54AF\u558A\u559F\u557B\u557E\u5598\u559E\u55AE\u557C\u5583\u55A9\u5587\u55A8\u55DA\u55C5\u55DF\u55C4\u55DC\u55E4\u55D4\u5614\u55F7\u5616\u55FE\u55FD\u561B\u55F9\u564E\u5650\u71DF\u5634\u5636\u5632\u5638\u566B\u5664\u562F\u566C\u566A\u5686\u5680\u568A\u56A0\u5694\u568F\u56A5\u56AE\u56B6\u56B4\u56C2\u56BC\u56C1\u56C3\u56C0\u56C8\u56CE\u56D1\u56D3\u56D7\u56EE\u56F9\u5700\u56FF\u5704\u5709\u5708\u570B\u570D\u5713\u5718\u5716\u55C7\u571C\u5726\u5737\u5738\u574E\u573B\u5740\u574F\u5769\u57C0\u5788\u5761\u577F\u5789\u5793\u57A0\u57B3\u57A4\u57AA\u57B0\u57C3\u57C6\u57D4\u57D2\u57D3\u580A\u57D6\u57E3\u580B\u5819\u581D\u5872\u5821\u5862\u584B\u5870\u6BC0\u5852\u583D\u5879\u5885\u58B9\u589F\u58AB\u58BA\u58DE\u58BB\u58B8\u58AE\u58C5\u58D3\u58D1\u58D7\u58D9\u58D8\u58E5\u58DC\u58E4\u58DF\u58EF\u58FA\u58F9\u58FB\u58FC\u58FD\u5902\u590A\u5910\u591B\u68A6\u5925\u592C\u592D\u5932\u5938\u593E\u7AD2\u5955\u5950\u594E\u595A\u5958\u5962\u5960\u5967\u596C\u5969\u5978\u5981\u599D\u4F5E\u4FAB\u59A3\u59B2\u59C6\u59E8\u59DC\u598D\u59D9\u59DA\u5A25\u5A1F\u5A11\u5A1C\u5A09\u5A1A\u5A40\u5A6C\u5A49\u5A35\u5A36\u5A62\u5A6A\u5A9A\u5ABC\u5ABE\u5ACB\u5AC2\u5ABD\u5AE3\u5AD7\u5AE6\u5AE9\u5AD6\u5AFA\u5AFB\u5B0C\u5B0B\u5B16\u5B32\u5AD0\u5B2A\u5B36\u5B3E\u5B43\u5B45\u5B40\u5B51\u5B55\u5B5A\u5B5B\u5B65\u5B69\u5B70\u5B73\u5B75\u5B78\u6588\u5B7A\u5B80\u5B83\u5BA6\u5BB8\u5BC3\u5BC7\u5BC9\u5BD4\u5BD0\u5BE4\u5BE6\u5BE2\u5BDE\u5BE5\u5BEB\u5BF0\u5BF6\u5BF3\u5C05\u5C07\u5C08\u5C0D\u5C13\u5C20\u5C22\u5C28\u5C38\u5C39\u5C41\u5C46\u5C4E\u5C53\u5C50\u5C4F\u5B71\u5C6C\u5C6E\u4E62\u5C76\u5C79\u5C8C\u5C91\u5C94\u599B\u5CAB\u5CBB\u5CB6\u5CBC\u5CB7\u5CC5\u5CBE\u5CC7\u5CD9\u5CE9\u5CFD\u5CFA\u5CED\u5D8C\u5CEA\u5D0B\u5D15\u5D17\u5D5C\u5D1F\u5D1B\u5D11\u5D14\u5D22\u5D1A\u5D19\u5D18\u5D4C\u5D52\u5D4E\u5D4B\u5D6C\u5D73\u5D76\u5D87\u5D84\u5D82\u5DA2\u5D9D\u5DAC\u5DAE\u5DBD\u5D90\u5DB7\u5DBC\u5DC9\u5DCD\u5DD3\u5DD2\u5DD6\u5DDB\u5DEB\u5DF2\u5DF5\u5E0B\u5E1A\u5E19\u5E11\u5E1B\u5E36\u5E37\u5E44\u5E43\u5E40\u5E4E\u5E57\u5E54\u5E5F\u5E62\u5E64\u5E47\u5E75\u5E76\u5E7A\u9EBC\u5E7F\u5EA0\u5EC1\u5EC2\u5EC8\u5ED0\u5ECF\u5ED6\u5EE3\u5EDD\u5EDA\u5EDB\u5EE2\u5EE1\u5EE8\u5EE9\u5EEC\u5EF1\u5EF3\u5EF0\u5EF4\u5EF8\u5EFE\u5F03\u5F09\u5F5D\u5F5C\u5F0B\u5F11\u5F16\u5F29\u5F2D\u5F38\u5F41\u5F48\u5F4C\u5F4E\u5F2F\u5F51\u5F56\u5F57\u5F59\u5F61\u5F6D\u5F73\u5F77\u5F83\u5F82\u5F7F\u5F8A\u5F88\u5F91\u5F87\u5F9E\u5F99\u5F98\u5FA0\u5FA8\u5FAD\u5FBC\u5FD6\u5FFB\u5FE4\u5FF8\u5FF1\u5FDD\u60B3\u5FFF\u6021\u6060\u6019\u6010\u6029\u600E\u6031\u601B\u6015\u602B\u6026\u600F\u603A\u605A\u6041\u606A\u6077\u605F\u604A\u6046\u604D\u6063\u6043\u6064\u6042\u606C\u606B\u6059\u6081\u608D\u60E7\u6083\u609A\u6084\u609B\u6096\u6097\u6092\u60A7\u608B\u60E1\u60B8\u60E0\u60D3\u60B4\u5FF0\u60BD\u60C6\u60B5\u60D8\u614D\u6115\u6106\u60F6\u60F7\u6100\u60F4\u60FA\u6103\u6121\u60FB\u60F1\u610D\u610E\u6147\u613E\u6128\u6127\u614A\u613F\u613C\u612C\u6134\u613D\u6142\u6144\u6173\u6177\u6158\u6159\u615A\u616B\u6174\u616F\u6165\u6171\u615F\u615D\u6153\u6175\u6199\u6196\u6187\u61AC\u6194\u619A\u618A\u6191\u61AB\u61AE\u61CC\u61CA\u61C9\u61F7\u61C8\u61C3\u61C6\u61BA\u61CB\u7F79\u61CD\u61E6\u61E3\u61F6\u61FA\u61F4\u61FF\u61FD\u61FC\u61FE\u6200\u6208\u6209\u620D\u620C\u6214\u621B\u621E\u6221\u622A\u622E\u6230\u6232\u6233\u6241\u624E\u625E\u6263\u625B\u6260\u6268\u627C\u6282\u6289\u627E\u6292\u6293\u6296\u62D4\u6283\u6294\u62D7\u62D1\u62BB\u62CF\u62FF\u62C6\u64D4\u62C8\u62DC\u62CC\u62CA\u62C2\u62C7\u629B\u62C9\u630C\u62EE\u62F1\u6327\u6302\u6308\u62EF\u62F5\u6350\u633E\u634D\u641C\u634F\u6396\u638E\u6380\u63AB\u6376\u63A3\u638F\u6389\u639F\u63B5\u636B\u6369\u63BE\u63E9\u63C0\u63C6\u63E3\u63C9\u63D2\u63F6\u63C4\u6416\u6434\u6406\u6413\u6426\u6436\u651D\u6417\u6428\u640F\u6467\u646F\u6476\u644E\u652A\u6495\u6493\u64A5\u64A9\u6488\u64BC\u64DA\u64D2\u64C5\u64C7\u64BB\u64D8\u64C2\u64F1\u64E7\u8209\u64E0\u64E1\u62AC\u64E3\u64EF\u652C\u64F6\u64F4\u64F2\u64FA\u6500\u64FD\u6518\u651C\u6505\u6524\u6523\u652B\u6534\u6535\u6537\u6536\u6538\u754B\u6548\u6556\u6555\u654D\u6558\u655E\u655D\u6572\u6578\u6582\u6583\u8B8A\u659B\u659F\u65AB\u65B7\u65C3\u65C6\u65C1\u65C4\u65CC\u65D2\u65DB\u65D9\u65E0\u65E1\u65F1\u6772\u660A\u6603\u65FB\u6773\u6635\u6636\u6634\u661C\u664F\u6644\u6649\u6641\u665E\u665D\u6664\u6667\u6668\u665F\u6662\u6670\u6683\u6688\u668E\u6689\u6684\u6698\u669D\u66C1\u66B9\u66C9\u66BE\u66BC\u66C4\u66B8\u66D6\u66DA\u66E0\u663F\u66E6\u66E9\u66F0\u66F5\u66F7\u670F\u6716\u671E\u6726\u6727\u9738\u672E\u673F\u6736\u6741\u6738\u6737\u6746\u675E\u6760\u6759\u6763\u6764\u6789\u6770\u67A9\u677C\u676A\u678C\u678B\u67A6\u67A1\u6785\u67B7\u67EF\u67B4\u67EC\u67B3\u67E9\u67B8\u67E4\u67DE\u67DD\u67E2\u67EE\u67B9\u67CE\u67C6\u67E7\u6A9C\u681E\u6846\u6829\u6840\u684D\u6832\u684E\u68B3\u682B\u6859\u6863\u6877\u687F\u689F\u688F\u68AD\u6894\u689D\u689B\u6883\u6AAE\u68B9\u6874\u68B5\u68A0\u68BA\u690F\u688D\u687E\u6901\u68CA\u6908\u68D8\u6922\u6926\u68E1\u690C\u68CD\u68D4\u68E7\u68D5\u6936\u6912\u6904\u68D7\u68E3\u6925\u68F9\u68E0\u68EF\u6928\u692A\u691A\u6923\u6921\u68C6\u6979\u6977\u695C\u6978\u696B\u6954\u697E\u696E\u6939\u6974\u693D\u6959\u6930\u6961\u695E\u695D\u6981\u696A\u69B2\u69AE\u69D0\u69BF\u69C1\u69D3\u69BE\u69CE\u5BE8\u69CA\u69DD\u69BB\u69C3\u69A7\u6A2E\u6991\u69A0\u699C\u6995\u69B4\u69DE\u69E8\u6A02\u6A1B\u69FF\u6B0A\u69F9\u69F2\u69E7\u6A05\u69B1\u6A1E\u69ED\u6A14\u69EB\u6A0A\u6A12\u6AC1\u6A23\u6A13\u6A44\u6A0C\u6A72\u6A36\u6A78\u6A47\u6A62\u6A59\u6A66\u6A48\u6A38\u6A22\u6A90\u6A8D\u6AA0\u6A84\u6AA2\u6AA3\u6A97\u8617\u6ABB\u6AC3\u6AC2\u6AB8\u6AB3\u6AAC\u6ADE\u6AD1\u6ADF\u6AAA\u6ADA\u6AEA\u6AFB\u6B05\u8616\u6AFA\u6B12\u6B16\u9B31\u6B1F\u6B38\u6B37\u76DC\u6B39\u98EE\u6B47\u6B43\u6B49\u6B50\u6B59\u6B54\u6B5B\u6B5F\u6B61\u6B78\u6B79\u6B7F\u6B80\u6B84\u6B83\u6B8D\u6B98\u6B95\u6B9E\u6BA4\u6BAA\u6BAB\u6BAF\u6BB2\u6BB1\u6BB3\u6BB7\u6BBC\u6BC6\u6BCB\u6BD3\u6BDF\u6BEC\u6BEB\u6BF3\u6BEF\u9EBE\u6C08\u6C13\u6C14\u6C1B\u6C24\u6C23\u6C5E\u6C55\u6C62\u6C6A\u6C82\u6C8D\u6C9A\u6C81\u6C9B\u6C7E\u6C68\u6C73\u6C92\u6C90\u6CC4\u6CF1\u6CD3\u6CBD\u6CD7\u6CC5\u6CDD\u6CAE\u6CB1\u6CBE\u6CBA\u6CDB\u6CEF\u6CD9\u6CEA\u6D1F\u884D\u6D36\u6D2B\u6D3D\u6D38\u6D19\u6D35\u6D33\u6D12\u6D0C\u6D63\u6D93\u6D64\u6D5A\u6D79\u6D59\u6D8E\u6D95\u6FE4\u6D85\u6DF9\u6E15\u6E0A\u6DB5\u6DC7\u6DE6\u6DB8\u6DC6\u6DEC\u6DDE\u6DCC\u6DE8\u6DD2\u6DC5\u6DFA\u6DD9\u6DE4\u6DD5\u6DEA\u6DEE\u6E2D\u6E6E\u6E2E\u6E19\u6E72\u6E5F\u6E3E\u6E23\u6E6B\u6E2B\u6E76\u6E4D\u6E1F\u6E43\u6E3A\u6E4E\u6E24\u6EFF\u6E1D\u6E38\u6E82\u6EAA\u6E98\u6EC9\u6EB7\u6ED3\u6EBD\u6EAF\u6EC4\u6EB2\u6ED4\u6ED5\u6E8F\u6EA5\u6EC2\u6E9F\u6F41\u6F11\u704C\u6EEC\u6EF8\u6EFE\u6F3F\u6EF2\u6F31\u6EEF\u6F32\u6ECC\u6F3E\u6F13\u6EF7\u6F86\u6F7A\u6F78\u6F81\u6F80\u6F6F\u6F5B\u6FF3\u6F6D\u6F82\u6F7C\u6F58\u6F8E\u6F91\u6FC2\u6F66\u6FB3\u6FA3\u6FA1\u6FA4\u6FB9\u6FC6\u6FAA\u6FDF\u6FD5\u6FEC\u6FD4\u6FD8\u6FF1\u6FEE\u6FDB\u7009\u700B\u6FFA\u7011\u7001\u700F\u6FFE\u701B\u701A\u6F74\u701D\u7018\u701F\u7030\u703E\u7032\u7051\u7063\u7099\u7092\u70AF\u70F1\u70AC\u70B8\u70B3\u70AE\u70DF\u70CB\u70DD\u70D9\u7109\u70FD\u711C\u7119\u7165\u7155\u7188\u7166\u7162\u714C\u7156\u716C\u718F\u71FB\u7184\u7195\u71A8\u71AC\u71D7\u71B9\u71BE\u71D2\u71C9\u71D4\u71CE\u71E0\u71EC\u71E7\u71F5\u71FC\u71F9\u71FF\u720D\u7210\u721B\u7228\u722D\u722C\u7230\u7232\u723B\u723C\u723F\u7240\u7246\u724B\u7258\u7274\u727E\u7282\u7281\u7287\u7292\u7296\u72A2\u72A7\u72B9\u72B2\u72C3\u72C6\u72C4\u72CE\u72D2\u72E2\u72E0\u72E1\u72F9\u72F7\u500F\u7317\u730A\u731C\u7316\u731D\u7334\u732F\u7329\u7325\u733E\u734E\u734F\u9ED8\u7357\u736A\u7368\u7370\u7378\u7375\u737B\u737A\u73C8\u73B3\u73CE\u73BB\u73C0\u73E5\u73EE\u73DE\u74A2\u7405\u746F\u7425\u73F8\u7432\u743A\u7455\u743F\u745F\u7459\u7441\u745C\u7469\u7470\u7463\u746A\u7476\u747E\u748B\u749E\u74A7\u74CA\u74CF\u74D4\u73F1\u74E0\u74E3\u74E7\u74E9\u74EE\u74F2\u74F0\u74F1\u74F8\u74F7\u7504\u7503\u7505\u750C\u750E\u750D\u7515\u7513\u751E\u7526\u752C\u753C\u7544\u754D\u754A\u7549\u755B\u7546\u755A\u7569\u7564\u7567\u756B\u756D\u7578\u7576\u7586\u7587\u7574\u758A\u7589\u7582\u7594\u759A\u759D\u75A5\u75A3\u75C2\u75B3\u75C3\u75B5\u75BD\u75B8\u75BC\u75B1\u75CD\u75CA\u75D2\u75D9\u75E3\u75DE\u75FE\u75FF\u75FC\u7601\u75F0\u75FA\u75F2\u75F3\u760B\u760D\u7609\u761F\u7627\u7620\u7621\u7622\u7624\u7634\u7630\u763B\u7647\u7648\u7646\u765C\u7658\u7661\u7662\u7668\u7669\u766A\u7667\u766C\u7670\u7672\u7676\u7678\u767C\u7680\u7683\u7688\u768B\u768E\u7696\u7693\u7699\u769A\u76B0\u76B4\u76B8\u76B9\u76BA\u76C2\u76CD\u76D6\u76D2\u76DE\u76E1\u76E5\u76E7\u76EA\u862F\u76FB\u7708\u7707\u7704\u7729\u7724\u771E\u7725\u7726\u771B\u7737\u7738\u7747\u775A\u7768\u776B\u775B\u7765\u777F\u777E\u7779\u778E\u778B\u7791\u77A0\u779E\u77B0\u77B6\u77B9\u77BF\u77BC\u77BD\u77BB\u77C7\u77CD\u77D7\u77DA\u77DC\u77E3\u77EE\u77FC\u780C\u7812\u7926\u7820\u792A\u7845\u788E\u7874\u7886\u787C\u789A\u788C\u78A3\u78B5\u78AA\u78AF\u78D1\u78C6\u78CB\u78D4\u78BE\u78BC\u78C5\u78CA\u78EC\u78E7\u78DA\u78FD\u78F4\u7907\u7912\u7911\u7919\u792C\u792B\u7940\u7960\u7957\u795F\u795A\u7955\u7953\u797A\u797F\u798A\u799D\u79A7\u9F4B\u79AA\u79AE\u79B3\u79B9\u79BA\u79C9\u79D5\u79E7\u79EC\u79E1\u79E3\u7A08\u7A0D\u7A18\u7A19\u7A20\u7A1F\u7980\u7A31\u7A3B\u7A3E\u7A37\u7A43\u7A57\u7A49\u7A61\u7A62\u7A69\u9F9D\u7A70\u7A79\u7A7D\u7A88\u7A97\u7A95\u7A98\u7A96\u7AA9\u7AC8\u7AB0\u7AB6\u7AC5\u7AC4\u7ABF\u9083\u7AC7\u7ACA\u7ACD\u7ACF\u7AD5\u7AD3\u7AD9\u7ADA\u7ADD\u7AE1\u7AE2\u7AE6\u7AED\u7AF0\u7B02\u7B0F\u7B0A\u7B06\u7B33\u7B18\u7B19\u7B1E\u7B35\u7B28\u7B36\u7B50\u7B7A\u7B04\u7B4D\u7B0B\u7B4C\u7B45\u7B75\u7B65\u7B74\u7B67\u7B70\u7B71\u7B6C\u7B6E\u7B9D\u7B98\u7B9F\u7B8D\u7B9C\u7B9A\u7B8B\u7B92\u7B8F\u7B5D\u7B99\u7BCB\u7BC1\u7BCC\u7BCF\u7BB4\u7BC6\u7BDD\u7BE9\u7C11\u7C14\u7BE6\u7BE5\u7C60\u7C00\u7C07\u7C13\u7BF3\u7BF7\u7C17\u7C0D\u7BF6\u7C23\u7C27\u7C2A\u7C1F\u7C37\u7C2B\u7C3D\u7C4C\u7C43\u7C54\u7C4F\u7C40\u7C50\u7C58\u7C5F\u7C64\u7C56\u7C65\u7C6C\u7C75\u7C83\u7C90\u7CA4\u7CAD\u7CA2\u7CAB\u7CA1\u7CA8\u7CB3\u7CB2\u7CB1\u7CAE\u7CB9\u7CBD\u7CC0\u7CC5\u7CC2\u7CD8\u7CD2\u7CDC\u7CE2\u9B3B\u7CEF\u7CF2\u7CF4\u7CF6\u7CFA\u7D06\u7D02\u7D1C\u7D15\u7D0A\u7D45\u7D4B\u7D2E\u7D32\u7D3F\u7D35\u7D46\u7D73\u7D56\u7D4E\u7D72\u7D68\u7D6E\u7D4F\u7D63\u7D93\u7D89\u7D5B\u7D8F\u7D7D\u7D9B\u7DBA\u7DAE\u7DA3\u7DB5\u7DC7\u7DBD\u7DAB\u7E3D\u7DA2\u7DAF\u7DDC\u7DB8\u7D9F\u7DB0\u7DD8\u7DDD\u7DE4\u7DDE\u7DFB\u7DF2\u7DE1\u7E05\u7E0A\u7E23\u7E21\u7E12\u7E31\u7E1F\u7E09\u7E0B\u7E22\u7E46\u7E66\u7E3B\u7E35\u7E39\u7E43\u7E37\u7E32\u7E3A\u7E67\u7E5D\u7E56\u7E5E\u7E59\u7E5A\u7E79\u7E6A\u7E69\u7E7C\u7E7B\u7E83\u7DD5\u7E7D\u8FAE\u7E7F\u7E88\u7E89\u7E8C\u7E92\u7E90\u7E93\u7E94\u7E96\u7E8E\u7E9B\u7E9C\u7F38\u7F3A\u7F45\u7F4C\u7F4D\u7F4E\u7F50\u7F51\u7F55\u7F54\u7F58\u7F5F\u7F60\u7F68\u7F69\u7F67\u7F78\u7F82\u7F86\u7F83\u7F88\u7F87\u7F8C\u7F94\u7F9E\u7F9D\u7F9A\u7FA3\u7FAF\u7FB2\u7FB9\u7FAE\u7FB6\u7FB8\u8B71\u7FC5\u7FC6\u7FCA\u7FD5\u7FD4\u7FE1\u7FE6\u7FE9\u7FF3\u7FF9\u98DC\u8006\u8004\u800B\u8012\u8018\u8019\u801C\u8021\u8028\u803F\u803B\u804A\u8046\u8052\u8058\u805A\u805F\u8062\u8068\u8073\u8072\u8070\u8076\u8079\u807D\u807F\u8084\u8086\u8085\u809B\u8093\u809A\u80AD\u5190\u80AC\u80DB\u80E5\u80D9\u80DD\u80C4\u80DA\u80D6\u8109\u80EF\u80F1\u811B\u8129\u8123\u812F\u814B\u968B\u8146\u813E\u8153\u8151\u80FC\u8171\u816E\u8165\u8166\u8174\u8183\u8188\u818A\u8180\u8182\u81A0\u8195\u81A4\u81A3\u815F\u8193\u81A9\u81B0\u81B5\u81BE\u81B8\u81BD\u81C0\u81C2\u81BA\u81C9\u81CD\u81D1\u81D9\u81D8\u81C8\u81DA\u81DF\u81E0\u81E7\u81FA\u81FB\u81FE\u8201\u8202\u8205\u8207\u820A\u820D\u8210\u8216\u8229\u822B\u8238\u8233\u8240\u8259\u8258\u825D\u825A\u825F\u8264\u8262\u8268\u826A\u826B\u822E\u8271\u8277\u8278\u827E\u828D\u8292\u82AB\u829F\u82BB\u82AC\u82E1\u82E3\u82DF\u82D2\u82F4\u82F3\u82FA\u8393\u8303\u82FB\u82F9\u82DE\u8306\u82DC\u8309\u82D9\u8335\u8334\u8316\u8332\u8331\u8340\u8339\u8350\u8345\u832F\u832B\u8317\u8318\u8385\u839A\u83AA\u839F\u83A2\u8396\u8323\u838E\u8387\u838A\u837C\u83B5\u8373\u8375\u83A0\u8389\u83A8\u83F4\u8413\u83EB\u83CE\u83FD\u8403\u83D8\u840B\u83C1\u83F7\u8407\u83E0\u83F2\u840D\u8422\u8420\u83BD\u8438\u8506\u83FB\u846D\u842A\u843C\u855A\u8484\u8477\u846B\u84AD\u846E\u8482\u8469\u8446\u842C\u846F\u8479\u8435\u84CA\u8462\u84B9\u84BF\u849F\u84D9\u84CD\u84BB\u84DA\u84D0\u84C1\u84C6\u84D6\u84A1\u8521\u84FF\u84F4\u8517\u8518\u852C\u851F\u8515\u8514\u84FC\u8540\u8563\u8558\u8548\u8541\u8602\u854B\u8555\u8580\u85A4\u8588\u8591\u858A\u85A8\u856D\u8594\u859B\u85EA\u8587\u859C\u8577\u857E\u8590\u85C9\u85BA\u85CF\u85B9\u85D0\u85D5\u85DD\u85E5\u85DC\u85F9\u860A\u8613\u860B\u85FE\u85FA\u8606\u8622\u861A\u8630\u863F\u864D\u4E55\u8654\u865F\u8667\u8671\u8693\u86A3\u86A9\u86AA\u868B\u868C\u86B6\u86AF\u86C4\u86C6\u86B0\u86C9\u8823\u86AB\u86D4\u86DE\u86E9\u86EC\u86DF\u86DB\u86EF\u8712\u8706\u8708\u8700\u8703\u86FB\u8711\u8709\u870D\u86F9\u870A\u8734\u873F\u8737\u873B\u8725\u8729\u871A\u8760\u875F\u8778\u874C\u874E\u8774\u8757\u8768\u876E\u8759\u8753\u8763\u876A\u8805\u87A2\u879F\u8782\u87AF\u87CB\u87BD\u87C0\u87D0\u96D6\u87AB\u87C4\u87B3\u87C7\u87C6\u87BB\u87EF\u87F2\u87E0\u880F\u880D\u87FE\u87F6\u87F7\u880E\u87D2\u8811\u8816\u8815\u8822\u8821\u8831\u8836\u8839\u8827\u883B\u8844\u8842\u8852\u8859\u885E\u8862\u886B\u8881\u887E\u889E\u8875\u887D\u88B5\u8872\u8882\u8897\u8892\u88AE\u8899\u88A2\u888D\u88A4\u88B0\u88BF\u88B1\u88C3\u88C4\u88D4\u88D8\u88D9\u88DD\u88F9\u8902\u88FC\u88F4\u88E8\u88F2\u8904\u890C\u890A\u8913\u8943\u891E\u8925\u892A\u892B\u8941\u8944\u893B\u8936\u8938\u894C\u891D\u8960\u895E\u8966\u8964\u896D\u896A\u896F\u8974\u8977\u897E\u8983\u8988\u898A\u8993\u8998\u89A1\u89A9\u89A6\u89AC\u89AF\u89B2\u89BA\u89BD\u89BF\u89C0\u89DA\u89DC\u89DD\u89E7\u89F4\u89F8\u8A03\u8A16\u8A10\u8A0C\u8A1B\u8A1D\u8A25\u8A36\u8A41\u8A5B\u8A52\u8A46\u8A48\u8A7C\u8A6D\u8A6C\u8A62\u8A85\u8A82\u8A84\u8AA8\u8AA1\u8A91\u8AA5\u8AA6\u8A9A\u8AA3\u8AC4\u8ACD\u8AC2\u8ADA\u8AEB\u8AF3\u8AE7\u8AE4\u8AF1\u8B14\u8AE0\u8AE2\u8AF7\u8ADE\u8ADB\u8B0C\u8B07\u8B1A\u8AE1\u8B16\u8B10\u8B17\u8B20\u8B33\u97AB\u8B26\u8B2B\u8B3E\u8B28\u8B41\u8B4C\u8B4F\u8B4E\u8B49\u8B56\u8B5B\u8B5A\u8B6B\u8B5F\u8B6C\u8B6F\u8B74\u8B7D\u8B80\u8B8C\u8B8E\u8B92\u8B93\u8B96\u8B99\u8B9A\u8C3A\u8C41\u8C3F\u8C48\u8C4C\u8C4E\u8C50\u8C55\u8C62\u8C6C\u8C78\u8C7A\u8C82\u8C89\u8C85\u8C8A\u8C8D\u8C8E\u8C94\u8C7C\u8C98\u621D\u8CAD\u8CAA\u8CBD\u8CB2\u8CB3\u8CAE\u8CB6\u8CC8\u8CC1\u8CE4\u8CE3\u8CDA\u8CFD\u8CFA\u8CFB\u8D04\u8D05\u8D0A\u8D07\u8D0F\u8D0D\u8D10\u9F4E\u8D13\u8CCD\u8D14\u8D16\u8D67\u8D6D\u8D71\u8D73\u8D81\u8D99\u8DC2\u8DBE\u8DBA\u8DCF\u8DDA\u8DD6\u8DCC\u8DDB\u8DCB\u8DEA\u8DEB\u8DDF\u8DE3\u8DFC\u8E08\u8E09\u8DFF\u8E1D\u8E1E\u8E10\u8E1F\u8E42\u8E35\u8E30\u8E34\u8E4A\u8E47\u8E49\u8E4C\u8E50\u8E48\u8E59\u8E64\u8E60\u8E2A\u8E63\u8E55\u8E76\u8E72\u8E7C\u8E81\u8E87\u8E85\u8E84\u8E8B\u8E8A\u8E93\u8E91\u8E94\u8E99\u8EAA\u8EA1\u8EAC\u8EB0\u8EC6\u8EB1\u8EBE\u8EC5\u8EC8\u8ECB\u8EDB\u8EE3\u8EFC\u8EFB\u8EEB\u8EFE\u8F0A\u8F05\u8F15\u8F12\u8F19\u8F13\u8F1C\u8F1F\u8F1B\u8F0C\u8F26\u8F33\u8F3B\u8F39\u8F45\u8F42\u8F3E\u8F4C\u8F49\u8F46\u8F4E\u8F57\u8F5C\u8F62\u8F63\u8F64\u8F9C\u8F9F\u8FA3\u8FAD\u8FAF\u8FB7\u8FDA\u8FE5\u8FE2\u8FEA\u8FEF\u9087\u8FF4\u9005\u8FF9\u8FFA\u9011\u9015\u9021\u900D\u901E\u9016\u900B\u9027\u9036\u9035\u9039\u8FF8\u904F\u9050\u9051\u9052\u900E\u9049\u903E\u9056\u9058\u905E\u9068\u906F\u9076\u96A8\u9072\u9082\u907D\u9081\u9080\u908A\u9089\u908F\u90A8\u90AF\u90B1\u90B5\u90E2\u90E4\u6248\u90DB\u9102\u9112\u9119\u9132\u9130\u914A\u9156\u9158\u9163\u9165\u9169\u9173\u9172\u918B\u9189\u9182\u91A2\u91AB\u91AF\u91AA\u91B5\u91B4\u91BA\u91C0\u91C1\u91C9\u91CB\u91D0\u91D6\u91DF\u91E1\u91DB\u91FC\u91F5\u91F6\u921E\u91FF\u9214\u922C\u9215\u9211\u925E\u9257\u9245\u9249\u9264\u9248\u9295\u923F\u924B\u9250\u929C\u9296\u9293\u929B\u925A\u92CF\u92B9\u92B7\u92E9\u930F\u92FA\u9344\u932E\u9319\u9322\u931A\u9323\u933A\u9335\u933B\u935C\u9360\u937C\u936E\u9356\u93B0\u93AC\u93AD\u9394\u93B9\u93D6\u93D7\u93E8\u93E5\u93D8\u93C3\u93DD\u93D0\u93C8\u93E4\u941A\u9414\u9413\u9403\u9407\u9410\u9436\u942B\u9435\u9421\u943A\u9441\u9452\u9444\u945B\u9460\u9462\u945E\u946A\u9229\u9470\u9475\u9477\u947D\u945A\u947C\u947E\u9481\u947F\u9582\u9587\u958A\u9594\u9596\u9598\u9599\u95A0\u95A8\u95A7\u95AD\u95BC\u95BB\u95B9\u95BE\u95CA\u6FF6\u95C3\u95CD\u95CC\u95D5\u95D4\u95D6\u95DC\u95E1\u95E5\u95E2\u9621\u9628\u962E\u962F\u9642\u964C\u964F\u964B\u9677\u965C\u965E\u965D\u965F\u9666\u9672\u966C\u968D\u9698\u9695\u9697\u96AA\u96A7\u96B1\u96B2\u96B0\u96B4\u96B6\u96B8\u96B9\u96CE\u96CB\u96C9\u96CD\u894D\u96DC\u970D\u96D5\u96F9\u9704\u9706\u9708\u9713\u970E\u9711\u970F\u9716\u9719\u9724\u972A\u9730\u9739\u973D\u973E\u9744\u9746\u9748\u9742\u9749\u975C\u9760\u9764\u9766\u9768\u52D2\u976B\u9771\u9779\u9785\u977C\u9781\u977A\u9786\u978B\u978F\u9790\u979C\u97A8\u97A6\u97A3\u97B3\u97B4\u97C3\u97C6\u97C8\u97CB\u97DC\u97ED\u9F4F\u97F2\u7ADF\u97F6\u97F5\u980F\u980C\u9838\u9824\u9821\u9837\u983D\u9846\u984F\u984B\u986B\u986F\u9870\u9871\u9874\u9873\u98AA\u98AF\u98B1\u98B6\u98C4\u98C3\u98C6\u98E9\u98EB\u9903\u9909\u9912\u9914\u9918\u9921\u991D\u991E\u9924\u9920\u992C\u992E\u993D\u993E\u9942\u9949\u9945\u9950\u994B\u9951\u9952\u994C\u9955\u9997\u9998\u99A5\u99AD\u99AE\u99BC\u99DF\u99DB\u99DD\u99D8\u99D1\u99ED\u99EE\u99F1\u99F2\u99FB\u99F8\u9A01\u9A0F\u9A05\u99E2\u9A19\u9A2B\u9A37\u9A45\u9A42\u9A40\u9A43\u9A3E\u9A55\u9A4D\u9A5B\u9A57\u9A5F\u9A62\u9A65\u9A64\u9A69\u9A6B\u9A6A\u9AAD\u9AB0\u9ABC\u9AC0\u9ACF\u9AD1\u9AD3\u9AD4\u9ADE\u9ADF\u9AE2\u9AE3\u9AE6\u9AEF\u9AEB\u9AEE\u9AF4\u9AF1\u9AF7\u9AFB\u9B06\u9B18\u9B1A\u9B1F\u9B22\u9B23\u9B25\u9B27\u9B28\u9B29\u9B2A\u9B2E\u9B2F\u9B32\u9B44\u9B43\u9B4F\u9B4D\u9B4E\u9B51\u9B58\u9B74\u9B93\u9B83\u9B91\u9B96\u9B97\u9B9F\u9BA0\u9BA8\u9BB4\u9BC0\u9BCA\u9BB9\u9BC6\u9BCF\u9BD1\u9BD2\u9BE3\u9BE2\u9BE4\u9BD4\u9BE1\u9C3A\u9BF2\u9BF1\u9BF0\u9C15\u9C14\u9C09\u9C13\u9C0C\u9C06\u9C08\u9C12\u9C0A\u9C04\u9C2E\u9C1B\u9C25\u9C24\u9C21\u9C30\u9C47\u9C32\u9C46\u9C3E\u9C5A\u9C60\u9C67\u9C76\u9C78\u9CE7\u9CEC\u9CF0\u9D09\u9D08\u9CEB\u9D03\u9D06\u9D2A\u9D26\u9DAF\u9D23\u9D1F\u9D44\u9D15\u9D12\u9D41\u9D3F\u9D3E\u9D46\u9D48\u9D5D\u9D5E\u9D64\u9D51\u9D50\u9D59\u9D72\u9D89\u9D87\u9DAB\u9D6F\u9D7A\u9D9A\u9DA4\u9DA9\u9DB2\u9DC4\u9DC1\u9DBB\u9DB8\u9DBA\u9DC6\u9DCF\u9DC2\u9DD9\u9DD3\u9DF8\u9DE6\u9DED\u9DEF\u9DFD\u9E1A\u9E1B\u9E1E\u9E75\u9E79\u9E7D\u9E81\u9E88\u9E8B\u9E8C\u9E92\u9E95\u9E91\u9E9D\u9EA5\u9EA9\u9EB8\u9EAA\u9EAD\u9761\u9ECC\u9ECE\u9ECF\u9ED0\u9ED4\u9EDC\u9EDE\u9EDD\u9EE0\u9EE5\u9EE8\u9EEF\u9EF4\u9EF6\u9EF7\u9EF9\u9EFB\u9EFC\u9EFD\u9F07\u9F08\u76B7\u9F15\u9F21\u9F2C\u9F3E\u9F4A\u9F52\u9F54\u9F63\u9F5F\u9F60\u9F61\u9F66\u9F67\u9F6C\u9F6A\u9F77\u9F72\u9F76\u9F95\u9F9C\u9FA0\u582F\u69C7\u9059\u7464\u51DC\u7199\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u7E8A\u891C\u9348\u9288\u84DC\u4FC9\u70BB\u6631\u68C8\u92F9\u66FB\u5F45\u4E28\u4EE1\u4EFC\u4F00\u4F03\u4F39\u4F56\u4F92\u4F8A\u4F9A\u4F94\u4FCD\u5040\u5022\u4FFF\u501E\u5046\u5070\u5042\u5094\u50F4\u50D8\u514A\u5164\u519D\u51BE\u51EC\u5215\u529C\u52A6\u52C0\u52DB\u5300\u5307\u5324\u5372\u5393\u53B2\u53DD\uFA0E\u549C\u548A\u54A9\u54FF\u5586\u5759\u5765\u57AC\u57C8\u57C7\uFA0F\uFA10\u589E\u58B2\u590B\u5953\u595B\u595D\u5963\u59A4\u59BA\u5B56\u5BC0\u752F\u5BD8\u5BEC\u5C1E\u5CA6\u5CBA\u5CF5\u5D27\u5D53\uFA11\u5D42\u5D6D\u5DB8\u5DB9\u5DD0\u5F21\u5F34\u5F67\u5FB7\u5FDE\u605D\u6085\u608A\u60DE\u60D5\u6120\u60F2\u6111\u6137\u6130\u6198\u6213\u62A6\u63F5\u6460\u649D\u64CE\u654E\u6600\u6615\u663B\u6609\u662E\u661E\u6624\u6665\u6657\u6659\uFA12\u6673\u6699\u66A0\u66B2\u66BF\u66FA\u670E\uF929\u6766\u67BB\u6852\u67C0\u6801\u6844\u68CF\uFA13\u6968\uFA14\u6998\u69E2\u6A30\u6A6B\u6A46\u6A73\u6A7E\u6AE2\u6AE4\u6BD6\u6C3F\u6C5C\u6C86\u6C6F\u6CDA\u6D04\u6D87\u6D6F\u6D96\u6DAC\u6DCF\u6DF8\u6DF2\u6DFC\u6E39\u6E5C\u6E27\u6E3C\u6EBF\u6F88\u6FB5\u6FF5\u7005\u7007\u7028\u7085\u70AB\u710F\u7104\u715C\u7146\u7147\uFA15\u71C1\u71FE\u72B1\u72BE\u7324\uFA16\u7377\u73BD\u73C9\u73D6\u73E3\u73D2\u7407\u73F5\u7426\u742A\u7429\u742E\u7462\u7489\u749F\u7501\u756F\u7682\u769C\u769E\u769B\u76A6\uFA17\u7746\u52AF\u7821\u784E\u7864\u787A\u7930\uFA18\uFA19\uFA1A\u7994\uFA1B\u799B\u7AD1\u7AE7\uFA1C\u7AEB\u7B9E\uFA1D\u7D48\u7D5C\u7DB7\u7DA0\u7DD6\u7E52\u7F47\u7FA1\uFA1E\u8301\u8362\u837F\u83C7\u83F6\u8448\u84B4\u8553\u8559\u856B\uFA1F\u85B0\uFA20\uFA21\u8807\u88F5\u8A12\u8A37\u8A79\u8AA7\u8ABE\u8ADF\uFA22\u8AF6\u8B53\u8B7F\u8CF0\u8CF4\u8D12\u8D76\uFA23\u8ECF\uFA24\uFA25\u9067\u90DE\uFA26\u9115\u9127\u91DA\u91D7\u91DE\u91ED\u91EE\u91E4\u91E5\u9206\u9210\u920A\u923A\u9240\u923C\u924E\u9259\u9251\u9239\u9267\u92A7\u9277\u9278\u92E7\u92D7\u92D9\u92D0\uFA27\u92D5\u92E0\u92D3\u9325\u9321\u92FB\uFA28\u931E\u92FF\u931D\u9302\u9370\u9357\u93A4\u93C6\u93DE\u93F8\u9431\u9445\u9448\u9592\uF9DC\uFA29\u969D\u96AF\u9733\u973B\u9743\u974D\u974F\u9751\u9755\u9857\u9865\uFA2A\uFA2B\u9927\uFA2C\u999E\u9A4E\u9AD9\u9ADC\u9B75\u9B72\u9B8F\u9BB1\u9BBB\u9C00\u9D70\u9D6B\uFA2D\u9E19\u9ED1\x00\x00\u2170\u2171\u2172\u2173\u2174\u2175\u2176\u2177\u2178\u2179\uFFE2\uFFE4\uFF07\uFF02\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\uE000\uE001\uE002\uE003\uE004\uE005\uE006\uE007\uE008\uE009\uE00A\uE00B\uE00C\uE00D\uE00E\uE00F\uE010\uE011\uE012\uE013\uE014\uE015\uE016\uE017\uE018\uE019\uE01A\uE01B\uE01C\uE01D\uE01E\uE01F\uE020\uE021\uE022\uE023\uE024\uE025\uE026\uE027\uE028\uE029\uE02A\uE02B\uE02C\uE02D\uE02E\uE02F\uE030\uE031\uE032\uE033\uE034\uE035\uE036\uE037\uE038\uE039\uE03A\uE03B\uE03C\uE03D\uE03E\uE03F\uE040\uE041\uE042\uE043\uE044\uE045\uE046\uE047\uE048\uE049\uE04A\uE04B\uE04C\uE04D\uE04E\uE04F\uE050\uE051\uE052\uE053\uE054\uE055\uE056\uE057\uE058\uE059\uE05A\uE05B\uE05C\uE05D\uE05E\uE05F\uE060\uE061\uE062\uE063\uE064\uE065\uE066\uE067\uE068\uE069\uE06A\uE06B\uE06C\uE06D\uE06E\uE06F\uE070\uE071\uE072\uE073\uE074\uE075\uE076\uE077\uE078\uE079\uE07A\uE07B\uE07C\uE07D\uE07E\uE07F\uE080\uE081\uE082\uE083\uE084\uE085\uE086\uE087\uE088\uE089\uE08A\uE08B\uE08C\uE08D\uE08E\uE08F\uE090\uE091\uE092\uE093\uE094\uE095\uE096\uE097\uE098\uE099\uE09A\uE09B\uE09C\uE09D\uE09E\uE09F\uE0A0\uE0A1\uE0A2\uE0A3\uE0A4\uE0A5\uE0A6\uE0A7\uE0A8\uE0A9\uE0AA\uE0AB\uE0AC\uE0AD\uE0AE\uE0AF\uE0B0\uE0B1\uE0B2\uE0B3\uE0B4\uE0B5\uE0B6\uE0B7\uE0B8\uE0B9\uE0BA\uE0BB\uE0BC\uE0BD\uE0BE\uE0BF\uE0C0\uE0C1\uE0C2\uE0C3\uE0C4\uE0C5\uE0C6\uE0C7\uE0C8\uE0C9\uE0CA\uE0CB\uE0CC\uE0CD\uE0CE\uE0CF\uE0D0\uE0D1\uE0D2\uE0D3\uE0D4\uE0D5\uE0D6\uE0D7\uE0D8\uE0D9\uE0DA\uE0DB\uE0DC\uE0DD\uE0DE\uE0DF\uE0E0\uE0E1\uE0E2\uE0E3\uE0E4\uE0E5\uE0E6\uE0E7\uE0E8\uE0E9\uE0EA\uE0EB\uE0EC\uE0ED\uE0EE\uE0EF\uE0F0\uE0F1\uE0F2\uE0F3\uE0F4\uE0F5\uE0F6\uE0F7\uE0F8\uE0F9\uE0FA\uE0FB\uE0FC\uE0FD\uE0FE\uE0FF\uE100\uE101\uE102\uE103\uE104\uE105\uE106\uE107\uE108\uE109\uE10A\uE10B\uE10C\uE10D\uE10E\uE10F\uE110\uE111\uE112\uE113\uE114\uE115\uE116\uE117\uE118\uE119\uE11A\uE11B\uE11C\uE11D\uE11E\uE11F\uE120\uE121\uE122\uE123\uE124\uE125\uE126\uE127\uE128\uE129\uE12A\uE12B\uE12C\uE12D\uE12E\uE12F\uE130\uE131\uE132\uE133\uE134\uE135\uE136\uE137\uE138\uE139\uE13A\uE13B\uE13C\uE13D\uE13E\uE13F\uE140\uE141\uE142\uE143\uE144\uE145\uE146\uE147\uE148\uE149\uE14A\uE14B\uE14C\uE14D\uE14E\uE14F\uE150\uE151\uE152\uE153\uE154\uE155\uE156\uE157\uE158\uE159\uE15A\uE15B\uE15C\uE15D\uE15E\uE15F\uE160\uE161\uE162\uE163\uE164\uE165\uE166\uE167\uE168\uE169\uE16A\uE16B\uE16C\uE16D\uE16E\uE16F\uE170\uE171\uE172\uE173\uE174\uE175\uE176\uE177\uE178\uE179\uE17A\uE17B\uE17C\uE17D\uE17E\uE17F\uE180\uE181\uE182\uE183\uE184\uE185\uE186\uE187\uE188\uE189\uE18A\uE18B\uE18C\uE18D\uE18E\uE18F\uE190\uE191\uE192\uE193\uE194\uE195\uE196\uE197\uE198\uE199\uE19A\uE19B\uE19C\uE19D\uE19E\uE19F\uE1A0\uE1A1\uE1A2\uE1A3\uE1A4\uE1A5\uE1A6\uE1A7\uE1A8\uE1A9\uE1AA\uE1AB\uE1AC\uE1AD\uE1AE\uE1AF\uE1B0\uE1B1\uE1B2\uE1B3\uE1B4\uE1B5\uE1B6\uE1B7\uE1B8\uE1B9\uE1BA\uE1BB\uE1BC\uE1BD\uE1BE\uE1BF\uE1C0\uE1C1\uE1C2\uE1C3\uE1C4\uE1C5\uE1C6\uE1C7\uE1C8\uE1C9\uE1CA\uE1CB\uE1CC\uE1CD\uE1CE\uE1CF\uE1D0\uE1D1\uE1D2\uE1D3\uE1D4\uE1D5\uE1D6\uE1D7\uE1D8\uE1D9\uE1DA\uE1DB\uE1DC\uE1DD\uE1DE\uE1DF\uE1E0\uE1E1\uE1E2\uE1E3\uE1E4\uE1E5\uE1E6\uE1E7\uE1E8\uE1E9\uE1EA\uE1EB\uE1EC\uE1ED\uE1EE\uE1EF\uE1F0\uE1F1\uE1F2\uE1F3\uE1F4\uE1F5\uE1F6\uE1F7\uE1F8\uE1F9\uE1FA\uE1FB\uE1FC\uE1FD\uE1FE\uE1FF\uE200\uE201\uE202\uE203\uE204\uE205\uE206\uE207\uE208\uE209\uE20A\uE20B\uE20C\uE20D\uE20E\uE20F\uE210\uE211\uE212\uE213\uE214\uE215\uE216\uE217\uE218\uE219\uE21A\uE21B\uE21C\uE21D\uE21E\uE21F\uE220\uE221\uE222\uE223\uE224\uE225\uE226\uE227\uE228\uE229\uE22A\uE22B\uE22C\uE22D\uE22E\uE22F\uE230\uE231\uE232\uE233\uE234\uE235\uE236\uE237\uE238\uE239\uE23A\uE23B\uE23C\uE23D\uE23E\uE23F\uE240\uE241\uE242\uE243\uE244\uE245\uE246\uE247\uE248\uE249\uE24A\uE24B\uE24C\uE24D\uE24E\uE24F\uE250\uE251\uE252\uE253\uE254\uE255\uE256\uE257\uE258\uE259\uE25A\uE25B\uE25C\uE25D\uE25E\uE25F\uE260\uE261\uE262\uE263\uE264\uE265\uE266\uE267\uE268\uE269\uE26A\uE26B\uE26C\uE26D\uE26E\uE26F\uE270\uE271\uE272\uE273\uE274\uE275\uE276\uE277\uE278\uE279\uE27A\uE27B\uE27C\uE27D\uE27E\uE27F\uE280\uE281\uE282\uE283\uE284\uE285\uE286\uE287\uE288\uE289\uE28A\uE28B\uE28C\uE28D\uE28E\uE28F\uE290\uE291\uE292\uE293\uE294\uE295\uE296\uE297\uE298\uE299\uE29A\uE29B\uE29C\uE29D\uE29E\uE29F\uE2A0\uE2A1\uE2A2\uE2A3\uE2A4\uE2A5\uE2A6\uE2A7\uE2A8\uE2A9\uE2AA\uE2AB\uE2AC\uE2AD\uE2AE\uE2AF\uE2B0\uE2B1\uE2B2\uE2B3\uE2B4\uE2B5\uE2B6\uE2B7\uE2B8\uE2B9\uE2BA\uE2BB\uE2BC\uE2BD\uE2BE\uE2BF\uE2C0\uE2C1\uE2C2\uE2C3\uE2C4\uE2C5\uE2C6\uE2C7\uE2C8\uE2C9\uE2CA\uE2CB\uE2CC\uE2CD\uE2CE\uE2CF\uE2D0\uE2D1\uE2D2\uE2D3\uE2D4\uE2D5\uE2D6\uE2D7\uE2D8\uE2D9\uE2DA\uE2DB\uE2DC\uE2DD\uE2DE\uE2DF\uE2E0\uE2E1\uE2E2\uE2E3\uE2E4\uE2E5\uE2E6\uE2E7\uE2E8\uE2E9\uE2EA\uE2EB\uE2EC\uE2ED\uE2EE\uE2EF\uE2F0\uE2F1\uE2F2\uE2F3\uE2F4\uE2F5\uE2F6\uE2F7\uE2F8\uE2F9\uE2FA\uE2FB\uE2FC\uE2FD\uE2FE\uE2FF\uE300\uE301\uE302\uE303\uE304\uE305\uE306\uE307\uE308\uE309\uE30A\uE30B\uE30C\uE30D\uE30E\uE30F\uE310\uE311\uE312\uE313\uE314\uE315\uE316\uE317\uE318\uE319\uE31A\uE31B\uE31C\uE31D\uE31E\uE31F\uE320\uE321\uE322\uE323\uE324\uE325\uE326\uE327\uE328\uE329\uE32A\uE32B\uE32C\uE32D\uE32E\uE32F\uE330\uE331\uE332\uE333\uE334\uE335\uE336\uE337\uE338\uE339\uE33A\uE33B\uE33C\uE33D\uE33E\uE33F\uE340\uE341\uE342\uE343\uE344\uE345\uE346\uE347\uE348\uE349\uE34A\uE34B\uE34C\uE34D\uE34E\uE34F\uE350\uE351\uE352\uE353\uE354\uE355\uE356\uE357\uE358\uE359\uE35A\uE35B\uE35C\uE35D\uE35E\uE35F\uE360\uE361\uE362\uE363\uE364\uE365\uE366\uE367\uE368\uE369\uE36A\uE36B\uE36C\uE36D\uE36E\uE36F\uE370\uE371\uE372\uE373\uE374\uE375\uE376\uE377\uE378\uE379\uE37A\uE37B\uE37C\uE37D\uE37E\uE37F\uE380\uE381\uE382\uE383\uE384\uE385\uE386\uE387\uE388\uE389\uE38A\uE38B\uE38C\uE38D\uE38E\uE38F\uE390\uE391\uE392\uE393\uE394\uE395\uE396\uE397\uE398\uE399\uE39A\uE39B\uE39C\uE39D\uE39E\uE39F\uE3A0\uE3A1\uE3A2\uE3A3\uE3A4\uE3A5\uE3A6\uE3A7\uE3A8\uE3A9\uE3AA\uE3AB\uE3AC\uE3AD\uE3AE\uE3AF\uE3B0\uE3B1\uE3B2\uE3B3\uE3B4\uE3B5\uE3B6\uE3B7\uE3B8\uE3B9\uE3BA\uE3BB\uE3BC\uE3BD\uE3BE\uE3BF\uE3C0\uE3C1\uE3C2\uE3C3\uE3C4\uE3C5\uE3C6\uE3C7\uE3C8\uE3C9\uE3CA\uE3CB\uE3CC\uE3CD\uE3CE\uE3CF\uE3D0\uE3D1\uE3D2\uE3D3\uE3D4\uE3D5\uE3D6\uE3D7\uE3D8\uE3D9\uE3DA\uE3DB\uE3DC\uE3DD\uE3DE\uE3DF\uE3E0\uE3E1\uE3E2\uE3E3\uE3E4\uE3E5\uE3E6\uE3E7\uE3E8\uE3E9\uE3EA\uE3EB\uE3EC\uE3ED\uE3EE\uE3EF\uE3F0\uE3F1\uE3F2\uE3F3\uE3F4\uE3F5\uE3F6\uE3F7\uE3F8\uE3F9\uE3FA\uE3FB\uE3FC\uE3FD\uE3FE\uE3FF\uE400\uE401\uE402\uE403\uE404\uE405\uE406\uE407\uE408\uE409\uE40A\uE40B\uE40C\uE40D\uE40E\uE40F\uE410\uE411\uE412\uE413\uE414\uE415\uE416\uE417\uE418\uE419\uE41A\uE41B\uE41C\uE41D\uE41E\uE41F\uE420\uE421\uE422\uE423\uE424\uE425\uE426\uE427\uE428\uE429\uE42A\uE42B\uE42C\uE42D\uE42E\uE42F\uE430\uE431\uE432\uE433\uE434\uE435\uE436\uE437\uE438\uE439\uE43A\uE43B\uE43C\uE43D\uE43E\uE43F\uE440\uE441\uE442\uE443\uE444\uE445\uE446\uE447\uE448\uE449\uE44A\uE44B\uE44C\uE44D\uE44E\uE44F\uE450\uE451\uE452\uE453\uE454\uE455\uE456\uE457\uE458\uE459\uE45A\uE45B\uE45C\uE45D\uE45E\uE45F\uE460\uE461\uE462\uE463\uE464\uE465\uE466\uE467\uE468\uE469\uE46A\uE46B\uE46C\uE46D\uE46E\uE46F\uE470\uE471\uE472\uE473\uE474\uE475\uE476\uE477\uE478\uE479\uE47A\uE47B\uE47C\uE47D\uE47E\uE47F\uE480\uE481\uE482\uE483\uE484\uE485\uE486\uE487\uE488\uE489\uE48A\uE48B\uE48C\uE48D\uE48E\uE48F\uE490\uE491\uE492\uE493\uE494\uE495\uE496\uE497\uE498\uE499\uE49A\uE49B\uE49C\uE49D\uE49E\uE49F\uE4A0\uE4A1\uE4A2\uE4A3\uE4A4\uE4A5\uE4A6\uE4A7\uE4A8\uE4A9\uE4AA\uE4AB\uE4AC\uE4AD\uE4AE\uE4AF\uE4B0\uE4B1\uE4B2\uE4B3\uE4B4\uE4B5\uE4B6\uE4B7\uE4B8\uE4B9\uE4BA\uE4BB\uE4BC\uE4BD\uE4BE\uE4BF\uE4C0\uE4C1\uE4C2\uE4C3\uE4C4\uE4C5\uE4C6\uE4C7\uE4C8\uE4C9\uE4CA\uE4CB\uE4CC\uE4CD\uE4CE\uE4CF\uE4D0\uE4D1\uE4D2\uE4D3\uE4D4\uE4D5\uE4D6\uE4D7\uE4D8\uE4D9\uE4DA\uE4DB\uE4DC\uE4DD\uE4DE\uE4DF\uE4E0\uE4E1\uE4E2\uE4E3\uE4E4\uE4E5\uE4E6\uE4E7\uE4E8\uE4E9\uE4EA\uE4EB\uE4EC\uE4ED\uE4EE\uE4EF\uE4F0\uE4F1\uE4F2\uE4F3\uE4F4\uE4F5\uE4F6\uE4F7\uE4F8\uE4F9\uE4FA\uE4FB\uE4FC\uE4FD\uE4FE\uE4FF\uE500\uE501\uE502\uE503\uE504\uE505\uE506\uE507\uE508\uE509\uE50A\uE50B\uE50C\uE50D\uE50E\uE50F\uE510\uE511\uE512\uE513\uE514\uE515\uE516\uE517\uE518\uE519\uE51A\uE51B\uE51C\uE51D\uE51E\uE51F\uE520\uE521\uE522\uE523\uE524\uE525\uE526\uE527\uE528\uE529\uE52A\uE52B\uE52C\uE52D\uE52E\uE52F\uE530\uE531\uE532\uE533\uE534\uE535\uE536\uE537\uE538\uE539\uE53A\uE53B\uE53C\uE53D\uE53E\uE53F\uE540\uE541\uE542\uE543\uE544\uE545\uE546\uE547\uE548\uE549\uE54A\uE54B\uE54C\uE54D\uE54E\uE54F\uE550\uE551\uE552\uE553\uE554\uE555\uE556\uE557\uE558\uE559\uE55A\uE55B\uE55C\uE55D\uE55E\uE55F\uE560\uE561\uE562\uE563\uE564\uE565\uE566\uE567\uE568\uE569\uE56A\uE56B\uE56C\uE56D\uE56E\uE56F\uE570\uE571\uE572\uE573\uE574\uE575\uE576\uE577\uE578\uE579\uE57A\uE57B\uE57C\uE57D\uE57E\uE57F\uE580\uE581\uE582\uE583\uE584\uE585\uE586\uE587\uE588\uE589\uE58A\uE58B\uE58C\uE58D\uE58E\uE58F\uE590\uE591\uE592\uE593\uE594\uE595\uE596\uE597\uE598\uE599\uE59A\uE59B\uE59C\uE59D\uE59E\uE59F\uE5A0\uE5A1\uE5A2\uE5A3\uE5A4\uE5A5\uE5A6\uE5A7\uE5A8\uE5A9\uE5AA\uE5AB\uE5AC\uE5AD\uE5AE\uE5AF\uE5B0\uE5B1\uE5B2\uE5B3\uE5B4\uE5B5\uE5B6\uE5B7\uE5B8\uE5B9\uE5BA\uE5BB\uE5BC\uE5BD\uE5BE\uE5BF\uE5C0\uE5C1\uE5C2\uE5C3\uE5C4\uE5C5\uE5C6\uE5C7\uE5C8\uE5C9\uE5CA\uE5CB\uE5CC\uE5CD\uE5CE\uE5CF\uE5D0\uE5D1\uE5D2\uE5D3\uE5D4\uE5D5\uE5D6\uE5D7\uE5D8\uE5D9\uE5DA\uE5DB\uE5DC\uE5DD\uE5DE\uE5DF\uE5E0\uE5E1\uE5E2\uE5E3\uE5E4\uE5E5\uE5E6\uE5E7\uE5E8\uE5E9\uE5EA\uE5EB\uE5EC\uE5ED\uE5EE\uE5EF\uE5F0\uE5F1\uE5F2\uE5F3\uE5F4\uE5F5\uE5F6\uE5F7\uE5F8\uE5F9\uE5FA\uE5FB\uE5FC\uE5FD\uE5FE\uE5FF\uE600\uE601\uE602\uE603\uE604\uE605\uE606\uE607\uE608\uE609\uE60A\uE60B\uE60C\uE60D\uE60E\uE60F\uE610\uE611\uE612\uE613\uE614\uE615\uE616\uE617\uE618\uE619\uE61A\uE61B\uE61C\uE61D\uE61E\uE61F\uE620\uE621\uE622\uE623\uE624\uE625\uE626\uE627\uE628\uE629\uE62A\uE62B\uE62C\uE62D\uE62E\uE62F\uE630\uE631\uE632\uE633\uE634\uE635\uE636\uE637\uE638\uE639\uE63A\uE63B\uE63C\uE63D\uE63E\uE63F\uE640\uE641\uE642\uE643\uE644\uE645\uE646\uE647\uE648\uE649\uE64A\uE64B\uE64C\uE64D\uE64E\uE64F\uE650\uE651\uE652\uE653\uE654\uE655\uE656\uE657\uE658\uE659\uE65A\uE65B\uE65C\uE65D\uE65E\uE65F\uE660\uE661\uE662\uE663\uE664\uE665\uE666\uE667\uE668\uE669\uE66A\uE66B\uE66C\uE66D\uE66E\uE66F\uE670\uE671\uE672\uE673\uE674\uE675\uE676\uE677\uE678\uE679\uE67A\uE67B\uE67C\uE67D\uE67E\uE67F\uE680\uE681\uE682\uE683\uE684\uE685\uE686\uE687\uE688\uE689\uE68A\uE68B\uE68C\uE68D\uE68E\uE68F\uE690\uE691\uE692\uE693\uE694\uE695\uE696\uE697\uE698\uE699\uE69A\uE69B\uE69C\uE69D\uE69E\uE69F\uE6A0\uE6A1\uE6A2\uE6A3\uE6A4\uE6A5\uE6A6\uE6A7\uE6A8\uE6A9\uE6AA\uE6AB\uE6AC\uE6AD\uE6AE\uE6AF\uE6B0\uE6B1\uE6B2\uE6B3\uE6B4\uE6B5\uE6B6\uE6B7\uE6B8\uE6B9\uE6BA\uE6BB\uE6BC\uE6BD\uE6BE\uE6BF\uE6C0\uE6C1\uE6C2\uE6C3\uE6C4\uE6C5\uE6C6\uE6C7\uE6C8\uE6C9\uE6CA\uE6CB\uE6CC\uE6CD\uE6CE\uE6CF\uE6D0\uE6D1\uE6D2\uE6D3\uE6D4\uE6D5\uE6D6\uE6D7\uE6D8\uE6D9\uE6DA\uE6DB\uE6DC\uE6DD\uE6DE\uE6DF\uE6E0\uE6E1\uE6E2\uE6E3\uE6E4\uE6E5\uE6E6\uE6E7\uE6E8\uE6E9\uE6EA\uE6EB\uE6EC\uE6ED\uE6EE\uE6EF\uE6F0\uE6F1\uE6F2\uE6F3\uE6F4\uE6F5\uE6F6\uE6F7\uE6F8\uE6F9\uE6FA\uE6FB\uE6FC\uE6FD\uE6FE\uE6FF\uE700\uE701\uE702\uE703\uE704\uE705\uE706\uE707\uE708\uE709\uE70A\uE70B\uE70C\uE70D\uE70E\uE70F\uE710\uE711\uE712\uE713\uE714\uE715\uE716\uE717\uE718\uE719\uE71A\uE71B\uE71C\uE71D\uE71E\uE71F\uE720\uE721\uE722\uE723\uE724\uE725\uE726\uE727\uE728\uE729\uE72A\uE72B\uE72C\uE72D\uE72E\uE72F\uE730\uE731\uE732\uE733\uE734\uE735\uE736\uE737\uE738\uE739\uE73A\uE73B\uE73C\uE73D\uE73E\uE73F\uE740\uE741\uE742\uE743\uE744\uE745\uE746\uE747\uE748\uE749\uE74A\uE74B\uE74C\uE74D\uE74E\uE74F\uE750\uE751\uE752\uE753\uE754\uE755\uE756\uE757\u2170\u2171\u2172\u2173\u2174\u2175\u2176\u2177\u2178\u2179\u2160\u2161\u2162\u2163\u2164\u2165\u2166\u2167\u2168\u2169\uFFE2\uFFE4\uFF07\uFF02\u3231\u2116\u2121\u2235\u7E8A\u891C\u9348\u9288\u84DC\u4FC9\u70BB\u6631\u68C8\u92F9\u66FB\u5F45\u4E28\u4EE1\u4EFC\u4F00\u4F03\u4F39\u4F56\u4F92\u4F8A\u4F9A\u4F94\u4FCD\u5040\u5022\u4FFF\u501E\u5046\u5070\u5042\u5094\u50F4\u50D8\u514A\u5164\u519D\u51BE\u51EC\u5215\u529C\u52A6\u52C0\u52DB\u5300\u5307\u5324\u5372\u5393\u53B2\u53DD\uFA0E\u549C\u548A\u54A9\u54FF\u5586\u5759\u5765\u57AC\u57C8\u57C7\uFA0F\uFA10\u589E\u58B2\u590B\u5953\u595B\u595D\u5963\u59A4\u59BA\u5B56\u5BC0\u752F\u5BD8\u5BEC\u5C1E\u5CA6\u5CBA\u5CF5\u5D27\u5D53\uFA11\u5D42\u5D6D\u5DB8\u5DB9\u5DD0\u5F21\u5F34\u5F67\u5FB7\u5FDE\u605D\u6085\u608A\u60DE\u60D5\u6120\u60F2\u6111\u6137\u6130\u6198\u6213\u62A6\u63F5\u6460\u649D\u64CE\u654E\u6600\u6615\u663B\u6609\u662E\u661E\u6624\u6665\u6657\u6659\uFA12\u6673\u6699\u66A0\u66B2\u66BF\u66FA\u670E\uF929\u6766\u67BB\u6852\u67C0\u6801\u6844\u68CF\uFA13\u6968\uFA14\u6998\u69E2\u6A30\u6A6B\u6A46\u6A73\u6A7E\u6AE2\u6AE4\u6BD6\u6C3F\u6C5C\u6C86\u6C6F\u6CDA\u6D04\u6D87\u6D6F\u6D96\u6DAC\u6DCF\u6DF8\u6DF2\u6DFC\u6E39\u6E5C\u6E27\u6E3C\u6EBF\u6F88\u6FB5\u6FF5\u7005\u7007\u7028\u7085\u70AB\u710F\u7104\u715C\u7146\u7147\uFA15\u71C1\u71FE\u72B1\u72BE\u7324\uFA16\u7377\u73BD\u73C9\u73D6\u73E3\u73D2\u7407\u73F5\u7426\u742A\u7429\u742E\u7462\u7489\u749F\u7501\u756F\u7682\u769C\u769E\u769B\u76A6\uFA17\u7746\u52AF\u7821\u784E\u7864\u787A\u7930\uFA18\uFA19\uFA1A\u7994\uFA1B\u799B\u7AD1\u7AE7\uFA1C\u7AEB\u7B9E\uFA1D\u7D48\u7D5C\u7DB7\u7DA0\u7DD6\u7E52\u7F47\u7FA1\uFA1E\u8301\u8362\u837F\u83C7\u83F6\u8448\u84B4\u8553\u8559\u856B\uFA1F\u85B0\uFA20\uFA21\u8807\u88F5\u8A12\u8A37\u8A79\u8AA7\u8ABE\u8ADF\uFA22\u8AF6\u8B53\u8B7F\u8CF0\u8CF4\u8D12\u8D76\uFA23\u8ECF\uFA24\uFA25\u9067\u90DE\uFA26\u9115\u9127\u91DA\u91D7\u91DE\u91ED\u91EE\u91E4\u91E5\u9206\u9210\u920A\u923A\u9240\u923C\u924E\u9259\u9251\u9239\u9267\u92A7\u9277\u9278\u92E7\u92D7\u92D9\u92D0\uFA27\u92D5\u92E0\u92D3\u9325\u9321\u92FB\uFA28\u931E\u92FF\u931D\u9302\u9370\u9357\u93A4\u93C6\u93DE\u93F8\u9431\u9445\u9448\u9592\uF9DC\uFA29\u969D\u96AF\u9733\u973B\u9743\u974D\u974F\u9751\u9755\u9857\u9865\uFA2A\uFA2B\u9927\uFA2C\u999E\u9A4E\u9AD9\u9ADC\u9B75\u9B72\u9B8F\u9BB1\u9BBB\u9C00\u9D70\u9D6B\uFA2D\u9E19\u9ED1\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00';
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(indexedObject)) {
      var item = charSequenceGet(indexedObject, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (!(item === _Char___init__impl__6a9atx(0)) && !this_0.q1(new Char(item))) {
        var row = _unary__edvuaz / 188 | 0;
        var column = _unary__edvuaz % 188 | 0;
        var lead = row < 31 ? row + 129 | 0 : (row - 31 | 0) + 224 | 0;
        var trail = column < 63 ? column + 64 | 0 : (column - 63 | 0) + 128 | 0;
        this_0.u3(new Char(item), imul(lead, 256) + trail | 0);
      }
    }
    return this_0.b4();
  }
  function S2JapaneseText$_get_encoded_$ref_s01faj() {
    return constructCallableReference(function (p0) {
      return _get_encoded__7kix4t(p0);
    }, 1, 0, 2);
  }
  function S2JapaneseText() {
    S2JapaneseText_instance = this;
    var tmp = this;
    tmp.ji_1 = lazy(S2JapaneseText$encoded$delegate$lambda);
    this.ki_1 = '\u3000\u3001\u3002\uFF0C\uFF0E\u30FB\uFF1A\uFF1B\uFF1F\uFF01\u309B\u309C\xB4\uFF40\xA8\uFF3E\uFFE3\uFF3F\u30FD\u30FE\u309D\u309E\u3003\u4EDD\u3005\u3006\u3007\u30FC\u2015\u2010\uFF0F\uFF3C\uFF5E\u2225\uFF5C\u2026\u2025\u2018\u2019\u201C\u201D\uFF08\uFF09\u3014\u3015\uFF3B\uFF3D\uFF5B\uFF5D\u3008\u3009\u300A\u300B\u300C\u300D\u300E\u300F\u3010\u3011\uFF0B\uFF0D\xB1\xD7\xF7\uFF1D\u2260\uFF1C\uFF1E\u2266\u2267\u221E\u2234\u2642\u2640\xB0\u2032\u2033\u2103\uFFE5\uFF04\uFFE0\uFFE1\uFF05\uFF03\uFF06\uFF0A\uFF20\xA7\u2606\u2605\u25CB\u25CF\u25CE\u25C7\u25C6\u25A1\u25A0\u25B3\u25B2\u25BD\u25BC\u203B\u3012\u2192\u2190\u2191\u2193\u3013\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2208\u220B\u2286\u2287\u2282\u2283\u222A\u2229\x00\x00\x00\x00\x00\x00\x00\x00\u2227\u2228\uFFE2\u21D2\u21D4\u2200\u2203\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2220\u22A5\u2312\u2202\u2207\u2261\u2252\u226A\u226B\u221A\u223D\u221D\u2235\u222B\u222C\x00\x00\x00\x00\x00\x00\x00\u212B\u2030\u266F\u266D\u266A\u2020\u2021\xB6\x00\x00\x00\x00\u25EF\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\uFF10\uFF11\uFF12\uFF13\uFF14\uFF15\uFF16\uFF17\uFF18\uFF19\x00\x00\x00\x00\x00\x00\x00\uFF21\uFF22\uFF23\uFF24\uFF25\uFF26\uFF27\uFF28\uFF29\uFF2A\uFF2B\uFF2C\uFF2D\uFF2E\uFF2F\uFF30\uFF31\uFF32\uFF33\uFF34\uFF35\uFF36\uFF37\uFF38\uFF39\uFF3A\x00\x00\x00\x00\x00\x00\uFF41\uFF42\uFF43\uFF44\uFF45\uFF46\uFF47\uFF48\uFF49\uFF4A\uFF4B\uFF4C\uFF4D\uFF4E\uFF4F\uFF50\uFF51\uFF52\uFF53\uFF54\uFF55\uFF56\uFF57\uFF58\uFF59\uFF5A\x00\x00\x00\x00\u3041\u3042\u3043\u3044\u3045\u3046\u3047\u3048\u3049\u304A\u304B\u304C\u304D\u304E\u304F\u3050\u3051\u3052\u3053\u3054\u3055\u3056\u3057\u3058\u3059\u305A\u305B\u305C\u305D\u305E\u305F\u3060\u3061\u3062\u3063\u3064\u3065\u3066\u3067\u3068\u3069\u306A\u306B\u306C\u306D\u306E\u306F\u3070\u3071\u3072\u3073\u3074\u3075\u3076\u3077\u3078\u3079\u307A\u307B\u307C\u307D\u307E\u307F\u3080\u3081\u3082\u3083\u3084\u3085\u3086\u3087\u3088\u3089\u308A\u308B\u308C\u308D\u308E\u308F\u3090\u3091\u3092\u3093\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u30A1\u30A2\u30A3\u30A4\u30A5\u30A6\u30A7\u30A8\u30A9\u30AA\u30AB\u30AC\u30AD\u30AE\u30AF\u30B0\u30B1\u30B2\u30B3\u30B4\u30B5\u30B6\u30B7\u30B8\u30B9\u30BA\u30BB\u30BC\u30BD\u30BE\u30BF\u30C0\u30C1\u30C2\u30C3\u30C4\u30C5\u30C6\u30C7\u30C8\u30C9\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D0\u30D1\u30D2\u30D3\u30D4\u30D5\u30D6\u30D7\u30D8\u30D9\u30DA\u30DB\u30DC\u30DD\u30DE\u30DF\u30E0\u30E1\u30E2\u30E3\u30E4\u30E5\u30E6\u30E7\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EE\u30EF\u30F0\u30F1\u30F2\u30F3\u30F4\u30F5\u30F6\x00\x00\x00\x00\x00\x00\x00\x00\u0391\u0392\u0393\u0394\u0395\u0396\u0397\u0398\u0399\u039A\u039B\u039C\u039D\u039E\u039F\u03A0\u03A1\u03A3\u03A4\u03A5\u03A6\u03A7\u03A8\u03A9\x00\x00\x00\x00\x00\x00\x00\x00\u03B1\u03B2\u03B3\u03B4\u03B5\u03B6\u03B7\u03B8\u03B9\u03BA\u03BB\u03BC\u03BD\u03BE\u03BF\u03C0\u03C1\u03C3\u03C4\u03C5\u03C6\u03C7\u03C8\u03C9\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u0410\u0411\u0412\u0413\u0414\u0415\u0401\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u0430\u0431\u0432\u0433\u0434\u0435\u0451\u0436\u0437\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u043F\u0440\u0441\u0442\u0443\u0444\u0445\u0446\u0447\u0448\u0449\u044A\u044B\u044C\u044D\u044E\u044F\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2500\u2502\u250C\u2510\u2518\u2514\u251C\u252C\u2524\u2534\u253C\u2501\u2503\u250F\u2513\u251B\u2517\u2523\u2533\u252B\u253B\u254B\u2520\u252F\u2528\u2537\u253F\u251D\u2530\u2525\u2538\u2542\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2460\u2461\u2462\u2463\u2464\u2465\u2466\u2467\u2468\u2469\u246A\u246B\u246C\u246D\u246E\u246F\u2470\u2471\u2472\u2473\u2160\u2161\u2162\u2163\u2164\u2165\u2166\u2167\u2168\u2169\x00\u3349\u3314\u3322\u334D\u3318\u3327\u3303\u3336\u3351\u3357\u330D\u3326\u3323\u332B\u334A\u333B\u339C\u339D\u339E\u338E\u338F\u33C4\u33A1\x00\x00\x00\x00\x00\x00\x00\x00\u337B\u301D\u301F\u2116\u33CD\u2121\u32A4\u32A5\u32A6\u32A7\u32A8\u3231\u3232\u3239\u337E\u337D\u337C\u2252\u2261\u222B\u222E\u2211\u221A\u22A5\u2220\u221F\u22BF\u2235\u2229\u222A\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u4E9C\u5516\u5A03\u963F\u54C0\u611B\u6328\u59F6\u9022\u8475\u831C\u7A50\u60AA\u63E1\u6E25\u65ED\u8466\u82A6\u9BF5\u6893\u5727\u65A1\u6271\u5B9B\u59D0\u867B\u98F4\u7D62\u7DBE\u9B8E\u6216\u7C9F\u88B7\u5B89\u5EB5\u6309\u6697\u6848\u95C7\u978D\u674F\u4EE5\u4F0A\u4F4D\u4F9D\u5049\u56F2\u5937\u59D4\u5A01\u5C09\u60DF\u610F\u6170\u6613\u6905\u70BA\u754F\u7570\u79FB\u7DAD\u7DEF\u80C3\u840E\u8863\u8B02\u9055\u907A\u533B\u4E95\u4EA5\u57DF\u80B2\u90C1\u78EF\u4E00\u58F1\u6EA2\u9038\u7A32\u8328\u828B\u9C2F\u5141\u5370\u54BD\u54E1\u56E0\u59FB\u5F15\u98F2\u6DEB\u80E4\u852D\u9662\u9670\u96A0\u97FB\u540B\u53F3\u5B87\u70CF\u7FBD\u8FC2\u96E8\u536F\u9D5C\u7ABA\u4E11\u7893\u81FC\u6E26\u5618\u5504\u6B1D\u851A\u9C3B\u59E5\u53A9\u6D66\u74DC\u958F\u5642\u4E91\u904B\u96F2\u834F\u990C\u53E1\u55B6\u5B30\u5F71\u6620\u66F3\u6804\u6C38\u6CF3\u6D29\u745B\u76C8\u7A4E\u9834\u82F1\u885B\u8A60\u92ED\u6DB2\u75AB\u76CA\u99C5\u60A6\u8B01\u8D8A\u95B2\u698E\u53AD\u5186\u5712\u5830\u5944\u5BB4\u5EF6\u6028\u63A9\u63F4\u6CBF\u6F14\u708E\u7114\u7159\u71D5\u733F\u7E01\u8276\u82D1\u8597\u9060\u925B\u9D1B\u5869\u65BC\u6C5A\u7525\u51F9\u592E\u5965\u5F80\u5FDC\u62BC\u65FA\u6A2A\u6B27\u6BB4\u738B\u7FC1\u8956\u9D2C\u9D0E\u9EC4\u5CA1\u6C96\u837B\u5104\u5C4B\u61B6\u81C6\u6876\u7261\u4E59\u4FFA\u5378\u6069\u6E29\u7A4F\u97F3\u4E0B\u5316\u4EEE\u4F55\u4F3D\u4FA1\u4F73\u52A0\u53EF\u5609\u590F\u5AC1\u5BB6\u5BE1\u79D1\u6687\u679C\u67B6\u6B4C\u6CB3\u706B\u73C2\u798D\u79BE\u7A3C\u7B87\u82B1\u82DB\u8304\u8377\u83EF\u83D3\u8766\u8AB2\u5629\u8CA8\u8FE6\u904E\u971E\u868A\u4FC4\u5CE8\u6211\u7259\u753B\u81E5\u82BD\u86FE\u8CC0\u96C5\u9913\u99D5\u4ECB\u4F1A\u89E3\u56DE\u584A\u58CA\u5EFB\u5FEB\u602A\u6094\u6062\u61D0\u6212\u62D0\u6539\u9B41\u6666\u68B0\u6D77\u7070\u754C\u7686\u7D75\u82A5\u87F9\u958B\u968E\u8C9D\u51F1\u52BE\u5916\u54B3\u5BB3\u5D16\u6168\u6982\u6DAF\u788D\u84CB\u8857\u8A72\u93A7\u9AB8\u6D6C\u99A8\u86D9\u57A3\u67FF\u86CE\u920E\u5283\u5687\u5404\u5ED3\u62E1\u64B9\u683C\u6838\u6BBB\u7372\u78BA\u7A6B\u899A\u89D2\u8D6B\u8F03\u90ED\u95A3\u9694\u9769\u5B66\u5CB3\u697D\u984D\u984E\u639B\u7B20\u6A2B\u6A7F\u68B6\u9C0D\u6F5F\u5272\u559D\u6070\u62EC\u6D3B\u6E07\u6ED1\u845B\u8910\u8F44\u4E14\u9C39\u53F6\u691B\u6A3A\u9784\u682A\u515C\u7AC3\u84B2\u91DC\u938C\u565B\u9D28\u6822\u8305\u8431\u7CA5\u5208\u82C5\u74E6\u4E7E\u4F83\u51A0\u5BD2\u520A\u52D8\u52E7\u5DFB\u559A\u582A\u59E6\u5B8C\u5B98\u5BDB\u5E72\u5E79\u60A3\u611F\u6163\u61BE\u63DB\u6562\u67D1\u6853\u68FA\u6B3E\u6B53\u6C57\u6F22\u6F97\u6F45\u74B0\u7518\u76E3\u770B\u7AFF\u7BA1\u7C21\u7DE9\u7F36\u7FF0\u809D\u8266\u839E\u89B3\u8ACC\u8CAB\u9084\u9451\u9593\u9591\u95A2\u9665\u97D3\u9928\u8218\u4E38\u542B\u5CB8\u5DCC\u73A9\u764C\u773C\u5CA9\u7FEB\u8D0B\u96C1\u9811\u9854\u9858\u4F01\u4F0E\u5371\u559C\u5668\u57FA\u5947\u5B09\u5BC4\u5C90\u5E0C\u5E7E\u5FCC\u63EE\u673A\u65D7\u65E2\u671F\u68CB\u68C4\u6A5F\u5E30\u6BC5\u6C17\u6C7D\u757F\u7948\u5B63\u7A00\u7D00\u5FBD\u898F\u8A18\u8CB4\u8D77\u8ECC\u8F1D\u98E2\u9A0E\u9B3C\u4E80\u507D\u5100\u5993\u5B9C\u622F\u6280\u64EC\u6B3A\u72A0\u7591\u7947\u7FA9\u87FB\u8ABC\u8B70\u63AC\u83CA\u97A0\u5409\u5403\u55AB\u6854\u6A58\u8A70\u7827\u6775\u9ECD\u5374\u5BA2\u811A\u8650\u9006\u4E18\u4E45\u4EC7\u4F11\u53CA\u5438\u5BAE\u5F13\u6025\u6551\u673D\u6C42\u6C72\u6CE3\u7078\u7403\u7A76\u7AAE\u7B08\u7D1A\u7CFE\u7D66\u65E7\u725B\u53BB\u5C45\u5DE8\u62D2\u62E0\u6319\u6E20\u865A\u8A31\u8DDD\u92F8\u6F01\u79A6\u9B5A\u4EA8\u4EAB\u4EAC\u4F9B\u4FA0\u50D1\u5147\u7AF6\u5171\u51F6\u5354\u5321\u537F\u53EB\u55AC\u5883\u5CE1\u5F37\u5F4A\u602F\u6050\u606D\u631F\u6559\u6A4B\u6CC1\u72C2\u72ED\u77EF\u80F8\u8105\u8208\u854E\u90F7\u93E1\u97FF\u9957\u9A5A\u4EF0\u51DD\u5C2D\u6681\u696D\u5C40\u66F2\u6975\u7389\u6850\u7C81\u50C5\u52E4\u5747\u5DFE\u9326\u65A4\u6B23\u6B3D\u7434\u7981\u79BD\u7B4B\u7DCA\u82B9\u83CC\u887F\u895F\u8B39\u8FD1\u91D1\u541F\u9280\u4E5D\u5036\u53E5\u533A\u72D7\u7396\u77E9\u82E6\u8EAF\u99C6\u99C8\u99D2\u5177\u611A\u865E\u55B0\u7A7A\u5076\u5BD3\u9047\u9685\u4E32\u6ADB\u91E7\u5C51\u5C48\u6398\u7A9F\u6C93\u9774\u8F61\u7AAA\u718A\u9688\u7C82\u6817\u7E70\u6851\u936C\u52F2\u541B\u85AB\u8A13\u7FA4\u8ECD\u90E1\u5366\u8888\u7941\u4FC2\u50BE\u5211\u5144\u5553\u572D\u73EA\u578B\u5951\u5F62\u5F84\u6075\u6176\u6167\u61A9\u63B2\u643A\u656C\u666F\u6842\u6E13\u7566\u7A3D\u7CFB\u7D4C\u7D99\u7E4B\u7F6B\u830E\u834A\u86CD\u8A08\u8A63\u8B66\u8EFD\u981A\u9D8F\u82B8\u8FCE\u9BE8\u5287\u621F\u6483\u6FC0\u9699\u6841\u5091\u6B20\u6C7A\u6F54\u7A74\u7D50\u8840\u8A23\u6708\u4EF6\u5039\u5026\u5065\u517C\u5238\u5263\u55A7\u570F\u5805\u5ACC\u5EFA\u61B2\u61F8\u62F3\u6372\u691C\u6A29\u727D\u72AC\u732E\u7814\u786F\u7D79\u770C\u80A9\u898B\u8B19\u8CE2\u8ED2\u9063\u9375\u967A\u9855\u9A13\u9E78\u5143\u539F\u53B3\u5E7B\u5F26\u6E1B\u6E90\u7384\u73FE\u7D43\u8237\u8A00\u8AFA\u9650\u4E4E\u500B\u53E4\u547C\u56FA\u59D1\u5B64\u5DF1\u5EAB\u5F27\u6238\u6545\u67AF\u6E56\u72D0\u7CCA\u88B4\u80A1\u80E1\u83F0\u864E\u8A87\u8DE8\u9237\u96C7\u9867\u9F13\u4E94\u4E92\u4F0D\u5348\u5449\u543E\u5A2F\u5F8C\u5FA1\u609F\u68A7\u6A8E\u745A\u7881\u8A9E\u8AA4\u8B77\u9190\u4E5E\u9BC9\u4EA4\u4F7C\u4FAF\u5019\u5016\u5149\u516C\u529F\u52B9\u52FE\u539A\u53E3\u5411\u540E\u5589\u5751\u57A2\u597D\u5B54\u5B5D\u5B8F\u5DE5\u5DE7\u5DF7\u5E78\u5E83\u5E9A\u5EB7\u5F18\u6052\u614C\u6297\u62D8\u63A7\u653B\u6602\u6643\u66F4\u676D\u6821\u6897\u69CB\u6C5F\u6D2A\u6D69\u6E2F\u6E9D\u7532\u7687\u786C\u7A3F\u7CE0\u7D05\u7D18\u7D5E\u7DB1\u8015\u8003\u80AF\u80B1\u8154\u818F\u822A\u8352\u884C\u8861\u8B1B\u8CA2\u8CFC\u90CA\u9175\u9271\u783F\u92FC\u95A4\u964D\u9805\u9999\u9AD8\u9D3B\u525B\u52AB\u53F7\u5408\u58D5\u62F7\u6FE0\u8C6A\u8F5F\u9EB9\u514B\u523B\u544A\u56FD\u7A40\u9177\u9D60\u9ED2\u7344\u6F09\u8170\u7511\u5FFD\u60DA\u9AA8\u72DB\u8FBC\u6B64\u9803\u4ECA\u56F0\u5764\u58BE\u5A5A\u6068\u61C7\u660F\u6606\u6839\u68B1\u6DF7\u75D5\u7D3A\u826E\u9B42\u4E9B\u4F50\u53C9\u5506\u5D6F\u5DE6\u5DEE\u67FB\u6C99\u7473\u7802\u8A50\u9396\u88DF\u5750\u5EA7\u632B\u50B5\u50AC\u518D\u6700\u54C9\u585E\u59BB\u5BB0\u5F69\u624D\u63A1\u683D\u6B73\u6E08\u707D\u91C7\u7280\u7815\u7826\u796D\u658E\u7D30\u83DC\u88C1\u8F09\u969B\u5264\u5728\u6750\u7F6A\u8CA1\u51B4\u5742\u962A\u583A\u698A\u80B4\u54B2\u5D0E\u57FC\u7895\u9DFA\u4F5C\u524A\u548B\u643E\u6628\u6714\u67F5\u7A84\u7B56\u7D22\u932F\u685C\u9BAD\u7B39\u5319\u518A\u5237\u5BDF\u62F6\u64AE\u64E6\u672D\u6BBA\u85A9\u96D1\u7690\u9BD6\u634C\u9306\u9BAB\u76BF\u6652\u4E09\u5098\u53C2\u5C71\u60E8\u6492\u6563\u685F\u71E6\u73CA\u7523\u7B97\u7E82\u8695\u8B83\u8CDB\u9178\u9910\u65AC\u66AB\u6B8B\u4ED5\u4ED4\u4F3A\u4F7F\u523A\u53F8\u53F2\u55E3\u56DB\u58EB\u59CB\u59C9\u59FF\u5B50\u5C4D\u5E02\u5E2B\u5FD7\u601D\u6307\u652F\u5B5C\u65AF\u65BD\u65E8\u679D\u6B62\u6B7B\u6C0F\u7345\u7949\u79C1\u7CF8\u7D19\u7D2B\u80A2\u8102\u81F3\u8996\u8A5E\u8A69\u8A66\u8A8C\u8AEE\u8CC7\u8CDC\u96CC\u98FC\u6B6F\u4E8B\u4F3C\u4F8D\u5150\u5B57\u5BFA\u6148\u6301\u6642\u6B21\u6ECB\u6CBB\u723E\u74BD\u75D4\u78C1\u793A\u800C\u8033\u81EA\u8494\u8F9E\u6C50\u9E7F\u5F0F\u8B58\u9D2B\u7AFA\u8EF8\u5B8D\u96EB\u4E03\u53F1\u57F7\u5931\u5AC9\u5BA4\u6089\u6E7F\u6F06\u75BE\u8CEA\u5B9F\u8500\u7BE0\u5072\u67F4\u829D\u5C61\u854A\u7E1E\u820E\u5199\u5C04\u6368\u8D66\u659C\u716E\u793E\u7D17\u8005\u8B1D\u8ECA\u906E\u86C7\u90AA\u501F\u52FA\u5C3A\u6753\u707C\u7235\u914C\u91C8\u932B\u82E5\u5BC2\u5F31\u60F9\u4E3B\u53D6\u5B88\u624B\u6731\u6B8A\u72E9\u73E0\u7A2E\u816B\u8DA3\u9152\u9996\u5112\u53D7\u546A\u5BFF\u6388\u6A39\u7DAC\u9700\u56DA\u53CE\u5468\u5B97\u5C31\u5DDE\u4FEE\u6101\u62FE\u6D32\u79C0\u79CB\u7D42\u7E4D\u7FD2\u81ED\u821F\u8490\u8846\u8972\u8B90\u8E74\u8F2F\u9031\u914B\u916C\u96C6\u919C\u4EC0\u4F4F\u5145\u5341\u5F93\u620E\u67D4\u6C41\u6E0B\u7363\u7E26\u91CD\u9283\u53D4\u5919\u5BBF\u6DD1\u795D\u7E2E\u7C9B\u587E\u719F\u51FA\u8853\u8FF0\u4FCA\u5CFB\u6625\u77AC\u7AE3\u821C\u99FF\u51C6\u5FAA\u65EC\u696F\u6B89\u6DF3\u6E96\u6F64\u76FE\u7D14\u5DE1\u9075\u9187\u9806\u51E6\u521D\u6240\u6691\u66D9\u6E1A\u5EB6\u7DD2\u7F72\u66F8\u85AF\u85F7\u8AF8\u52A9\u53D9\u5973\u5E8F\u5F90\u6055\u92E4\u9664\u50B7\u511F\u52DD\u5320\u5347\u53EC\u54E8\u5546\u5531\u5617\u5968\u59BE\u5A3C\u5BB5\u5C06\u5C0F\u5C11\u5C1A\u5E84\u5E8A\u5EE0\u5F70\u627F\u6284\u62DB\u638C\u6377\u6607\u660C\u662D\u6676\u677E\u68A2\u6A1F\u6A35\u6CBC\u6D88\u6E09\u6E58\u713C\u7126\u7167\u75C7\u7701\u785D\u7901\u7965\u79F0\u7AE0\u7B11\u7CA7\u7D39\u8096\u83D6\u848B\u8549\u885D\u88F3\u8A1F\u8A3C\u8A54\u8A73\u8C61\u8CDE\u91A4\u9266\u937E\u9418\u969C\u9798\u4E0A\u4E08\u4E1E\u4E57\u5197\u5270\u57CE\u5834\u58CC\u5B22\u5E38\u60C5\u64FE\u6761\u6756\u6D44\u72B6\u7573\u7A63\u84B8\u8B72\u91B8\u9320\u5631\u57F4\u98FE\u62ED\u690D\u6B96\u71ED\u7E54\u8077\u8272\u89E6\u98DF\u8755\u8FB1\u5C3B\u4F38\u4FE1\u4FB5\u5507\u5A20\u5BDD\u5BE9\u5FC3\u614E\u632F\u65B0\u664B\u68EE\u699B\u6D78\u6DF1\u7533\u75B9\u771F\u795E\u79E6\u7D33\u81E3\u82AF\u85AA\u89AA\u8A3A\u8EAB\u8F9B\u9032\u91DD\u9707\u4EBA\u4EC1\u5203\u5875\u58EC\u5C0B\u751A\u5C3D\u814E\u8A0A\u8FC5\u9663\u976D\u7B25\u8ACF\u9808\u9162\u56F3\u53A8\u9017\u5439\u5782\u5E25\u63A8\u6C34\u708A\u7761\u7C8B\u7FE0\u8870\u9042\u9154\u9310\u9318\u968F\u745E\u9AC4\u5D07\u5D69\u6570\u67A2\u8DA8\u96DB\u636E\u6749\u6919\u83C5\u9817\u96C0\u88FE\u6F84\u647A\u5BF8\u4E16\u702C\u755D\u662F\u51C4\u5236\u52E2\u59D3\u5F81\u6027\u6210\u653F\u6574\u661F\u6674\u68F2\u6816\u6B63\u6E05\u7272\u751F\u76DB\u7CBE\u8056\u58F0\u88FD\u897F\u8AA0\u8A93\u8ACB\u901D\u9192\u9752\u9759\u6589\u7A0E\u8106\u96BB\u5E2D\u60DC\u621A\u65A5\u6614\u6790\u77F3\u7A4D\u7C4D\u7E3E\u810A\u8CAC\u8D64\u8DE1\u8E5F\u78A9\u5207\u62D9\u63A5\u6442\u6298\u8A2D\u7A83\u7BC0\u8AAC\u96EA\u7D76\u820C\u8749\u4ED9\u5148\u5343\u5360\u5BA3\u5C02\u5C16\u5DDD\u6226\u6247\u64B0\u6813\u6834\u6CC9\u6D45\u6D17\u67D3\u6F5C\u714E\u717D\u65CB\u7A7F\u7BAD\u7DDA\u7E4A\u7FA8\u817A\u821B\u8239\u85A6\u8A6E\u8CCE\u8DF5\u9078\u9077\u92AD\u9291\u9583\u9BAE\u524D\u5584\u6F38\u7136\u5168\u7985\u7E55\u81B3\u7CCE\u564C\u5851\u5CA8\u63AA\u66FE\u66FD\u695A\u72D9\u758F\u758E\u790E\u7956\u79DF\u7C97\u7D20\u7D44\u8607\u8A34\u963B\u9061\u9F20\u50E7\u5275\u53CC\u53E2\u5009\u55AA\u58EE\u594F\u723D\u5B8B\u5C64\u531D\u60E3\u60F3\u635C\u6383\u633F\u63BB\u64CD\u65E9\u66F9\u5DE3\u69CD\u69FD\u6F15\u71E5\u4E89\u75E9\u76F8\u7A93\u7CDF\u7DCF\u7D9C\u8061\u8349\u8358\u846C\u84BC\u85FB\u88C5\u8D70\u9001\u906D\u9397\u971C\u9A12\u50CF\u5897\u618E\u81D3\u8535\u8D08\u9020\u4FC3\u5074\u5247\u5373\u606F\u6349\u675F\u6E2C\u8DB3\u901F\u4FD7\u5C5E\u8CCA\u65CF\u7D9A\u5352\u8896\u5176\u63C3\u5B58\u5B6B\u5C0A\u640D\u6751\u905C\u4ED6\u591A\u592A\u6C70\u8A51\u553E\u5815\u59A5\u60F0\u6253\u67C1\u8235\u6955\u9640\u99C4\u9A28\u4F53\u5806\u5BFE\u8010\u5CB1\u5E2F\u5F85\u6020\u614B\u6234\u66FF\u6CF0\u6EDE\u80CE\u817F\u82D4\u888B\u8CB8\u9000\u902E\u968A\u9EDB\u9BDB\u4EE3\u53F0\u5927\u7B2C\u918D\u984C\u9DF9\u6EDD\u7027\u5353\u5544\u5B85\u6258\u629E\u62D3\u6CA2\u6FEF\u7422\u8A17\u9438\u6FC1\u8AFE\u8338\u51E7\u86F8\u53EA\u53E9\u4F46\u9054\u8FB0\u596A\u8131\u5DFD\u7AEA\u8FBF\u68DA\u8C37\u72F8\u9C48\u6A3D\u8AB0\u4E39\u5358\u5606\u5766\u62C5\u63A2\u65E6\u6B4E\u6DE1\u6E5B\u70AD\u77ED\u7AEF\u7BAA\u7DBB\u803D\u80C6\u86CB\u8A95\u935B\u56E3\u58C7\u5F3E\u65AD\u6696\u6A80\u6BB5\u7537\u8AC7\u5024\u77E5\u5730\u5F1B\u6065\u667A\u6C60\u75F4\u7A1A\u7F6E\u81F4\u8718\u9045\u99B3\u7BC9\u755C\u7AF9\u7B51\u84C4\u9010\u79E9\u7A92\u8336\u5AE1\u7740\u4E2D\u4EF2\u5B99\u5FE0\u62BD\u663C\u67F1\u6CE8\u866B\u8877\u8A3B\u914E\u92F3\u99D0\u6A17\u7026\u732A\u82E7\u8457\u8CAF\u4E01\u5146\u51CB\u558B\u5BF5\u5E16\u5E33\u5E81\u5F14\u5F35\u5F6B\u5FB4\u61F2\u6311\u66A2\u671D\u6F6E\u7252\u753A\u773A\u8074\u8139\u8178\u8776\u8ABF\u8ADC\u8D85\u8DF3\u929A\u9577\u9802\u9CE5\u52C5\u6357\u76F4\u6715\u6C88\u73CD\u8CC3\u93AE\u9673\u6D25\u589C\u690E\u69CC\u8FFD\u939A\u75DB\u901A\u585A\u6802\u63B4\u69FB\u4F43\u6F2C\u67D8\u8FBB\u8526\u7DB4\u9354\u693F\u6F70\u576A\u58F7\u5B2C\u7D2C\u722A\u540A\u91E3\u9DB4\u4EAD\u4F4E\u505C\u5075\u5243\u8C9E\u5448\u5824\u5B9A\u5E1D\u5E95\u5EAD\u5EF7\u5F1F\u608C\u62B5\u633A\u63D0\u68AF\u6C40\u7887\u798E\u7A0B\u7DE0\u8247\u8A02\u8AE6\u8E44\u9013\u90B8\u912D\u91D8\u9F0E\u6CE5\u6458\u64E2\u6575\u6EF4\u7684\u7B1B\u9069\u93D1\u6EBA\u54F2\u5FB9\u64A4\u8F4D\u8FED\u9244\u5178\u586B\u5929\u5C55\u5E97\u6DFB\u7E8F\u751C\u8CBC\u8EE2\u985B\u70B9\u4F1D\u6BBF\u6FB1\u7530\u96FB\u514E\u5410\u5835\u5857\u59AC\u5C60\u5F92\u6597\u675C\u6E21\u767B\u83DF\u8CED\u9014\u90FD\u934D\u7825\u783A\u52AA\u5EA6\u571F\u5974\u6012\u5012\u515A\u51AC\u51CD\u5200\u5510\u5854\u5858\u5957\u5B95\u5CF6\u5D8B\u60BC\u6295\u642D\u6771\u6843\u68BC\u68DF\u76D7\u6DD8\u6E6F\u6D9B\u706F\u71C8\u5F53\u75D8\u7977\u7B49\u7B54\u7B52\u7CD6\u7D71\u5230\u8463\u8569\u85E4\u8A0E\u8B04\u8C46\u8E0F\u9003\u900F\u9419\u9676\u982D\u9A30\u95D8\u50CD\u52D5\u540C\u5802\u5C0E\u61A7\u649E\u6D1E\u77B3\u7AE5\u80F4\u8404\u9053\u9285\u5CE0\u9D07\u533F\u5F97\u5FB3\u6D9C\u7279\u7763\u79BF\u7BE4\u6BD2\u72EC\u8AAD\u6803\u6A61\u51F8\u7A81\u6934\u5C4A\u9CF6\u82EB\u5BC5\u9149\u701E\u5678\u5C6F\u60C7\u6566\u6C8C\u8C5A\u9041\u9813\u5451\u66C7\u920D\u5948\u90A3\u5185\u4E4D\u51EA\u8599\u8B0E\u7058\u637A\u934B\u6962\u99B4\u7E04\u7577\u5357\u6960\u8EDF\u96E3\u6C5D\u4E8C\u5C3C\u5F10\u8FE9\u5302\u8CD1\u8089\u8679\u5EFF\u65E5\u4E73\u5165\u5982\u5C3F\u97EE\u4EFB\u598A\u5FCD\u8A8D\u6FE1\u79B0\u7962\u5BE7\u8471\u732B\u71B1\u5E74\u5FF5\u637B\u649A\u71C3\u7C98\u4E43\u5EFC\u4E4B\u57DC\u56A2\u60A9\u6FC3\u7D0D\u80FD\u8133\u81BF\u8FB2\u8997\u86A4\u5DF4\u628A\u64AD\u8987\u6777\u6CE2\u6D3E\u7436\u7834\u5A46\u7F75\u82AD\u99AC\u4FF3\u5EC3\u62DD\u6392\u6557\u676F\u76C3\u724C\u80CC\u80BA\u8F29\u914D\u500D\u57F9\u5A92\u6885\u6973\u7164\u72FD\u8CB7\u58F2\u8CE0\u966A\u9019\u877F\u79E4\u77E7\u8429\u4F2F\u5265\u535A\u62CD\u67CF\u6CCA\u767D\u7B94\u7C95\u8236\u8584\u8FEB\u66DD\u6F20\u7206\u7E1B\u83AB\u99C1\u9EA6\u51FD\u7BB1\u7872\u7BB8\u8087\u7B48\u6AE8\u5E61\u808C\u7551\u7560\u516B\u9262\u6E8C\u767A\u9197\u9AEA\u4F10\u7F70\u629C\u7B4F\u95A5\u9CE9\u567A\u5859\u86E4\u96BC\u4F34\u5224\u534A\u53CD\u53DB\u5E06\u642C\u6591\u677F\u6C3E\u6C4E\u7248\u72AF\u73ED\u7554\u7E41\u822C\u85E9\u8CA9\u7BC4\u91C6\u7169\u9812\u98EF\u633D\u6669\u756A\u76E4\u78D0\u8543\u86EE\u532A\u5351\u5426\u5983\u5E87\u5F7C\u60B2\u6249\u6279\u62AB\u6590\u6BD4\u6CCC\u75B2\u76AE\u7891\u79D8\u7DCB\u7F77\u80A5\u88AB\u8AB9\u8CBB\u907F\u975E\u98DB\u6A0B\u7C38\u5099\u5C3E\u5FAE\u6787\u6BD8\u7435\u7709\u7F8E\u9F3B\u67CA\u7A17\u5339\u758B\u9AED\u5F66\u819D\u83F1\u8098\u5F3C\u5FC5\u7562\u7B46\u903C\u6867\u59EB\u5A9B\u7D10\u767E\u8B2C\u4FF5\u5F6A\u6A19\u6C37\u6F02\u74E2\u7968\u8868\u8A55\u8C79\u5EDF\u63CF\u75C5\u79D2\u82D7\u9328\u92F2\u849C\u86ED\u9C2D\u54C1\u5F6C\u658C\u6D5C\u7015\u8CA7\u8CD3\u983B\u654F\u74F6\u4E0D\u4ED8\u57E0\u592B\u5A66\u5BCC\u51A8\u5E03\u5E9C\u6016\u6276\u6577\u65A7\u666E\u6D6E\u7236\u7B26\u8150\u819A\u8299\u8B5C\u8CA0\u8CE6\u8D74\u961C\u9644\u4FAE\u64AB\u6B66\u821E\u8461\u856A\u90E8\u5C01\u6953\u98A8\u847A\u8557\u4F0F\u526F\u5FA9\u5E45\u670D\u798F\u8179\u8907\u8986\u6DF5\u5F17\u6255\u6CB8\u4ECF\u7269\u9B92\u5206\u543B\u5674\u58B3\u61A4\u626E\u711A\u596E\u7C89\u7CDE\u7D1B\u96F0\u6587\u805E\u4E19\u4F75\u5175\u5840\u5E63\u5E73\u5F0A\u67C4\u4E26\u853D\u9589\u965B\u7C73\u9801\u50FB\u58C1\u7656\u78A7\u5225\u77A5\u8511\u7B86\u504F\u5909\u7247\u7BC7\u7DE8\u8FBA\u8FD4\u904D\u4FBF\u52C9\u5A29\u5F01\u97AD\u4FDD\u8217\u92EA\u5703\u6355\u6B69\u752B\u88DC\u8F14\u7A42\u52DF\u5893\u6155\u620A\u66AE\u6BCD\u7C3F\u83E9\u5023\u4FF8\u5305\u5446\u5831\u5949\u5B9D\u5CF0\u5CEF\u5D29\u5E96\u62B1\u6367\u653E\u65B9\u670B\u6CD5\u6CE1\u70F9\u7832\u7E2B\u80DE\u82B3\u840C\u84EC\u8702\u8912\u8A2A\u8C4A\u90A6\u92D2\u98FD\u9CF3\u9D6C\u4E4F\u4EA1\u508D\u5256\u574A\u59A8\u5E3D\u5FD8\u5FD9\u623F\u66B4\u671B\u67D0\u68D2\u5192\u7D21\u80AA\u81A8\u8B00\u8C8C\u8CBF\u927E\u9632\u5420\u982C\u5317\u50D5\u535C\u58A8\u64B2\u6734\u7267\u7766\u7A46\u91E6\u52C3\u6CA1\u6B86\u5800\u5E4C\u5954\u672C\u7FFB\u51E1\u76C6\u6469\u78E8\u9B54\u9EBB\u57CB\u59B9\u6627\u679A\u6BCE\u54E9\u69D9\u5E55\u819C\u6795\u9BAA\u67FE\u9C52\u685D\u4EA6\u4FE3\u53C8\u62B9\u672B\u6CAB\u8FC4\u4FAD\u7E6D\u9EBF\u4E07\u6162\u6E80\u6F2B\u8513\u5473\u672A\u9B45\u5DF3\u7B95\u5CAC\u5BC6\u871C\u6E4A\u84D1\u7A14\u8108\u5999\u7C8D\u6C11\u7720\u52D9\u5922\u7121\u725F\u77DB\u9727\u9D61\u690B\u5A7F\u5A18\u51A5\u540D\u547D\u660E\u76DF\u8FF7\u9298\u9CF4\u59EA\u725D\u6EC5\u514D\u68C9\u7DBF\u7DEC\u9762\u9EBA\u6478\u6A21\u8302\u5984\u5B5F\u6BDB\u731B\u76F2\u7DB2\u8017\u8499\u5132\u6728\u9ED9\u76EE\u6762\u52FF\u9905\u5C24\u623B\u7C7E\u8CB0\u554F\u60B6\u7D0B\u9580\u5301\u4E5F\u51B6\u591C\u723A\u8036\u91CE\u5F25\u77E2\u5384\u5F79\u7D04\u85AC\u8A33\u8E8D\u9756\u67F3\u85AE\u9453\u6109\u6108\u6CB9\u7652\u8AED\u8F38\u552F\u4F51\u512A\u52C7\u53CB\u5BA5\u5E7D\u60A0\u6182\u63D6\u6709\u67DA\u6E67\u6D8C\u7336\u7337\u7531\u7950\u88D5\u8A98\u904A\u9091\u90F5\u96C4\u878D\u5915\u4E88\u4F59\u4E0E\u8A89\u8F3F\u9810\u50AD\u5E7C\u5996\u5BB9\u5EB8\u63DA\u63FA\u64C1\u66DC\u694A\u69D8\u6D0B\u6EB6\u7194\u7528\u7AAF\u7F8A\u8000\u8449\u84C9\u8981\u8B21\u8E0A\u9065\u967D\u990A\u617E\u6291\u6B32\u6C83\u6D74\u7FCC\u7FFC\u6DC0\u7F85\u87BA\u88F8\u6765\u83B1\u983C\u96F7\u6D1B\u7D61\u843D\u916A\u4E71\u5375\u5D50\u6B04\u6FEB\u85CD\u862D\u89A7\u5229\u540F\u5C65\u674E\u68A8\u7406\u7483\u75E2\u88CF\u88E1\u91CC\u96E2\u9678\u5F8B\u7387\u7ACB\u844E\u63A0\u7565\u5289\u6D41\u6E9C\u7409\u7559\u786B\u7C92\u9686\u7ADC\u9F8D\u4FB6\u616E\u65C5\u865C\u4E86\u4EAE\u50DA\u4E21\u51CC\u5BEE\u6599\u6881\u6DBC\u731F\u7642\u77AD\u7A1C\u7CE7\u826F\u8AD2\u907C\u91CF\u9675\u9818\u529B\u7DD1\u502B\u5398\u6797\u6DCB\u71D0\u7433\u81E8\u8F2A\u96A3\u9C57\u9E9F\u7460\u5841\u6D99\u7D2F\u985E\u4EE4\u4F36\u4F8B\u51B7\u52B1\u5DBA\u601C\u73B2\u793C\u82D3\u9234\u96B7\u96F6\u970A\u9E97\u9F62\u66A6\u6B74\u5217\u52A3\u70C8\u88C2\u5EC9\u604B\u6190\u6F23\u7149\u7C3E\u7DF4\u806F\u84EE\u9023\u932C\u5442\u9B6F\u6AD3\u7089\u8CC2\u8DEF\u9732\u52B4\u5A41\u5ECA\u5F04\u6717\u697C\u6994\u6D6A\u6F0F\u7262\u72FC\u7BED\u8001\u807E\u874B\u90CE\u516D\u9E93\u7984\u808B\u9332\u8AD6\u502D\u548C\u8A71\u6B6A\u8CC4\u8107\u60D1\u67A0\u9DF2\u4E99\u4E98\u9C10\u8A6B\u85C1\u8568\u6900\u6E7E\u7897\u8155\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u5F0C\u4E10\u4E15\u4E2A\u4E31\u4E36\u4E3C\u4E3F\u4E42\u4E56\u4E58\u4E82\u4E85\u8C6B\u4E8A\u8212\u5F0D\u4E8E\u4E9E\u4E9F\u4EA0\u4EA2\u4EB0\u4EB3\u4EB6\u4ECE\u4ECD\u4EC4\u4EC6\u4EC2\u4ED7\u4EDE\u4EED\u4EDF\u4EF7\u4F09\u4F5A\u4F30\u4F5B\u4F5D\u4F57\u4F47\u4F76\u4F88\u4F8F\u4F98\u4F7B\u4F69\u4F70\u4F91\u4F6F\u4F86\u4F96\u5118\u4FD4\u4FDF\u4FCE\u4FD8\u4FDB\u4FD1\u4FDA\u4FD0\u4FE4\u4FE5\u501A\u5028\u5014\u502A\u5025\u5005\u4F1C\u4FF6\u5021\u5029\u502C\u4FFE\u4FEF\u5011\u5006\u5043\u5047\u6703\u5055\u5050\u5048\u505A\u5056\u506C\u5078\u5080\u509A\u5085\u50B4\u50B2\u50C9\u50CA\u50B3\u50C2\u50D6\u50DE\u50E5\u50ED\u50E3\u50EE\u50F9\u50F5\u5109\u5101\u5102\u5116\u5115\u5114\u511A\u5121\u513A\u5137\u513C\u513B\u513F\u5140\u5152\u514C\u5154\u5162\u7AF8\u5169\u516A\u516E\u5180\u5182\u56D8\u518C\u5189\u518F\u5191\u5193\u5195\u5196\u51A4\u51A6\u51A2\u51A9\u51AA\u51AB\u51B3\u51B1\u51B2\u51B0\u51B5\u51BD\u51C5\u51C9\u51DB\u51E0\u8655\u51E9\u51ED\u51F0\u51F5\u51FE\u5204\u520B\u5214\u520E\u5227\u522A\u522E\u5233\u5239\u524F\u5244\u524B\u524C\u525E\u5254\u526A\u5274\u5269\u5273\u527F\u527D\u528D\u5294\u5292\u5271\u5288\u5291\u8FA8\u8FA7\u52AC\u52AD\u52BC\u52B5\u52C1\u52CD\u52D7\u52DE\u52E3\u52E6\u98ED\u52E0\u52F3\u52F5\u52F8\u52F9\u5306\u5308\u7538\u530D\u5310\u530F\u5315\u531A\u5323\u532F\u5331\u5333\u5338\u5340\u5346\u5345\u4E17\u5349\u534D\u51D6\u535E\u5369\u536E\u5918\u537B\u5377\u5382\u5396\u53A0\u53A6\u53A5\u53AE\u53B0\u53B6\u53C3\u7C12\u96D9\u53DF\u66FC\u71EE\u53EE\u53E8\u53ED\u53FA\u5401\u543D\u5440\u542C\u542D\u543C\u542E\u5436\u5429\u541D\u544E\u548F\u5475\u548E\u545F\u5471\u5477\u5470\u5492\u547B\u5480\u5476\u5484\u5490\u5486\u54C7\u54A2\u54B8\u54A5\u54AC\u54C4\u54C8\u54A8\u54AB\u54C2\u54A4\u54BE\u54BC\u54D8\u54E5\u54E6\u550F\u5514\u54FD\u54EE\u54ED\u54FA\u54E2\u5539\u5540\u5563\u554C\u552E\u555C\u5545\u5556\u5557\u5538\u5533\u555D\u5599\u5580\u54AF\u558A\u559F\u557B\u557E\u5598\u559E\u55AE\u557C\u5583\u55A9\u5587\u55A8\u55DA\u55C5\u55DF\u55C4\u55DC\u55E4\u55D4\u5614\u55F7\u5616\u55FE\u55FD\u561B\u55F9\u564E\u5650\u71DF\u5634\u5636\u5632\u5638\u566B\u5664\u562F\u566C\u566A\u5686\u5680\u568A\u56A0\u5694\u568F\u56A5\u56AE\u56B6\u56B4\u56C2\u56BC\u56C1\u56C3\u56C0\u56C8\u56CE\u56D1\u56D3\u56D7\u56EE\u56F9\u5700\u56FF\u5704\u5709\u5708\u570B\u570D\u5713\u5718\u5716\u55C7\u571C\u5726\u5737\u5738\u574E\u573B\u5740\u574F\u5769\u57C0\u5788\u5761\u577F\u5789\u5793\u57A0\u57B3\u57A4\u57AA\u57B0\u57C3\u57C6\u57D4\u57D2\u57D3\u580A\u57D6\u57E3\u580B\u5819\u581D\u5872\u5821\u5862\u584B\u5870\u6BC0\u5852\u583D\u5879\u5885\u58B9\u589F\u58AB\u58BA\u58DE\u58BB\u58B8\u58AE\u58C5\u58D3\u58D1\u58D7\u58D9\u58D8\u58E5\u58DC\u58E4\u58DF\u58EF\u58FA\u58F9\u58FB\u58FC\u58FD\u5902\u590A\u5910\u591B\u68A6\u5925\u592C\u592D\u5932\u5938\u593E\u7AD2\u5955\u5950\u594E\u595A\u5958\u5962\u5960\u5967\u596C\u5969\u5978\u5981\u599D\u4F5E\u4FAB\u59A3\u59B2\u59C6\u59E8\u59DC\u598D\u59D9\u59DA\u5A25\u5A1F\u5A11\u5A1C\u5A09\u5A1A\u5A40\u5A6C\u5A49\u5A35\u5A36\u5A62\u5A6A\u5A9A\u5ABC\u5ABE\u5ACB\u5AC2\u5ABD\u5AE3\u5AD7\u5AE6\u5AE9\u5AD6\u5AFA\u5AFB\u5B0C\u5B0B\u5B16\u5B32\u5AD0\u5B2A\u5B36\u5B3E\u5B43\u5B45\u5B40\u5B51\u5B55\u5B5A\u5B5B\u5B65\u5B69\u5B70\u5B73\u5B75\u5B78\u6588\u5B7A\u5B80\u5B83\u5BA6\u5BB8\u5BC3\u5BC7\u5BC9\u5BD4\u5BD0\u5BE4\u5BE6\u5BE2\u5BDE\u5BE5\u5BEB\u5BF0\u5BF6\u5BF3\u5C05\u5C07\u5C08\u5C0D\u5C13\u5C20\u5C22\u5C28\u5C38\u5C39\u5C41\u5C46\u5C4E\u5C53\u5C50\u5C4F\u5B71\u5C6C\u5C6E\u4E62\u5C76\u5C79\u5C8C\u5C91\u5C94\u599B\u5CAB\u5CBB\u5CB6\u5CBC\u5CB7\u5CC5\u5CBE\u5CC7\u5CD9\u5CE9\u5CFD\u5CFA\u5CED\u5D8C\u5CEA\u5D0B\u5D15\u5D17\u5D5C\u5D1F\u5D1B\u5D11\u5D14\u5D22\u5D1A\u5D19\u5D18\u5D4C\u5D52\u5D4E\u5D4B\u5D6C\u5D73\u5D76\u5D87\u5D84\u5D82\u5DA2\u5D9D\u5DAC\u5DAE\u5DBD\u5D90\u5DB7\u5DBC\u5DC9\u5DCD\u5DD3\u5DD2\u5DD6\u5DDB\u5DEB\u5DF2\u5DF5\u5E0B\u5E1A\u5E19\u5E11\u5E1B\u5E36\u5E37\u5E44\u5E43\u5E40\u5E4E\u5E57\u5E54\u5E5F\u5E62\u5E64\u5E47\u5E75\u5E76\u5E7A\u9EBC\u5E7F\u5EA0\u5EC1\u5EC2\u5EC8\u5ED0\u5ECF\u5ED6\u5EE3\u5EDD\u5EDA\u5EDB\u5EE2\u5EE1\u5EE8\u5EE9\u5EEC\u5EF1\u5EF3\u5EF0\u5EF4\u5EF8\u5EFE\u5F03\u5F09\u5F5D\u5F5C\u5F0B\u5F11\u5F16\u5F29\u5F2D\u5F38\u5F41\u5F48\u5F4C\u5F4E\u5F2F\u5F51\u5F56\u5F57\u5F59\u5F61\u5F6D\u5F73\u5F77\u5F83\u5F82\u5F7F\u5F8A\u5F88\u5F91\u5F87\u5F9E\u5F99\u5F98\u5FA0\u5FA8\u5FAD\u5FBC\u5FD6\u5FFB\u5FE4\u5FF8\u5FF1\u5FDD\u60B3\u5FFF\u6021\u6060\u6019\u6010\u6029\u600E\u6031\u601B\u6015\u602B\u6026\u600F\u603A\u605A\u6041\u606A\u6077\u605F\u604A\u6046\u604D\u6063\u6043\u6064\u6042\u606C\u606B\u6059\u6081\u608D\u60E7\u6083\u609A\u6084\u609B\u6096\u6097\u6092\u60A7\u608B\u60E1\u60B8\u60E0\u60D3\u60B4\u5FF0\u60BD\u60C6\u60B5\u60D8\u614D\u6115\u6106\u60F6\u60F7\u6100\u60F4\u60FA\u6103\u6121\u60FB\u60F1\u610D\u610E\u6147\u613E\u6128\u6127\u614A\u613F\u613C\u612C\u6134\u613D\u6142\u6144\u6173\u6177\u6158\u6159\u615A\u616B\u6174\u616F\u6165\u6171\u615F\u615D\u6153\u6175\u6199\u6196\u6187\u61AC\u6194\u619A\u618A\u6191\u61AB\u61AE\u61CC\u61CA\u61C9\u61F7\u61C8\u61C3\u61C6\u61BA\u61CB\u7F79\u61CD\u61E6\u61E3\u61F6\u61FA\u61F4\u61FF\u61FD\u61FC\u61FE\u6200\u6208\u6209\u620D\u620C\u6214\u621B\u621E\u6221\u622A\u622E\u6230\u6232\u6233\u6241\u624E\u625E\u6263\u625B\u6260\u6268\u627C\u6282\u6289\u627E\u6292\u6293\u6296\u62D4\u6283\u6294\u62D7\u62D1\u62BB\u62CF\u62FF\u62C6\u64D4\u62C8\u62DC\u62CC\u62CA\u62C2\u62C7\u629B\u62C9\u630C\u62EE\u62F1\u6327\u6302\u6308\u62EF\u62F5\u6350\u633E\u634D\u641C\u634F\u6396\u638E\u6380\u63AB\u6376\u63A3\u638F\u6389\u639F\u63B5\u636B\u6369\u63BE\u63E9\u63C0\u63C6\u63E3\u63C9\u63D2\u63F6\u63C4\u6416\u6434\u6406\u6413\u6426\u6436\u651D\u6417\u6428\u640F\u6467\u646F\u6476\u644E\u652A\u6495\u6493\u64A5\u64A9\u6488\u64BC\u64DA\u64D2\u64C5\u64C7\u64BB\u64D8\u64C2\u64F1\u64E7\u8209\u64E0\u64E1\u62AC\u64E3\u64EF\u652C\u64F6\u64F4\u64F2\u64FA\u6500\u64FD\u6518\u651C\u6505\u6524\u6523\u652B\u6534\u6535\u6537\u6536\u6538\u754B\u6548\u6556\u6555\u654D\u6558\u655E\u655D\u6572\u6578\u6582\u6583\u8B8A\u659B\u659F\u65AB\u65B7\u65C3\u65C6\u65C1\u65C4\u65CC\u65D2\u65DB\u65D9\u65E0\u65E1\u65F1\u6772\u660A\u6603\u65FB\u6773\u6635\u6636\u6634\u661C\u664F\u6644\u6649\u6641\u665E\u665D\u6664\u6667\u6668\u665F\u6662\u6670\u6683\u6688\u668E\u6689\u6684\u6698\u669D\u66C1\u66B9\u66C9\u66BE\u66BC\u66C4\u66B8\u66D6\u66DA\u66E0\u663F\u66E6\u66E9\u66F0\u66F5\u66F7\u670F\u6716\u671E\u6726\u6727\u9738\u672E\u673F\u6736\u6741\u6738\u6737\u6746\u675E\u6760\u6759\u6763\u6764\u6789\u6770\u67A9\u677C\u676A\u678C\u678B\u67A6\u67A1\u6785\u67B7\u67EF\u67B4\u67EC\u67B3\u67E9\u67B8\u67E4\u67DE\u67DD\u67E2\u67EE\u67B9\u67CE\u67C6\u67E7\u6A9C\u681E\u6846\u6829\u6840\u684D\u6832\u684E\u68B3\u682B\u6859\u6863\u6877\u687F\u689F\u688F\u68AD\u6894\u689D\u689B\u6883\u6AAE\u68B9\u6874\u68B5\u68A0\u68BA\u690F\u688D\u687E\u6901\u68CA\u6908\u68D8\u6922\u6926\u68E1\u690C\u68CD\u68D4\u68E7\u68D5\u6936\u6912\u6904\u68D7\u68E3\u6925\u68F9\u68E0\u68EF\u6928\u692A\u691A\u6923\u6921\u68C6\u6979\u6977\u695C\u6978\u696B\u6954\u697E\u696E\u6939\u6974\u693D\u6959\u6930\u6961\u695E\u695D\u6981\u696A\u69B2\u69AE\u69D0\u69BF\u69C1\u69D3\u69BE\u69CE\u5BE8\u69CA\u69DD\u69BB\u69C3\u69A7\u6A2E\u6991\u69A0\u699C\u6995\u69B4\u69DE\u69E8\u6A02\u6A1B\u69FF\u6B0A\u69F9\u69F2\u69E7\u6A05\u69B1\u6A1E\u69ED\u6A14\u69EB\u6A0A\u6A12\u6AC1\u6A23\u6A13\u6A44\u6A0C\u6A72\u6A36\u6A78\u6A47\u6A62\u6A59\u6A66\u6A48\u6A38\u6A22\u6A90\u6A8D\u6AA0\u6A84\u6AA2\u6AA3\u6A97\u8617\u6ABB\u6AC3\u6AC2\u6AB8\u6AB3\u6AAC\u6ADE\u6AD1\u6ADF\u6AAA\u6ADA\u6AEA\u6AFB\u6B05\u8616\u6AFA\u6B12\u6B16\u9B31\u6B1F\u6B38\u6B37\u76DC\u6B39\u98EE\u6B47\u6B43\u6B49\u6B50\u6B59\u6B54\u6B5B\u6B5F\u6B61\u6B78\u6B79\u6B7F\u6B80\u6B84\u6B83\u6B8D\u6B98\u6B95\u6B9E\u6BA4\u6BAA\u6BAB\u6BAF\u6BB2\u6BB1\u6BB3\u6BB7\u6BBC\u6BC6\u6BCB\u6BD3\u6BDF\u6BEC\u6BEB\u6BF3\u6BEF\u9EBE\u6C08\u6C13\u6C14\u6C1B\u6C24\u6C23\u6C5E\u6C55\u6C62\u6C6A\u6C82\u6C8D\u6C9A\u6C81\u6C9B\u6C7E\u6C68\u6C73\u6C92\u6C90\u6CC4\u6CF1\u6CD3\u6CBD\u6CD7\u6CC5\u6CDD\u6CAE\u6CB1\u6CBE\u6CBA\u6CDB\u6CEF\u6CD9\u6CEA\u6D1F\u884D\u6D36\u6D2B\u6D3D\u6D38\u6D19\u6D35\u6D33\u6D12\u6D0C\u6D63\u6D93\u6D64\u6D5A\u6D79\u6D59\u6D8E\u6D95\u6FE4\u6D85\u6DF9\u6E15\u6E0A\u6DB5\u6DC7\u6DE6\u6DB8\u6DC6\u6DEC\u6DDE\u6DCC\u6DE8\u6DD2\u6DC5\u6DFA\u6DD9\u6DE4\u6DD5\u6DEA\u6DEE\u6E2D\u6E6E\u6E2E\u6E19\u6E72\u6E5F\u6E3E\u6E23\u6E6B\u6E2B\u6E76\u6E4D\u6E1F\u6E43\u6E3A\u6E4E\u6E24\u6EFF\u6E1D\u6E38\u6E82\u6EAA\u6E98\u6EC9\u6EB7\u6ED3\u6EBD\u6EAF\u6EC4\u6EB2\u6ED4\u6ED5\u6E8F\u6EA5\u6EC2\u6E9F\u6F41\u6F11\u704C\u6EEC\u6EF8\u6EFE\u6F3F\u6EF2\u6F31\u6EEF\u6F32\u6ECC\u6F3E\u6F13\u6EF7\u6F86\u6F7A\u6F78\u6F81\u6F80\u6F6F\u6F5B\u6FF3\u6F6D\u6F82\u6F7C\u6F58\u6F8E\u6F91\u6FC2\u6F66\u6FB3\u6FA3\u6FA1\u6FA4\u6FB9\u6FC6\u6FAA\u6FDF\u6FD5\u6FEC\u6FD4\u6FD8\u6FF1\u6FEE\u6FDB\u7009\u700B\u6FFA\u7011\u7001\u700F\u6FFE\u701B\u701A\u6F74\u701D\u7018\u701F\u7030\u703E\u7032\u7051\u7063\u7099\u7092\u70AF\u70F1\u70AC\u70B8\u70B3\u70AE\u70DF\u70CB\u70DD\u70D9\u7109\u70FD\u711C\u7119\u7165\u7155\u7188\u7166\u7162\u714C\u7156\u716C\u718F\u71FB\u7184\u7195\u71A8\u71AC\u71D7\u71B9\u71BE\u71D2\u71C9\u71D4\u71CE\u71E0\u71EC\u71E7\u71F5\u71FC\u71F9\u71FF\u720D\u7210\u721B\u7228\u722D\u722C\u7230\u7232\u723B\u723C\u723F\u7240\u7246\u724B\u7258\u7274\u727E\u7282\u7281\u7287\u7292\u7296\u72A2\u72A7\u72B9\u72B2\u72C3\u72C6\u72C4\u72CE\u72D2\u72E2\u72E0\u72E1\u72F9\u72F7\u500F\u7317\u730A\u731C\u7316\u731D\u7334\u732F\u7329\u7325\u733E\u734E\u734F\u9ED8\u7357\u736A\u7368\u7370\u7378\u7375\u737B\u737A\u73C8\u73B3\u73CE\u73BB\u73C0\u73E5\u73EE\u73DE\u74A2\u7405\u746F\u7425\u73F8\u7432\u743A\u7455\u743F\u745F\u7459\u7441\u745C\u7469\u7470\u7463\u746A\u7476\u747E\u748B\u749E\u74A7\u74CA\u74CF\u74D4\u73F1\u74E0\u74E3\u74E7\u74E9\u74EE\u74F2\u74F0\u74F1\u74F8\u74F7\u7504\u7503\u7505\u750C\u750E\u750D\u7515\u7513\u751E\u7526\u752C\u753C\u7544\u754D\u754A\u7549\u755B\u7546\u755A\u7569\u7564\u7567\u756B\u756D\u7578\u7576\u7586\u7587\u7574\u758A\u7589\u7582\u7594\u759A\u759D\u75A5\u75A3\u75C2\u75B3\u75C3\u75B5\u75BD\u75B8\u75BC\u75B1\u75CD\u75CA\u75D2\u75D9\u75E3\u75DE\u75FE\u75FF\u75FC\u7601\u75F0\u75FA\u75F2\u75F3\u760B\u760D\u7609\u761F\u7627\u7620\u7621\u7622\u7624\u7634\u7630\u763B\u7647\u7648\u7646\u765C\u7658\u7661\u7662\u7668\u7669\u766A\u7667\u766C\u7670\u7672\u7676\u7678\u767C\u7680\u7683\u7688\u768B\u768E\u7696\u7693\u7699\u769A\u76B0\u76B4\u76B8\u76B9\u76BA\u76C2\u76CD\u76D6\u76D2\u76DE\u76E1\u76E5\u76E7\u76EA\u862F\u76FB\u7708\u7707\u7704\u7729\u7724\u771E\u7725\u7726\u771B\u7737\u7738\u7747\u775A\u7768\u776B\u775B\u7765\u777F\u777E\u7779\u778E\u778B\u7791\u77A0\u779E\u77B0\u77B6\u77B9\u77BF\u77BC\u77BD\u77BB\u77C7\u77CD\u77D7\u77DA\u77DC\u77E3\u77EE\u77FC\u780C\u7812\u7926\u7820\u792A\u7845\u788E\u7874\u7886\u787C\u789A\u788C\u78A3\u78B5\u78AA\u78AF\u78D1\u78C6\u78CB\u78D4\u78BE\u78BC\u78C5\u78CA\u78EC\u78E7\u78DA\u78FD\u78F4\u7907\u7912\u7911\u7919\u792C\u792B\u7940\u7960\u7957\u795F\u795A\u7955\u7953\u797A\u797F\u798A\u799D\u79A7\u9F4B\u79AA\u79AE\u79B3\u79B9\u79BA\u79C9\u79D5\u79E7\u79EC\u79E1\u79E3\u7A08\u7A0D\u7A18\u7A19\u7A20\u7A1F\u7980\u7A31\u7A3B\u7A3E\u7A37\u7A43\u7A57\u7A49\u7A61\u7A62\u7A69\u9F9D\u7A70\u7A79\u7A7D\u7A88\u7A97\u7A95\u7A98\u7A96\u7AA9\u7AC8\u7AB0\u7AB6\u7AC5\u7AC4\u7ABF\u9083\u7AC7\u7ACA\u7ACD\u7ACF\u7AD5\u7AD3\u7AD9\u7ADA\u7ADD\u7AE1\u7AE2\u7AE6\u7AED\u7AF0\u7B02\u7B0F\u7B0A\u7B06\u7B33\u7B18\u7B19\u7B1E\u7B35\u7B28\u7B36\u7B50\u7B7A\u7B04\u7B4D\u7B0B\u7B4C\u7B45\u7B75\u7B65\u7B74\u7B67\u7B70\u7B71\u7B6C\u7B6E\u7B9D\u7B98\u7B9F\u7B8D\u7B9C\u7B9A\u7B8B\u7B92\u7B8F\u7B5D\u7B99\u7BCB\u7BC1\u7BCC\u7BCF\u7BB4\u7BC6\u7BDD\u7BE9\u7C11\u7C14\u7BE6\u7BE5\u7C60\u7C00\u7C07\u7C13\u7BF3\u7BF7\u7C17\u7C0D\u7BF6\u7C23\u7C27\u7C2A\u7C1F\u7C37\u7C2B\u7C3D\u7C4C\u7C43\u7C54\u7C4F\u7C40\u7C50\u7C58\u7C5F\u7C64\u7C56\u7C65\u7C6C\u7C75\u7C83\u7C90\u7CA4\u7CAD\u7CA2\u7CAB\u7CA1\u7CA8\u7CB3\u7CB2\u7CB1\u7CAE\u7CB9\u7CBD\u7CC0\u7CC5\u7CC2\u7CD8\u7CD2\u7CDC\u7CE2\u9B3B\u7CEF\u7CF2\u7CF4\u7CF6\u7CFA\u7D06\u7D02\u7D1C\u7D15\u7D0A\u7D45\u7D4B\u7D2E\u7D32\u7D3F\u7D35\u7D46\u7D73\u7D56\u7D4E\u7D72\u7D68\u7D6E\u7D4F\u7D63\u7D93\u7D89\u7D5B\u7D8F\u7D7D\u7D9B\u7DBA\u7DAE\u7DA3\u7DB5\u7DC7\u7DBD\u7DAB\u7E3D\u7DA2\u7DAF\u7DDC\u7DB8\u7D9F\u7DB0\u7DD8\u7DDD\u7DE4\u7DDE\u7DFB\u7DF2\u7DE1\u7E05\u7E0A\u7E23\u7E21\u7E12\u7E31\u7E1F\u7E09\u7E0B\u7E22\u7E46\u7E66\u7E3B\u7E35\u7E39\u7E43\u7E37\u7E32\u7E3A\u7E67\u7E5D\u7E56\u7E5E\u7E59\u7E5A\u7E79\u7E6A\u7E69\u7E7C\u7E7B\u7E83\u7DD5\u7E7D\u8FAE\u7E7F\u7E88\u7E89\u7E8C\u7E92\u7E90\u7E93\u7E94\u7E96\u7E8E\u7E9B\u7E9C\u7F38\u7F3A\u7F45\u7F4C\u7F4D\u7F4E\u7F50\u7F51\u7F55\u7F54\u7F58\u7F5F\u7F60\u7F68\u7F69\u7F67\u7F78\u7F82\u7F86\u7F83\u7F88\u7F87\u7F8C\u7F94\u7F9E\u7F9D\u7F9A\u7FA3\u7FAF\u7FB2\u7FB9\u7FAE\u7FB6\u7FB8\u8B71\u7FC5\u7FC6\u7FCA\u7FD5\u7FD4\u7FE1\u7FE6\u7FE9\u7FF3\u7FF9\u98DC\u8006\u8004\u800B\u8012\u8018\u8019\u801C\u8021\u8028\u803F\u803B\u804A\u8046\u8052\u8058\u805A\u805F\u8062\u8068\u8073\u8072\u8070\u8076\u8079\u807D\u807F\u8084\u8086\u8085\u809B\u8093\u809A\u80AD\u5190\u80AC\u80DB\u80E5\u80D9\u80DD\u80C4\u80DA\u80D6\u8109\u80EF\u80F1\u811B\u8129\u8123\u812F\u814B\u968B\u8146\u813E\u8153\u8151\u80FC\u8171\u816E\u8165\u8166\u8174\u8183\u8188\u818A\u8180\u8182\u81A0\u8195\u81A4\u81A3\u815F\u8193\u81A9\u81B0\u81B5\u81BE\u81B8\u81BD\u81C0\u81C2\u81BA\u81C9\u81CD\u81D1\u81D9\u81D8\u81C8\u81DA\u81DF\u81E0\u81E7\u81FA\u81FB\u81FE\u8201\u8202\u8205\u8207\u820A\u820D\u8210\u8216\u8229\u822B\u8238\u8233\u8240\u8259\u8258\u825D\u825A\u825F\u8264\u8262\u8268\u826A\u826B\u822E\u8271\u8277\u8278\u827E\u828D\u8292\u82AB\u829F\u82BB\u82AC\u82E1\u82E3\u82DF\u82D2\u82F4\u82F3\u82FA\u8393\u8303\u82FB\u82F9\u82DE\u8306\u82DC\u8309\u82D9\u8335\u8334\u8316\u8332\u8331\u8340\u8339\u8350\u8345\u832F\u832B\u8317\u8318\u8385\u839A\u83AA\u839F\u83A2\u8396\u8323\u838E\u8387\u838A\u837C\u83B5\u8373\u8375\u83A0\u8389\u83A8\u83F4\u8413\u83EB\u83CE\u83FD\u8403\u83D8\u840B\u83C1\u83F7\u8407\u83E0\u83F2\u840D\u8422\u8420\u83BD\u8438\u8506\u83FB\u846D\u842A\u843C\u855A\u8484\u8477\u846B\u84AD\u846E\u8482\u8469\u8446\u842C\u846F\u8479\u8435\u84CA\u8462\u84B9\u84BF\u849F\u84D9\u84CD\u84BB\u84DA\u84D0\u84C1\u84C6\u84D6\u84A1\u8521\u84FF\u84F4\u8517\u8518\u852C\u851F\u8515\u8514\u84FC\u8540\u8563\u8558\u8548\u8541\u8602\u854B\u8555\u8580\u85A4\u8588\u8591\u858A\u85A8\u856D\u8594\u859B\u85EA\u8587\u859C\u8577\u857E\u8590\u85C9\u85BA\u85CF\u85B9\u85D0\u85D5\u85DD\u85E5\u85DC\u85F9\u860A\u8613\u860B\u85FE\u85FA\u8606\u8622\u861A\u8630\u863F\u864D\u4E55\u8654\u865F\u8667\u8671\u8693\u86A3\u86A9\u86AA\u868B\u868C\u86B6\u86AF\u86C4\u86C6\u86B0\u86C9\u8823\u86AB\u86D4\u86DE\u86E9\u86EC\u86DF\u86DB\u86EF\u8712\u8706\u8708\u8700\u8703\u86FB\u8711\u8709\u870D\u86F9\u870A\u8734\u873F\u8737\u873B\u8725\u8729\u871A\u8760\u875F\u8778\u874C\u874E\u8774\u8757\u8768\u876E\u8759\u8753\u8763\u876A\u8805\u87A2\u879F\u8782\u87AF\u87CB\u87BD\u87C0\u87D0\u96D6\u87AB\u87C4\u87B3\u87C7\u87C6\u87BB\u87EF\u87F2\u87E0\u880F\u880D\u87FE\u87F6\u87F7\u880E\u87D2\u8811\u8816\u8815\u8822\u8821\u8831\u8836\u8839\u8827\u883B\u8844\u8842\u8852\u8859\u885E\u8862\u886B\u8881\u887E\u889E\u8875\u887D\u88B5\u8872\u8882\u8897\u8892\u88AE\u8899\u88A2\u888D\u88A4\u88B0\u88BF\u88B1\u88C3\u88C4\u88D4\u88D8\u88D9\u88DD\u88F9\u8902\u88FC\u88F4\u88E8\u88F2\u8904\u890C\u890A\u8913\u8943\u891E\u8925\u892A\u892B\u8941\u8944\u893B\u8936\u8938\u894C\u891D\u8960\u895E\u8966\u8964\u896D\u896A\u896F\u8974\u8977\u897E\u8983\u8988\u898A\u8993\u8998\u89A1\u89A9\u89A6\u89AC\u89AF\u89B2\u89BA\u89BD\u89BF\u89C0\u89DA\u89DC\u89DD\u89E7\u89F4\u89F8\u8A03\u8A16\u8A10\u8A0C\u8A1B\u8A1D\u8A25\u8A36\u8A41\u8A5B\u8A52\u8A46\u8A48\u8A7C\u8A6D\u8A6C\u8A62\u8A85\u8A82\u8A84\u8AA8\u8AA1\u8A91\u8AA5\u8AA6\u8A9A\u8AA3\u8AC4\u8ACD\u8AC2\u8ADA\u8AEB\u8AF3\u8AE7\u8AE4\u8AF1\u8B14\u8AE0\u8AE2\u8AF7\u8ADE\u8ADB\u8B0C\u8B07\u8B1A\u8AE1\u8B16\u8B10\u8B17\u8B20\u8B33\u97AB\u8B26\u8B2B\u8B3E\u8B28\u8B41\u8B4C\u8B4F\u8B4E\u8B49\u8B56\u8B5B\u8B5A\u8B6B\u8B5F\u8B6C\u8B6F\u8B74\u8B7D\u8B80\u8B8C\u8B8E\u8B92\u8B93\u8B96\u8B99\u8B9A\u8C3A\u8C41\u8C3F\u8C48\u8C4C\u8C4E\u8C50\u8C55\u8C62\u8C6C\u8C78\u8C7A\u8C82\u8C89\u8C85\u8C8A\u8C8D\u8C8E\u8C94\u8C7C\u8C98\u621D\u8CAD\u8CAA\u8CBD\u8CB2\u8CB3\u8CAE\u8CB6\u8CC8\u8CC1\u8CE4\u8CE3\u8CDA\u8CFD\u8CFA\u8CFB\u8D04\u8D05\u8D0A\u8D07\u8D0F\u8D0D\u8D10\u9F4E\u8D13\u8CCD\u8D14\u8D16\u8D67\u8D6D\u8D71\u8D73\u8D81\u8D99\u8DC2\u8DBE\u8DBA\u8DCF\u8DDA\u8DD6\u8DCC\u8DDB\u8DCB\u8DEA\u8DEB\u8DDF\u8DE3\u8DFC\u8E08\u8E09\u8DFF\u8E1D\u8E1E\u8E10\u8E1F\u8E42\u8E35\u8E30\u8E34\u8E4A\u8E47\u8E49\u8E4C\u8E50\u8E48\u8E59\u8E64\u8E60\u8E2A\u8E63\u8E55\u8E76\u8E72\u8E7C\u8E81\u8E87\u8E85\u8E84\u8E8B\u8E8A\u8E93\u8E91\u8E94\u8E99\u8EAA\u8EA1\u8EAC\u8EB0\u8EC6\u8EB1\u8EBE\u8EC5\u8EC8\u8ECB\u8EDB\u8EE3\u8EFC\u8EFB\u8EEB\u8EFE\u8F0A\u8F05\u8F15\u8F12\u8F19\u8F13\u8F1C\u8F1F\u8F1B\u8F0C\u8F26\u8F33\u8F3B\u8F39\u8F45\u8F42\u8F3E\u8F4C\u8F49\u8F46\u8F4E\u8F57\u8F5C\u8F62\u8F63\u8F64\u8F9C\u8F9F\u8FA3\u8FAD\u8FAF\u8FB7\u8FDA\u8FE5\u8FE2\u8FEA\u8FEF\u9087\u8FF4\u9005\u8FF9\u8FFA\u9011\u9015\u9021\u900D\u901E\u9016\u900B\u9027\u9036\u9035\u9039\u8FF8\u904F\u9050\u9051\u9052\u900E\u9049\u903E\u9056\u9058\u905E\u9068\u906F\u9076\u96A8\u9072\u9082\u907D\u9081\u9080\u908A\u9089\u908F\u90A8\u90AF\u90B1\u90B5\u90E2\u90E4\u6248\u90DB\u9102\u9112\u9119\u9132\u9130\u914A\u9156\u9158\u9163\u9165\u9169\u9173\u9172\u918B\u9189\u9182\u91A2\u91AB\u91AF\u91AA\u91B5\u91B4\u91BA\u91C0\u91C1\u91C9\u91CB\u91D0\u91D6\u91DF\u91E1\u91DB\u91FC\u91F5\u91F6\u921E\u91FF\u9214\u922C\u9215\u9211\u925E\u9257\u9245\u9249\u9264\u9248\u9295\u923F\u924B\u9250\u929C\u9296\u9293\u929B\u925A\u92CF\u92B9\u92B7\u92E9\u930F\u92FA\u9344\u932E\u9319\u9322\u931A\u9323\u933A\u9335\u933B\u935C\u9360\u937C\u936E\u9356\u93B0\u93AC\u93AD\u9394\u93B9\u93D6\u93D7\u93E8\u93E5\u93D8\u93C3\u93DD\u93D0\u93C8\u93E4\u941A\u9414\u9413\u9403\u9407\u9410\u9436\u942B\u9435\u9421\u943A\u9441\u9452\u9444\u945B\u9460\u9462\u945E\u946A\u9229\u9470\u9475\u9477\u947D\u945A\u947C\u947E\u9481\u947F\u9582\u9587\u958A\u9594\u9596\u9598\u9599\u95A0\u95A8\u95A7\u95AD\u95BC\u95BB\u95B9\u95BE\u95CA\u6FF6\u95C3\u95CD\u95CC\u95D5\u95D4\u95D6\u95DC\u95E1\u95E5\u95E2\u9621\u9628\u962E\u962F\u9642\u964C\u964F\u964B\u9677\u965C\u965E\u965D\u965F\u9666\u9672\u966C\u968D\u9698\u9695\u9697\u96AA\u96A7\u96B1\u96B2\u96B0\u96B4\u96B6\u96B8\u96B9\u96CE\u96CB\u96C9\u96CD\u894D\u96DC\u970D\u96D5\u96F9\u9704\u9706\u9708\u9713\u970E\u9711\u970F\u9716\u9719\u9724\u972A\u9730\u9739\u973D\u973E\u9744\u9746\u9748\u9742\u9749\u975C\u9760\u9764\u9766\u9768\u52D2\u976B\u9771\u9779\u9785\u977C\u9781\u977A\u9786\u978B\u978F\u9790\u979C\u97A8\u97A6\u97A3\u97B3\u97B4\u97C3\u97C6\u97C8\u97CB\u97DC\u97ED\u9F4F\u97F2\u7ADF\u97F6\u97F5\u980F\u980C\u9838\u9824\u9821\u9837\u983D\u9846\u984F\u984B\u986B\u986F\u9870\u9871\u9874\u9873\u98AA\u98AF\u98B1\u98B6\u98C4\u98C3\u98C6\u98E9\u98EB\u9903\u9909\u9912\u9914\u9918\u9921\u991D\u991E\u9924\u9920\u992C\u992E\u993D\u993E\u9942\u9949\u9945\u9950\u994B\u9951\u9952\u994C\u9955\u9997\u9998\u99A5\u99AD\u99AE\u99BC\u99DF\u99DB\u99DD\u99D8\u99D1\u99ED\u99EE\u99F1\u99F2\u99FB\u99F8\u9A01\u9A0F\u9A05\u99E2\u9A19\u9A2B\u9A37\u9A45\u9A42\u9A40\u9A43\u9A3E\u9A55\u9A4D\u9A5B\u9A57\u9A5F\u9A62\u9A65\u9A64\u9A69\u9A6B\u9A6A\u9AAD\u9AB0\u9ABC\u9AC0\u9ACF\u9AD1\u9AD3\u9AD4\u9ADE\u9ADF\u9AE2\u9AE3\u9AE6\u9AEF\u9AEB\u9AEE\u9AF4\u9AF1\u9AF7\u9AFB\u9B06\u9B18\u9B1A\u9B1F\u9B22\u9B23\u9B25\u9B27\u9B28\u9B29\u9B2A\u9B2E\u9B2F\u9B32\u9B44\u9B43\u9B4F\u9B4D\u9B4E\u9B51\u9B58\u9B74\u9B93\u9B83\u9B91\u9B96\u9B97\u9B9F\u9BA0\u9BA8\u9BB4\u9BC0\u9BCA\u9BB9\u9BC6\u9BCF\u9BD1\u9BD2\u9BE3\u9BE2\u9BE4\u9BD4\u9BE1\u9C3A\u9BF2\u9BF1\u9BF0\u9C15\u9C14\u9C09\u9C13\u9C0C\u9C06\u9C08\u9C12\u9C0A\u9C04\u9C2E\u9C1B\u9C25\u9C24\u9C21\u9C30\u9C47\u9C32\u9C46\u9C3E\u9C5A\u9C60\u9C67\u9C76\u9C78\u9CE7\u9CEC\u9CF0\u9D09\u9D08\u9CEB\u9D03\u9D06\u9D2A\u9D26\u9DAF\u9D23\u9D1F\u9D44\u9D15\u9D12\u9D41\u9D3F\u9D3E\u9D46\u9D48\u9D5D\u9D5E\u9D64\u9D51\u9D50\u9D59\u9D72\u9D89\u9D87\u9DAB\u9D6F\u9D7A\u9D9A\u9DA4\u9DA9\u9DB2\u9DC4\u9DC1\u9DBB\u9DB8\u9DBA\u9DC6\u9DCF\u9DC2\u9DD9\u9DD3\u9DF8\u9DE6\u9DED\u9DEF\u9DFD\u9E1A\u9E1B\u9E1E\u9E75\u9E79\u9E7D\u9E81\u9E88\u9E8B\u9E8C\u9E92\u9E95\u9E91\u9E9D\u9EA5\u9EA9\u9EB8\u9EAA\u9EAD\u9761\u9ECC\u9ECE\u9ECF\u9ED0\u9ED4\u9EDC\u9EDE\u9EDD\u9EE0\u9EE5\u9EE8\u9EEF\u9EF4\u9EF6\u9EF7\u9EF9\u9EFB\u9EFC\u9EFD\u9F07\u9F08\u76B7\u9F15\u9F21\u9F2C\u9F3E\u9F4A\u9F52\u9F54\u9F63\u9F5F\u9F60\u9F61\u9F66\u9F67\u9F6C\u9F6A\u9F77\u9F72\u9F76\u9F95\u9F9C\u9FA0\u582F\u69C7\u9059\u7464\u51DC\u7199\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u7E8A\u891C\u9348\u9288\u84DC\u4FC9\u70BB\u6631\u68C8\u92F9\u66FB\u5F45\u4E28\u4EE1\u4EFC\u4F00\u4F03\u4F39\u4F56\u4F92\u4F8A\u4F9A\u4F94\u4FCD\u5040\u5022\u4FFF\u501E\u5046\u5070\u5042\u5094\u50F4\u50D8\u514A\u5164\u519D\u51BE\u51EC\u5215\u529C\u52A6\u52C0\u52DB\u5300\u5307\u5324\u5372\u5393\u53B2\u53DD\uFA0E\u549C\u548A\u54A9\u54FF\u5586\u5759\u5765\u57AC\u57C8\u57C7\uFA0F\uFA10\u589E\u58B2\u590B\u5953\u595B\u595D\u5963\u59A4\u59BA\u5B56\u5BC0\u752F\u5BD8\u5BEC\u5C1E\u5CA6\u5CBA\u5CF5\u5D27\u5D53\uFA11\u5D42\u5D6D\u5DB8\u5DB9\u5DD0\u5F21\u5F34\u5F67\u5FB7\u5FDE\u605D\u6085\u608A\u60DE\u60D5\u6120\u60F2\u6111\u6137\u6130\u6198\u6213\u62A6\u63F5\u6460\u649D\u64CE\u654E\u6600\u6615\u663B\u6609\u662E\u661E\u6624\u6665\u6657\u6659\uFA12\u6673\u6699\u66A0\u66B2\u66BF\u66FA\u670E\uF929\u6766\u67BB\u6852\u67C0\u6801\u6844\u68CF\uFA13\u6968\uFA14\u6998\u69E2\u6A30\u6A6B\u6A46\u6A73\u6A7E\u6AE2\u6AE4\u6BD6\u6C3F\u6C5C\u6C86\u6C6F\u6CDA\u6D04\u6D87\u6D6F\u6D96\u6DAC\u6DCF\u6DF8\u6DF2\u6DFC\u6E39\u6E5C\u6E27\u6E3C\u6EBF\u6F88\u6FB5\u6FF5\u7005\u7007\u7028\u7085\u70AB\u710F\u7104\u715C\u7146\u7147\uFA15\u71C1\u71FE\u72B1\u72BE\u7324\uFA16\u7377\u73BD\u73C9\u73D6\u73E3\u73D2\u7407\u73F5\u7426\u742A\u7429\u742E\u7462\u7489\u749F\u7501\u756F\u7682\u769C\u769E\u769B\u76A6\uFA17\u7746\u52AF\u7821\u784E\u7864\u787A\u7930\uFA18\uFA19\uFA1A\u7994\uFA1B\u799B\u7AD1\u7AE7\uFA1C\u7AEB\u7B9E\uFA1D\u7D48\u7D5C\u7DB7\u7DA0\u7DD6\u7E52\u7F47\u7FA1\uFA1E\u8301\u8362\u837F\u83C7\u83F6\u8448\u84B4\u8553\u8559\u856B\uFA1F\u85B0\uFA20\uFA21\u8807\u88F5\u8A12\u8A37\u8A79\u8AA7\u8ABE\u8ADF\uFA22\u8AF6\u8B53\u8B7F\u8CF0\u8CF4\u8D12\u8D76\uFA23\u8ECF\uFA24\uFA25\u9067\u90DE\uFA26\u9115\u9127\u91DA\u91D7\u91DE\u91ED\u91EE\u91E4\u91E5\u9206\u9210\u920A\u923A\u9240\u923C\u924E\u9259\u9251\u9239\u9267\u92A7\u9277\u9278\u92E7\u92D7\u92D9\u92D0\uFA27\u92D5\u92E0\u92D3\u9325\u9321\u92FB\uFA28\u931E\u92FF\u931D\u9302\u9370\u9357\u93A4\u93C6\u93DE\u93F8\u9431\u9445\u9448\u9592\uF9DC\uFA29\u969D\u96AF\u9733\u973B\u9743\u974D\u974F\u9751\u9755\u9857\u9865\uFA2A\uFA2B\u9927\uFA2C\u999E\u9A4E\u9AD9\u9ADC\u9B75\u9B72\u9B8F\u9BB1\u9BBB\u9C00\u9D70\u9D6B\uFA2D\u9E19\u9ED1\x00\x00\u2170\u2171\u2172\u2173\u2174\u2175\u2176\u2177\u2178\u2179\uFFE2\uFFE4\uFF07\uFF02\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\uE000\uE001\uE002\uE003\uE004\uE005\uE006\uE007\uE008\uE009\uE00A\uE00B\uE00C\uE00D\uE00E\uE00F\uE010\uE011\uE012\uE013\uE014\uE015\uE016\uE017\uE018\uE019\uE01A\uE01B\uE01C\uE01D\uE01E\uE01F\uE020\uE021\uE022\uE023\uE024\uE025\uE026\uE027\uE028\uE029\uE02A\uE02B\uE02C\uE02D\uE02E\uE02F\uE030\uE031\uE032\uE033\uE034\uE035\uE036\uE037\uE038\uE039\uE03A\uE03B\uE03C\uE03D\uE03E\uE03F\uE040\uE041\uE042\uE043\uE044\uE045\uE046\uE047\uE048\uE049\uE04A\uE04B\uE04C\uE04D\uE04E\uE04F\uE050\uE051\uE052\uE053\uE054\uE055\uE056\uE057\uE058\uE059\uE05A\uE05B\uE05C\uE05D\uE05E\uE05F\uE060\uE061\uE062\uE063\uE064\uE065\uE066\uE067\uE068\uE069\uE06A\uE06B\uE06C\uE06D\uE06E\uE06F\uE070\uE071\uE072\uE073\uE074\uE075\uE076\uE077\uE078\uE079\uE07A\uE07B\uE07C\uE07D\uE07E\uE07F\uE080\uE081\uE082\uE083\uE084\uE085\uE086\uE087\uE088\uE089\uE08A\uE08B\uE08C\uE08D\uE08E\uE08F\uE090\uE091\uE092\uE093\uE094\uE095\uE096\uE097\uE098\uE099\uE09A\uE09B\uE09C\uE09D\uE09E\uE09F\uE0A0\uE0A1\uE0A2\uE0A3\uE0A4\uE0A5\uE0A6\uE0A7\uE0A8\uE0A9\uE0AA\uE0AB\uE0AC\uE0AD\uE0AE\uE0AF\uE0B0\uE0B1\uE0B2\uE0B3\uE0B4\uE0B5\uE0B6\uE0B7\uE0B8\uE0B9\uE0BA\uE0BB\uE0BC\uE0BD\uE0BE\uE0BF\uE0C0\uE0C1\uE0C2\uE0C3\uE0C4\uE0C5\uE0C6\uE0C7\uE0C8\uE0C9\uE0CA\uE0CB\uE0CC\uE0CD\uE0CE\uE0CF\uE0D0\uE0D1\uE0D2\uE0D3\uE0D4\uE0D5\uE0D6\uE0D7\uE0D8\uE0D9\uE0DA\uE0DB\uE0DC\uE0DD\uE0DE\uE0DF\uE0E0\uE0E1\uE0E2\uE0E3\uE0E4\uE0E5\uE0E6\uE0E7\uE0E8\uE0E9\uE0EA\uE0EB\uE0EC\uE0ED\uE0EE\uE0EF\uE0F0\uE0F1\uE0F2\uE0F3\uE0F4\uE0F5\uE0F6\uE0F7\uE0F8\uE0F9\uE0FA\uE0FB\uE0FC\uE0FD\uE0FE\uE0FF\uE100\uE101\uE102\uE103\uE104\uE105\uE106\uE107\uE108\uE109\uE10A\uE10B\uE10C\uE10D\uE10E\uE10F\uE110\uE111\uE112\uE113\uE114\uE115\uE116\uE117\uE118\uE119\uE11A\uE11B\uE11C\uE11D\uE11E\uE11F\uE120\uE121\uE122\uE123\uE124\uE125\uE126\uE127\uE128\uE129\uE12A\uE12B\uE12C\uE12D\uE12E\uE12F\uE130\uE131\uE132\uE133\uE134\uE135\uE136\uE137\uE138\uE139\uE13A\uE13B\uE13C\uE13D\uE13E\uE13F\uE140\uE141\uE142\uE143\uE144\uE145\uE146\uE147\uE148\uE149\uE14A\uE14B\uE14C\uE14D\uE14E\uE14F\uE150\uE151\uE152\uE153\uE154\uE155\uE156\uE157\uE158\uE159\uE15A\uE15B\uE15C\uE15D\uE15E\uE15F\uE160\uE161\uE162\uE163\uE164\uE165\uE166\uE167\uE168\uE169\uE16A\uE16B\uE16C\uE16D\uE16E\uE16F\uE170\uE171\uE172\uE173\uE174\uE175\uE176\uE177\uE178\uE179\uE17A\uE17B\uE17C\uE17D\uE17E\uE17F\uE180\uE181\uE182\uE183\uE184\uE185\uE186\uE187\uE188\uE189\uE18A\uE18B\uE18C\uE18D\uE18E\uE18F\uE190\uE191\uE192\uE193\uE194\uE195\uE196\uE197\uE198\uE199\uE19A\uE19B\uE19C\uE19D\uE19E\uE19F\uE1A0\uE1A1\uE1A2\uE1A3\uE1A4\uE1A5\uE1A6\uE1A7\uE1A8\uE1A9\uE1AA\uE1AB\uE1AC\uE1AD\uE1AE\uE1AF\uE1B0\uE1B1\uE1B2\uE1B3\uE1B4\uE1B5\uE1B6\uE1B7\uE1B8\uE1B9\uE1BA\uE1BB\uE1BC\uE1BD\uE1BE\uE1BF\uE1C0\uE1C1\uE1C2\uE1C3\uE1C4\uE1C5\uE1C6\uE1C7\uE1C8\uE1C9\uE1CA\uE1CB\uE1CC\uE1CD\uE1CE\uE1CF\uE1D0\uE1D1\uE1D2\uE1D3\uE1D4\uE1D5\uE1D6\uE1D7\uE1D8\uE1D9\uE1DA\uE1DB\uE1DC\uE1DD\uE1DE\uE1DF\uE1E0\uE1E1\uE1E2\uE1E3\uE1E4\uE1E5\uE1E6\uE1E7\uE1E8\uE1E9\uE1EA\uE1EB\uE1EC\uE1ED\uE1EE\uE1EF\uE1F0\uE1F1\uE1F2\uE1F3\uE1F4\uE1F5\uE1F6\uE1F7\uE1F8\uE1F9\uE1FA\uE1FB\uE1FC\uE1FD\uE1FE\uE1FF\uE200\uE201\uE202\uE203\uE204\uE205\uE206\uE207\uE208\uE209\uE20A\uE20B\uE20C\uE20D\uE20E\uE20F\uE210\uE211\uE212\uE213\uE214\uE215\uE216\uE217\uE218\uE219\uE21A\uE21B\uE21C\uE21D\uE21E\uE21F\uE220\uE221\uE222\uE223\uE224\uE225\uE226\uE227\uE228\uE229\uE22A\uE22B\uE22C\uE22D\uE22E\uE22F\uE230\uE231\uE232\uE233\uE234\uE235\uE236\uE237\uE238\uE239\uE23A\uE23B\uE23C\uE23D\uE23E\uE23F\uE240\uE241\uE242\uE243\uE244\uE245\uE246\uE247\uE248\uE249\uE24A\uE24B\uE24C\uE24D\uE24E\uE24F\uE250\uE251\uE252\uE253\uE254\uE255\uE256\uE257\uE258\uE259\uE25A\uE25B\uE25C\uE25D\uE25E\uE25F\uE260\uE261\uE262\uE263\uE264\uE265\uE266\uE267\uE268\uE269\uE26A\uE26B\uE26C\uE26D\uE26E\uE26F\uE270\uE271\uE272\uE273\uE274\uE275\uE276\uE277\uE278\uE279\uE27A\uE27B\uE27C\uE27D\uE27E\uE27F\uE280\uE281\uE282\uE283\uE284\uE285\uE286\uE287\uE288\uE289\uE28A\uE28B\uE28C\uE28D\uE28E\uE28F\uE290\uE291\uE292\uE293\uE294\uE295\uE296\uE297\uE298\uE299\uE29A\uE29B\uE29C\uE29D\uE29E\uE29F\uE2A0\uE2A1\uE2A2\uE2A3\uE2A4\uE2A5\uE2A6\uE2A7\uE2A8\uE2A9\uE2AA\uE2AB\uE2AC\uE2AD\uE2AE\uE2AF\uE2B0\uE2B1\uE2B2\uE2B3\uE2B4\uE2B5\uE2B6\uE2B7\uE2B8\uE2B9\uE2BA\uE2BB\uE2BC\uE2BD\uE2BE\uE2BF\uE2C0\uE2C1\uE2C2\uE2C3\uE2C4\uE2C5\uE2C6\uE2C7\uE2C8\uE2C9\uE2CA\uE2CB\uE2CC\uE2CD\uE2CE\uE2CF\uE2D0\uE2D1\uE2D2\uE2D3\uE2D4\uE2D5\uE2D6\uE2D7\uE2D8\uE2D9\uE2DA\uE2DB\uE2DC\uE2DD\uE2DE\uE2DF\uE2E0\uE2E1\uE2E2\uE2E3\uE2E4\uE2E5\uE2E6\uE2E7\uE2E8\uE2E9\uE2EA\uE2EB\uE2EC\uE2ED\uE2EE\uE2EF\uE2F0\uE2F1\uE2F2\uE2F3\uE2F4\uE2F5\uE2F6\uE2F7\uE2F8\uE2F9\uE2FA\uE2FB\uE2FC\uE2FD\uE2FE\uE2FF\uE300\uE301\uE302\uE303\uE304\uE305\uE306\uE307\uE308\uE309\uE30A\uE30B\uE30C\uE30D\uE30E\uE30F\uE310\uE311\uE312\uE313\uE314\uE315\uE316\uE317\uE318\uE319\uE31A\uE31B\uE31C\uE31D\uE31E\uE31F\uE320\uE321\uE322\uE323\uE324\uE325\uE326\uE327\uE328\uE329\uE32A\uE32B\uE32C\uE32D\uE32E\uE32F\uE330\uE331\uE332\uE333\uE334\uE335\uE336\uE337\uE338\uE339\uE33A\uE33B\uE33C\uE33D\uE33E\uE33F\uE340\uE341\uE342\uE343\uE344\uE345\uE346\uE347\uE348\uE349\uE34A\uE34B\uE34C\uE34D\uE34E\uE34F\uE350\uE351\uE352\uE353\uE354\uE355\uE356\uE357\uE358\uE359\uE35A\uE35B\uE35C\uE35D\uE35E\uE35F\uE360\uE361\uE362\uE363\uE364\uE365\uE366\uE367\uE368\uE369\uE36A\uE36B\uE36C\uE36D\uE36E\uE36F\uE370\uE371\uE372\uE373\uE374\uE375\uE376\uE377\uE378\uE379\uE37A\uE37B\uE37C\uE37D\uE37E\uE37F\uE380\uE381\uE382\uE383\uE384\uE385\uE386\uE387\uE388\uE389\uE38A\uE38B\uE38C\uE38D\uE38E\uE38F\uE390\uE391\uE392\uE393\uE394\uE395\uE396\uE397\uE398\uE399\uE39A\uE39B\uE39C\uE39D\uE39E\uE39F\uE3A0\uE3A1\uE3A2\uE3A3\uE3A4\uE3A5\uE3A6\uE3A7\uE3A8\uE3A9\uE3AA\uE3AB\uE3AC\uE3AD\uE3AE\uE3AF\uE3B0\uE3B1\uE3B2\uE3B3\uE3B4\uE3B5\uE3B6\uE3B7\uE3B8\uE3B9\uE3BA\uE3BB\uE3BC\uE3BD\uE3BE\uE3BF\uE3C0\uE3C1\uE3C2\uE3C3\uE3C4\uE3C5\uE3C6\uE3C7\uE3C8\uE3C9\uE3CA\uE3CB\uE3CC\uE3CD\uE3CE\uE3CF\uE3D0\uE3D1\uE3D2\uE3D3\uE3D4\uE3D5\uE3D6\uE3D7\uE3D8\uE3D9\uE3DA\uE3DB\uE3DC\uE3DD\uE3DE\uE3DF\uE3E0\uE3E1\uE3E2\uE3E3\uE3E4\uE3E5\uE3E6\uE3E7\uE3E8\uE3E9\uE3EA\uE3EB\uE3EC\uE3ED\uE3EE\uE3EF\uE3F0\uE3F1\uE3F2\uE3F3\uE3F4\uE3F5\uE3F6\uE3F7\uE3F8\uE3F9\uE3FA\uE3FB\uE3FC\uE3FD\uE3FE\uE3FF\uE400\uE401\uE402\uE403\uE404\uE405\uE406\uE407\uE408\uE409\uE40A\uE40B\uE40C\uE40D\uE40E\uE40F\uE410\uE411\uE412\uE413\uE414\uE415\uE416\uE417\uE418\uE419\uE41A\uE41B\uE41C\uE41D\uE41E\uE41F\uE420\uE421\uE422\uE423\uE424\uE425\uE426\uE427\uE428\uE429\uE42A\uE42B\uE42C\uE42D\uE42E\uE42F\uE430\uE431\uE432\uE433\uE434\uE435\uE436\uE437\uE438\uE439\uE43A\uE43B\uE43C\uE43D\uE43E\uE43F\uE440\uE441\uE442\uE443\uE444\uE445\uE446\uE447\uE448\uE449\uE44A\uE44B\uE44C\uE44D\uE44E\uE44F\uE450\uE451\uE452\uE453\uE454\uE455\uE456\uE457\uE458\uE459\uE45A\uE45B\uE45C\uE45D\uE45E\uE45F\uE460\uE461\uE462\uE463\uE464\uE465\uE466\uE467\uE468\uE469\uE46A\uE46B\uE46C\uE46D\uE46E\uE46F\uE470\uE471\uE472\uE473\uE474\uE475\uE476\uE477\uE478\uE479\uE47A\uE47B\uE47C\uE47D\uE47E\uE47F\uE480\uE481\uE482\uE483\uE484\uE485\uE486\uE487\uE488\uE489\uE48A\uE48B\uE48C\uE48D\uE48E\uE48F\uE490\uE491\uE492\uE493\uE494\uE495\uE496\uE497\uE498\uE499\uE49A\uE49B\uE49C\uE49D\uE49E\uE49F\uE4A0\uE4A1\uE4A2\uE4A3\uE4A4\uE4A5\uE4A6\uE4A7\uE4A8\uE4A9\uE4AA\uE4AB\uE4AC\uE4AD\uE4AE\uE4AF\uE4B0\uE4B1\uE4B2\uE4B3\uE4B4\uE4B5\uE4B6\uE4B7\uE4B8\uE4B9\uE4BA\uE4BB\uE4BC\uE4BD\uE4BE\uE4BF\uE4C0\uE4C1\uE4C2\uE4C3\uE4C4\uE4C5\uE4C6\uE4C7\uE4C8\uE4C9\uE4CA\uE4CB\uE4CC\uE4CD\uE4CE\uE4CF\uE4D0\uE4D1\uE4D2\uE4D3\uE4D4\uE4D5\uE4D6\uE4D7\uE4D8\uE4D9\uE4DA\uE4DB\uE4DC\uE4DD\uE4DE\uE4DF\uE4E0\uE4E1\uE4E2\uE4E3\uE4E4\uE4E5\uE4E6\uE4E7\uE4E8\uE4E9\uE4EA\uE4EB\uE4EC\uE4ED\uE4EE\uE4EF\uE4F0\uE4F1\uE4F2\uE4F3\uE4F4\uE4F5\uE4F6\uE4F7\uE4F8\uE4F9\uE4FA\uE4FB\uE4FC\uE4FD\uE4FE\uE4FF\uE500\uE501\uE502\uE503\uE504\uE505\uE506\uE507\uE508\uE509\uE50A\uE50B\uE50C\uE50D\uE50E\uE50F\uE510\uE511\uE512\uE513\uE514\uE515\uE516\uE517\uE518\uE519\uE51A\uE51B\uE51C\uE51D\uE51E\uE51F\uE520\uE521\uE522\uE523\uE524\uE525\uE526\uE527\uE528\uE529\uE52A\uE52B\uE52C\uE52D\uE52E\uE52F\uE530\uE531\uE532\uE533\uE534\uE535\uE536\uE537\uE538\uE539\uE53A\uE53B\uE53C\uE53D\uE53E\uE53F\uE540\uE541\uE542\uE543\uE544\uE545\uE546\uE547\uE548\uE549\uE54A\uE54B\uE54C\uE54D\uE54E\uE54F\uE550\uE551\uE552\uE553\uE554\uE555\uE556\uE557\uE558\uE559\uE55A\uE55B\uE55C\uE55D\uE55E\uE55F\uE560\uE561\uE562\uE563\uE564\uE565\uE566\uE567\uE568\uE569\uE56A\uE56B\uE56C\uE56D\uE56E\uE56F\uE570\uE571\uE572\uE573\uE574\uE575\uE576\uE577\uE578\uE579\uE57A\uE57B\uE57C\uE57D\uE57E\uE57F\uE580\uE581\uE582\uE583\uE584\uE585\uE586\uE587\uE588\uE589\uE58A\uE58B\uE58C\uE58D\uE58E\uE58F\uE590\uE591\uE592\uE593\uE594\uE595\uE596\uE597\uE598\uE599\uE59A\uE59B\uE59C\uE59D\uE59E\uE59F\uE5A0\uE5A1\uE5A2\uE5A3\uE5A4\uE5A5\uE5A6\uE5A7\uE5A8\uE5A9\uE5AA\uE5AB\uE5AC\uE5AD\uE5AE\uE5AF\uE5B0\uE5B1\uE5B2\uE5B3\uE5B4\uE5B5\uE5B6\uE5B7\uE5B8\uE5B9\uE5BA\uE5BB\uE5BC\uE5BD\uE5BE\uE5BF\uE5C0\uE5C1\uE5C2\uE5C3\uE5C4\uE5C5\uE5C6\uE5C7\uE5C8\uE5C9\uE5CA\uE5CB\uE5CC\uE5CD\uE5CE\uE5CF\uE5D0\uE5D1\uE5D2\uE5D3\uE5D4\uE5D5\uE5D6\uE5D7\uE5D8\uE5D9\uE5DA\uE5DB\uE5DC\uE5DD\uE5DE\uE5DF\uE5E0\uE5E1\uE5E2\uE5E3\uE5E4\uE5E5\uE5E6\uE5E7\uE5E8\uE5E9\uE5EA\uE5EB\uE5EC\uE5ED\uE5EE\uE5EF\uE5F0\uE5F1\uE5F2\uE5F3\uE5F4\uE5F5\uE5F6\uE5F7\uE5F8\uE5F9\uE5FA\uE5FB\uE5FC\uE5FD\uE5FE\uE5FF\uE600\uE601\uE602\uE603\uE604\uE605\uE606\uE607\uE608\uE609\uE60A\uE60B\uE60C\uE60D\uE60E\uE60F\uE610\uE611\uE612\uE613\uE614\uE615\uE616\uE617\uE618\uE619\uE61A\uE61B\uE61C\uE61D\uE61E\uE61F\uE620\uE621\uE622\uE623\uE624\uE625\uE626\uE627\uE628\uE629\uE62A\uE62B\uE62C\uE62D\uE62E\uE62F\uE630\uE631\uE632\uE633\uE634\uE635\uE636\uE637\uE638\uE639\uE63A\uE63B\uE63C\uE63D\uE63E\uE63F\uE640\uE641\uE642\uE643\uE644\uE645\uE646\uE647\uE648\uE649\uE64A\uE64B\uE64C\uE64D\uE64E\uE64F\uE650\uE651\uE652\uE653\uE654\uE655\uE656\uE657\uE658\uE659\uE65A\uE65B\uE65C\uE65D\uE65E\uE65F\uE660\uE661\uE662\uE663\uE664\uE665\uE666\uE667\uE668\uE669\uE66A\uE66B\uE66C\uE66D\uE66E\uE66F\uE670\uE671\uE672\uE673\uE674\uE675\uE676\uE677\uE678\uE679\uE67A\uE67B\uE67C\uE67D\uE67E\uE67F\uE680\uE681\uE682\uE683\uE684\uE685\uE686\uE687\uE688\uE689\uE68A\uE68B\uE68C\uE68D\uE68E\uE68F\uE690\uE691\uE692\uE693\uE694\uE695\uE696\uE697\uE698\uE699\uE69A\uE69B\uE69C\uE69D\uE69E\uE69F\uE6A0\uE6A1\uE6A2\uE6A3\uE6A4\uE6A5\uE6A6\uE6A7\uE6A8\uE6A9\uE6AA\uE6AB\uE6AC\uE6AD\uE6AE\uE6AF\uE6B0\uE6B1\uE6B2\uE6B3\uE6B4\uE6B5\uE6B6\uE6B7\uE6B8\uE6B9\uE6BA\uE6BB\uE6BC\uE6BD\uE6BE\uE6BF\uE6C0\uE6C1\uE6C2\uE6C3\uE6C4\uE6C5\uE6C6\uE6C7\uE6C8\uE6C9\uE6CA\uE6CB\uE6CC\uE6CD\uE6CE\uE6CF\uE6D0\uE6D1\uE6D2\uE6D3\uE6D4\uE6D5\uE6D6\uE6D7\uE6D8\uE6D9\uE6DA\uE6DB\uE6DC\uE6DD\uE6DE\uE6DF\uE6E0\uE6E1\uE6E2\uE6E3\uE6E4\uE6E5\uE6E6\uE6E7\uE6E8\uE6E9\uE6EA\uE6EB\uE6EC\uE6ED\uE6EE\uE6EF\uE6F0\uE6F1\uE6F2\uE6F3\uE6F4\uE6F5\uE6F6\uE6F7\uE6F8\uE6F9\uE6FA\uE6FB\uE6FC\uE6FD\uE6FE\uE6FF\uE700\uE701\uE702\uE703\uE704\uE705\uE706\uE707\uE708\uE709\uE70A\uE70B\uE70C\uE70D\uE70E\uE70F\uE710\uE711\uE712\uE713\uE714\uE715\uE716\uE717\uE718\uE719\uE71A\uE71B\uE71C\uE71D\uE71E\uE71F\uE720\uE721\uE722\uE723\uE724\uE725\uE726\uE727\uE728\uE729\uE72A\uE72B\uE72C\uE72D\uE72E\uE72F\uE730\uE731\uE732\uE733\uE734\uE735\uE736\uE737\uE738\uE739\uE73A\uE73B\uE73C\uE73D\uE73E\uE73F\uE740\uE741\uE742\uE743\uE744\uE745\uE746\uE747\uE748\uE749\uE74A\uE74B\uE74C\uE74D\uE74E\uE74F\uE750\uE751\uE752\uE753\uE754\uE755\uE756\uE757\u2170\u2171\u2172\u2173\u2174\u2175\u2176\u2177\u2178\u2179\u2160\u2161\u2162\u2163\u2164\u2165\u2166\u2167\u2168\u2169\uFFE2\uFFE4\uFF07\uFF02\u3231\u2116\u2121\u2235\u7E8A\u891C\u9348\u9288\u84DC\u4FC9\u70BB\u6631\u68C8\u92F9\u66FB\u5F45\u4E28\u4EE1\u4EFC\u4F00\u4F03\u4F39\u4F56\u4F92\u4F8A\u4F9A\u4F94\u4FCD\u5040\u5022\u4FFF\u501E\u5046\u5070\u5042\u5094\u50F4\u50D8\u514A\u5164\u519D\u51BE\u51EC\u5215\u529C\u52A6\u52C0\u52DB\u5300\u5307\u5324\u5372\u5393\u53B2\u53DD\uFA0E\u549C\u548A\u54A9\u54FF\u5586\u5759\u5765\u57AC\u57C8\u57C7\uFA0F\uFA10\u589E\u58B2\u590B\u5953\u595B\u595D\u5963\u59A4\u59BA\u5B56\u5BC0\u752F\u5BD8\u5BEC\u5C1E\u5CA6\u5CBA\u5CF5\u5D27\u5D53\uFA11\u5D42\u5D6D\u5DB8\u5DB9\u5DD0\u5F21\u5F34\u5F67\u5FB7\u5FDE\u605D\u6085\u608A\u60DE\u60D5\u6120\u60F2\u6111\u6137\u6130\u6198\u6213\u62A6\u63F5\u6460\u649D\u64CE\u654E\u6600\u6615\u663B\u6609\u662E\u661E\u6624\u6665\u6657\u6659\uFA12\u6673\u6699\u66A0\u66B2\u66BF\u66FA\u670E\uF929\u6766\u67BB\u6852\u67C0\u6801\u6844\u68CF\uFA13\u6968\uFA14\u6998\u69E2\u6A30\u6A6B\u6A46\u6A73\u6A7E\u6AE2\u6AE4\u6BD6\u6C3F\u6C5C\u6C86\u6C6F\u6CDA\u6D04\u6D87\u6D6F\u6D96\u6DAC\u6DCF\u6DF8\u6DF2\u6DFC\u6E39\u6E5C\u6E27\u6E3C\u6EBF\u6F88\u6FB5\u6FF5\u7005\u7007\u7028\u7085\u70AB\u710F\u7104\u715C\u7146\u7147\uFA15\u71C1\u71FE\u72B1\u72BE\u7324\uFA16\u7377\u73BD\u73C9\u73D6\u73E3\u73D2\u7407\u73F5\u7426\u742A\u7429\u742E\u7462\u7489\u749F\u7501\u756F\u7682\u769C\u769E\u769B\u76A6\uFA17\u7746\u52AF\u7821\u784E\u7864\u787A\u7930\uFA18\uFA19\uFA1A\u7994\uFA1B\u799B\u7AD1\u7AE7\uFA1C\u7AEB\u7B9E\uFA1D\u7D48\u7D5C\u7DB7\u7DA0\u7DD6\u7E52\u7F47\u7FA1\uFA1E\u8301\u8362\u837F\u83C7\u83F6\u8448\u84B4\u8553\u8559\u856B\uFA1F\u85B0\uFA20\uFA21\u8807\u88F5\u8A12\u8A37\u8A79\u8AA7\u8ABE\u8ADF\uFA22\u8AF6\u8B53\u8B7F\u8CF0\u8CF4\u8D12\u8D76\uFA23\u8ECF\uFA24\uFA25\u9067\u90DE\uFA26\u9115\u9127\u91DA\u91D7\u91DE\u91ED\u91EE\u91E4\u91E5\u9206\u9210\u920A\u923A\u9240\u923C\u924E\u9259\u9251\u9239\u9267\u92A7\u9277\u9278\u92E7\u92D7\u92D9\u92D0\uFA27\u92D5\u92E0\u92D3\u9325\u9321\u92FB\uFA28\u931E\u92FF\u931D\u9302\u9370\u9357\u93A4\u93C6\u93DE\u93F8\u9431\u9445\u9448\u9592\uF9DC\uFA29\u969D\u96AF\u9733\u973B\u9743\u974D\u974F\u9751\u9755\u9857\u9865\uFA2A\uFA2B\u9927\uFA2C\u999E\u9A4E\u9AD9\u9ADC\u9B75\u9B72\u9B8F\u9BB1\u9BBB\u9C00\u9D70\u9D6B\uFA2D\u9E19\u9ED1\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00';
  }
  protoOf(S2JapaneseText).li = function (character) {
    // Inline function 'kotlin.code' call
    switch (Char__toInt_impl_vasixd(character)) {
      case 162:
        return 33169;
      case 163:
        return 33170;
      case 172:
        return 33226;
      case 8214:
        return 33121;
      case 8722:
        return 33148;
      case 12316:
        return 33120;
      default:
        return _get_encoded__7kix4t(this).s1(new Char(character));
    }
  };
  protoOf(S2JapaneseText).qi = function (lead, trail) {
    var tmp;
    if (129 <= lead ? lead <= 159 : false) {
      tmp = lead - 129 | 0;
    } else if (224 <= lead ? lead <= 252 : false) {
      tmp = (lead - 224 | 0) + 31 | 0;
    } else {
      return null;
    }
    var row = tmp;
    var tmp_0;
    if (64 <= trail ? trail <= 126 : false) {
      tmp_0 = trail - 64 | 0;
    } else if (128 <= trail ? trail <= 252 : false) {
      tmp_0 = (trail - 128 | 0) + 63 | 0;
    } else {
      return null;
    }
    var column = tmp_0;
    // Inline function 'kotlin.takeUnless' call
    var this_0 = new Char(charCodeAt('\u3000\u3001\u3002\uFF0C\uFF0E\u30FB\uFF1A\uFF1B\uFF1F\uFF01\u309B\u309C\xB4\uFF40\xA8\uFF3E\uFFE3\uFF3F\u30FD\u30FE\u309D\u309E\u3003\u4EDD\u3005\u3006\u3007\u30FC\u2015\u2010\uFF0F\uFF3C\uFF5E\u2225\uFF5C\u2026\u2025\u2018\u2019\u201C\u201D\uFF08\uFF09\u3014\u3015\uFF3B\uFF3D\uFF5B\uFF5D\u3008\u3009\u300A\u300B\u300C\u300D\u300E\u300F\u3010\u3011\uFF0B\uFF0D\xB1\xD7\xF7\uFF1D\u2260\uFF1C\uFF1E\u2266\u2267\u221E\u2234\u2642\u2640\xB0\u2032\u2033\u2103\uFFE5\uFF04\uFFE0\uFFE1\uFF05\uFF03\uFF06\uFF0A\uFF20\xA7\u2606\u2605\u25CB\u25CF\u25CE\u25C7\u25C6\u25A1\u25A0\u25B3\u25B2\u25BD\u25BC\u203B\u3012\u2192\u2190\u2191\u2193\u3013\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2208\u220B\u2286\u2287\u2282\u2283\u222A\u2229\x00\x00\x00\x00\x00\x00\x00\x00\u2227\u2228\uFFE2\u21D2\u21D4\u2200\u2203\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2220\u22A5\u2312\u2202\u2207\u2261\u2252\u226A\u226B\u221A\u223D\u221D\u2235\u222B\u222C\x00\x00\x00\x00\x00\x00\x00\u212B\u2030\u266F\u266D\u266A\u2020\u2021\xB6\x00\x00\x00\x00\u25EF\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\uFF10\uFF11\uFF12\uFF13\uFF14\uFF15\uFF16\uFF17\uFF18\uFF19\x00\x00\x00\x00\x00\x00\x00\uFF21\uFF22\uFF23\uFF24\uFF25\uFF26\uFF27\uFF28\uFF29\uFF2A\uFF2B\uFF2C\uFF2D\uFF2E\uFF2F\uFF30\uFF31\uFF32\uFF33\uFF34\uFF35\uFF36\uFF37\uFF38\uFF39\uFF3A\x00\x00\x00\x00\x00\x00\uFF41\uFF42\uFF43\uFF44\uFF45\uFF46\uFF47\uFF48\uFF49\uFF4A\uFF4B\uFF4C\uFF4D\uFF4E\uFF4F\uFF50\uFF51\uFF52\uFF53\uFF54\uFF55\uFF56\uFF57\uFF58\uFF59\uFF5A\x00\x00\x00\x00\u3041\u3042\u3043\u3044\u3045\u3046\u3047\u3048\u3049\u304A\u304B\u304C\u304D\u304E\u304F\u3050\u3051\u3052\u3053\u3054\u3055\u3056\u3057\u3058\u3059\u305A\u305B\u305C\u305D\u305E\u305F\u3060\u3061\u3062\u3063\u3064\u3065\u3066\u3067\u3068\u3069\u306A\u306B\u306C\u306D\u306E\u306F\u3070\u3071\u3072\u3073\u3074\u3075\u3076\u3077\u3078\u3079\u307A\u307B\u307C\u307D\u307E\u307F\u3080\u3081\u3082\u3083\u3084\u3085\u3086\u3087\u3088\u3089\u308A\u308B\u308C\u308D\u308E\u308F\u3090\u3091\u3092\u3093\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u30A1\u30A2\u30A3\u30A4\u30A5\u30A6\u30A7\u30A8\u30A9\u30AA\u30AB\u30AC\u30AD\u30AE\u30AF\u30B0\u30B1\u30B2\u30B3\u30B4\u30B5\u30B6\u30B7\u30B8\u30B9\u30BA\u30BB\u30BC\u30BD\u30BE\u30BF\u30C0\u30C1\u30C2\u30C3\u30C4\u30C5\u30C6\u30C7\u30C8\u30C9\u30CA\u30CB\u30CC\u30CD\u30CE\u30CF\u30D0\u30D1\u30D2\u30D3\u30D4\u30D5\u30D6\u30D7\u30D8\u30D9\u30DA\u30DB\u30DC\u30DD\u30DE\u30DF\u30E0\u30E1\u30E2\u30E3\u30E4\u30E5\u30E6\u30E7\u30E8\u30E9\u30EA\u30EB\u30EC\u30ED\u30EE\u30EF\u30F0\u30F1\u30F2\u30F3\u30F4\u30F5\u30F6\x00\x00\x00\x00\x00\x00\x00\x00\u0391\u0392\u0393\u0394\u0395\u0396\u0397\u0398\u0399\u039A\u039B\u039C\u039D\u039E\u039F\u03A0\u03A1\u03A3\u03A4\u03A5\u03A6\u03A7\u03A8\u03A9\x00\x00\x00\x00\x00\x00\x00\x00\u03B1\u03B2\u03B3\u03B4\u03B5\u03B6\u03B7\u03B8\u03B9\u03BA\u03BB\u03BC\u03BD\u03BE\u03BF\u03C0\u03C1\u03C3\u03C4\u03C5\u03C6\u03C7\u03C8\u03C9\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u0410\u0411\u0412\u0413\u0414\u0415\u0401\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u0430\u0431\u0432\u0433\u0434\u0435\u0451\u0436\u0437\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u043F\u0440\u0441\u0442\u0443\u0444\u0445\u0446\u0447\u0448\u0449\u044A\u044B\u044C\u044D\u044E\u044F\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2500\u2502\u250C\u2510\u2518\u2514\u251C\u252C\u2524\u2534\u253C\u2501\u2503\u250F\u2513\u251B\u2517\u2523\u2533\u252B\u253B\u254B\u2520\u252F\u2528\u2537\u253F\u251D\u2530\u2525\u2538\u2542\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u2460\u2461\u2462\u2463\u2464\u2465\u2466\u2467\u2468\u2469\u246A\u246B\u246C\u246D\u246E\u246F\u2470\u2471\u2472\u2473\u2160\u2161\u2162\u2163\u2164\u2165\u2166\u2167\u2168\u2169\x00\u3349\u3314\u3322\u334D\u3318\u3327\u3303\u3336\u3351\u3357\u330D\u3326\u3323\u332B\u334A\u333B\u339C\u339D\u339E\u338E\u338F\u33C4\u33A1\x00\x00\x00\x00\x00\x00\x00\x00\u337B\u301D\u301F\u2116\u33CD\u2121\u32A4\u32A5\u32A6\u32A7\u32A8\u3231\u3232\u3239\u337E\u337D\u337C\u2252\u2261\u222B\u222E\u2211\u221A\u22A5\u2220\u221F\u22BF\u2235\u2229\u222A\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u4E9C\u5516\u5A03\u963F\u54C0\u611B\u6328\u59F6\u9022\u8475\u831C\u7A50\u60AA\u63E1\u6E25\u65ED\u8466\u82A6\u9BF5\u6893\u5727\u65A1\u6271\u5B9B\u59D0\u867B\u98F4\u7D62\u7DBE\u9B8E\u6216\u7C9F\u88B7\u5B89\u5EB5\u6309\u6697\u6848\u95C7\u978D\u674F\u4EE5\u4F0A\u4F4D\u4F9D\u5049\u56F2\u5937\u59D4\u5A01\u5C09\u60DF\u610F\u6170\u6613\u6905\u70BA\u754F\u7570\u79FB\u7DAD\u7DEF\u80C3\u840E\u8863\u8B02\u9055\u907A\u533B\u4E95\u4EA5\u57DF\u80B2\u90C1\u78EF\u4E00\u58F1\u6EA2\u9038\u7A32\u8328\u828B\u9C2F\u5141\u5370\u54BD\u54E1\u56E0\u59FB\u5F15\u98F2\u6DEB\u80E4\u852D\u9662\u9670\u96A0\u97FB\u540B\u53F3\u5B87\u70CF\u7FBD\u8FC2\u96E8\u536F\u9D5C\u7ABA\u4E11\u7893\u81FC\u6E26\u5618\u5504\u6B1D\u851A\u9C3B\u59E5\u53A9\u6D66\u74DC\u958F\u5642\u4E91\u904B\u96F2\u834F\u990C\u53E1\u55B6\u5B30\u5F71\u6620\u66F3\u6804\u6C38\u6CF3\u6D29\u745B\u76C8\u7A4E\u9834\u82F1\u885B\u8A60\u92ED\u6DB2\u75AB\u76CA\u99C5\u60A6\u8B01\u8D8A\u95B2\u698E\u53AD\u5186\u5712\u5830\u5944\u5BB4\u5EF6\u6028\u63A9\u63F4\u6CBF\u6F14\u708E\u7114\u7159\u71D5\u733F\u7E01\u8276\u82D1\u8597\u9060\u925B\u9D1B\u5869\u65BC\u6C5A\u7525\u51F9\u592E\u5965\u5F80\u5FDC\u62BC\u65FA\u6A2A\u6B27\u6BB4\u738B\u7FC1\u8956\u9D2C\u9D0E\u9EC4\u5CA1\u6C96\u837B\u5104\u5C4B\u61B6\u81C6\u6876\u7261\u4E59\u4FFA\u5378\u6069\u6E29\u7A4F\u97F3\u4E0B\u5316\u4EEE\u4F55\u4F3D\u4FA1\u4F73\u52A0\u53EF\u5609\u590F\u5AC1\u5BB6\u5BE1\u79D1\u6687\u679C\u67B6\u6B4C\u6CB3\u706B\u73C2\u798D\u79BE\u7A3C\u7B87\u82B1\u82DB\u8304\u8377\u83EF\u83D3\u8766\u8AB2\u5629\u8CA8\u8FE6\u904E\u971E\u868A\u4FC4\u5CE8\u6211\u7259\u753B\u81E5\u82BD\u86FE\u8CC0\u96C5\u9913\u99D5\u4ECB\u4F1A\u89E3\u56DE\u584A\u58CA\u5EFB\u5FEB\u602A\u6094\u6062\u61D0\u6212\u62D0\u6539\u9B41\u6666\u68B0\u6D77\u7070\u754C\u7686\u7D75\u82A5\u87F9\u958B\u968E\u8C9D\u51F1\u52BE\u5916\u54B3\u5BB3\u5D16\u6168\u6982\u6DAF\u788D\u84CB\u8857\u8A72\u93A7\u9AB8\u6D6C\u99A8\u86D9\u57A3\u67FF\u86CE\u920E\u5283\u5687\u5404\u5ED3\u62E1\u64B9\u683C\u6838\u6BBB\u7372\u78BA\u7A6B\u899A\u89D2\u8D6B\u8F03\u90ED\u95A3\u9694\u9769\u5B66\u5CB3\u697D\u984D\u984E\u639B\u7B20\u6A2B\u6A7F\u68B6\u9C0D\u6F5F\u5272\u559D\u6070\u62EC\u6D3B\u6E07\u6ED1\u845B\u8910\u8F44\u4E14\u9C39\u53F6\u691B\u6A3A\u9784\u682A\u515C\u7AC3\u84B2\u91DC\u938C\u565B\u9D28\u6822\u8305\u8431\u7CA5\u5208\u82C5\u74E6\u4E7E\u4F83\u51A0\u5BD2\u520A\u52D8\u52E7\u5DFB\u559A\u582A\u59E6\u5B8C\u5B98\u5BDB\u5E72\u5E79\u60A3\u611F\u6163\u61BE\u63DB\u6562\u67D1\u6853\u68FA\u6B3E\u6B53\u6C57\u6F22\u6F97\u6F45\u74B0\u7518\u76E3\u770B\u7AFF\u7BA1\u7C21\u7DE9\u7F36\u7FF0\u809D\u8266\u839E\u89B3\u8ACC\u8CAB\u9084\u9451\u9593\u9591\u95A2\u9665\u97D3\u9928\u8218\u4E38\u542B\u5CB8\u5DCC\u73A9\u764C\u773C\u5CA9\u7FEB\u8D0B\u96C1\u9811\u9854\u9858\u4F01\u4F0E\u5371\u559C\u5668\u57FA\u5947\u5B09\u5BC4\u5C90\u5E0C\u5E7E\u5FCC\u63EE\u673A\u65D7\u65E2\u671F\u68CB\u68C4\u6A5F\u5E30\u6BC5\u6C17\u6C7D\u757F\u7948\u5B63\u7A00\u7D00\u5FBD\u898F\u8A18\u8CB4\u8D77\u8ECC\u8F1D\u98E2\u9A0E\u9B3C\u4E80\u507D\u5100\u5993\u5B9C\u622F\u6280\u64EC\u6B3A\u72A0\u7591\u7947\u7FA9\u87FB\u8ABC\u8B70\u63AC\u83CA\u97A0\u5409\u5403\u55AB\u6854\u6A58\u8A70\u7827\u6775\u9ECD\u5374\u5BA2\u811A\u8650\u9006\u4E18\u4E45\u4EC7\u4F11\u53CA\u5438\u5BAE\u5F13\u6025\u6551\u673D\u6C42\u6C72\u6CE3\u7078\u7403\u7A76\u7AAE\u7B08\u7D1A\u7CFE\u7D66\u65E7\u725B\u53BB\u5C45\u5DE8\u62D2\u62E0\u6319\u6E20\u865A\u8A31\u8DDD\u92F8\u6F01\u79A6\u9B5A\u4EA8\u4EAB\u4EAC\u4F9B\u4FA0\u50D1\u5147\u7AF6\u5171\u51F6\u5354\u5321\u537F\u53EB\u55AC\u5883\u5CE1\u5F37\u5F4A\u602F\u6050\u606D\u631F\u6559\u6A4B\u6CC1\u72C2\u72ED\u77EF\u80F8\u8105\u8208\u854E\u90F7\u93E1\u97FF\u9957\u9A5A\u4EF0\u51DD\u5C2D\u6681\u696D\u5C40\u66F2\u6975\u7389\u6850\u7C81\u50C5\u52E4\u5747\u5DFE\u9326\u65A4\u6B23\u6B3D\u7434\u7981\u79BD\u7B4B\u7DCA\u82B9\u83CC\u887F\u895F\u8B39\u8FD1\u91D1\u541F\u9280\u4E5D\u5036\u53E5\u533A\u72D7\u7396\u77E9\u82E6\u8EAF\u99C6\u99C8\u99D2\u5177\u611A\u865E\u55B0\u7A7A\u5076\u5BD3\u9047\u9685\u4E32\u6ADB\u91E7\u5C51\u5C48\u6398\u7A9F\u6C93\u9774\u8F61\u7AAA\u718A\u9688\u7C82\u6817\u7E70\u6851\u936C\u52F2\u541B\u85AB\u8A13\u7FA4\u8ECD\u90E1\u5366\u8888\u7941\u4FC2\u50BE\u5211\u5144\u5553\u572D\u73EA\u578B\u5951\u5F62\u5F84\u6075\u6176\u6167\u61A9\u63B2\u643A\u656C\u666F\u6842\u6E13\u7566\u7A3D\u7CFB\u7D4C\u7D99\u7E4B\u7F6B\u830E\u834A\u86CD\u8A08\u8A63\u8B66\u8EFD\u981A\u9D8F\u82B8\u8FCE\u9BE8\u5287\u621F\u6483\u6FC0\u9699\u6841\u5091\u6B20\u6C7A\u6F54\u7A74\u7D50\u8840\u8A23\u6708\u4EF6\u5039\u5026\u5065\u517C\u5238\u5263\u55A7\u570F\u5805\u5ACC\u5EFA\u61B2\u61F8\u62F3\u6372\u691C\u6A29\u727D\u72AC\u732E\u7814\u786F\u7D79\u770C\u80A9\u898B\u8B19\u8CE2\u8ED2\u9063\u9375\u967A\u9855\u9A13\u9E78\u5143\u539F\u53B3\u5E7B\u5F26\u6E1B\u6E90\u7384\u73FE\u7D43\u8237\u8A00\u8AFA\u9650\u4E4E\u500B\u53E4\u547C\u56FA\u59D1\u5B64\u5DF1\u5EAB\u5F27\u6238\u6545\u67AF\u6E56\u72D0\u7CCA\u88B4\u80A1\u80E1\u83F0\u864E\u8A87\u8DE8\u9237\u96C7\u9867\u9F13\u4E94\u4E92\u4F0D\u5348\u5449\u543E\u5A2F\u5F8C\u5FA1\u609F\u68A7\u6A8E\u745A\u7881\u8A9E\u8AA4\u8B77\u9190\u4E5E\u9BC9\u4EA4\u4F7C\u4FAF\u5019\u5016\u5149\u516C\u529F\u52B9\u52FE\u539A\u53E3\u5411\u540E\u5589\u5751\u57A2\u597D\u5B54\u5B5D\u5B8F\u5DE5\u5DE7\u5DF7\u5E78\u5E83\u5E9A\u5EB7\u5F18\u6052\u614C\u6297\u62D8\u63A7\u653B\u6602\u6643\u66F4\u676D\u6821\u6897\u69CB\u6C5F\u6D2A\u6D69\u6E2F\u6E9D\u7532\u7687\u786C\u7A3F\u7CE0\u7D05\u7D18\u7D5E\u7DB1\u8015\u8003\u80AF\u80B1\u8154\u818F\u822A\u8352\u884C\u8861\u8B1B\u8CA2\u8CFC\u90CA\u9175\u9271\u783F\u92FC\u95A4\u964D\u9805\u9999\u9AD8\u9D3B\u525B\u52AB\u53F7\u5408\u58D5\u62F7\u6FE0\u8C6A\u8F5F\u9EB9\u514B\u523B\u544A\u56FD\u7A40\u9177\u9D60\u9ED2\u7344\u6F09\u8170\u7511\u5FFD\u60DA\u9AA8\u72DB\u8FBC\u6B64\u9803\u4ECA\u56F0\u5764\u58BE\u5A5A\u6068\u61C7\u660F\u6606\u6839\u68B1\u6DF7\u75D5\u7D3A\u826E\u9B42\u4E9B\u4F50\u53C9\u5506\u5D6F\u5DE6\u5DEE\u67FB\u6C99\u7473\u7802\u8A50\u9396\u88DF\u5750\u5EA7\u632B\u50B5\u50AC\u518D\u6700\u54C9\u585E\u59BB\u5BB0\u5F69\u624D\u63A1\u683D\u6B73\u6E08\u707D\u91C7\u7280\u7815\u7826\u796D\u658E\u7D30\u83DC\u88C1\u8F09\u969B\u5264\u5728\u6750\u7F6A\u8CA1\u51B4\u5742\u962A\u583A\u698A\u80B4\u54B2\u5D0E\u57FC\u7895\u9DFA\u4F5C\u524A\u548B\u643E\u6628\u6714\u67F5\u7A84\u7B56\u7D22\u932F\u685C\u9BAD\u7B39\u5319\u518A\u5237\u5BDF\u62F6\u64AE\u64E6\u672D\u6BBA\u85A9\u96D1\u7690\u9BD6\u634C\u9306\u9BAB\u76BF\u6652\u4E09\u5098\u53C2\u5C71\u60E8\u6492\u6563\u685F\u71E6\u73CA\u7523\u7B97\u7E82\u8695\u8B83\u8CDB\u9178\u9910\u65AC\u66AB\u6B8B\u4ED5\u4ED4\u4F3A\u4F7F\u523A\u53F8\u53F2\u55E3\u56DB\u58EB\u59CB\u59C9\u59FF\u5B50\u5C4D\u5E02\u5E2B\u5FD7\u601D\u6307\u652F\u5B5C\u65AF\u65BD\u65E8\u679D\u6B62\u6B7B\u6C0F\u7345\u7949\u79C1\u7CF8\u7D19\u7D2B\u80A2\u8102\u81F3\u8996\u8A5E\u8A69\u8A66\u8A8C\u8AEE\u8CC7\u8CDC\u96CC\u98FC\u6B6F\u4E8B\u4F3C\u4F8D\u5150\u5B57\u5BFA\u6148\u6301\u6642\u6B21\u6ECB\u6CBB\u723E\u74BD\u75D4\u78C1\u793A\u800C\u8033\u81EA\u8494\u8F9E\u6C50\u9E7F\u5F0F\u8B58\u9D2B\u7AFA\u8EF8\u5B8D\u96EB\u4E03\u53F1\u57F7\u5931\u5AC9\u5BA4\u6089\u6E7F\u6F06\u75BE\u8CEA\u5B9F\u8500\u7BE0\u5072\u67F4\u829D\u5C61\u854A\u7E1E\u820E\u5199\u5C04\u6368\u8D66\u659C\u716E\u793E\u7D17\u8005\u8B1D\u8ECA\u906E\u86C7\u90AA\u501F\u52FA\u5C3A\u6753\u707C\u7235\u914C\u91C8\u932B\u82E5\u5BC2\u5F31\u60F9\u4E3B\u53D6\u5B88\u624B\u6731\u6B8A\u72E9\u73E0\u7A2E\u816B\u8DA3\u9152\u9996\u5112\u53D7\u546A\u5BFF\u6388\u6A39\u7DAC\u9700\u56DA\u53CE\u5468\u5B97\u5C31\u5DDE\u4FEE\u6101\u62FE\u6D32\u79C0\u79CB\u7D42\u7E4D\u7FD2\u81ED\u821F\u8490\u8846\u8972\u8B90\u8E74\u8F2F\u9031\u914B\u916C\u96C6\u919C\u4EC0\u4F4F\u5145\u5341\u5F93\u620E\u67D4\u6C41\u6E0B\u7363\u7E26\u91CD\u9283\u53D4\u5919\u5BBF\u6DD1\u795D\u7E2E\u7C9B\u587E\u719F\u51FA\u8853\u8FF0\u4FCA\u5CFB\u6625\u77AC\u7AE3\u821C\u99FF\u51C6\u5FAA\u65EC\u696F\u6B89\u6DF3\u6E96\u6F64\u76FE\u7D14\u5DE1\u9075\u9187\u9806\u51E6\u521D\u6240\u6691\u66D9\u6E1A\u5EB6\u7DD2\u7F72\u66F8\u85AF\u85F7\u8AF8\u52A9\u53D9\u5973\u5E8F\u5F90\u6055\u92E4\u9664\u50B7\u511F\u52DD\u5320\u5347\u53EC\u54E8\u5546\u5531\u5617\u5968\u59BE\u5A3C\u5BB5\u5C06\u5C0F\u5C11\u5C1A\u5E84\u5E8A\u5EE0\u5F70\u627F\u6284\u62DB\u638C\u6377\u6607\u660C\u662D\u6676\u677E\u68A2\u6A1F\u6A35\u6CBC\u6D88\u6E09\u6E58\u713C\u7126\u7167\u75C7\u7701\u785D\u7901\u7965\u79F0\u7AE0\u7B11\u7CA7\u7D39\u8096\u83D6\u848B\u8549\u885D\u88F3\u8A1F\u8A3C\u8A54\u8A73\u8C61\u8CDE\u91A4\u9266\u937E\u9418\u969C\u9798\u4E0A\u4E08\u4E1E\u4E57\u5197\u5270\u57CE\u5834\u58CC\u5B22\u5E38\u60C5\u64FE\u6761\u6756\u6D44\u72B6\u7573\u7A63\u84B8\u8B72\u91B8\u9320\u5631\u57F4\u98FE\u62ED\u690D\u6B96\u71ED\u7E54\u8077\u8272\u89E6\u98DF\u8755\u8FB1\u5C3B\u4F38\u4FE1\u4FB5\u5507\u5A20\u5BDD\u5BE9\u5FC3\u614E\u632F\u65B0\u664B\u68EE\u699B\u6D78\u6DF1\u7533\u75B9\u771F\u795E\u79E6\u7D33\u81E3\u82AF\u85AA\u89AA\u8A3A\u8EAB\u8F9B\u9032\u91DD\u9707\u4EBA\u4EC1\u5203\u5875\u58EC\u5C0B\u751A\u5C3D\u814E\u8A0A\u8FC5\u9663\u976D\u7B25\u8ACF\u9808\u9162\u56F3\u53A8\u9017\u5439\u5782\u5E25\u63A8\u6C34\u708A\u7761\u7C8B\u7FE0\u8870\u9042\u9154\u9310\u9318\u968F\u745E\u9AC4\u5D07\u5D69\u6570\u67A2\u8DA8\u96DB\u636E\u6749\u6919\u83C5\u9817\u96C0\u88FE\u6F84\u647A\u5BF8\u4E16\u702C\u755D\u662F\u51C4\u5236\u52E2\u59D3\u5F81\u6027\u6210\u653F\u6574\u661F\u6674\u68F2\u6816\u6B63\u6E05\u7272\u751F\u76DB\u7CBE\u8056\u58F0\u88FD\u897F\u8AA0\u8A93\u8ACB\u901D\u9192\u9752\u9759\u6589\u7A0E\u8106\u96BB\u5E2D\u60DC\u621A\u65A5\u6614\u6790\u77F3\u7A4D\u7C4D\u7E3E\u810A\u8CAC\u8D64\u8DE1\u8E5F\u78A9\u5207\u62D9\u63A5\u6442\u6298\u8A2D\u7A83\u7BC0\u8AAC\u96EA\u7D76\u820C\u8749\u4ED9\u5148\u5343\u5360\u5BA3\u5C02\u5C16\u5DDD\u6226\u6247\u64B0\u6813\u6834\u6CC9\u6D45\u6D17\u67D3\u6F5C\u714E\u717D\u65CB\u7A7F\u7BAD\u7DDA\u7E4A\u7FA8\u817A\u821B\u8239\u85A6\u8A6E\u8CCE\u8DF5\u9078\u9077\u92AD\u9291\u9583\u9BAE\u524D\u5584\u6F38\u7136\u5168\u7985\u7E55\u81B3\u7CCE\u564C\u5851\u5CA8\u63AA\u66FE\u66FD\u695A\u72D9\u758F\u758E\u790E\u7956\u79DF\u7C97\u7D20\u7D44\u8607\u8A34\u963B\u9061\u9F20\u50E7\u5275\u53CC\u53E2\u5009\u55AA\u58EE\u594F\u723D\u5B8B\u5C64\u531D\u60E3\u60F3\u635C\u6383\u633F\u63BB\u64CD\u65E9\u66F9\u5DE3\u69CD\u69FD\u6F15\u71E5\u4E89\u75E9\u76F8\u7A93\u7CDF\u7DCF\u7D9C\u8061\u8349\u8358\u846C\u84BC\u85FB\u88C5\u8D70\u9001\u906D\u9397\u971C\u9A12\u50CF\u5897\u618E\u81D3\u8535\u8D08\u9020\u4FC3\u5074\u5247\u5373\u606F\u6349\u675F\u6E2C\u8DB3\u901F\u4FD7\u5C5E\u8CCA\u65CF\u7D9A\u5352\u8896\u5176\u63C3\u5B58\u5B6B\u5C0A\u640D\u6751\u905C\u4ED6\u591A\u592A\u6C70\u8A51\u553E\u5815\u59A5\u60F0\u6253\u67C1\u8235\u6955\u9640\u99C4\u9A28\u4F53\u5806\u5BFE\u8010\u5CB1\u5E2F\u5F85\u6020\u614B\u6234\u66FF\u6CF0\u6EDE\u80CE\u817F\u82D4\u888B\u8CB8\u9000\u902E\u968A\u9EDB\u9BDB\u4EE3\u53F0\u5927\u7B2C\u918D\u984C\u9DF9\u6EDD\u7027\u5353\u5544\u5B85\u6258\u629E\u62D3\u6CA2\u6FEF\u7422\u8A17\u9438\u6FC1\u8AFE\u8338\u51E7\u86F8\u53EA\u53E9\u4F46\u9054\u8FB0\u596A\u8131\u5DFD\u7AEA\u8FBF\u68DA\u8C37\u72F8\u9C48\u6A3D\u8AB0\u4E39\u5358\u5606\u5766\u62C5\u63A2\u65E6\u6B4E\u6DE1\u6E5B\u70AD\u77ED\u7AEF\u7BAA\u7DBB\u803D\u80C6\u86CB\u8A95\u935B\u56E3\u58C7\u5F3E\u65AD\u6696\u6A80\u6BB5\u7537\u8AC7\u5024\u77E5\u5730\u5F1B\u6065\u667A\u6C60\u75F4\u7A1A\u7F6E\u81F4\u8718\u9045\u99B3\u7BC9\u755C\u7AF9\u7B51\u84C4\u9010\u79E9\u7A92\u8336\u5AE1\u7740\u4E2D\u4EF2\u5B99\u5FE0\u62BD\u663C\u67F1\u6CE8\u866B\u8877\u8A3B\u914E\u92F3\u99D0\u6A17\u7026\u732A\u82E7\u8457\u8CAF\u4E01\u5146\u51CB\u558B\u5BF5\u5E16\u5E33\u5E81\u5F14\u5F35\u5F6B\u5FB4\u61F2\u6311\u66A2\u671D\u6F6E\u7252\u753A\u773A\u8074\u8139\u8178\u8776\u8ABF\u8ADC\u8D85\u8DF3\u929A\u9577\u9802\u9CE5\u52C5\u6357\u76F4\u6715\u6C88\u73CD\u8CC3\u93AE\u9673\u6D25\u589C\u690E\u69CC\u8FFD\u939A\u75DB\u901A\u585A\u6802\u63B4\u69FB\u4F43\u6F2C\u67D8\u8FBB\u8526\u7DB4\u9354\u693F\u6F70\u576A\u58F7\u5B2C\u7D2C\u722A\u540A\u91E3\u9DB4\u4EAD\u4F4E\u505C\u5075\u5243\u8C9E\u5448\u5824\u5B9A\u5E1D\u5E95\u5EAD\u5EF7\u5F1F\u608C\u62B5\u633A\u63D0\u68AF\u6C40\u7887\u798E\u7A0B\u7DE0\u8247\u8A02\u8AE6\u8E44\u9013\u90B8\u912D\u91D8\u9F0E\u6CE5\u6458\u64E2\u6575\u6EF4\u7684\u7B1B\u9069\u93D1\u6EBA\u54F2\u5FB9\u64A4\u8F4D\u8FED\u9244\u5178\u586B\u5929\u5C55\u5E97\u6DFB\u7E8F\u751C\u8CBC\u8EE2\u985B\u70B9\u4F1D\u6BBF\u6FB1\u7530\u96FB\u514E\u5410\u5835\u5857\u59AC\u5C60\u5F92\u6597\u675C\u6E21\u767B\u83DF\u8CED\u9014\u90FD\u934D\u7825\u783A\u52AA\u5EA6\u571F\u5974\u6012\u5012\u515A\u51AC\u51CD\u5200\u5510\u5854\u5858\u5957\u5B95\u5CF6\u5D8B\u60BC\u6295\u642D\u6771\u6843\u68BC\u68DF\u76D7\u6DD8\u6E6F\u6D9B\u706F\u71C8\u5F53\u75D8\u7977\u7B49\u7B54\u7B52\u7CD6\u7D71\u5230\u8463\u8569\u85E4\u8A0E\u8B04\u8C46\u8E0F\u9003\u900F\u9419\u9676\u982D\u9A30\u95D8\u50CD\u52D5\u540C\u5802\u5C0E\u61A7\u649E\u6D1E\u77B3\u7AE5\u80F4\u8404\u9053\u9285\u5CE0\u9D07\u533F\u5F97\u5FB3\u6D9C\u7279\u7763\u79BF\u7BE4\u6BD2\u72EC\u8AAD\u6803\u6A61\u51F8\u7A81\u6934\u5C4A\u9CF6\u82EB\u5BC5\u9149\u701E\u5678\u5C6F\u60C7\u6566\u6C8C\u8C5A\u9041\u9813\u5451\u66C7\u920D\u5948\u90A3\u5185\u4E4D\u51EA\u8599\u8B0E\u7058\u637A\u934B\u6962\u99B4\u7E04\u7577\u5357\u6960\u8EDF\u96E3\u6C5D\u4E8C\u5C3C\u5F10\u8FE9\u5302\u8CD1\u8089\u8679\u5EFF\u65E5\u4E73\u5165\u5982\u5C3F\u97EE\u4EFB\u598A\u5FCD\u8A8D\u6FE1\u79B0\u7962\u5BE7\u8471\u732B\u71B1\u5E74\u5FF5\u637B\u649A\u71C3\u7C98\u4E43\u5EFC\u4E4B\u57DC\u56A2\u60A9\u6FC3\u7D0D\u80FD\u8133\u81BF\u8FB2\u8997\u86A4\u5DF4\u628A\u64AD\u8987\u6777\u6CE2\u6D3E\u7436\u7834\u5A46\u7F75\u82AD\u99AC\u4FF3\u5EC3\u62DD\u6392\u6557\u676F\u76C3\u724C\u80CC\u80BA\u8F29\u914D\u500D\u57F9\u5A92\u6885\u6973\u7164\u72FD\u8CB7\u58F2\u8CE0\u966A\u9019\u877F\u79E4\u77E7\u8429\u4F2F\u5265\u535A\u62CD\u67CF\u6CCA\u767D\u7B94\u7C95\u8236\u8584\u8FEB\u66DD\u6F20\u7206\u7E1B\u83AB\u99C1\u9EA6\u51FD\u7BB1\u7872\u7BB8\u8087\u7B48\u6AE8\u5E61\u808C\u7551\u7560\u516B\u9262\u6E8C\u767A\u9197\u9AEA\u4F10\u7F70\u629C\u7B4F\u95A5\u9CE9\u567A\u5859\u86E4\u96BC\u4F34\u5224\u534A\u53CD\u53DB\u5E06\u642C\u6591\u677F\u6C3E\u6C4E\u7248\u72AF\u73ED\u7554\u7E41\u822C\u85E9\u8CA9\u7BC4\u91C6\u7169\u9812\u98EF\u633D\u6669\u756A\u76E4\u78D0\u8543\u86EE\u532A\u5351\u5426\u5983\u5E87\u5F7C\u60B2\u6249\u6279\u62AB\u6590\u6BD4\u6CCC\u75B2\u76AE\u7891\u79D8\u7DCB\u7F77\u80A5\u88AB\u8AB9\u8CBB\u907F\u975E\u98DB\u6A0B\u7C38\u5099\u5C3E\u5FAE\u6787\u6BD8\u7435\u7709\u7F8E\u9F3B\u67CA\u7A17\u5339\u758B\u9AED\u5F66\u819D\u83F1\u8098\u5F3C\u5FC5\u7562\u7B46\u903C\u6867\u59EB\u5A9B\u7D10\u767E\u8B2C\u4FF5\u5F6A\u6A19\u6C37\u6F02\u74E2\u7968\u8868\u8A55\u8C79\u5EDF\u63CF\u75C5\u79D2\u82D7\u9328\u92F2\u849C\u86ED\u9C2D\u54C1\u5F6C\u658C\u6D5C\u7015\u8CA7\u8CD3\u983B\u654F\u74F6\u4E0D\u4ED8\u57E0\u592B\u5A66\u5BCC\u51A8\u5E03\u5E9C\u6016\u6276\u6577\u65A7\u666E\u6D6E\u7236\u7B26\u8150\u819A\u8299\u8B5C\u8CA0\u8CE6\u8D74\u961C\u9644\u4FAE\u64AB\u6B66\u821E\u8461\u856A\u90E8\u5C01\u6953\u98A8\u847A\u8557\u4F0F\u526F\u5FA9\u5E45\u670D\u798F\u8179\u8907\u8986\u6DF5\u5F17\u6255\u6CB8\u4ECF\u7269\u9B92\u5206\u543B\u5674\u58B3\u61A4\u626E\u711A\u596E\u7C89\u7CDE\u7D1B\u96F0\u6587\u805E\u4E19\u4F75\u5175\u5840\u5E63\u5E73\u5F0A\u67C4\u4E26\u853D\u9589\u965B\u7C73\u9801\u50FB\u58C1\u7656\u78A7\u5225\u77A5\u8511\u7B86\u504F\u5909\u7247\u7BC7\u7DE8\u8FBA\u8FD4\u904D\u4FBF\u52C9\u5A29\u5F01\u97AD\u4FDD\u8217\u92EA\u5703\u6355\u6B69\u752B\u88DC\u8F14\u7A42\u52DF\u5893\u6155\u620A\u66AE\u6BCD\u7C3F\u83E9\u5023\u4FF8\u5305\u5446\u5831\u5949\u5B9D\u5CF0\u5CEF\u5D29\u5E96\u62B1\u6367\u653E\u65B9\u670B\u6CD5\u6CE1\u70F9\u7832\u7E2B\u80DE\u82B3\u840C\u84EC\u8702\u8912\u8A2A\u8C4A\u90A6\u92D2\u98FD\u9CF3\u9D6C\u4E4F\u4EA1\u508D\u5256\u574A\u59A8\u5E3D\u5FD8\u5FD9\u623F\u66B4\u671B\u67D0\u68D2\u5192\u7D21\u80AA\u81A8\u8B00\u8C8C\u8CBF\u927E\u9632\u5420\u982C\u5317\u50D5\u535C\u58A8\u64B2\u6734\u7267\u7766\u7A46\u91E6\u52C3\u6CA1\u6B86\u5800\u5E4C\u5954\u672C\u7FFB\u51E1\u76C6\u6469\u78E8\u9B54\u9EBB\u57CB\u59B9\u6627\u679A\u6BCE\u54E9\u69D9\u5E55\u819C\u6795\u9BAA\u67FE\u9C52\u685D\u4EA6\u4FE3\u53C8\u62B9\u672B\u6CAB\u8FC4\u4FAD\u7E6D\u9EBF\u4E07\u6162\u6E80\u6F2B\u8513\u5473\u672A\u9B45\u5DF3\u7B95\u5CAC\u5BC6\u871C\u6E4A\u84D1\u7A14\u8108\u5999\u7C8D\u6C11\u7720\u52D9\u5922\u7121\u725F\u77DB\u9727\u9D61\u690B\u5A7F\u5A18\u51A5\u540D\u547D\u660E\u76DF\u8FF7\u9298\u9CF4\u59EA\u725D\u6EC5\u514D\u68C9\u7DBF\u7DEC\u9762\u9EBA\u6478\u6A21\u8302\u5984\u5B5F\u6BDB\u731B\u76F2\u7DB2\u8017\u8499\u5132\u6728\u9ED9\u76EE\u6762\u52FF\u9905\u5C24\u623B\u7C7E\u8CB0\u554F\u60B6\u7D0B\u9580\u5301\u4E5F\u51B6\u591C\u723A\u8036\u91CE\u5F25\u77E2\u5384\u5F79\u7D04\u85AC\u8A33\u8E8D\u9756\u67F3\u85AE\u9453\u6109\u6108\u6CB9\u7652\u8AED\u8F38\u552F\u4F51\u512A\u52C7\u53CB\u5BA5\u5E7D\u60A0\u6182\u63D6\u6709\u67DA\u6E67\u6D8C\u7336\u7337\u7531\u7950\u88D5\u8A98\u904A\u9091\u90F5\u96C4\u878D\u5915\u4E88\u4F59\u4E0E\u8A89\u8F3F\u9810\u50AD\u5E7C\u5996\u5BB9\u5EB8\u63DA\u63FA\u64C1\u66DC\u694A\u69D8\u6D0B\u6EB6\u7194\u7528\u7AAF\u7F8A\u8000\u8449\u84C9\u8981\u8B21\u8E0A\u9065\u967D\u990A\u617E\u6291\u6B32\u6C83\u6D74\u7FCC\u7FFC\u6DC0\u7F85\u87BA\u88F8\u6765\u83B1\u983C\u96F7\u6D1B\u7D61\u843D\u916A\u4E71\u5375\u5D50\u6B04\u6FEB\u85CD\u862D\u89A7\u5229\u540F\u5C65\u674E\u68A8\u7406\u7483\u75E2\u88CF\u88E1\u91CC\u96E2\u9678\u5F8B\u7387\u7ACB\u844E\u63A0\u7565\u5289\u6D41\u6E9C\u7409\u7559\u786B\u7C92\u9686\u7ADC\u9F8D\u4FB6\u616E\u65C5\u865C\u4E86\u4EAE\u50DA\u4E21\u51CC\u5BEE\u6599\u6881\u6DBC\u731F\u7642\u77AD\u7A1C\u7CE7\u826F\u8AD2\u907C\u91CF\u9675\u9818\u529B\u7DD1\u502B\u5398\u6797\u6DCB\u71D0\u7433\u81E8\u8F2A\u96A3\u9C57\u9E9F\u7460\u5841\u6D99\u7D2F\u985E\u4EE4\u4F36\u4F8B\u51B7\u52B1\u5DBA\u601C\u73B2\u793C\u82D3\u9234\u96B7\u96F6\u970A\u9E97\u9F62\u66A6\u6B74\u5217\u52A3\u70C8\u88C2\u5EC9\u604B\u6190\u6F23\u7149\u7C3E\u7DF4\u806F\u84EE\u9023\u932C\u5442\u9B6F\u6AD3\u7089\u8CC2\u8DEF\u9732\u52B4\u5A41\u5ECA\u5F04\u6717\u697C\u6994\u6D6A\u6F0F\u7262\u72FC\u7BED\u8001\u807E\u874B\u90CE\u516D\u9E93\u7984\u808B\u9332\u8AD6\u502D\u548C\u8A71\u6B6A\u8CC4\u8107\u60D1\u67A0\u9DF2\u4E99\u4E98\u9C10\u8A6B\u85C1\u8568\u6900\u6E7E\u7897\u8155\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u5F0C\u4E10\u4E15\u4E2A\u4E31\u4E36\u4E3C\u4E3F\u4E42\u4E56\u4E58\u4E82\u4E85\u8C6B\u4E8A\u8212\u5F0D\u4E8E\u4E9E\u4E9F\u4EA0\u4EA2\u4EB0\u4EB3\u4EB6\u4ECE\u4ECD\u4EC4\u4EC6\u4EC2\u4ED7\u4EDE\u4EED\u4EDF\u4EF7\u4F09\u4F5A\u4F30\u4F5B\u4F5D\u4F57\u4F47\u4F76\u4F88\u4F8F\u4F98\u4F7B\u4F69\u4F70\u4F91\u4F6F\u4F86\u4F96\u5118\u4FD4\u4FDF\u4FCE\u4FD8\u4FDB\u4FD1\u4FDA\u4FD0\u4FE4\u4FE5\u501A\u5028\u5014\u502A\u5025\u5005\u4F1C\u4FF6\u5021\u5029\u502C\u4FFE\u4FEF\u5011\u5006\u5043\u5047\u6703\u5055\u5050\u5048\u505A\u5056\u506C\u5078\u5080\u509A\u5085\u50B4\u50B2\u50C9\u50CA\u50B3\u50C2\u50D6\u50DE\u50E5\u50ED\u50E3\u50EE\u50F9\u50F5\u5109\u5101\u5102\u5116\u5115\u5114\u511A\u5121\u513A\u5137\u513C\u513B\u513F\u5140\u5152\u514C\u5154\u5162\u7AF8\u5169\u516A\u516E\u5180\u5182\u56D8\u518C\u5189\u518F\u5191\u5193\u5195\u5196\u51A4\u51A6\u51A2\u51A9\u51AA\u51AB\u51B3\u51B1\u51B2\u51B0\u51B5\u51BD\u51C5\u51C9\u51DB\u51E0\u8655\u51E9\u51ED\u51F0\u51F5\u51FE\u5204\u520B\u5214\u520E\u5227\u522A\u522E\u5233\u5239\u524F\u5244\u524B\u524C\u525E\u5254\u526A\u5274\u5269\u5273\u527F\u527D\u528D\u5294\u5292\u5271\u5288\u5291\u8FA8\u8FA7\u52AC\u52AD\u52BC\u52B5\u52C1\u52CD\u52D7\u52DE\u52E3\u52E6\u98ED\u52E0\u52F3\u52F5\u52F8\u52F9\u5306\u5308\u7538\u530D\u5310\u530F\u5315\u531A\u5323\u532F\u5331\u5333\u5338\u5340\u5346\u5345\u4E17\u5349\u534D\u51D6\u535E\u5369\u536E\u5918\u537B\u5377\u5382\u5396\u53A0\u53A6\u53A5\u53AE\u53B0\u53B6\u53C3\u7C12\u96D9\u53DF\u66FC\u71EE\u53EE\u53E8\u53ED\u53FA\u5401\u543D\u5440\u542C\u542D\u543C\u542E\u5436\u5429\u541D\u544E\u548F\u5475\u548E\u545F\u5471\u5477\u5470\u5492\u547B\u5480\u5476\u5484\u5490\u5486\u54C7\u54A2\u54B8\u54A5\u54AC\u54C4\u54C8\u54A8\u54AB\u54C2\u54A4\u54BE\u54BC\u54D8\u54E5\u54E6\u550F\u5514\u54FD\u54EE\u54ED\u54FA\u54E2\u5539\u5540\u5563\u554C\u552E\u555C\u5545\u5556\u5557\u5538\u5533\u555D\u5599\u5580\u54AF\u558A\u559F\u557B\u557E\u5598\u559E\u55AE\u557C\u5583\u55A9\u5587\u55A8\u55DA\u55C5\u55DF\u55C4\u55DC\u55E4\u55D4\u5614\u55F7\u5616\u55FE\u55FD\u561B\u55F9\u564E\u5650\u71DF\u5634\u5636\u5632\u5638\u566B\u5664\u562F\u566C\u566A\u5686\u5680\u568A\u56A0\u5694\u568F\u56A5\u56AE\u56B6\u56B4\u56C2\u56BC\u56C1\u56C3\u56C0\u56C8\u56CE\u56D1\u56D3\u56D7\u56EE\u56F9\u5700\u56FF\u5704\u5709\u5708\u570B\u570D\u5713\u5718\u5716\u55C7\u571C\u5726\u5737\u5738\u574E\u573B\u5740\u574F\u5769\u57C0\u5788\u5761\u577F\u5789\u5793\u57A0\u57B3\u57A4\u57AA\u57B0\u57C3\u57C6\u57D4\u57D2\u57D3\u580A\u57D6\u57E3\u580B\u5819\u581D\u5872\u5821\u5862\u584B\u5870\u6BC0\u5852\u583D\u5879\u5885\u58B9\u589F\u58AB\u58BA\u58DE\u58BB\u58B8\u58AE\u58C5\u58D3\u58D1\u58D7\u58D9\u58D8\u58E5\u58DC\u58E4\u58DF\u58EF\u58FA\u58F9\u58FB\u58FC\u58FD\u5902\u590A\u5910\u591B\u68A6\u5925\u592C\u592D\u5932\u5938\u593E\u7AD2\u5955\u5950\u594E\u595A\u5958\u5962\u5960\u5967\u596C\u5969\u5978\u5981\u599D\u4F5E\u4FAB\u59A3\u59B2\u59C6\u59E8\u59DC\u598D\u59D9\u59DA\u5A25\u5A1F\u5A11\u5A1C\u5A09\u5A1A\u5A40\u5A6C\u5A49\u5A35\u5A36\u5A62\u5A6A\u5A9A\u5ABC\u5ABE\u5ACB\u5AC2\u5ABD\u5AE3\u5AD7\u5AE6\u5AE9\u5AD6\u5AFA\u5AFB\u5B0C\u5B0B\u5B16\u5B32\u5AD0\u5B2A\u5B36\u5B3E\u5B43\u5B45\u5B40\u5B51\u5B55\u5B5A\u5B5B\u5B65\u5B69\u5B70\u5B73\u5B75\u5B78\u6588\u5B7A\u5B80\u5B83\u5BA6\u5BB8\u5BC3\u5BC7\u5BC9\u5BD4\u5BD0\u5BE4\u5BE6\u5BE2\u5BDE\u5BE5\u5BEB\u5BF0\u5BF6\u5BF3\u5C05\u5C07\u5C08\u5C0D\u5C13\u5C20\u5C22\u5C28\u5C38\u5C39\u5C41\u5C46\u5C4E\u5C53\u5C50\u5C4F\u5B71\u5C6C\u5C6E\u4E62\u5C76\u5C79\u5C8C\u5C91\u5C94\u599B\u5CAB\u5CBB\u5CB6\u5CBC\u5CB7\u5CC5\u5CBE\u5CC7\u5CD9\u5CE9\u5CFD\u5CFA\u5CED\u5D8C\u5CEA\u5D0B\u5D15\u5D17\u5D5C\u5D1F\u5D1B\u5D11\u5D14\u5D22\u5D1A\u5D19\u5D18\u5D4C\u5D52\u5D4E\u5D4B\u5D6C\u5D73\u5D76\u5D87\u5D84\u5D82\u5DA2\u5D9D\u5DAC\u5DAE\u5DBD\u5D90\u5DB7\u5DBC\u5DC9\u5DCD\u5DD3\u5DD2\u5DD6\u5DDB\u5DEB\u5DF2\u5DF5\u5E0B\u5E1A\u5E19\u5E11\u5E1B\u5E36\u5E37\u5E44\u5E43\u5E40\u5E4E\u5E57\u5E54\u5E5F\u5E62\u5E64\u5E47\u5E75\u5E76\u5E7A\u9EBC\u5E7F\u5EA0\u5EC1\u5EC2\u5EC8\u5ED0\u5ECF\u5ED6\u5EE3\u5EDD\u5EDA\u5EDB\u5EE2\u5EE1\u5EE8\u5EE9\u5EEC\u5EF1\u5EF3\u5EF0\u5EF4\u5EF8\u5EFE\u5F03\u5F09\u5F5D\u5F5C\u5F0B\u5F11\u5F16\u5F29\u5F2D\u5F38\u5F41\u5F48\u5F4C\u5F4E\u5F2F\u5F51\u5F56\u5F57\u5F59\u5F61\u5F6D\u5F73\u5F77\u5F83\u5F82\u5F7F\u5F8A\u5F88\u5F91\u5F87\u5F9E\u5F99\u5F98\u5FA0\u5FA8\u5FAD\u5FBC\u5FD6\u5FFB\u5FE4\u5FF8\u5FF1\u5FDD\u60B3\u5FFF\u6021\u6060\u6019\u6010\u6029\u600E\u6031\u601B\u6015\u602B\u6026\u600F\u603A\u605A\u6041\u606A\u6077\u605F\u604A\u6046\u604D\u6063\u6043\u6064\u6042\u606C\u606B\u6059\u6081\u608D\u60E7\u6083\u609A\u6084\u609B\u6096\u6097\u6092\u60A7\u608B\u60E1\u60B8\u60E0\u60D3\u60B4\u5FF0\u60BD\u60C6\u60B5\u60D8\u614D\u6115\u6106\u60F6\u60F7\u6100\u60F4\u60FA\u6103\u6121\u60FB\u60F1\u610D\u610E\u6147\u613E\u6128\u6127\u614A\u613F\u613C\u612C\u6134\u613D\u6142\u6144\u6173\u6177\u6158\u6159\u615A\u616B\u6174\u616F\u6165\u6171\u615F\u615D\u6153\u6175\u6199\u6196\u6187\u61AC\u6194\u619A\u618A\u6191\u61AB\u61AE\u61CC\u61CA\u61C9\u61F7\u61C8\u61C3\u61C6\u61BA\u61CB\u7F79\u61CD\u61E6\u61E3\u61F6\u61FA\u61F4\u61FF\u61FD\u61FC\u61FE\u6200\u6208\u6209\u620D\u620C\u6214\u621B\u621E\u6221\u622A\u622E\u6230\u6232\u6233\u6241\u624E\u625E\u6263\u625B\u6260\u6268\u627C\u6282\u6289\u627E\u6292\u6293\u6296\u62D4\u6283\u6294\u62D7\u62D1\u62BB\u62CF\u62FF\u62C6\u64D4\u62C8\u62DC\u62CC\u62CA\u62C2\u62C7\u629B\u62C9\u630C\u62EE\u62F1\u6327\u6302\u6308\u62EF\u62F5\u6350\u633E\u634D\u641C\u634F\u6396\u638E\u6380\u63AB\u6376\u63A3\u638F\u6389\u639F\u63B5\u636B\u6369\u63BE\u63E9\u63C0\u63C6\u63E3\u63C9\u63D2\u63F6\u63C4\u6416\u6434\u6406\u6413\u6426\u6436\u651D\u6417\u6428\u640F\u6467\u646F\u6476\u644E\u652A\u6495\u6493\u64A5\u64A9\u6488\u64BC\u64DA\u64D2\u64C5\u64C7\u64BB\u64D8\u64C2\u64F1\u64E7\u8209\u64E0\u64E1\u62AC\u64E3\u64EF\u652C\u64F6\u64F4\u64F2\u64FA\u6500\u64FD\u6518\u651C\u6505\u6524\u6523\u652B\u6534\u6535\u6537\u6536\u6538\u754B\u6548\u6556\u6555\u654D\u6558\u655E\u655D\u6572\u6578\u6582\u6583\u8B8A\u659B\u659F\u65AB\u65B7\u65C3\u65C6\u65C1\u65C4\u65CC\u65D2\u65DB\u65D9\u65E0\u65E1\u65F1\u6772\u660A\u6603\u65FB\u6773\u6635\u6636\u6634\u661C\u664F\u6644\u6649\u6641\u665E\u665D\u6664\u6667\u6668\u665F\u6662\u6670\u6683\u6688\u668E\u6689\u6684\u6698\u669D\u66C1\u66B9\u66C9\u66BE\u66BC\u66C4\u66B8\u66D6\u66DA\u66E0\u663F\u66E6\u66E9\u66F0\u66F5\u66F7\u670F\u6716\u671E\u6726\u6727\u9738\u672E\u673F\u6736\u6741\u6738\u6737\u6746\u675E\u6760\u6759\u6763\u6764\u6789\u6770\u67A9\u677C\u676A\u678C\u678B\u67A6\u67A1\u6785\u67B7\u67EF\u67B4\u67EC\u67B3\u67E9\u67B8\u67E4\u67DE\u67DD\u67E2\u67EE\u67B9\u67CE\u67C6\u67E7\u6A9C\u681E\u6846\u6829\u6840\u684D\u6832\u684E\u68B3\u682B\u6859\u6863\u6877\u687F\u689F\u688F\u68AD\u6894\u689D\u689B\u6883\u6AAE\u68B9\u6874\u68B5\u68A0\u68BA\u690F\u688D\u687E\u6901\u68CA\u6908\u68D8\u6922\u6926\u68E1\u690C\u68CD\u68D4\u68E7\u68D5\u6936\u6912\u6904\u68D7\u68E3\u6925\u68F9\u68E0\u68EF\u6928\u692A\u691A\u6923\u6921\u68C6\u6979\u6977\u695C\u6978\u696B\u6954\u697E\u696E\u6939\u6974\u693D\u6959\u6930\u6961\u695E\u695D\u6981\u696A\u69B2\u69AE\u69D0\u69BF\u69C1\u69D3\u69BE\u69CE\u5BE8\u69CA\u69DD\u69BB\u69C3\u69A7\u6A2E\u6991\u69A0\u699C\u6995\u69B4\u69DE\u69E8\u6A02\u6A1B\u69FF\u6B0A\u69F9\u69F2\u69E7\u6A05\u69B1\u6A1E\u69ED\u6A14\u69EB\u6A0A\u6A12\u6AC1\u6A23\u6A13\u6A44\u6A0C\u6A72\u6A36\u6A78\u6A47\u6A62\u6A59\u6A66\u6A48\u6A38\u6A22\u6A90\u6A8D\u6AA0\u6A84\u6AA2\u6AA3\u6A97\u8617\u6ABB\u6AC3\u6AC2\u6AB8\u6AB3\u6AAC\u6ADE\u6AD1\u6ADF\u6AAA\u6ADA\u6AEA\u6AFB\u6B05\u8616\u6AFA\u6B12\u6B16\u9B31\u6B1F\u6B38\u6B37\u76DC\u6B39\u98EE\u6B47\u6B43\u6B49\u6B50\u6B59\u6B54\u6B5B\u6B5F\u6B61\u6B78\u6B79\u6B7F\u6B80\u6B84\u6B83\u6B8D\u6B98\u6B95\u6B9E\u6BA4\u6BAA\u6BAB\u6BAF\u6BB2\u6BB1\u6BB3\u6BB7\u6BBC\u6BC6\u6BCB\u6BD3\u6BDF\u6BEC\u6BEB\u6BF3\u6BEF\u9EBE\u6C08\u6C13\u6C14\u6C1B\u6C24\u6C23\u6C5E\u6C55\u6C62\u6C6A\u6C82\u6C8D\u6C9A\u6C81\u6C9B\u6C7E\u6C68\u6C73\u6C92\u6C90\u6CC4\u6CF1\u6CD3\u6CBD\u6CD7\u6CC5\u6CDD\u6CAE\u6CB1\u6CBE\u6CBA\u6CDB\u6CEF\u6CD9\u6CEA\u6D1F\u884D\u6D36\u6D2B\u6D3D\u6D38\u6D19\u6D35\u6D33\u6D12\u6D0C\u6D63\u6D93\u6D64\u6D5A\u6D79\u6D59\u6D8E\u6D95\u6FE4\u6D85\u6DF9\u6E15\u6E0A\u6DB5\u6DC7\u6DE6\u6DB8\u6DC6\u6DEC\u6DDE\u6DCC\u6DE8\u6DD2\u6DC5\u6DFA\u6DD9\u6DE4\u6DD5\u6DEA\u6DEE\u6E2D\u6E6E\u6E2E\u6E19\u6E72\u6E5F\u6E3E\u6E23\u6E6B\u6E2B\u6E76\u6E4D\u6E1F\u6E43\u6E3A\u6E4E\u6E24\u6EFF\u6E1D\u6E38\u6E82\u6EAA\u6E98\u6EC9\u6EB7\u6ED3\u6EBD\u6EAF\u6EC4\u6EB2\u6ED4\u6ED5\u6E8F\u6EA5\u6EC2\u6E9F\u6F41\u6F11\u704C\u6EEC\u6EF8\u6EFE\u6F3F\u6EF2\u6F31\u6EEF\u6F32\u6ECC\u6F3E\u6F13\u6EF7\u6F86\u6F7A\u6F78\u6F81\u6F80\u6F6F\u6F5B\u6FF3\u6F6D\u6F82\u6F7C\u6F58\u6F8E\u6F91\u6FC2\u6F66\u6FB3\u6FA3\u6FA1\u6FA4\u6FB9\u6FC6\u6FAA\u6FDF\u6FD5\u6FEC\u6FD4\u6FD8\u6FF1\u6FEE\u6FDB\u7009\u700B\u6FFA\u7011\u7001\u700F\u6FFE\u701B\u701A\u6F74\u701D\u7018\u701F\u7030\u703E\u7032\u7051\u7063\u7099\u7092\u70AF\u70F1\u70AC\u70B8\u70B3\u70AE\u70DF\u70CB\u70DD\u70D9\u7109\u70FD\u711C\u7119\u7165\u7155\u7188\u7166\u7162\u714C\u7156\u716C\u718F\u71FB\u7184\u7195\u71A8\u71AC\u71D7\u71B9\u71BE\u71D2\u71C9\u71D4\u71CE\u71E0\u71EC\u71E7\u71F5\u71FC\u71F9\u71FF\u720D\u7210\u721B\u7228\u722D\u722C\u7230\u7232\u723B\u723C\u723F\u7240\u7246\u724B\u7258\u7274\u727E\u7282\u7281\u7287\u7292\u7296\u72A2\u72A7\u72B9\u72B2\u72C3\u72C6\u72C4\u72CE\u72D2\u72E2\u72E0\u72E1\u72F9\u72F7\u500F\u7317\u730A\u731C\u7316\u731D\u7334\u732F\u7329\u7325\u733E\u734E\u734F\u9ED8\u7357\u736A\u7368\u7370\u7378\u7375\u737B\u737A\u73C8\u73B3\u73CE\u73BB\u73C0\u73E5\u73EE\u73DE\u74A2\u7405\u746F\u7425\u73F8\u7432\u743A\u7455\u743F\u745F\u7459\u7441\u745C\u7469\u7470\u7463\u746A\u7476\u747E\u748B\u749E\u74A7\u74CA\u74CF\u74D4\u73F1\u74E0\u74E3\u74E7\u74E9\u74EE\u74F2\u74F0\u74F1\u74F8\u74F7\u7504\u7503\u7505\u750C\u750E\u750D\u7515\u7513\u751E\u7526\u752C\u753C\u7544\u754D\u754A\u7549\u755B\u7546\u755A\u7569\u7564\u7567\u756B\u756D\u7578\u7576\u7586\u7587\u7574\u758A\u7589\u7582\u7594\u759A\u759D\u75A5\u75A3\u75C2\u75B3\u75C3\u75B5\u75BD\u75B8\u75BC\u75B1\u75CD\u75CA\u75D2\u75D9\u75E3\u75DE\u75FE\u75FF\u75FC\u7601\u75F0\u75FA\u75F2\u75F3\u760B\u760D\u7609\u761F\u7627\u7620\u7621\u7622\u7624\u7634\u7630\u763B\u7647\u7648\u7646\u765C\u7658\u7661\u7662\u7668\u7669\u766A\u7667\u766C\u7670\u7672\u7676\u7678\u767C\u7680\u7683\u7688\u768B\u768E\u7696\u7693\u7699\u769A\u76B0\u76B4\u76B8\u76B9\u76BA\u76C2\u76CD\u76D6\u76D2\u76DE\u76E1\u76E5\u76E7\u76EA\u862F\u76FB\u7708\u7707\u7704\u7729\u7724\u771E\u7725\u7726\u771B\u7737\u7738\u7747\u775A\u7768\u776B\u775B\u7765\u777F\u777E\u7779\u778E\u778B\u7791\u77A0\u779E\u77B0\u77B6\u77B9\u77BF\u77BC\u77BD\u77BB\u77C7\u77CD\u77D7\u77DA\u77DC\u77E3\u77EE\u77FC\u780C\u7812\u7926\u7820\u792A\u7845\u788E\u7874\u7886\u787C\u789A\u788C\u78A3\u78B5\u78AA\u78AF\u78D1\u78C6\u78CB\u78D4\u78BE\u78BC\u78C5\u78CA\u78EC\u78E7\u78DA\u78FD\u78F4\u7907\u7912\u7911\u7919\u792C\u792B\u7940\u7960\u7957\u795F\u795A\u7955\u7953\u797A\u797F\u798A\u799D\u79A7\u9F4B\u79AA\u79AE\u79B3\u79B9\u79BA\u79C9\u79D5\u79E7\u79EC\u79E1\u79E3\u7A08\u7A0D\u7A18\u7A19\u7A20\u7A1F\u7980\u7A31\u7A3B\u7A3E\u7A37\u7A43\u7A57\u7A49\u7A61\u7A62\u7A69\u9F9D\u7A70\u7A79\u7A7D\u7A88\u7A97\u7A95\u7A98\u7A96\u7AA9\u7AC8\u7AB0\u7AB6\u7AC5\u7AC4\u7ABF\u9083\u7AC7\u7ACA\u7ACD\u7ACF\u7AD5\u7AD3\u7AD9\u7ADA\u7ADD\u7AE1\u7AE2\u7AE6\u7AED\u7AF0\u7B02\u7B0F\u7B0A\u7B06\u7B33\u7B18\u7B19\u7B1E\u7B35\u7B28\u7B36\u7B50\u7B7A\u7B04\u7B4D\u7B0B\u7B4C\u7B45\u7B75\u7B65\u7B74\u7B67\u7B70\u7B71\u7B6C\u7B6E\u7B9D\u7B98\u7B9F\u7B8D\u7B9C\u7B9A\u7B8B\u7B92\u7B8F\u7B5D\u7B99\u7BCB\u7BC1\u7BCC\u7BCF\u7BB4\u7BC6\u7BDD\u7BE9\u7C11\u7C14\u7BE6\u7BE5\u7C60\u7C00\u7C07\u7C13\u7BF3\u7BF7\u7C17\u7C0D\u7BF6\u7C23\u7C27\u7C2A\u7C1F\u7C37\u7C2B\u7C3D\u7C4C\u7C43\u7C54\u7C4F\u7C40\u7C50\u7C58\u7C5F\u7C64\u7C56\u7C65\u7C6C\u7C75\u7C83\u7C90\u7CA4\u7CAD\u7CA2\u7CAB\u7CA1\u7CA8\u7CB3\u7CB2\u7CB1\u7CAE\u7CB9\u7CBD\u7CC0\u7CC5\u7CC2\u7CD8\u7CD2\u7CDC\u7CE2\u9B3B\u7CEF\u7CF2\u7CF4\u7CF6\u7CFA\u7D06\u7D02\u7D1C\u7D15\u7D0A\u7D45\u7D4B\u7D2E\u7D32\u7D3F\u7D35\u7D46\u7D73\u7D56\u7D4E\u7D72\u7D68\u7D6E\u7D4F\u7D63\u7D93\u7D89\u7D5B\u7D8F\u7D7D\u7D9B\u7DBA\u7DAE\u7DA3\u7DB5\u7DC7\u7DBD\u7DAB\u7E3D\u7DA2\u7DAF\u7DDC\u7DB8\u7D9F\u7DB0\u7DD8\u7DDD\u7DE4\u7DDE\u7DFB\u7DF2\u7DE1\u7E05\u7E0A\u7E23\u7E21\u7E12\u7E31\u7E1F\u7E09\u7E0B\u7E22\u7E46\u7E66\u7E3B\u7E35\u7E39\u7E43\u7E37\u7E32\u7E3A\u7E67\u7E5D\u7E56\u7E5E\u7E59\u7E5A\u7E79\u7E6A\u7E69\u7E7C\u7E7B\u7E83\u7DD5\u7E7D\u8FAE\u7E7F\u7E88\u7E89\u7E8C\u7E92\u7E90\u7E93\u7E94\u7E96\u7E8E\u7E9B\u7E9C\u7F38\u7F3A\u7F45\u7F4C\u7F4D\u7F4E\u7F50\u7F51\u7F55\u7F54\u7F58\u7F5F\u7F60\u7F68\u7F69\u7F67\u7F78\u7F82\u7F86\u7F83\u7F88\u7F87\u7F8C\u7F94\u7F9E\u7F9D\u7F9A\u7FA3\u7FAF\u7FB2\u7FB9\u7FAE\u7FB6\u7FB8\u8B71\u7FC5\u7FC6\u7FCA\u7FD5\u7FD4\u7FE1\u7FE6\u7FE9\u7FF3\u7FF9\u98DC\u8006\u8004\u800B\u8012\u8018\u8019\u801C\u8021\u8028\u803F\u803B\u804A\u8046\u8052\u8058\u805A\u805F\u8062\u8068\u8073\u8072\u8070\u8076\u8079\u807D\u807F\u8084\u8086\u8085\u809B\u8093\u809A\u80AD\u5190\u80AC\u80DB\u80E5\u80D9\u80DD\u80C4\u80DA\u80D6\u8109\u80EF\u80F1\u811B\u8129\u8123\u812F\u814B\u968B\u8146\u813E\u8153\u8151\u80FC\u8171\u816E\u8165\u8166\u8174\u8183\u8188\u818A\u8180\u8182\u81A0\u8195\u81A4\u81A3\u815F\u8193\u81A9\u81B0\u81B5\u81BE\u81B8\u81BD\u81C0\u81C2\u81BA\u81C9\u81CD\u81D1\u81D9\u81D8\u81C8\u81DA\u81DF\u81E0\u81E7\u81FA\u81FB\u81FE\u8201\u8202\u8205\u8207\u820A\u820D\u8210\u8216\u8229\u822B\u8238\u8233\u8240\u8259\u8258\u825D\u825A\u825F\u8264\u8262\u8268\u826A\u826B\u822E\u8271\u8277\u8278\u827E\u828D\u8292\u82AB\u829F\u82BB\u82AC\u82E1\u82E3\u82DF\u82D2\u82F4\u82F3\u82FA\u8393\u8303\u82FB\u82F9\u82DE\u8306\u82DC\u8309\u82D9\u8335\u8334\u8316\u8332\u8331\u8340\u8339\u8350\u8345\u832F\u832B\u8317\u8318\u8385\u839A\u83AA\u839F\u83A2\u8396\u8323\u838E\u8387\u838A\u837C\u83B5\u8373\u8375\u83A0\u8389\u83A8\u83F4\u8413\u83EB\u83CE\u83FD\u8403\u83D8\u840B\u83C1\u83F7\u8407\u83E0\u83F2\u840D\u8422\u8420\u83BD\u8438\u8506\u83FB\u846D\u842A\u843C\u855A\u8484\u8477\u846B\u84AD\u846E\u8482\u8469\u8446\u842C\u846F\u8479\u8435\u84CA\u8462\u84B9\u84BF\u849F\u84D9\u84CD\u84BB\u84DA\u84D0\u84C1\u84C6\u84D6\u84A1\u8521\u84FF\u84F4\u8517\u8518\u852C\u851F\u8515\u8514\u84FC\u8540\u8563\u8558\u8548\u8541\u8602\u854B\u8555\u8580\u85A4\u8588\u8591\u858A\u85A8\u856D\u8594\u859B\u85EA\u8587\u859C\u8577\u857E\u8590\u85C9\u85BA\u85CF\u85B9\u85D0\u85D5\u85DD\u85E5\u85DC\u85F9\u860A\u8613\u860B\u85FE\u85FA\u8606\u8622\u861A\u8630\u863F\u864D\u4E55\u8654\u865F\u8667\u8671\u8693\u86A3\u86A9\u86AA\u868B\u868C\u86B6\u86AF\u86C4\u86C6\u86B0\u86C9\u8823\u86AB\u86D4\u86DE\u86E9\u86EC\u86DF\u86DB\u86EF\u8712\u8706\u8708\u8700\u8703\u86FB\u8711\u8709\u870D\u86F9\u870A\u8734\u873F\u8737\u873B\u8725\u8729\u871A\u8760\u875F\u8778\u874C\u874E\u8774\u8757\u8768\u876E\u8759\u8753\u8763\u876A\u8805\u87A2\u879F\u8782\u87AF\u87CB\u87BD\u87C0\u87D0\u96D6\u87AB\u87C4\u87B3\u87C7\u87C6\u87BB\u87EF\u87F2\u87E0\u880F\u880D\u87FE\u87F6\u87F7\u880E\u87D2\u8811\u8816\u8815\u8822\u8821\u8831\u8836\u8839\u8827\u883B\u8844\u8842\u8852\u8859\u885E\u8862\u886B\u8881\u887E\u889E\u8875\u887D\u88B5\u8872\u8882\u8897\u8892\u88AE\u8899\u88A2\u888D\u88A4\u88B0\u88BF\u88B1\u88C3\u88C4\u88D4\u88D8\u88D9\u88DD\u88F9\u8902\u88FC\u88F4\u88E8\u88F2\u8904\u890C\u890A\u8913\u8943\u891E\u8925\u892A\u892B\u8941\u8944\u893B\u8936\u8938\u894C\u891D\u8960\u895E\u8966\u8964\u896D\u896A\u896F\u8974\u8977\u897E\u8983\u8988\u898A\u8993\u8998\u89A1\u89A9\u89A6\u89AC\u89AF\u89B2\u89BA\u89BD\u89BF\u89C0\u89DA\u89DC\u89DD\u89E7\u89F4\u89F8\u8A03\u8A16\u8A10\u8A0C\u8A1B\u8A1D\u8A25\u8A36\u8A41\u8A5B\u8A52\u8A46\u8A48\u8A7C\u8A6D\u8A6C\u8A62\u8A85\u8A82\u8A84\u8AA8\u8AA1\u8A91\u8AA5\u8AA6\u8A9A\u8AA3\u8AC4\u8ACD\u8AC2\u8ADA\u8AEB\u8AF3\u8AE7\u8AE4\u8AF1\u8B14\u8AE0\u8AE2\u8AF7\u8ADE\u8ADB\u8B0C\u8B07\u8B1A\u8AE1\u8B16\u8B10\u8B17\u8B20\u8B33\u97AB\u8B26\u8B2B\u8B3E\u8B28\u8B41\u8B4C\u8B4F\u8B4E\u8B49\u8B56\u8B5B\u8B5A\u8B6B\u8B5F\u8B6C\u8B6F\u8B74\u8B7D\u8B80\u8B8C\u8B8E\u8B92\u8B93\u8B96\u8B99\u8B9A\u8C3A\u8C41\u8C3F\u8C48\u8C4C\u8C4E\u8C50\u8C55\u8C62\u8C6C\u8C78\u8C7A\u8C82\u8C89\u8C85\u8C8A\u8C8D\u8C8E\u8C94\u8C7C\u8C98\u621D\u8CAD\u8CAA\u8CBD\u8CB2\u8CB3\u8CAE\u8CB6\u8CC8\u8CC1\u8CE4\u8CE3\u8CDA\u8CFD\u8CFA\u8CFB\u8D04\u8D05\u8D0A\u8D07\u8D0F\u8D0D\u8D10\u9F4E\u8D13\u8CCD\u8D14\u8D16\u8D67\u8D6D\u8D71\u8D73\u8D81\u8D99\u8DC2\u8DBE\u8DBA\u8DCF\u8DDA\u8DD6\u8DCC\u8DDB\u8DCB\u8DEA\u8DEB\u8DDF\u8DE3\u8DFC\u8E08\u8E09\u8DFF\u8E1D\u8E1E\u8E10\u8E1F\u8E42\u8E35\u8E30\u8E34\u8E4A\u8E47\u8E49\u8E4C\u8E50\u8E48\u8E59\u8E64\u8E60\u8E2A\u8E63\u8E55\u8E76\u8E72\u8E7C\u8E81\u8E87\u8E85\u8E84\u8E8B\u8E8A\u8E93\u8E91\u8E94\u8E99\u8EAA\u8EA1\u8EAC\u8EB0\u8EC6\u8EB1\u8EBE\u8EC5\u8EC8\u8ECB\u8EDB\u8EE3\u8EFC\u8EFB\u8EEB\u8EFE\u8F0A\u8F05\u8F15\u8F12\u8F19\u8F13\u8F1C\u8F1F\u8F1B\u8F0C\u8F26\u8F33\u8F3B\u8F39\u8F45\u8F42\u8F3E\u8F4C\u8F49\u8F46\u8F4E\u8F57\u8F5C\u8F62\u8F63\u8F64\u8F9C\u8F9F\u8FA3\u8FAD\u8FAF\u8FB7\u8FDA\u8FE5\u8FE2\u8FEA\u8FEF\u9087\u8FF4\u9005\u8FF9\u8FFA\u9011\u9015\u9021\u900D\u901E\u9016\u900B\u9027\u9036\u9035\u9039\u8FF8\u904F\u9050\u9051\u9052\u900E\u9049\u903E\u9056\u9058\u905E\u9068\u906F\u9076\u96A8\u9072\u9082\u907D\u9081\u9080\u908A\u9089\u908F\u90A8\u90AF\u90B1\u90B5\u90E2\u90E4\u6248\u90DB\u9102\u9112\u9119\u9132\u9130\u914A\u9156\u9158\u9163\u9165\u9169\u9173\u9172\u918B\u9189\u9182\u91A2\u91AB\u91AF\u91AA\u91B5\u91B4\u91BA\u91C0\u91C1\u91C9\u91CB\u91D0\u91D6\u91DF\u91E1\u91DB\u91FC\u91F5\u91F6\u921E\u91FF\u9214\u922C\u9215\u9211\u925E\u9257\u9245\u9249\u9264\u9248\u9295\u923F\u924B\u9250\u929C\u9296\u9293\u929B\u925A\u92CF\u92B9\u92B7\u92E9\u930F\u92FA\u9344\u932E\u9319\u9322\u931A\u9323\u933A\u9335\u933B\u935C\u9360\u937C\u936E\u9356\u93B0\u93AC\u93AD\u9394\u93B9\u93D6\u93D7\u93E8\u93E5\u93D8\u93C3\u93DD\u93D0\u93C8\u93E4\u941A\u9414\u9413\u9403\u9407\u9410\u9436\u942B\u9435\u9421\u943A\u9441\u9452\u9444\u945B\u9460\u9462\u945E\u946A\u9229\u9470\u9475\u9477\u947D\u945A\u947C\u947E\u9481\u947F\u9582\u9587\u958A\u9594\u9596\u9598\u9599\u95A0\u95A8\u95A7\u95AD\u95BC\u95BB\u95B9\u95BE\u95CA\u6FF6\u95C3\u95CD\u95CC\u95D5\u95D4\u95D6\u95DC\u95E1\u95E5\u95E2\u9621\u9628\u962E\u962F\u9642\u964C\u964F\u964B\u9677\u965C\u965E\u965D\u965F\u9666\u9672\u966C\u968D\u9698\u9695\u9697\u96AA\u96A7\u96B1\u96B2\u96B0\u96B4\u96B6\u96B8\u96B9\u96CE\u96CB\u96C9\u96CD\u894D\u96DC\u970D\u96D5\u96F9\u9704\u9706\u9708\u9713\u970E\u9711\u970F\u9716\u9719\u9724\u972A\u9730\u9739\u973D\u973E\u9744\u9746\u9748\u9742\u9749\u975C\u9760\u9764\u9766\u9768\u52D2\u976B\u9771\u9779\u9785\u977C\u9781\u977A\u9786\u978B\u978F\u9790\u979C\u97A8\u97A6\u97A3\u97B3\u97B4\u97C3\u97C6\u97C8\u97CB\u97DC\u97ED\u9F4F\u97F2\u7ADF\u97F6\u97F5\u980F\u980C\u9838\u9824\u9821\u9837\u983D\u9846\u984F\u984B\u986B\u986F\u9870\u9871\u9874\u9873\u98AA\u98AF\u98B1\u98B6\u98C4\u98C3\u98C6\u98E9\u98EB\u9903\u9909\u9912\u9914\u9918\u9921\u991D\u991E\u9924\u9920\u992C\u992E\u993D\u993E\u9942\u9949\u9945\u9950\u994B\u9951\u9952\u994C\u9955\u9997\u9998\u99A5\u99AD\u99AE\u99BC\u99DF\u99DB\u99DD\u99D8\u99D1\u99ED\u99EE\u99F1\u99F2\u99FB\u99F8\u9A01\u9A0F\u9A05\u99E2\u9A19\u9A2B\u9A37\u9A45\u9A42\u9A40\u9A43\u9A3E\u9A55\u9A4D\u9A5B\u9A57\u9A5F\u9A62\u9A65\u9A64\u9A69\u9A6B\u9A6A\u9AAD\u9AB0\u9ABC\u9AC0\u9ACF\u9AD1\u9AD3\u9AD4\u9ADE\u9ADF\u9AE2\u9AE3\u9AE6\u9AEF\u9AEB\u9AEE\u9AF4\u9AF1\u9AF7\u9AFB\u9B06\u9B18\u9B1A\u9B1F\u9B22\u9B23\u9B25\u9B27\u9B28\u9B29\u9B2A\u9B2E\u9B2F\u9B32\u9B44\u9B43\u9B4F\u9B4D\u9B4E\u9B51\u9B58\u9B74\u9B93\u9B83\u9B91\u9B96\u9B97\u9B9F\u9BA0\u9BA8\u9BB4\u9BC0\u9BCA\u9BB9\u9BC6\u9BCF\u9BD1\u9BD2\u9BE3\u9BE2\u9BE4\u9BD4\u9BE1\u9C3A\u9BF2\u9BF1\u9BF0\u9C15\u9C14\u9C09\u9C13\u9C0C\u9C06\u9C08\u9C12\u9C0A\u9C04\u9C2E\u9C1B\u9C25\u9C24\u9C21\u9C30\u9C47\u9C32\u9C46\u9C3E\u9C5A\u9C60\u9C67\u9C76\u9C78\u9CE7\u9CEC\u9CF0\u9D09\u9D08\u9CEB\u9D03\u9D06\u9D2A\u9D26\u9DAF\u9D23\u9D1F\u9D44\u9D15\u9D12\u9D41\u9D3F\u9D3E\u9D46\u9D48\u9D5D\u9D5E\u9D64\u9D51\u9D50\u9D59\u9D72\u9D89\u9D87\u9DAB\u9D6F\u9D7A\u9D9A\u9DA4\u9DA9\u9DB2\u9DC4\u9DC1\u9DBB\u9DB8\u9DBA\u9DC6\u9DCF\u9DC2\u9DD9\u9DD3\u9DF8\u9DE6\u9DED\u9DEF\u9DFD\u9E1A\u9E1B\u9E1E\u9E75\u9E79\u9E7D\u9E81\u9E88\u9E8B\u9E8C\u9E92\u9E95\u9E91\u9E9D\u9EA5\u9EA9\u9EB8\u9EAA\u9EAD\u9761\u9ECC\u9ECE\u9ECF\u9ED0\u9ED4\u9EDC\u9EDE\u9EDD\u9EE0\u9EE5\u9EE8\u9EEF\u9EF4\u9EF6\u9EF7\u9EF9\u9EFB\u9EFC\u9EFD\u9F07\u9F08\u76B7\u9F15\u9F21\u9F2C\u9F3E\u9F4A\u9F52\u9F54\u9F63\u9F5F\u9F60\u9F61\u9F66\u9F67\u9F6C\u9F6A\u9F77\u9F72\u9F76\u9F95\u9F9C\u9FA0\u582F\u69C7\u9059\u7464\u51DC\u7199\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\u7E8A\u891C\u9348\u9288\u84DC\u4FC9\u70BB\u6631\u68C8\u92F9\u66FB\u5F45\u4E28\u4EE1\u4EFC\u4F00\u4F03\u4F39\u4F56\u4F92\u4F8A\u4F9A\u4F94\u4FCD\u5040\u5022\u4FFF\u501E\u5046\u5070\u5042\u5094\u50F4\u50D8\u514A\u5164\u519D\u51BE\u51EC\u5215\u529C\u52A6\u52C0\u52DB\u5300\u5307\u5324\u5372\u5393\u53B2\u53DD\uFA0E\u549C\u548A\u54A9\u54FF\u5586\u5759\u5765\u57AC\u57C8\u57C7\uFA0F\uFA10\u589E\u58B2\u590B\u5953\u595B\u595D\u5963\u59A4\u59BA\u5B56\u5BC0\u752F\u5BD8\u5BEC\u5C1E\u5CA6\u5CBA\u5CF5\u5D27\u5D53\uFA11\u5D42\u5D6D\u5DB8\u5DB9\u5DD0\u5F21\u5F34\u5F67\u5FB7\u5FDE\u605D\u6085\u608A\u60DE\u60D5\u6120\u60F2\u6111\u6137\u6130\u6198\u6213\u62A6\u63F5\u6460\u649D\u64CE\u654E\u6600\u6615\u663B\u6609\u662E\u661E\u6624\u6665\u6657\u6659\uFA12\u6673\u6699\u66A0\u66B2\u66BF\u66FA\u670E\uF929\u6766\u67BB\u6852\u67C0\u6801\u6844\u68CF\uFA13\u6968\uFA14\u6998\u69E2\u6A30\u6A6B\u6A46\u6A73\u6A7E\u6AE2\u6AE4\u6BD6\u6C3F\u6C5C\u6C86\u6C6F\u6CDA\u6D04\u6D87\u6D6F\u6D96\u6DAC\u6DCF\u6DF8\u6DF2\u6DFC\u6E39\u6E5C\u6E27\u6E3C\u6EBF\u6F88\u6FB5\u6FF5\u7005\u7007\u7028\u7085\u70AB\u710F\u7104\u715C\u7146\u7147\uFA15\u71C1\u71FE\u72B1\u72BE\u7324\uFA16\u7377\u73BD\u73C9\u73D6\u73E3\u73D2\u7407\u73F5\u7426\u742A\u7429\u742E\u7462\u7489\u749F\u7501\u756F\u7682\u769C\u769E\u769B\u76A6\uFA17\u7746\u52AF\u7821\u784E\u7864\u787A\u7930\uFA18\uFA19\uFA1A\u7994\uFA1B\u799B\u7AD1\u7AE7\uFA1C\u7AEB\u7B9E\uFA1D\u7D48\u7D5C\u7DB7\u7DA0\u7DD6\u7E52\u7F47\u7FA1\uFA1E\u8301\u8362\u837F\u83C7\u83F6\u8448\u84B4\u8553\u8559\u856B\uFA1F\u85B0\uFA20\uFA21\u8807\u88F5\u8A12\u8A37\u8A79\u8AA7\u8ABE\u8ADF\uFA22\u8AF6\u8B53\u8B7F\u8CF0\u8CF4\u8D12\u8D76\uFA23\u8ECF\uFA24\uFA25\u9067\u90DE\uFA26\u9115\u9127\u91DA\u91D7\u91DE\u91ED\u91EE\u91E4\u91E5\u9206\u9210\u920A\u923A\u9240\u923C\u924E\u9259\u9251\u9239\u9267\u92A7\u9277\u9278\u92E7\u92D7\u92D9\u92D0\uFA27\u92D5\u92E0\u92D3\u9325\u9321\u92FB\uFA28\u931E\u92FF\u931D\u9302\u9370\u9357\u93A4\u93C6\u93DE\u93F8\u9431\u9445\u9448\u9592\uF9DC\uFA29\u969D\u96AF\u9733\u973B\u9743\u974D\u974F\u9751\u9755\u9857\u9865\uFA2A\uFA2B\u9927\uFA2C\u999E\u9A4E\u9AD9\u9ADC\u9B75\u9B72\u9B8F\u9BB1\u9BBB\u9C00\u9D70\u9D6B\uFA2D\u9E19\u9ED1\x00\x00\u2170\u2171\u2172\u2173\u2174\u2175\u2176\u2177\u2178\u2179\uFFE2\uFFE4\uFF07\uFF02\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\uE000\uE001\uE002\uE003\uE004\uE005\uE006\uE007\uE008\uE009\uE00A\uE00B\uE00C\uE00D\uE00E\uE00F\uE010\uE011\uE012\uE013\uE014\uE015\uE016\uE017\uE018\uE019\uE01A\uE01B\uE01C\uE01D\uE01E\uE01F\uE020\uE021\uE022\uE023\uE024\uE025\uE026\uE027\uE028\uE029\uE02A\uE02B\uE02C\uE02D\uE02E\uE02F\uE030\uE031\uE032\uE033\uE034\uE035\uE036\uE037\uE038\uE039\uE03A\uE03B\uE03C\uE03D\uE03E\uE03F\uE040\uE041\uE042\uE043\uE044\uE045\uE046\uE047\uE048\uE049\uE04A\uE04B\uE04C\uE04D\uE04E\uE04F\uE050\uE051\uE052\uE053\uE054\uE055\uE056\uE057\uE058\uE059\uE05A\uE05B\uE05C\uE05D\uE05E\uE05F\uE060\uE061\uE062\uE063\uE064\uE065\uE066\uE067\uE068\uE069\uE06A\uE06B\uE06C\uE06D\uE06E\uE06F\uE070\uE071\uE072\uE073\uE074\uE075\uE076\uE077\uE078\uE079\uE07A\uE07B\uE07C\uE07D\uE07E\uE07F\uE080\uE081\uE082\uE083\uE084\uE085\uE086\uE087\uE088\uE089\uE08A\uE08B\uE08C\uE08D\uE08E\uE08F\uE090\uE091\uE092\uE093\uE094\uE095\uE096\uE097\uE098\uE099\uE09A\uE09B\uE09C\uE09D\uE09E\uE09F\uE0A0\uE0A1\uE0A2\uE0A3\uE0A4\uE0A5\uE0A6\uE0A7\uE0A8\uE0A9\uE0AA\uE0AB\uE0AC\uE0AD\uE0AE\uE0AF\uE0B0\uE0B1\uE0B2\uE0B3\uE0B4\uE0B5\uE0B6\uE0B7\uE0B8\uE0B9\uE0BA\uE0BB\uE0BC\uE0BD\uE0BE\uE0BF\uE0C0\uE0C1\uE0C2\uE0C3\uE0C4\uE0C5\uE0C6\uE0C7\uE0C8\uE0C9\uE0CA\uE0CB\uE0CC\uE0CD\uE0CE\uE0CF\uE0D0\uE0D1\uE0D2\uE0D3\uE0D4\uE0D5\uE0D6\uE0D7\uE0D8\uE0D9\uE0DA\uE0DB\uE0DC\uE0DD\uE0DE\uE0DF\uE0E0\uE0E1\uE0E2\uE0E3\uE0E4\uE0E5\uE0E6\uE0E7\uE0E8\uE0E9\uE0EA\uE0EB\uE0EC\uE0ED\uE0EE\uE0EF\uE0F0\uE0F1\uE0F2\uE0F3\uE0F4\uE0F5\uE0F6\uE0F7\uE0F8\uE0F9\uE0FA\uE0FB\uE0FC\uE0FD\uE0FE\uE0FF\uE100\uE101\uE102\uE103\uE104\uE105\uE106\uE107\uE108\uE109\uE10A\uE10B\uE10C\uE10D\uE10E\uE10F\uE110\uE111\uE112\uE113\uE114\uE115\uE116\uE117\uE118\uE119\uE11A\uE11B\uE11C\uE11D\uE11E\uE11F\uE120\uE121\uE122\uE123\uE124\uE125\uE126\uE127\uE128\uE129\uE12A\uE12B\uE12C\uE12D\uE12E\uE12F\uE130\uE131\uE132\uE133\uE134\uE135\uE136\uE137\uE138\uE139\uE13A\uE13B\uE13C\uE13D\uE13E\uE13F\uE140\uE141\uE142\uE143\uE144\uE145\uE146\uE147\uE148\uE149\uE14A\uE14B\uE14C\uE14D\uE14E\uE14F\uE150\uE151\uE152\uE153\uE154\uE155\uE156\uE157\uE158\uE159\uE15A\uE15B\uE15C\uE15D\uE15E\uE15F\uE160\uE161\uE162\uE163\uE164\uE165\uE166\uE167\uE168\uE169\uE16A\uE16B\uE16C\uE16D\uE16E\uE16F\uE170\uE171\uE172\uE173\uE174\uE175\uE176\uE177\uE178\uE179\uE17A\uE17B\uE17C\uE17D\uE17E\uE17F\uE180\uE181\uE182\uE183\uE184\uE185\uE186\uE187\uE188\uE189\uE18A\uE18B\uE18C\uE18D\uE18E\uE18F\uE190\uE191\uE192\uE193\uE194\uE195\uE196\uE197\uE198\uE199\uE19A\uE19B\uE19C\uE19D\uE19E\uE19F\uE1A0\uE1A1\uE1A2\uE1A3\uE1A4\uE1A5\uE1A6\uE1A7\uE1A8\uE1A9\uE1AA\uE1AB\uE1AC\uE1AD\uE1AE\uE1AF\uE1B0\uE1B1\uE1B2\uE1B3\uE1B4\uE1B5\uE1B6\uE1B7\uE1B8\uE1B9\uE1BA\uE1BB\uE1BC\uE1BD\uE1BE\uE1BF\uE1C0\uE1C1\uE1C2\uE1C3\uE1C4\uE1C5\uE1C6\uE1C7\uE1C8\uE1C9\uE1CA\uE1CB\uE1CC\uE1CD\uE1CE\uE1CF\uE1D0\uE1D1\uE1D2\uE1D3\uE1D4\uE1D5\uE1D6\uE1D7\uE1D8\uE1D9\uE1DA\uE1DB\uE1DC\uE1DD\uE1DE\uE1DF\uE1E0\uE1E1\uE1E2\uE1E3\uE1E4\uE1E5\uE1E6\uE1E7\uE1E8\uE1E9\uE1EA\uE1EB\uE1EC\uE1ED\uE1EE\uE1EF\uE1F0\uE1F1\uE1F2\uE1F3\uE1F4\uE1F5\uE1F6\uE1F7\uE1F8\uE1F9\uE1FA\uE1FB\uE1FC\uE1FD\uE1FE\uE1FF\uE200\uE201\uE202\uE203\uE204\uE205\uE206\uE207\uE208\uE209\uE20A\uE20B\uE20C\uE20D\uE20E\uE20F\uE210\uE211\uE212\uE213\uE214\uE215\uE216\uE217\uE218\uE219\uE21A\uE21B\uE21C\uE21D\uE21E\uE21F\uE220\uE221\uE222\uE223\uE224\uE225\uE226\uE227\uE228\uE229\uE22A\uE22B\uE22C\uE22D\uE22E\uE22F\uE230\uE231\uE232\uE233\uE234\uE235\uE236\uE237\uE238\uE239\uE23A\uE23B\uE23C\uE23D\uE23E\uE23F\uE240\uE241\uE242\uE243\uE244\uE245\uE246\uE247\uE248\uE249\uE24A\uE24B\uE24C\uE24D\uE24E\uE24F\uE250\uE251\uE252\uE253\uE254\uE255\uE256\uE257\uE258\uE259\uE25A\uE25B\uE25C\uE25D\uE25E\uE25F\uE260\uE261\uE262\uE263\uE264\uE265\uE266\uE267\uE268\uE269\uE26A\uE26B\uE26C\uE26D\uE26E\uE26F\uE270\uE271\uE272\uE273\uE274\uE275\uE276\uE277\uE278\uE279\uE27A\uE27B\uE27C\uE27D\uE27E\uE27F\uE280\uE281\uE282\uE283\uE284\uE285\uE286\uE287\uE288\uE289\uE28A\uE28B\uE28C\uE28D\uE28E\uE28F\uE290\uE291\uE292\uE293\uE294\uE295\uE296\uE297\uE298\uE299\uE29A\uE29B\uE29C\uE29D\uE29E\uE29F\uE2A0\uE2A1\uE2A2\uE2A3\uE2A4\uE2A5\uE2A6\uE2A7\uE2A8\uE2A9\uE2AA\uE2AB\uE2AC\uE2AD\uE2AE\uE2AF\uE2B0\uE2B1\uE2B2\uE2B3\uE2B4\uE2B5\uE2B6\uE2B7\uE2B8\uE2B9\uE2BA\uE2BB\uE2BC\uE2BD\uE2BE\uE2BF\uE2C0\uE2C1\uE2C2\uE2C3\uE2C4\uE2C5\uE2C6\uE2C7\uE2C8\uE2C9\uE2CA\uE2CB\uE2CC\uE2CD\uE2CE\uE2CF\uE2D0\uE2D1\uE2D2\uE2D3\uE2D4\uE2D5\uE2D6\uE2D7\uE2D8\uE2D9\uE2DA\uE2DB\uE2DC\uE2DD\uE2DE\uE2DF\uE2E0\uE2E1\uE2E2\uE2E3\uE2E4\uE2E5\uE2E6\uE2E7\uE2E8\uE2E9\uE2EA\uE2EB\uE2EC\uE2ED\uE2EE\uE2EF\uE2F0\uE2F1\uE2F2\uE2F3\uE2F4\uE2F5\uE2F6\uE2F7\uE2F8\uE2F9\uE2FA\uE2FB\uE2FC\uE2FD\uE2FE\uE2FF\uE300\uE301\uE302\uE303\uE304\uE305\uE306\uE307\uE308\uE309\uE30A\uE30B\uE30C\uE30D\uE30E\uE30F\uE310\uE311\uE312\uE313\uE314\uE315\uE316\uE317\uE318\uE319\uE31A\uE31B\uE31C\uE31D\uE31E\uE31F\uE320\uE321\uE322\uE323\uE324\uE325\uE326\uE327\uE328\uE329\uE32A\uE32B\uE32C\uE32D\uE32E\uE32F\uE330\uE331\uE332\uE333\uE334\uE335\uE336\uE337\uE338\uE339\uE33A\uE33B\uE33C\uE33D\uE33E\uE33F\uE340\uE341\uE342\uE343\uE344\uE345\uE346\uE347\uE348\uE349\uE34A\uE34B\uE34C\uE34D\uE34E\uE34F\uE350\uE351\uE352\uE353\uE354\uE355\uE356\uE357\uE358\uE359\uE35A\uE35B\uE35C\uE35D\uE35E\uE35F\uE360\uE361\uE362\uE363\uE364\uE365\uE366\uE367\uE368\uE369\uE36A\uE36B\uE36C\uE36D\uE36E\uE36F\uE370\uE371\uE372\uE373\uE374\uE375\uE376\uE377\uE378\uE379\uE37A\uE37B\uE37C\uE37D\uE37E\uE37F\uE380\uE381\uE382\uE383\uE384\uE385\uE386\uE387\uE388\uE389\uE38A\uE38B\uE38C\uE38D\uE38E\uE38F\uE390\uE391\uE392\uE393\uE394\uE395\uE396\uE397\uE398\uE399\uE39A\uE39B\uE39C\uE39D\uE39E\uE39F\uE3A0\uE3A1\uE3A2\uE3A3\uE3A4\uE3A5\uE3A6\uE3A7\uE3A8\uE3A9\uE3AA\uE3AB\uE3AC\uE3AD\uE3AE\uE3AF\uE3B0\uE3B1\uE3B2\uE3B3\uE3B4\uE3B5\uE3B6\uE3B7\uE3B8\uE3B9\uE3BA\uE3BB\uE3BC\uE3BD\uE3BE\uE3BF\uE3C0\uE3C1\uE3C2\uE3C3\uE3C4\uE3C5\uE3C6\uE3C7\uE3C8\uE3C9\uE3CA\uE3CB\uE3CC\uE3CD\uE3CE\uE3CF\uE3D0\uE3D1\uE3D2\uE3D3\uE3D4\uE3D5\uE3D6\uE3D7\uE3D8\uE3D9\uE3DA\uE3DB\uE3DC\uE3DD\uE3DE\uE3DF\uE3E0\uE3E1\uE3E2\uE3E3\uE3E4\uE3E5\uE3E6\uE3E7\uE3E8\uE3E9\uE3EA\uE3EB\uE3EC\uE3ED\uE3EE\uE3EF\uE3F0\uE3F1\uE3F2\uE3F3\uE3F4\uE3F5\uE3F6\uE3F7\uE3F8\uE3F9\uE3FA\uE3FB\uE3FC\uE3FD\uE3FE\uE3FF\uE400\uE401\uE402\uE403\uE404\uE405\uE406\uE407\uE408\uE409\uE40A\uE40B\uE40C\uE40D\uE40E\uE40F\uE410\uE411\uE412\uE413\uE414\uE415\uE416\uE417\uE418\uE419\uE41A\uE41B\uE41C\uE41D\uE41E\uE41F\uE420\uE421\uE422\uE423\uE424\uE425\uE426\uE427\uE428\uE429\uE42A\uE42B\uE42C\uE42D\uE42E\uE42F\uE430\uE431\uE432\uE433\uE434\uE435\uE436\uE437\uE438\uE439\uE43A\uE43B\uE43C\uE43D\uE43E\uE43F\uE440\uE441\uE442\uE443\uE444\uE445\uE446\uE447\uE448\uE449\uE44A\uE44B\uE44C\uE44D\uE44E\uE44F\uE450\uE451\uE452\uE453\uE454\uE455\uE456\uE457\uE458\uE459\uE45A\uE45B\uE45C\uE45D\uE45E\uE45F\uE460\uE461\uE462\uE463\uE464\uE465\uE466\uE467\uE468\uE469\uE46A\uE46B\uE46C\uE46D\uE46E\uE46F\uE470\uE471\uE472\uE473\uE474\uE475\uE476\uE477\uE478\uE479\uE47A\uE47B\uE47C\uE47D\uE47E\uE47F\uE480\uE481\uE482\uE483\uE484\uE485\uE486\uE487\uE488\uE489\uE48A\uE48B\uE48C\uE48D\uE48E\uE48F\uE490\uE491\uE492\uE493\uE494\uE495\uE496\uE497\uE498\uE499\uE49A\uE49B\uE49C\uE49D\uE49E\uE49F\uE4A0\uE4A1\uE4A2\uE4A3\uE4A4\uE4A5\uE4A6\uE4A7\uE4A8\uE4A9\uE4AA\uE4AB\uE4AC\uE4AD\uE4AE\uE4AF\uE4B0\uE4B1\uE4B2\uE4B3\uE4B4\uE4B5\uE4B6\uE4B7\uE4B8\uE4B9\uE4BA\uE4BB\uE4BC\uE4BD\uE4BE\uE4BF\uE4C0\uE4C1\uE4C2\uE4C3\uE4C4\uE4C5\uE4C6\uE4C7\uE4C8\uE4C9\uE4CA\uE4CB\uE4CC\uE4CD\uE4CE\uE4CF\uE4D0\uE4D1\uE4D2\uE4D3\uE4D4\uE4D5\uE4D6\uE4D7\uE4D8\uE4D9\uE4DA\uE4DB\uE4DC\uE4DD\uE4DE\uE4DF\uE4E0\uE4E1\uE4E2\uE4E3\uE4E4\uE4E5\uE4E6\uE4E7\uE4E8\uE4E9\uE4EA\uE4EB\uE4EC\uE4ED\uE4EE\uE4EF\uE4F0\uE4F1\uE4F2\uE4F3\uE4F4\uE4F5\uE4F6\uE4F7\uE4F8\uE4F9\uE4FA\uE4FB\uE4FC\uE4FD\uE4FE\uE4FF\uE500\uE501\uE502\uE503\uE504\uE505\uE506\uE507\uE508\uE509\uE50A\uE50B\uE50C\uE50D\uE50E\uE50F\uE510\uE511\uE512\uE513\uE514\uE515\uE516\uE517\uE518\uE519\uE51A\uE51B\uE51C\uE51D\uE51E\uE51F\uE520\uE521\uE522\uE523\uE524\uE525\uE526\uE527\uE528\uE529\uE52A\uE52B\uE52C\uE52D\uE52E\uE52F\uE530\uE531\uE532\uE533\uE534\uE535\uE536\uE537\uE538\uE539\uE53A\uE53B\uE53C\uE53D\uE53E\uE53F\uE540\uE541\uE542\uE543\uE544\uE545\uE546\uE547\uE548\uE549\uE54A\uE54B\uE54C\uE54D\uE54E\uE54F\uE550\uE551\uE552\uE553\uE554\uE555\uE556\uE557\uE558\uE559\uE55A\uE55B\uE55C\uE55D\uE55E\uE55F\uE560\uE561\uE562\uE563\uE564\uE565\uE566\uE567\uE568\uE569\uE56A\uE56B\uE56C\uE56D\uE56E\uE56F\uE570\uE571\uE572\uE573\uE574\uE575\uE576\uE577\uE578\uE579\uE57A\uE57B\uE57C\uE57D\uE57E\uE57F\uE580\uE581\uE582\uE583\uE584\uE585\uE586\uE587\uE588\uE589\uE58A\uE58B\uE58C\uE58D\uE58E\uE58F\uE590\uE591\uE592\uE593\uE594\uE595\uE596\uE597\uE598\uE599\uE59A\uE59B\uE59C\uE59D\uE59E\uE59F\uE5A0\uE5A1\uE5A2\uE5A3\uE5A4\uE5A5\uE5A6\uE5A7\uE5A8\uE5A9\uE5AA\uE5AB\uE5AC\uE5AD\uE5AE\uE5AF\uE5B0\uE5B1\uE5B2\uE5B3\uE5B4\uE5B5\uE5B6\uE5B7\uE5B8\uE5B9\uE5BA\uE5BB\uE5BC\uE5BD\uE5BE\uE5BF\uE5C0\uE5C1\uE5C2\uE5C3\uE5C4\uE5C5\uE5C6\uE5C7\uE5C8\uE5C9\uE5CA\uE5CB\uE5CC\uE5CD\uE5CE\uE5CF\uE5D0\uE5D1\uE5D2\uE5D3\uE5D4\uE5D5\uE5D6\uE5D7\uE5D8\uE5D9\uE5DA\uE5DB\uE5DC\uE5DD\uE5DE\uE5DF\uE5E0\uE5E1\uE5E2\uE5E3\uE5E4\uE5E5\uE5E6\uE5E7\uE5E8\uE5E9\uE5EA\uE5EB\uE5EC\uE5ED\uE5EE\uE5EF\uE5F0\uE5F1\uE5F2\uE5F3\uE5F4\uE5F5\uE5F6\uE5F7\uE5F8\uE5F9\uE5FA\uE5FB\uE5FC\uE5FD\uE5FE\uE5FF\uE600\uE601\uE602\uE603\uE604\uE605\uE606\uE607\uE608\uE609\uE60A\uE60B\uE60C\uE60D\uE60E\uE60F\uE610\uE611\uE612\uE613\uE614\uE615\uE616\uE617\uE618\uE619\uE61A\uE61B\uE61C\uE61D\uE61E\uE61F\uE620\uE621\uE622\uE623\uE624\uE625\uE626\uE627\uE628\uE629\uE62A\uE62B\uE62C\uE62D\uE62E\uE62F\uE630\uE631\uE632\uE633\uE634\uE635\uE636\uE637\uE638\uE639\uE63A\uE63B\uE63C\uE63D\uE63E\uE63F\uE640\uE641\uE642\uE643\uE644\uE645\uE646\uE647\uE648\uE649\uE64A\uE64B\uE64C\uE64D\uE64E\uE64F\uE650\uE651\uE652\uE653\uE654\uE655\uE656\uE657\uE658\uE659\uE65A\uE65B\uE65C\uE65D\uE65E\uE65F\uE660\uE661\uE662\uE663\uE664\uE665\uE666\uE667\uE668\uE669\uE66A\uE66B\uE66C\uE66D\uE66E\uE66F\uE670\uE671\uE672\uE673\uE674\uE675\uE676\uE677\uE678\uE679\uE67A\uE67B\uE67C\uE67D\uE67E\uE67F\uE680\uE681\uE682\uE683\uE684\uE685\uE686\uE687\uE688\uE689\uE68A\uE68B\uE68C\uE68D\uE68E\uE68F\uE690\uE691\uE692\uE693\uE694\uE695\uE696\uE697\uE698\uE699\uE69A\uE69B\uE69C\uE69D\uE69E\uE69F\uE6A0\uE6A1\uE6A2\uE6A3\uE6A4\uE6A5\uE6A6\uE6A7\uE6A8\uE6A9\uE6AA\uE6AB\uE6AC\uE6AD\uE6AE\uE6AF\uE6B0\uE6B1\uE6B2\uE6B3\uE6B4\uE6B5\uE6B6\uE6B7\uE6B8\uE6B9\uE6BA\uE6BB\uE6BC\uE6BD\uE6BE\uE6BF\uE6C0\uE6C1\uE6C2\uE6C3\uE6C4\uE6C5\uE6C6\uE6C7\uE6C8\uE6C9\uE6CA\uE6CB\uE6CC\uE6CD\uE6CE\uE6CF\uE6D0\uE6D1\uE6D2\uE6D3\uE6D4\uE6D5\uE6D6\uE6D7\uE6D8\uE6D9\uE6DA\uE6DB\uE6DC\uE6DD\uE6DE\uE6DF\uE6E0\uE6E1\uE6E2\uE6E3\uE6E4\uE6E5\uE6E6\uE6E7\uE6E8\uE6E9\uE6EA\uE6EB\uE6EC\uE6ED\uE6EE\uE6EF\uE6F0\uE6F1\uE6F2\uE6F3\uE6F4\uE6F5\uE6F6\uE6F7\uE6F8\uE6F9\uE6FA\uE6FB\uE6FC\uE6FD\uE6FE\uE6FF\uE700\uE701\uE702\uE703\uE704\uE705\uE706\uE707\uE708\uE709\uE70A\uE70B\uE70C\uE70D\uE70E\uE70F\uE710\uE711\uE712\uE713\uE714\uE715\uE716\uE717\uE718\uE719\uE71A\uE71B\uE71C\uE71D\uE71E\uE71F\uE720\uE721\uE722\uE723\uE724\uE725\uE726\uE727\uE728\uE729\uE72A\uE72B\uE72C\uE72D\uE72E\uE72F\uE730\uE731\uE732\uE733\uE734\uE735\uE736\uE737\uE738\uE739\uE73A\uE73B\uE73C\uE73D\uE73E\uE73F\uE740\uE741\uE742\uE743\uE744\uE745\uE746\uE747\uE748\uE749\uE74A\uE74B\uE74C\uE74D\uE74E\uE74F\uE750\uE751\uE752\uE753\uE754\uE755\uE756\uE757\u2170\u2171\u2172\u2173\u2174\u2175\u2176\u2177\u2178\u2179\u2160\u2161\u2162\u2163\u2164\u2165\u2166\u2167\u2168\u2169\uFFE2\uFFE4\uFF07\uFF02\u3231\u2116\u2121\u2235\u7E8A\u891C\u9348\u9288\u84DC\u4FC9\u70BB\u6631\u68C8\u92F9\u66FB\u5F45\u4E28\u4EE1\u4EFC\u4F00\u4F03\u4F39\u4F56\u4F92\u4F8A\u4F9A\u4F94\u4FCD\u5040\u5022\u4FFF\u501E\u5046\u5070\u5042\u5094\u50F4\u50D8\u514A\u5164\u519D\u51BE\u51EC\u5215\u529C\u52A6\u52C0\u52DB\u5300\u5307\u5324\u5372\u5393\u53B2\u53DD\uFA0E\u549C\u548A\u54A9\u54FF\u5586\u5759\u5765\u57AC\u57C8\u57C7\uFA0F\uFA10\u589E\u58B2\u590B\u5953\u595B\u595D\u5963\u59A4\u59BA\u5B56\u5BC0\u752F\u5BD8\u5BEC\u5C1E\u5CA6\u5CBA\u5CF5\u5D27\u5D53\uFA11\u5D42\u5D6D\u5DB8\u5DB9\u5DD0\u5F21\u5F34\u5F67\u5FB7\u5FDE\u605D\u6085\u608A\u60DE\u60D5\u6120\u60F2\u6111\u6137\u6130\u6198\u6213\u62A6\u63F5\u6460\u649D\u64CE\u654E\u6600\u6615\u663B\u6609\u662E\u661E\u6624\u6665\u6657\u6659\uFA12\u6673\u6699\u66A0\u66B2\u66BF\u66FA\u670E\uF929\u6766\u67BB\u6852\u67C0\u6801\u6844\u68CF\uFA13\u6968\uFA14\u6998\u69E2\u6A30\u6A6B\u6A46\u6A73\u6A7E\u6AE2\u6AE4\u6BD6\u6C3F\u6C5C\u6C86\u6C6F\u6CDA\u6D04\u6D87\u6D6F\u6D96\u6DAC\u6DCF\u6DF8\u6DF2\u6DFC\u6E39\u6E5C\u6E27\u6E3C\u6EBF\u6F88\u6FB5\u6FF5\u7005\u7007\u7028\u7085\u70AB\u710F\u7104\u715C\u7146\u7147\uFA15\u71C1\u71FE\u72B1\u72BE\u7324\uFA16\u7377\u73BD\u73C9\u73D6\u73E3\u73D2\u7407\u73F5\u7426\u742A\u7429\u742E\u7462\u7489\u749F\u7501\u756F\u7682\u769C\u769E\u769B\u76A6\uFA17\u7746\u52AF\u7821\u784E\u7864\u787A\u7930\uFA18\uFA19\uFA1A\u7994\uFA1B\u799B\u7AD1\u7AE7\uFA1C\u7AEB\u7B9E\uFA1D\u7D48\u7D5C\u7DB7\u7DA0\u7DD6\u7E52\u7F47\u7FA1\uFA1E\u8301\u8362\u837F\u83C7\u83F6\u8448\u84B4\u8553\u8559\u856B\uFA1F\u85B0\uFA20\uFA21\u8807\u88F5\u8A12\u8A37\u8A79\u8AA7\u8ABE\u8ADF\uFA22\u8AF6\u8B53\u8B7F\u8CF0\u8CF4\u8D12\u8D76\uFA23\u8ECF\uFA24\uFA25\u9067\u90DE\uFA26\u9115\u9127\u91DA\u91D7\u91DE\u91ED\u91EE\u91E4\u91E5\u9206\u9210\u920A\u923A\u9240\u923C\u924E\u9259\u9251\u9239\u9267\u92A7\u9277\u9278\u92E7\u92D7\u92D9\u92D0\uFA27\u92D5\u92E0\u92D3\u9325\u9321\u92FB\uFA28\u931E\u92FF\u931D\u9302\u9370\u9357\u93A4\u93C6\u93DE\u93F8\u9431\u9445\u9448\u9592\uF9DC\uFA29\u969D\u96AF\u9733\u973B\u9743\u974D\u974F\u9751\u9755\u9857\u9865\uFA2A\uFA2B\u9927\uFA2C\u999E\u9A4E\u9AD9\u9ADC\u9B75\u9B72\u9B8F\u9BB1\u9BBB\u9C00\u9D70\u9D6B\uFA2D\u9E19\u9ED1\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00', imul(row, 188) + column | 0));
    var tmp_1;
    if (!(this_0.a1_1 === _Char___init__impl__6a9atx(0))) {
      tmp_1 = this_0;
    } else {
      tmp_1 = null;
    }
    var tmp_2 = tmp_1;
    return tmp_2 == null ? null : tmp_2.a1_1;
  };
  var S2JapaneseText_instance;
  function S2JapaneseText_getInstance() {
    if (S2JapaneseText_instance == null)
      new S2JapaneseText();
    return S2JapaneseText_instance;
  }
  function sam$kotlin_Comparator$0_3(function_0) {
    this.bj_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_3).q8 = function (a, b) {
    return this.bj_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).compare = function (a, b) {
    return this.q8(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_3).g2 = function () {
    return this.bj_1;
  };
  protoOf(sam$kotlin_Comparator$0_3).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_3).hashCode = function () {
    return hashCode(this.g2());
  };
  function Pc1401BasicTokenizer$KEYWORDS$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.g9_1.length;
    var tmp$ret$2 = a.g9_1.length;
    return compareValues(tmp, tmp$ret$2);
  }
  function Pc1401BasicTokenizer() {
    Pc1401BasicTokenizer_instance = this;
    this.cj_1 = BasicSymbolEncoding_getInstance().cg_1;
    var tmp = this;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$_0();
    var groups = listOf_0([to(129, 'REC POL ROT DEC HEX TEN RCP SQU CUR HSN HCS HTN AHS AHC AHT FAC'), to(145, 'LN LOG EXP SQR SIN COS TAN INT ABS SGN DEG DMS ASN ACS ATN'), to(160, 'RND AND OR NOT ASC VAL LEN PEEK CHR$ STR$ MID$ LEFT$ RIGHT$ INKEY$ PI MEM'), to(176, 'RUN NEW CONT PASS LIST LLIST CSAVE CLOAD _ _ _ _ _ _ _ _'), to(192, 'RANDOM DEGREE RADIAN GRAD BEEP WAIT GOTO TRON TROFF CLEAR USING DIM CALL POKE _ _'), to(208, 'TO STEP THEN ON IF FOR LET REM END NEXT STOP READ DATA PAUSE PRINT INPUT'), to(224, 'GOSUB AREAD LPRINT RETURN RESTORE _ _ _ _ _ _ _ _ _ _ _')]);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = groups.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var base = element.i9();
      var words = element.j9();
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s_0 = split(words, charArrayOf([_Char___init__impl__6a9atx(32)])).j();
      while (_iterator__ex2g4s_0.k()) {
        var item = _iterator__ex2g4s_0.l();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var index_0 = checkIndexOverflow(_unary__edvuaz);
        if (!(item === '_')) {
          this_0.i(to(item, base + index_0 | 0));
        }
      }
    }
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_1 = this_0.b4();
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_0 = Pc1401BasicTokenizer$KEYWORDS$lambda;
    var tmp$ret$9 = new sam$kotlin_Comparator$0_3(tmp_0);
    tmp.dj_1 = sortedWith(this_1, tmp$ret$9);
  }
  protoOf(Pc1401BasicTokenizer).bh = function (document) {
    return Pc1350BasicTokenizer_getInstance().th(document, this.dj_1, false, this.cj_1);
  };
  protoOf(Pc1401BasicTokenizer).gg = function (bytes) {
    var tmp = Pc1350BasicTokenizer_getInstance();
    // Inline function 'kotlin.collections.associate' call
    var this_0 = this.dj_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var name = element.i9();
      var code = element.j9();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(code, name);
      destination.u3(pair.g9_1, pair.h9_1);
    }
    return tmp.uh(bytes, destination, false, BasicSymbolEncoding_getInstance().oh(BasicSymbolEncoding_getInstance().cg_1));
  };
  var Pc1401BasicTokenizer_instance;
  function Pc1401BasicTokenizer_getInstance() {
    if (Pc1401BasicTokenizer_instance == null)
      new Pc1401BasicTokenizer();
    return Pc1401BasicTokenizer_instance;
  }
  function Pc1401RomDefinition() {
    Pc1401RomDefinition_instance = this;
    this.ee_1 = new MachineId('pc-1401');
    this.fe_1 = new RomComponentId('internal');
    this.ge_1 = new RomComponentId('external');
    this.he_1 = 8192;
    this.ie_1 = 32768;
    this.je_1 = 65536;
  }
  var Pc1401RomDefinition_instance;
  function Pc1401RomDefinition_getInstance() {
    if (Pc1401RomDefinition_instance == null)
      new Pc1401RomDefinition();
    return Pc1401RomDefinition_instance;
  }
  function Pc1470BasicCodec() {
    Pc1470BasicCodec_instance = this;
    this.ej_1 = mapOf([to(16, 'RUN'), to(17, 'NEW'), to(18, 'CONT'), to(19, 'PASS'), to(20, 'LIST'), to(21, 'LLIST'), to(22, 'CLOAD'), to(23, 'MERGE'), to(24, 'LOAD'), to(25, 'RENUM'), to(26, 'AUTO'), to(27, 'DELETE'), to(28, 'FILES'), to(29, 'INIT'), to(30, 'CONVERT'), to(32, 'CSAVE'), to(33, 'OPEN'), to(34, 'CLOSE'), to(35, 'SAVE'), to(36, 'CONSOLE'), to(37, 'RANDOM'), to(38, 'DEGREE'), to(39, 'RADIAN'), to(40, 'GRAD'), to(41, 'BEEP'), to(42, 'WAIT'), to(43, 'GOTO'), to(44, 'TRON'), to(45, 'TROFF'), to(46, 'CLEAR'), to(47, 'USING'), to(48, 'DIM'), to(49, 'CALL'), to(50, 'POKE'), to(51, 'GPRINT'), to(54, 'BASIC'), to(55, 'TEXT'), to(58, 'ERASE'), to(59, 'LFILES'), to(60, 'KILL'), to(61, 'COPY'), to(62, 'NAME'), to(63, 'SET'), to(64, 'LTEXT'), to(65, 'GRAPH'), to(66, 'LF'), to(67, 'CSIZE'), to(68, 'COLOR'), to(70, 'DEFDBL'), to(71, 'DEFSNG'), to(80, 'CLS'), to(81, 'CURSOR'), to(82, 'TO'), to(83, 'STEP'), to(84, 'THEN'), to(85, 'ON'), to(86, 'IF'), to(87, 'FOR'), to(88, 'LET'), to(89, 'REM'), to(90, 'END'), to(91, 'NEXT'), to(92, 'STOP'), to(93, 'READ'), to(94, 'DATA'), to(95, 'PAUSE'), to(96, 'PRINT'), to(97, 'INPUT'), to(98, 'GOSUB'), to(99, 'AREAD'), to(100, 'LPRINT'), to(101, 'RETURN'), to(102, 'RESTORE'), to(103, 'CHAIN'), to(106, 'LLINE'), to(107, 'RLINE'), to(108, 'GLCURSOR'), to(109, 'SORGN'), to(110, 'CROTATE'), to(111, 'CIRCLE'), to(112, 'PAINT'), to(113, 'OUTPUT'), to(114, 'APPEND'), to(115, 'AS'), to(116, 'ARUN'), to(117, 'AUTOGOTO'), to(120, 'ERROR'), to(128, 'MDF'), to(129, 'REC'), to(130, 'POL'), to(131, 'ROT'), to(132, 'DECI'), to(133, 'HEX'), to(134, 'TEN'), to(135, 'RCP'), to(136, 'SQU'), to(137, 'CUR'), to(138, 'HSN'), to(139, 'HCS'), to(140, 'HTN'), to(141, 'AHS'), to(142, 'AHC'), to(143, 'AHT'), to(144, 'FACT'), to(145, 'LN'), to(146, 'LOG'), to(147, 'EXP'), to(148, 'SQR'), to(149, 'SIN'), to(150, 'COS'), to(151, 'TAN'), to(152, 'INT'), to(153, 'ABS'), to(154, 'SGN'), to(155, 'DEG'), to(156, 'DMS'), to(157, 'ASN'), to(158, 'ACS'), to(159, 'ATN'), to(160, 'RND'), to(161, 'AND'), to(162, 'OR'), to(163, 'NOT'), to(164, 'PEEK'), to(165, 'XOR'), to(174, 'PI'), to(175, 'MEM'), to(176, 'EOF'), to(177, 'DSKF'), to(178, 'LOF'), to(179, 'LOC'), to(182, 'NCR'), to(183, 'NRR'), to(192, 'ERN'), to(193, 'ERL'), to(208, 'ASC'), to(209, 'VAL'), to(210, 'LEN'), to(232, 'OPEN$'), to(233, 'INKEY$'), to(234, 'MID$'), to(235, 'LEFT$'), to(236, 'RIGHT$'), to(240, 'CHR$'), to(241, 'STR$'), to(242, 'HEX$')]);
  }
  protoOf(Pc1470BasicCodec).bh = function (document) {
    return Pc1360BasicCodec_getInstance().ni(document, this.ej_1);
  };
  protoOf(Pc1470BasicCodec).gg = function (bytes) {
    return Pc1360BasicCodec_getInstance().pi(bytes, this.ej_1);
  };
  var Pc1470BasicCodec_instance;
  function Pc1470BasicCodec_getInstance() {
    if (Pc1470BasicCodec_instance == null)
      new Pc1470BasicCodec();
    return Pc1470BasicCodec_instance;
  }
  function sam$kotlin_Comparator$0_4(function_0) {
    this.fj_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_4).q8 = function (a, b) {
    return this.fj_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_4).compare = function (a, b) {
    return this.q8(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_4).g2 = function () {
    return this.fj_1;
  };
  protoOf(sam$kotlin_Comparator$0_4).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.g2(), other.g2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0_4).hashCode = function () {
    return hashCode(this.g2());
  };
  function Pc14xxBasicTokenizer$KEYWORDS$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.g9_1.length;
    var tmp$ret$2 = a.g9_1.length;
    return compareValues(tmp, tmp$ret$2);
  }
  function Pc14xxBasicTokenizer() {
    Pc14xxBasicTokenizer_instance = this;
    this.gj_1 = BasicSymbolEncoding_getInstance().dg_1;
    var tmp = this;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$_0();
    var groups = listOf_0([to(129, 'REC POL ROT DECI HEX TEN RCP SQU CUR HSN HCS HTN AHS AHC AHT FACT'), to(145, 'LN LOG EXP SQR SIN COS TAN INT ABS SGN DEG DMS ASN ACS ATN'), to(160, 'RND AND OR NOT ASC VAL LEN PEEK CHR$ STR$ MID$ LEFT$ RIGHT$ INKEY$ PI MEM'), to(176, 'RUN NEW CONT PASS LIST LLIST CSAVE CLOAD MARGE _ _ OPEN CLOSE SAVE LOAD CONSOLE'), to(192, 'RANDOM DEGREE RADIAN GRAD BEEP WAIT GOTO TRON TROFF CLEAR USING DIM CALL POKE _ _'), to(208, 'TO STEP THEN ON IF FOR LET REM END NEXT STOP READ DATA PAUSE PRINT INPUT'), to(224, 'GOSUB AREAD LPRINT RETURN RESTORE CHAIN _ _ _ _ _ _ BASIC TEXT OPEN$ _')]);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = groups.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var base = element.i9();
      var words = element.j9();
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index = 0;
      var _iterator__ex2g4s_0 = split(words, charArrayOf([_Char___init__impl__6a9atx(32)])).j();
      while (_iterator__ex2g4s_0.k()) {
        var item = _iterator__ex2g4s_0.l();
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        var index_0 = checkIndexOverflow(_unary__edvuaz);
        if (!(item === '_')) {
          this_0.i(to(item, base + index_0 | 0));
        }
      }
    }
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_1 = this_0.b4();
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_0 = Pc14xxBasicTokenizer$KEYWORDS$lambda;
    var tmp$ret$9 = new sam$kotlin_Comparator$0_4(tmp_0);
    tmp.hj_1 = sortedWith(this_1, tmp$ret$9);
  }
  protoOf(Pc14xxBasicTokenizer).bh = function (document) {
    return Pc1350BasicTokenizer_getInstance().th(document, this.hj_1, true, this.gj_1);
  };
  protoOf(Pc14xxBasicTokenizer).gg = function (bytes) {
    var tmp = Pc1350BasicTokenizer_getInstance();
    // Inline function 'kotlin.collections.associate' call
    var this_0 = this.hj_1;
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var name = element.i9();
      var code = element.j9();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(code, name);
      destination.u3(pair.g9_1, pair.h9_1);
    }
    return tmp.uh(bytes, destination, true, BasicSymbolEncoding_getInstance().oh(BasicSymbolEncoding_getInstance().dg_1));
  };
  var Pc14xxBasicTokenizer_instance;
  function Pc14xxBasicTokenizer_getInstance() {
    if (Pc14xxBasicTokenizer_instance == null)
      new Pc14xxBasicTokenizer();
    return Pc14xxBasicTokenizer_instance;
  }
  var static_init_called_7;
  function static_init_7() {
    if (static_init_called_7)
      return Unit_instance;
    static_init_called_7 = true;
    Pc14xxModel_PC_1450_instance = new Pc14xxModel('PC_1450', 0, new MachineId('pc-1450'), 0, 16, 1, 32256, 8240, 24321, 23600);
    Pc14xxModel_PC_1460_instance = new Pc14xxModel('PC_1460', 1, new MachineId('pc-1460'), 4, 24, 1, 15872, 32816, 65281, 65281);
    Pc14xxModel_PC_1470U_instance = new Pc14xxModel('PC_1470U', 2, new MachineId('pc-1470u'), 8, 24, 2, 15872, 32816, 65495, 65495);
    if (Companion_instance_2 == null) {
      Companion_instance;
      new Companion_0();
    }
  }
  var Pc14xxModel_PC_1450_instance;
  var Pc14xxModel_PC_1460_instance;
  var Pc14xxModel_PC_1470U_instance;
  function Companion_0() {
  }
  var Companion_instance_2;
  function Pc14xxModel(name, ordinal, machineId, bankCount, characterColumns, characterRows, keyboardSelector, basicStart, basicPointer, basicLimit) {
    Enum.call(this, name, ordinal);
    this.ve_1 = machineId;
    this.we_1 = bankCount;
    this.xe_1 = characterColumns;
    this.ye_1 = characterRows;
    this.ze_1 = keyboardSelector;
    this.af_1 = basicStart;
    this.bf_1 = basicPointer;
    this.cf_1 = basicLimit;
  }
  function Pc14xxModel_PC_1450_getInstance() {
    static_init_7();
    return Pc14xxModel_PC_1450_instance;
  }
  function Pc14xxModel_PC_1460_getInstance() {
    static_init_7();
    return Pc14xxModel_PC_1460_instance;
  }
  function Pc14xxModel_PC_1470U_getInstance() {
    static_init_7();
    return Pc14xxModel_PC_1470U_instance;
  }
  function get_ID_PATTERN() {
    _init_properties_RomSet_kt__2lut3m();
    return ID_PATTERN;
  }
  var ID_PATTERN;
  function MachineId(value) {
    this.ld_1 = value;
    var tmp0 = this.ld_1;
    // Inline function 'kotlin.text.matches' call
    // Inline function 'kotlin.require' call
    if (!get_ID_PATTERN().x7(tmp0)) {
      var message = 'Invalid machine ID: ' + this.ld_1;
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(MachineId).toString = function () {
    return 'MachineId(value=' + this.ld_1 + ')';
  };
  protoOf(MachineId).hashCode = function () {
    return getStringHashCode(this.ld_1);
  };
  protoOf(MachineId).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MachineId))
      return false;
    if (!(this.ld_1 === other.ld_1))
      return false;
    return true;
  };
  function RomComponentId(value) {
    this.ij_1 = value;
    var tmp0 = this.ij_1;
    // Inline function 'kotlin.text.matches' call
    // Inline function 'kotlin.require' call
    if (!get_ID_PATTERN().x7(tmp0)) {
      var message = 'Invalid ROM component ID: ' + this.ij_1;
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(RomComponentId).toString = function () {
    return 'RomComponentId(value=' + this.ij_1 + ')';
  };
  protoOf(RomComponentId).hashCode = function () {
    return getStringHashCode(this.ij_1);
  };
  protoOf(RomComponentId).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof RomComponentId))
      return false;
    if (!(this.ij_1 === other.ij_1))
      return false;
    return true;
  };
  var properties_initialized_RomSet_kt_n2t92s;
  function _init_properties_RomSet_kt__2lut3m() {
    if (!properties_initialized_RomSet_kt_n2t92s) {
      properties_initialized_RomSet_kt_n2t92s = true;
      ID_PATTERN = Regex_init_$Create$('[a-z0-9][a-z0-9._-]*');
    }
  }
  function BasicDialectId(value) {
    this.jj_1 = value;
    // Inline function 'kotlin.text.isNotBlank' call
    var this_0 = this.jj_1;
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_0)) {
      var message = 'BASIC dialect ID must not be blank';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(BasicDialectId).toString = function () {
    return 'BasicDialectId(value=' + this.jj_1 + ')';
  };
  protoOf(BasicDialectId).hashCode = function () {
    return getStringHashCode(this.jj_1);
  };
  protoOf(BasicDialectId).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof BasicDialectId))
      return false;
    if (!(this.jj_1 === other.jj_1))
      return false;
    return true;
  };
  function BasicProgramFormat(startMarker, endMarker, lineTerminator, maximumLineNumber, lineNumberEncoding) {
    this.ff_1 = startMarker;
    this.gf_1 = endMarker;
    this.hf_1 = lineTerminator;
    this.if_1 = maximumLineNumber;
    this.jf_1 = lineNumberEncoding;
    var containsArg = this.ff_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg ? containsArg <= 255 : false)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var containsArg_0 = this.gf_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg_0 ? containsArg_0 <= 255 : false)) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var containsArg_1 = this.hf_1;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg_1 ? containsArg_1 <= 255 : false)) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.if_1 > 0)) {
      var message_2 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_2));
    }
  }
  protoOf(BasicProgramFormat).toString = function () {
    return 'BasicProgramFormat(startMarker=' + this.ff_1 + ', endMarker=' + this.gf_1 + ', lineTerminator=' + this.hf_1 + ', maximumLineNumber=' + this.if_1 + ', lineNumberEncoding=' + this.jf_1.toString() + ')';
  };
  protoOf(BasicProgramFormat).hashCode = function () {
    var result = this.ff_1;
    result = imul(result, 31) + this.gf_1 | 0;
    result = imul(result, 31) + this.hf_1 | 0;
    result = imul(result, 31) + this.if_1 | 0;
    result = imul(result, 31) + this.jf_1.hashCode() | 0;
    return result;
  };
  protoOf(BasicProgramFormat).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof BasicProgramFormat))
      return false;
    if (!(this.ff_1 === other.ff_1))
      return false;
    if (!(this.gf_1 === other.gf_1))
      return false;
    if (!(this.hf_1 === other.hf_1))
      return false;
    if (!(this.if_1 === other.if_1))
      return false;
    if (!this.jf_1.equals(other.jf_1))
      return false;
    return true;
  };
  var static_init_called_8;
  function static_init_8() {
    if (static_init_called_8)
      return Unit_instance;
    static_init_called_8 = true;
    BasicLineNumberEncoding_OLD_PACKED_DECIMAL_3_DIGIT_instance = new BasicLineNumberEncoding('OLD_PACKED_DECIMAL_3_DIGIT', 0);
  }
  var BasicLineNumberEncoding_OLD_PACKED_DECIMAL_3_DIGIT_instance;
  function BasicLineNumberEncoding(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Character(value) {
    this.jg_1 = value;
  }
  protoOf(Character).toString = function () {
    return 'Character(value=' + toString_1(this.jg_1) + ')';
  };
  protoOf(Character).hashCode = function () {
    return Char__hashCode_impl_otmys(this.jg_1);
  };
  protoOf(Character).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Character))
      return false;
    if (!(this.jg_1 === other.jg_1))
      return false;
    return true;
  };
  function Special(symbol) {
    this.ig_1 = symbol;
  }
  protoOf(Special).toString = function () {
    return 'Special(symbol=' + this.ig_1.toString() + ')';
  };
  protoOf(Special).hashCode = function () {
    return this.ig_1.hashCode();
  };
  protoOf(Special).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Special))
      return false;
    if (!this.ig_1.equals(other.ig_1))
      return false;
    return true;
  };
  function Keyword(text) {
    this.kg_1 = text;
  }
  protoOf(Keyword).toString = function () {
    return 'Keyword(text=' + this.kg_1 + ')';
  };
  protoOf(Keyword).hashCode = function () {
    return getStringHashCode(this.kg_1);
  };
  protoOf(Keyword).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Keyword))
      return false;
    if (!(this.kg_1 === other.kg_1))
      return false;
    return true;
  };
  function BasicDialect(id, programFormat, codeMeanings, canonicalCharacterCodes, canonicalSpecialCodes) {
    this.kf_1 = id;
    this.lf_1 = programFormat;
    this.mf_1 = toMap(codeMeanings);
    this.nf_1 = toMap(canonicalCharacterCodes);
    this.of_1 = toMap(canonicalSpecialCodes);
    var tmp = this;
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = this.mf_1.v1();
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.collections.component1' call
      var code = element.o1();
      // Inline function 'kotlin.collections.component2' call
      var meaning = element.p1();
      var tmp0_safe_receiver = meaning instanceof Keyword ? meaning : null;
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.text.uppercase' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$9 = tmp0_safe_receiver.kg_1.toUpperCase();
        tmp_0 = to(tmp$ret$9, code);
      }
      var tmp0_safe_receiver_0 = tmp_0;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.i(tmp0_safe_receiver_0);
      }
    }
    tmp.pf_1 = toMap_0(destination);
    var tmp0_0 = this.mf_1.t1();
    var tmp$ret$13;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp_1;
      if (isInterface(tmp0_0, Collection)) {
        tmp_1 = tmp0_0.p();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$13 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0_0.j();
      while (_iterator__ex2g4s_0.k()) {
        var element_0 = _iterator__ex2g4s_0.l();
        if (!(0 <= element_0 ? element_0 <= 255 : false)) {
          tmp$ret$13 = false;
          break $l$block_0;
        }
      }
      tmp$ret$13 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$13) {
      var message = 'BASIC codes must fit in one byte';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp0_1 = this.nf_1.u1();
    var tmp$ret$17;
    $l$block_2: {
      // Inline function 'kotlin.collections.all' call
      var tmp_2;
      if (isInterface(tmp0_1, Collection)) {
        tmp_2 = tmp0_1.p();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$17 = true;
        break $l$block_2;
      }
      var _iterator__ex2g4s_1 = tmp0_1.j();
      while (_iterator__ex2g4s_1.k()) {
        var element_1 = _iterator__ex2g4s_1.l();
        if (!(0 <= element_1 ? element_1 <= 255 : false)) {
          tmp$ret$17 = false;
          break $l$block_2;
        }
      }
      tmp$ret$17 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$17) {
      var message_0 = 'Character codes must fit in one byte';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_2 = this.nf_1.v1().j();
    while (_iterator__ex2g4s_2.k()) {
      var element_2 = _iterator__ex2g4s_2.l();
      // Inline function 'kotlin.collections.component1' call
      var character = element_2.o1().a1_1;
      // Inline function 'kotlin.collections.component2' call
      var code_0 = element_2.p1();
      // Inline function 'kotlin.require' call
      if (!equals(this.mf_1.s1(code_0), new Character(character))) {
        var message_1 = 'Canonical character code must reference the same decoded character';
        throw IllegalArgumentException_init_$Create$(toString(message_1));
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_3 = this.of_1.v1().j();
    while (_iterator__ex2g4s_3.k()) {
      var element_3 = _iterator__ex2g4s_3.l();
      // Inline function 'kotlin.collections.component1' call
      var symbol = element_3.o1();
      // Inline function 'kotlin.collections.component2' call
      var code_1 = element_3.p1();
      // Inline function 'kotlin.require' call
      if (!equals(this.mf_1.s1(code_1), new Special(symbol))) {
        var message_2 = 'Canonical special code must reference the same decoded symbol';
        throw IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
  }
  protoOf(BasicDialect).hg = function (code) {
    return this.mf_1.s1(code);
  };
  protoOf(BasicDialect).ah = function (character) {
    return this.nf_1.s1(new Char(uppercaseChar(character)));
  };
  protoOf(BasicDialect).yg = function (symbol) {
    return this.of_1.s1(symbol);
  };
  function BasicLineNumberEncoding_OLD_PACKED_DECIMAL_3_DIGIT_getInstance() {
    static_init_8();
    return BasicLineNumberEncoding_OLD_PACKED_DECIMAL_3_DIGIT_instance;
  }
  function withoutDescriptionHeader($this, text) {
    var inHeader = {_v: true};
    var tmp = split(replace_0(replace(removePrefix(text, '\uFEFF'), '\r\n', '\n'), _Char___init__impl__6a9atx(13), _Char___init__impl__6a9atx(10)), charArrayOf([_Char___init__impl__6a9atx(10)]));
    return joinToString(tmp, '\n', VOID, VOID, VOID, VOID, BasicProgramCodec$withoutDescriptionHeader$lambda(inHeader));
  }
  function decodeUtf8($this, bytes) {
    // Inline function 'kotlin.runCatching' call
    var tmp;
    try {
      // Inline function 'kotlin.Companion.success' call
      var value = decodeToString(bytes, VOID, VOID, true);
      tmp = _Result___init__impl__xyqfz8(value);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Companion.failure' call
        tmp_0 = _Result___init__impl__xyqfz8(createFailure(e));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    // Inline function 'kotlin.Result.getOrNull' call
    var this_0 = tmp;
    return _Result___get_isFailure__impl__jpiriv(this_0) ? null : _Result___get_value__impl__bjfvqg(this_0);
  }
  function BasicProgramCodec$withoutDescriptionHeader$lambda($inHeader) {
    return function (line) {
      var tmp;
      var tmp_0;
      if ($inHeader._v) {
        // Inline function 'kotlin.text.trimStart' call
        var tmp$ret$0 = toString(trimStart(isCharSequence(line) ? line : THROW_CCE()));
        tmp_0 = startsWith(tmp$ret$0, _Char___init__impl__6a9atx(35));
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = '';
      } else {
        $inHeader._v = false;
        tmp = line;
      }
      return tmp;
    };
  }
  function BasicProgramCodec() {
  }
  protoOf(BasicProgramCodec).kj = function (bytes, machineId) {
    var tmp0_elvis_lhs = decodeUtf8(this, bytes);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return new Failure_8(InvalidUtf8_instance);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var text = tmp;
    if (MachineCatalog_getInstance().df(machineId) == null)
      return new Failure_8(new UnsupportedMachine(machineId));
    var parsed = BasicTextParser_getInstance().nj(withoutDescriptionHeader(this, text));
    var tmp_0;
    if (parsed instanceof Failure_11) {
      return new Failure_8(new Parse(parsed.pj_1));
    } else {
      if (parsed instanceof Success_11) {
        tmp_0 = parsed.oj_1;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var document = tmp_0;
    var tmp1_safe_receiver = MachineCatalog_getInstance().df(machineId);
    var tmp2_subject = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.bc_1;
    var tmp_1;
    switch (tmp2_subject == null ? -1 : tmp2_subject.x1_1) {
      case 1:
        var tmp_2;
        if (MachineCatalog_getInstance().ef(machineId).wb_1.equals(MachineFamily_PC_1401_getInstance())) {
          tmp_2 = Pc1401BasicTokenizer_getInstance().bh(document);
        } else if (setOf(['pc-1450', 'pc-1460']).m1(machineId.ld_1)) {
          tmp_2 = Pc14xxBasicTokenizer_getInstance().bh(document);
        } else if (MachineCatalog_getInstance().ef(machineId).wb_1.equals(MachineFamily_PC_1261_getInstance())) {
          tmp_2 = Pc1261BasicTokenizer_getInstance().bh(document);
        } else {
          tmp_2 = Pc1350BasicTokenizer_getInstance().bh(document);
        }

        var tokenizerResult = tmp_2;
        var tokenized = tokenizerResult;
        var tmp_3;
        if (tokenized instanceof Success_3) {
          tmp_3 = new Success_8(tokenized.vh_1);
        } else {
          if (tokenized instanceof Failure_3) {
            tmp_3 = new Failure_8(new S1Tokenize(tokenized.wh_1));
          } else {
            noWhenBranchMatchedException();
          }
        }

        tmp_1 = tmp_3;
        break;
      case 2:
        var tokenized_0 = machineId.ld_1 === 'pc-1470u' ? Pc1470BasicCodec_getInstance().bh(document) : Pc1360BasicCodec_getInstance().oi(document);
        var tmp_4;
        if (tokenized_0 instanceof Success_6) {
          tmp_4 = new Success_8(tokenized_0.si_1);
        } else {
          if (tokenized_0 instanceof Failure_6) {
            tmp_4 = new Failure_8(new S2Tokenize(tokenized_0.ti_1));
          } else {
            noWhenBranchMatchedException();
          }
        }

        tmp_1 = tmp_4;
        break;
      default:
        var tokenized_1 = Pc1245BasicTokenizer_instance.bh(document);
        var tmp_5;
        if (tokenized_1 instanceof Success_1) {
          tmp_5 = new Success_8(tokenized_1.eh_1);
        } else {
          if (tokenized_1 instanceof Failure_1) {
            tmp_5 = new Failure_8(new Tokenize(tokenized_1.fh_1));
          } else {
            noWhenBranchMatchedException();
          }
        }

        tmp_1 = tmp_5;
        break;
    }
    return tmp_1;
  };
  protoOf(BasicProgramCodec).qj = function (bytes) {
    var decoded = Pc1245BasicDetokenizer_getInstance().gg(bytes);
    var tmp;
    if (decoded instanceof Success) {
      tmp = new Success_9(encodeToByteArray(decoded.lg_1 + '\n'));
    } else {
      if (decoded instanceof Failure) {
        tmp = new Failure_9(decoded.mg_1);
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  };
  protoOf(BasicProgramCodec).rj = function (bytes, machineId) {
    var tmp;
    if (MachineCatalog_getInstance().df(machineId) == null) {
      tmp = new UnsupportedMachine_0(machineId);
    } else {
      if (MachineCatalog_getInstance().ef(machineId).wb_1.equals(MachineFamily_PC_1401_getInstance())) {
        var decoded = Pc1401BasicTokenizer_getInstance().gg(bytes);
        var tmp_0;
        if (decoded instanceof Success_4) {
          tmp_0 = new Success_9(encodeToByteArray(decoded.ai_1 + '\n'));
        } else {
          if (decoded instanceof Failure_4) {
            tmp_0 = new GenericFailure(decoded.bi_1.ci_1, decoded.bi_1.di_1);
          } else {
            noWhenBranchMatchedException();
          }
        }
        tmp = tmp_0;
      } else {
        if (setOf(['pc-1450', 'pc-1460']).m1(machineId.ld_1)) {
          var decoded_0 = Pc14xxBasicTokenizer_getInstance().gg(bytes);
          var tmp_1;
          if (decoded_0 instanceof Success_4) {
            tmp_1 = new Success_9(encodeToByteArray(decoded_0.ai_1 + '\n'));
          } else {
            if (decoded_0 instanceof Failure_4) {
              tmp_1 = new GenericFailure(decoded_0.bi_1.ci_1, decoded_0.bi_1.di_1);
            } else {
              noWhenBranchMatchedException();
            }
          }
          tmp = tmp_1;
        } else {
          if (MachineCatalog_getInstance().ef(machineId).wb_1.equals(MachineFamily_PC_1261_getInstance())) {
            var decoded_1 = Pc1261BasicTokenizer_getInstance().gg(bytes);
            var tmp_2;
            if (decoded_1 instanceof Success_4) {
              tmp_2 = new Success_9(encodeToByteArray(decoded_1.ai_1 + '\n'));
            } else {
              if (decoded_1 instanceof Failure_4) {
                tmp_2 = new GenericFailure(decoded_1.bi_1.ci_1, decoded_1.bi_1.di_1);
              } else {
                noWhenBranchMatchedException();
              }
            }
            tmp = tmp_2;
          } else {
            var tmp0_safe_receiver = MachineCatalog_getInstance().df(machineId);
            if (equals(tmp0_safe_receiver == null ? null : tmp0_safe_receiver.bc_1, MachineBasicDialect_S1_getInstance())) {
              var decoded_2 = Pc1350BasicTokenizer_getInstance().gg(bytes);
              var tmp_3;
              if (decoded_2 instanceof Success_4) {
                tmp_3 = new Success_9(encodeToByteArray(decoded_2.ai_1 + '\n'));
              } else {
                if (decoded_2 instanceof Failure_4) {
                  tmp_3 = new GenericFailure(decoded_2.bi_1.ci_1, decoded_2.bi_1.di_1);
                } else {
                  noWhenBranchMatchedException();
                }
              }
              tmp = tmp_3;
            } else {
              var tmp1_safe_receiver = MachineCatalog_getInstance().df(machineId);
              if (equals(tmp1_safe_receiver == null ? null : tmp1_safe_receiver.bc_1, MachineBasicDialect_S2_getInstance())) {
                var decoded_3 = machineId.ld_1 === 'pc-1470u' ? Pc1470BasicCodec_getInstance().gg(bytes) : Pc1360BasicCodec_getInstance().ri(bytes);
                var tmp_4;
                if (decoded_3 instanceof Success_7) {
                  tmp_4 = new Success_9(encodeToByteArray(decoded_3.xi_1 + '\n'));
                } else {
                  if (decoded_3 instanceof Failure_7) {
                    tmp_4 = new GenericFailure(decoded_3.yi_1.zi_1, decoded_3.yi_1.aj_1);
                  } else {
                    noWhenBranchMatchedException();
                  }
                }
                tmp = tmp_4;
              } else {
                tmp = this.qj(bytes);
              }
            }
          }
        }
      }
    }
    return tmp;
  };
  var BasicProgramCodec_instance;
  function BasicProgramCodec_getInstance() {
    return BasicProgramCodec_instance;
  }
  function Success_8(bytes) {
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.sj_1 = bytes.slice();
  }
  function Failure_8(error) {
    this.tj_1 = error;
  }
  protoOf(Failure_8).toString = function () {
    return 'Failure(error=' + toString(this.tj_1) + ')';
  };
  protoOf(Failure_8).hashCode = function () {
    return hashCode(this.tj_1);
  };
  protoOf(Failure_8).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_8))
      return false;
    if (!equals(this.tj_1, other.tj_1))
      return false;
    return true;
  };
  function InvalidUtf8() {
  }
  protoOf(InvalidUtf8).toString = function () {
    return 'InvalidUtf8';
  };
  protoOf(InvalidUtf8).hashCode = function () {
    return 38512218;
  };
  protoOf(InvalidUtf8).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof InvalidUtf8))
      return false;
    return true;
  };
  var InvalidUtf8_instance;
  function InvalidUtf8_getInstance() {
    return InvalidUtf8_instance;
  }
  function Parse(error) {
    this.uj_1 = error;
  }
  protoOf(Parse).toString = function () {
    return 'Parse(error=' + this.uj_1.toString() + ')';
  };
  protoOf(Parse).hashCode = function () {
    return this.uj_1.hashCode();
  };
  protoOf(Parse).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Parse))
      return false;
    if (!this.uj_1.equals(other.uj_1))
      return false;
    return true;
  };
  function Tokenize(error) {
    this.vj_1 = error;
  }
  protoOf(Tokenize).toString = function () {
    return 'Tokenize(error=' + this.vj_1.toString() + ')';
  };
  protoOf(Tokenize).hashCode = function () {
    return this.vj_1.hashCode();
  };
  protoOf(Tokenize).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Tokenize))
      return false;
    if (!this.vj_1.equals(other.vj_1))
      return false;
    return true;
  };
  function S1Tokenize(error) {
    this.wj_1 = error;
  }
  protoOf(S1Tokenize).toString = function () {
    return 'S1Tokenize(error=' + this.wj_1.toString() + ')';
  };
  protoOf(S1Tokenize).hashCode = function () {
    return this.wj_1.hashCode();
  };
  protoOf(S1Tokenize).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof S1Tokenize))
      return false;
    if (!this.wj_1.equals(other.wj_1))
      return false;
    return true;
  };
  function S2Tokenize(error) {
    this.xj_1 = error;
  }
  protoOf(S2Tokenize).toString = function () {
    return 'S2Tokenize(error=' + this.xj_1.toString() + ')';
  };
  protoOf(S2Tokenize).hashCode = function () {
    return this.xj_1.hashCode();
  };
  protoOf(S2Tokenize).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof S2Tokenize))
      return false;
    if (!this.xj_1.equals(other.xj_1))
      return false;
    return true;
  };
  function UnsupportedMachine(machineId) {
    this.yj_1 = machineId;
  }
  protoOf(UnsupportedMachine).toString = function () {
    return 'UnsupportedMachine(machineId=' + this.yj_1.toString() + ')';
  };
  protoOf(UnsupportedMachine).hashCode = function () {
    return this.yj_1.hashCode();
  };
  protoOf(UnsupportedMachine).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof UnsupportedMachine))
      return false;
    if (!this.yj_1.equals(other.yj_1))
      return false;
    return true;
  };
  function Success_9(bytes) {
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.zj_1 = bytes.slice();
  }
  function Failure_9(error) {
    this.ak_1 = error;
  }
  protoOf(Failure_9).toString = function () {
    return 'Failure(error=' + this.ak_1.toString() + ')';
  };
  protoOf(Failure_9).hashCode = function () {
    return this.ak_1.hashCode();
  };
  protoOf(Failure_9).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_9))
      return false;
    if (!this.ak_1.equals(other.ak_1))
      return false;
    return true;
  };
  function UnsupportedMachine_0(machineId) {
    this.bk_1 = machineId;
  }
  protoOf(UnsupportedMachine_0).toString = function () {
    return 'UnsupportedMachine(machineId=' + this.bk_1.toString() + ')';
  };
  protoOf(UnsupportedMachine_0).hashCode = function () {
    return this.bk_1.hashCode();
  };
  protoOf(UnsupportedMachine_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof UnsupportedMachine_0))
      return false;
    if (!this.bk_1.equals(other.bk_1))
      return false;
    return true;
  };
  function GenericFailure(offset, message) {
    this.ck_1 = offset;
    this.dk_1 = message;
  }
  protoOf(GenericFailure).toString = function () {
    return 'GenericFailure(offset=' + this.ck_1 + ', message=' + this.dk_1 + ')';
  };
  protoOf(GenericFailure).hashCode = function () {
    var result = this.ck_1;
    result = imul(result, 31) + getStringHashCode(this.dk_1) | 0;
    return result;
  };
  protoOf(GenericFailure).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof GenericFailure))
      return false;
    if (!(this.ck_1 === other.ck_1))
      return false;
    if (!(this.dk_1 === other.dk_1))
      return false;
    return true;
  };
  function BasicSymbolEncoding() {
    BasicSymbolEncoding_instance = this;
    this.bg_1 = mapOf([to(BasicSpecialSymbol_PI_getInstance(), 25), to(BasicSpecialSymbol_SQUARE_ROOT_getInstance(), 26), to(BasicSpecialSymbol_EXPONENT_getInstance(), 75), to(BasicSpecialSymbol_BLOCK_getInstance(), 76)]);
    this.cg_1 = mapOf([to(BasicSpecialSymbol_PI_getInstance(), 251), to(BasicSpecialSymbol_SQUARE_ROOT_getInstance(), 252), to(BasicSpecialSymbol_INSERT_getInstance(), 253), to(BasicSpecialSymbol_BLOCK_getInstance(), 254)]);
    this.dg_1 = mapOf([to(BasicSpecialSymbol_PI_getInstance(), 251), to(BasicSpecialSymbol_SQUARE_ROOT_getInstance(), 252), to(BasicSpecialSymbol_INSERT_getInstance(), 250), to(BasicSpecialSymbol_BLOCK_getInstance(), 249)]);
  }
  protoOf(BasicSymbolEncoding).oh = function (codes) {
    // Inline function 'kotlin.collections.associate' call
    var this_0 = codes.v1();
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.collections.component1' call
      var symbol = element.o1();
      // Inline function 'kotlin.collections.component2' call
      var code = element.p1();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(code, BasicSymbolEncoding_getInstance().eg(symbol));
      destination.u3(pair.g9_1, pair.h9_1);
    }
    return destination;
  };
  protoOf(BasicSymbolEncoding).eg = function (symbol) {
    var tmp;
    switch (symbol.x1_1) {
      case 0:
        tmp = 'PI';
        break;
      case 1:
        tmp = 'SQR';
        break;
      case 2:
        tmp = 'EX';
        break;
      case 3:
        tmp = 'BX';
        break;
      case 4:
        tmp = 'INS';
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return '\\' + tmp;
  };
  var BasicSymbolEncoding_instance;
  function BasicSymbolEncoding_getInstance() {
    if (BasicSymbolEncoding_instance == null)
      new BasicSymbolEncoding();
    return BasicSymbolEncoding_instance;
  }
  function Success_10(element, consumedCharacters) {
    this.ek_1 = element;
    this.fk_1 = consumedCharacters;
  }
  protoOf(Success_10).toString = function () {
    return 'Success(element=' + toString(this.ek_1) + ', consumedCharacters=' + this.fk_1 + ')';
  };
  protoOf(Success_10).hashCode = function () {
    var result = hashCode(this.ek_1);
    result = imul(result, 31) + this.fk_1 | 0;
    return result;
  };
  protoOf(Success_10).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_10))
      return false;
    if (!equals(this.ek_1, other.ek_1))
      return false;
    if (!(this.fk_1 === other.fk_1))
      return false;
    return true;
  };
  function Failure_10(error) {
    this.gk_1 = error;
  }
  protoOf(Failure_10).toString = function () {
    return 'Failure(error=' + this.gk_1.toString() + ')';
  };
  protoOf(Failure_10).hashCode = function () {
    return this.gk_1.hashCode();
  };
  protoOf(Failure_10).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_10))
      return false;
    if (!this.gk_1.equals(other.gk_1))
      return false;
    return true;
  };
  function parseEscape($this, source, start, line, column) {
    if ((start + 1 | 0) >= source.length) {
      return failure_3($this, line, column, 'Trailing escape character');
    }
    if (charCodeAt(source, start + 1 | 0) === _Char___init__impl__6a9atx(92)) {
      return new Success_10(new Character_0(_Char___init__impl__6a9atx(92)), 2);
    }
    if (charCodeAt(source, start + 1 | 0) === _Char___init__impl__6a9atx(120)) {
      if ((start + 3 | 0) >= source.length) {
        return failure_3($this, line, column, 'Raw byte escape requires two hexadecimal digits');
      }
      var digits = substring(source, start + 2 | 0, start + 4 | 0);
      var tmp0_elvis_lhs = toIntOrNull_0(digits, 16);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return failure_3($this, line, column, 'Invalid raw byte escape: \\x' + digits);
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var value = tmp;
      return new Success_10(new RawByte(value), 4);
    }
    var tmp0 = $this.lj_1.v1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (startsWith_0(source, element.o1(), start + 1 | 0)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$0;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      var tmp0_0 = substring_0(source, start + 1 | 0);
      var tmp$ret$2;
      $l$block_0: {
        // Inline function 'kotlin.text.takeWhile' call
        var inductionVariable = 0;
        var last = tmp0_0.length;
        if (inductionVariable < last)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var p0 = charCodeAt(tmp0_0, index);
            if (!isLetter(p0)) {
              tmp$ret$2 = substring(tmp0_0, 0, index);
              break $l$block_0;
            }
          }
           while (inductionVariable < last);
        tmp$ret$2 = tmp0_0;
      }
      return failure_3($this, line, column, 'Unknown escape: \\' + tmp$ret$2);
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var named = tmp_0;
    return new Success_10(new Special_0(named.p1()), named.o1().length + 1 | 0);
  }
  function failure_3($this, line, column, message) {
    return new Failure_10(new BasicTextParseError(line, column, message));
  }
  function BasicTextParser() {
    BasicTextParser_instance = this;
    this.lj_1 = mapOf([to('PI', BasicSpecialSymbol_PI_getInstance()), to('SQR', BasicSpecialSymbol_SQUARE_ROOT_getInstance()), to('EX', BasicSpecialSymbol_EXPONENT_getInstance()), to('BX', BasicSpecialSymbol_BLOCK_getInstance()), to('INS', BasicSpecialSymbol_INSERT_getInstance())]);
    this.mj_1 = _Char___init__impl__6a9atx(65279);
  }
  protoOf(BasicTextParser).nj = function (source) {
    var normalized = replace_0(replace(removePrefix(source, '\uFEFF'), '\r\n', '\n'), _Char___init__impl__6a9atx(13), _Char___init__impl__6a9atx(10));
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokens = ArrayList_init_$Create$_0();
    var index = 0;
    var line = 1;
    var column = 1;
    while (index < normalized.length) {
      var character = charCodeAt(normalized, index);
      if (character === _Char___init__impl__6a9atx(10)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element = new BasicTextToken(LineBreak_instance, line, column);
        tokens.i(element);
        index = index + 1 | 0;
        line = line + 1 | 0;
        column = 1;
      } else if (character === _Char___init__impl__6a9atx(960)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = new BasicTextToken(new Special_0(BasicSpecialSymbol_PI_getInstance()), line, column);
        tokens.i(element_0);
        index = index + 1 | 0;
        column = column + 1 | 0;
      } else if (character === _Char___init__impl__6a9atx(8730)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_1 = new BasicTextToken(new Special_0(BasicSpecialSymbol_SQUARE_ROOT_getInstance()), line, column);
        tokens.i(element_1);
        index = index + 1 | 0;
        column = column + 1 | 0;
      } else if (character === _Char___init__impl__6a9atx(165) || character === _Char___init__impl__6a9atx(65509)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_2 = new BasicTextToken(new Character_0(_Char___init__impl__6a9atx(92)), line, column);
        tokens.i(element_2);
        index = index + 1 | 0;
        column = column + 1 | 0;
      } else if (character === _Char___init__impl__6a9atx(92)) {
        var escape = parseEscape(this, normalized, index, line, column);
        if (escape instanceof Failure_10)
          return new Failure_11(escape.gk_1);
        else {
          if (escape instanceof Success_10) {
            // Inline function 'kotlin.collections.plusAssign' call
            var element_3 = new BasicTextToken(escape.ek_1, line, column);
            tokens.i(element_3);
            index = index + escape.fk_1 | 0;
            column = column + escape.fk_1 | 0;
          } else {
            noWhenBranchMatchedException();
          }
        }
      } else {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_4 = new BasicTextToken(new Character_0(character), line, column);
        tokens.i(element_4);
        index = index + 1 | 0;
        column = column + 1 | 0;
      }
    }
    return new Success_11(new BasicTextDocument(tokens));
  };
  var BasicTextParser_instance;
  function BasicTextParser_getInstance() {
    if (BasicTextParser_instance == null)
      new BasicTextParser();
    return BasicTextParser_instance;
  }
  function BasicTextDocument(tokens) {
    this.ch_1 = toList(tokens);
    var tmp = this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.ch_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$2 = item.tg_1;
      destination.i(tmp$ret$2);
    }
    tmp.dh_1 = destination;
  }
  function BasicTextToken(element, line, column) {
    this.tg_1 = element;
    this.ug_1 = line;
    this.vg_1 = column;
  }
  protoOf(BasicTextToken).toString = function () {
    return 'BasicTextToken(element=' + toString(this.tg_1) + ', line=' + this.ug_1 + ', column=' + this.vg_1 + ')';
  };
  protoOf(BasicTextToken).hashCode = function () {
    var result = hashCode(this.tg_1);
    result = imul(result, 31) + this.ug_1 | 0;
    result = imul(result, 31) + this.vg_1 | 0;
    return result;
  };
  protoOf(BasicTextToken).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof BasicTextToken))
      return false;
    if (!equals(this.tg_1, other.tg_1))
      return false;
    if (!(this.ug_1 === other.ug_1))
      return false;
    if (!(this.vg_1 === other.vg_1))
      return false;
    return true;
  };
  function Character_0(value) {
    this.wg_1 = value;
  }
  protoOf(Character_0).toString = function () {
    return 'Character(value=' + toString_1(this.wg_1) + ')';
  };
  protoOf(Character_0).hashCode = function () {
    return Char__hashCode_impl_otmys(this.wg_1);
  };
  protoOf(Character_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Character_0))
      return false;
    if (!(this.wg_1 === other.wg_1))
      return false;
    return true;
  };
  function Special_0(symbol) {
    this.xg_1 = symbol;
  }
  protoOf(Special_0).toString = function () {
    return 'Special(symbol=' + this.xg_1.toString() + ')';
  };
  protoOf(Special_0).hashCode = function () {
    return this.xg_1.hashCode();
  };
  protoOf(Special_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Special_0))
      return false;
    if (!this.xg_1.equals(other.xg_1))
      return false;
    return true;
  };
  function RawByte(value) {
    this.zg_1 = value;
    var containsArg = this.zg_1;
    // Inline function 'kotlin.require' call
    if (!(0 <= containsArg ? containsArg <= 255 : false)) {
      var message = 'Raw byte must fit in one byte';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(RawByte).toString = function () {
    return 'RawByte(value=' + this.zg_1 + ')';
  };
  protoOf(RawByte).hashCode = function () {
    return this.zg_1;
  };
  protoOf(RawByte).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof RawByte))
      return false;
    if (!(this.zg_1 === other.zg_1))
      return false;
    return true;
  };
  function LineBreak() {
  }
  protoOf(LineBreak).toString = function () {
    return 'LineBreak';
  };
  protoOf(LineBreak).hashCode = function () {
    return -1063625069;
  };
  protoOf(LineBreak).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof LineBreak))
      return false;
    return true;
  };
  var LineBreak_instance;
  function LineBreak_getInstance() {
    return LineBreak_instance;
  }
  var static_init_called_9;
  function static_init_9() {
    if (static_init_called_9)
      return Unit_instance;
    static_init_called_9 = true;
    BasicSpecialSymbol_PI_instance = new BasicSpecialSymbol('PI', 0);
    BasicSpecialSymbol_SQUARE_ROOT_instance = new BasicSpecialSymbol('SQUARE_ROOT', 1);
    BasicSpecialSymbol_EXPONENT_instance = new BasicSpecialSymbol('EXPONENT', 2);
    BasicSpecialSymbol_BLOCK_instance = new BasicSpecialSymbol('BLOCK', 3);
    BasicSpecialSymbol_INSERT_instance = new BasicSpecialSymbol('INSERT', 4);
  }
  var BasicSpecialSymbol_PI_instance;
  var BasicSpecialSymbol_SQUARE_ROOT_instance;
  var BasicSpecialSymbol_EXPONENT_instance;
  var BasicSpecialSymbol_BLOCK_instance;
  var BasicSpecialSymbol_INSERT_instance;
  function BasicSpecialSymbol(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Success_11(document) {
    this.oj_1 = document;
  }
  protoOf(Success_11).toString = function () {
    return 'Success(document=' + toString(this.oj_1) + ')';
  };
  protoOf(Success_11).hashCode = function () {
    return hashCode(this.oj_1);
  };
  protoOf(Success_11).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_11))
      return false;
    if (!equals(this.oj_1, other.oj_1))
      return false;
    return true;
  };
  function Failure_11(error) {
    this.pj_1 = error;
  }
  protoOf(Failure_11).toString = function () {
    return 'Failure(error=' + this.pj_1.toString() + ')';
  };
  protoOf(Failure_11).hashCode = function () {
    return this.pj_1.hashCode();
  };
  protoOf(Failure_11).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_11))
      return false;
    if (!this.pj_1.equals(other.pj_1))
      return false;
    return true;
  };
  function BasicTextParseError(line, column, message) {
    this.hk_1 = line;
    this.ik_1 = column;
    this.jk_1 = message;
  }
  protoOf(BasicTextParseError).toString = function () {
    return 'BasicTextParseError(line=' + this.hk_1 + ', column=' + this.ik_1 + ', message=' + this.jk_1 + ')';
  };
  protoOf(BasicTextParseError).hashCode = function () {
    var result = this.hk_1;
    result = imul(result, 31) + this.ik_1 | 0;
    result = imul(result, 31) + getStringHashCode(this.jk_1) | 0;
    return result;
  };
  protoOf(BasicTextParseError).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof BasicTextParseError))
      return false;
    if (!(this.hk_1 === other.hk_1))
      return false;
    if (!(this.ik_1 === other.ik_1))
      return false;
    if (!(this.jk_1 === other.jk_1))
      return false;
    return true;
  };
  function BasicSpecialSymbol_PI_getInstance() {
    static_init_9();
    return BasicSpecialSymbol_PI_instance;
  }
  function BasicSpecialSymbol_SQUARE_ROOT_getInstance() {
    static_init_9();
    return BasicSpecialSymbol_SQUARE_ROOT_instance;
  }
  function BasicSpecialSymbol_EXPONENT_getInstance() {
    static_init_9();
    return BasicSpecialSymbol_EXPONENT_instance;
  }
  function BasicSpecialSymbol_BLOCK_getInstance() {
    static_init_9();
    return BasicSpecialSymbol_BLOCK_instance;
  }
  function BasicSpecialSymbol_INSERT_getInstance() {
    static_init_9();
    return BasicSpecialSymbol_INSERT_instance;
  }
  function HighRateSignalInput(rate, source) {
    this.kk_1 = rate;
    this.lk_1 = source.qk();
    this.mk_1 = 16000;
    this.nk_1 = 32;
    var kernels = highRateKernels(this.kk_1);
    var tmp0 = fromInt(this.lk_1.length);
    // Inline function 'kotlin.Long.times' call
    var other = this.mk_1;
    var tmp0_0 = multiply(tmp0, fromInt(other));
    // Inline function 'kotlin.Long.div' call
    var other_0 = this.kk_1;
    var tmp$ret$1 = divide(tmp0_0, fromInt(other_0));
    var count = convertToInt(tmp$ret$1);
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = new Int16Array(count);
    while (tmp_0 < count) {
      var tmp_2 = tmp_0;
      var tmp0_1 = fromInt(tmp_2);
      // Inline function 'kotlin.Long.times' call
      var other_1 = this.kk_1;
      var tmp0_2 = multiply(tmp0_1, fromInt(other_1));
      // Inline function 'kotlin.Long.div' call
      var other_2 = this.mk_1;
      var tmp$ret$4 = divide(tmp0_2, fromInt(other_2));
      var center = convertToInt(tmp$ret$4);
      var weights = kernels[tmp_2 % kernels.length | 0];
      var value = 0.0;
      // Inline function 'kotlin.collections.forEach' call
      var progression = get_indices_0(weights);
      var inductionVariable = progression.u_1;
      var last = progression.v_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tap = element;
          var index = coerceIn((center + tap | 0) - this.nk_1 | 0, 0, get_lastIndex_0(this.lk_1));
          value = value + this.lk_1[index] * weights[tap];
        }
         while (!(element === last));
      tmp_1[tmp_2] = toShort(coerceIn(roundToInt(value), -32768, 32767));
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.ok_1 = new PcmSampleSequence(tmp_1);
  }
  protoOf(HighRateSignalInput).rk = function (offset) {
    var tmp0 = fromInt(offset);
    // Inline function 'kotlin.Long.times' call
    var other = this.kk_1;
    var tmp0_0 = multiply(tmp0, fromInt(other));
    // Inline function 'kotlin.Long.div' call
    var other_0 = this.mk_1;
    var tmp$ret$1 = divide(tmp0_0, fromInt(other_0));
    return coerceAtMost(convertToInt(tmp$ret$1), this.lk_1.length);
  };
  protoOf(HighRateSignalInput).sk = function (range) {
    if (!range.tk_1.equals(CodecDataKind_PCM_SAMPLES_getInstance()))
      return range;
    var start = this.rk(range.uk_1);
    var tmp0 = fromInt(range.wk_1);
    // Inline function 'kotlin.Long.times' call
    var other = this.kk_1;
    var tmp0_0 = multiply(tmp0, fromInt(other));
    // Inline function 'kotlin.Long.plus' call
    var other_0 = this.mk_1;
    // Inline function 'kotlin.Long.minus' call
    var this_0 = add(tmp0_0, fromInt(other_0));
    var tmp0_1 = subtract(this_0, fromInt(1));
    // Inline function 'kotlin.Long.div' call
    var other_1 = this.mk_1;
    var tmp$ret$3 = divide(tmp0_1, fromInt(other_1));
    var end = coerceAtMost(convertToInt(tmp$ret$3), this.lk_1.length);
    return new CodecDataRange(range.tk_1, start, end - start | 0);
  };
  protoOf(HighRateSignalInput).xk = function (items) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(items, 10));
    var _iterator__ex2g4s = items.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$2 = item.bl(this.sk(item.yk_1), this.sk(item.zk_1));
      destination.i(tmp$ret$2);
    }
    return destination;
  };
  protoOf(HighRateSignalInput).cl = function (items) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(items, 10));
    var _iterator__ex2g4s = items.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$2 = item.gl(this.rk(item.dl_1));
      destination.i(tmp$ret$2);
    }
    return destination;
  };
  protoOf(HighRateSignalInput).hl = function (items) {
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(items, 10));
    var _iterator__ex2g4s = items.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp0_safe_receiver = item.ml_1;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = this.sk(tmp0_safe_receiver);
      }
      var tmp$ret$2 = new CodecDiagnostic(item.il_1, item.jl_1, item.kl_1, item.ll_1, tmp, item.nl_1);
      destination.i(tmp$ret$2);
    }
    return destination;
  };
  function highRateKernels(rate) {
    var outputRate = 16000;
    var radius = 32;
    var phases = outputRate / highRateKernels$gcd(rate, outputRate) | 0;
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = Array(phases);
    while (tmp < phases) {
      var tmp_1 = tmp;
      // Inline function 'kotlin.Long.times' call
      var this_0 = fromInt(tmp_1);
      // Inline function 'kotlin.Long.rem' call
      var this_1 = multiply(this_0, fromInt(rate));
      var tmp$ret$3 = modulo(this_1, fromInt(outputRate));
      var fraction = toNumber(tmp$ret$3) / outputRate;
      var tmp_2 = 0;
      var tmp_3 = imul(radius, 2) + 1 | 0;
      var tmp_4 = new Float64Array(tmp_3);
      while (tmp_2 < tmp_3) {
        var tmp_5 = tmp_2;
        var distance = (tmp_5 - radius | 0) - fraction;
        var x = 2 * 6500.0 / rate * distance;
        var tmp_6;
        if (x === 0.0) {
          tmp_6 = 1.0;
        } else {
          // Inline function 'kotlin.math.sin' call
          var x_0 = 3.141592653589793 * x;
          tmp_6 = Math.sin(x_0) / (3.141592653589793 * x);
        }
        var sinc = tmp_6;
        var tmp_7;
        // Inline function 'kotlin.math.abs' call
        if (Math.abs(distance) > radius) {
          tmp_7 = 0.0;
        } else {
          // Inline function 'kotlin.math.cos' call
          var x_1 = 3.141592653589793 * distance / radius;
          tmp_7 = 0.5 + 0.5 * Math.cos(x_1);
        }
        var window_0 = tmp_7;
        tmp_4[tmp_5] = sinc * window_0;
        tmp_2 = tmp_2 + 1 | 0;
      }
      // Inline function 'kotlin.also' call
      var sum_0 = sum(tmp_4);
      // Inline function 'kotlin.collections.forEach' call
      var progression = get_indices_0(tmp_4);
      var inductionVariable = progression.u_1;
      var last = progression.v_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var _index_0__fvwizt = element;
          tmp_4[_index_0__fvwizt] = tmp_4[_index_0__fvwizt] / sum_0;
        }
         while (!(element === last));
      tmp_0[tmp_1] = tmp_4;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function highRateKernels$gcd(a, b) {
    return b === 0 ? a : highRateKernels$gcd(b, a % b | 0);
  }
  function Success_12(value) {
    this.ol_1 = value;
  }
  protoOf(Success_12).toString = function () {
    return 'Success(value=' + this.ol_1.toString() + ')';
  };
  protoOf(Success_12).hashCode = function () {
    return this.ol_1.hashCode();
  };
  protoOf(Success_12).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_12))
      return false;
    if (!this.ol_1.equals(other.ol_1))
      return false;
    return true;
  };
  function Failure_12(diagnostics) {
    this.pl_1 = diagnostics;
  }
  protoOf(Failure_12).toString = function () {
    return 'Failure(diagnostics=' + toString(this.pl_1) + ')';
  };
  protoOf(Failure_12).hashCode = function () {
    return hashCode(this.pl_1);
  };
  protoOf(Failure_12).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_12))
      return false;
    if (!equals(this.pl_1, other.pl_1))
      return false;
    return true;
  };
  function decodeBasic($this, raw, type, filename, diagnostics) {
    var bodyResult = decodeBody($this, raw, 10, null);
    var tmp;
    if (bodyResult instanceof Failure_12) {
      return new Failure_13(bodyResult.pl_1);
    } else {
      if (bodyResult instanceof Success_12) {
        tmp = bodyResult.ol_1;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var body = tmp;
    if (!body.sl_1) {
      return failure_4($this, CodecDiagnosticCode_MISSING_TERMINATOR_getInstance(), 'OLD BASIC body is missing its F0 terminator', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), 10, raw.length - 10 | 0));
    }
    appendTrailingDataDiagnostic($this, raw, body.rl_1, diagnostics);
    return new Success_13(new OldPayloadDecoding(type, filename, new LogicalByteSequence(body.ql_1), body.rl_1, VOID, VOID, VOID, body.tl_1), diagnostics);
  }
  function decodeBinary($this, raw, filename, diagnostics) {
    if (raw.length < 19) {
      return failure_4($this, CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'OLD binary payload is missing metadata', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), 10, raw.length - 10 | 0));
    }
    var tmp0_safe_receiver = checksumFailure($this, raw, 10, 18, 'binary metadata');
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var reserved = copyOfRange(raw, 10, 14);
    var startAddress = unsigned_0($this, raw[14]) << 8 | unsigned_0($this, raw[15]);
    var endOffset = unsigned_0($this, raw[16]) << 8 | unsigned_0($this, raw[17]);
    var endAddress = add(fromInt(startAddress), fromInt(endOffset));
    if (compare(endAddress, new Long(65535, 0)) > 0) {
      return failure_4($this, CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'OLD binary metadata exceeds the 16-bit address space', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), 14, 4));
    }
    // Some OLD BIN writers leave all four reserved bytes zero.
    if (!contentEquals(reserved, $this.hm_1) && !(reserved[0] === 0 && reserved[1] === 0 &&
        reserved[2] === 0 && reserved[3] === 0)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new CodecDiagnostic(CodecDiagnosticSeverity_WARNING_getInstance(), CodecStage_TRANSFER_DECODE_getInstance(), CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'OLD binary reserved metadata differs from 00 00 00 60', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), 10, 4));
      diagnostics.i(element);
    }
    var bodyResult = decodeBody($this, raw, 19, endOffset + 1 | 0);
    var tmp;
    if (bodyResult instanceof Failure_12) {
      return new Failure_13(bodyResult.pl_1);
    } else {
      if (bodyResult instanceof Success_12) {
        tmp = bodyResult.ol_1;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var body = tmp;
    appendTrailingDataDiagnostic($this, raw, body.rl_1, diagnostics);
    return new Success_13(new OldPayloadDecoding(OldPayloadType_BINARY_getInstance(), filename, new LogicalByteSequence(body.ql_1), body.rl_1, startAddress, endOffset, reserved, body.tl_1), diagnostics);
  }
  function decodeBody($this, raw, rawStart, expectedLogicalSize) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var logical = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var mappings = ArrayList_init_$Create$_0();
    var accumulator = new OldChecksumAccumulator();
    var rawOffset = rawStart;
    var terminated = false;
    $l$loop_2: while ((expectedLogicalSize == null || logical.m() < expectedLogicalSize) && rawOffset < raw.length) {
      if ((logical.m() % 80 | 0) === 0) {
        accumulator.jm();
      }
      var logicalChunkStart = logical.m();
      var rawChunkStart = rawOffset;
      var tmp;
      if (expectedLogicalSize == null) {
        tmp = 8;
      } else {
        // Inline function 'kotlin.comparisons.minOf' call
        var b = expectedLogicalSize - logical.m() | 0;
        tmp = Math.min(8, b);
      }
      var maximumChunkLength = tmp;
      var chunkLength = 0;
      $l$loop_0: while (chunkLength < maximumChunkLength && rawOffset < raw.length) {
        var logicalValue = OldTransferChecksum_instance.mm(unsigned_0($this, raw[rawOffset]));
        accumulator.nm(logicalValue);
        // Inline function 'kotlin.collections.plusAssign' call
        var element = toByte(logicalValue);
        logical.i(element);
        rawOffset = rawOffset + 1 | 0;
        chunkLength = chunkLength + 1 | 0;
        if (expectedLogicalSize == null && logicalValue === 240) {
          terminated = true;
          break $l$loop_0;
        }
      }
      if (chunkLength > 0) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_0 = new CodecDataMapping(new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), rawChunkStart, chunkLength), new CodecDataRange(CodecDataKind_LOGICAL_BYTES_getInstance(), logicalChunkStart, chunkLength), 'body-data');
        mappings.i(element_0);
      }
      var completedChunk = chunkLength === 8;
      if (completedChunk) {
        if (rawOffset >= raw.length) {
          // Some OLD BASIC tapes end at F0 even when it fills the last block.
          if (terminated) break $l$loop_2;
          return bodyFailure($this, CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'OLD body is missing a checksum byte', rawOffset, raw.length);
        }
        var actual = OldTransferChecksum_instance.mm(unsigned_0($this, raw[rawOffset]));
        if (!(actual === accumulator.im_1)) {
          return checksumBodyFailure($this, rawOffset, actual, accumulator.im_1);
        }
        rawOffset = rawOffset + 1 | 0;
      }
      if (terminated)
        break $l$loop_2;
      if (chunkLength < maximumChunkLength)
        break $l$loop_2;
    }
    if (!(expectedLogicalSize == null) && logical.m() < expectedLogicalSize) {
      return bodyFailure($this, CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'OLD binary body is shorter than its declared length', rawOffset, raw.length);
    }
    return new Success_12(new DecodedBody(toByteArray(logical), rawOffset, terminated, mappings));
  }
  function decodeFilename($this, raw, diagnostics) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var characters = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 7)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var rawOffset = 1 + index | 0;
        var value = unsigned_0(OldPayloadDecoder_getInstance(), raw[rawOffset]);
        if (value !== 0)
          if (64 <= value ? value <= 73 : false) {
            // Inline function 'kotlin.code' call
            var this_0 = _Char___init__impl__6a9atx(48);
            var tmp$ret$3 = Char__toInt_impl_vasixd(this_0);
            // Inline function 'kotlin.collections.plusAssign' call
            var element = new Char(numberToChar((tmp$ret$3 + value | 0) - 64 | 0));
            characters.i(element);
          } else if (81 <= value ? value <= 106 : false) {
            // Inline function 'kotlin.code' call
            var this_1 = _Char___init__impl__6a9atx(65);
            var tmp$ret$5 = Char__toInt_impl_vasixd(this_1);
            // Inline function 'kotlin.collections.plusAssign' call
            var element_0 = new Char(numberToChar((tmp$ret$5 + value | 0) - 81 | 0));
            characters.i(element_0);
          } else {
            // Inline function 'kotlin.collections.plusAssign' call
            var element_1 = new Char(_Char___init__impl__6a9atx(63));
            characters.i(element_1);
            // Inline function 'kotlin.collections.plusAssign' call
            var element_2 = new CodecDiagnostic(CodecDiagnosticSeverity_WARNING_getInstance(), CodecStage_TRANSFER_DECODE_getInstance(), CodecDiagnosticCode_UNDEFINED_BYTE_getInstance(), 'Undefined OLD filename byte ' + hexByte(OldPayloadDecoder_getInstance(), value), new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), rawOffset, 1));
            diagnostics.i(element_2);
          }
      }
       while (inductionVariable < 7);
    return joinToString(asReversed(characters), '');
  }
  function checksumFailure($this, raw, dataOffset, checksumOffset, label) {
    var data = copyOfRange(raw, dataOffset, checksumOffset);
    var expected = OldTransferChecksum_instance.om(new LogicalByteSequence(data));
    var actual = OldTransferChecksum_instance.mm(unsigned_0($this, raw[checksumOffset]));
    if (actual === expected)
      return null;
    return failure_4($this, CodecDiagnosticCode_CHECKSUM_MISMATCH_getInstance(), 'OLD ' + label + ' checksum mismatch', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), checksumOffset, 1), checksumDetails($this, expected, actual));
  }
  function appendTrailingDataDiagnostic($this, raw, consumedRawBytes, diagnostics) {
    if (consumedRawBytes >= raw.length)
      return Unit_instance;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new CodecDiagnostic(CodecDiagnosticSeverity_WARNING_getInstance(), CodecStage_TRANSFER_DECODE_getInstance(), CodecDiagnosticCode_TRAILING_DATA_getInstance(), 'OLD payload has ' + (raw.length - consumedRawBytes | 0) + ' trailing raw byte(s)', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), consumedRawBytes, raw.length - consumedRawBytes | 0));
    diagnostics.i(element);
  }
  function checksumBodyFailure($this, offset, actual, expected) {
    return new Failure_12(listOf(diagnostic($this, CodecDiagnosticCode_CHECKSUM_MISMATCH_getInstance(), 'OLD body checksum mismatch', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), offset, 1), checksumDetails($this, expected, actual))));
  }
  function bodyFailure($this, code, message, offset, availableSize) {
    var tmp = CodecDataKind_RAW_BYTES_getInstance();
    // Inline function 'kotlin.comparisons.minOf' call
    var tmp$ret$0 = Math.min(offset, availableSize);
    return new Failure_12(listOf(diagnostic($this, code, message, new CodecDataRange(tmp, tmp$ret$0, 0))));
  }
  function failure_4($this, code, message, range, details) {
    range = range === VOID ? null : range;
    details = details === VOID ? emptyMap() : details;
    return new Failure_13(listOf(diagnostic($this, code, message, range, details)));
  }
  function diagnostic($this, code, message, range, details) {
    range = range === VOID ? null : range;
    details = details === VOID ? emptyMap() : details;
    return new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_TRANSFER_DECODE_getInstance(), code, message, range, details);
  }
  function checksumDetails($this, expected, actual) {
    return mapOf([to('expected', hexByte($this, expected)), to('actual', hexByte($this, actual))]);
  }
  function unsigned_0($this, value) {
    return value & 255;
  }
  function hexByte($this, $receiver) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = toString_0($receiver, 16).toUpperCase();
    return padStart(tmp$ret$0, 2, _Char___init__impl__6a9atx(48));
  }
  function DecodedBody(logicalBytes, consumedRawBytes, terminated, mappings) {
    this.ql_1 = logicalBytes;
    this.rl_1 = consumedRawBytes;
    this.sl_1 = terminated;
    this.tl_1 = mappings;
  }
  protoOf(DecodedBody).toString = function () {
    return 'DecodedBody(logicalBytes=' + toString(this.ql_1) + ', consumedRawBytes=' + this.rl_1 + ', terminated=' + this.sl_1 + ', mappings=' + toString(this.tl_1) + ')';
  };
  protoOf(DecodedBody).hashCode = function () {
    var result = hashCode(this.ql_1);
    result = imul(result, 31) + this.rl_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.sl_1) | 0;
    result = imul(result, 31) + hashCode(this.tl_1) | 0;
    return result;
  };
  protoOf(DecodedBody).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DecodedBody))
      return false;
    if (!equals(this.ql_1, other.ql_1))
      return false;
    if (!(this.rl_1 === other.rl_1))
      return false;
    if (!(this.sl_1 === other.sl_1))
      return false;
    if (!equals(this.tl_1, other.tl_1))
      return false;
    return true;
  };
  function OldPayloadDecoder() {
    OldPayloadDecoder_instance = this;
    this.ul_1 = 0;
    this.vl_1 = 1;
    this.wl_1 = 7;
    this.xl_1 = 8;
    this.yl_1 = 9;
    this.zl_1 = 10;
    this.am_1 = 245;
    this.bm_1 = 240;
    this.cm_1 = 10;
    this.dm_1 = 8;
    this.em_1 = 4;
    this.fm_1 = 18;
    this.gm_1 = 19;
    var tmp = this;
    // Inline function 'kotlin.byteArrayOf' call
    tmp.hm_1 = new Int8Array([0, 0, 0, 96]);
  }
  protoOf(OldPayloadDecoder).pm = function (rawBytes) {
    var raw = rawBytes.rm();
    if (raw.length < 10) {
      return failure_4(this, CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'OLD payload is shorter than its type and filename section', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), 0, raw.length));
    }
    var typeValue = unsigned_0(this, raw[0]);
    var tmp0_elvis_lhs = Companion_instance_3.sm(typeValue);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return failure_4(this, CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance(), 'Unknown OLD payload type ' + hexByte(this, typeValue), new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), 0, 1));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var type = tmp;
    if (!(unsigned_0(this, raw[8]) === 245)) {
      return failure_4(this, CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'OLD filename block is missing its F5 terminator', new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), 8, 1));
    }
    var tmp1_safe_receiver = checksumFailure(this, raw, 1, 9, 'filename');
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp1_safe_receiver;
    }
    // Inline function 'kotlin.collections.mutableListOf' call
    var diagnostics = ArrayList_init_$Create$_0();
    var filename = decodeFilename(this, raw, diagnostics);
    var tmp_0;
    switch (type.x1_1) {
      case 0:
      case 1:
        tmp_0 = decodeBasic(this, raw, type, filename, diagnostics);
        break;
      case 2:
        tmp_0 = decodeBinary(this, raw, filename, diagnostics);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp_0;
  };
  var OldPayloadDecoder_instance;
  function OldPayloadDecoder_getInstance() {
    if (OldPayloadDecoder_instance == null)
      new OldPayloadDecoder();
    return OldPayloadDecoder_instance;
  }
  function OldPayloadDecoding(type, filename, body, consumedRawBytes, startAddress, endOffset, reservedMetadata, bodyMappings) {
    startAddress = startAddress === VOID ? null : startAddress;
    endOffset = endOffset === VOID ? null : endOffset;
    reservedMetadata = reservedMetadata === VOID ? new Int8Array(0) : reservedMetadata;
    this.tm_1 = type;
    this.um_1 = filename;
    this.vm_1 = body;
    this.wm_1 = consumedRawBytes;
    this.xm_1 = startAddress;
    this.ym_1 = endOffset;
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.zm_1 = reservedMetadata.slice();
    var tmp_0 = this;
    var tmp0_safe_receiver = this.xm_1;
    var tmp_1;
    if (tmp0_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.requireNotNull' call
      var tmp0 = this.ym_1;
      var tmp$ret$5;
      $l$block: {
        // Inline function 'kotlin.requireNotNull' call
        if (tmp0 == null) {
          var message = 'Required value was null.';
          throw IllegalArgumentException_init_$Create$(toString(message));
        } else {
          tmp$ret$5 = tmp0;
          break $l$block;
        }
      }
      tmp_1 = tmp0_safe_receiver + tmp$ret$5 | 0;
    }
    tmp_0.an_1 = tmp_1;
    this.bn_1 = toList(bodyMappings);
    this.cn_1 = this.tm_1.equals(OldPayloadType_PASSWORD_PROTECTED_BASIC_getInstance());
  }
  function writeNameSection($this, target, offset, filenameRaw) {
    var nameBlock = new Int8Array(8);
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = filenameRaw.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = filenameRaw;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, nameBlock, 0, 0, endIndex);
    nameBlock[7] = -11;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = nameBlock.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = nameBlock;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, target, offset, 0, endIndex_0);
    target[offset + 8 | 0] = toByte(OldTransferChecksum_instance.mm(OldTransferChecksum_instance.om(new LogicalByteSequence(nameBlock))));
  }
  function writeMetadataSection($this, target, offset, startAddress, endOffset) {
    // Inline function 'kotlin.byteArrayOf' call
    var metadata = new Int8Array([0, 0, 0, 96, toByte(startAddress >>> 8 | 0), toByte(startAddress), toByte(endOffset >>> 8 | 0), toByte(endOffset)]);
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = metadata.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = metadata;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, target, offset, 0, endIndex);
    target[offset + 8 | 0] = toByte(OldTransferChecksum_instance.mm(OldTransferChecksum_instance.om(new LogicalByteSequence(metadata))));
  }
  function normalizeFilename($this, filename) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var uppercase = filename.toUpperCase();
    var extensionSeparator = lastIndexOf(uppercase, _Char___init__impl__6a9atx(46));
    var tmp;
    if (extensionSeparator >= 0 && extensionSeparator < get_lastIndex_1(uppercase)) {
      tmp = substring(uppercase, 0, extensionSeparator);
    } else {
      tmp = uppercase;
    }
    var withoutExtension = tmp;
    // Inline function 'kotlin.text.filter' call
    // Inline function 'kotlin.text.filterTo' call
    var destination = StringBuilder_init_$Create$();
    var inductionVariable = 0;
    var last = charSequenceLength(withoutExtension);
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = charSequenceGet(withoutExtension, index);
        if ((_Char___init__impl__6a9atx(65) <= element ? element <= _Char___init__impl__6a9atx(90) : false) || (_Char___init__impl__6a9atx(48) <= element ? element <= _Char___init__impl__6a9atx(57) : false)) {
          destination.u6(element);
        }
      }
       while (inductionVariable < last);
    var tmp$ret$2 = destination.toString();
    var value = take(tmp$ret$2, 7);
    // Inline function 'kotlin.text.reversed' call
    // Inline function 'kotlin.text.map' call
    var this_0 = toString(reversed(isCharSequence(value) ? value : THROW_CCE()));
    // Inline function 'kotlin.text.mapTo' call
    var destination_0 = ArrayList_init_$Create$(charSequenceLength(this_0));
    var inductionVariable_0 = 0;
    while (inductionVariable_0 < charSequenceLength(this_0)) {
      var item = charSequenceGet(this_0, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var tmp$ret$8 = filenameCharacterCode($this, item);
      destination_0.i(tmp$ret$8);
    }
    var reversedCodes = destination_0;
    var raw = new Int8Array(7);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s = reversedCodes.j();
    while (_iterator__ex2g4s.k()) {
      var item_0 = _iterator__ex2g4s.l();
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      var index_1 = checkIndexOverflow(_unary__edvuaz);
      raw[(7 - reversedCodes.m() | 0) + index_1 | 0] = toByte(item_0);
    }
    return new NormalizedFilename(value, raw);
  }
  function filenameCharacterCode($this, character) {
    var tmp;
    if (_Char___init__impl__6a9atx(48) <= character ? character <= _Char___init__impl__6a9atx(57) : false) {
      tmp = 64 + Char__minus_impl_a2frrh(character, _Char___init__impl__6a9atx(48)) | 0;
    } else if (_Char___init__impl__6a9atx(65) <= character ? character <= _Char___init__impl__6a9atx(90) : false) {
      tmp = 81 + Char__minus_impl_a2frrh(character, _Char___init__impl__6a9atx(65)) | 0;
    } else {
      // Inline function 'kotlin.error' call
      var message = 'Filename must be normalized before character encoding';
      throw IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  function bodyMappings($this, logicalSize, rawBodyStart) {
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$_0();
    var logicalOffset = 0;
    while (logicalOffset < logicalSize) {
      // Inline function 'kotlin.comparisons.minOf' call
      var b = logicalSize - logicalOffset | 0;
      var length = Math.min(8, b);
      this_0.i(new CodecDataMapping(new CodecDataRange(CodecDataKind_LOGICAL_BYTES_getInstance(), logicalOffset, length), new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), (rawBodyStart + logicalOffset | 0) + (logicalOffset / 8 | 0) | 0, length), 'body-data'));
      logicalOffset = logicalOffset + length | 0;
    }
    return this_0.b4();
  }
  function failure_5($this, message, code, range) {
    code = code === VOID ? CodecDiagnosticCode_INVALID_ARGUMENT_getInstance() : code;
    range = range === VOID ? null : range;
    return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_TRANSFER_ENCODE_getInstance(), code, message, range)));
  }
  function NormalizedFilename(value, rawBytes) {
    this.dn_1 = value;
    this.en_1 = rawBytes;
  }
  protoOf(NormalizedFilename).toString = function () {
    return 'NormalizedFilename(value=' + this.dn_1 + ', rawBytes=' + toString(this.en_1) + ')';
  };
  protoOf(NormalizedFilename).hashCode = function () {
    var result = getStringHashCode(this.dn_1);
    result = imul(result, 31) + hashCode(this.en_1) | 0;
    return result;
  };
  protoOf(NormalizedFilename).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof NormalizedFilename))
      return false;
    if (!(this.dn_1 === other.dn_1))
      return false;
    if (!equals(this.en_1, other.en_1))
      return false;
    return true;
  };
  function OldPayloadEncoder() {
    this.fn_1 = 1;
    this.gn_1 = 7;
    this.hn_1 = 8;
    this.in_1 = 9;
    this.jn_1 = 245;
    this.kn_1 = 8;
    this.ln_1 = 9;
    this.mn_1 = 240;
  }
  protoOf(OldPayloadEncoder).nn = function (filename, body, passwordProtected) {
    var logicalBody = body.rm();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var inductionVariable = 0;
      var last = logicalBody.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if ((logicalBody[index] & 255) === 240) {
            tmp$ret$0 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$0 = -1;
    }
    var terminatorOffset = tmp$ret$0;
    if (terminatorOffset < 0) {
      return failure_5(this, 'OLD BASIC body must end with F0', CodecDiagnosticCode_MISSING_TERMINATOR_getInstance());
    }
    if (!(terminatorOffset === get_lastIndex(logicalBody))) {
      return failure_5(this, 'OLD BASIC body contains data after its F0 terminator', CodecDiagnosticCode_TRAILING_DATA_getInstance(), new CodecDataRange(CodecDataKind_LOGICAL_BYTES_getInstance(), terminatorOffset + 1 | 0, (logicalBody.length - terminatorOffset | 0) - 1 | 0));
    }
    var tmp;
    if (passwordProtected) {
      tmp = OldPayloadType_PASSWORD_PROTECTED_BASIC_getInstance();
    } else {
      tmp = OldPayloadType_BASIC_getInstance();
    }
    var type = tmp;
    var normalizedName = normalizeFilename(this, filename);
    var bodyRaw = OldTransferChecksum_instance.pn(body).rm();
    var bodyStart = 10;
    var raw = new Int8Array(bodyStart + bodyRaw.length | 0);
    raw[0] = toByte(type.sn_1);
    writeNameSection(this, raw, 1, normalizedName.en_1);
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = bodyRaw.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = bodyRaw;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, raw, bodyStart, 0, endIndex);
    return new Success_13(new OldPayloadEncoding(new OldTransferPayload(type, new RawTransferByteSequence(raw)), normalizedName.dn_1, VOID, VOID, bodyMappings(this, body.m(), bodyStart)));
  };
  protoOf(OldPayloadEncoder).tn = function (filename, startAddress, body) {
    if (body.m() === 0) {
      return failure_5(this, 'OLD binary body must not be empty');
    }
    if (!(0 <= startAddress ? startAddress <= 65535 : false)) {
      return failure_5(this, 'OLD binary start address must be between 0000 and FFFF');
    }
    var endOffset = body.m() - 1 | 0;
    if (endOffset > 65535) {
      return failure_5(this, 'OLD binary body exceeds the 16-bit end offset');
    }
    if (compare(add(fromInt(startAddress), fromInt(endOffset)), new Long(65535, 0)) > 0) {
      return failure_5(this, 'OLD binary body exceeds the 16-bit address space');
    }
    var normalizedName = normalizeFilename(this, filename);
    var bodyRaw = OldTransferChecksum_instance.pn(body).rm();
    var bodyStart = 19;
    var raw = new Int8Array(bodyStart + bodyRaw.length | 0);
    raw[0] = toByte(OldPayloadType_BINARY_getInstance().sn_1);
    writeNameSection(this, raw, 1, normalizedName.en_1);
    writeMetadataSection(this, raw, 10, startAddress, endOffset);
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = bodyRaw.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = bodyRaw;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, raw, bodyStart, 0, endIndex);
    return new Success_13(new OldPayloadEncoding(new OldTransferPayload(OldPayloadType_BINARY_getInstance(), new RawTransferByteSequence(raw)), normalizedName.dn_1, startAddress, endOffset, bodyMappings(this, body.m(), bodyStart)));
  };
  var OldPayloadEncoder_instance;
  function OldPayloadEncoder_getInstance() {
    return OldPayloadEncoder_instance;
  }
  function OldPayloadEncoding(payload, normalizedFilename, startAddress, endOffset, bodyMappings) {
    startAddress = startAddress === VOID ? null : startAddress;
    endOffset = endOffset === VOID ? null : endOffset;
    this.un_1 = payload;
    this.vn_1 = normalizedFilename;
    this.wn_1 = startAddress;
    this.xn_1 = endOffset;
    this.yn_1 = toList(bodyMappings);
  }
  function decodeSignal($this, sampleRate, samples, smoothCarrier) {
    if (!(4000 <= sampleRate ? sampleRate <= 32000 : false)) {
      return failure_6($this, CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance(), 'OLD signal sample rate ' + sampleRate + ' Hz is not supported');
    }
    var inputSamples = samples.qk();
    var level = 0;
    var syncing = true;
    var syncCount = 0;
    var signalUnitSamples = sampleRate / 500 | 0;
    var gapCount = 0;
    var readBit = 1;
    var data = 0;
    var lowDifferenceCount = 0;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = numberToInt(sampleRate / 4000.0 + 0.5);
    var tap = Math.max(1, b);
    // Inline function 'kotlin.collections.mutableListOf' call
    var raw = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var mappings = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var syncPoints = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var pendingSyncPoints = ArrayList_init_$Create$_0();
    var frameStart = -1;
    var leaderQualified = false;
    var signalStart = indexOfFirstSignificantSample($this, inputSamples);
    var inductionVariable = signalStart;
    var last = inputSamples.length;
    if (inductionVariable < last)
      $l$loop: do {
        var sampleOffset = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp;
        if (smoothCarrier) {
          // Inline function 'kotlin.comparisons.maxOf' call
          var b_0 = (sampleOffset - imul(2, tap) | 0) + 1 | 0;
          var from = Math.max(signalStart, b_0);
          // Inline function 'kotlin.collections.sumOf' call
          var sum = 0;
          var progression = numberRangeToNumber(from, sampleOffset);
          var inductionVariable_0 = progression.u_1;
          var last_0 = progression.v_1;
          if (inductionVariable_0 <= last_0)
            do {
              var element = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var tmp_0 = sum;
              var it = element;
              sum = tmp_0 + abs(differenceAt(OldSignalDecoder_instance, inputSamples, it, signalStart, tap)) | 0;
            }
             while (!(element === last_0));
          tmp = sum / ((sampleOffset - from | 0) + 1 | 0) | 0;
        } else {
          tmp = differenceAt($this, inputSamples, sampleOffset, signalStart, tap);
        }
        var difference = tmp;
        if (difference > 5120 || difference < -5120) {
          level = 0;
          lowDifferenceCount = 0;
        } else {
          if (lowDifferenceCount > 3)
            level = 1;
          lowDifferenceCount = lowDifferenceCount + 1 | 0;
        }
        if (syncing) {
          if (!(gapCount === 0)) {
            gapCount = gapCount - 1 | 0;
          } else if (level === 0) {
            var tmp0 = inputSamples.length;
            // Inline function 'kotlin.comparisons.minOf' call
            var b_1 = sampleOffset + (signalUnitSamples / 4 | 0) | 0;
            var from_0 = Math.min(tmp0, b_1);
            var tmp0_0 = inputSamples.length;
            // Inline function 'kotlin.comparisons.minOf' call
            var b_2 = sampleOffset + (imul(signalUnitSamples, 3) / 4 | 0) | 0;
            var until_0 = Math.min(tmp0_0, b_2);
            var tmp_1;
            if (from_0 < until_0) {
              var tmp0_1 = until(from_0, until_0);
              var tmp$ret$10;
              $l$block_0: {
                // Inline function 'kotlin.collections.none' call
                var tmp_2;
                if (isInterface(tmp0_1, Collection)) {
                  tmp_2 = tmp0_1.p();
                } else {
                  tmp_2 = false;
                }
                if (tmp_2) {
                  tmp$ret$10 = true;
                  break $l$block_0;
                }
                var inductionVariable_1 = tmp0_1.u_1;
                var last_1 = tmp0_1.v_1;
                if (inductionVariable_1 <= last_1)
                  do {
                    var element_0 = inductionVariable_1;
                    inductionVariable_1 = inductionVariable_1 + 1 | 0;
                    var it_0 = element_0;
                    if (abs(inputSamples[it_0]) > 5120) {
                      tmp$ret$10 = false;
                      break $l$block_0;
                    }
                  }
                   while (!(element_0 === last_1));
                tmp$ret$10 = true;
              }
              tmp_1 = tmp$ret$10;
            } else {
              tmp_1 = false;
            }
            if (tmp_1)
              continue $l$loop;
            syncing = false;
            gapCount = imul(signalUnitSamples, 3) / 2 | 0;
            if (readBit === 1)
              frameStart = sampleOffset;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_1 = new SignalSyncPoint(sampleOffset, raw.m(), readBit === 1 ? SignalNibble_LOW_getInstance() : SignalNibble_HIGH_getInstance());
            pendingSyncPoints.i(element_1);
          } else {
            syncCount = syncCount + 1 | 0;
            if (syncCount > 1000 && readBit === 16) {
              leaderQualified = true;
              readBit = 1;
              data = 0;
              frameStart = -1;
              pendingSyncPoints.j3();
            }
          }
        } else {
          gapCount = gapCount - 1 | 0;
          if (gapCount <= 0) {
            gapCount = signalUnitSamples;
            if (!(level === 0))
              data = data | readBit;
            readBit = imul(readBit, 2);
            if (readBit === 256) {
              syncing = true;
              syncCount = 0;
              if (leaderQualified) {
                // Inline function 'kotlin.collections.plusAssign' call
                var element_2 = toByte(data & 255);
                raw.i(element_2);
                var start = frameStart >= 0 ? frameStart : sampleOffset;
                // Inline function 'kotlin.collections.plusAssign' call
                var element_3 = new CodecDataMapping(new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), start, (sampleOffset - start | 0) + 1 | 0), new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), get_lastIndex_2(raw), 1), 'decoded-raw-byte');
                mappings.i(element_3);
                // Inline function 'kotlin.collections.plusAssign' call
                addAll(syncPoints, pendingSyncPoints);
              }
              data = 0;
              readBit = 1;
              frameStart = -1;
              pendingSyncPoints.j3();
            }
            if (readBit === 16) {
              syncing = true;
              syncCount = 0;
            }
          }
        }
      }
       while (inductionVariable < last);
    if (raw.p()) {
      return failure_6($this, CodecDiagnosticCode_SYNCHRONIZATION_LOST_getInstance(), 'No complete OLD raw byte could be decoded from the PCM signal', new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), 0, inputSamples.length));
    }
    var tmp_3;
    if (frameStart >= 0 || !syncing || !(readBit === 1)) {
      var tmp_4 = CodecDiagnosticSeverity_WARNING_getInstance();
      var tmp_5 = CodecStage_SIGNAL_DECODE_getInstance();
      var tmp_6 = CodecDiagnosticCode_SYNCHRONIZATION_LOST_getInstance();
      var tmp_7 = CodecDataKind_PCM_SAMPLES_getInstance();
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_3 = frameStart;
      var tmp_8 = Math.max(0, b_3);
      var tmp_9 = inputSamples.length;
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_4 = frameStart;
      var tmp$ret$17 = Math.max(0, b_4);
      tmp_3 = listOf(new CodecDiagnostic(tmp_4, tmp_5, tmp_6, 'OLD signal ends with an incomplete raw byte', new CodecDataRange(tmp_7, tmp_8, tmp_9 - tmp$ret$17 | 0)));
    } else {
      tmp_3 = emptyList();
    }
    var diagnostics = tmp_3;
    return new Success_13(new OldSignalDecoding(new RawTransferByteSequence(toByteArray(raw)), mappings, syncPoints, sampleRate, inputSamples.length), diagnostics);
  }
  function differenceAt($this, samples, index, start, tap) {
    return samples[index] - ((index - tap | 0) >= start ? samples[index - tap | 0] : 0) | 0;
  }
  function failure_6($this, code, message, range) {
    range = range === VOID ? null : range;
    return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_SIGNAL_DECODE_getInstance(), code, message, range)));
  }
  function indexOfFirstSignificantSample($this, $receiver) {
    var previous = 0;
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    var last = $receiver.length;
    while (inductionVariable < last) {
      var item = $receiver[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var current = item;
      var difference = current - previous | 0;
      if (difference > 5120 || difference < -5120)
        return _unary__edvuaz;
      previous = current;
    }
    return $receiver.length;
  }
  function OldSignalDecoder() {
    this.zn_1 = 4000;
    this.ao_1 = 32000;
    this.bo_1 = 500;
    this.co_1 = 4000.0;
    this.do_1 = 5120;
    this.eo_1 = 1000;
  }
  protoOf(OldSignalDecoder).fo = function (input) {
    return this.io(input.go_1, input.ho_1);
  };
  protoOf(OldSignalDecoder).io = function (sampleRate, samples) {
    if (sampleRate === 44100 || sampleRate === 48000) {
      var input = new HighRateSignalInput(sampleRate, samples);
      var result = decodeSignal(this, 16000, input.ok_1, true);
      var tmp;
      if (result instanceof Failure_13) {
        tmp = new Failure_13(input.hl(result.qo_1));
      } else {
        if (result instanceof Success_13) {
          tmp = new Success_13(new OldSignalDecoding(result.oo_1.jo_1, input.xk(result.oo_1.mo_1), input.cl(result.oo_1.no_1), sampleRate, samples.m()), input.hl(result.po_1));
        } else {
          noWhenBranchMatchedException();
        }
      }
      return tmp;
    }
    return decodeSignal(this, sampleRate, samples, false);
  };
  var OldSignalDecoder_instance;
  function OldSignalDecoder_getInstance() {
    return OldSignalDecoder_instance;
  }
  var static_init_called_10;
  function static_init_10() {
    if (static_init_called_10)
      return Unit_instance;
    static_init_called_10 = true;
    SignalNibble_LOW_instance = new SignalNibble('LOW', 0);
    SignalNibble_HIGH_instance = new SignalNibble('HIGH', 1);
  }
  var SignalNibble_LOW_instance;
  var SignalNibble_HIGH_instance;
  function SignalNibble(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function SignalSyncPoint(sampleOffset, rawByteOffset, nibble) {
    this.dl_1 = sampleOffset;
    this.el_1 = rawByteOffset;
    this.fl_1 = nibble;
  }
  protoOf(SignalSyncPoint).ro = function (sampleOffset, rawByteOffset, nibble) {
    return new SignalSyncPoint(sampleOffset, rawByteOffset, nibble);
  };
  protoOf(SignalSyncPoint).gl = function (sampleOffset, rawByteOffset, nibble, $super) {
    sampleOffset = sampleOffset === VOID ? this.dl_1 : sampleOffset;
    rawByteOffset = rawByteOffset === VOID ? this.el_1 : rawByteOffset;
    nibble = nibble === VOID ? this.fl_1 : nibble;
    return $super === VOID ? this.ro(sampleOffset, rawByteOffset, nibble) : $super.ro.call(this, sampleOffset, rawByteOffset, nibble);
  };
  protoOf(SignalSyncPoint).toString = function () {
    return 'SignalSyncPoint(sampleOffset=' + this.dl_1 + ', rawByteOffset=' + this.el_1 + ', nibble=' + this.fl_1.toString() + ')';
  };
  protoOf(SignalSyncPoint).hashCode = function () {
    var result = this.dl_1;
    result = imul(result, 31) + this.el_1 | 0;
    result = imul(result, 31) + this.fl_1.hashCode() | 0;
    return result;
  };
  protoOf(SignalSyncPoint).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SignalSyncPoint))
      return false;
    if (!(this.dl_1 === other.dl_1))
      return false;
    if (!(this.el_1 === other.el_1))
      return false;
    if (!this.fl_1.equals(other.fl_1))
      return false;
    return true;
  };
  function OldSignalDecoding(rawBytes, rawByteMappings, syncPoints, sampleRate, inputSampleCount) {
    this.jo_1 = rawBytes;
    this.ko_1 = sampleRate;
    this.lo_1 = inputSampleCount;
    this.mo_1 = toList(rawByteMappings);
    this.no_1 = toList(syncPoints);
  }
  function SignalNibble_LOW_getInstance() {
    static_init_10();
    return SignalNibble_LOW_instance;
  }
  function SignalNibble_HIGH_getInstance() {
    static_init_10();
    return SignalNibble_HIGH_instance;
  }
  function writeByte($this, target, start, value) {
    var offset = writeZero($this, target, start);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 4)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        offset = writeBit(OldSignalEncoder_instance, target, offset, !((value & 1 << index) === 0));
      }
       while (inductionVariable < 4);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 4)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        offset = writeOne(OldSignalEncoder_instance, target, offset);
      }
       while (inductionVariable_0 < 4);
    offset = writeZero($this, target, offset);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 4)
      do {
        var index_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        offset = writeBit(OldSignalEncoder_instance, target, offset, !((value & 1 << (index_1 + 4 | 0)) === 0));
      }
       while (inductionVariable_1 < 4);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < 5)
      do {
        var index_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        offset = writeOne(OldSignalEncoder_instance, target, offset);
      }
       while (inductionVariable_2 < 5);
    return offset;
  }
  function writeBit($this, target, start, one) {
    return one ? writeOne($this, target, start) : writeZero($this, target, start);
  }
  function writeOne($this, target, start) {
    var offset = start;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz = offset;
        offset = _unary__edvuaz + 1 | 0;
        target[_unary__edvuaz] = 32512;
        var _unary__edvuaz_0 = offset;
        offset = _unary__edvuaz_0 + 1 | 0;
        target[_unary__edvuaz_0] = -32768;
      }
       while (inductionVariable < 8);
    return offset;
  }
  function writeZero($this, target, start) {
    var offset = start;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 4)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz = offset;
        offset = _unary__edvuaz + 1 | 0;
        target[_unary__edvuaz] = 32512;
        var _unary__edvuaz_0 = offset;
        offset = _unary__edvuaz_0 + 1 | 0;
        target[_unary__edvuaz_0] = 32512;
        var _unary__edvuaz_1 = offset;
        offset = _unary__edvuaz_1 + 1 | 0;
        target[_unary__edvuaz_1] = -32768;
        var _unary__edvuaz_2 = offset;
        offset = _unary__edvuaz_2 + 1 | 0;
        target[_unary__edvuaz_2] = -32768;
      }
       while (inductionVariable < 4);
    return offset;
  }
  function OldSignalEncoder() {
    this.so_1 = 8000;
    this.to_1 = 16;
    this.uo_1 = 19;
    this.vo_1 = 304;
    this.wo_1 = 1024;
    this.xo_1 = 16384;
    this.yo_1 = 32512;
    this.zo_1 = -32768;
  }
  protoOf(OldSignalEncoder).ap = function (payload) {
    return this.ep(new RawTransferByteSequence(payload.dp()));
  };
  protoOf(OldSignalEncoder).ep = function (rawBytes) {
    var raw = rawBytes.rm();
    var sampleCount = add(new Long(16384, 0), multiply(fromInt(raw.length), new Long(304, 0)));
    if (compare(sampleCount, new Long(2147483647, 0)) > 0) {
      return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_SIGNAL_ENCODE_getInstance(), CodecDiagnosticCode_INVALID_ARGUMENT_getInstance(), 'OLD signal exceeds the supported PCM sample count')));
    }
    var samples = new Int16Array(convertToInt(sampleCount));
    var sampleOffset = 0;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 1024)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sampleOffset = writeOne(OldSignalEncoder_instance, samples, sampleOffset);
      }
       while (inductionVariable < 1024);
    var mappings = ArrayList_init_$Create$(raw.length);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var inductionVariable_0 = 0;
    var last = raw.length;
    while (inductionVariable_0 < last) {
      var item = raw[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      var frameStart = sampleOffset;
      sampleOffset = writeByte(OldSignalEncoder_instance, samples, sampleOffset, item & 255);
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new CodecDataMapping(new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), _unary__edvuaz, 1), new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), frameStart, 304), 'raw-byte-frame');
      mappings.i(element);
    }
    // Inline function 'kotlin.check' call
    if (!(sampleOffset === samples.length)) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    return new Success_13(new OldSignalEncoding(new PcmSampleSequence(samples), mappings));
  };
  var OldSignalEncoder_instance;
  function OldSignalEncoder_getInstance() {
    return OldSignalEncoder_instance;
  }
  function OldSignalEncoding(samples, rawByteMappings) {
    this.fp_1 = samples;
    this.gp_1 = 8000;
    this.hp_1 = toList(rawByteMappings);
  }
  function OldTransferChecksum() {
    this.km_1 = 8;
    this.lm_1 = 80;
  }
  protoOf(OldTransferChecksum).mm = function (value) {
    // Inline function 'kotlin.require' call
    if (!(0 <= value ? value <= 255 : false)) {
      var message = 'Nibble swap value must be one byte';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return (value >>> 4 | 0 | value << 4) & 255;
  };
  protoOf(OldTransferChecksum).om = function (logicalBytes) {
    var accumulator = new OldChecksumAccumulator();
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = logicalBytes.rm();
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      accumulator.nm(element & 255);
    }
    return accumulator.im_1;
  };
  protoOf(OldTransferChecksum).pn = function (logicalBytes) {
    var logical = logicalBytes.rm();
    var fullChunkCount = logical.length / 8 | 0;
    var raw = new Int8Array(logical.length + fullChunkCount | 0);
    var accumulator = new OldChecksumAccumulator();
    var logicalOffset = 0;
    var rawOffset = 0;
    while (logicalOffset < logical.length) {
      if ((logicalOffset % 80 | 0) === 0) {
        accumulator.jm();
      }
      // Inline function 'kotlin.comparisons.minOf' call
      var b = logical.length - logicalOffset | 0;
      var chunkLength = Math.min(8, b);
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < chunkLength)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var value = logical[logicalOffset + index | 0] & 255;
          accumulator.nm(value);
          var _unary__edvuaz = rawOffset;
          rawOffset = _unary__edvuaz + 1 | 0;
          raw[_unary__edvuaz] = toByte(OldTransferChecksum_instance.mm(value));
        }
         while (inductionVariable < chunkLength);
      logicalOffset = logicalOffset + chunkLength | 0;
      if (chunkLength === 8) {
        var _unary__edvuaz_0 = rawOffset;
        rawOffset = _unary__edvuaz_0 + 1 | 0;
        raw[_unary__edvuaz_0] = toByte(this.mm(accumulator.im_1));
      }
    }
    // Inline function 'kotlin.check' call
    if (!(rawOffset === raw.length)) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    return new RawTransferByteSequence(raw);
  };
  var OldTransferChecksum_instance;
  function OldTransferChecksum_getInstance() {
    return OldTransferChecksum_instance;
  }
  function OldChecksumAccumulator() {
    this.im_1 = 0;
  }
  protoOf(OldChecksumAccumulator).jm = function () {
    this.im_1 = 0;
  };
  protoOf(OldChecksumAccumulator).nm = function (byte) {
    // Inline function 'kotlin.require' call
    if (!(0 <= byte ? byte <= 255 : false)) {
      var message = 'OLD checksum input must be one byte';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    this.im_1 = this.im_1 + ((byte >>> 4 | 0) & 15) | 0;
    if (this.im_1 > 255)
      this.im_1 = (this.im_1 + 1 | 0) & 255;
    this.im_1 = (this.im_1 + (byte & 15) | 0) & 255;
  };
  function encodePayload($this, payload) {
    var diagnostics = toMutableList(payload.po_1);
    var result = OldSignalEncoder_instance.ap(payload.oo_1.un_1);
    var tmp;
    if (result instanceof Failure_13) {
      return failureWith($this, diagnostics, result);
    } else {
      if (result instanceof Success_13) {
        // Inline function 'kotlin.also' call
        var this_0 = result.oo_1;
        // Inline function 'kotlin.collections.plusAssign' call
        var elements = result.po_1;
        addAll(diagnostics, elements);
        tmp = this_0;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var signal = tmp;
    var result_0 = PcmWavWriter_instance.jp(signal);
    var tmp_0;
    if (result_0 instanceof Failure_13) {
      return failureWith($this, diagnostics, result_0);
    } else {
      if (result_0 instanceof Success_13) {
        // Inline function 'kotlin.also' call
        var this_1 = result_0.oo_1;
        // Inline function 'kotlin.collections.plusAssign' call
        var elements_0 = result_0.po_1;
        addAll(diagnostics, elements_0);
        tmp_0 = this_1;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var wav = tmp_0;
    return new Success_13(new OldWavEncoding(payload.oo_1, signal, wav), diagnostics);
  }
  function failureWith($this, previousDiagnostics, failure) {
    return new Failure_13(plus(previousDiagnostics, failure.qo_1));
  }
  function OldWavCodec() {
  }
  protoOf(OldWavCodec).nn = function (filename, body, passwordProtected) {
    var result = OldPayloadEncoder_instance.nn(filename, body, passwordProtected);
    var tmp;
    if (result instanceof Failure_13) {
      return result;
    } else {
      if (result instanceof Success_13) {
        tmp = result;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var payload = tmp;
    return encodePayload(this, payload);
  };
  protoOf(OldWavCodec).kp = function (filename, body, passwordProtected, $super) {
    passwordProtected = passwordProtected === VOID ? false : passwordProtected;
    return $super === VOID ? this.nn(filename, body, passwordProtected) : $super.nn.call(this, filename, body, passwordProtected);
  };
  protoOf(OldWavCodec).tn = function (filename, startAddress, body) {
    var result = OldPayloadEncoder_instance.tn(filename, startAddress, body);
    var tmp;
    if (result instanceof Failure_13) {
      return result;
    } else {
      if (result instanceof Success_13) {
        tmp = result;
      } else {
        noWhenBranchMatchedException();
      }
    }
    var payload = tmp;
    return encodePayload(this, payload);
  };
  var OldWavCodec_instance;
  function OldWavCodec_getInstance() {
    return OldWavCodec_instance;
  }
  function OldWavEncoding(payload, signal, wav) {
    this.lp_1 = payload;
    this.mp_1 = signal;
    this.np_1 = wav;
  }
  protoOf(OldWavEncoding).toString = function () {
    return 'OldWavEncoding(payload=' + toString(this.lp_1) + ', signal=' + toString(this.mp_1) + ', wav=' + toString(this.np_1) + ')';
  };
  protoOf(OldWavEncoding).hashCode = function () {
    var result = hashCode(this.lp_1);
    result = imul(result, 31) + hashCode(this.mp_1) | 0;
    result = imul(result, 31) + hashCode(this.np_1) | 0;
    return result;
  };
  protoOf(OldWavEncoding).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof OldWavEncoding))
      return false;
    if (!equals(this.lp_1, other.lp_1))
      return false;
    if (!equals(this.mp_1, other.mp_1))
      return false;
    if (!equals(this.np_1, other.np_1))
      return false;
    return true;
  };
  function parseFormat($this, bytes, offset, length) {
    if (length < 16)
      return truncated($this, 'WAV fmt chunk is shorter than 16 bytes', offset, length);
    var encodingCode = readU16Le($this, bytes, offset);
    if (!(encodingCode === WavAudioEncoding_PCM_getInstance().qp_1)) {
      return unsupported($this, 'WAV encoding ' + encodingCode + ' is not PCM', offset, 2);
    }
    var channelCount = readU16Le($this, bytes, offset + 2 | 0);
    if (!(1 <= channelCount ? channelCount <= 2 : false)) {
      return unsupported($this, 'WAV channel count ' + channelCount + ' is not supported', offset + 2 | 0, 2);
    }
    var sampleRateLong = readU32Le($this, bytes, offset + 4 | 0);
    if (!(compare(new Long(1, 0), sampleRateLong) <= 0 ? compare(sampleRateLong, new Long(48000, 0)) <= 0 : false)) {
      return unsupported($this, 'WAV sample rate ' + sampleRateLong.toString() + ' Hz is not supported', offset + 4 | 0, 4);
    }
    var bitsPerSample = readU16Le($this, bytes, offset + 14 | 0);
    if (!(bitsPerSample === 8) && !(bitsPerSample === 16)) {
      return unsupported($this, 'WAV ' + bitsPerSample + '-bit PCM is not supported', offset + 14 | 0, 2);
    }
    var blockAlign = readU16Le($this, bytes, offset + 12 | 0);
    var expectedBlockAlign = imul(channelCount, bitsPerSample / 8 | 0);
    if (!(blockAlign === expectedBlockAlign)) {
      return invalid($this, 'WAV block alignment does not match its PCM format', offset + 12 | 0, 2);
    }
    return new Success_13(new WavPcmFormat(convertToInt(sampleRateLong), channelCount, bitsPerSample));
  }
  function invalid($this, message, offset, length) {
    return failure_7($this, CodecDiagnosticCode_INVALID_HEADER_getInstance(), message, offset, length);
  }
  function truncated($this, message, offset, length) {
    return failure_7($this, CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), message, offset, length);
  }
  function unsupported($this, message, offset, length) {
    return failure_7($this, CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance(), message, offset, length);
  }
  function failure_7($this, code, message, offset, length) {
    return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_WAV_CONTAINER_getInstance(), code, message, new CodecDataRange(CodecDataKind_WAV_BYTES_getInstance(), offset, length))));
  }
  function matchesAscii($this, bytes, offset, expected) {
    var tmp0 = get_indices(expected);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var inductionVariable = tmp0.u_1;
      var last = tmp0.v_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          var tmp_0 = bytes[offset + it | 0] & 255;
          // Inline function 'kotlin.code' call
          var this_0 = charCodeAt(expected, it);
          if (!(tmp_0 === Char__toInt_impl_vasixd(this_0))) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
         while (!(element === last));
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  function ascii($this, bytes, offset, length) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$_0(length);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this_0.u6(numberToChar(bytes[offset + index | 0] & 255));
      }
       while (inductionVariable < length);
    return this_0.toString();
  }
  function readU16Le($this, bytes, offset) {
    return bytes[offset] & 255 | (bytes[offset + 1 | 0] & 255) << 8;
  }
  function readU32Le($this, bytes, offset) {
    return bitwiseOr(bitwiseOr(bitwiseOr(bitwiseAnd(fromInt(bytes[offset]), new Long(255, 0)), shiftLeft(bitwiseAnd(fromInt(bytes[offset + 1 | 0]), new Long(255, 0)), 8)), shiftLeft(bitwiseAnd(fromInt(bytes[offset + 2 | 0]), new Long(255, 0)), 16)), shiftLeft(bitwiseAnd(fromInt(bytes[offset + 3 | 0]), new Long(255, 0)), 24));
  }
  function PcmWavReader() {
    this.rp_1 = 12;
    this.sp_1 = 8;
    this.tp_1 = 16;
    this.up_1 = 48000;
  }
  protoOf(PcmWavReader).vp = function (input) {
    var bytes = input.rm();
    if (bytes.length < 12)
      return truncated(this, 'WAV is shorter than its RIFF header', 0, bytes.length);
    if (!matchesAscii(this, bytes, 0, 'RIFF'))
      return invalid(this, 'WAV RIFF signature is missing', 0, 4);
    if (!matchesAscii(this, bytes, 8, 'WAVE'))
      return invalid(this, 'WAV WAVE signature is missing', 8, 4);
    var riffSize = readU32Le(this, bytes, 4);
    var declaredEnd = add(new Long(8, 0), riffSize);
    if (compare(declaredEnd, new Long(12, 0)) < 0)
      return invalid(this, 'WAV RIFF size is invalid', 4, 4);
    if (compare(declaredEnd, fromInt(bytes.length)) > 0) {
      return truncated(this, 'WAV is shorter than its declared RIFF size', bytes.length, 0);
    }
    var offset = 12;
    var format = null;
    var data = null;
    var dataOffset = -1;
    while (compare(fromInt(offset), declaredEnd) < 0) {
      // Inline function 'kotlin.Long.plus' call
      var this_0 = fromInt(offset);
      var tmp$ret$0 = add(this_0, fromInt(8));
      if (compare(tmp$ret$0, declaredEnd) > 0) {
        var tmp = offset;
        // Inline function 'kotlin.Long.minus' call
        var other = offset;
        var tmp$ret$1 = subtract(declaredEnd, fromInt(other));
        return truncated(this, 'WAV contains a truncated chunk header', tmp, convertToInt(tmp$ret$1));
      }
      var chunkId = ascii(this, bytes, offset, 4);
      var chunkLength = readU32Le(this, bytes, offset + 4 | 0);
      if (compare(chunkLength, new Long(2147483647, 0)) > 0) {
        return invalid(this, 'WAV chunk is too large', offset + 4 | 0, 4);
      }
      var chunkDataOffset = offset + 8 | 0;
      var chunkEnd = add(fromInt(chunkDataOffset), chunkLength);
      if (compare(chunkEnd, declaredEnd) > 0) {
        return truncated(this, 'WAV chunk exceeds the declared RIFF size', chunkDataOffset, 0);
      }
      if (chunkId === 'fmt ') {
        if (!(format == null))
          return invalid(this, 'WAV contains more than one fmt chunk', offset, 4);
        var parsed = parseFormat(this, bytes, chunkDataOffset, convertToInt(chunkLength));
        if (parsed instanceof Failure_13)
          return parsed;
        else {
          if (parsed instanceof Success_13)
            format = parsed.oo_1;
          else {
            noWhenBranchMatchedException();
          }
        }
      } else if (chunkId === 'data') {
        if (!(data == null))
          return invalid(this, 'WAV contains more than one data chunk', offset, 4);
        dataOffset = chunkDataOffset;
        data = copyOfRange(bytes, chunkDataOffset, convertToInt(chunkEnd));
      }
      var paddedEnd = !equalsLong(bitwiseAnd(chunkLength, new Long(1, 0)), new Long(0, 0)) && compare(chunkEnd, declaredEnd) < 0 ? add(chunkEnd, new Long(1, 0)) : chunkEnd;
      if (compare(paddedEnd, declaredEnd) > 0) {
        return truncated(this, 'WAV odd-length chunk is missing its pad byte', convertToInt(chunkEnd), 0);
      }
      offset = convertToInt(paddedEnd);
    }
    var tmp2_elvis_lhs = format;
    var tmp_0;
    if (tmp2_elvis_lhs == null) {
      return invalid(this, 'WAV fmt chunk is missing', 12, 0);
    } else {
      tmp_0 = tmp2_elvis_lhs;
    }
    var parsedFormat = tmp_0;
    var tmp3_elvis_lhs = data;
    var tmp_1;
    if (tmp3_elvis_lhs == null) {
      return invalid(this, 'WAV data chunk is missing', 12, 0);
    } else {
      tmp_1 = tmp3_elvis_lhs;
    }
    var pcmData = tmp_1;
    var bytesPerSample = parsedFormat.zp_1 / 8 | 0;
    var frameSize = imul(parsedFormat.yp_1, bytesPerSample);
    if (!((pcmData.length % frameSize | 0) === 0)) {
      return invalid(this, 'WAV data does not contain complete sample frames', dataOffset, pcmData.length);
    }
    var tmp_2;
    if (compare(declaredEnd, fromInt(bytes.length)) < 0) {
      tmp_2 = listOf(new CodecDiagnostic(CodecDiagnosticSeverity_WARNING_getInstance(), CodecStage_WAV_CONTAINER_getInstance(), CodecDiagnosticCode_TRAILING_DATA_getInstance(), 'WAV has ' + (bytes.length - convertToInt(declaredEnd) | 0) + ' byte(s) after its RIFF container', new CodecDataRange(CodecDataKind_WAV_BYTES_getInstance(), convertToInt(declaredEnd), bytes.length - convertToInt(declaredEnd) | 0)));
    } else {
      tmp_2 = emptyList();
    }
    var diagnostics = tmp_2;
    return new Success_13(new WavPcmData(parsedFormat, pcmData, dataOffset), diagnostics);
  };
  var PcmWavReader_instance;
  function PcmWavReader_getInstance() {
    return PcmWavReader_instance;
  }
  function WavPcmData(format, data, dataOffset) {
    this.bq_1 = format;
    this.cq_1 = dataOffset;
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.dq_1 = data.slice();
  }
  protoOf(WavPcmData).eq = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.dq_1.slice();
  };
  function PcmNormalizer() {
  }
  protoOf(PcmNormalizer).fq = function (input) {
    var format = input.bq_1;
    var data = input.eq();
    var bytesPerSample = format.zp_1 / 8 | 0;
    var frameSize = imul(format.yp_1, bytesPerSample);
    var samples = new Int16Array(data.length / frameSize | 0);
    // Inline function 'kotlin.collections.forEach' call
    var progression = get_indices_1(samples);
    var inductionVariable = progression.u_1;
    var last = progression.v_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var frame = element;
        var frameOffset = imul(frame, frameSize);
        var left = PcmNormalizer_instance.gq(data, frameOffset, format.zp_1);
        var tmp;
        if (format.yp_1 === 1) {
          tmp = left;
        } else {
          var right = PcmNormalizer_instance.gq(data, frameOffset + bytesPerSample | 0, format.zp_1);
          tmp = (left + right | 0) / 2 | 0;
        }
        var mono = tmp;
        samples[frame] = toShort(mono);
      }
       while (!(element === last));
    return new Success_13(new NormalizedPcmData(format.xp_1, new PcmSampleSequence(samples)));
  };
  protoOf(PcmNormalizer).gq = function (data, offset, bitsPerSample) {
    var tmp;
    if (bitsPerSample === 8) {
      tmp = imul((data[offset] & 255) - 128 | 0, 256);
    } else {
      var unsigned = data[offset] & 255 | (data[offset + 1 | 0] & 255) << 8;
      tmp = unsigned >= 32768 ? unsigned - 65536 | 0 : unsigned;
    }
    return tmp;
  };
  var PcmNormalizer_instance;
  function PcmNormalizer_getInstance() {
    return PcmNormalizer_instance;
  }
  function NormalizedPcmData(sampleRate, samples) {
    this.go_1 = sampleRate;
    this.ho_1 = samples;
  }
  function failure_8($this, message) {
    return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_WAV_CONTAINER_getInstance(), CodecDiagnosticCode_INVALID_ARGUMENT_getInstance(), message)));
  }
  function writeAscii($this, target, offset, value) {
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(value)) {
      var item = charSequenceGet(value, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp = offset + _unary__edvuaz | 0;
      // Inline function 'kotlin.code' call
      var tmp$ret$2 = Char__toInt_impl_vasixd(item);
      target[tmp] = toByte(tmp$ret$2);
    }
  }
  function writeU16Le($this, target, offset, value) {
    target[offset] = toByte(value);
    target[offset + 1 | 0] = toByte(value >>> 8 | 0);
  }
  function writeU32Le($this, target, offset, value) {
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 4)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        target[offset + index | 0] = convertToByte(shiftRightUnsigned(value, imul(index, 8)));
      }
       while (inductionVariable < 4);
  }
  function PcmWavWriter() {
    this.ip_1 = 44;
  }
  protoOf(PcmWavWriter).jp = function (signal) {
    return this.hq(signal.gp_1, signal.fp_1);
  };
  protoOf(PcmWavWriter).hq = function (sampleRate, samples) {
    if (sampleRate <= 0)
      return failure_8(this, 'WAV sample rate must be positive');
    var dataLength = samples.m();
    var fileSize = add(new Long(44, 0), fromInt(dataLength));
    if (compare(fileSize, new Long(2147483647, 0)) > 0 || compare(add(fromInt(dataLength), new Long(36, 0)), new Long(-1, 0)) > 0) {
      return failure_8(this, 'WAV data exceeds the supported RIFF size');
    }
    var output = new Int8Array(convertToInt(fileSize));
    writeAscii(this, output, 0, 'RIFF');
    writeU32Le(this, output, 4, add(fromInt(dataLength), new Long(36, 0)));
    writeAscii(this, output, 8, 'WAVE');
    writeAscii(this, output, 12, 'fmt ');
    writeU32Le(this, output, 16, new Long(16, 0));
    writeU16Le(this, output, 20, WavAudioEncoding_PCM_getInstance().qp_1);
    writeU16Le(this, output, 22, 1);
    writeU32Le(this, output, 24, fromInt(sampleRate));
    writeU32Le(this, output, 28, fromInt(sampleRate));
    writeU16Le(this, output, 32, 1);
    writeU16Le(this, output, 34, 8);
    writeAscii(this, output, 36, 'data');
    writeU32Le(this, output, 40, fromInt(dataLength));
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var indexedObject = samples.qk();
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var item = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      output[44 + _unary__edvuaz | 0] = toByte(coerceIn((item >> 8) + 128 | 0, 0, 255));
    }
    return new Success_13(new WavEncoding(new WavByteSequence(output), new WavPcmFormat(sampleRate, 1, 8), new CodecDataMapping(new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), 0, samples.m()), new CodecDataRange(CodecDataKind_WAV_BYTES_getInstance(), 44, dataLength), 'pcm-data')));
  };
  var PcmWavWriter_instance;
  function PcmWavWriter_getInstance() {
    return PcmWavWriter_instance;
  }
  function WavEncoding(bytes, format, pcmMapping) {
    this.iq_1 = bytes;
    this.jq_1 = format;
    this.kq_1 = pcmMapping;
  }
  function validateBody($this, body) {
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (body.length === 0) {
      tmp = true;
    } else {
      tmp = body.length > 65536;
    }
    if (tmp)
      return to(0, 'S1 BASIC body must contain 1..65536 bytes of line records');
    var cursor = 0;
    while (cursor < body.length) {
      if ((cursor + 3 | 0) > body.length)
        return to(cursor, 'S1 BASIC line header is truncated');
      var number = imul(body[cursor] & 255, 256) + (body[cursor + 1 | 0] & 255) | 0;
      var length = body[cursor + 2 | 0] & 255;
      if (!(1 <= number ? number <= 65279 : false) || length === 0)
        return to(cursor, 'S1 BASIC line number or length is invalid');
      if (((cursor + 3 | 0) + length | 0) > body.length)
        return to(cursor, 'S1 BASIC line is truncated');
      cursor = cursor + (3 + length | 0) | 0;
      if (!(body[cursor - 1 | 0] === 13))
        return to(cursor - 1 | 0, 'S1 BASIC line must end with 0D');
    }
    return null;
  }
  function checksum($this, bytes) {
    var sum = 0;
    var inductionVariable = 0;
    var last = bytes.length;
    while (inductionVariable < last) {
      var byte = bytes[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var value = byte & 255;
      sum = sum + (value & 15) | 0;
      if (sum > 255)
        sum = (sum + 1 | 0) & 255;
      sum = (sum + (value >>> 4 | 0) | 0) & 255;
    }
    return swap($this, sum);
  }
  function swap($this, value) {
    return value >>> 4 | 0 | (value & 15) << 4;
  }
  function checksumFailure_0($this, data, raw, offset) {
    var expected = checksum($this, data);
    var actual = raw[offset] & 255;
    if (actual === expected)
      return null;
    var tmp = CodecDiagnosticSeverity_ERROR_getInstance();
    var tmp_0 = CodecStage_TRANSFER_DECODE_getInstance();
    var tmp_1 = CodecDiagnosticCode_CHECKSUM_MISMATCH_getInstance();
    var tmp_2 = new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), offset, 1);
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = toString_0(expected, 16).toUpperCase();
    var tmp_3 = to('expected', padStart(tmp$ret$0, 2, _Char___init__impl__6a9atx(48)));
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = toString_0(actual, 16).toUpperCase();
    return new Failure_13(listOf(new CodecDiagnostic(tmp, tmp_0, tmp_1, 'S1 BASIC checksum mismatch', tmp_2, mapOf([tmp_3, to('actual', padStart(tmp$ret$2, 2, _Char___init__impl__6a9atx(48)))]))));
  }
  function failure_9($this, stage, code, message, offset, length, kind) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? 0 : length;
    kind = kind === VOID ? CodecDataKind_RAW_BYTES_getInstance() : kind;
    return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), stage, code, message, new CodecDataRange(kind, offset, length))));
  }
  function decodeTyped$fail(code, message, offset, length) {
    length = length === VOID ? 0 : length;
    return failure_9(S1BasicCodec_instance, CodecStage_TRANSFER_DECODE_getInstance(), code, message, offset, length);
  }
  function decodeTyped$read(chunk, cursor, raw, error, mappings, logical) {
    if (chunk.m() === 120) {
      if (cursor._v >= raw.length) {
        error._v = decodeTyped$fail(CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'S1 BASIC chunk checksum is missing', cursor._v);
        return null;
      }
      var tmp0_safe_receiver = checksumFailure_0(S1BasicCodec_instance, toByteArray(chunk), raw, cursor._v);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        error._v = tmp0_safe_receiver;
        return null;
      }
      cursor._v = cursor._v + 1 | 0;
      chunk.j3();
    }
    if (cursor._v >= raw.length) {
      error._v = decodeTyped$fail(CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'S1 BASIC line is truncated', cursor._v);
      return null;
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var element = raw[cursor._v];
    chunk.i(element);
    var value = swap(S1BasicCodec_instance, raw[cursor._v] & 255);
    var tmp = CodecDataKind_RAW_BYTES_getInstance();
    var _unary__edvuaz = cursor._v;
    cursor._v = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.collections.plusAssign' call
    var element_0 = new CodecDataMapping(new CodecDataRange(tmp, _unary__edvuaz, 1), new CodecDataRange(CodecDataKind_LOGICAL_BYTES_getInstance(), logical.m(), 1), 'body-data');
    mappings.i(element_0);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = toByte(value);
    logical.i(element_1);
    return value;
  }
  function S1BasicCodec() {
  }
  protoOf(S1BasicCodec).lq = function (filename, body, passwordProtected) {
    return this.mq(filename, body, passwordProtected ? 23 : 7);
  };
  protoOf(S1BasicCodec).nq = function (filename, body, passwordProtected, $super) {
    passwordProtected = passwordProtected === VOID ? false : passwordProtected;
    return $super === VOID ? this.lq(filename, body, passwordProtected) : $super.lq.call(this, filename, body, passwordProtected);
  };
  protoOf(S1BasicCodec).mq = function (filename, body, type) {
    var tmp;
    if (filename.length > 7) {
      tmp = true;
    } else {
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.text.any' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(filename)) {
          var element = charSequenceGet(filename, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          // Inline function 'kotlin.code' call
          var containsArg = Char__toInt_impl_vasixd(element);
          if (!(32 <= containsArg ? containsArg <= 126 : false)) {
            tmp$ret$0 = true;
            break $l$block;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    }
    if (tmp)
      return failure_9(this, CodecStage_TRANSFER_ENCODE_getInstance(), CodecDiagnosticCode_INVALID_ARGUMENT_getInstance(), 'S1 BASIC filename must contain at most seven printable ASCII characters');
    var logical = body.rm();
    var tmp0_safe_receiver = validateBody(this, logical);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return failure_9(S1BasicCodec_instance, CodecStage_TRANSFER_ENCODE_getInstance(), CodecDiagnosticCode_INVALID_ARGUMENT_getInstance(), tmp0_safe_receiver.h9_1, tmp0_safe_receiver.g9_1, 0, CodecDataKind_LOGICAL_BYTES_getInstance());
    }
    var raw = new Int8Array(((10 + logical.length | 0) + ((logical.length - 1 | 0) / 120 | 0) | 0) + 3 | 0);
    raw[0] = toByte(type);
    // Inline function 'kotlin.text.reversed' call
    var this_0 = padEnd(filename, 7, _Char___init__impl__6a9atx(0));
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var indexedObject = toString(reversed(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    var inductionVariable_0 = 0;
    while (inductionVariable_0 < charSequenceLength(indexedObject)) {
      var item = charSequenceGet(indexedObject, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp_0 = _unary__edvuaz + 1 | 0;
      // Inline function 'kotlin.code' call
      var tmp$ret$8 = Char__toInt_impl_vasixd(item);
      raw[tmp_0] = toByte(tmp$ret$8);
    }
    raw[8] = -11;
    raw[9] = toByte(checksum(this, copyOfRange(raw, 1, 9)));
    // Inline function 'kotlin.collections.mutableListOf' call
    var mappings = ArrayList_init_$Create$_0();
    var offset = 0;
    var cursor = 10;
    var lastStart = cursor;
    while (offset < logical.length) {
      // Inline function 'kotlin.comparisons.minOf' call
      var b = logical.length - offset | 0;
      var length = Math.min(120, b);
      lastStart = cursor;
      // Inline function 'kotlin.repeat' call
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < length)
        do {
          var index_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          raw[cursor + index_0 | 0] = toByte(swap(S1BasicCodec_instance, logical[offset + index_0 | 0] & 255));
        }
         while (inductionVariable_1 < length);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new CodecDataMapping(new CodecDataRange(CodecDataKind_LOGICAL_BYTES_getInstance(), offset, length), new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), cursor, length), 'body-data');
      mappings.i(element_0);
      cursor = cursor + length | 0;
      offset = offset + length | 0;
      if (offset < logical.length) {
        raw[cursor] = toByte(checksum(this, copyOfRange(raw, lastStart, cursor)));
        cursor = cursor + 1 | 0;
      }
    }
    var _unary__edvuaz_0 = cursor;
    cursor = _unary__edvuaz_0 + 1 | 0;
    raw[_unary__edvuaz_0] = -1;
    var tail = checksum(this, copyOfRange(raw, lastStart, cursor));
    var _unary__edvuaz_1 = cursor;
    cursor = _unary__edvuaz_1 + 1 | 0;
    raw[_unary__edvuaz_1] = -1;
    raw[cursor] = toByte(tail);
    return new Success_13(new S1BasicEncoding(new RawTransferByteSequence(raw), filename, mappings, type === 23));
  };
  protoOf(S1BasicCodec).pm = function (input) {
    return this.pq(input, input.m() > 0 && input.oq(0) === 23 ? 23 : 7);
  };
  protoOf(S1BasicCodec).pq = function (input, type) {
    var raw = input.rm();
    if (raw.length < 10)
      return decodeTyped$fail(CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'S1 BASIC header is truncated', 0, raw.length);
    if (!(raw[0] === toByte(type)))
      return decodeTyped$fail(CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance(), 'Expected S1 BASIC type 07', 0, 1);
    if (!(raw[8] === -11))
      return decodeTyped$fail(CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 BASIC filename terminator is missing', 8, 1);
    var tmp0_safe_receiver = checksumFailure_0(this, copyOfRange(raw, 1, 9), raw, 9);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var nameBytes = reversed_0(copyOfRange(raw, 1, 8));
    var padding = false;
    var iterator = nameBytes.j();
    var index = 0;
    while (iterator.k()) {
      var index_0 = index;
      index = index + 1 | 0;
      var byte = iterator.l();
      var code = byte & 255;
      if (code === 0)
        padding = true;
      else if (padding || !(32 <= code ? code <= 126 : false))
        return decodeTyped$fail(CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 BASIC filename characters or padding are invalid', 7 - index_0 | 0, 1);
    }
    // Inline function 'kotlin.collections.takeWhile' call
    var list = ArrayList_init_$Create$_0();
    var _iterator__ex2g4s = nameBytes.j();
    $l$loop: while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      if (!!(item === 0))
        break $l$loop;
      list.i(item);
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(list, 10));
    var _iterator__ex2g4s_0 = list.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var tmp$ret$6 = new Char(numberToChar(item_0 & 255));
      destination.i(tmp$ret$6);
    }
    var filename = joinToString(destination, '');
    // Inline function 'kotlin.collections.mutableListOf' call
    var logical = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var chunk = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var mappings = ArrayList_init_$Create$_0();
    var cursor = {_v: 10};
    var error = {_v: null};
    $l$loop_0: while ((cursor._v + 1 | 0) >= raw.length || raw[cursor._v] !== -1 || raw[cursor._v + 1 | 0] !== -1) {
      if (cursor._v >= raw.length)
        return decodeTyped$fail(CodecDiagnosticCode_MISSING_TERMINATOR_getInstance(), 'S1 BASIC FF FF footer is missing', cursor._v);
      var start = cursor._v;
      var tmp1_elvis_lhs = decodeTyped$read(chunk, cursor, raw, error, mappings, logical);
      var tmp;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.requireNotNull' call
        var tmp0 = error._v;
        var tmp$ret$11;
        $l$block: {
          // Inline function 'kotlin.requireNotNull' call
          if (tmp0 == null) {
            var message = 'Required value was null.';
            throw IllegalArgumentException_init_$Create$(toString(message));
          } else {
            tmp$ret$11 = tmp0;
            break $l$block;
          }
        }
        return tmp$ret$11;
      } else {
        tmp = tmp1_elvis_lhs;
      }
      var high = tmp;
      var tmp2_elvis_lhs = decodeTyped$read(chunk, cursor, raw, error, mappings, logical);
      var tmp_0;
      if (tmp2_elvis_lhs == null) {
        // Inline function 'kotlin.requireNotNull' call
        var tmp0_0 = error._v;
        var tmp$ret$14;
        $l$block_0: {
          // Inline function 'kotlin.requireNotNull' call
          if (tmp0_0 == null) {
            var message_0 = 'Required value was null.';
            throw IllegalArgumentException_init_$Create$(toString(message_0));
          } else {
            tmp$ret$14 = tmp0_0;
            break $l$block_0;
          }
        }
        return tmp$ret$14;
      } else {
        tmp_0 = tmp2_elvis_lhs;
      }
      var low = tmp_0;
      var tmp3_elvis_lhs = decodeTyped$read(chunk, cursor, raw, error, mappings, logical);
      var tmp_1;
      if (tmp3_elvis_lhs == null) {
        // Inline function 'kotlin.requireNotNull' call
        var tmp0_1 = error._v;
        var tmp$ret$17;
        $l$block_1: {
          // Inline function 'kotlin.requireNotNull' call
          if (tmp0_1 == null) {
            var message_1 = 'Required value was null.';
            throw IllegalArgumentException_init_$Create$(toString(message_1));
          } else {
            tmp$ret$17 = tmp0_1;
            break $l$block_1;
          }
        }
        return tmp$ret$17;
      } else {
        tmp_1 = tmp3_elvis_lhs;
      }
      var length = tmp_1;
      var tmp_2;
      var containsArg = imul(high, 256) + low | 0;
      if (!(1 <= containsArg ? containsArg <= 65279 : false)) {
        tmp_2 = true;
      } else {
        tmp_2 = length === 0;
      }
      if (tmp_2)
        return decodeTyped$fail(CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 BASIC line number or length is invalid', start, cursor._v - start | 0);
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < length)
        do {
          var index_1 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_elvis_lhs = decodeTyped$read(chunk, cursor, raw, error, mappings, logical);
          var tmp_3;
          if (tmp0_elvis_lhs == null) {
            // Inline function 'kotlin.requireNotNull' call
            var tmp0_2 = error._v;
            var tmp$ret$22;
            $l$block_2: {
              // Inline function 'kotlin.requireNotNull' call
              if (tmp0_2 == null) {
                var message_2 = 'Required value was null.';
                throw IllegalArgumentException_init_$Create$(toString(message_2));
              } else {
                tmp$ret$22 = tmp0_2;
                break $l$block_2;
              }
            }
            return tmp$ret$22;
          } else {
            tmp_3 = tmp0_elvis_lhs;
          }
          var value = tmp_3;
          if (index_1 === (length - 1 | 0) && !(value === 13))
            return decodeTyped$fail(CodecDiagnosticCode_MISSING_TERMINATOR_getInstance(), 'S1 BASIC line must end with 0D', cursor._v - 1 | 0, 1);
        }
         while (inductionVariable < length);
      if (logical.m() > 65536)
        return decodeTyped$fail(CodecDiagnosticCode_INVALID_ARGUMENT_getInstance(), 'S1 BASIC body exceeds 65536 bytes', start);
    }
    if (logical.p())
      return decodeTyped$fail(CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 BASIC body must contain a line', cursor._v);
    if ((cursor._v + 2 | 0) >= raw.length)
      return decodeTyped$fail(CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'S1 BASIC tail checksum is missing', raw.length);
    var tmp0_3 = toByteArray(chunk);
    // Inline function 'kotlin.byteArrayOf' call
    // Inline function 'kotlin.collections.plus' call
    var elements = new Int8Array([-1]);
    var tmp$ret$25 = primitiveArrayConcat([tmp0_3, elements]);
    var tmp4_safe_receiver = checksumFailure_0(this, tmp$ret$25, raw, cursor._v + 2 | 0);
    if (tmp4_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp4_safe_receiver;
    }
    cursor._v = cursor._v + 3 | 0;
    var trailer = cursor._v < raw.length && raw[cursor._v] === -1;
    var consumed = cursor._v + (trailer ? 1 : 0) | 0;
    if (!(consumed === raw.length))
      return decodeTyped$fail(CodecDiagnosticCode_TRAILING_DATA_getInstance(), 'S1 BASIC has trailing raw data', consumed, raw.length - consumed | 0);
    return new Success_13(new S1BasicDecoding(filename, new LogicalByteSequence(toByteArray(logical)), cursor._v, trailer, mappings, type === 23));
  };
  protoOf(S1BasicCodec).qq = function (program) {
    if (program.length < 2 || !(first_0(program) === -1) || !(last_1(program) === -1))
      return failure_9(this, CodecStage_PROGRAM_ENCODE_getInstance(), CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 BASIC image must begin and end with FF');
    var body = copyOfRange(program, 1, get_lastIndex(program));
    var tmp0_safe_receiver = validateBody(this, body);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return failure_9(S1BasicCodec_instance, CodecStage_PROGRAM_ENCODE_getInstance(), CodecDiagnosticCode_INVALID_HEADER_getInstance(), tmp0_safe_receiver.h9_1, tmp0_safe_receiver.g9_1, 0, CodecDataKind_LOGICAL_BYTES_getInstance());
    }
    return new Success_13(new LogicalByteSequence(body));
  };
  protoOf(S1BasicCodec).rq = function (body) {
    var bytes = body.rm();
    var tmp0_safe_receiver = validateBody(this, bytes);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return failure_9(S1BasicCodec_instance, CodecStage_PROGRAM_DECODE_getInstance(), CodecDiagnosticCode_INVALID_HEADER_getInstance(), tmp0_safe_receiver.h9_1, tmp0_safe_receiver.g9_1, 0, CodecDataKind_LOGICAL_BYTES_getInstance());
    }
    // Inline function 'kotlin.byteArrayOf' call
    // Inline function 'kotlin.collections.plus' call
    var this_0 = new Int8Array([-1]);
    var tmp0 = primitiveArrayConcat([this_0, bytes]);
    // Inline function 'kotlin.byteArrayOf' call
    // Inline function 'kotlin.collections.plus' call
    var elements = new Int8Array([-1]);
    var tmp$ret$5 = primitiveArrayConcat([tmp0, elements]);
    return new Success_13(new LogicalByteSequence(tmp$ret$5));
  };
  var S1BasicCodec_instance;
  function S1BasicCodec_getInstance() {
    return S1BasicCodec_instance;
  }
  function S1BasicEncoding(rawBytes, filename, bodyMappings, passwordProtected) {
    passwordProtected = passwordProtected === VOID ? false : passwordProtected;
    this.sq_1 = rawBytes;
    this.tq_1 = filename;
    this.uq_1 = passwordProtected;
    this.vq_1 = toList(bodyMappings);
  }
  function S1BasicDecoding(filename, body, consumedRawBytes, physicalTrailer, bodyMappings, passwordProtected) {
    passwordProtected = passwordProtected === VOID ? false : passwordProtected;
    this.wq_1 = filename;
    this.xq_1 = body;
    this.yq_1 = consumedRawBytes;
    this.zq_1 = physicalTrailer;
    this.ar_1 = passwordProtected;
    this.br_1 = toList(bodyMappings);
  }
  function checkSum($this, raw, offset, count, storedAt) {
    var expected = checksum_0($this, raw, offset, count);
    var actual = raw[storedAt] & 255;
    if (actual === expected)
      return null;
    var tmp = CodecDiagnosticSeverity_ERROR_getInstance();
    var tmp_0 = CodecStage_TRANSFER_DECODE_getInstance();
    var tmp_1 = CodecDiagnosticCode_CHECKSUM_MISMATCH_getInstance();
    var tmp_2 = new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), storedAt, 1);
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = toString_0(expected, 16).toUpperCase();
    var tmp_3 = to('expected', padStart(tmp$ret$0, 2, _Char___init__impl__6a9atx(48)));
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = toString_0(actual, 16).toUpperCase();
    return new Failure_13(listOf(new CodecDiagnostic(tmp, tmp_0, tmp_1, 'S1 binary checksum mismatch', tmp_2, mapOf([tmp_3, to('actual', padStart(tmp$ret$2, 2, _Char___init__impl__6a9atx(48)))]))));
  }
  function checksum_0($this, raw, offset, count) {
    var sum = 0;
    var inductionVariable = offset;
    var last = offset + count | 0;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var value = raw[i] & 255;
        sum = sum + (value & 15) | 0;
        if (sum > 255)
          sum = (sum + 1 | 0) & 255;
        sum = (sum + (value >>> 4 | 0) | 0) & 255;
      }
       while (inductionVariable < last);
    return swap_0($this, sum);
  }
  function swap_0($this, value) {
    return value >>> 4 | 0 | (value & 15) << 4;
  }
  function failure_10($this, stage, code, message, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? 0 : length;
    return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), stage, code, message, stage.equals(CodecStage_TRANSFER_DECODE_getInstance()) ? new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), offset, length) : null)));
  }
  function decode$fail(code, message, offset, length) {
    length = length === VOID ? 1 : length;
    return failure_10(S1BinaryCodec_instance, CodecStage_TRANSFER_DECODE_getInstance(), code, message, offset, length);
  }
  function S1BinaryCodec() {
  }
  protoOf(S1BinaryCodec).cr = function (filename, startAddress, body) {
    var tmp;
    var tmp_0;
    var containsArg = body.m();
    if (!(1 <= containsArg ? containsArg <= 65536 : false)) {
      tmp_0 = true;
    } else {
      tmp_0 = !(0 <= startAddress ? startAddress <= 65535 : false);
    }
    if (tmp_0) {
      tmp = true;
    } else {
      var tmp0 = fromInt(startAddress);
      // Inline function 'kotlin.Long.plus' call
      var other = body.m();
      var tmp$ret$0 = add(tmp0, fromInt(other));
      tmp = compare(tmp$ret$0, new Long(65536, 0)) > 0;
    }
    if (tmp) {
      return failure_10(this, CodecStage_TRANSFER_ENCODE_getInstance(), CodecDiagnosticCode_INVALID_ARGUMENT_getInstance(), 'S1 binary requires a nonempty body within the 16-bit address space');
    }
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.text.filter' call
    var tmp0_0 = filename.toUpperCase();
    // Inline function 'kotlin.text.filterTo' call
    var destination = StringBuilder_init_$Create$();
    var inductionVariable = 0;
    var last = charSequenceLength(tmp0_0);
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = charSequenceGet(tmp0_0, index);
        if ((_Char___init__impl__6a9atx(65) <= element ? element <= _Char___init__impl__6a9atx(90) : false) || (_Char___init__impl__6a9atx(48) <= element ? element <= _Char___init__impl__6a9atx(57) : false) || element === _Char___init__impl__6a9atx(32)) {
          destination.u6(element);
        }
      }
       while (inductionVariable < last);
    var tmp$ret$3 = destination.toString();
    var name = take(tmp$ret$3, 7);
    var raw = new Int8Array(((19 + body.m() | 0) + ((body.m() - 1 | 0) / 120 | 0) | 0) + 3 | 0);
    raw[0] = 103;
    // Inline function 'kotlin.text.reversed' call
    var this_0 = padEnd(name, 7, _Char___init__impl__6a9atx(0));
    // Inline function 'kotlin.text.forEachIndexed' call
    var index_0 = 0;
    var indexedObject = toString(reversed(isCharSequence(this_0) ? this_0 : THROW_CCE()));
    var inductionVariable_0 = 0;
    while (inductionVariable_0 < charSequenceLength(indexedObject)) {
      var item = charSequenceGet(indexedObject, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      var tmp_1 = _unary__edvuaz + 1 | 0;
      // Inline function 'kotlin.code' call
      var tmp$ret$9 = Char__toInt_impl_vasixd(item);
      raw[tmp_1] = toByte(tmp$ret$9);
    }
    raw[8] = -11;
    raw[9] = toByte(checksum_0(this, raw, 1, 8));
    raw[14] = toByte(startAddress >>> 8 | 0);
    raw[15] = toByte(startAddress);
    var lengthMinusOne = body.m() - 1 | 0;
    raw[16] = toByte(lengthMinusOne >>> 8 | 0);
    raw[17] = toByte(lengthMinusOne);
    raw[18] = toByte(checksum_0(this, raw, 10, 8));
    var logical = body.rm();
    // Inline function 'kotlin.collections.mutableListOf' call
    var mappings = ArrayList_init_$Create$_0();
    var cursor = 19;
    var offset = 0;
    var lastChunkStart = cursor;
    while (offset < logical.length) {
      // Inline function 'kotlin.comparisons.minOf' call
      var b = logical.length - offset | 0;
      var length = Math.min(120, b);
      lastChunkStart = cursor;
      // Inline function 'kotlin.repeat' call
      var inductionVariable_1 = 0;
      if (inductionVariable_1 < length)
        do {
          var index_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          raw[cursor + index_1 | 0] = toByte(swap_0(S1BinaryCodec_instance, logical[offset + index_1 | 0] & 255));
        }
         while (inductionVariable_1 < length);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new CodecDataMapping(new CodecDataRange(CodecDataKind_LOGICAL_BYTES_getInstance(), offset, length), new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), cursor, length), 'body-data');
      mappings.i(element_0);
      cursor = cursor + length | 0;
      if ((offset + length | 0) < logical.length) {
        var _unary__edvuaz_0 = cursor;
        cursor = _unary__edvuaz_0 + 1 | 0;
        raw[_unary__edvuaz_0] = toByte(checksum_0(this, raw, lastChunkStart, length));
      }
      offset = offset + length | 0;
    }
    var _unary__edvuaz_1 = cursor;
    cursor = _unary__edvuaz_1 + 1 | 0;
    raw[_unary__edvuaz_1] = -1;
    var tail = checksum_0(this, raw, lastChunkStart, cursor - lastChunkStart | 0);
    var _unary__edvuaz_2 = cursor;
    cursor = _unary__edvuaz_2 + 1 | 0;
    raw[_unary__edvuaz_2] = -1;
    raw[cursor] = toByte(tail);
    return new Success_13(new S1BinaryEncoding(new RawTransferByteSequence(raw), name, startAddress, mappings));
  };
  protoOf(S1BinaryCodec).pm = function (input) {
    var raw = input.rm();
    if (raw.length < 19)
      return decode$fail(CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'S1 binary header is truncated', 0, raw.length);
    if (!(raw[0] === 103))
      return decode$fail(CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance(), 'Expected S1 binary type 67', 0);
    if (!(raw[8] === -11))
      return decode$fail(CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 binary filename terminator is missing', 8, 1);
    var _iterator__ex2g4s = listOf_0([to(1, 8), to(10, 8)]).j();
    while (_iterator__ex2g4s.k()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.l();
      var start = _destruct__k2r9zo.i9();
      var count = _destruct__k2r9zo.j9();
      var tmp0_safe_receiver = checkSum(this, raw, start, count, start + count | 0);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        return tmp0_safe_receiver;
      }
    }
    var first = 1;
    while (first < 8 && raw[first] === 0) {
      first = first + 1 | 0;
    }
    var end = 8;
    if (first === 2)
      while (end > first && raw[end - 1 | 0] === 0) {
        end = end - 1 | 0;
      }
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    var inductionVariable = end - 1 | 0;
    var last = first;
    if (last <= inductionVariable)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var c = numberToChar(raw[i] & 255);
        if (!((_Char___init__impl__6a9atx(65) <= c ? c <= _Char___init__impl__6a9atx(90) : false) || (_Char___init__impl__6a9atx(48) <= c ? c <= _Char___init__impl__6a9atx(57) : false) || c === _Char___init__impl__6a9atx(32)))
          return decode$fail(CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 binary filename contains invalid characters or padding', i);
        this_0.u6(c);
      }
       while (!(i === last));
    var name = this_0.toString();
    var address = imul(raw[14] & 255, 256) + (raw[15] & 255) | 0;
    var length = (imul(raw[16] & 255, 256) + (raw[17] & 255) | 0) + 1 | 0;
    // Inline function 'kotlin.Long.plus' call
    var this_1 = fromInt(address);
    var tmp$ret$5 = add(this_1, fromInt(length));
    if (compare(tmp$ret$5, new Long(65536, 0)) > 0)
      return decode$fail(CodecDiagnosticCode_INVALID_HEADER_getInstance(), 'S1 binary metadata exceeds the 16-bit address space', 14, 4);
    var expectedSize = ((19 + length | 0) + ((length - 1 | 0) / 120 | 0) | 0) + 3 | 0;
    if (raw.length < expectedSize)
      return decode$fail(CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'S1 binary body or footer is truncated', raw.length, 0);
    var body = new Int8Array(length);
    // Inline function 'kotlin.collections.mutableListOf' call
    var mappings = ArrayList_init_$Create$_0();
    var cursor = 19;
    var offset = 0;
    var lastChunkStart = cursor;
    while (offset < length) {
      // Inline function 'kotlin.comparisons.minOf' call
      var b = length - offset | 0;
      var count_0 = Math.min(120, b);
      lastChunkStart = cursor;
      // Inline function 'kotlin.repeat' call
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < count_0)
        do {
          var index = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          body[offset + index | 0] = toByte(swap_0(S1BinaryCodec_instance, raw[cursor + index | 0] & 255));
        }
         while (inductionVariable_0 < count_0);
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new CodecDataMapping(new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), cursor, count_0), new CodecDataRange(CodecDataKind_LOGICAL_BYTES_getInstance(), offset, count_0), 'body-data');
      mappings.i(element);
      cursor = cursor + count_0 | 0;
      if ((offset + count_0 | 0) < length) {
        var tmp1_safe_receiver = checkSum(this, raw, lastChunkStart, count_0, cursor);
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          return tmp1_safe_receiver;
        }
        cursor = cursor + 1 | 0;
      }
      offset = offset + count_0 | 0;
    }
    if (!(raw[cursor] === -1) || !(raw[cursor + 1 | 0] === -1))
      return decode$fail(CodecDiagnosticCode_MISSING_TERMINATOR_getInstance(), 'S1 binary FF FF footer is missing', cursor, 2);
    var tmp2_safe_receiver = checkSum(this, raw, lastChunkStart, (cursor - lastChunkStart | 0) + 1 | 0, cursor + 2 | 0);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp2_safe_receiver;
    }
    cursor = cursor + 3 | 0;
    if (raw.length > cursor)
      return decode$fail(CodecDiagnosticCode_TRAILING_DATA_getInstance(), 'S1 binary has trailing raw data', cursor, raw.length - cursor | 0);
    return new Success_13(new S1BinaryDecoding(name, address, new LogicalByteSequence(body), cursor, mappings, copyOfRange(raw, 10, 14)));
  };
  var S1BinaryCodec_instance;
  function S1BinaryCodec_getInstance() {
    return S1BinaryCodec_instance;
  }
  function S1BinaryEncoding(rawBytes, normalizedFilename, startAddress, bodyMappings) {
    this.dr_1 = rawBytes;
    this.er_1 = normalizedFilename;
    this.fr_1 = startAddress;
    this.gr_1 = toList(bodyMappings);
  }
  function S1BinaryDecoding(filename, startAddress, body, consumedRawBytes, bodyMappings, reservedMetadata) {
    reservedMetadata = reservedMetadata === VOID ? new Int8Array(4) : reservedMetadata;
    this.hr_1 = filename;
    this.ir_1 = startAddress;
    this.jr_1 = body;
    this.kr_1 = consumedRawBytes;
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.lr_1 = reservedMetadata.slice();
    this.mr_1 = (this.ir_1 + this.jr_1.m() | 0) - 1 | 0;
    this.nr_1 = toList(bodyMappings);
  }
  function S1BinaryStream_init_$Init$(format, totalFrames, channel, $this) {
    channel = channel === VOID ? null : channel;
    S1BinaryStream.call($this, format, totalFrames, channel, null);
    return $this;
  }
  function S1BinaryStream_init_$Create$(format, totalFrames, channel) {
    return S1BinaryStream_init_$Init$(format, totalFrames, channel, objectCreate(protoOf(S1BinaryStream)));
  }
  function fail($this, code, frame) {
    $this.ls_1 = frame;
    // Inline function 'kotlin.also' call
    var this_0 = new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_SIGNAL_DECODE_getInstance(), code, 'S1 BIN stream: ' + code.toString(), new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), frame, 0))));
    $this.gs_1 = this_0;
    return this_0;
  }
  function appendBlock($this, samples, size) {
    var i = 0;
    while (i < size && $this.gs_1 == null) {
      var tmp0 = size - i | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = $this.yr_1.length - $this.zr_1 | 0;
      var n = Math.min(tmp0, b);
      var tmp = $this;
      var tmp_0;
      var tmp0_safe_receiver = $this.rr_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ns();
      if (tmp1_elvis_lhs == null ? ensureNotNull($this.vr_1).bt(samples) : tmp1_elvis_lhs) {
        tmp_0 = $this.ms_1 + n | 0;
      } else {
        tmp_0 = 0;
      }
      tmp.ms_1 = tmp_0;
      var tmp2 = $this.yr_1;
      var tmp4 = $this.zr_1;
      var tmp6 = i;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = i + n | 0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_1 = samples;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp_1, tmp2, tmp4, tmp6, endIndex);
      $this.zr_1 = $this.zr_1 + n | 0;
      i = i + n | 0;
      if ($this.zr_1 === $this.yr_1.length) {
        compact($this);
      }
    }
  }
  function append($this, sample) {
    if (!($this.gs_1 == null))
      return Unit_instance;
    var _unary__edvuaz = $this.zr_1;
    $this.zr_1 = _unary__edvuaz + 1 | 0;
    $this.yr_1[_unary__edvuaz] = sample;
    if ($this.zr_1 < $this.yr_1.length)
      return Unit_instance;
    compact($this);
  }
  function compact($this) {
    if ($this.ms_1 >= $this.zr_1 && !$this.es_1 && $this.ds_1 < (($this.as_1 + $this.bs_1 | 0) - $this.wr_1 | 0)) {
      $this.cs_1 = 0;
      $this.bs_1 = ($this.yr_1.length - imul(33, $this.xr_1) | 0) + 1 | 0;
    } else {
      drain($this, $this.yr_1, false);
    }
    if (!($this.gs_1 == null))
      return Unit_instance;
    var drop = $this.bs_1 - imul(3, $this.wr_1) | 0;
    // Inline function 'kotlin.check' call
    if (!(drop > 0)) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    var tmp0 = $this.yr_1;
    var tmp2 = $this.yr_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = $this.zr_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, tmp2, 0, drop, endIndex);
    $this.as_1 = $this.as_1 + drop | 0;
    $this.zr_1 = $this.zr_1 - drop | 0;
    $this.bs_1 = $this.bs_1 - drop | 0;
  }
  function original($this, local) {
    return numberToInt(($this.as_1 + local | 0) * $this.or_1.xp_1 / $this.ur_1);
  }
  function drain($this, pcm, eof) {
    if (!eof) {
      var tmp0_safe_receiver = $this.rr_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.ct(pcm);
      }
    }
    $l$loop_3: while ($this.gs_1 == null && $this.bs_1 < pcm.length && (eof || ($this.bs_1 + imul(33, $this.xr_1) | 0) <= pcm.length)) {
      if (!$this.es_1) {
        if ($this.ds_1 < (($this.as_1 + $this.bs_1 | 0) - $this.wr_1 | 0) && abs(pcm[$this.bs_1]) < 1024) {
          $this.cs_1 = 0;
          var limit = eof ? pcm.length : (pcm.length - imul(33, $this.xr_1) | 0) + 1 | 0;
          do {
            $this.bs_1 = $this.bs_1 + 1 | 0;
          }
           while ($this.bs_1 < limit && abs(pcm[$this.bs_1]) < 1024);
          continue $l$loop_3;
        }
        var tmp;
        if ($this.ur_1 === $this.or_1.xp_1) {
          tmp = $this.bs_1;
        } else {
          var tmp0 = $this.wr_1;
          // Inline function 'kotlin.comparisons.maxOf' call
          var b = ($this.bs_1 - imul(2, $this.wr_1) | 0) + 1 | 0;
          tmp = Math.max(tmp0, b);
        }
        var from = tmp;
        var difference = 0;
        var inductionVariable = from;
        var last = $this.bs_1;
        if (inductionVariable <= last)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            difference = difference + abs(pcm[i] - pcm[i - $this.wr_1 | 0]) | 0;
          }
           while (!(i === last));
        difference = difference / (($this.bs_1 - from | 0) + 1 | 0) | 0;
        if (abs(pcm[$this.bs_1]) >= 1024)
          $this.ds_1 = $this.as_1 + $this.bs_1 | 0;
        if ($this.ds_1 < (($this.as_1 + $this.bs_1 | 0) - $this.wr_1 | 0)) {
          $this.cs_1 = 0;
        } else if (difference <= 5120) {
          $this.cs_1 = $this.cs_1 + 1 | 0;
        } else {
          $this.es_1 = $this.cs_1 >= ($this.ur_1 / 8 | 0);
          $this.cs_1 = 0;
        }
        if (!$this.es_1) {
          $this.bs_1 = $this.bs_1 + 1 | 0;
          continue $l$loop_3;
        }
        $this.bs_1 = $this.bs_1 - ($this.wr_1 / 2 | 0) | 0;
      }
      var start = $this.bs_1;
      if (!($this.rr_1 == null) && !eof && (start + 1024 | 0) <= pcm.length && $this.js_1 < $this.hs_1.length) {
        var fast = $this.rr_1.dt(start);
        if (fast >= 0) {
          $this.is_1[$this.js_1] = original($this, start);
          var _unary__edvuaz = $this.js_1;
          $this.js_1 = _unary__edvuaz + 1 | 0;
          $this.hs_1[_unary__edvuaz] = toByte(fast);
          $this.bs_1 = $this.bs_1 + 512 | 0;
          continue $l$loop_3;
        }
      }
      var _destruct__k2r9zo = S1SignalDecoder_instance.et(pcm, start, $this.wr_1, $this.xr_1, $this.ur_1);
      var units = _destruct__k2r9zo.i9();
      var end = _destruct__k2r9zo.j9();
      var tmp_0;
      if ($this.js_1 > 0 && (start + $this.xr_1 | 0) <= pcm.length && drain$symbol(pcm, $this, start, 0) < 0) {
        // Inline function 'kotlin.comparisons.minOf' call
        var b_0 = pcm.length;
        var tmp$ret$1 = Math.min(end, b_0);
        var tmp0_0 = step(numberRangeToNumber(start, tmp$ret$1 - $this.xr_1 | 0), $this.xr_1);
        var tmp$ret$2;
        $l$block_0: {
          // Inline function 'kotlin.collections.none' call
          var tmp_1;
          if (isInterface(tmp0_0, Collection)) {
            tmp_1 = tmp0_0.p();
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp$ret$2 = true;
            break $l$block_0;
          }
          var inductionVariable_0 = tmp0_0.u_1;
          var last_0 = tmp0_0.v_1;
          var step_0 = tmp0_0.w_1;
          if (step_0 > 0 && inductionVariable_0 <= last_0 || (step_0 < 0 && last_0 <= inductionVariable_0))
            do {
              var element = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + step_0 | 0;
              var it = element;
              if (drain$symbol(pcm, $this, it, 0) >= 0) {
                tmp$ret$2 = false;
                break $l$block_0;
              }
            }
             while (!(element === last_0));
          tmp$ret$2 = true;
        }
        tmp_0 = tmp$ret$2;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        $this.es_1 = false;
        $this.cs_1 = 0;
        $this.bs_1 = $this.bs_1 + 1 | 0;
        continue $l$loop_3;
      }
      if (end > pcm.length) {
        var tmp0_1 = until(start + imul(2, $this.wr_1) | 0, pcm.length);
        var tmp$ret$4;
        $l$block_2: {
          // Inline function 'kotlin.collections.any' call
          var tmp_2;
          if (isInterface(tmp0_1, Collection)) {
            tmp_2 = tmp0_1.p();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$4 = false;
            break $l$block_2;
          }
          var inductionVariable_1 = tmp0_1.u_1;
          var last_1 = tmp0_1.v_1;
          if (inductionVariable_1 <= last_1)
            do {
              var element_0 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var it_0 = element_0;
              if (abs(pcm[it_0]) >= 1024) {
                tmp$ret$4 = true;
                break $l$block_2;
              }
            }
             while (!(element_0 === last_1));
          tmp$ret$4 = false;
        }
        if (tmp$ret$4) {
          fail($this, CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), original($this, start));
        }
        return Unit_instance;
      }
      var tmp_3 = 0;
      var tmp_4 = new Int32Array(units);
      while (tmp_3 < units) {
        var tmp_5 = tmp_3;
        tmp_4[tmp_5] = drain$symbol(pcm, $this, start, tmp_5);
        tmp_3 = tmp_3 + 1 | 0;
      }
      var bits = tmp_4;
      var value = S1SignalDecoder_instance.ft(bits);
      if (value == null) {
        var tmp$ret$7;
        $l$block_3: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_2 = 0;
          var last_2 = bits.length;
          while (inductionVariable_2 < last_2) {
            var element_1 = bits[inductionVariable_2];
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            if (element_1 === 0) {
              tmp$ret$7 = true;
              break $l$block_3;
            }
          }
          tmp$ret$7 = false;
        }
        if (tmp$ret$7) {
          fail($this, CodecDiagnosticCode_SYNCHRONIZATION_LOST_getInstance(), original($this, start));
          return Unit_instance;
        }
        $this.es_1 = false;
        $this.cs_1 = 0;
        $this.bs_1 = $this.bs_1 + 1 | 0;
        continue $l$loop_3;
      }
      if ($this.js_1 === $this.hs_1.length) {
        fail($this, CodecDiagnosticCode_TRAILING_DATA_getInstance(), original($this, start));
        return Unit_instance;
      }
      $this.is_1[$this.js_1] = original($this, start);
      var _unary__edvuaz_0 = $this.js_1;
      $this.js_1 = _unary__edvuaz_0 + 1 | 0;
      $this.hs_1[_unary__edvuaz_0] = toByte(value);
      $this.bs_1 = end;
    }
  }
  function S1BinaryStream$appendBlock$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      var tmp0 = p0;
      appendBlock(tmp0, p0_0, p1);
      return Unit_instance;
    }, 2, 0, 3, 'appendBlock', [p0]);
  }
  function drain$symbol($pcm, this$0, at, i) {
    return S1SignalDecoder_instance.gt($pcm, at, i, this$0.xr_1, this$0.ur_1);
  }
  function S1BinaryStream(format, totalFrames, channel, loops) {
    this.or_1 = format;
    this.pr_1 = totalFrames;
    this.qr_1 = channel;
    this.rr_1 = loops;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!listOf_0([8000, 16000, 24000, 32000, 44100, 48000]).m1(this.or_1.xp_1)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    var containsArg = this.or_1.yp_1;
    if (1 <= containsArg ? containsArg <= 2 : false) {
      tmp = listOf_0([8, 16]).m1(this.or_1.zp_1);
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var tmp_0;
    if (this.qr_1 == null) {
      tmp_0 = true;
    } else {
      var containsUpper = this.or_1.yp_1;
      var containsArg_0 = this.qr_1;
      tmp_0 = 0 <= containsArg_0 ? containsArg_0 < containsUpper : false;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp_0) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.pr_1 > 0)) {
      var message_2 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_2));
    }
    this.sr_1 = this.or_1.zp_1 / 8 | 0;
    this.tr_1 = imul(this.sr_1, this.or_1.yp_1);
    this.ur_1 = this.or_1.xp_1 > 32000 ? 16000 : this.or_1.xp_1;
    var tmp_1 = this;
    var tmp_2;
    if (!(this.ur_1 === this.or_1.xp_1) && this.rr_1 == null) {
      tmp_2 = new StreamingFir(this.or_1.xp_1, S1BinaryStream$appendBlock$ref(this));
    } else {
      tmp_2 = null;
    }
    tmp_1.vr_1 = tmp_2;
    this.wr_1 = this.ur_1 / 4000 | 0;
    this.xr_1 = this.ur_1 / 500 | 0;
    this.yr_1 = new Int16Array(8192);
    this.zr_1 = 0;
    this.as_1 = 0;
    this.bs_1 = this.wr_1;
    this.cs_1 = 0;
    this.ds_1 = -this.wr_1 | 0;
    this.es_1 = false;
    this.fs_1 = false;
    this.gs_1 = null;
    this.hs_1 = new Int8Array(66104);
    this.is_1 = new Int32Array(this.hs_1.length);
    this.js_1 = 0;
    this.ks_1 = 0;
    this.ls_1 = null;
    this.ms_1 = 0;
  }
  protoOf(S1BinaryStream).ht = function () {
    this.fs_1 = true;
  };
  protoOf(S1BinaryStream).it = function (frames, firstFrame) {
    // Inline function 'kotlin.check' call
    if (!(!this.fs_1 && this.or_1.zp_1 === 16 && !(this.vr_1 == null))) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(firstFrame === this.ks_1 && (1 <= frames ? frames <= (this.pr_1 - this.ks_1 | 0) : false))) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    if (this.gs_1 == null) {
      this.vr_1.jt(frames);
    }
    this.ks_1 = this.ks_1 + frames | 0;
  };
  protoOf(S1BinaryStream).kt = function (bytes, firstFrame) {
    // Inline function 'kotlin.check' call
    if (!!this.fs_1) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    var tmp;
    var tmp_0;
    if (firstFrame === this.ks_1) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      // Inline function 'kotlin.collections.isEmpty' call
      tmp_0 = !(bytes.length === 0);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = (bytes.length % this.tr_1 | 0) === 0;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!((bytes.length / this.tr_1 | 0) <= (this.pr_1 - this.ks_1 | 0))) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    if (!(this.rr_1 == null)) {
      var offset = 0;
      while (offset < bytes.length && this.gs_1 == null) {
        // Inline function 'kotlin.comparisons.minOf' call
        var b = (bytes.length - offset | 0) / this.tr_1 | 0;
        var count = Math.min(65536, b);
        var tmp_1;
        if (!this.es_1 && this.cs_1 === 0 && this.ds_1 < ((this.as_1 + this.bs_1 | 0) - this.wr_1 | 0)) {
          var tmp_2;
          if (this.ms_1 >= this.zr_1) {
            tmp_2 = true;
          } else {
            var tmp0 = until(0, this.zr_1);
            var tmp$ret$10;
            $l$block_0: {
              // Inline function 'kotlin.collections.all' call
              var tmp_3;
              if (isInterface(tmp0, Collection)) {
                tmp_3 = tmp0.p();
              } else {
                tmp_3 = false;
              }
              if (tmp_3) {
                tmp$ret$10 = true;
                break $l$block_0;
              }
              var inductionVariable = tmp0.u_1;
              var last = tmp0.v_1;
              if (inductionVariable <= last)
                do {
                  var element = inductionVariable;
                  inductionVariable = inductionVariable + 1 | 0;
                  var it = element;
                  if (!(abs(this.yr_1[it]) < 1024)) {
                    tmp$ret$10 = false;
                    break $l$block_0;
                  }
                }
                 while (!(element === last));
              tmp$ret$10 = true;
            }
            tmp_2 = tmp$ret$10;
          }
          tmp_1 = tmp_2;
        } else {
          tmp_1 = false;
        }
        var searching = tmp_1;
        if (this.es_1 && count >= 16384) {
          this.rr_1.lt(this.yr_1, this.bs_1, this.zr_1);
        }
        var n = this.rr_1.mt(bytes, offset, count, searching);
        appendBlock(this, this.rr_1.nt(), n);
        offset = offset + imul(count, this.tr_1) | 0;
      }
      this.ks_1 = this.ks_1 + (bytes.length / this.tr_1 | 0) | 0;
      return Unit_instance;
    }
    if (!(this.vr_1 == null)) {
      if (this.gs_1 == null) {
        this.vr_1.ot(bytes, this.tr_1, this.sr_1, this.qr_1);
      }
      this.ks_1 = this.ks_1 + (bytes.length / this.tr_1 | 0) | 0;
      return Unit_instance;
    }
    var offset_0 = 0;
    while (offset_0 < bytes.length && this.gs_1 == null) {
      var tmp_4 = PcmNormalizer_instance;
      var tmp_5 = offset_0;
      var tmp0_elvis_lhs = this.qr_1;
      var first = tmp_4.gq(bytes, tmp_5 + imul(tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs, this.sr_1) | 0, this.or_1.zp_1);
      var tmp_6;
      if (this.qr_1 == null && this.or_1.yp_1 === 2) {
        tmp_6 = (first + PcmNormalizer_instance.gq(bytes, offset_0 + this.sr_1 | 0, this.or_1.zp_1) | 0) / 2 | 0;
      } else {
        tmp_6 = first;
      }
      var sample = tmp_6;
      append(this, toShort(sample));
      offset_0 = offset_0 + this.tr_1 | 0;
    }
    this.ks_1 = this.ks_1 + (bytes.length / this.tr_1 | 0) | 0;
  };
  protoOf(S1BinaryStream).pt = function () {
    var signal = this.qt();
    if (signal instanceof Failure_13)
      return signal;
    var tmp = S1BinaryCodec_instance;
    var result = tmp.pm((signal instanceof Success_13 ? signal : THROW_CCE()).oo_1);
    if (result instanceof Failure_13) {
      var tmp0_safe_receiver = first_1(result.qo_1).ml_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.uk_1;
      var index = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
      this.ls_1 = index < this.js_1 ? this.is_1[index] : this.ks_1;
    }
    return result;
  };
  protoOf(S1BinaryStream).qt = function () {
    // Inline function 'kotlin.check' call
    if (!!this.fs_1) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    this.fs_1 = true;
    var tmp0_safe_receiver = this.gs_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    if (!(this.ks_1 === this.pr_1))
      return fail(this, CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), this.ks_1);
    if (!(this.rr_1 == null)) {
      appendBlock(this, this.rr_1.nt(), this.rr_1.st(this.pr_1));
    } else {
      var tmp1_safe_receiver = this.vr_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        tmp1_safe_receiver.rt();
      }
    }
    var tmp2_safe_receiver = this.gs_1;
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp2_safe_receiver;
    }
    drain(this, copyOf(this.yr_1, this.zr_1), true);
    var tmp3_safe_receiver = this.gs_1;
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp3_safe_receiver;
    }
    if (this.js_1 === 0)
      return fail(this, CodecDiagnosticCode_SYNCHRONIZATION_LOST_getInstance(), 0);
    return new Success_13(new RawTransferByteSequence(copyOf_0(this.hs_1, this.js_1)));
  };
  function Entry() {
    this.tt_1 = 0;
    this.ut_1 = new Int16Array(254);
    this.vt_1 = new Int16Array(64);
    this.wt_1 = -1;
  }
  function flush($this, final) {
    var tmp;
    if (final) {
      // Inline function 'kotlin.Long.times' call
      var this_0 = fromInt($this.ws_1);
      var tmp0 = multiply(this_0, fromInt(16000));
      // Inline function 'kotlin.Long.div' call
      var other = $this.os_1;
      var tmp$ret$1 = divide(tmp0, fromInt(other));
      tmp = convertToInt(tmp$ret$1) - $this.xs_1 | 0;
    } else {
      tmp = 2147483647;
    }
    var limit = tmp;
    var pos = 0;
    var n = 0;
    while ((n + 64 | 0) <= limit && (pos + 254 | 0) <= $this.vs_1) {
      var step = $this.ys_1 + imul(64, $this.os_1) | 0;
      var length = (($this.ys_1 + imul(63, $this.os_1) | 0) / 16000 | 0) + 65 | 0;
      if (!$this.us_1) {
        block($this, pos, length, n);
      }
      pos = pos + (step / 16000 | 0) | 0;
      $this.ys_1 = step % 16000 | 0;
      n = n + 64 | 0;
    }
    if (final) {
      while (n < limit) {
        var weights = $this.qs_1[($this.xs_1 + n | 0) % $this.qs_1.length | 0];
        var value = 0.0;
        if (!$this.us_1) {
          var inductionVariable = 0;
          var last = weights.length - 1 | 0;
          if (inductionVariable <= last)
            do {
              var i = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var tmp_0 = value;
              var tmp0_0 = pos + i | 0;
              // Inline function 'kotlin.comparisons.minOf' call
              var b = $this.vs_1 - 1 | 0;
              var tmp$ret$2 = Math.min(tmp0_0, b);
              value = tmp_0 + $this.rs_1[tmp$ret$2] * weights[i];
            }
             while (inductionVariable <= last);
        }
        var _unary__edvuaz = n;
        n = _unary__edvuaz + 1 | 0;
        $this.ss_1[_unary__edvuaz] = rounded($this, value);
        $this.ys_1 = $this.ys_1 + $this.os_1 | 0;
        pos = pos + ($this.ys_1 / 16000 | 0) | 0;
        $this.ys_1 = $this.ys_1 % 16000 | 0;
      }
    } else {
      var tmp0_1 = $this.rs_1;
      var tmp2 = $this.rs_1;
      var tmp6 = pos;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = $this.vs_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_1 = tmp0_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp_1, tmp2, 0, tmp6, endIndex);
      $this.vs_1 = $this.vs_1 - pos | 0;
    }
    $this.xs_1 = $this.xs_1 + n | 0;
    if (n > 0)
      $this.ps_1($this.us_1 ? $this.ts_1 : $this.ss_1, n);
  }
  function rounded($this, value) {
    return toShort(coerceIn(roundToInt(value), -32768, 32767));
  }
  function block($this, pos, length, dest) {
    var src = $this.rs_1;
    var hash = $this.ys_1;
    var j = 0;
    while (j < length) {
      hash = imul(hash ^ src[pos + j | 0], 16777619);
      j = j + 5 | 0;
    }
    var set = (hash ^ (hash >>> 16 | 0)) & 127;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      $l$loop_0: do {
        var way = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_elvis_lhs = $this.zs_1[imul(4, set) + way | 0];
        var tmp;
        if (tmp0_elvis_lhs == null) {
          break $l$loop_0;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var candidate = tmp;
        if (!(candidate.wt_1 === $this.ys_1) || !(candidate.tt_1 === hash))
          continue $l$loop_0;
        var prev = candidate.ut_1;
        j = 0;
        while (j < length && prev[j] === src[pos + j | 0]) {
          j = j + 1 | 0;
        }
        if (j === length) {
          var tmp0 = candidate.vt_1;
          // Inline function 'kotlin.collections.copyInto' call
          var destination = $this.ss_1;
          var endIndex = tmp0.length;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_0 = tmp0;
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          arrayCopy(tmp_0, destination, dest, 0, endIndex);
          return Unit_instance;
        }
      }
       while (inductionVariable <= 3);
    var slot = imul(4, set) + $this.at_1[set] | 0;
    $this.at_1[set] = ($this.at_1[set] + 1 | 0) & 3;
    var tmp1_elvis_lhs = $this.zs_1[slot];
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new Entry();
      $this.zs_1[slot] = this_0;
      tmp_1 = this_0;
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    var entry = tmp_1;
    entry.tt_1 = hash;
    entry.wt_1 = $this.ys_1;
    var tmp2 = entry.ut_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = pos + length | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = src;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, tmp2, 0, pos, endIndex_0);
    var at = pos;
    var fraction = $this.ys_1;
    var k = ($this.xs_1 + dest | 0) % $this.qs_1.length | 0;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 64)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var weights = $this.qs_1[k];
        var sum = 0.0;
        j = 0;
        while (j < 65) {
          sum = sum + src[at + j | 0] * weights[j];
          j = j + 1 | 0;
        }
        $this.ss_1[dest + i | 0] = rounded($this, sum);
        k = k + 1 | 0;
        if (k === $this.qs_1.length)
          k = 0;
        fraction = fraction + $this.os_1 | 0;
        at = at + (fraction / 16000 | 0) | 0;
        fraction = fraction % 16000 | 0;
      }
       while (inductionVariable_0 < 64);
    var tmp0_0 = $this.ss_1;
    var tmp2_0 = entry.vt_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_1 = dest + 64 | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_3 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_3, tmp2_0, 0, dest, endIndex_1);
  }
  function StreamingFir(rate, emit) {
    this.os_1 = rate;
    this.ps_1 = emit;
    this.qs_1 = highRateKernels(this.os_1);
    this.rs_1 = new Int16Array(8192);
    this.ss_1 = new Int16Array(4096);
    this.ts_1 = new Int16Array(4096);
    this.us_1 = true;
    this.vs_1 = 32;
    this.ws_1 = 0;
    this.xs_1 = 0;
    this.ys_1 = 0;
    var tmp = this;
    // Inline function 'kotlin.arrayOfNulls' call
    tmp.zs_1 = Array(512);
    this.at_1 = new Int32Array(128);
  }
  protoOf(StreamingFir).bt = function (samples) {
    return samples === this.ts_1;
  };
  protoOf(StreamingFir).jt = function (frames) {
    var left = frames;
    while (left > 0) {
      var tmp0 = left;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = this.rs_1.length - this.vs_1 | 0;
      var count = Math.min(tmp0, b);
      fill(this.rs_1, 0, this.vs_1, this.vs_1 + count | 0);
      this.vs_1 = this.vs_1 + count | 0;
      this.ws_1 = this.ws_1 + count | 0;
      left = left - count | 0;
      if (this.vs_1 === this.rs_1.length) {
        var onlyZeros = count >= 254;
        flush(this, false);
        if (onlyZeros)
          this.us_1 = true;
      }
    }
  };
  protoOf(StreamingFir).ot = function (bytes, stride, width, channel) {
    var offset = 0;
    this.us_1 = false;
    var target = this.rs_1;
    var selected = imul(channel == null ? 0 : channel, width);
    while (offset < bytes.length) {
      var tmp0 = (bytes.length - offset | 0) / stride | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = target.length - this.vs_1 | 0;
      var count = Math.min(tmp0, b);
      var i = this.vs_1;
      var end = i + count | 0;
      var j = offset + selected | 0;
      if (channel == null && stride === imul(2, width)) {
        while (i < end) {
          var a = PcmNormalizer_instance.gq(bytes, j, imul(width, 8));
          var b_0 = PcmNormalizer_instance.gq(bytes, j + width | 0, imul(width, 8));
          var _unary__edvuaz = i;
          i = _unary__edvuaz + 1 | 0;
          target[_unary__edvuaz] = toShort((a + b_0 | 0) / 2 | 0);
          j = j + stride | 0;
        }
      } else if (width === 2) {
        while (i < end) {
          var _unary__edvuaz_0 = i;
          i = _unary__edvuaz_0 + 1 | 0;
          target[_unary__edvuaz_0] = toShort(bytes[j] & 255 | bytes[j + 1 | 0] << 8);
          j = j + stride | 0;
        }
      } else {
        while (i < end) {
          var _unary__edvuaz_1 = i;
          i = _unary__edvuaz_1 + 1 | 0;
          target[_unary__edvuaz_1] = toShort(((bytes[j] & 255) - 128 | 0) << 8);
          j = j + stride | 0;
        }
      }
      if (this.ws_1 === 0) {
        fill(target, target[32], 0, 32);
      }
      this.ws_1 = this.ws_1 + count | 0;
      offset = offset + imul(count, stride) | 0;
      this.vs_1 = end;
      if (this.vs_1 === target.length) {
        flush(this, false);
      }
    }
  };
  protoOf(StreamingFir).rt = function () {
    if (this.ws_1 === 0)
      return Unit_instance;
    flush(this, true);
  };
  function decodeSignal_0($this, sampleRate, samples, smoothCarrier) {
    if (!setOf([8000, 16000, 24000, 32000]).m1(sampleRate))
      return new Failure_13(listOf(diagnostic_0($this, CodecDiagnosticSeverity_ERROR_getInstance(), CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance(), 'S1/S2 signal requires a sample rate of 8000, 16000, 24000, 32000, 44100, or 48000 Hz')));
    var pcm = samples.qk();
    var unit = sampleRate / 500.0;
    var tap = roundToInt(sampleRate / 4000.0);
    // Inline function 'kotlin.collections.mutableListOf' call
    var raw = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var mappings = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var sync = ArrayList_init_$Create$_0();
    // Inline function 'kotlin.collections.mutableListOf' call
    var diagnostics = ArrayList_init_$Create$_0();
    var cursor = tap;
    var leader = 0;
    var locked = false;
    var lastSignificantSample = -tap | 0;
    $l$loop_3: while (cursor < pcm.length) {
      if (!locked) {
        var tmp;
        if (smoothCarrier) {
          // Inline function 'kotlin.comparisons.maxOf' call
          var b = (cursor - imul(2, tap) | 0) + 1 | 0;
          var from = Math.max(tap, b);
          // Inline function 'kotlin.collections.sumOf' call
          var sum = 0;
          var progression = numberRangeToNumber(from, cursor);
          var inductionVariable = progression.u_1;
          var last = progression.v_1;
          if (inductionVariable <= last)
            do {
              var element = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              var tmp_0 = sum;
              var it = element;
              sum = tmp_0 + abs(pcm[it] - pcm[it - tap | 0] | 0) | 0;
            }
             while (!(element === last));
          tmp = sum / ((cursor - from | 0) + 1 | 0) | 0;
        } else {
          tmp = abs(pcm[cursor] - pcm[cursor - tap | 0] | 0);
        }
        var difference = tmp;
        if (abs(pcm[cursor]) >= 1024)
          lastSignificantSample = cursor;
        if ((cursor - lastSignificantSample | 0) > tap) {
          leader = 0;
        } else if (difference <= 5120) {
          leader = leader + 1 | 0;
        } else {
          if (leader >= (sampleRate / 8 | 0)) {
            // Inline function 'kotlin.comparisons.maxOf' call
            var b_0 = cursor - (tap / 2 | 0) | 0;
            cursor = Math.max(0, b_0);
            locked = true;
          }
          leader = 0;
        }
        if (!locked) {
          cursor = cursor + 1 | 0;
          continue $l$loop_3;
        }
      }
      var start = cursor;
      var _destruct__k2r9zo = $this.et(pcm, start, tap, unit, sampleRate);
      var frameUnits = _destruct__k2r9zo.i9();
      var end = _destruct__k2r9zo.j9();
      var highOffset = 6;
      var tmp0 = pcm.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_1 = start + imul(2, tap) | 0;
      var quietStart = Math.min(tmp0, b_1);
      // Inline function 'kotlin.comparisons.minOf' call
      var b_2 = pcm.length;
      var tmp$ret$9 = Math.min(end, b_2);
      var tmp0_0 = until(quietStart, tmp$ret$9);
      var tmp$ret$10;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_1;
        if (isInterface(tmp0_0, Collection)) {
          tmp_1 = tmp0_0.p();
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          tmp$ret$10 = true;
          break $l$block_0;
        }
        var inductionVariable_0 = tmp0_0.u_1;
        var last_0 = tmp0_0.v_1;
        if (inductionVariable_0 <= last_0)
          do {
            var element_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var it_0 = element_0;
            if (abs(pcm[it_0]) >= 1024) {
              tmp$ret$10 = false;
              break $l$block_0;
            }
          }
           while (!(element_0 === last_0));
        tmp$ret$10 = true;
      }
      var quietFrame = tmp$ret$10;
      var tmp_2;
      if (quietFrame) {
        // Inline function 'kotlin.comparisons.minOf' call
        var b_3 = pcm.length;
        var tmp$ret$12 = Math.min(end, b_3);
        var tmp0_1 = until(tmp$ret$12, pcm.length);
        var tmp$ret$13;
        $l$block_2: {
          // Inline function 'kotlin.collections.none' call
          var tmp_3;
          if (isInterface(tmp0_1, Collection)) {
            tmp_3 = tmp0_1.p();
          } else {
            tmp_3 = false;
          }
          if (tmp_3) {
            tmp$ret$13 = true;
            break $l$block_2;
          }
          var inductionVariable_1 = tmp0_1.u_1;
          var last_1 = tmp0_1.v_1;
          if (inductionVariable_1 <= last_1)
            do {
              var element_1 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var it_1 = element_1;
              if (abs(pcm[it_1]) >= 1024) {
                tmp$ret$13 = false;
                break $l$block_2;
              }
            }
             while (!(element_1 === last_1));
          tmp$ret$13 = true;
        }
        tmp_2 = tmp$ret$13;
      } else {
        tmp_2 = false;
      }
      if (tmp_2)
        break $l$loop_3;
      var tmp_4;
      var tmp_5;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!raw.p()) {
        tmp_5 = (start + roundToInt(unit) | 0) <= pcm.length;
      } else {
        tmp_5 = false;
      }
      if (tmp_5) {
        var tmp0_2 = step(numberRangeToNumber(start, pcm.length - roundToInt(unit) | 0), roundToInt(unit));
        var tmp$ret$16;
        $l$block_4: {
          // Inline function 'kotlin.collections.none' call
          var tmp_6;
          if (isInterface(tmp0_2, Collection)) {
            tmp_6 = tmp0_2.p();
          } else {
            tmp_6 = false;
          }
          if (tmp_6) {
            tmp$ret$16 = true;
            break $l$block_4;
          }
          var inductionVariable_2 = tmp0_2.u_1;
          var last_2 = tmp0_2.v_1;
          var step_0 = tmp0_2.w_1;
          if (step_0 > 0 && inductionVariable_2 <= last_2 || (step_0 < 0 && last_2 <= inductionVariable_2))
            do {
              var element_2 = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + step_0 | 0;
              var it_2 = element_2;
              if (S1SignalDecoder_instance.gt(pcm, it_2, 0, unit, sampleRate) >= 0) {
                tmp$ret$16 = false;
                break $l$block_4;
              }
            }
             while (!(element_2 === last_2));
          tmp$ret$16 = true;
        }
        tmp_4 = tmp$ret$16;
      } else {
        tmp_4 = false;
      }
      if (tmp_4)
        break $l$loop_3;
      if (end > pcm.length) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element_3 = diagnostic_0($this, CodecDiagnosticSeverity_WARNING_getInstance(), CodecDiagnosticCode_TRUNCATED_INPUT_getInstance(), 'S1/S2 signal ends with an incomplete raw byte', start, pcm.length - start | 0);
        diagnostics.i(element_3);
        break $l$loop_3;
      }
      var tmp_7 = 0;
      var tmp_8 = new Int32Array(frameUnits);
      while (tmp_7 < frameUnits) {
        var tmp_9 = tmp_7;
        tmp_8[tmp_9] = S1SignalDecoder_instance.gt(pcm, start, tmp_9, unit, sampleRate);
        tmp_7 = tmp_7 + 1 | 0;
      }
      var bits = tmp_8;
      var value = $this.ft(bits);
      if (value == null) {
        var tmp0_3 = step(numberRangeToNumber(end, pcm.length - roundToInt(16 * unit) | 0), tap);
        var tmp$ret$20;
        $l$block_6: {
          // Inline function 'kotlin.collections.any' call
          var tmp_10;
          if (isInterface(tmp0_3, Collection)) {
            tmp_10 = tmp0_3.p();
          } else {
            tmp_10 = false;
          }
          if (tmp_10) {
            tmp$ret$20 = false;
            break $l$block_6;
          }
          var inductionVariable_3 = tmp0_3.u_1;
          var last_3 = tmp0_3.v_1;
          var step_1 = tmp0_3.w_1;
          if (step_1 > 0 && inductionVariable_3 <= last_3 || (step_1 < 0 && last_3 <= inductionVariable_3))
            do {
              var element_4 = inductionVariable_3;
              inductionVariable_3 = inductionVariable_3 + step_1 | 0;
              var it_3 = element_4;
              if (framedStart(S1SignalDecoder_instance, pcm, it_3, unit, sampleRate)) {
                tmp$ret$20 = true;
                break $l$block_6;
              }
            }
             while (!(element_4 === last_3));
          tmp$ret$20 = false;
        }
        var laterFrame = tmp$ret$20;
        var tmp_11;
        var tmp$ret$22;
        $l$block_7: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_4 = 0;
          var last_4 = bits.length;
          while (inductionVariable_4 < last_4) {
            var element_5 = bits[inductionVariable_4];
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            if (element_5 === 0) {
              tmp$ret$22 = true;
              break $l$block_7;
            }
          }
          tmp$ret$22 = false;
        }
        if (tmp$ret$22) {
          tmp_11 = true;
        } else {
          tmp_11 = laterFrame;
        }
        if (tmp_11) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_6 = diagnostic_0($this, CodecDiagnosticSeverity_WARNING_getInstance(), CodecDiagnosticCode_SYNCHRONIZATION_LOST_getInstance(), 'S1/S2 byte framing or carrier was lost; waiting for a new leader', start, end - start | 0);
          diagnostics.i(element_6);
        }
        locked = false;
        leader = 0;
        cursor = cursor + 1 | 0;
        continue $l$loop_3;
      }
      var index = raw.m();
      // Inline function 'kotlin.collections.plusAssign' call
      var element_7 = toByte(value);
      raw.i(element_7);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_8 = new CodecDataMapping(new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), start, end - start | 0), new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), index, 1), 'decoded-raw-byte');
      mappings.i(element_8);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_9 = new SignalSyncPoint(start, index, SignalNibble_LOW_getInstance());
      sync.i(element_9);
      // Inline function 'kotlin.collections.plusAssign' call
      var element_10 = new SignalSyncPoint(start + roundToInt(highOffset * unit) | 0, index, SignalNibble_HIGH_getInstance());
      sync.i(element_10);
      cursor = end;
    }
    if (raw.p())
      return new Failure_13(plus_0(diagnostics, diagnostic_0($this, CodecDiagnosticSeverity_ERROR_getInstance(), CodecDiagnosticCode_SYNCHRONIZATION_LOST_getInstance(), 'No complete S1/S2 raw byte could be decoded', 0, pcm.length)));
    return new Success_13(new S1SignalDecoding(new RawTransferByteSequence(toByteArray(raw)), mappings, sync, sampleRate, pcm.length), diagnostics);
  }
  function nextStart($this, pcm, expected, tap, unit, rate) {
    var radius = roundToInt(unit / 4);
    var tmp0 = imul(3, tap);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = (expected - radius | 0) + (tap / 2 | 0) | 0;
    var tmp = Math.max(tmp0, b);
    var tmp0_0 = get_lastIndex_0(pcm);
    // Inline function 'kotlin.comparisons.minOf' call
    var b_0 = (expected + radius | 0) + (tap / 2 | 0) | 0;
    var tmp$ret$1 = Math.min(tmp0_0, b_0);
    // Inline function 'kotlin.collections.filter' call
    var tmp0_1 = numberRangeToNumber(tmp, tmp$ret$1);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$_0();
    var inductionVariable = tmp0_1.u_1;
    var last = tmp0_1.v_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if (nextStart$difference(tap, pcm, it) > 5120 && nextStart$difference(tap, pcm, it - 1 | 0) <= 5120) {
          destination.i(element);
        }
      }
       while (!(element === last));
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$_0();
    var _iterator__ex2g4s = destination.j();
    while (_iterator__ex2g4s.k()) {
      var element_0 = _iterator__ex2g4s.l();
      var candidate = element_0 - (tap / 2 | 0) | 0;
      if (framedStart(S1SignalDecoder_instance, pcm, candidate, unit, rate)) {
        destination_0.i(element_0);
      }
    }
    var tmp$ret$8;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = destination_0.j();
      if (!iterator.k()) {
        tmp$ret$8 = null;
        break $l$block_0;
      }
      var minElem = iterator.l();
      if (!iterator.k()) {
        tmp$ret$8 = minElem;
        break $l$block_0;
      }
      var it_0 = minElem;
      var minValue = abs((it_0 - (tap / 2 | 0) | 0) - expected | 0);
      do {
        var e = iterator.l();
        var v = abs((e - (tap / 2 | 0) | 0) - expected | 0);
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.k());
      tmp$ret$8 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$8;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver - (tap / 2 | 0) | 0;
  }
  function framedStart($this, pcm, start, unit, rate) {
    return (start + roundToInt(16 * unit) | 0) <= pcm.length && $this.gt(pcm, start, 0, unit, rate) === 0 && $this.gt(pcm, start, 5, unit, rate) === 1 && $this.gt(pcm, start, 6, unit, rate) === 0 && $this.gt(pcm, start, 11, unit, rate) === 1;
  }
  function diagnostic_0($this, severity, code, message, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? 0 : length;
    return new CodecDiagnostic(severity, CodecStage_SIGNAL_DECODE_getInstance(), code, message, new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), offset, length));
  }
  function nextStart$difference($tap, $pcm, at) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var progression = numberRangeToNumber((at - imul(2, $tap) | 0) + 1 | 0, at);
    var inductionVariable = progression.u_1;
    var last = progression.v_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = sum;
        var it = element;
        sum = tmp + abs($pcm[it] - $pcm[it - $tap | 0] | 0) | 0;
      }
       while (!(element === last));
    return sum / imul(2, $tap) | 0;
  }
  function S1SignalDecoder() {
  }
  protoOf(S1SignalDecoder).fo = function (input) {
    return this.io(input.go_1, input.ho_1);
  };
  protoOf(S1SignalDecoder).io = function (sampleRate, samples) {
    if (sampleRate === 44100 || sampleRate === 48000) {
      var input = new HighRateSignalInput(sampleRate, samples);
      var result = decodeSignal_0(this, 16000, input.ok_1, true);
      var tmp;
      if (result instanceof Failure_13) {
        tmp = new Failure_13(input.hl(result.qo_1));
      } else {
        if (result instanceof Success_13) {
          tmp = new Success_13(new S1SignalDecoding(result.oo_1.xt_1, input.xk(result.oo_1.au_1), input.cl(result.oo_1.bu_1), sampleRate, samples.m()), input.hl(result.po_1));
        } else {
          noWhenBranchMatchedException();
        }
      }
      return tmp;
    }
    return decodeSignal_0(this, sampleRate, samples, false);
  };
  protoOf(S1SignalDecoder).et = function (pcm, start, tap, unit, sampleRate) {
    var highOffset = 6;
    // The last nibble can have just one stop bit, like the first nibble.
    var minimumUnits = highOffset + 6 | 0;
    var maximumUnits = highOffset + 10 | 0;
    var tmp0 = numberRangeToNumber(minimumUnits, maximumUnits);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
      var inductionVariable = tmp0.u_1;
      var last = tmp0.v_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var units = element;
          var tmp0_safe_receiver = nextStart(S1SignalDecoder_instance, pcm, start + roundToInt(units * unit) | 0, tap, unit, sampleRate);
          var tmp;
          if (tmp0_safe_receiver == null) {
            tmp = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp = to(units, tmp0_safe_receiver);
          }
          var result = tmp;
          if (!(result == null)) {
            tmp$ret$0 = result;
            break $l$block;
          }
        }
         while (!(element === last));
      tmp$ret$0 = null;
    }
    var next = tmp$ret$0;
    var tmp0_0 = numberRangeToNumber(minimumUnits, maximumUnits);
    var tmp$ret$4;
    $l$block_2: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var inductionVariable_0 = tmp0_0.u_1;
      var last_0 = tmp0_0.v_1;
      if (inductionVariable_0 <= last_0)
        do {
          var element_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var units_0 = element_0;
          var tail = start + roundToInt(units_0 * unit) | 0;
          var tmp_0;
          if ((tail + roundToInt(3 * unit) | 0) <= pcm.length) {
            var tmp0_1 = numberRangeToNumber(0, 2);
            var tmp$ret$6;
            $l$block_1: {
              // Inline function 'kotlin.collections.all' call
              var tmp_1;
              if (isInterface(tmp0_1, Collection)) {
                tmp_1 = tmp0_1.p();
              } else {
                tmp_1 = false;
              }
              if (tmp_1) {
                tmp$ret$6 = true;
                break $l$block_1;
              }
              var inductionVariable_1 = tmp0_1.u_1;
              var last_1 = tmp0_1.v_1;
              if (inductionVariable_1 <= last_1)
                do {
                  var element_1 = inductionVariable_1;
                  inductionVariable_1 = inductionVariable_1 + 1 | 0;
                  var it = element_1;
                  if (!(S1SignalDecoder_instance.gt(pcm, tail, it, unit, sampleRate) < 0)) {
                    tmp$ret$6 = false;
                    break $l$block_1;
                  }
                }
                 while (!(element_1 === last_1));
              tmp$ret$6 = true;
            }
            tmp_0 = tmp$ret$6;
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$4 = element_0;
            break $l$block_2;
          }
        }
         while (!(element_0 === last_0));
      tmp$ret$4 = null;
    }
    var tailUnits = tmp$ret$4;
    var tmp1_elvis_lhs = next == null ? null : next.g9_1;
    var tmp2_elvis_lhs = tmp1_elvis_lhs == null ? tailUnits : tmp1_elvis_lhs;
    var frameUnits = tmp2_elvis_lhs == null ? maximumUnits : tmp2_elvis_lhs;
    var tmp4_elvis_lhs = next == null ? null : next.h9_1;
    var end = tmp4_elvis_lhs == null ? start + roundToInt(frameUnits * unit) | 0 : tmp4_elvis_lhs;
    return to(frameUnits, end);
  };
  protoOf(S1SignalDecoder).ft = function (bits) {
    var highOffset = 6;
    var frameUnits = bits.length;
    var tmp;
    var tmp_0;
    var tmp_1;
    var tmp_2;
    if (bits[0] === 0) {
      var tmp0 = until(5, highOffset);
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_3;
        if (isInterface(tmp0, Collection)) {
          tmp_3 = tmp0.p();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var inductionVariable = tmp0.u_1;
        var last = tmp0.v_1;
        if (inductionVariable <= last)
          do {
            var element = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if (!(bits[element] === 1)) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
          }
           while (!(element === last));
        tmp$ret$0 = true;
      }
      tmp_2 = tmp$ret$0;
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp_1 = bits[highOffset] === 0;
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      var tmp0_0 = until(highOffset + 5 | 0, frameUnits);
      var tmp$ret$2;
      $l$block_2: {
        // Inline function 'kotlin.collections.all' call
        var tmp_4;
        if (isInterface(tmp0_0, Collection)) {
          tmp_4 = tmp0_0.p();
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          tmp$ret$2 = true;
          break $l$block_2;
        }
        var inductionVariable_0 = tmp0_0.u_1;
        var last_0 = tmp0_0.v_1;
        if (inductionVariable_0 <= last_0)
          do {
            var element_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(bits[element_0] === 1)) {
              tmp$ret$2 = false;
              break $l$block_2;
            }
          }
           while (!(element_0 === last_0));
        tmp$ret$2 = true;
      }
      tmp_0 = tmp$ret$2;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var tmp$ret$4;
      $l$block_3: {
        // Inline function 'kotlin.collections.none' call
        var inductionVariable_1 = 0;
        var last_1 = bits.length;
        while (inductionVariable_1 < last_1) {
          var element_1 = bits[inductionVariable_1];
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          if (element_1 < 0) {
            tmp$ret$4 = false;
            break $l$block_3;
          }
        }
        tmp$ret$4 = true;
      }
      tmp = tmp$ret$4;
    } else {
      tmp = false;
    }
    var valid = tmp;
    if (!valid)
      return null;
    var value = 0;
    // Inline function 'kotlin.repeat' call
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < 4)
      do {
        var index = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        value = value | bits[index + 1 | 0] << index | bits[(index + highOffset | 0) + 1 | 0] << (index + 4 | 0);
      }
       while (inductionVariable_2 < 4);
    return value;
  };
  protoOf(S1SignalDecoder).gt = function (pcm, start, index, unit, rate) {
    var from = start + roundToInt((index + 0.125) * unit) | 0;
    var until = start + roundToInt((index + 0.875) * unit) | 0;
    var minimum = 2147483647;
    var maximum = -2147483648;
    var inductionVariable = from;
    if (inductionVariable < until)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = minimum;
        // Inline function 'kotlin.comparisons.minOf' call
        var b = pcm[i];
        minimum = Math.min(tmp0, b);
        var tmp0_0 = maximum;
        // Inline function 'kotlin.comparisons.maxOf' call
        var b_0 = pcm[i];
        maximum = Math.max(tmp0_0, b_0);
      }
       while (inductionVariable < until);
    if ((maximum - minimum | 0) < 4096)
      return -1;
    var center = (maximum + minimum | 0) / 2 | 0;
    var crossings = 0;
    var inductionVariable_0 = from + 1 | 0;
    if (inductionVariable_0 < until)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (!(pcm[i_0] > center === pcm[i_0 - 1 | 0] > center)) {
          crossings = crossings + 1 | 0;
        }
      }
       while (inductionVariable_0 < until);
    var frequency = crossings * rate / ((until - from | 0) - 1 | 0);
    return (6000.0 <= frequency ? frequency <= 10000.0 : false) ? 1 : (2500.0 <= frequency ? frequency <= 5500.0 : false) ? 0 : -1;
  };
  var S1SignalDecoder_instance;
  function S1SignalDecoder_getInstance() {
    return S1SignalDecoder_instance;
  }
  function S1SignalDecoding(rawBytes, rawByteMappings, syncPoints, sampleRate, inputSampleCount) {
    this.xt_1 = rawBytes;
    this.yt_1 = sampleRate;
    this.zt_1 = inputSampleCount;
    this.au_1 = toList(rawByteMappings);
    this.bu_1 = toList(syncPoints);
  }
  function writeByte_0($this, target, start, value) {
    var offset = writeZero_0($this, target, start);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 4)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        offset = writeBit_0(S1SignalEncoder_instance, target, offset, !((value & 1 << index) === 0));
      }
       while (inductionVariable < 4);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 1)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        offset = writeOne_0(S1SignalEncoder_instance, target, offset);
      }
       while (inductionVariable_0 < 1);
    offset = writeZero_0($this, target, offset);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 4)
      do {
        var index_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        offset = writeBit_0(S1SignalEncoder_instance, target, offset, !((value & 1 << (index_1 + 4 | 0)) === 0));
      }
       while (inductionVariable_1 < 4);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_2 = 0;
    if (inductionVariable_2 < 5)
      do {
        var index_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        offset = writeOne_0(S1SignalEncoder_instance, target, offset);
      }
       while (inductionVariable_2 < 5);
    return offset;
  }
  function writeBit_0($this, target, start, one) {
    return one ? writeOne_0($this, target, start) : writeZero_0($this, target, start);
  }
  function writeOne_0($this, target, start) {
    var offset = start;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 8)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz = offset;
        offset = _unary__edvuaz + 1 | 0;
        target[_unary__edvuaz] = 32512;
        var _unary__edvuaz_0 = offset;
        offset = _unary__edvuaz_0 + 1 | 0;
        target[_unary__edvuaz_0] = -32768;
      }
       while (inductionVariable < 8);
    return offset;
  }
  function writeZero_0($this, target, start) {
    var offset = start;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 4)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz = offset;
        offset = _unary__edvuaz + 1 | 0;
        target[_unary__edvuaz] = 32512;
        var _unary__edvuaz_0 = offset;
        offset = _unary__edvuaz_0 + 1 | 0;
        target[_unary__edvuaz_0] = 32512;
        var _unary__edvuaz_1 = offset;
        offset = _unary__edvuaz_1 + 1 | 0;
        target[_unary__edvuaz_1] = -32768;
        var _unary__edvuaz_2 = offset;
        offset = _unary__edvuaz_2 + 1 | 0;
        target[_unary__edvuaz_2] = -32768;
      }
       while (inductionVariable < 4);
    return offset;
  }
  function S1SignalEncoder() {
    this.cu_1 = 8000;
    this.du_1 = 16;
    this.eu_1 = 16;
    this.fu_1 = 256;
    this.gu_1 = 2048;
    this.hu_1 = 32768;
    this.iu_1 = 32512;
    this.ju_1 = -32768;
  }
  protoOf(S1SignalEncoder).ep = function (rawBytes) {
    var raw = rawBytes.rm();
    var sampleCount = add(new Long(32768, 0), multiply(fromInt(raw.length), new Long(256, 0)));
    if (compare(sampleCount, new Long(2147483647, 0)) > 0) {
      return new Failure_13(listOf(new CodecDiagnostic(CodecDiagnosticSeverity_ERROR_getInstance(), CodecStage_SIGNAL_ENCODE_getInstance(), CodecDiagnosticCode_INVALID_ARGUMENT_getInstance(), 'S1/S2 signal exceeds the supported PCM sample count')));
    }
    var samples = new Int16Array(convertToInt(sampleCount));
    var sampleOffset = 0;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 2048)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sampleOffset = writeOne_0(S1SignalEncoder_instance, samples, sampleOffset);
      }
       while (inductionVariable < 2048);
    var mappings = ArrayList_init_$Create$(raw.length);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var inductionVariable_0 = 0;
    var last = raw.length;
    while (inductionVariable_0 < last) {
      var item = raw[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _unary__edvuaz = index_0;
      index_0 = _unary__edvuaz + 1 | 0;
      var frameStart = sampleOffset;
      sampleOffset = writeByte_0(S1SignalEncoder_instance, samples, sampleOffset, item & 255);
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new CodecDataMapping(new CodecDataRange(CodecDataKind_RAW_BYTES_getInstance(), _unary__edvuaz, 1), new CodecDataRange(CodecDataKind_PCM_SAMPLES_getInstance(), frameStart, 256), 'raw-byte-frame');
      mappings.i(element);
    }
    // Inline function 'kotlin.check' call
    if (!(sampleOffset === samples.length)) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    return new Success_13(new S1SignalEncoding(new PcmSampleSequence(samples), mappings));
  };
  var S1SignalEncoder_instance;
  function S1SignalEncoder_getInstance() {
    return S1SignalEncoder_instance;
  }
  function S1SignalEncoding(samples, rawByteMappings) {
    this.ku_1 = samples;
    this.lu_1 = 8000;
    this.mu_1 = toList(rawByteMappings);
  }
  var static_init_called_11;
  function static_init_11() {
    if (static_init_called_11)
      return Unit_instance;
    static_init_called_11 = true;
    S2BasicType_BASIC_instance = new S2BasicType('BASIC', 0, 39);
    S2BasicType_PASSWORD_PROTECTED_BASIC_instance = new S2BasicType('PASSWORD_PROTECTED_BASIC', 1, 55);
  }
  var S2BasicType_BASIC_instance;
  var S2BasicType_PASSWORD_PROTECTED_BASIC_instance;
  function values_0() {
    static_init_11();
    return [S2BasicType_BASIC_getInstance(), S2BasicType_PASSWORD_PROTECTED_BASIC_getInstance()];
  }
  function get_entries_0() {
    static_init_11();
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var $ENTRIES_0;
  function S2BasicType(name, ordinal, rawValue) {
    Enum.call(this, name, ordinal);
    this.pu_1 = rawValue;
  }
  function adapt($this, result) {
    var tmp;
    if (result instanceof Success_13) {
      tmp = result;
    } else {
      if (result instanceof Failure_13) {
        tmp = failure_11($this, result);
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  }
  function failure_11($this, result) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = result.qo_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$2 = new CodecDiagnostic(item.il_1, item.jl_1, item.kl_1, replace(item.ll_1, 'S1 BASIC', 'S2 BASIC'), item.ml_1, item.nl_1);
      destination.i(tmp$ret$2);
    }
    return new Failure_13(destination);
  }
  function S2BasicCodec() {
  }
  protoOf(S2BasicCodec).qu = function (filename, body, type) {
    var encoded = S1BasicCodec_instance.mq(filename, body, type.pu_1);
    var tmp;
    if (encoded instanceof Failure_13) {
      tmp = failure_11(this, encoded);
    } else {
      if (encoded instanceof Success_13) {
        tmp = new Success_13(new S2BasicEncoding(encoded.oo_1.sq_1, filename, type, encoded.oo_1.vq_1));
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  };
  protoOf(S2BasicCodec).ru = function (filename, body, type, $super) {
    type = type === VOID ? S2BasicType_BASIC_getInstance() : type;
    return $super === VOID ? this.qu(filename, body, type) : $super.qu.call(this, filename, body, type);
  };
  protoOf(S2BasicCodec).pm = function (raw) {
    var tmp0 = get_entries_0();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (raw.m() > 0 && element.pu_1 === raw.oq(0)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0 = CodecDiagnosticSeverity_ERROR_getInstance();
      var tmp_1 = CodecStage_TRANSFER_DECODE_getInstance();
      var tmp_2 = CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance();
      var tmp_3 = CodecDataKind_RAW_BYTES_getInstance();
      // Inline function 'kotlin.comparisons.minOf' call
      var b = raw.m();
      var tmp$ret$2 = Math.min(1, b);
      return new Failure_13(listOf(new CodecDiagnostic(tmp_0, tmp_1, tmp_2, 'Expected S2 BASIC type 27 or 37', new CodecDataRange(tmp_3, 0, tmp$ret$2))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var type = tmp;
    var decoded = S1BasicCodec_instance.pq(raw, type.pu_1);
    var tmp_4;
    if (decoded instanceof Failure_13) {
      tmp_4 = failure_11(this, decoded);
    } else {
      if (decoded instanceof Success_13) {
        // Inline function 'kotlin.let' call
        var it = decoded.oo_1;
        tmp_4 = new Success_13(new S2BasicDecoding(it.wq_1, it.xq_1, type, it.yq_1, it.zq_1, it.br_1));
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp_4;
  };
  protoOf(S2BasicCodec).qq = function (program) {
    return adapt(this, S1BasicCodec_instance.qq(program));
  };
  protoOf(S2BasicCodec).rq = function (body) {
    return adapt(this, S1BasicCodec_instance.rq(body));
  };
  var S2BasicCodec_instance;
  function S2BasicCodec_getInstance() {
    return S2BasicCodec_instance;
  }
  function S2BasicEncoding(rawBytes, filename, type, bodyMappings) {
    this.su_1 = rawBytes;
    this.tu_1 = filename;
    this.uu_1 = type;
    this.vu_1 = toList(bodyMappings);
  }
  function S2BasicDecoding(filename, body, type, consumedRawBytes, physicalTrailer, bodyMappings) {
    this.wu_1 = filename;
    this.xu_1 = body;
    this.yu_1 = type;
    this.zu_1 = consumedRawBytes;
    this.av_1 = physicalTrailer;
    this.bv_1 = toList(bodyMappings);
  }
  function S2BasicType_BASIC_getInstance() {
    static_init_11();
    return S2BasicType_BASIC_instance;
  }
  function S2BasicType_PASSWORD_PROTECTED_BASIC_getInstance() {
    static_init_11();
    return S2BasicType_PASSWORD_PROTECTED_BASIC_instance;
  }
  var static_init_called_12;
  function static_init_12() {
    if (static_init_called_12)
      return Unit_instance;
    static_init_called_12 = true;
    OldPayloadType_BASIC_instance = new OldPayloadType('BASIC', 0, 2);
    OldPayloadType_PASSWORD_PROTECTED_BASIC_instance = new OldPayloadType('PASSWORD_PROTECTED_BASIC', 1, 18);
    OldPayloadType_BINARY_instance = new OldPayloadType('BINARY', 2, 98);
    if (Companion_instance_3 == null) {
      Companion_instance;
      new Companion_1();
    }
  }
  var OldPayloadType_BASIC_instance;
  var OldPayloadType_PASSWORD_PROTECTED_BASIC_instance;
  var OldPayloadType_BINARY_instance;
  function Companion_1() {
  }
  protoOf(Companion_1).sm = function (rawValue) {
    var tmp0 = get_entries_1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (element.sn_1 === rawValue) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  };
  var Companion_instance_3;
  function Companion_getInstance() {
    return Companion_instance_3;
  }
  function values_1() {
    static_init_12();
    return [OldPayloadType_BASIC_getInstance(), OldPayloadType_PASSWORD_PROTECTED_BASIC_getInstance(), OldPayloadType_BINARY_getInstance()];
  }
  function get_entries_1() {
    static_init_12();
    if ($ENTRIES_1 == null)
      $ENTRIES_1 = enumEntries(values_1());
    return $ENTRIES_1;
  }
  var $ENTRIES_1;
  function OldPayloadType(name, ordinal, rawValue) {
    Enum.call(this, name, ordinal);
    this.sn_1 = rawValue;
  }
  var static_init_called_13;
  function static_init_13() {
    if (static_init_called_13)
      return Unit_instance;
    static_init_called_13 = true;
    CodecDataKind_WAV_BYTES_instance = new CodecDataKind('WAV_BYTES', 0);
    CodecDataKind_PCM_SAMPLES_instance = new CodecDataKind('PCM_SAMPLES', 1);
    CodecDataKind_RAW_BYTES_instance = new CodecDataKind('RAW_BYTES', 2);
    CodecDataKind_LOGICAL_BYTES_instance = new CodecDataKind('LOGICAL_BYTES', 3);
    CodecDataKind_TEXT_CHARACTERS_instance = new CodecDataKind('TEXT_CHARACTERS', 4);
  }
  var CodecDataKind_WAV_BYTES_instance;
  var CodecDataKind_PCM_SAMPLES_instance;
  var CodecDataKind_RAW_BYTES_instance;
  var CodecDataKind_LOGICAL_BYTES_instance;
  var CodecDataKind_TEXT_CHARACTERS_instance;
  function CodecDataKind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function checkedEndExclusive($this, offset, length) {
    // Inline function 'kotlin.require' call
    if (!(offset >= 0)) {
      var message = 'Codec range offset must not be negative';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(length >= 0)) {
      var message_0 = 'Codec range length must not be negative';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var end = add(fromInt(offset), fromInt(length));
    // Inline function 'kotlin.require' call
    if (!(compare(end, new Long(2147483647, 0)) <= 0)) {
      var message_1 = 'Codec range end exceeds the supported size';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    return convertToInt(end);
  }
  function Companion_2() {
  }
  var Companion_instance_4;
  function Companion_getInstance_0() {
    return Companion_instance_4;
  }
  function CodecDataRange(kind, offset, length) {
    this.tk_1 = kind;
    this.uk_1 = offset;
    this.vk_1 = length;
    this.wk_1 = checkedEndExclusive(Companion_instance_4, this.uk_1, this.vk_1);
  }
  protoOf(CodecDataRange).toString = function () {
    return 'CodecDataRange(kind=' + this.tk_1.toString() + ', offset=' + this.uk_1 + ', length=' + this.vk_1 + ')';
  };
  protoOf(CodecDataRange).hashCode = function () {
    var result = this.tk_1.hashCode();
    result = imul(result, 31) + this.uk_1 | 0;
    result = imul(result, 31) + this.vk_1 | 0;
    return result;
  };
  protoOf(CodecDataRange).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CodecDataRange))
      return false;
    if (!this.tk_1.equals(other.tk_1))
      return false;
    if (!(this.uk_1 === other.uk_1))
      return false;
    if (!(this.vk_1 === other.vk_1))
      return false;
    return true;
  };
  function CodecDataMapping(source, target, role) {
    this.yk_1 = source;
    this.zk_1 = target;
    this.al_1 = role;
    // Inline function 'kotlin.text.isNotBlank' call
    var this_0 = this.al_1;
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_0)) {
      var message = 'Codec mapping role must not be blank';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(CodecDataMapping).cv = function (source, target, role) {
    return new CodecDataMapping(source, target, role);
  };
  protoOf(CodecDataMapping).bl = function (source, target, role, $super) {
    source = source === VOID ? this.yk_1 : source;
    target = target === VOID ? this.zk_1 : target;
    role = role === VOID ? this.al_1 : role;
    return $super === VOID ? this.cv(source, target, role) : $super.cv.call(this, source, target, role);
  };
  protoOf(CodecDataMapping).toString = function () {
    return 'CodecDataMapping(source=' + this.yk_1.toString() + ', target=' + this.zk_1.toString() + ', role=' + this.al_1 + ')';
  };
  protoOf(CodecDataMapping).hashCode = function () {
    var result = this.yk_1.hashCode();
    result = imul(result, 31) + this.zk_1.hashCode() | 0;
    result = imul(result, 31) + getStringHashCode(this.al_1) | 0;
    return result;
  };
  protoOf(CodecDataMapping).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CodecDataMapping))
      return false;
    if (!this.yk_1.equals(other.yk_1))
      return false;
    if (!this.zk_1.equals(other.zk_1))
      return false;
    if (!(this.al_1 === other.al_1))
      return false;
    return true;
  };
  var static_init_called_14;
  function static_init_14() {
    if (static_init_called_14)
      return Unit_instance;
    static_init_called_14 = true;
    CodecDiagnosticSeverity_INFO_instance = new CodecDiagnosticSeverity('INFO', 0);
    CodecDiagnosticSeverity_WARNING_instance = new CodecDiagnosticSeverity('WARNING', 1);
    CodecDiagnosticSeverity_ERROR_instance = new CodecDiagnosticSeverity('ERROR', 2);
  }
  var CodecDiagnosticSeverity_INFO_instance;
  var CodecDiagnosticSeverity_WARNING_instance;
  var CodecDiagnosticSeverity_ERROR_instance;
  function CodecDiagnosticSeverity(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_15;
  function static_init_15() {
    if (static_init_called_15)
      return Unit_instance;
    static_init_called_15 = true;
    CodecStage_WAV_CONTAINER_instance = new CodecStage('WAV_CONTAINER', 0);
    CodecStage_PCM_NORMALIZATION_instance = new CodecStage('PCM_NORMALIZATION', 1);
    CodecStage_SIGNAL_ENCODE_instance = new CodecStage('SIGNAL_ENCODE', 2);
    CodecStage_SIGNAL_DECODE_instance = new CodecStage('SIGNAL_DECODE', 3);
    CodecStage_TRANSFER_ENCODE_instance = new CodecStage('TRANSFER_ENCODE', 4);
    CodecStage_TRANSFER_DECODE_instance = new CodecStage('TRANSFER_DECODE', 5);
    CodecStage_PROGRAM_ENCODE_instance = new CodecStage('PROGRAM_ENCODE', 6);
    CodecStage_PROGRAM_DECODE_instance = new CodecStage('PROGRAM_DECODE', 7);
  }
  var CodecStage_WAV_CONTAINER_instance;
  var CodecStage_PCM_NORMALIZATION_instance;
  var CodecStage_SIGNAL_ENCODE_instance;
  var CodecStage_SIGNAL_DECODE_instance;
  var CodecStage_TRANSFER_ENCODE_instance;
  var CodecStage_TRANSFER_DECODE_instance;
  var CodecStage_PROGRAM_ENCODE_instance;
  var CodecStage_PROGRAM_DECODE_instance;
  function CodecStage(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_16;
  function static_init_16() {
    if (static_init_called_16)
      return Unit_instance;
    static_init_called_16 = true;
    CodecDiagnosticCode_INVALID_ARGUMENT_instance = new CodecDiagnosticCode('INVALID_ARGUMENT', 0);
    CodecDiagnosticCode_UNSUPPORTED_FORMAT_instance = new CodecDiagnosticCode('UNSUPPORTED_FORMAT', 1);
    CodecDiagnosticCode_TRUNCATED_INPUT_instance = new CodecDiagnosticCode('TRUNCATED_INPUT', 2);
    CodecDiagnosticCode_INVALID_HEADER_instance = new CodecDiagnosticCode('INVALID_HEADER', 3);
    CodecDiagnosticCode_CHECKSUM_MISMATCH_instance = new CodecDiagnosticCode('CHECKSUM_MISMATCH', 4);
    CodecDiagnosticCode_SYNCHRONIZATION_LOST_instance = new CodecDiagnosticCode('SYNCHRONIZATION_LOST', 5);
    CodecDiagnosticCode_UNDEFINED_BYTE_instance = new CodecDiagnosticCode('UNDEFINED_BYTE', 6);
    CodecDiagnosticCode_MISSING_TERMINATOR_instance = new CodecDiagnosticCode('MISSING_TERMINATOR', 7);
    CodecDiagnosticCode_TRAILING_DATA_instance = new CodecDiagnosticCode('TRAILING_DATA', 8);
  }
  var CodecDiagnosticCode_INVALID_ARGUMENT_instance;
  var CodecDiagnosticCode_UNSUPPORTED_FORMAT_instance;
  var CodecDiagnosticCode_TRUNCATED_INPUT_instance;
  var CodecDiagnosticCode_INVALID_HEADER_instance;
  var CodecDiagnosticCode_CHECKSUM_MISMATCH_instance;
  var CodecDiagnosticCode_SYNCHRONIZATION_LOST_instance;
  var CodecDiagnosticCode_UNDEFINED_BYTE_instance;
  var CodecDiagnosticCode_MISSING_TERMINATOR_instance;
  var CodecDiagnosticCode_TRAILING_DATA_instance;
  function CodecDiagnosticCode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function CodecDiagnostic(severity, stage, code, message, range, details) {
    range = range === VOID ? null : range;
    details = details === VOID ? emptyMap() : details;
    this.il_1 = severity;
    this.jl_1 = stage;
    this.kl_1 = code;
    this.ll_1 = message;
    this.ml_1 = range;
    this.nl_1 = toMap(details);
    // Inline function 'kotlin.text.isNotBlank' call
    var this_0 = this.ll_1;
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_0)) {
      var message_0 = 'Codec diagnostic message must not be blank';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var tmp0 = details.t1();
    var tmp$ret$3;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$3 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (isBlank(element)) {
          tmp$ret$3 = false;
          break $l$block_0;
        }
      }
      tmp$ret$3 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$3) {
      var message_1 = 'Codec diagnostic detail keys must not be blank';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
  }
  function Success_13(value, diagnostics) {
    diagnostics = diagnostics === VOID ? emptyList() : diagnostics;
    this.oo_1 = value;
    this.po_1 = toList(diagnostics);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(diagnostics, Collection)) {
        tmp = diagnostics.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = diagnostics.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (element.il_1.equals(CodecDiagnosticSeverity_ERROR_getInstance())) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$0) {
      var message = 'A successful codec result must not contain error diagnostics';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(Success_13).dv = function () {
    return this.po_1;
  };
  function Failure_13(diagnostics) {
    this.qo_1 = toList(diagnostics);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(diagnostics, Collection)) {
        tmp = diagnostics.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = diagnostics.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (element.il_1.equals(CodecDiagnosticSeverity_ERROR_getInstance())) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    // Inline function 'kotlin.require' call
    if (!tmp$ret$0) {
      var message = 'A failed codec result must contain at least one error diagnostic';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(Failure_13).dv = function () {
    return this.qo_1;
  };
  function LogicalByteSequence(bytes) {
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.on_1 = bytes.slice();
  }
  protoOf(LogicalByteSequence).m = function () {
    return this.on_1.length;
  };
  protoOf(LogicalByteSequence).rm = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.on_1.slice();
  };
  function RawTransferByteSequence(bytes) {
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.qm_1 = bytes.slice();
  }
  protoOf(RawTransferByteSequence).m = function () {
    return this.qm_1.length;
  };
  protoOf(RawTransferByteSequence).rm = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.qm_1.slice();
  };
  protoOf(RawTransferByteSequence).oq = function (index) {
    return this.qm_1[index] & 255;
  };
  function PcmSampleSequence(samples) {
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.pk_1 = samples.slice();
  }
  protoOf(PcmSampleSequence).m = function () {
    return this.pk_1.length;
  };
  protoOf(PcmSampleSequence).qk = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.pk_1.slice();
  };
  function WavByteSequence(bytes) {
    var tmp = this;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.wp_1 = bytes.slice();
  }
  protoOf(WavByteSequence).rm = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.wp_1.slice();
  };
  function OldTransferPayload(type, rawBytes) {
    this.bp_1 = type;
    this.cp_1 = rawBytes.rm();
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    // Inline function 'kotlin.require' call
    if (!!(this.cp_1.length === 0)) {
      var message = 'OLD payload must contain a type byte';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!((this.cp_1[0] & 255) === this.bp_1.sn_1)) {
      var message_0 = 'OLD payload type does not match its first raw byte';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  protoOf(OldTransferPayload).dp = function () {
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    return this.cp_1.slice();
  };
  var static_init_called_17;
  function static_init_17() {
    if (static_init_called_17)
      return Unit_instance;
    static_init_called_17 = true;
    WavAudioEncoding_PCM_instance = new WavAudioEncoding('PCM', 0, 1);
  }
  var WavAudioEncoding_PCM_instance;
  function WavAudioEncoding(name, ordinal, formatCode) {
    Enum.call(this, name, ordinal);
    this.qp_1 = formatCode;
  }
  function WavPcmFormat(sampleRate, channelCount, bitsPerSample, encoding) {
    encoding = encoding === VOID ? WavAudioEncoding_PCM_getInstance() : encoding;
    this.xp_1 = sampleRate;
    this.yp_1 = channelCount;
    this.zp_1 = bitsPerSample;
    this.aq_1 = encoding;
    // Inline function 'kotlin.require' call
    if (!(this.xp_1 > 0)) {
      var message = 'WAV sample rate must be positive';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(this.yp_1 > 0)) {
      var message_0 = 'WAV channel count must be positive';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.require' call
    if (!(this.zp_1 > 0)) {
      var message_1 = 'WAV bits per sample must be positive';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
  }
  protoOf(WavPcmFormat).toString = function () {
    return 'WavPcmFormat(sampleRate=' + this.xp_1 + ', channelCount=' + this.yp_1 + ', bitsPerSample=' + this.zp_1 + ', encoding=' + this.aq_1.toString() + ')';
  };
  protoOf(WavPcmFormat).hashCode = function () {
    var result = this.xp_1;
    result = imul(result, 31) + this.yp_1 | 0;
    result = imul(result, 31) + this.zp_1 | 0;
    result = imul(result, 31) + this.aq_1.hashCode() | 0;
    return result;
  };
  protoOf(WavPcmFormat).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WavPcmFormat))
      return false;
    if (!(this.xp_1 === other.xp_1))
      return false;
    if (!(this.yp_1 === other.yp_1))
      return false;
    if (!(this.zp_1 === other.zp_1))
      return false;
    if (!this.aq_1.equals(other.aq_1))
      return false;
    return true;
  };
  function OldPayloadType_BASIC_getInstance() {
    static_init_12();
    return OldPayloadType_BASIC_instance;
  }
  function OldPayloadType_PASSWORD_PROTECTED_BASIC_getInstance() {
    static_init_12();
    return OldPayloadType_PASSWORD_PROTECTED_BASIC_instance;
  }
  function OldPayloadType_BINARY_getInstance() {
    static_init_12();
    return OldPayloadType_BINARY_instance;
  }
  function CodecDataKind_WAV_BYTES_getInstance() {
    static_init_13();
    return CodecDataKind_WAV_BYTES_instance;
  }
  function CodecDataKind_PCM_SAMPLES_getInstance() {
    static_init_13();
    return CodecDataKind_PCM_SAMPLES_instance;
  }
  function CodecDataKind_RAW_BYTES_getInstance() {
    static_init_13();
    return CodecDataKind_RAW_BYTES_instance;
  }
  function CodecDataKind_LOGICAL_BYTES_getInstance() {
    static_init_13();
    return CodecDataKind_LOGICAL_BYTES_instance;
  }
  function CodecDiagnosticSeverity_INFO_getInstance() {
    static_init_14();
    return CodecDiagnosticSeverity_INFO_instance;
  }
  function CodecDiagnosticSeverity_WARNING_getInstance() {
    static_init_14();
    return CodecDiagnosticSeverity_WARNING_instance;
  }
  function CodecDiagnosticSeverity_ERROR_getInstance() {
    static_init_14();
    return CodecDiagnosticSeverity_ERROR_instance;
  }
  function CodecStage_WAV_CONTAINER_getInstance() {
    static_init_15();
    return CodecStage_WAV_CONTAINER_instance;
  }
  function CodecStage_SIGNAL_ENCODE_getInstance() {
    static_init_15();
    return CodecStage_SIGNAL_ENCODE_instance;
  }
  function CodecStage_SIGNAL_DECODE_getInstance() {
    static_init_15();
    return CodecStage_SIGNAL_DECODE_instance;
  }
  function CodecStage_TRANSFER_ENCODE_getInstance() {
    static_init_15();
    return CodecStage_TRANSFER_ENCODE_instance;
  }
  function CodecStage_TRANSFER_DECODE_getInstance() {
    static_init_15();
    return CodecStage_TRANSFER_DECODE_instance;
  }
  function CodecStage_PROGRAM_ENCODE_getInstance() {
    static_init_15();
    return CodecStage_PROGRAM_ENCODE_instance;
  }
  function CodecStage_PROGRAM_DECODE_getInstance() {
    static_init_15();
    return CodecStage_PROGRAM_DECODE_instance;
  }
  function CodecDiagnosticCode_INVALID_ARGUMENT_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_INVALID_ARGUMENT_instance;
  }
  function CodecDiagnosticCode_UNSUPPORTED_FORMAT_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_UNSUPPORTED_FORMAT_instance;
  }
  function CodecDiagnosticCode_TRUNCATED_INPUT_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_TRUNCATED_INPUT_instance;
  }
  function CodecDiagnosticCode_INVALID_HEADER_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_INVALID_HEADER_instance;
  }
  function CodecDiagnosticCode_CHECKSUM_MISMATCH_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_CHECKSUM_MISMATCH_instance;
  }
  function CodecDiagnosticCode_SYNCHRONIZATION_LOST_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_SYNCHRONIZATION_LOST_instance;
  }
  function CodecDiagnosticCode_UNDEFINED_BYTE_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_UNDEFINED_BYTE_instance;
  }
  function CodecDiagnosticCode_MISSING_TERMINATOR_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_MISSING_TERMINATOR_instance;
  }
  function CodecDiagnosticCode_TRAILING_DATA_getInstance() {
    static_init_16();
    return CodecDiagnosticCode_TRAILING_DATA_instance;
  }
  function WavAudioEncoding_PCM_getInstance() {
    static_init_17();
    return WavAudioEncoding_PCM_instance;
  }
  function verified(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof Success_13) {
      var tmp0 = _this__u8e3s4.po_1;
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.all' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.p();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.j();
        while (_iterator__ex2g4s.k()) {
          var element = _iterator__ex2g4s.l();
          if (!element.il_1.equals(CodecDiagnosticSeverity_INFO_getInstance())) {
            tmp$ret$0 = false;
            break $l$block_0;
          }
        }
        tmp$ret$0 = true;
      }
      tmp = tmp$ret$0;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.check' call
    if (!tmp) {
      var tmp_1 = _this__u8e3s4.dv();
      var message = joinToString(tmp_1, VOID, VOID, VOID, VOID, VOID, verified$lambda);
      throw IllegalStateException_init_$Create$(toString(message));
    }
    return _this__u8e3s4.oo_1;
  }
  function compileBasic(id, text) {
    var program = BasicProgramCodec_instance.kj(encodeToByteArray(text), id);
    // Inline function 'kotlin.require' call
    if (!(program instanceof Success_8)) {
      var message = 'BASIC_COMPILE_ERROR: ' + toString(program);
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return program.sj_1;
  }
  function image(_this__u8e3s4) {
    // Inline function 'kotlin.require' call
    if (!(_this__u8e3s4 instanceof Success_14)) {
      var message = 'INVALID_OLD_BASIC';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return _this__u8e3s4.ev_1;
  }
  function encodeBasicWav(id, name, text) {
    var dialect = MachineCatalog_getInstance().ef(id).bc_1;
    var program = compileBasic(id, text);
    // Inline function 'kotlin.require' call
    if (!(program.length > 2)) {
      var message = 'EMPTY_BASIC';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    switch (dialect.x1_1) {
      case 0:
        var body = image(DesktopOldBasicTransferAdapter_instance.qq(program));
        return verified(OldWavCodec_instance.kp(name, new LogicalByteSequence(body))).np_1.iq_1.rm();
      case 1:
        tmp = verified(S1BasicCodec_instance.nq(name, verified(S1BasicCodec_instance.qq(program)))).sq_1;
        break;
      case 2:
        tmp = verified(S2BasicCodec_instance.ru(name, verified(S2BasicCodec_instance.qq(program)))).su_1;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var raw = tmp;
    var tmp_0 = S1SignalEncoder_instance;
    // Inline function 'kotlin.collections.plus' call
    var tmp0 = raw.rm();
    // Inline function 'kotlin.byteArrayOf' call
    // Inline function 'kotlin.collections.plus' call
    var elements = new Int8Array([-1]);
    var tmp$ret$2 = primitiveArrayConcat([tmp0, elements]);
    var signal = verified(tmp_0.ep(new RawTransferByteSequence(tmp$ret$2)));
    return verified(PcmWavWriter_instance.hq(signal.lu_1, signal.ku_1)).iq_1.rm();
  }
  function BasicTape(name, text, image) {
    this.hv_1 = name;
    this.iv_1 = text;
    this.jv_1 = image;
  }
  protoOf(BasicTape).toString = function () {
    return 'BasicTape(name=' + this.hv_1 + ', text=' + this.iv_1 + ', image=' + toString(this.jv_1) + ')';
  };
  protoOf(BasicTape).hashCode = function () {
    var result = getStringHashCode(this.hv_1);
    result = imul(result, 31) + getStringHashCode(this.iv_1) | 0;
    result = imul(result, 31) + hashCode(this.jv_1) | 0;
    return result;
  };
  protoOf(BasicTape).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof BasicTape))
      return false;
    if (!(this.hv_1 === other.hv_1))
      return false;
    if (!(this.iv_1 === other.iv_1))
      return false;
    if (!equals(this.jv_1, other.jv_1))
      return false;
    return true;
  };
  function decodeBasicWav(id, bytes) {
    var pcm = verified(PcmNormalizer_instance.fq(verified(PcmWavReader_instance.vp(new WavByteSequence(bytes)))));
    var raw = MachineCatalog_getInstance().ef(id).bc_1.equals(MachineBasicDialect_OLD_getInstance()) ? verified(OldSignalDecoder_instance.fo(pcm)).jo_1 : verified(S1SignalDecoder_instance.fo(pcm)).xt_1;
    return decodeBasicRaw(id, raw);
  }
  function decodeBasicRaw(id, raw) {
    var dialect = MachineCatalog_getInstance().ef(id).bc_1;
    var tmp;
    if (dialect.equals(MachineBasicDialect_OLD_getInstance())) {
      var payload = verified(OldPayloadDecoder_getInstance().pm(raw));
      // Inline function 'kotlin.require' call
      if (!payload.tm_1.equals(OldPayloadType_BASIC_getInstance())) {
        var message = 'UNSUPPORTED_FORMAT';
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = to(payload.um_1, image(DesktopOldBasicTransferAdapter_instance.kv(payload.vm_1.rm())));
    } else {
      var tmp_0;
      if (dialect.equals(MachineBasicDialect_S1_getInstance())) {
        var payload_0 = verified(S1BasicCodec_instance.pm(raw));
        // Inline function 'kotlin.require' call
        if (!!payload_0.ar_1) {
          var message_0 = 'UNSUPPORTED_FORMAT';
          throw IllegalArgumentException_init_$Create$(toString(message_0));
        }
        tmp_0 = to(payload_0.wq_1, verified(S1BasicCodec_instance.rq(payload_0.xq_1)).rm());
      } else {
        var payload_1 = verified(S2BasicCodec_instance.pm(raw));
        // Inline function 'kotlin.require' call
        if (!payload_1.yu_1.equals(S2BasicType_BASIC_getInstance())) {
          var message_1 = 'UNSUPPORTED_FORMAT';
          throw IllegalArgumentException_init_$Create$(toString(message_1));
        }
        tmp_0 = to(payload_1.wu_1, verified(S2BasicCodec_instance.rq(payload_1.xu_1)).rm());
      }
      tmp = tmp_0;
    }
    var _destruct__k2r9zo = tmp;
    var name = _destruct__k2r9zo.i9();
    var image_0 = _destruct__k2r9zo.j9();
    var decoded = BasicProgramCodec_instance.rj(image_0, id);
    // Inline function 'kotlin.require' call
    if (!(decoded instanceof Success_9)) {
      var message_2 = 'BASIC_DECODE_ERROR: ' + toString(decoded);
      throw IllegalArgumentException_init_$Create$(toString(message_2));
    }
    var text = decodeToString(decoded.zj_1, VOID, VOID, true);
    // Inline function 'kotlin.require' call
    if (!contentEquals(compileBasic(id, text), image_0)) {
      var message_3 = 'BASIC_ROUND_TRIP_MISMATCH';
      throw IllegalArgumentException_init_$Create$(toString(message_3));
    }
    return new BasicTape(name, text, image_0);
  }
  function verified$lambda(it) {
    return it.jl_1.toString() + ' ' + it.kl_1.toString() + ' ' + it.ll_1;
  }
  function block_0($this, samples, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        append_0($this, samples[i]);
      }
       while (inductionVariable < size);
  }
  function sample($this, i) {
    return $this.vv_1[i & 127];
  }
  function append_0($this, x) {
    $this.vv_1[$this.wv_1 & 127] = x;
    $this.wv_1 = $this.wv_1 + 1 | 0;
    if (($this.wv_1 - $this.xv_1 | 0) >= $this.tv_1) {
      var _unary__edvuaz = $this.xv_1;
      $this.xv_1 = _unary__edvuaz + 1 | 0;
      step_0($this, _unary__edvuaz);
    }
  }
  function step_0($this, i) {
    if ($this.yv_1 < 0) {
      if (abs(sample($this, i) - (i === 0 ? 0 : sample($this, i - 1 | 0)) | 0) <= $this.uv_1)
        return Unit_instance;
      $this.yv_1 = i;
    }
    var tmp;
    if ($this.qv_1 == null) {
      tmp = i;
    } else {
      var tmp0 = $this.yv_1;
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = (i - imul(2, $this.rv_1) | 0) + 1 | 0;
      tmp = Math.max(tmp0, b);
    }
    var from = tmp;
    var difference = 0;
    var inductionVariable = from;
    if (inductionVariable <= i)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        difference = difference + abs(sample($this, j) - ((j - $this.rv_1 | 0) >= $this.yv_1 ? sample($this, j - $this.rv_1 | 0) : 0) | 0) | 0;
      }
       while (!(j === i));
    if ((difference / ((i - from | 0) + 1 | 0) | 0) > $this.uv_1) {
      $this.zv_1 = 0;
      $this.aw_1 = 0;
    } else if ($this.aw_1 > 3) {
      $this.zv_1 = 1;
    } else {
      $this.aw_1 = $this.aw_1 + 1 | 0;
    }
    if ($this.bw_1) {
      if ($this.dw_1 > 0) {
        $this.dw_1 = $this.dw_1 - 1 | 0;
      } else {
        if ($this.zv_1 === 0) {
          var first = i + ($this.sv_1 / 4 | 0) | 0;
          var tmp0_0 = $this.wv_1;
          // Inline function 'kotlin.comparisons.minOf' call
          var b_0 = i + $this.tv_1 | 0;
          var end = Math.min(tmp0_0, b_0);
          var tmp_0;
          if (first < end) {
            var tmp0_1 = until(first, end);
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.collections.none' call
              var tmp_1;
              if (isInterface(tmp0_1, Collection)) {
                tmp_1 = tmp0_1.p();
              } else {
                tmp_1 = false;
              }
              if (tmp_1) {
                tmp$ret$2 = true;
                break $l$block_0;
              }
              var inductionVariable_0 = tmp0_1.u_1;
              var last = tmp0_1.v_1;
              if (inductionVariable_0 <= last)
                do {
                  var element = inductionVariable_0;
                  inductionVariable_0 = inductionVariable_0 + 1 | 0;
                  var it = element;
                  if (abs(sample($this, it)) > $this.uv_1) {
                    tmp$ret$2 = false;
                    break $l$block_0;
                  }
                }
                 while (!(element === last));
              tmp$ret$2 = true;
            }
            tmp_0 = tmp$ret$2;
          } else {
            tmp_0 = false;
          }
          if (tmp_0)
            return Unit_instance;
          $this.bw_1 = false;
          $this.dw_1 = imul($this.sv_1, 3) / 2 | 0;
          if ($this.ew_1 === 1)
            $this.hw_1 = i;
        } else {
          var tmp_2;
          $this.cw_1 = $this.cw_1 + 1 | 0;
          if ($this.cw_1 > 1000) {
            tmp_2 = $this.ew_1 === 16;
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            $this.gw_1 = true;
            $this.ew_1 = 1;
            $this.fw_1 = 0;
            $this.hw_1 = -1;
          }
        }
      }
    } else {
      $this.dw_1 = $this.dw_1 - 1 | 0;
      if ($this.dw_1 === 0) {
        $this.dw_1 = $this.sv_1;
        if (!($this.zv_1 === 0))
          $this.fw_1 = $this.fw_1 | $this.ew_1;
        $this.ew_1 = imul($this.ew_1, 2);
        if ($this.ew_1 === 16 || $this.ew_1 === 256) {
          $this.bw_1 = true;
          $this.cw_1 = 0;
        }
        if ($this.ew_1 === 256) {
          if ($this.gw_1) {
            if ($this.jw_1 === $this.iw_1.length) {
              fail_0($this, 'LIMIT_EXCEEDED');
            }
            var _unary__edvuaz = $this.jw_1;
            $this.jw_1 = _unary__edvuaz + 1 | 0;
            $this.iw_1[_unary__edvuaz] = toByte($this.fw_1);
          }
          $this.ew_1 = 1;
          $this.fw_1 = 0;
          $this.hw_1 = -1;
        }
      }
    }
  }
  function fail_0($this, code) {
    var tmp = $this;
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = $this.hw_1;
    var tmp$ret$0 = Math.max(0, b);
    tmp.kw_1 = numberToInt(tmp$ret$0 * $this.lv_1 / $this.pv_1);
    // Inline function 'kotlin.error' call
    var message = 'SIGNAL_DECODE ' + code;
    throw IllegalStateException_init_$Create$(toString(message));
  }
  function OldBasicStream$block$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      var tmp0 = p0;
      block_0(tmp0, p0_0, p1);
      return Unit_instance;
    }, 2, 0, 4, 'block', [p0]);
  }
  function OldBasicStream(inputRate, channels, bits, channel) {
    this.lv_1 = inputRate;
    this.mv_1 = channels;
    this.nv_1 = bits;
    this.ov_1 = channel;
    this.pv_1 = this.lv_1 > 32000 ? 16000 : this.lv_1;
    var tmp = this;
    var tmp_0;
    if (this.pv_1 === this.lv_1) {
      tmp_0 = null;
    } else {
      tmp_0 = new StreamingFir(this.lv_1, OldBasicStream$block$ref(this));
    }
    tmp.qv_1 = tmp_0;
    this.rv_1 = this.pv_1 / 4000 | 0;
    this.sv_1 = this.pv_1 / 500 | 0;
    this.tv_1 = imul(this.sv_1, 3) / 4 | 0;
    this.uv_1 = 5120;
    this.vv_1 = new Int16Array(128);
    this.wv_1 = 0;
    this.xv_1 = 0;
    this.yv_1 = -1;
    this.zv_1 = 0;
    this.aw_1 = 0;
    this.bw_1 = true;
    this.cw_1 = 0;
    this.dw_1 = 0;
    this.ew_1 = 1;
    this.fw_1 = 0;
    this.gw_1 = false;
    this.hw_1 = -1;
    this.iw_1 = new Int8Array(81920);
    this.jw_1 = 0;
    this.kw_1 = null;
  }
  protoOf(OldBasicStream).lw = function (bytes) {
    var width = this.nv_1 / 8 | 0;
    var stride = imul(this.mv_1, width);
    if (!(this.qv_1 == null))
      return this.qv_1.ot(bytes, stride, width, this.ov_1);
    var i = 0;
    while (i < bytes.length) {
      var tmp = PcmNormalizer_instance;
      var tmp_0 = i;
      var tmp0_elvis_lhs = this.ov_1;
      var first = tmp.gq(bytes, tmp_0 + imul(tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs, width) | 0, this.nv_1);
      var mono = this.ov_1 == null && this.mv_1 === 2 ? (first + PcmNormalizer_instance.gq(bytes, i + width | 0, this.nv_1) | 0) / 2 | 0 : first;
      append_0(this, toShort(mono));
      i = i + stride | 0;
    }
  };
  protoOf(OldBasicStream).pt = function () {
    var tmp0_safe_receiver = this.qv_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.rt();
    }
    while (this.xv_1 < this.wv_1) {
      var _unary__edvuaz = this.xv_1;
      this.xv_1 = _unary__edvuaz + 1 | 0;
      step_0(this, _unary__edvuaz);
    }
    if (this.jw_1 === 0 || this.hw_1 >= 0 || !this.bw_1 || !(this.ew_1 === 1)) {
      fail_0(this, 'SYNCHRONIZATION_LOST');
    }
    return new RawTransferByteSequence(copyOf_0(this.iw_1, this.jw_1));
  };
  function BasicStream(model, rate, channels, bits, frames, channel) {
    this.mw_1 = frames;
    this.nw_1 = new MachineId(model);
    this.ow_1 = imul(channels, bits / 8 | 0);
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!listOf_0([8000, 16000, 24000, 32000, 44100, 48000]).m1(rate)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!((1 <= channels ? channels <= 2 : false) && listOf_0([8, 16]).m1(bits) && this.mw_1 > 0)) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var tmp;
    if (channel == null) {
      tmp = true;
    } else {
      tmp = 0 <= channel ? channel < channels : false;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    this.pw_1 = basicFormat(model) === 'OLD' ? new OldBasicStream(rate, channels, bits, channel) : null;
    this.qw_1 = this.pw_1 == null ? S1BinaryStream_init_$Create$(new WavPcmFormat(rate, channels, bits), this.mw_1, channel) : null;
    this.rw_1 = 0;
    this.sw_1 = false;
    this.tw_1 = null;
  }
  protoOf(BasicStream).uw = function () {
    var tmp0_safe_receiver = this.pw_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kw_1;
    var tmp;
    if (tmp1_elvis_lhs == null) {
      var tmp2_safe_receiver = this.qw_1;
      tmp = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.ls_1;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    return tmp;
  };
  protoOf(BasicStream).feed = function (bytes, firstFrame) {
    // Inline function 'kotlin.check' call
    if (!!this.sw_1) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    var tmp;
    var tmp_0;
    var tmp_1;
    if (firstFrame === this.rw_1) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      // Inline function 'kotlin.collections.isEmpty' call
      tmp_1 = !(bytes.length === 0);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = (bytes.length % this.ow_1 | 0) === 0;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = (bytes.length / this.ow_1 | 0) <= (this.mw_1 - this.rw_1 | 0);
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message = 'INVALID_INPUT';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    if (!(this.pw_1 == null)) {
      this.pw_1.lw(bytes);
    } else {
      ensureNotNull(this.qw_1).kt(bytes, firstFrame);
    }
    this.rw_1 = this.rw_1 + (bytes.length / this.ow_1 | 0) | 0;
  };
  protoOf(BasicStream).finishSignal = function () {
    // Inline function 'kotlin.check' call
    if (!!this.sw_1) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    this.sw_1 = true;
    var tmp;
    if (this.rw_1 === this.mw_1) {
      tmp = true;
    } else {
      var tmp0_safe_receiver = this.qw_1;
      tmp = !((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.ls_1) == null);
    }
    // Inline function 'kotlin.check' call
    if (!tmp) {
      var message = 'TRUNCATED_INPUT';
      throw IllegalStateException_init_$Create$(toString(message));
    }
    var tmp1_safe_receiver = this.pw_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.pt();
    var raw = tmp2_elvis_lhs == null ? verified(ensureNotNull(this.qw_1).qt()) : tmp2_elvis_lhs;
    this.tw_1 = raw;
    return raw.oq(0);
  };
  protoOf(BasicStream).vw = function () {
    // Inline function 'kotlin.require' call
    if (!(!(this.pw_1 == null) && this.finishSignal() === 98)) {
      var message = 'UNSUPPORTED_FORMAT';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.checkNotNull' call
    var tmp0 = this.tw_1;
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message_0 = 'Required value was null.';
        throw IllegalStateException_init_$Create$(toString(message_0));
      } else {
        tmp$ret$3 = tmp0;
        break $l$block;
      }
    }
    var raw = tmp$ret$3;
    var tmp;
    if (raw.m() >= 19) {
      var size = (imul(raw.oq(16), 256) + raw.oq(17) | 0) + 1 | 0;
      var end = (19 + size | 0) + (size / 8 | 0) | 0;
      tmp = raw.m() === (end + 1 | 0) && raw.oq(end) === 15 ? new RawTransferByteSequence(copyOf_0(raw.rm(), end)) : raw;
    } else {
      tmp = raw;
    }
    var payload = tmp;
    var bin = verified(OldPayloadDecoder_getInstance().pm(payload));
    // Inline function 'kotlin.requireNotNull' call
    var tmp0_0 = bin.xm_1;
    var tmp$ret$6;
    $l$block_0: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0_0 == null) {
        var message_1 = 'Required value was null.';
        throw IllegalArgumentException_init_$Create$(toString(message_1));
      } else {
        tmp$ret$6 = tmp0_0;
        break $l$block_0;
      }
    }
    var tmp_0 = tmp$ret$6;
    // Inline function 'kotlin.requireNotNull' call
    var tmp0_1 = bin.an_1;
    var tmp$ret$9;
    $l$block_1: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0_1 == null) {
        var message_2 = 'Required value was null.';
        throw IllegalArgumentException_init_$Create$(toString(message_2));
      } else {
        tmp$ret$9 = tmp0_1;
        break $l$block_1;
      }
    }
    var tmp$ret$8 = tmp$ret$9;
    return new BinResult(bin.um_1, tmp_0, tmp$ret$8, bin.vm_1.rm());
  };
  protoOf(BasicStream).finish = function () {
    this.finishSignal();
    return this.interpret(this.nw_1.ld_1);
  };
  protoOf(BasicStream).interpret = function (model) {
    // Inline function 'kotlin.require' call
    if (!(basicFormat(model) === 'OLD' === !(this.pw_1 == null))) {
      var message = 'UNSUPPORTED_FORMAT';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp = new MachineId(model);
    // Inline function 'kotlin.checkNotNull' call
    var tmp0 = this.tw_1;
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message_0 = 'Required value was null.';
        throw IllegalStateException_init_$Create$(toString(message_0));
      } else {
        tmp$ret$3 = tmp0;
        break $l$block;
      }
    }
    var tmp$ret$2 = tmp$ret$3;
    var tape = decodeBasicRaw(tmp, tmp$ret$2);
    return new BasicResult(tape.hv_1, tape.iv_1, tape.jv_1.length);
  };
  protoOf(BasicStream).cancel = function () {
    this.sw_1 = true;
    this.tw_1 = null;
    var tmp0_safe_receiver = this.qw_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.ht();
    }
  };
  function DirectBinStream(model, rate, channels, bits, frames, channel) {
    this.ww_1 = rate;
    this.xw_1 = channels;
    this.yw_1 = frames;
    this.zw_1 = channel;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(!(basicFormat(model) === 'OLD') && listOf_0([44100, 48000]).m1(this.ww_1) && bits === 16)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    var tmp_0;
    var containsArg = this.xw_1;
    if (1 <= containsArg ? containsArg <= 2 : false) {
      var containsUpper = this.xw_1;
      var containsArg_0 = this.zw_1;
      tmp_0 = 0 <= containsArg_0 ? containsArg_0 < containsUpper : false;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = this.yw_1 > 0;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    this.ax_1 = directInstance();
    this.bx_1 = directBytes(this.ax_1.memory.buffer, this.ax_1.inputPtr(), 262144);
    this.accelerated = true;
    this.direct = true;
    this.cx_1 = 0;
    this.dx_1 = false;
    this.ex_1 = 0;
    this.errorFrame = null;
  }
  protoOf(DirectBinStream).fx = function () {
    return this.accelerated;
  };
  protoOf(DirectBinStream).gx = function () {
    return this.direct;
  };
  protoOf(DirectBinStream).uw = function () {
    return this.errorFrame;
  };
  protoOf(DirectBinStream).feed = function (pcm, firstFrame) {
    // Inline function 'kotlin.check' call
    if (!!this.dx_1) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    var stride = imul(2, this.xw_1);
    var tmp;
    var tmp_0;
    if (firstFrame === this.cx_1) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      // Inline function 'kotlin.collections.isEmpty' call
      tmp_0 = !(pcm.length === 0);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = (pcm.length % stride | 0) === 0;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!((pcm.length / stride | 0) <= (this.yw_1 - this.cx_1 | 0))) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var offset = 0;
    while (offset < pcm.length && this.ex_1 === 0) {
      var tmp0 = pcm.length - offset | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = imul(65536, stride);
      var size = Math.min(tmp0, b);
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.asDynamic' call
      this.bx_1.set(pcm.subarray(offset, offset + size | 0));
      this.ex_1 = this.ax_1.push(this.ww_1, this.xw_1, this.zw_1, this.cx_1 + (offset / stride | 0) | 0, size / stride | 0);
      if (!(this.ex_1 === 0))
        this.errorFrame = this.ax_1.errorAt();
      offset = offset + size | 0;
    }
    this.cx_1 = this.cx_1 + (pcm.length / stride | 0) | 0;
  };
  protoOf(DirectBinStream).cancel = function () {
    this.dx_1 = true;
  };
  protoOf(DirectBinStream).finish = function () {
    // Inline function 'kotlin.check' call
    if (!!this.dx_1) {
      throw IllegalStateException_init_$Create$('Check failed.');
    }
    this.dx_1 = true;
    if (this.ex_1 === 0 && !(this.cx_1 === this.yw_1)) {
      this.errorFrame = this.cx_1;
      // Inline function 'kotlin.error' call
      var message = 'TRUNCATED_INPUT';
      throw IllegalStateException_init_$Create$(toString(message));
    }
    var n = this.ax_1.finishDirect(this.ww_1);
    if (n <= 0) {
      this.errorFrame = this.ax_1.errorAt();
      var tmp0_subject = -n | 0;
      // Inline function 'kotlin.error' call
      var message_0 = tmp0_subject === 2 ? 'TRUNCATED_INPUT' : tmp0_subject === 3 ? 'TRAILING_DATA' : 'SYNCHRONIZATION_LOST';
      throw IllegalStateException_init_$Create$(toString(message_0));
    }
    var decoded = S1BinaryCodec_instance.pm(new RawTransferByteSequence(directBytes(this.ax_1.memory.buffer, this.ax_1.rawPtr(), n)));
    if (decoded instanceof Failure_13) {
      var tmp1_safe_receiver = first_1(decoded.qo_1).ml_1;
      var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.uk_1;
      var index = tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
      this.errorFrame = (0 <= index ? index < n : false) ? this.ax_1.offset(index) : this.cx_1;
    }
    var bin = verified(decoded);
    return new BinResult(bin.hr_1, bin.ir_1, bin.mr_1, bin.jr_1.rm());
  };
  function directBytes(buffer, offset, size) {
    return new Int8Array(buffer, offset, size);
  }
  function directInstance() {
    var text = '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';
    return function (encoded) {
      var raw = atob(encoded), data = new Uint8Array(raw.length);
      for (var i = 0; i < raw.length; i++)
        data[i] = raw.charCodeAt(i);
      return (new WebAssembly.Instance(new WebAssembly.Module(data))).exports;
    }(text);
  }
  function basicModels() {
    // Inline function 'kotlin.collections.map' call
    var this_0 = MachineCatalog_getInstance().yc_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var tmp$ret$2 = item.ub_1.ld_1;
      destination.i(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(destination);
  }
  function basicFormat(model) {
    return MachineCatalog_getInstance().ef(new MachineId(model)).bc_1.w1_1;
  }
  function encodeBasic(model, name, text) {
    return encodeBasicWav(new MachineId(model), name, text);
  }
  function BasicResult(name, text, size) {
    this.name = name;
    this.text = text;
    this.size = size;
  }
  protoOf(BasicResult).hx = function () {
    return this.name;
  };
  protoOf(BasicResult).ix = function () {
    return this.text;
  };
  protoOf(BasicResult).m = function () {
    return this.size;
  };
  function decodeBasic_0(model, wav) {
    var tape = decodeBasicWav(new MachineId(model), wav);
    return new BasicResult(tape.hv_1, tape.iv_1, tape.jv_1.length);
  }
  function encodeBin(model, name, startAddress, bytes) {
    if (model === 'pc-1245') {
      var tmp;
      if (name.length <= 7) {
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.text.all' call
          var inductionVariable = 0;
          while (inductionVariable < charSequenceLength(name)) {
            var element = charSequenceGet(name, inductionVariable);
            inductionVariable = inductionVariable + 1 | 0;
            if (!((_Char___init__impl__6a9atx(65) <= element ? element <= _Char___init__impl__6a9atx(90) : false) || (_Char___init__impl__6a9atx(48) <= element ? element <= _Char___init__impl__6a9atx(57) : false))) {
              tmp$ret$0 = false;
              break $l$block;
            }
          }
          tmp$ret$0 = true;
        }
        tmp = tmp$ret$0;
      } else {
        tmp = false;
      }
      // Inline function 'kotlin.require' call
      if (!tmp) {
        var message = 'INVALID_NAME';
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
      var tmp_0;
      if (0 <= startAddress ? startAddress <= 65535 : false) {
        var containsUpper = 65536 - startAddress | 0;
        var containsArg = bytes.length;
        tmp_0 = 1 <= containsArg ? containsArg <= containsUpper : false;
      } else {
        tmp_0 = false;
      }
      // Inline function 'kotlin.require' call
      if (!tmp_0) {
        var message_0 = 'ADDRESS_RANGE';
        throw IllegalArgumentException_init_$Create$(toString(message_0));
      }
      return verified(OldWavCodec_instance.tn(name, startAddress, new LogicalByteSequence(bytes))).np_1.iq_1.rm();
    }
    requireS1Bin(model);
    // Inline function 'kotlin.require' call
    if (!(name.length <= 7)) {
      var message_1 = 'INVALID_NAME';
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    var raw = verified(S1BinaryCodec_instance.cr(name, startAddress, new LogicalByteSequence(bytes))).dr_1;
    var signal = verified(S1SignalEncoder_instance.ep(raw));
    return verified(PcmWavWriter_instance.hq(signal.lu_1, signal.ku_1)).iq_1.rm();
  }
  function BinResult(name, startAddress, endAddress, bytes) {
    this.name = name;
    this.startAddress = startAddress;
    this.endAddress = endAddress;
    this.bytes = bytes;
  }
  protoOf(BinResult).hx = function () {
    return this.name;
  };
  protoOf(BinResult).jx = function () {
    return this.startAddress;
  };
  protoOf(BinResult).kx = function () {
    return this.endAddress;
  };
  protoOf(BinResult).lx = function () {
    return this.bytes;
  };
  function BinStream(model, rate, channels, bits, frames, channel) {
    this.mx_1 = model === 'pc-1245' ? new BasicStream(model, rate, channels, bits, frames, channel) : null;
    if (this.mx_1 == null) {
      requireS1Bin(model);
    }
    var tmp = this;
    var tmp_0;
    if (this.mx_1 == null && listOf_0([44100, 48000]).m1(rate) && bits === 16) {
      tmp_0 = createSignal(rate, channels, channel == null ? -1 : channel);
    } else {
      tmp_0 = null;
    }
    tmp.nx_1 = tmp_0;
    this.ox_1 = !(this.mx_1 == null) ? null : new S1BinaryStream(new WavPcmFormat(rate, channels, bits), frames, channel, this.nx_1);
    this.px_1 = imul(channels, bits / 8 | 0);
    this.qx_1 = (this.nx_1 == null && rate > 32000 && bits === 16);
  }
  protoOf(BinStream).fx = function () {
    return !(this.nx_1 == null);
  };
  protoOf(BinStream).uw = function () {
    var tmp0_safe_receiver = this.mx_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.errorFrame;
    var tmp;
    if (tmp1_elvis_lhs == null) {
      var tmp2_safe_receiver = this.ox_1;
      tmp = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.ls_1;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    return tmp;
  };
  protoOf(BinStream).feed = function (pcm, firstFrame) {
    if (!(this.mx_1 == null))
      return this.mx_1.feed(pcm, firstFrame);
    // Inline function 'kotlin.checkNotNull' call
    var tmp0 = this.ox_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'Required value was null.';
        throw IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp$ret$1 = tmp0;
        break $l$block;
      }
    }
    var decoder = tmp$ret$1;
    if (this.qx_1 && pcm.length >= 1024 && (pcm.length % this.px_1 | 0) === 0 && allZero(pcm)) {
      decoder.it(pcm.length / this.px_1 | 0, firstFrame);
    } else {
      decoder.kt(pcm, firstFrame);
    }
  };
  protoOf(BinStream).cancel = function () {
    var tmp0_safe_receiver = this.mx_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.cancel();
    }
    var tmp1_safe_receiver = this.ox_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      tmp1_safe_receiver.ht();
    }
  };
  protoOf(BinStream).finish = function () {
    if (!(this.mx_1 == null))
      return this.mx_1.vw();
    // Inline function 'kotlin.checkNotNull' call
    var tmp0 = this.ox_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'Required value was null.';
        throw IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp$ret$1 = tmp0;
        break $l$block;
      }
    }
    var tmp$ret$0 = tmp$ret$1;
    var bin = verified(tmp$ret$0.pt());
    return new BinResult(bin.hr_1, bin.ir_1, bin.mr_1, bin.jr_1.rm());
  };
  function requireS1Bin(model) {
    // Inline function 'kotlin.require' call
    if (!!MachineCatalog_getInstance().ef(new MachineId(model)).bc_1.equals(MachineBasicDialect_OLD_getInstance())) {
      var message = 'UNSUPPORTED_FORMAT';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  function allZero(pcm) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (pcm.byteOffset % 4 != 0) {
      tmp = true;
    } else {
      tmp = !((pcm.length % 4 | 0) === 0);
    }
    if (tmp) {
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.all' call
        var inductionVariable = 0;
        var last = pcm.length;
        while (inductionVariable < last) {
          var element = pcm[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (!(element === 0)) {
            tmp$ret$1 = false;
            break $l$block;
          }
        }
        tmp$ret$1 = true;
      }
      return tmp$ret$1;
    }
    var words = new Int32Array(pcm.buffer, pcm.byteOffset, pcm.byteLength / 4);
    var i = 0;
    while ((i + 8 | 0) <= words.length) {
      if (!((words[i] | words[i + 1 | 0] | words[i + 2 | 0] | words[i + 3 | 0] | words[i + 4 | 0] | words[i + 5 | 0] | words[i + 6 | 0] | words[i + 7 | 0]) === 0))
        return false;
      i = i + 8 | 0;
    }
    while (i < words.length) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!(words[_unary__edvuaz] === 0))
        return false;
    }
    return true;
  }
  function createSignal(rate, channels, channel) {
    var base64 = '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';
    var instance = function (encoded) {
      if (typeof WebAssembly === 'undefined' || typeof atob !== 'function')
        return null;
      try {
        var raw = atob(encoded), bytes = new Uint8Array(raw.length);
        for (var i = 0; i < raw.length; i++)
          bytes[i] = raw.charCodeAt(i);
        return (new WebAssembly.Instance(new WebAssembly.Module(bytes))).exports;
      } catch (e) {
        return null;
      }
    }(base64);
    return instance == null ? null : new WasmSignal(instance, rate, channels, channel);
  }
  function WasmSignal(api, rate, channels, channel) {
    this.rx_1 = api;
    this.sx_1 = rate;
    this.tx_1 = channels;
    this.ux_1 = channel;
    this.vx_1 = this.rx_1.memory.buffer;
    this.wx_1 = byteView(this.vx_1, this.rx_1.pcmPtr());
    this.xx_1 = shortView(this.vx_1, this.rx_1.outPtr(), 24576);
    this.yx_1 = shortView(this.vx_1, this.rx_1.scanPtr(), 8192);
    var kernels = highRateKernels(this.sx_1);
    var weights = doubleView(this.vx_1, this.rx_1.kernelPtr(), imul(kernels.length, 65));
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    var last = kernels.length;
    while (inductionVariable < last) {
      var item = kernels[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      // Inline function 'kotlin.collections.copyInto' call
      var destinationOffset = imul(_unary__edvuaz, 65);
      var endIndex = item.length;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = item;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, weights, destinationOffset, 0, endIndex);
    }
    this.rx_1.configure(kernels.length);
  }
  protoOf(WasmSignal).nt = function () {
    return this.xx_1;
  };
  protoOf(WasmSignal).ns = function () {
    return this.rx_1.isSilent() != 0;
  };
  protoOf(WasmSignal).mt = function (bytes, offset, frames, searching) {
    var size = imul(imul(frames, this.tx_1), 2);
    var tmp;
    if (size === bytes.length) {
      tmp = bytes;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = bytes.subarray(offset, offset + size | 0);
    }
    this.wx_1.set(tmp);
    return this.rx_1.convert(this.sx_1, frames, this.tx_1, this.ux_1, searching ? 1 : 0);
  };
  protoOf(WasmSignal).st = function (total) {
    return this.rx_1.finishPcm(this.sx_1, total);
  };
  protoOf(WasmSignal).lt = function (pcm, start, end) {
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.yx_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = pcm;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, start, end);
    this.rx_1.pending(end - start | 0);
  };
  protoOf(WasmSignal).ct = function (pcm) {
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.yx_1;
    var endIndex = pcm.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = pcm;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
  };
  protoOf(WasmSignal).dt = function (start) {
    return this.rx_1.regular(start);
  };
  function byteView(buffer, offset) {
    return new Int8Array(buffer, offset, 262144);
  }
  function shortView(buffer, offset, size) {
    return new Int16Array(buffer, offset, size);
  }
  function doubleView(buffer, offset, size) {
    return new Float64Array(buffer, offset, size);
  }
  function Success_14(bytes) {
    this.ev_1 = bytes;
  }
  protoOf(Success_14).toString = function () {
    return 'Success(bytes=' + toString(this.ev_1) + ')';
  };
  protoOf(Success_14).hashCode = function () {
    return hashCode(this.ev_1);
  };
  protoOf(Success_14).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Success_14))
      return false;
    if (!equals(this.ev_1, other.ev_1))
      return false;
    return true;
  };
  function Failure_14(message) {
    this.zx_1 = message;
  }
  protoOf(Failure_14).toString = function () {
    return 'Failure(message=' + this.zx_1 + ')';
  };
  protoOf(Failure_14).hashCode = function () {
    return getStringHashCode(this.zx_1);
  };
  protoOf(Failure_14).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Failure_14))
      return false;
    if (!(this.zx_1 === other.zx_1))
      return false;
    return true;
  };
  function DesktopOldBasicTransferAdapter() {
    this.fv_1 = 255;
    this.gv_1 = 240;
  }
  protoOf(DesktopOldBasicTransferAdapter).qq = function (program) {
    if (program.length < 2 || !((first_0(program) & 255) === 255)) {
      return new Failure_14('BASIC program must begin with FF.');
    }
    if (!((last_1(program) & 255) === 255)) {
      return new Failure_14('BASIC program must end with FF.');
    }
    // Inline function 'kotlin.also' call
    var this_0 = copyOfRange(program, 1, program.length);
    this_0[get_lastIndex(this_0)] = -16;
    return new Success_14(this_0);
  };
  protoOf(DesktopOldBasicTransferAdapter).kv = function (body) {
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (body.length === 0) {
      tmp = true;
    } else {
      tmp = !((last_1(body) & 255) === 240);
    }
    if (tmp) {
      return new Failure_14('OLD BASIC body must end with F0.');
    }
    var program = new Int8Array(body.length + 1 | 0);
    program[0] = -1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = body.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = body;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, program, 1, 0, endIndex);
    program[get_lastIndex(program)] = -1;
    return new Success_14(program);
  };
  var DesktopOldBasicTransferAdapter_instance;
  function DesktopOldBasicTransferAdapter_getInstance() {
    return DesktopOldBasicTransferAdapter_instance;
  }
  //region block: post-declaration
  defineProp(protoOf(BasicStream), 'errorFrame', protoOf(BasicStream).uw);
  defineProp(protoOf(BinStream), 'accelerated', protoOf(BinStream).fx);
  defineProp(protoOf(BinStream), 'errorFrame', protoOf(BinStream).uw);
  //endregion
  //region block: init
  None_instance = new None();
  Pc1245BasicTokenizer_instance = new Pc1245BasicTokenizer();
  Companion_instance_1 = new Companion();
  Companion_instance_2 = new Companion_0();
  BasicProgramCodec_instance = new BasicProgramCodec();
  InvalidUtf8_instance = new InvalidUtf8();
  LineBreak_instance = new LineBreak();
  OldPayloadEncoder_instance = new OldPayloadEncoder();
  OldSignalDecoder_instance = new OldSignalDecoder();
  OldSignalEncoder_instance = new OldSignalEncoder();
  OldTransferChecksum_instance = new OldTransferChecksum();
  OldWavCodec_instance = new OldWavCodec();
  PcmWavReader_instance = new PcmWavReader();
  PcmNormalizer_instance = new PcmNormalizer();
  PcmWavWriter_instance = new PcmWavWriter();
  S1BasicCodec_instance = new S1BasicCodec();
  S1BinaryCodec_instance = new S1BinaryCodec();
  S1SignalDecoder_instance = new S1SignalDecoder();
  S1SignalEncoder_instance = new S1SignalEncoder();
  S2BasicCodec_instance = new S2BasicCodec();
  Companion_instance_3 = new Companion_1();
  Companion_instance_4 = new Companion_2();
  DesktopOldBasicTransferAdapter_instance = new DesktopOldBasicTransferAdapter();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    _.BasicStream = BasicStream;
    _.DirectBinStream = DirectBinStream;
    _.basicModels = basicModels;
    _.basicFormat = basicFormat;
    _.encodeBasic = encodeBasic;
    _.BasicResult = BasicResult;
    _.decodeBasic = decodeBasic_0;
    _.encodeBin = encodeBin;
    _.BinResult = BinResult;
    _.BinStream = BinStream;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}));


