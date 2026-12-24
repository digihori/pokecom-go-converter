(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'pokecom-go-pb-pb-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'pokecom-go-pb-pb-core'.");
    }
    globalThis['pokecom-go-pb-pb-core'] = factory(typeof globalThis['pokecom-go-pb-pb-core'] === 'undefined' ? {} : globalThis['pokecom-go-pb-pb-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var VOID = kotlin_kotlin.$_$.b;
  var protoOf = kotlin_kotlin.$_$.t3;
  var toString = kotlin_kotlin.$_$.a6;
  var toString_0 = kotlin_kotlin.$_$.w3;
  var hashCode = kotlin_kotlin.$_$.j3;
  var equals = kotlin_kotlin.$_$.e3;
  var initMetadataForClass = kotlin_kotlin.$_$.k3;
  var initMetadataForObject = kotlin_kotlin.$_$.n3;
  var listOf = kotlin_kotlin.$_$.x1;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.m;
  var charSequenceLength = kotlin_kotlin.$_$.c3;
  var charSequenceGet = kotlin_kotlin.$_$.b3;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.c;
  var Unit_instance = kotlin_kotlin.$_$.k;
  var to = kotlin_kotlin.$_$.b6;
  var startsWith = kotlin_kotlin.$_$.z4;
  var listOf_0 = kotlin_kotlin.$_$.y1;
  var startsWith_0 = kotlin_kotlin.$_$.b5;
  var substring = kotlin_kotlin.$_$.h5;
  var THROW_CCE = kotlin_kotlin.$_$.u5;
  var isCharSequence = kotlin_kotlin.$_$.o3;
  var trimEnd = kotlin_kotlin.$_$.m5;
  var first = kotlin_kotlin.$_$.k4;
  var Collection = kotlin_kotlin.$_$.v;
  var isInterface = kotlin_kotlin.$_$.p3;
  var contains = kotlin_kotlin.$_$.e4;
  var charCodeAt = kotlin_kotlin.$_$.a3;
  var startsWith_1 = kotlin_kotlin.$_$.a5;
  var isWhitespace = kotlin_kotlin.$_$.s4;
  var endsWith = kotlin_kotlin.$_$.i4;
  var drop = kotlin_kotlin.$_$.g4;
  var trim = kotlin_kotlin.$_$.o5;
  var Regex_init_$Create$ = kotlin_kotlin.$_$.q;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.z5;
  var replace = kotlin_kotlin.$_$.y4;
  var toList = kotlin_kotlin.$_$.r2;
  var getOrNull = kotlin_kotlin.$_$.l4;
  var indexOf = kotlin_kotlin.$_$.m4;
  var Char = kotlin_kotlin.$_$.p5;
  var isBlank = kotlin_kotlin.$_$.n4;
  var get_lastIndex = kotlin_kotlin.$_$.t4;
  var FunctionAdapter = kotlin_kotlin.$_$.y2;
  var Comparator = kotlin_kotlin.$_$.q5;
  var compareValues = kotlin_kotlin.$_$.t2;
  var single = kotlin_kotlin.$_$.l2;
  var LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.p;
  var checkIndexOverflow = kotlin_kotlin.$_$.b1;
  var substring_0 = kotlin_kotlin.$_$.g5;
  var toIntOrNull = kotlin_kotlin.$_$.j5;
  var ensureNotNull = kotlin_kotlin.$_$.x5;
  var sortedWith = kotlin_kotlin.$_$.m2;
  var Char__rangeTo_impl_tkncvp = kotlin_kotlin.$_$.f;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.c1;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.l;
  var Char__plus_impl_qi7pgj = kotlin_kotlin.$_$.e;
  var toString_1 = kotlin_kotlin.$_$.h;
  var emptyList = kotlin_kotlin.$_$.k1;
  var getStringHashCode = kotlin_kotlin.$_$.i3;
  var getOrNull_0 = kotlin_kotlin.$_$.p1;
  var mutableListOf = kotlin_kotlin.$_$.f2;
  var first_0 = kotlin_kotlin.$_$.o1;
  var last = kotlin_kotlin.$_$.v1;
  var KtMap = kotlin_kotlin.$_$.w;
  var isDigit = kotlin_kotlin.$_$.o4;
  var setOf = kotlin_kotlin.$_$.k2;
  var mapOf = kotlin_kotlin.$_$.b2;
  var IllegalArgumentException = kotlin_kotlin.$_$.s5;
  var IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.s;
  var captureStack = kotlin_kotlin.$_$.z2;
  var Companion_instance = kotlin_kotlin.$_$.j;
  var initMetadataForCompanion = kotlin_kotlin.$_$.l3;
  var Enum = kotlin_kotlin.$_$.r5;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.t;
  var mapCapacity = kotlin_kotlin.$_$.z1;
  var coerceAtLeast = kotlin_kotlin.$_$.y3;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.n;
  var Char__toInt_impl_vasixd = kotlin_kotlin.$_$.g;
  var Char__hashCode_impl_otmys = kotlin_kotlin.$_$.d;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.o;
  var get_lastIndex_0 = kotlin_kotlin.$_$.t1;
  var getBooleanHashCode = kotlin_kotlin.$_$.g3;
  var THROW_IAE = kotlin_kotlin.$_$.v5;
  var enumEntries = kotlin_kotlin.$_$.w2;
  var Long = kotlin_kotlin.$_$.t5;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.r;
  var digitToIntOrNull = kotlin_kotlin.$_$.f4;
  var isLowSurrogate = kotlin_kotlin.$_$.r4;
  var isHighSurrogate = kotlin_kotlin.$_$.p4;
  var isLetterOrDigit = kotlin_kotlin.$_$.q4;
  var contains_0 = kotlin_kotlin.$_$.d1;
  var regionMatches = kotlin_kotlin.$_$.v4;
  var toByte = kotlin_kotlin.$_$.u3;
  var plus = kotlin_kotlin.$_$.j2;
  var toByteArray = kotlin_kotlin.$_$.q2;
  var getValue = kotlin_kotlin.$_$.q1;
  var minus = kotlin_kotlin.$_$.d2;
  var plus_0 = kotlin_kotlin.$_$.h2;
  var minus_0 = kotlin_kotlin.$_$.c2;
  var plus_1 = kotlin_kotlin.$_$.g2;
  var numberRangeToNumber = kotlin_kotlin.$_$.q3;
  var numberToChar = kotlin_kotlin.$_$.r3;
  var toMap = kotlin_kotlin.$_$.s2;
  var plus_2 = kotlin_kotlin.$_$.i2;
  var removeSuffix = kotlin_kotlin.$_$.x4;
  var distinct = kotlin_kotlin.$_$.h1;
  var firstOrNull = kotlin_kotlin.$_$.n1;
  var CoroutineImpl = kotlin_kotlin.$_$.v2;
  var SequenceScope = kotlin_kotlin.$_$.a4;
  var lineSequence = kotlin_kotlin.$_$.u4;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.u2;
  var initMetadataForLambda = kotlin_kotlin.$_$.m3;
  var constructCallableReference = kotlin_kotlin.$_$.d3;
  var sequence = kotlin_kotlin.$_$.d4;
  var compare = kotlin_kotlin.$_$.x2;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(CompilationResult, 'CompilationResult');
  initMetadataForObject(BasicCompiler, 'BasicCompiler');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(ProgramCompiler, 'ProgramCompiler');
  initMetadataForClass(Token, 'Token');
  initMetadataForClass(ExpressionParser, 'ExpressionParser');
  initMetadataForClass(SyntaxFailure, 'SyntaxFailure', VOID, IllegalArgumentException);
  initMetadataForCompanion(Companion);
  initMetadataForClass(BasicMode, 'BasicMode', VOID, Enum);
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(DecimalValue, 'DecimalValue');
  initMetadataForClass(VariableValue, 'VariableValue');
  initMetadataForClass(VariableId, 'VariableId');
  initMetadataForClass(VariableSnapshot, 'VariableSnapshot');
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(LcdText, 'LcdText');
  initMetadataForClass(Text, 'Text');
  initMetadataForClass(Special, 'Special');
  initMetadataForClass(CompiledProgram, 'CompiledProgram');
  initMetadataForClass(LocatedInstruction, 'LocatedInstruction');
  initMetadataForClass(Mode, 'Mode');
  initMetadataForClass(SetFormat, 'SetFormat');
  initMetadataForClass(DefineMemory, 'DefineMemory');
  initMetadataForClass(For, 'For');
  initMetadataForClass(Next, 'Next');
  initMetadataForClass(Jump, 'Jump');
  initMetadataForClass(SelectJump, 'SelectJump');
  initMetadataForClass(Beep, 'Beep');
  initMetadataForClass(IfCondition, 'IfCondition');
  initMetadataForObject(ClearDisplay, 'ClearDisplay');
  initMetadataForObject(ClearVariables, 'ClearVariables');
  initMetadataForObject(Return, 'Return');
  initMetadataForClass(AssignString, 'AssignString');
  initMetadataForClass(PrintString, 'PrintString');
  initMetadataForClass(PrintSequence, 'PrintSequence');
  initMetadataForClass(AssignExpression, 'AssignExpression');
  initMetadataForClass(PrintExpression, 'PrintExpression');
  initMetadataForClass(Input, 'Input');
  initMetadataForClass(InputString, 'InputString');
  initMetadataForClass(VariableTransfer, 'VariableTransfer');
  initMetadataForClass(Data, 'Data');
  initMetadataForClass(Read, 'Read');
  initMetadataForClass(Restore, 'Restore', Restore);
  initMetadataForObject(Remark, 'Remark');
  initMetadataForObject(DirectOnly, 'DirectOnly');
  initMetadataForObject(Stop, 'Stop');
  initMetadataForObject(End, 'End');
  initMetadataForClass(DataItem, 'DataItem');
  initMetadataForClass(ReadTarget, 'ReadTarget');
  initMetadataForClass(Parenthesized, 'Parenthesized');
  initMetadataForClass(Function, 'Function');
  initMetadataForClass(StringValue, 'StringValue');
  initMetadataForClass(StringLength, 'StringLength');
  initMetadataForClass(Constant, 'Constant');
  initMetadataForClass(Key, 'Key');
  initMetadataForClass(Random, 'Random');
  initMetadataForClass(Round, 'Round');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(Variable, 'Variable');
  initMetadataForClass(Unary, 'Unary');
  initMetadataForClass(StringComparison, 'StringComparison');
  initMetadataForClass(Comparison, 'Comparison');
  initMetadataForClass(Binary, 'Binary');
  initMetadataForClass(ComparisonOperator, 'ComparisonOperator', VOID, Enum);
  initMetadataForClass(NumericFunction, 'NumericFunction', VOID, Enum);
  initMetadataForClass(ArithmeticOperator, 'ArithmeticOperator', VOID, Enum);
  initMetadataForClass(Numeric, 'Numeric');
  initMetadataForClass(Text_0, 'Text');
  initMetadataForObject(LegacyGlyphs, 'LegacyGlyphs');
  initMetadataForObject(Normal, 'Normal');
  initMetadataForClass(Exponential, 'Exponential');
  initMetadataForClass(Fixed, 'Fixed');
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(NumericConstant, 'NumericConstant', VOID, Enum);
  initMetadataForObject(Pb100CharacterOrder, 'Pb100CharacterOrder');
  initMetadataForClass(CharacterOrderFailure, 'CharacterOrderFailure', VOID, IllegalArgumentException);
  initMetadataForClass(PbSymbol, 'PbSymbol', VOID, Enum);
  initMetadataForClass(Value, 'Value');
  initMetadataForClass(Invalid, 'Invalid');
  initMetadataForClass(Escape, 'Escape');
  initMetadataForObject(PbTextCodec, 'PbTextCodec');
  initMetadataForClass(PbCassetteModel, 'PbCassetteModel', VOID, Enum);
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(TokenTable, 'TokenTable');
  initMetadataForClass(MatchedKeyword, 'MatchedKeyword');
  initMetadataForClass(sam$kotlin_Comparator$0_1, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(ProgramCapacity, 'ProgramCapacity');
  initMetadataForObject(ProgramRemark, 'ProgramRemark');
  initMetadataForLambda(SourceDocument$lineSpans$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(SourceDocument, 'SourceDocument');
  initMetadataForClass(Diagnostic, 'Diagnostic');
  initMetadataForClass(SourceSpan, 'SourceSpan');
  initMetadataForClass(DiagnosticKind, 'DiagnosticKind', VOID, Enum);
  initMetadataForClass(InstructionLocation, 'InstructionLocation');
  initMetadataForClass(StringVariableId, 'StringVariableId');
  initMetadataForClass(Literal, 'Literal');
  initMetadataForClass(Key_0, 'Key');
  initMetadataForClass(Str, 'Str');
  initMetadataForClass(Mid, 'Mid');
  initMetadataForClass(Variable_0, 'Variable');
  initMetadataForClass(IndexedVariable, 'IndexedVariable');
  initMetadataForClass(Concatenation, 'Concatenation');
  initMetadataForClass(StringVariableSnapshot, 'StringVariableSnapshot', StringVariableSnapshot);
  initMetadataForClass(VariableTransferTarget, 'VariableTransferTarget');
  //endregion
  function CompilationResult(program, diagnostics, source) {
    source = source === VOID ? null : source;
    this.rc_1 = program;
    this.sc_1 = diagnostics;
    this.tc_1 = source;
  }
  protoOf(CompilationResult).uc = function (program, diagnostics, source) {
    return new CompilationResult(program, diagnostics, source);
  };
  protoOf(CompilationResult).vc = function (program, diagnostics, source, $super) {
    program = program === VOID ? this.rc_1 : program;
    diagnostics = diagnostics === VOID ? this.sc_1 : diagnostics;
    source = source === VOID ? this.tc_1 : source;
    return $super === VOID ? this.uc(program, diagnostics, source) : $super.uc.call(this, program, diagnostics, source);
  };
  protoOf(CompilationResult).toString = function () {
    return 'CompilationResult(program=' + toString(this.rc_1) + ', diagnostics=' + toString_0(this.sc_1) + ', source=' + toString(this.tc_1) + ')';
  };
  protoOf(CompilationResult).hashCode = function () {
    var result = this.rc_1 == null ? 0 : hashCode(this.rc_1);
    result = imul(result, 31) + hashCode(this.sc_1) | 0;
    result = imul(result, 31) + (this.tc_1 == null ? 0 : this.tc_1.hashCode()) | 0;
    return result;
  };
  protoOf(CompilationResult).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CompilationResult))
      return false;
    if (!equals(this.rc_1, other.rc_1))
      return false;
    if (!equals(this.sc_1, other.sc_1))
      return false;
    if (!equals(this.tc_1, other.tc_1))
      return false;
    return true;
  };
  function BasicCompiler() {
    this.wc_1 = 1048576;
  }
  protoOf(BasicCompiler).xc = function (document, page, mode) {
    return (new ProgramCompiler(mode)).bd(document, page).vc(VOID, VOID, document);
  };
  var BasicCompiler_instance;
  function BasicCompiler_getInstance() {
    return BasicCompiler_instance;
  }
  function expressionParser($this, document, span, allowOmittedClose, stringRoot, closeAtComparison) {
    allowOmittedClose = allowOmittedClose === VOID ? true : allowOmittedClose;
    stringRoot = stringRoot === VOID ? false : stringRoot;
    closeAtComparison = closeAtComparison === VOID ? false : closeAtComparison;
    return new ExpressionParser(document, span, allowOmittedClose, stringRoot, closeAtComparison, $this.yc_1);
  }
  function splitStatements($this, document, offset, body) {
    var remark = ProgramRemark_instance.dd(body);
    if (remark >= 0) {
      var keyword = document.hd(offset + remark | 0, (offset + remark | 0) + 3 | 0);
      if (!(remark === 0)) {
        fail(keyword, 'REM_LINE_START_REQUIRED', 'REM must immediately follow the line number');
      }
      if ($this.yc_1.equals(BasicMode_V1_getInstance())) {
        fail(keyword, 'V2_REM_IN_V1', 'REM is unavailable on PB-100');
      }
      return listOf(document.hd(offset, offset + body.length | 0));
    }
    // Inline function 'kotlin.collections.mutableListOf' call
    var result = ArrayList_init_$Create$();
    var quoted = false;
    var start = {_v: 0};
    // Inline function 'kotlin.text.forEachIndexed' call
    var index = 0;
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(body)) {
      var item = charSequenceGet(body, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      if (item === _Char___init__impl__6a9atx(34))
        quoted = !quoted;
      if (item === _Char___init__impl__6a9atx(58) && !quoted) {
        splitStatements$part(body, start, document, offset, result, _unary__edvuaz);
        start._v = _unary__edvuaz + 1 | 0;
      }
    }
    if (quoted) {
      fail(document.hd(offset + start._v | 0, offset + body.length | 0), 'UNCLOSED_STRING', 'Closing quote is required');
    }
    splitStatements$part(body, start, document, offset, result, body.length);
    return result;
  }
  function expand($this, document, span, output, depth) {
    if (depth > 32) {
      fail(span, 'STATEMENT_RESOURCE_LIMIT', 'Conditional nesting exceeds the current host limit');
    }
    var text = document.id(span);
    if (ProgramRemark_instance.jd(text)) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = to(span, Remark_instance);
      output.i(element);
      return Unit_instance;
    }
    if (startsWith(text, 'INPUT')) {
      expandInput($this, document, span, text, output);
      return Unit_instance;
    }
    if (startsWith(text, 'PRINT')) {
      expandPrint($this, document, span, text, output);
      return Unit_instance;
    }
    if (!startsWith(text, 'IF')) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = to(span, statement($this, document, span));
      output.i(element_0);
      return Unit_instance;
    }
    var tmp0_elvis_lhs = controlSeparator($this, text, 2, listOf_0(['THEN', ';']));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      fail(span, 'MISSING_IF_SEPARATOR', 'IF requires THEN or semicolon');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var separator = tmp;
    var semicolon = separator.ga_1 === ';';
    var condition = expressionParser($this, document, trimmed($this, document, span.md_1 + 2 | 0, span.md_1 + separator.fa_1 | 0), semicolon, VOID, semicolon).de();
    var header = document.hd(span.md_1, (span.md_1 + separator.fa_1 | 0) + separator.ga_1.length | 0);
    // Inline function 'kotlin.collections.plusAssign' call
    var element_1 = to(header, new IfCondition(condition));
    output.i(element_1);
    var body = trimmed($this, document, header.nd_1, span.nd_1);
    var tail = document.id(body);
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(tail) === 0) {
      fail(body, 'MISSING_IF_BODY', 'IF requires a consequent');
    }
    if ($this.yc_1.equals(BasicMode_V1_getInstance()) && !semicolon && !$this.zc_1.o8(tail)) {
      fail(body, 'V1_THEN_TARGET_REQUIRED', 'PB-100 requires a line number or bank after THEN');
    }
    var bank = startsWith_0(tail, _Char___init__impl__6a9atx(35));
    var tmp1_safe_receiver = topLevelSeparator($this, tail, 0, _Char___init__impl__6a9atx(61));
    var tmp_0;
    if (tmp1_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.text.trimEnd' call
      var this_0 = substring(tail, 0, tmp1_safe_receiver);
      var tmp$ret$6 = toString_0(trimEnd(isCharSequence(this_0) ? this_0 : THROW_CCE()));
      tmp_0 = $this.ad_1.o8(tmp$ret$6);
    }
    var assignment = tmp_0 === true;
    var tmp_1;
    var tmp_2;
    var containsArg = first(tail);
    if (_Char___init__impl__6a9atx(65) <= containsArg ? containsArg <= _Char___init__impl__6a9atx(90) : false) {
      tmp_2 = !assignment;
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      var tmp0 = listOf_0(['GOTO', 'GOSUB', 'PRINT', 'IF', 'INPUT', 'RETURN', 'STOP', 'END', 'SET', 'VAC', 'MODE', 'FOR', 'NEXT', 'DEFM', 'SAVE', 'LOAD', 'PUT', 'GET', 'LET', 'ON', 'BEEP', 'READ', 'DATA', 'RESTORE']);
      var tmp$ret$7;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp_3;
        if (isInterface(tmp0, Collection)) {
          tmp_3 = tmp0.q();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$7 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.j();
        while (_iterator__ex2g4s.k()) {
          var element_2 = _iterator__ex2g4s.l();
          if (startsWith(tail, element_2)) {
            tmp$ret$7 = false;
            break $l$block_0;
          }
        }
        tmp$ret$7 = true;
      }
      tmp_1 = tmp$ret$7;
    } else {
      tmp_1 = false;
    }
    var variableTarget = tmp_1;
    if (separator.ga_1 === 'THEN' && (bank || contains('0123456789.+-(', first(tail)) || variableTarget)) {
      var target = bank ? trimmed($this, document, body.md_1 + 1 | 0, body.nd_1) : body;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_3 = to(body, new Jump(expressionParser($this, document, target).de(), false, bank));
      output.i(element_3);
    } else {
      expand($this, document, body, output, depth + 1 | 0);
    }
  }
  function controlSeparator($this, text, from, keywords) {
    var quoted = false;
    var inductionVariable = from;
    var last = text.length;
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charCodeAt(text, index) === _Char___init__impl__6a9atx(34))
          quoted = !quoted;
        if (!quoted) {
          var _iterator__ex2g4s = keywords.j();
          while (_iterator__ex2g4s.k()) {
            var keyword = _iterator__ex2g4s.l();
            if (startsWith_1(text, keyword, index))
              return to(index, keyword);
          }
        }
      }
       while (inductionVariable < last);
    return null;
  }
  function trimmed($this, document, start, end) {
    var left = start;
    var right = end;
    while (left < right && isWhitespace(charCodeAt(document.gd_1, left))) {
      left = left + 1 | 0;
    }
    while (right > left && isWhitespace(charCodeAt(document.gd_1, right - 1 | 0))) {
      right = right - 1 | 0;
    }
    return document.hd(left, right);
  }
  function statement($this, document, span) {
    var text = document.id(span);
    var explicitLet = startsWith(text, 'LET');
    var targetStart = explicitLet ? 3 : 0;
    if (explicitLet) {
      requireV2Statement($this, span, document, 'LET');
    }
    var tmp0_safe_receiver = topLevelSeparator($this, text, targetStart, _Char___init__impl__6a9atx(61));
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var target = trimmed($this, document, span.md_1 + targetStart | 0, span.md_1 + tmp0_safe_receiver | 0);
      var value = trimmed($this, document, (span.md_1 + tmp0_safe_receiver | 0) + 1 | 0, span.nd_1);
      var tmp0_safe_receiver_0 = variableTarget($this, document, target);
      var tmp;
      if (tmp0_safe_receiver_0 == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var name = tmp0_safe_receiver_0.ha();
        var offset = tmp0_safe_receiver_0.ia();
        return endsWith(name, _Char___init__impl__6a9atx(36)) ? new AssignString(_StringVariableId___init__impl__izt71j(name), stringExpression($this, document, value), offset) : new AssignExpression(_VariableId___init__impl__mi79ze(name), expressionParser($this, document, value).de(), offset);
      }
    }
    if (explicitLet) {
      fail(span, 'LET_ASSIGNMENT_REQUIRED', 'LET requires an assignment');
    }
    if (startsWith(text, 'DATA')) {
      requireV2Statement($this, span, document, 'DATA');
      return new Data(dataItems($this, document, span, text));
    }
    if (startsWith(text, 'READ')) {
      requireV2Statement($this, span, document, 'READ');
      return new Read(readTargets($this, document, span, text));
    }
    if (startsWith(text, 'RESTORE')) {
      requireV2Statement($this, span, document, 'RESTORE');
      var target_0 = trimmed($this, document, span.md_1 + 7 | 0, span.nd_1);
      if (startsWith_0(document.id(target_0), _Char___init__impl__6a9atx(35))) {
        fail(target_0, 'UNSUPPORTED_STATEMENT', 'RESTORE# is a data bank command');
      }
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (!(target_0.md_1 === target_0.nd_1)) {
        tmp_0 = target_0;
      } else {
        tmp_0 = null;
      }
      var tmp1_safe_receiver = tmp_0;
      var tmp_1;
      if (tmp1_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = expressionParser($this, document, tmp1_safe_receiver).de();
      }
      return new Restore(tmp_1);
    }
    if (startsWith(text, 'ON')) {
      requireV2Statement($this, span, document, 'ON');
      return selectedJump($this, document, span, text);
    }
    if (startsWith(text, 'BEEP')) {
      requireV2Statement($this, span, document, 'BEEP');
      var argument = trimmed($this, document, span.md_1 + 4 | 0, span.nd_1);
      return new Beep(expressionParser($this, document, argument).de());
    }
    if (startsWith(text, 'PUT') || startsWith(text, 'GET'))
      return variableTransfer($this, document, span, text);
    if (startsWith(text, 'SAVE') || startsWith(text, 'LOAD'))
      return DirectOnly_instance;
    if (startsWith(text, 'SET')) {
      var tmp_2 = Companion_instance_3;
      // Inline function 'kotlin.text.trim' call
      var this_0 = drop(text, 3);
      var tmp$ret$8 = toString_0(trim(isCharSequence(this_0) ? this_0 : THROW_CCE()));
      var tmp2_elvis_lhs = tmp_2.ee(tmp$ret$8);
      var tmp_3;
      if (tmp2_elvis_lhs == null) {
        fail(span, 'SET_ARGUMENT', 'SET requires E0\u2013E8, F0\u2013F9, or N');
      } else {
        tmp_3 = tmp2_elvis_lhs;
      }
      return new SetFormat(tmp_3);
    }
    if (startsWith(text, 'DEFM')) {
      var argument_0 = trimmed($this, document, span.md_1 + 4 | 0, span.nd_1);
      // Inline function 'kotlin.takeIf' call
      var tmp_4;
      if (!(argument_0.md_1 === argument_0.nd_1)) {
        tmp_4 = argument_0;
      } else {
        tmp_4 = null;
      }
      var tmp3_safe_receiver = tmp_4;
      var tmp_5;
      if (tmp3_safe_receiver == null) {
        tmp_5 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_5 = expressionParser($this, document, tmp3_safe_receiver).de();
      }
      return new DefineMemory(tmp_5);
    }
    if (text === 'VAC')
      return ClearVariables_instance;
    var _iterator__ex2g4s = listOf_0([to('GOTO', false), to('GOSUB', true)]).j();
    while (_iterator__ex2g4s.k()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.l();
      var keyword = _destruct__k2r9zo.ha();
      var subroutine = _destruct__k2r9zo.ia();
      if (startsWith(text, keyword)) {
        return jumpTarget($this, document, span.md_1 + keyword.length | 0, span.nd_1, subroutine);
      }
    }
    if (startsWith(text, 'FOR')) {
      var tmp4_elvis_lhs = Regex_init_$Create$('^FOR[ \\t]*([A-Z])[ \\t]*=').q8(text);
      var tmp_6;
      if (tmp4_elvis_lhs == null) {
        fail(span, 'INVALID_FOR', 'FOR requires variable=initial TO limit [STEP increment]');
      } else {
        tmp_6 = tmp4_elvis_lhs;
      }
      var header = tmp_6;
      var body = header.x8().v8_1 + 1 | 0;
      var tmp5_elvis_lhs = controlSeparator($this, text, body, listOf('TO'));
      var tmp_7;
      if (tmp5_elvis_lhs == null) {
        fail(span, 'INVALID_FOR', 'FOR requires TO');
      } else {
        tmp_7 = tmp5_elvis_lhs;
      }
      var to_0 = tmp_7;
      var step = controlSeparator($this, text, to_0.fa_1 + 2 | 0, listOf('STEP'));
      var tmp_8 = _VariableId___init__impl__mi79ze(header.o9().o(1));
      var tmp_9 = statement$expression($this, document, span, body, to_0.fa_1, false);
      var tmp_10 = to_0.fa_1 + 2 | 0;
      var tmp7_elvis_lhs = step == null ? null : step.fa_1;
      var tmp_11 = statement$expression($this, document, span, tmp_10, tmp7_elvis_lhs == null ? text.length : tmp7_elvis_lhs, step == null);
      var tmp_12;
      if (step == null) {
        tmp_12 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_12 = statement$expression($this, document, span, step.fa_1 + 4 | 0, text.length, true);
      }
      return new For(tmp_8, tmp_9, tmp_11, tmp_12);
    }
    var tmp9_safe_receiver = Regex_init_$Create$('^NEXT[ \\t]*([A-Z])$').r8(text);
    if (tmp9_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return new Next(_VariableId___init__impl__mi79ze(tmp9_safe_receiver.o9().o(1)));
    }
    if (startsWith(text, 'MODE'))
      return new Mode(expressionParser($this, document, trimmed($this, document, span.md_1 + 4 | 0, span.nd_1)).fe());
    if (text === 'RETURN')
      return Return_instance;
    if (text === 'END')
      return End_instance;
    if (text === 'STOP')
      return Stop_instance;
    fail(span, 'UNSUPPORTED_STATEMENT', 'Statement is not supported in the current BASIC subset');
  }
  function requireV2Statement($this, span, document, keyword) {
    if ($this.yc_1.equals(BasicMode_V1_getInstance())) {
      fail(document.hd(span.md_1, span.md_1 + keyword.length | 0), 'V2_' + keyword + '_IN_V1', keyword + ' is unavailable on PB-100');
    }
  }
  function dataItems($this, document, span, text) {
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    var start = 4;
    $l$loop: while (true) {
      var tmp0_safe_receiver = controlSeparator($this, text, start, listOf(','));
      var comma = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.fa_1;
      var tmp = span.md_1 + start | 0;
      var item = trimmed($this, document, tmp, span.md_1 + (comma == null ? text.length : comma) | 0);
      var source = document.id(item);
      var quoted = startsWith_0(source, _Char___init__impl__6a9atx(34));
      var tmp_0;
      if (quoted) {
        var tmp_1 = stringExpression($this, document, item);
        var tmp2_elvis_lhs = tmp_1 instanceof Literal ? tmp_1 : null;
        var tmp_2;
        if (tmp2_elvis_lhs == null) {
          fail(item, 'INVALID_DATA_ITEM', 'DATA requires literal values');
        } else {
          tmp_2 = tmp2_elvis_lhs;
        }
        var expression = tmp_2;
        tmp_0 = expression.ne_1;
      } else {
        if (contains(source, _Char___init__impl__6a9atx(34))) {
          fail(item, 'INVALID_DATA_ITEM', 'Put quotes around the entire DATA string');
        }
        var result = PbTextCodec_instance.he(source);
        var tmp_3;
        if (result instanceof Value) {
          tmp_3 = result.me_1;
        } else {
          if (result instanceof Invalid) {
            fail(document.hd(item.md_1 + result.ke_1 | 0, item.md_1 + result.le_1 | 0), result.ie_1, result.je_1);
          } else {
            noWhenBranchMatchedException();
          }
        }
        tmp_0 = tmp_3;
      }
      var literal = tmp_0;
      var number = quoted ? null : Companion_getInstance().ve(replace(replace(source, PbSymbol_POSITIVE_EXPONENT_getInstance().re_1, 'E+'), PbSymbol_NEGATIVE_EXPONENT_getInstance().re_1, 'E-'));
      this_0.i(new DataItem(literal, number));
      if (comma == null)
        break $l$loop;
      start = comma + 1 | 0;
    }
    return this_0.a4();
  }
  function readTargets($this, document, span, text) {
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    var start = 4;
    $l$loop: while (true) {
      var comma = topLevelSeparator($this, text, start, _Char___init__impl__6a9atx(44));
      var tmp = span.md_1 + start | 0;
      var item = trimmed($this, document, tmp, span.md_1 + (comma == null ? text.length : comma) | 0);
      var tmp1_elvis_lhs = variableTarget($this, document, item);
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        fail(item, 'INVALID_READ_TARGET', 'READ requires a variable');
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      var _destruct__k2r9zo = tmp_0;
      var name = _destruct__k2r9zo.ha();
      var offset = _destruct__k2r9zo.ia();
      var target = endsWith(name, _Char___init__impl__6a9atx(36)) ? new Text_0(_StringVariableId___init__impl__izt71j(name)) : new Numeric(_VariableId___init__impl__mi79ze(name));
      this_0.i(new ReadTarget(target, offset, item));
      if (comma == null)
        break $l$loop;
      start = comma + 1 | 0;
    }
    return this_0.a4();
  }
  function selectedJump($this, document, span, text) {
    var tmp0_elvis_lhs = controlSeparator($this, text, 2, listOf_0(['GOSUB', 'GOTO']));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      fail(span, 'ON_BRANCH_REQUIRED', 'ON requires GOTO or GOSUB');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var _destruct__k2r9zo = tmp;
    var branch = _destruct__k2r9zo.ha();
    var keyword = _destruct__k2r9zo.ia();
    var selector = expressionParser($this, document, trimmed($this, document, span.md_1 + 2 | 0, span.md_1 + branch | 0), false).de();
    // Inline function 'kotlin.collections.mutableListOf' call
    var targets = ArrayList_init_$Create$();
    var start = branch + keyword.length | 0;
    $l$loop: while (true) {
      var comma = topLevelSeparator($this, text, start, _Char___init__impl__6a9atx(44));
      var tmp_0 = span.md_1 + start | 0;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = jumpTarget($this, document, tmp_0, span.md_1 + (comma == null ? text.length : comma) | 0, keyword === 'GOSUB');
      targets.i(element);
      if (comma == null)
        break $l$loop;
      start = comma + 1 | 0;
    }
    return new SelectJump(selector, toList(targets));
  }
  function jumpTarget($this, document, start, end, subroutine) {
    var target = trimmed($this, document, start, end);
    var bank = startsWith_0(document.id(target), _Char___init__impl__6a9atx(35));
    var expression = bank ? trimmed($this, document, target.md_1 + 1 | 0, target.nd_1) : target;
    return new Jump(expressionParser($this, document, expression).de(), subroutine, bank);
  }
  function topLevelSeparator($this, text, start, separator) {
    var quoted = false;
    var depth = 0;
    var inductionVariable = start;
    var last = text.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var char = charCodeAt(text, index);
        if (char === _Char___init__impl__6a9atx(34))
          quoted = !quoted;
        if (quoted)
          continue $l$loop;
        if (char === _Char___init__impl__6a9atx(40)) {
          depth = depth + 1 | 0;
        }
        if (char === _Char___init__impl__6a9atx(41)) {
          depth = depth - 1 | 0;
        }
        if (char === separator && depth === 0)
          return index;
      }
       while (inductionVariable < last);
    return null;
  }
  function variableTransfer($this, document, span, text) {
    var start = {_v: 3};
    variableTransfer$skipSpaces(start, text);
    var name = '';
    var tmp = getOrNull(text, start._v);
    if (equals(tmp == null ? null : new Char(tmp), new Char(_Char___init__impl__6a9atx(34)))) {
      var end = indexOf(text, _Char___init__impl__6a9atx(34), start._v + 1 | 0);
      if (end < 0 || (end - start._v | 0) > 9) {
        variableTransfer$invalid(span);
      }
      name = substring(text, start._v + 1 | 0, end);
      start._v = end + 1 | 0;
      variableTransfer$skipSpaces(start, text);
    }
    var tmp_0 = getOrNull(text, start._v);
    var dedicated = equals(tmp_0 == null ? null : new Char(tmp_0), new Char(_Char___init__impl__6a9atx(36)));
    if (dedicated) {
      start._v = start._v + 1 | 0;
      variableTransfer$skipSpaces(start, text);
      if (start._v === text.length)
        return new VariableTransfer(startsWith(text, 'PUT'), name, true, null, null);
      var _unary__edvuaz = start._v;
      start._v = _unary__edvuaz + 1 | 0;
      if (!(charCodeAt(text, _unary__edvuaz) === _Char___init__impl__6a9atx(44))) {
        variableTransfer$invalid(span);
      }
    }
    var separator = topLevelSeparator($this, text, start._v, _Char___init__impl__6a9atx(44));
    var tmp_1 = start._v;
    var first = variableTransfer$target($this, document, span, tmp_1, separator == null ? text.length : separator);
    var tmp_2;
    if (separator == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_2 = variableTransfer$target($this, document, span, separator + 1 | 0, text.length);
    }
    var last = tmp_2;
    return new VariableTransfer(startsWith(text, 'PUT'), name, dedicated, first, last);
  }
  function variableTarget($this, document, span) {
    var tmp0_elvis_lhs = $this.ad_1.r8(document.id(span));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var match = tmp;
    var name = match.o9().o(1);
    var index = match.y8().o(2);
    if (name === '$' && !(index == null))
      return null;
    var tmp_0;
    if (index == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      var end = span.nd_1 - 1 | 0;
      tmp_0 = expressionParser($this, document, trimmed($this, document, end - index.z8_1.length | 0, end), false).de();
    }
    var offset = tmp_0;
    return to(name, offset);
  }
  function expandInput($this, document, span, text, output) {
    var start = 5;
    var prompt = null;
    var groupStart = 0;
    $l$loop: while (true) {
      var comma = topLevelSeparator($this, text, start, _Char___init__impl__6a9atx(44));
      var tmp = span.md_1 + start | 0;
      var item = trimmed($this, document, tmp, span.md_1 + (comma == null ? text.length : comma) | 0);
      var source = document.id(item);
      if (startsWith_0(source, _Char___init__impl__6a9atx(34))) {
        if (!(prompt == null) || comma == null) {
          fail(item, 'INVALID_INPUT_TARGET', 'INPUT prompt requires a variable');
        }
        var tmp_0 = stringExpression($this, document, item);
        var tmp1_elvis_lhs = tmp_0 instanceof Literal ? tmp_0 : null;
        var tmp_1;
        if (tmp1_elvis_lhs == null) {
          fail(item, 'INVALID_INPUT_PROMPT', 'INPUT prompt must be a quoted string');
        } else {
          tmp_1 = tmp1_elvis_lhs;
        }
        var literal = tmp_1;
        prompt = literal.ne_1;
      } else {
        var tmp2_elvis_lhs = variableTarget($this, document, item);
        var tmp_2;
        if (tmp2_elvis_lhs == null) {
          fail(item, 'INVALID_INPUT_TARGET', 'INPUT requires a variable');
        } else {
          tmp_2 = tmp2_elvis_lhs;
        }
        var _destruct__k2r9zo = tmp_2;
        var name = _destruct__k2r9zo.ha();
        var offset = _destruct__k2r9zo.ia();
        var instruction = endsWith(name, _Char___init__impl__6a9atx(36)) ? new InputString(_StringVariableId___init__impl__izt71j(name), prompt, offset) : new Input(_VariableId___init__impl__mi79ze(name), prompt, offset);
        // Inline function 'kotlin.collections.plusAssign' call
        var element = to(document.hd(span.md_1 + groupStart | 0, item.nd_1), instruction);
        output.i(element);
        groupStart = (comma == null ? text.length : comma) + 1 | 0;
        prompt = null;
      }
      if (comma == null)
        break $l$loop;
      start = comma + 1 | 0;
    }
  }
  function expandPrint($this, document, span, text, output) {
    if (isBlank(drop(text, 5))) {
      // Inline function 'kotlin.collections.plusAssign' call
      var element = to(span, ClearDisplay_instance);
      output.i(element);
      return Unit_instance;
    }
    var start = 5;
    var groupStart = {_v: 0};
    var position = null;
    // Inline function 'kotlin.collections.mutableListOf' call
    var values = ArrayList_init_$Create$();
    var quoted = false;
    var depth = 0;
    var inductionVariable = 5;
    var last = text.length;
    if (inductionVariable <= last)
      $l$loop_1: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var char = getOrNull(text, index);
        var tmp = char;
        if (equals(tmp == null ? null : new Char(tmp), new Char(_Char___init__impl__6a9atx(34))))
          quoted = !quoted;
        if (quoted)
          continue $l$loop_1;
        var tmp_0 = char;
        if (equals(tmp_0 == null ? null : new Char(tmp_0), new Char(_Char___init__impl__6a9atx(40)))) {
          depth = depth + 1 | 0;
        }
        var tmp_1;
        var tmp_2 = char;
        if (equals(tmp_2 == null ? null : new Char(tmp_2), new Char(_Char___init__impl__6a9atx(41)))) {
          tmp_1 = depth > 0;
        } else {
          tmp_1 = false;
        }
        if (tmp_1) {
          depth = depth - 1 | 0;
        }
        var tmp_3;
        var tmp_4;
        var tmp_5 = char;
        if (!((tmp_5 == null ? null : new Char(tmp_5)) == null)) {
          var tmp_6 = char;
          tmp_4 = !equals(tmp_6 == null ? null : new Char(tmp_6), new Char(_Char___init__impl__6a9atx(59)));
        } else {
          tmp_4 = false;
        }
        if (tmp_4) {
          var tmp_7;
          var tmp_8 = char;
          if (!equals(tmp_8 == null ? null : new Char(tmp_8), new Char(_Char___init__impl__6a9atx(44)))) {
            tmp_7 = true;
          } else {
            tmp_7 = !(depth === 0);
          }
          tmp_3 = tmp_7;
        } else {
          tmp_3 = false;
        }
        if (tmp_3)
          continue $l$loop_1;
        var item = trimmed($this, document, span.md_1 + start | 0, span.md_1 + index | 0);
        var itemText = document.id(item);
        // Inline function 'kotlin.text.isEmpty' call
        if (charSequenceLength(itemText) === 0) {
          fail(item, 'MISSING_PRINT_VALUE', 'PRINT requires a value');
        }
        if (startsWith(itemText, 'CSR')) {
          if (!(position == null)) {
            fail(item, 'CSR_SEPARATOR_REQUIRED', 'PRINT CSR requires a value');
          }
          var column = expressionParser($this, document, trimmed($this, document, item.md_1 + 3 | 0, item.nd_1)).de();
          var tmp_9;
          var tmp_10 = char;
          if (equals(tmp_10 == null ? null : new Char(tmp_10), new Char(_Char___init__impl__6a9atx(59)))) {
            tmp_9 = index < get_lastIndex(text);
          } else {
            tmp_9 = false;
          }
          if (tmp_9) {
            var tmp$ret$3;
            $l$block_0: {
              // Inline function 'kotlin.collections.any' call
              var tmp_11;
              if (isInterface(values, Collection)) {
                tmp_11 = values.q();
              } else {
                tmp_11 = false;
              }
              if (tmp_11) {
                tmp$ret$3 = false;
                break $l$block_0;
              }
              var _iterator__ex2g4s = values.j();
              while (_iterator__ex2g4s.k()) {
                var element_0 = _iterator__ex2g4s.l();
                if (!(element_0.xe() == null)) {
                  tmp$ret$3 = true;
                  break $l$block_0;
                }
              }
              tmp$ret$3 = false;
            }
            if (tmp$ret$3) {
              expandPrint$emit(values, output, document, span, groupStart, item.md_1 - span.md_1 | 0, _Char___init__impl__6a9atx(59));
            }
            position = column;
          } else {
            var blank = new Literal(Companion_instance_2.we(''), item);
            // Inline function 'kotlin.collections.plusAssign' call
            var element_1 = new PrintString(blank, VOID, column);
            values.i(element_1);
            var tmp_12 = char;
            if (equals(tmp_12 == null ? null : new Char(tmp_12), new Char(_Char___init__impl__6a9atx(44)))) {
              // Inline function 'kotlin.collections.plusAssign' call
              var element_2 = to(item, ClearDisplay_instance);
              output.i(element_2);
            }
          }
        } else {
          // Inline function 'kotlin.collections.plusAssign' call
          var element_3 = printValue($this, document, item, false, position);
          values.i(element_3);
          position = null;
        }
        var tmp_13;
        var tmp_14;
        var tmp_15 = char;
        if ((tmp_15 == null ? null : new Char(tmp_15)) == null) {
          tmp_14 = true;
        } else {
          var tmp_16 = char;
          tmp_14 = equals(tmp_16 == null ? null : new Char(tmp_16), new Char(_Char___init__impl__6a9atx(44)));
        }
        if (tmp_14) {
          tmp_13 = true;
        } else {
          tmp_13 = index === get_lastIndex(text);
        }
        if (tmp_13) {
          var tmp_17;
          var tmp_18 = char;
          if ((tmp_18 == null ? null : new Char(tmp_18)) == null) {
            tmp_17 = 0;
          } else {
            tmp_17 = 1;
          }
          expandPrint$emit(values, output, document, span, groupStart, index + tmp_17 | 0, char);
        }
        start = index + 1 | 0;
        depth = 0;
        if (start === text.length)
          break $l$loop_1;
      }
       while (!(index === last));
  }
  function printValue($this, document, span, continuous, position) {
    var text = document.id(span);
    if (startsWith_0(text, _Char___init__impl__6a9atx(34)) || startsWith_0(text, _Char___init__impl__6a9atx(36)) || Regex_init_$Create$('^[A-Z]\\$.*').o8(text) || startsWith(text, 'MID') || startsWith(text, 'STR$') || startsWith(text, 'KEY$')) {
      return expressionParser($this, document, span, VOID, true).ye(continuous, position);
    }
    return new PrintExpression(expressionParser($this, document, span).de(), continuous, position);
  }
  function stringExpression($this, document, span) {
    return expressionParser($this, document, span, VOID, true).ze();
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.af_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).q9 = function (a, b) {
    return this.af_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.q9(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).y1 = function () {
    return this.af_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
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
    return hashCode(this.y1());
  };
  function ProgramCompiler$compileSource$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.fa_1;
    var tmp$ret$2 = b.fa_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function splitStatements$part($body, start, $document, $offset, result, end) {
    var content = substring($body, start._v, end);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.indexOfFirst' call
      var inductionVariable = 0;
      var last = charSequenceLength(content) - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = charSequenceGet(content, index);
          if (!isWhitespace(it)) {
            tmp$ret$0 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$0 = -1;
    }
    var left = tmp$ret$0;
    if (left < 0) {
      fail($document.hd($offset + start._v | 0, $offset + end | 0), 'EMPTY_STATEMENT', 'Empty statement');
    }
    var tmp$ret$2;
    $l$block_0: {
      // Inline function 'kotlin.text.indexOfLast' call
      var inductionVariable_0 = charSequenceLength(content) - 1 | 0;
      if (0 <= inductionVariable_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          var it_0 = charSequenceGet(content, index_0);
          if (!isWhitespace(it_0)) {
            tmp$ret$2 = index_0;
            break $l$block_0;
          }
        }
         while (0 <= inductionVariable_0);
      tmp$ret$2 = -1;
    }
    var right = tmp$ret$2 + 1 | 0;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = $document.hd(($offset + start._v | 0) + left | 0, ($offset + start._v | 0) + right | 0);
    result.i(element);
  }
  function statement$expression(this$0, $document, $span, start, end, omitted) {
    return expressionParser(this$0, $document, trimmed(this$0, $document, $span.md_1 + start | 0, $span.md_1 + end | 0), omitted).de();
  }
  function variableTransfer$skipSpaces(start, $text) {
    while (start._v < $text.length && isWhitespace(charCodeAt($text, start._v))) {
      start._v = start._v + 1 | 0;
    }
  }
  function variableTransfer$invalid($span) {
    fail($span, 'CASSETTE_ARGUMENT', 'Invalid PUT or GET arguments');
  }
  function variableTransfer$target(this$0, $document, $span, from, to) {
    var tmp0_elvis_lhs = variableTarget(this$0, $document, trimmed(this$0, $document, $span.md_1 + from | 0, $span.md_1 + to | 0));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      variableTransfer$invalid($span);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var _destruct__k2r9zo = tmp;
    var variable = _destruct__k2r9zo.ha();
    var offset = _destruct__k2r9zo.ia();
    if (endsWith(variable, _Char___init__impl__6a9atx(36))) {
      variableTransfer$invalid($span);
    }
    return new VariableTransferTarget(_VariableId___init__impl__mi79ze(variable), offset);
  }
  function expandPrint$emit(values, $output, $document, $span, groupStart, end, separator) {
    var tmp = separator;
    var continuous = equals(tmp == null ? null : new Char(tmp), new Char(_Char___init__impl__6a9atx(59)));
    var tmp_0;
    var tmp_1;
    if (values.m() === 1) {
      var tmp_2 = separator;
      tmp_1 = !equals(tmp_2 == null ? null : new Char(tmp_2), new Char(_Char___init__impl__6a9atx(44)));
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      var value = single(values);
      var tmp_3;
      if (value instanceof PrintString) {
        tmp_3 = value.if(VOID, continuous);
      } else {
        if (value instanceof PrintExpression) {
          tmp_3 = value.ef(VOID, continuous);
        } else {
          noWhenBranchMatchedException();
        }
      }
      tmp_0 = tmp_3;
    } else {
      var tmp_4 = toList(values);
      var tmp_5 = separator;
      tmp_0 = new PrintSequence(tmp_4, continuous, equals(tmp_5 == null ? null : new Char(tmp_5), new Char(_Char___init__impl__6a9atx(44))));
    }
    var instruction = tmp_0;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = to($document.hd($span.md_1 + groupStart._v | 0, $span.md_1 + end | 0), instruction);
    $output.i(element);
    values.k3();
    groupStart._v = end;
  }
  function ProgramCompiler(mode) {
    this.yc_1 = mode;
    this.zc_1 = Regex_init_$Create$('(?:[0-9]{1,4}|#[ \t]*[0-9])');
    this.ad_1 = Regex_init_$Create$('([A-Z]\\$?|\\$)(?:[ \\t]*\\((.+)\\))?');
  }
  protoOf(ProgramCompiler).bd = function (document, page) {
    if (document.gd_1.length > 1048576)
      return new CompilationResult(null, listOf(new Diagnostic('SOURCE_RESOURCE_LIMIT', 'Source exceeds the current host limit', DiagnosticKind_SYNTAX_getInstance())));
    // Inline function 'kotlin.collections.mutableListOf' call
    var errors = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    var rows = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableSetOf' call
    var seen = LinkedHashSet_init_$Create$();
    // Inline function 'kotlin.sequences.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = document.jf().j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var physicalIndex = checkIndexOverflow(_unary__edvuaz);
      var base = item.md_1;
      var line = document.id(item);
      var beginning = physicalIndex === 0 && startsWith_0(line, _Char___init__impl__6a9atx(65279)) ? 1 : 0;
      var effective = substring_0(line, beginning);
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(effective)) {
        try {
          var tmp0_elvis_lhs = Regex_init_$Create$('^[ \\t]*([0-9]+)[ \\t]*(.*)$').r8(effective);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            fail(document.hd(base + beginning | 0, base + line.length | 0), 'LINE_NUMBER_REQUIRED', 'A BASIC line number is required');
          } else {
            tmp = tmp0_elvis_lhs;
          }
          var match = tmp;
          var number = toIntOrNull(match.o9().o(1));
          var tmp_0;
          if (number == null) {
            tmp_0 = true;
          } else {
            tmp_0 = !(1 <= number ? number <= 9999 : false);
          }
          if (tmp_0) {
            fail(document.hd(base + beginning | 0, base + line.length | 0), 'INVALID_LINE_NUMBER', 'Line number must be 1..9999');
          }
          if (!seen.i(number)) {
            fail(document.hd(base + beginning | 0, base + line.length | 0), 'DUPLICATE_LINE', 'Duplicate BASIC line ' + number);
          }
          var body = ensureNotNull(match.y8().o(2));
          var spans = splitStatements(this, document, ((base + beginning | 0) + effective.length | 0) - body.z8_1.length | 0, body.z8_1);
          // Inline function 'kotlin.collections.plusAssign' call
          var element = to(number, spans);
          rows.i(element);
        } catch ($p) {
          if ($p instanceof SyntaxFailure) {
            var failure = $p;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_0 = failure.kf_1;
            errors.i(element_0);
          } else {
            throw $p;
          }
        }
      }
    }
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s_0 = rows.j();
    while (_iterator__ex2g4s_0.k()) {
      var element_1 = _iterator__ex2g4s_0.l();
      var tmp_1 = sum;
      sum = tmp_1 + element_1.ga_1.m() | 0;
    }
    if (sum > 100000)
      return new CompilationResult(null, listOf(new Diagnostic('SOURCE_RESOURCE_LIMIT', 'Too many statements for the current host limit', DiagnosticKind_SYNTAX_getInstance())));
    // Inline function 'kotlin.collections.mutableListOf' call
    var code = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_2 = ProgramCompiler$compileSource$lambda;
    var tmp$ret$12 = new sam$kotlin_Comparator$0(tmp_2);
    var _iterator__ex2g4s_1 = sortedWith(rows, tmp$ret$12).j();
    while (_iterator__ex2g4s_1.k()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_1.l();
      var number_0 = _destruct__k2r9zo.ha();
      var spans_0 = _destruct__k2r9zo.ia();
      // Inline function 'kotlin.collections.mutableListOf' call
      var expanded = ArrayList_init_$Create$();
      var _iterator__ex2g4s_2 = spans_0.j();
      while (_iterator__ex2g4s_2.k()) {
        var span = _iterator__ex2g4s_2.l();
        try {
          expand(this, document, span, expanded, 0);
        } catch ($p_0) {
          if ($p_0 instanceof SyntaxFailure) {
            var failure_0 = $p_0;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_2 = failure_0.kf_1;
            errors.i(element_2);
          } else {
            throw $p_0;
          }
        }
      }
      // Inline function 'kotlin.collections.forEachIndexed' call
      var index_0 = 0;
      var _iterator__ex2g4s_3 = expanded.j();
      while (_iterator__ex2g4s_3.k()) {
        var item_0 = _iterator__ex2g4s_3.l();
        var _unary__edvuaz_0 = index_0;
        index_0 = _unary__edvuaz_0 + 1 | 0;
        var ordinal = checkIndexOverflow(_unary__edvuaz_0);
        var span_0 = item_0.ha();
        var instruction = item_0.ia();
        // Inline function 'kotlin.collections.plusAssign' call
        var element_3 = new LocatedInstruction(new InstructionLocation(code.m(), span_0, page, number_0, ordinal), instruction);
        code.i(element_3);
      }
    }
    if (code.m() > 100000)
      return new CompilationResult(null, listOf(new Diagnostic('SOURCE_RESOURCE_LIMIT', 'Too many expanded instructions for the current host limit', DiagnosticKind_SYNTAX_getInstance())));
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!errors.q())
      return new CompilationResult(null, toList(errors));
    if (code.q())
      return new CompilationResult(null, listOf(new Diagnostic('EMPTY_PROGRAM', 'No program lines were found', DiagnosticKind_SYNTAX_getInstance())));
    // Inline function 'kotlin.collections.map' call
    var this_0 = Char__rangeTo_impl_tkncvp(_Char___init__impl__6a9atx(65), _Char___init__impl__6a9atx(90));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.sb_1;
    var last = this_0.tb_1;
    if (inductionVariable <= last)
      do {
        var item_1 = new Char(inductionVariable);
        inductionVariable = Char__plus_impl_qi7pgj(inductionVariable, 1);
        var it = item_1.u_1;
        var tmp_3 = _VariableId___init__impl__mi79ze(toString_1(it));
        var tmp_4 = Companion_getInstance().ve('0');
        var tmp$ret$21 = new VariableValue(tmp_3, ensureNotNull(tmp_4 == null ? null : new DecimalValue(tmp_4)).lf_1);
        destination.i(tmp$ret$21);
      }
       while (!equals(item_1, new Char(last)));
    var defaults = destination;
    return new CompilationResult(new CompiledProgram(document, code, defaults, this.yc_1), emptyList());
  };
  function Token(text, start, end) {
    this.mf_1 = text;
    this.nf_1 = start;
    this.of_1 = end;
  }
  protoOf(Token).toString = function () {
    return 'Token(text=' + this.mf_1 + ', start=' + this.nf_1 + ', end=' + this.of_1 + ')';
  };
  protoOf(Token).hashCode = function () {
    var result = getStringHashCode(this.mf_1);
    result = imul(result, 31) + this.nf_1 | 0;
    result = imul(result, 31) + this.of_1 | 0;
    return result;
  };
  protoOf(Token).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Token))
      return false;
    if (!(this.mf_1 === other.mf_1))
      return false;
    if (!(this.nf_1 === other.nf_1))
      return false;
    if (!(this.of_1 === other.of_1))
      return false;
    return true;
  };
  function span($this, token) {
    return $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, $this.pd_1.md_1 + token.of_1 | 0);
  }
  function startsString($this, offset) {
    offset = offset === VOID ? 0 : offset;
    var tmp0_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1 + offset | 0);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.mf_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = startsWith_0(tmp1_safe_receiver, _Char___init__impl__6a9atx(34)) || tmp1_safe_receiver === '$' || Regex_init_$Create$('[A-Z]\\$').o8(tmp1_safe_receiver) || tmp1_safe_receiver === 'MID' || tmp1_safe_receiver === 'MID$' || tmp1_safe_receiver === 'STR$' || tmp1_safe_receiver === 'KEY$';
    }
    return tmp === true;
  }
  function stringComparison($this, left) {
    var tmp0_elvis_lhs = getOrNull_0($this.yd_1, $this.zd_1);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      fail(left.pf(), 'STRING_COMPARISON_REQUIRED', 'A numeric condition requires an explicit string comparison');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var operator = tmp;
    var tmp1_elvis_lhs = $this.wd_1.l1(operator.mf_1);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      fail(span($this, operator), 'STRING_COMPARISON_REQUIRED', 'A numeric condition requires an explicit string comparison');
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var kind = tmp_0;
    $this.zd_1 = $this.zd_1 + 1 | 0;
    if (!startsString($this) && !(peek($this) === 'KEY')) {
      fail(span($this, operator), 'MIXED_COMPARISON_TYPES', 'Both operands of a string comparison must be strings');
    }
    var right = stringSum($this);
    return new StringComparison(kind, left, right, span($this, operator), $this.od_1.hd(left.pf().md_1, right.pf().nd_1));
  }
  function stringSum($this) {
    var parts = mutableListOf([stringAtom($this)]);
    while (peek($this) === '+') {
      $this.zd_1 = $this.zd_1 + 1 | 0;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = stringAtom($this);
      parts.i(element);
    }
    return parts.m() === 1 ? single(parts) : new Concatenation(parts, $this.od_1.hd(first_0(parts).pf().md_1, last(parts).pf().nd_1));
  }
  function stringAtom($this) {
    var tmp;
    $this.be_1 = $this.be_1 + 1 | 0;
    if ($this.be_1 > 4096) {
      tmp = true;
    } else {
      $this.ae_1 = $this.ae_1 + 1 | 0;
      tmp = $this.ae_1 > 32;
    }
    if (tmp) {
      fail($this.pd_1, $this.vd_1, 'String/numeric expression nesting or work exceeds the host bound');
    }
    try {
      var _unary__edvuaz = $this.zd_1;
      $this.zd_1 = _unary__edvuaz + 1 | 0;
      var tmp0_elvis_lhs = getOrNull_0($this.yd_1, _unary__edvuaz);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        fail($this.od_1.hd($this.pd_1.nd_1, $this.pd_1.nd_1), 'MISSING_STRING_VALUE', 'A string value is required');
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var token = tmp_0;
      var tmp_1;
      if (startsWith_0(token.mf_1, _Char___init__impl__6a9atx(34))) {
        var decoded = PbTextCodec_instance.he(substring(token.mf_1, 1, get_lastIndex(token.mf_1)));
        var tmp_2;
        if (decoded instanceof Value) {
          tmp_2 = decoded.me_1;
        } else {
          if (decoded instanceof Invalid) {
            fail($this.od_1.hd((($this.pd_1.md_1 + token.nf_1 | 0) + 1 | 0) + decoded.ke_1 | 0, (($this.pd_1.md_1 + token.nf_1 | 0) + 1 | 0) + decoded.le_1 | 0), decoded.ie_1, decoded.je_1);
          } else {
            noWhenBranchMatchedException();
          }
        }
        var value = tmp_2;
        tmp_1 = new Literal(value, span($this, token));
      } else if (token.mf_1 === '$' || Regex_init_$Create$('[A-Z]\\$').o8(token.mf_1)) {
        var variable = _StringVariableId___init__impl__izt71j(token.mf_1);
        var tmp_3;
        if (token.mf_1 === '$' || !(peek($this) === '(')) {
          tmp_3 = new Variable_0(variable, span($this, token));
        } else {
          $this.zd_1 = $this.zd_1 + 1 | 0;
          var offset = sum($this);
          var close = getOrNull_0($this.yd_1, $this.zd_1);
          if (!((close == null ? null : close.mf_1) === ')')) {
            fail(offset.pf(), 'MISSING_CLOSE_PAREN', 'Close the variable index with a parenthesis');
          }
          $this.zd_1 = $this.zd_1 + 1 | 0;
          tmp_3 = new IndexedVariable(variable, offset, $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, $this.pd_1.md_1 + close.of_1 | 0));
        }
        tmp_1 = tmp_3;
      } else if (token.mf_1 === 'KEY' || token.mf_1 === 'KEY$') {
        tmp_1 = new Key_0(span($this, token));
      } else if (token.mf_1 === 'STR$') {
        if (!(peek($this) === '(')) {
          fail(span($this, token), 'STR_OPEN_REQUIRED', 'STR$ requires an opening parenthesis');
        }
        $this.zd_1 = $this.zd_1 + 1 | 0;
        var first = peek($this);
        if (first == null || listOf_0(['+', '-', '(', ')', ',']).r(first) || startsString($this)) {
          var tmp3_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
          var tmp_4;
          if (tmp3_safe_receiver == null) {
            tmp_4 = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp_4 = span($this, tmp3_safe_receiver);
          }
          var tmp4_elvis_lhs = tmp_4;
          fail(tmp4_elvis_lhs == null ? span($this, token) : tmp4_elvis_lhs, 'STR_ARGUMENT_START', 'STR$ requires a number, numeric variable or function first');
        }
        var argument = sum($this);
        var end;
        var omitted;
        if (peek($this) === ')') {
          var _unary__edvuaz_0 = $this.zd_1;
          $this.zd_1 = _unary__edvuaz_0 + 1 | 0;
          end = $this.pd_1.md_1 + $this.yd_1.o(_unary__edvuaz_0).of_1 | 0;
          omitted = false;
        } else if ($this.zd_1 === $this.yd_1.m() && $this.qd_1) {
          end = $this.pd_1.nd_1;
          omitted = true;
        } else {
          var tmp5_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
          var tmp_5;
          if (tmp5_safe_receiver == null) {
            tmp_5 = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp_5 = span($this, tmp5_safe_receiver);
          }
          var tmp6_elvis_lhs = tmp_5;
          fail(tmp6_elvis_lhs == null ? span($this, token) : tmp6_elvis_lhs, 'MISSING_CLOSE_PAREN', 'Close STR$ at this boundary');
        }
        tmp_1 = new Str(argument, span($this, token), $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, end), omitted);
      } else if (token.mf_1 === 'MID' || token.mf_1 === 'MID$') {
        if (!(peek($this) === '(')) {
          fail(span($this, token), 'MID_OPEN_REQUIRED', 'MID requires an opening parenthesis');
        }
        $this.zd_1 = $this.zd_1 + 1 | 0;
        var previousBoundary = $this.ce_1;
        $this.ce_1 = true;
        var tmp_6;
        try {
          tmp_6 = sum($this);
        }finally {
          $this.ce_1 = previousBoundary;
        }
        var start = tmp_6;
        var tmp_7;
        if (peek($this) === ',') {
          $this.zd_1 = $this.zd_1 + 1 | 0;
          tmp_7 = sum($this);
        } else {
          tmp_7 = null;
        }
        var length = tmp_7;
        var end_0;
        var omitted_0;
        if (peek($this) === ')') {
          var _unary__edvuaz_1 = $this.zd_1;
          $this.zd_1 = _unary__edvuaz_1 + 1 | 0;
          end_0 = $this.pd_1.md_1 + $this.yd_1.o(_unary__edvuaz_1).of_1 | 0;
          omitted_0 = false;
        } else if ($this.zd_1 === $this.yd_1.m() && $this.qd_1) {
          end_0 = $this.pd_1.nd_1;
          omitted_0 = true;
        } else {
          var tmp7_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
          var tmp_8;
          if (tmp7_safe_receiver == null) {
            tmp_8 = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp_8 = span($this, tmp7_safe_receiver);
          }
          var tmp8_elvis_lhs = tmp_8;
          fail(tmp8_elvis_lhs == null ? span($this, token) : tmp8_elvis_lhs, 'MISSING_CLOSE_PAREN', 'Close MID at this boundary');
        }
        tmp_1 = new Mid(start, length, span($this, token), $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, end_0), omitted_0);
      } else {
        fail(span($this, token), 'STRING_VALUE_REQUIRED', 'Expected a quoted string, string variable or MID');
      }
      return tmp_1;
    }finally {
      $this.ae_1 = $this.ae_1 - 1 | 0;
    }
  }
  function stringNumericFunction($this, token) {
    var name = token.mf_1;
    if (!(peek($this) === '(')) {
      fail(span($this, token), name + '_OPEN_REQUIRED', name + ' requires an opening parenthesis');
    }
    $this.zd_1 = $this.zd_1 + 1 | 0;
    var tmp0_elvis_lhs = peek($this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      fail(span($this, token), 'MISSING_STRING_VALUE', name + ' requires a string argument');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var first = tmp;
    var tmp_0;
    if (name === 'LEN' && startsWith_0(first, _Char___init__impl__6a9atx(34))) {
      tmp_0 = stringAtom($this);
    } else if (first === '$' || Regex_init_$Create$('[A-Z]\\$').o8(first)) {
      tmp_0 = stringSum($this);
    } else {
      var tmp1_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
      var tmp_1;
      if (tmp1_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = span($this, tmp1_safe_receiver);
      }
      var tmp2_elvis_lhs = tmp_1;
      fail(tmp2_elvis_lhs == null ? span($this, token) : tmp2_elvis_lhs, name + '_STRING_ARGUMENT', name + ' requires a literal or variable-leading string expression');
    }
    var argument = tmp_0;
    if (!(peek($this) === ')')) {
      var tmp3_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
      var tmp_2;
      if (tmp3_safe_receiver == null) {
        tmp_2 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_2 = span($this, tmp3_safe_receiver);
      }
      var tmp4_elvis_lhs = tmp_2;
      fail(tmp4_elvis_lhs == null ? $this.od_1.hd($this.pd_1.nd_1, $this.pd_1.nd_1) : tmp4_elvis_lhs, name + '_CLOSE_REQUIRED', name + ' requires an explicit closing parenthesis');
    }
    var _unary__edvuaz = $this.zd_1;
    $this.zd_1 = _unary__edvuaz + 1 | 0;
    var end = $this.pd_1.md_1 + $this.yd_1.o(_unary__edvuaz).of_1 | 0;
    return name === 'LEN' ? new StringLength(argument, span($this, token), $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, end)) : new StringValue(argument, span($this, token), $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, end));
  }
  function peek($this) {
    var tmp0_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.mf_1;
  }
  function comparison($this) {
    var tmp;
    if (startsString($this)) {
      tmp = true;
    } else {
      var tmp_0;
      var tmp_1;
      if (peek($this) === 'KEY') {
        var tmp0 = $this.wd_1;
        var tmp0_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1 + 1 | 0);
        // Inline function 'kotlin.collections.containsKey' call
        var key = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.mf_1;
        tmp_1 = (isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).k1(key);
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = startsString($this, 2);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    if (tmp) {
      return stringComparison($this, stringSum($this));
    }
    var left = sum($this);
    var tmp1_elvis_lhs = getOrNull_0($this.yd_1, $this.zd_1);
    var tmp_2;
    if (tmp1_elvis_lhs == null) {
      return left;
    } else {
      tmp_2 = tmp1_elvis_lhs;
    }
    var operator = tmp_2;
    var tmp2_elvis_lhs = $this.wd_1.l1(operator.mf_1);
    var tmp_3;
    if (tmp2_elvis_lhs == null) {
      return left;
    } else {
      tmp_3 = tmp2_elvis_lhs;
    }
    var kind = tmp_3;
    $this.zd_1 = $this.zd_1 + 1 | 0;
    if (startsString($this)) {
      fail(span($this, operator), 'MIXED_COMPARISON_TYPES', 'Both operands of a comparison must have the same type');
    }
    var right = sum($this);
    return new Comparison(kind, left, right, span($this, operator), $this.od_1.hd(left.pf().md_1, right.pf().nd_1));
  }
  function sum($this) {
    var left = product($this);
    while (peek($this) === '+' || peek($this) === '-') {
      var _unary__edvuaz = $this.zd_1;
      $this.zd_1 = _unary__edvuaz + 1 | 0;
      var operator = $this.yd_1.o(_unary__edvuaz);
      var right = product($this);
      left = new Binary(operator.mf_1 === '+' ? ArithmeticOperator_ADD_getInstance() : ArithmeticOperator_SUBTRACT_getInstance(), left, right, span($this, operator), $this.od_1.hd(left.pf().md_1, right.pf().nd_1));
    }
    return left;
  }
  function product($this) {
    var left = power($this);
    while (peek($this) === '*' || peek($this) === '/') {
      var _unary__edvuaz = $this.zd_1;
      $this.zd_1 = _unary__edvuaz + 1 | 0;
      var operator = $this.yd_1.o(_unary__edvuaz);
      var right = power($this);
      left = new Binary(operator.mf_1 === '*' ? ArithmeticOperator_MULTIPLY_getInstance() : ArithmeticOperator_DIVIDE_getInstance(), left, right, span($this, operator), $this.od_1.hd(left.pf().md_1, right.pf().nd_1));
    }
    return left;
  }
  function power($this) {
    var left = atom($this);
    while (peek($this) === '^') {
      var _unary__edvuaz = $this.zd_1;
      $this.zd_1 = _unary__edvuaz + 1 | 0;
      var operator = $this.yd_1.o(_unary__edvuaz);
      var right = atom($this);
      left = new Binary(ArithmeticOperator_POWER_getInstance(), left, right, span($this, operator), $this.od_1.hd(left.pf().md_1, right.pf().nd_1));
    }
    return left;
  }
  function rounding($this, token) {
    if (!(peek($this) === '('))
      return roundingForm($this, token, false);
    var beginning = $this.zd_1;
    try {
      return roundingForm($this, token, true);
    } catch ($p) {
      if ($p instanceof SyntaxFailure) {
        var callFailure = $p;
        if (callFailure.kf_1.qf_1 === $this.vd_1)
          throw callFailure;
        $this.zd_1 = beginning;
        try {
          return roundingForm($this, token, false);
        } catch ($p_0) {
          if ($p_0 instanceof SyntaxFailure) {
            var bareFailure = $p_0;
            if (bareFailure.kf_1.qf_1 === $this.vd_1)
              throw bareFailure;
            throw callFailure;
          } else {
            throw $p_0;
          }
        }
      } else {
        throw $p;
      }
    }
  }
  function roundingForm($this, token, call) {
    if (call) {
      $this.zd_1 = $this.zd_1 + 1 | 0;
    }
    var value = call ? sum($this) : atom($this);
    if (!(peek($this) === ',')) {
      var tmp0_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp = span($this, tmp0_safe_receiver);
      }
      var tmp1_elvis_lhs = tmp;
      fail(tmp1_elvis_lhs == null ? $this.od_1.hd($this.pd_1.nd_1, $this.pd_1.nd_1) : tmp1_elvis_lhs, 'RND_COMMA_REQUIRED', 'RND requires two arguments separated by a comma');
    }
    $this.zd_1 = $this.zd_1 + 1 | 0;
    var position = atom($this);
    var end = position.pf().nd_1;
    var omitted = false;
    if (call) {
      if (peek($this) === ')') {
        var _unary__edvuaz = $this.zd_1;
        $this.zd_1 = _unary__edvuaz + 1 | 0;
        end = $this.pd_1.md_1 + $this.yd_1.o(_unary__edvuaz).of_1 | 0;
      } else if ($this.zd_1 === $this.yd_1.m() && $this.qd_1) {
        end = $this.pd_1.nd_1;
        omitted = true;
      } else {
        var tmp2_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
        var tmp_0;
        if (tmp2_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_0 = span($this, tmp2_safe_receiver);
        }
        var tmp3_elvis_lhs = tmp_0;
        fail(tmp3_elvis_lhs == null ? span($this, token) : tmp3_elvis_lhs, 'MISSING_CLOSE_PAREN', 'Close RND or group the position expression');
      }
    }
    return new Round(value, position, span($this, token), $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, end), omitted);
  }
  function hasExplicitClose($this) {
    var nesting = 0;
    var inductionVariable = $this.zd_1;
    var last = $this.yd_1.m();
    if (inductionVariable < last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_subject = $this.yd_1.o(index).mf_1;
        if (tmp0_subject === '(') {
          nesting = nesting + 1 | 0;
        } else if (tmp0_subject === ')') {
          var _unary__edvuaz = nesting;
          nesting = _unary__edvuaz - 1 | 0;
          if (_unary__edvuaz === 0)
            return true;
        }
      }
       while (inductionVariable < last);
    return false;
  }
  function atom($this, allowSign) {
    allowSign = allowSign === VOID ? true : allowSign;
    $this.be_1 = $this.be_1 + 1 | 0;
    if ($this.be_1 > 4096) {
      fail($this.pd_1, $this.vd_1, 'Expression parsing exceeds the current host work limit');
    }
    $this.ae_1 = $this.ae_1 + 1 | 0;
    if ($this.ae_1 > 32) {
      fail($this.pd_1, $this.vd_1, 'Expression nesting exceeds the current host limit');
    }
    try {
      var _unary__edvuaz = $this.zd_1;
      $this.zd_1 = _unary__edvuaz + 1 | 0;
      var tmp0_elvis_lhs = getOrNull_0($this.yd_1, _unary__edvuaz);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        fail($this.od_1.hd($this.pd_1.nd_1, $this.pd_1.nd_1), 'MISSING_EXPRESSION', 'Expression is incomplete');
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var token = tmp;
      var tmp_0;
      if (token.mf_1 === '+' || token.mf_1 === '-') {
        if (!allowSign) {
          fail(span($this, token), 'FUNCTION_ARGUMENT_REQUIRES_PRIMARY', 'Use parentheses for a signed argument to this function');
        }
        var operand = atom($this);
        tmp_0 = new Unary(token.mf_1 === '-', operand, $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, operand.pf().nd_1));
      } else {
        if (token.mf_1 === '(') {
          var implicitBoundary = $this.sd_1 && !hasExplicitClose($this);
          var value = implicitBoundary ? sum($this) : comparison($this);
          var tmp_1;
          if (peek($this) === ')') {
            var _unary__edvuaz_0 = $this.zd_1;
            $this.zd_1 = _unary__edvuaz_0 + 1 | 0;
            var closing = $this.yd_1.o(_unary__edvuaz_0);
            tmp_1 = new Parenthesized(value, $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, $this.pd_1.md_1 + closing.of_1 | 0));
          } else {
            var tmp_2;
            if ($this.qd_1) {
              var tmp_3;
              if ($this.zd_1 === $this.yd_1.m() || ($this.ce_1 && peek($this) === ',')) {
                tmp_3 = true;
              } else {
                var tmp_4;
                if (implicitBoundary) {
                  var tmp0 = $this.wd_1;
                  // Inline function 'kotlin.collections.containsKey' call
                  var key = peek($this);
                  tmp_4 = (isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).k1(key);
                } else {
                  tmp_4 = false;
                }
                tmp_3 = tmp_4;
              }
              tmp_2 = tmp_3;
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              var tmp1_safe_receiver = getOrNull_0($this.yd_1, $this.zd_1);
              var tmp_5;
              if (tmp1_safe_receiver == null) {
                tmp_5 = null;
              } else {
                // Inline function 'kotlin.let' call
                tmp_5 = $this.pd_1.md_1 + tmp1_safe_receiver.nf_1 | 0;
              }
              var tmp2_elvis_lhs = tmp_5;
              var end = tmp2_elvis_lhs == null ? $this.pd_1.nd_1 : tmp2_elvis_lhs;
              tmp_1 = new Parenthesized(value, $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, end), true);
            } else {
              fail(span($this, token), 'MISSING_CLOSE_PAREN', 'Closing parenthesis is required at this boundary');
            }
          }
          tmp_0 = tmp_1;
        } else {
          if (token.mf_1 === 'PI') {
            tmp_0 = new Constant(NumericConstant_PI_getInstance(), span($this, token));
          } else {
            if (token.mf_1 === 'RAN#') {
              tmp_0 = new Random(span($this, token));
            } else {
              if (token.mf_1 === 'KEY') {
                tmp_0 = new Key(span($this, token));
              } else {
                if (token.mf_1 === 'RND') {
                  tmp_0 = rounding($this, token);
                } else {
                  if (token.mf_1 === 'LEN' || token.mf_1 === 'VAL') {
                    tmp_0 = stringNumericFunction($this, token);
                  } else {
                    var tmp0_0 = get_entries();
                    var tmp$ret$3;
                    $l$block_0: {
                      // Inline function 'kotlin.collections.any' call
                      var tmp_6;
                      if (isInterface(tmp0_0, Collection)) {
                        tmp_6 = tmp0_0.q();
                      } else {
                        tmp_6 = false;
                      }
                      if (tmp_6) {
                        tmp$ret$3 = false;
                        break $l$block_0;
                      }
                      var _iterator__ex2g4s = tmp0_0.j();
                      while (_iterator__ex2g4s.k()) {
                        var element = _iterator__ex2g4s.l();
                        if (element.o1_1 === token.mf_1) {
                          tmp$ret$3 = true;
                          break $l$block_0;
                        }
                      }
                      tmp$ret$3 = false;
                    }
                    if (tmp$ret$3) {
                      var function_0 = valueOf(token.mf_1);
                      var argument = atom($this, !setOf([NumericFunction_SQR_getInstance(), NumericFunction_LOG_getInstance(), NumericFunction_LN_getInstance()]).r(function_0));
                      tmp_0 = new Function(function_0, argument, span($this, token), $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, argument.pf().nd_1));
                    } else {
                      var tmp_7;
                      if (token.mf_1.length === 1) {
                        var containsArg = charCodeAt(token.mf_1, 0);
                        tmp_7 = _Char___init__impl__6a9atx(65) <= containsArg ? containsArg <= _Char___init__impl__6a9atx(90) : false;
                      } else {
                        tmp_7 = false;
                      }
                      if (tmp_7) {
                        var variable = _VariableId___init__impl__mi79ze(token.mf_1);
                        var tmp_8;
                        if (!(peek($this) === '(')) {
                          tmp_8 = new Variable(variable, span($this, token));
                        } else {
                          $this.zd_1 = $this.zd_1 + 1 | 0;
                          var offset = sum($this);
                          var close = getOrNull_0($this.yd_1, $this.zd_1);
                          if (!((close == null ? null : close.mf_1) === ')')) {
                            fail(offset.pf(), 'MISSING_CLOSE_PAREN', 'Close the variable index with a parenthesis');
                          }
                          $this.zd_1 = $this.zd_1 + 1 | 0;
                          tmp_8 = new Variable(variable, $this.od_1.hd($this.pd_1.md_1 + token.nf_1 | 0, $this.pd_1.md_1 + close.of_1 | 0), offset);
                        }
                        tmp_0 = tmp_8;
                      } else {
                        if (isDigit(first(token.mf_1)) || startsWith_0(token.mf_1, _Char___init__impl__6a9atx(46))) {
                          var normalized = replace(replace(token.mf_1, '\\EX', 'E+'), '\\EM', 'E-');
                          var tmp4_elvis_lhs = Companion_getInstance().ve(normalized);
                          var tmp_9;
                          var tmp_10 = tmp4_elvis_lhs;
                          if ((tmp_10 == null ? null : new DecimalValue(tmp_10)) == null) {
                            fail(span($this, token), 'INVALID_NUMBER', 'Invalid numeric literal');
                          } else {
                            tmp_9 = tmp4_elvis_lhs;
                          }
                          tmp_0 = new Number_0(tmp_9, span($this, token));
                        } else {
                          fail(span($this, token), 'UNEXPECTED_TOKEN', 'Unexpected expression token');
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      return tmp_0;
    }finally {
      $this.ae_1 = $this.ae_1 - 1 | 0;
    }
  }
  function ExpressionParser(document, range, allowOmittedClose, stringRoot, closeAtComparison, mode) {
    allowOmittedClose = allowOmittedClose === VOID ? true : allowOmittedClose;
    stringRoot = stringRoot === VOID ? false : stringRoot;
    closeAtComparison = closeAtComparison === VOID ? false : closeAtComparison;
    this.od_1 = document;
    this.pd_1 = range;
    this.qd_1 = allowOmittedClose;
    this.rd_1 = stringRoot;
    this.sd_1 = closeAtComparison;
    this.td_1 = mode;
    this.ud_1 = this.od_1.id(this.pd_1);
    this.vd_1 = this.rd_1 ? 'STRING_RESOURCE_LIMIT' : 'EXPRESSION_RESOURCE_LIMIT';
    this.wd_1 = mapOf([to('<=', ComparisonOperator_LESS_EQUAL_getInstance()), to('>=', ComparisonOperator_GREATER_EQUAL_getInstance()), to('<>', ComparisonOperator_NOT_EQUAL_getInstance()), to('!=', ComparisonOperator_NOT_EQUAL_getInstance()), to(PbSymbol_LESS_EQUAL_getInstance().re_1, ComparisonOperator_LESS_EQUAL_getInstance()), to(PbSymbol_GREATER_EQUAL_getInstance().re_1, ComparisonOperator_GREATER_EQUAL_getInstance()), to(PbSymbol_NOT_EQUAL_getInstance().re_1, ComparisonOperator_NOT_EQUAL_getInstance()), to('\u2264', ComparisonOperator_LESS_EQUAL_getInstance()), to('\u2265', ComparisonOperator_GREATER_EQUAL_getInstance()), to('\u2260', ComparisonOperator_NOT_EQUAL_getInstance()), to('<', ComparisonOperator_LESS_getInstance()), to('>', ComparisonOperator_GREATER_getInstance()), to('=', ComparisonOperator_EQUAL_getInstance())]);
    this.xd_1 = setOf(['STR$', 'MID$', 'KEY$']);
    var tmp = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp.yd_1 = ArrayList_init_$Create$();
    this.zd_1 = 0;
    this.ae_1 = 0;
    this.be_1 = 0;
    this.ce_1 = false;
    if (this.ud_1.length > 8192) {
      fail(this.pd_1, this.vd_1, 'Expression exceeds the current host limit');
    }
    var number = Regex_init_$Create$('(?:[0-9]+(?:\\.[0-9]*)?|\\.[0-9]+)(?:(?:[Ee][+-]?|\\\\EX|\\\\EM)[0-9]+)?');
    var index = 0;
    $l$loop: while (index < this.ud_1.length) {
      if (isWhitespace(charCodeAt(this.ud_1, index))) {
        index = index + 1 | 0;
        continue $l$loop;
      }
      if (this.yd_1.m() >= 256) {
        fail(this.pd_1, this.vd_1, 'Too many expression tokens for the current host limit');
      }
      var match = number.s8(this.ud_1, index);
      var tmp0 = this.wd_1.m1();
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.j();
        while (_iterator__ex2g4s.k()) {
          var element = _iterator__ex2g4s.l();
          if (startsWith_1(this.ud_1, element, index)) {
            tmp$ret$1 = element;
            break $l$block;
          }
        }
        tmp$ret$1 = null;
      }
      var comparison = tmp$ret$1;
      var tmp0_0 = listOf_0([PbSymbol_UP_ARROW_getInstance().re_1, '\u2191', '^']);
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_0 = tmp0_0.j();
        while (_iterator__ex2g4s_0.k()) {
          var element_0 = _iterator__ex2g4s_0.l();
          if (startsWith_1(this.ud_1, element_0, index)) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      var power = tmp$ret$3;
      var tmp0_1 = get_entries();
      var tmp$ret$5;
      $l$block_1: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_1 = tmp0_1.j();
        while (_iterator__ex2g4s_1.k()) {
          var element_1 = _iterator__ex2g4s_1.l();
          if (startsWith_1(this.ud_1, element_1.o1_1, index)) {
            tmp$ret$5 = element_1;
            break $l$block_1;
          }
        }
        tmp$ret$5 = null;
      }
      var function_0 = tmp$ret$5;
      var tmp0_2 = listOf_0(['KEY$', 'KEY', 'STR$', 'MID$', 'MID', 'LEN', 'VAL', PbSymbol_PI_getInstance().re_1, 'RAN#', 'RND', 'PI', '\u03C0']);
      var tmp$ret$7;
      $l$block_2: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_2 = tmp0_2.j();
        while (_iterator__ex2g4s_2.k()) {
          var element_2 = _iterator__ex2g4s_2.l();
          if (startsWith_1(this.ud_1, element_2, index)) {
            tmp$ret$7 = element_2;
            break $l$block_2;
          }
        }
        tmp$ret$7 = null;
      }
      var special = tmp$ret$7;
      if (charCodeAt(this.ud_1, index) === _Char___init__impl__6a9atx(34)) {
        var closing = indexOf(this.ud_1, _Char___init__impl__6a9atx(34), index + 1 | 0);
        if (closing < 0) {
          fail(this.od_1.hd(this.pd_1.md_1 + index | 0, this.pd_1.nd_1), 'UNCLOSED_STRING', 'Closing quote is required');
        }
        var tmp0_3 = this.yd_1;
        // Inline function 'kotlin.collections.plusAssign' call
        var element_3 = new Token(substring(this.ud_1, index, closing + 1 | 0), index, closing + 1 | 0);
        tmp0_3.i(element_3);
        index = closing + 1 | 0;
      } else {
        var tmp_0;
        if (charCodeAt(this.ud_1, index) === _Char___init__impl__6a9atx(36)) {
          tmp_0 = true;
        } else {
          var tmp_1;
          var containsArg = charCodeAt(this.ud_1, index);
          if (_Char___init__impl__6a9atx(65) <= containsArg ? containsArg <= _Char___init__impl__6a9atx(90) : false) {
            var tmp_2 = getOrNull(this.ud_1, index + 1 | 0);
            tmp_1 = equals(tmp_2 == null ? null : new Char(tmp_2), new Char(_Char___init__impl__6a9atx(36)));
          } else {
            tmp_1 = false;
          }
          tmp_0 = tmp_1;
        }
        if (tmp_0) {
          var end = index + (charCodeAt(this.ud_1, index) === _Char___init__impl__6a9atx(36) ? 1 : 2) | 0;
          var tmp0_4 = this.yd_1;
          // Inline function 'kotlin.collections.plusAssign' call
          var element_4 = new Token(substring(this.ud_1, index, end), index, end);
          tmp0_4.i(element_4);
          index = end;
        } else {
          if (!(comparison == null)) {
            var tmp0_5 = this.yd_1;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_5 = new Token(comparison, index, index + comparison.length | 0);
            tmp0_5.i(element_5);
            index = index + comparison.length | 0;
          } else {
            if (!(power == null)) {
              var tmp0_6 = this.yd_1;
              // Inline function 'kotlin.collections.plusAssign' call
              var element_6 = new Token('^', index, index + power.length | 0);
              tmp0_6.i(element_6);
              index = index + power.length | 0;
            } else {
              if (!(special == null)) {
                if (this.td_1.equals(BasicMode_V1_getInstance()) && this.xd_1.r(special)) {
                  fail(span(this, new Token(special, index, index + special.length | 0)), 'V2_FUNCTION_IN_V1', special + ' is unavailable on PB-100');
                }
                var tmp0_7 = this.yd_1;
                // Inline function 'kotlin.collections.plusAssign' call
                var element_7 = new Token(special === PbSymbol_PI_getInstance().re_1 || special === '\u03C0' ? 'PI' : special, index, index + special.length | 0);
                tmp0_7.i(element_7);
                index = index + special.length | 0;
              } else {
                if (!(function_0 == null)) {
                  var tmp0_8 = this.yd_1;
                  // Inline function 'kotlin.collections.plusAssign' call
                  var element_8 = new Token(function_0.o1_1, index, index + function_0.o1_1.length | 0);
                  tmp0_8.i(element_8);
                  index = index + function_0.o1_1.length | 0;
                } else {
                  if (!(match == null)) {
                    var tmp0_9 = this.yd_1;
                    // Inline function 'kotlin.collections.plusAssign' call
                    var element_9 = new Token(match.j1(), index, match.x8().v8_1 + 1 | 0);
                    tmp0_9.i(element_9);
                    index = match.x8().v8_1 + 1 | 0;
                  } else {
                    var tmp_3;
                    var containsArg_0 = charCodeAt(this.ud_1, index);
                    if (_Char___init__impl__6a9atx(65) <= containsArg_0 ? containsArg_0 <= _Char___init__impl__6a9atx(90) : false) {
                      tmp_3 = true;
                    } else {
                      tmp_3 = contains('+-*/(),', charCodeAt(this.ud_1, index));
                    }
                    if (tmp_3) {
                      var tmp0_10 = this.yd_1;
                      // Inline function 'kotlin.collections.plusAssign' call
                      var element_10 = new Token(toString_1(charCodeAt(this.ud_1, index)), index, index + 1 | 0);
                      tmp0_10.i(element_10);
                      index = index + 1 | 0;
                    } else {
                      if (charCodeAt(this.ud_1, index) === _Char___init__impl__6a9atx(92)) {
                        var escape = PbTextCodec_instance.uf(this.ud_1, index);
                        var tmp_4 = index;
                        var tmp1_elvis_lhs = escape == null ? null : escape.wf_1;
                        var tmp0_11 = tmp_4 + (tmp1_elvis_lhs == null ? 3 : tmp1_elvis_lhs) | 0;
                        // Inline function 'kotlin.comparisons.minOf' call
                        var b = this.ud_1.length;
                        var end_0 = Math.min(tmp0_11, b);
                        var location = this.od_1.hd(this.pd_1.md_1 + index | 0, this.pd_1.md_1 + end_0 | 0);
                        if (escape == null) {
                          fail(location, 'INVALID_ESCAPE', 'Unknown or incomplete PB escape');
                        }
                        fail(location, 'ESCAPE_IN_EXPRESSION', 'PB escape cannot be used at this position in an expression');
                      } else {
                        fail(this.od_1.hd(this.pd_1.md_1 + index | 0, (this.pd_1.md_1 + index | 0) + 1 | 0), 'UNSUPPORTED_EXPRESSION', 'Unsupported expression character');
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  protoOf(ExpressionParser).fe = function () {
    var expression = atom(this);
    if (!(this.zd_1 === this.yd_1.m())) {
      fail(span(this, this.yd_1.o(this.zd_1)), 'UNEXPECTED_TOKEN', 'MODE requires a signed value or parenthesized expression');
    }
    return expression;
  };
  protoOf(ExpressionParser).de = function () {
    var expression = comparison(this);
    if (!(this.zd_1 === this.yd_1.m())) {
      fail(span(this, this.yd_1.o(this.zd_1)), 'UNEXPECTED_TOKEN', 'Unexpected expression token');
    }
    return expression;
  };
  protoOf(ExpressionParser).ze = function () {
    var expression = stringSum(this);
    if (!(this.zd_1 === this.yd_1.m())) {
      fail(span(this, this.yd_1.o(this.zd_1)), 'INVALID_STRING_OPERATOR', 'Unexpected string expression token');
    }
    return expression;
  };
  protoOf(ExpressionParser).ye = function (continuous, position) {
    var left = stringSum(this);
    var tmp;
    var tmp0 = this.wd_1;
    // Inline function 'kotlin.collections.containsKey' call
    var key = peek(this);
    if ((isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).k1(key)) {
      tmp = new PrintExpression(stringComparison(this, left), continuous, position);
    } else {
      tmp = new PrintString(left, continuous, position);
    }
    var instruction = tmp;
    if (!(this.zd_1 === this.yd_1.m())) {
      fail(span(this, this.yd_1.o(this.zd_1)), 'UNEXPECTED_TOKEN', 'Unexpected output token');
    }
    return instruction;
  };
  function fail(span, code, message) {
    throw new SyntaxFailure(new Diagnostic(code, message, DiagnosticKind_SYNTAX_getInstance(), span));
  }
  function SyntaxFailure(diagnostic) {
    IllegalArgumentException_init_$Init$(diagnostic.rf_1, this);
    captureStack(this, SyntaxFailure);
    this.kf_1 = diagnostic;
  }
  var static_init_called;
  function static_init() {
    if (static_init_called)
      return Unit_instance;
    static_init_called = true;
    BasicMode_Extended_instance = new BasicMode('Extended', 0, 'extended', 'V1\uFF0BV2\u62E1\u5F35\uFF08\u65E2\u5B9A\uFF09', 'V1 + V2 extensions (default)');
    BasicMode_V1_instance = new BasicMode('V1', 1, 'v1', 'V1\u6E96\u62E0\uFF08PB-100\uFF09', 'Strict V1 (PB-100)');
    BasicMode_V2_instance = new BasicMode('V2', 2, 'v2', 'V2\u6E96\u62E0\uFF08PB-110\uFF09', 'Strict V2 (PB-110)');
    if (Companion_instance_0 == null) {
      Companion_instance;
      new Companion();
    }
  }
  var BasicMode_Extended_instance;
  var BasicMode_V1_instance;
  var BasicMode_V2_instance;
  function Companion() {
    this.xf_1 = 'basicMode';
  }
  var Companion_instance_0;
  function BasicMode(name, ordinal, preferenceValue, japaneseLabel, englishLabel) {
    Enum.call(this, name, ordinal);
    this.ag_1 = preferenceValue;
    this.bg_1 = japaneseLabel;
    this.cg_1 = englishLabel;
  }
  protoOf(BasicMode).dg = function () {
    return this.equals(BasicMode_V1_getInstance()) ? PbCassetteModel_PB100_getInstance() : PbCassetteModel_PB110_getInstance();
  };
  function BasicMode_Extended_getInstance() {
    static_init();
    return BasicMode_Extended_instance;
  }
  function BasicMode_V1_getInstance() {
    static_init();
    return BasicMode_V1_instance;
  }
  function BasicMode_V2_getInstance() {
    static_init();
    return BasicMode_V2_instance;
  }
  function _DecimalValue___init__impl__4oej8f(text) {
    return text;
  }
  function Companion_0() {
    Companion_instance_1 = this;
    this.te_1 = 1024;
    this.ue_1 = Regex_init_$Create$('[+-]?(?:[0-9]+(?:\\.[0-9]*)?|\\.[0-9]+)(?:[Ee][+-]?[0-9]+)?');
  }
  protoOf(Companion_0).ve = function (text) {
    var tmp;
    var tmp_0;
    var containsArg = text.length;
    if (1 <= containsArg ? containsArg <= 1024 : false) {
      tmp_0 = this.ue_1.o8(text);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = _DecimalValue___init__impl__4oej8f(text);
    } else {
      tmp = null;
    }
    return tmp;
  };
  var Companion_instance_1;
  function Companion_getInstance() {
    if (Companion_instance_1 == null)
      new Companion_0();
    return Companion_instance_1;
  }
  function DecimalValue__toString_impl_vfsncx($this) {
    return 'DecimalValue(text=' + $this + ')';
  }
  function DecimalValue__hashCode_impl_9omqk2($this) {
    return getStringHashCode($this);
  }
  function DecimalValue__equals_impl_s42h1q($this, other) {
    if (!(other instanceof DecimalValue))
      return false;
    if (!($this === other.lf_1))
      return false;
    return true;
  }
  function DecimalValue(text) {
    Companion_getInstance();
    this.lf_1 = text;
  }
  protoOf(DecimalValue).toString = function () {
    return DecimalValue__toString_impl_vfsncx(this.lf_1);
  };
  protoOf(DecimalValue).hashCode = function () {
    return DecimalValue__hashCode_impl_9omqk2(this.lf_1);
  };
  protoOf(DecimalValue).equals = function (other) {
    return DecimalValue__equals_impl_s42h1q(this.lf_1, other);
  };
  function VariableValue(variable, value) {
    this.eg_1 = variable;
    this.fg_1 = value;
  }
  protoOf(VariableValue).toString = function () {
    return 'VariableValue(variable=' + VariableId__toString_impl_tc7ph2(this.eg_1) + ', value=' + DecimalValue__toString_impl_vfsncx(this.fg_1) + ')';
  };
  protoOf(VariableValue).hashCode = function () {
    var result = VariableId__hashCode_impl_jxqfp7(this.eg_1);
    result = imul(result, 31) + DecimalValue__hashCode_impl_9omqk2(this.fg_1) | 0;
    return result;
  };
  protoOf(VariableValue).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof VariableValue))
      return false;
    if (!(this.eg_1 === other.eg_1))
      return false;
    if (!(this.fg_1 === other.fg_1))
      return false;
    return true;
  };
  function _VariableId___init__impl__mi79ze(value) {
    // Inline function 'kotlin.text.isNotBlank' call
    var this_0 = _VariableId___get_value__impl__8yjr26(value);
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    return value;
  }
  function _VariableId___get_value__impl__8yjr26($this) {
    return $this;
  }
  function VariableId__toString_impl_tc7ph2($this) {
    return 'VariableId(value=' + $this + ')';
  }
  function VariableId__hashCode_impl_jxqfp7($this) {
    return getStringHashCode($this);
  }
  function VariableId__equals_impl_jugo2x($this, other) {
    if (!(other instanceof VariableId))
      return false;
    if (!($this === other.gg_1))
      return false;
    return true;
  }
  function VariableId(value) {
    this.gg_1 = value;
  }
  protoOf(VariableId).toString = function () {
    return VariableId__toString_impl_tc7ph2(this.gg_1);
  };
  protoOf(VariableId).hashCode = function () {
    return VariableId__hashCode_impl_jxqfp7(this.gg_1);
  };
  protoOf(VariableId).equals = function (other) {
    return VariableId__equals_impl_jugo2x(this.gg_1, other);
  };
  function VariableSnapshot(values, strings) {
    strings = strings === VOID ? new StringVariableSnapshot() : strings;
    this.hg_1 = strings;
    var tmp = this;
    // Inline function 'kotlin.collections.associate' call
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(values, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = values.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(new VariableId(element.eg_1), new DecimalValue(element.fg_1));
      destination.s3(pair.fa_1, pair.ga_1);
    }
    tmp.ig_1 = destination;
  }
  function Companion_1() {
  }
  protoOf(Companion_1).we = function (text) {
    // Inline function 'kotlin.text.map' call
    // Inline function 'kotlin.text.mapTo' call
    var destination = ArrayList_init_$Create$_0(charSequenceLength(text));
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(text)) {
      var item = charSequenceGet(text, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var tmp$ret$2 = new Text(item);
      destination.i(tmp$ret$2);
    }
    return new LcdText(destination);
  };
  var Companion_instance_2;
  function Companion_getInstance_0() {
    return Companion_instance_2;
  }
  function LcdText(characters) {
    this.jg_1 = toList(characters);
  }
  protoOf(LcdText).a = function () {
    return this.jg_1.m();
  };
  function Text(value) {
    this.kg_1 = value;
    var tmp;
    // Inline function 'kotlin.code' call
    var this_0 = this.kg_1;
    var containsArg = Char__toInt_impl_vasixd(this_0);
    if (32 <= containsArg ? containsArg <= 126 : false) {
      var tmp_0 = LegacyGlyphs_getInstance();
      // Inline function 'kotlin.code' call
      var this_1 = this.kg_1;
      var tmp$ret$1 = Char__toInt_impl_vasixd(this_1);
      tmp = !(tmp_0.mg(tmp$ret$1) == null);
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message = 'Unsupported LCD character';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
  }
  protoOf(Text).toString = function () {
    return 'Text(value=' + toString_1(this.kg_1) + ')';
  };
  protoOf(Text).hashCode = function () {
    return Char__hashCode_impl_otmys(this.kg_1);
  };
  protoOf(Text).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Text))
      return false;
    if (!(this.kg_1 === other.kg_1))
      return false;
    return true;
  };
  function Special(symbol) {
    this.ng_1 = symbol;
  }
  protoOf(Special).toString = function () {
    return 'Special(symbol=' + this.ng_1.toString() + ')';
  };
  protoOf(Special).hashCode = function () {
    return this.ng_1.hashCode();
  };
  protoOf(Special).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Special))
      return false;
    if (!this.ng_1.equals(other.ng_1))
      return false;
    return true;
  };
  function CompiledProgram(source, instructions, initialValues, basicMode) {
    initialValues = initialValues === VOID ? emptyList() : initialValues;
    basicMode = basicMode === VOID ? BasicMode_Extended_getInstance() : basicMode;
    this.og_1 = source;
    this.pg_1 = basicMode;
    this.qg_1 = new VariableSnapshot(initialValues);
    this.rg_1 = toList(instructions);
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!this.rg_1.q()) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = this.rg_1.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!(item.ch_1.xg_1 === index_0)) {
        var message_0 = 'Failed requirement.';
        throw IllegalArgumentException_init_$Create$(toString_0(message_0));
      }
      this.og_1.id(item.ch_1.yg_1);
    }
    var tmp = this;
    // Inline function 'kotlin.collections.mapIndexedNotNull' call
    var tmp0 = this.rg_1;
    // Inline function 'kotlin.collections.mapIndexedNotNullTo' call
    var destination = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_1 = 0;
    var _iterator__ex2g4s_0 = tmp0.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var _unary__edvuaz_0 = index_1;
      index_1 = _unary__edvuaz_0 + 1 | 0;
      var index_2 = checkIndexOverflow(_unary__edvuaz_0);
      var tmp0_safe_receiver = item_0.ch_1.ah_1;
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = to(tmp0_safe_receiver, index_2);
      }
      var tmp0_safe_receiver_0 = tmp_0;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.i(tmp0_safe_receiver_0);
      }
    }
    // Inline function 'kotlin.collections.groupBy' call
    // Inline function 'kotlin.collections.groupByTo' call
    var destination_0 = LinkedHashMap_init_$Create$_0();
    var _iterator__ex2g4s_1 = destination.j();
    while (_iterator__ex2g4s_1.k()) {
      var element = _iterator__ex2g4s_1.l();
      var key = element.fa_1;
      // Inline function 'kotlin.collections.getOrPut' call
      var value = destination_0.l1(key);
      var tmp_1;
      if (value == null) {
        var answer = ArrayList_init_$Create$();
        destination_0.s3(key, answer);
        tmp_1 = answer;
      } else {
        tmp_1 = value;
      }
      var list = tmp_1;
      var tmp$ret$23 = element.ga_1;
      list.i(tmp$ret$23);
    }
    // Inline function 'kotlin.collections.mapValues' call
    // Inline function 'kotlin.collections.mapValuesTo' call
    var destination_1 = LinkedHashMap_init_$Create$(mapCapacity(destination_0.m()));
    // Inline function 'kotlin.collections.associateByTo' call
    var _iterator__ex2g4s_2 = destination_0.n1().j();
    while (_iterator__ex2g4s_2.k()) {
      var element_0 = _iterator__ex2g4s_2.l();
      var tmp_2 = element_0.i1();
      var tmp$ret$28 = first_0(element_0.j1());
      destination_1.s3(tmp_2, tmp$ret$28);
    }
    tmp.sg_1 = destination_1;
    var tmp_3 = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp_3.tg_1 = ArrayList_init_$Create$();
    var tmp_4 = this;
    // Inline function 'kotlin.collections.buildList' call
    // Inline function 'kotlin.collections.buildListInternal' call
    // Inline function 'kotlin.apply' call
    var this_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = this.rg_1.j();
    $l$loop: while (_iterator__ex2g4s_3.k()) {
      var located = _iterator__ex2g4s_3.l();
      var tmp_5 = located.dh_1;
      var tmp0_elvis_lhs = tmp_5 instanceof Data ? tmp_5 : null;
      var tmp_6;
      if (tmp0_elvis_lhs == null) {
        continue $l$loop;
      } else {
        tmp_6 = tmp0_elvis_lhs;
      }
      var data = tmp_6;
      var tmp1_safe_receiver = located.ch_1.ah_1;
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        this.tg_1.i(to(tmp1_safe_receiver, this_0.m()));
      }
      this_0.n(data.eh_1);
    }
    tmp_4.ug_1 = this_0.a4();
    var tmp_7 = this;
    // Inline function 'kotlin.also' call
    var this_1 = new Int32Array(this.rg_1.m());
    var next = this.rg_1.m();
    var inductionVariable = this.rg_1.m() - 1 | 0;
    if (0 <= inductionVariable)
      do {
        var index_3 = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        if (index_3 === get_lastIndex_0(this.rg_1) || !(this.rg_1.o(index_3).ch_1.ah_1 == this.rg_1.o(index_3 + 1 | 0).ch_1.ah_1))
          next = index_3 + 1 | 0;
        this_1[index_3] = next;
      }
       while (0 <= inductionVariable);
    tmp_7.vg_1 = this_1;
    var tmp_8 = this;
    var tmp_9 = 0;
    var tmp_10 = this.rg_1.m();
    var tmp_11 = new Int32Array(tmp_10);
    while (tmp_9 < tmp_10) {
      tmp_11[tmp_9] = -1;
      tmp_9 = tmp_9 + 1 | 0;
    }
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.mutableListOf' call
    var pending = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var last = LinkedHashMap_init_$Create$_0();
    var tmp_12 = 0;
    var tmp_13 = this.rg_1.m();
    var tmp_14 = new Int32Array(tmp_13);
    while (tmp_12 < tmp_13) {
      tmp_14[tmp_12] = -1;
      tmp_12 = tmp_12 + 1 | 0;
    }
    var previous = tmp_14;
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_4 = 0;
    var _iterator__ex2g4s_4 = this.rg_1.j();
    while (_iterator__ex2g4s_4.k()) {
      var item_1 = _iterator__ex2g4s_4.l();
      var _unary__edvuaz_1 = index_4;
      index_4 = _unary__edvuaz_1 + 1 | 0;
      var index_5 = checkIndexOverflow(_unary__edvuaz_1);
      var instruction = item_1.dh_1;
      if (instruction instanceof For) {
        var tmp0_elvis_lhs_0 = last.l1(new VariableId(instruction.gh_1));
        previous[index_5] = tmp0_elvis_lhs_0 == null ? -1 : tmp0_elvis_lhs_0;
        // Inline function 'kotlin.collections.set' call
        var key_0 = new VariableId(instruction.gh_1);
        last.s3(key_0, index_5);
        // Inline function 'kotlin.collections.plusAssign' call
        pending.i(index_5);
      } else {
        if (instruction instanceof Next) {
          var target = last.l1(new VariableId(instruction.fh_1));
          if (!(target == null))
            $l$loop_1: while (true) {
              // Inline function 'kotlin.collections.isNotEmpty' call
              if (!!pending.q()) {
                break $l$loop_1;
              }
              var start = pending.u2(get_lastIndex_0(pending));
              var tmp_15 = this.rg_1.o(start).dh_1;
              var variable = (tmp_15 instanceof For ? tmp_15 : THROW_CCE()).gh_1;
              if (previous[start] < 0)
                last.t3(new VariableId(variable));
              else {
                var tmp2 = new VariableId(variable);
                // Inline function 'kotlin.collections.set' call
                var value_0 = previous[start];
                last.s3(tmp2, value_0);
              }
              if (start === target) {
                tmp_11[start] = index_5 + 1 | 0;
                break $l$loop_1;
              }
            }
        }
      }
    }
    tmp_8.wg_1 = tmp_11;
  }
  function LocatedInstruction(location, instruction) {
    this.ch_1 = location;
    this.dh_1 = instruction;
  }
  protoOf(LocatedInstruction).toString = function () {
    return 'LocatedInstruction(location=' + this.ch_1.toString() + ', instruction=' + toString_0(this.dh_1) + ')';
  };
  protoOf(LocatedInstruction).hashCode = function () {
    var result = this.ch_1.hashCode();
    result = imul(result, 31) + hashCode(this.dh_1) | 0;
    return result;
  };
  protoOf(LocatedInstruction).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof LocatedInstruction))
      return false;
    if (!this.ch_1.equals(other.ch_1))
      return false;
    if (!equals(this.dh_1, other.dh_1))
      return false;
    return true;
  };
  function Mode(value) {
    this.kh_1 = value;
  }
  protoOf(Mode).toString = function () {
    return 'Mode(value=' + toString_0(this.kh_1) + ')';
  };
  protoOf(Mode).hashCode = function () {
    return hashCode(this.kh_1);
  };
  protoOf(Mode).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Mode))
      return false;
    if (!equals(this.kh_1, other.kh_1))
      return false;
    return true;
  };
  function SetFormat(format) {
    this.lh_1 = format;
  }
  protoOf(SetFormat).toString = function () {
    return 'SetFormat(format=' + toString_0(this.lh_1) + ')';
  };
  protoOf(SetFormat).hashCode = function () {
    return hashCode(this.lh_1);
  };
  protoOf(SetFormat).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SetFormat))
      return false;
    if (!equals(this.lh_1, other.lh_1))
      return false;
    return true;
  };
  function DefineMemory(count) {
    this.mh_1 = count;
  }
  protoOf(DefineMemory).toString = function () {
    return 'DefineMemory(count=' + toString(this.mh_1) + ')';
  };
  protoOf(DefineMemory).hashCode = function () {
    return this.mh_1 == null ? 0 : hashCode(this.mh_1);
  };
  protoOf(DefineMemory).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DefineMemory))
      return false;
    if (!equals(this.mh_1, other.mh_1))
      return false;
    return true;
  };
  function For(variable, initial, limit, increment) {
    this.gh_1 = variable;
    this.hh_1 = initial;
    this.ih_1 = limit;
    this.jh_1 = increment;
  }
  protoOf(For).toString = function () {
    return 'For(variable=' + VariableId__toString_impl_tc7ph2(this.gh_1) + ', initial=' + toString_0(this.hh_1) + ', limit=' + toString_0(this.ih_1) + ', increment=' + toString(this.jh_1) + ')';
  };
  protoOf(For).hashCode = function () {
    var result = VariableId__hashCode_impl_jxqfp7(this.gh_1);
    result = imul(result, 31) + hashCode(this.hh_1) | 0;
    result = imul(result, 31) + hashCode(this.ih_1) | 0;
    result = imul(result, 31) + (this.jh_1 == null ? 0 : hashCode(this.jh_1)) | 0;
    return result;
  };
  protoOf(For).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof For))
      return false;
    if (!(this.gh_1 === other.gh_1))
      return false;
    if (!equals(this.hh_1, other.hh_1))
      return false;
    if (!equals(this.ih_1, other.ih_1))
      return false;
    if (!equals(this.jh_1, other.jh_1))
      return false;
    return true;
  };
  function Next(variable) {
    this.fh_1 = variable;
  }
  protoOf(Next).toString = function () {
    return 'Next(variable=' + VariableId__toString_impl_tc7ph2(this.fh_1) + ')';
  };
  protoOf(Next).hashCode = function () {
    return VariableId__hashCode_impl_jxqfp7(this.fh_1);
  };
  protoOf(Next).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Next))
      return false;
    if (!(this.fh_1 === other.fh_1))
      return false;
    return true;
  };
  function Jump(target, subroutine, bank) {
    bank = bank === VOID ? false : bank;
    this.nh_1 = target;
    this.oh_1 = subroutine;
    this.ph_1 = bank;
  }
  protoOf(Jump).toString = function () {
    return 'Jump(target=' + toString_0(this.nh_1) + ', subroutine=' + this.oh_1 + ', bank=' + this.ph_1 + ')';
  };
  protoOf(Jump).hashCode = function () {
    var result = hashCode(this.nh_1);
    result = imul(result, 31) + getBooleanHashCode(this.oh_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ph_1) | 0;
    return result;
  };
  protoOf(Jump).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Jump))
      return false;
    if (!equals(this.nh_1, other.nh_1))
      return false;
    if (!(this.oh_1 === other.oh_1))
      return false;
    if (!(this.ph_1 === other.ph_1))
      return false;
    return true;
  };
  function SelectJump(selector, targets) {
    this.qh_1 = selector;
    this.rh_1 = targets;
  }
  protoOf(SelectJump).toString = function () {
    return 'SelectJump(selector=' + toString_0(this.qh_1) + ', targets=' + toString_0(this.rh_1) + ')';
  };
  protoOf(SelectJump).hashCode = function () {
    var result = hashCode(this.qh_1);
    result = imul(result, 31) + hashCode(this.rh_1) | 0;
    return result;
  };
  protoOf(SelectJump).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SelectJump))
      return false;
    if (!equals(this.qh_1, other.qh_1))
      return false;
    if (!equals(this.rh_1, other.rh_1))
      return false;
    return true;
  };
  function Beep(value) {
    this.sh_1 = value;
  }
  protoOf(Beep).toString = function () {
    return 'Beep(value=' + toString_0(this.sh_1) + ')';
  };
  protoOf(Beep).hashCode = function () {
    return hashCode(this.sh_1);
  };
  protoOf(Beep).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Beep))
      return false;
    if (!equals(this.sh_1, other.sh_1))
      return false;
    return true;
  };
  function IfCondition(condition) {
    this.th_1 = condition;
  }
  protoOf(IfCondition).toString = function () {
    return 'IfCondition(condition=' + toString_0(this.th_1) + ')';
  };
  protoOf(IfCondition).hashCode = function () {
    return hashCode(this.th_1);
  };
  protoOf(IfCondition).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof IfCondition))
      return false;
    if (!equals(this.th_1, other.th_1))
      return false;
    return true;
  };
  function ClearDisplay() {
  }
  protoOf(ClearDisplay).toString = function () {
    return 'ClearDisplay';
  };
  protoOf(ClearDisplay).hashCode = function () {
    return 1075546087;
  };
  protoOf(ClearDisplay).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ClearDisplay))
      return false;
    return true;
  };
  var ClearDisplay_instance;
  function ClearDisplay_getInstance() {
    return ClearDisplay_instance;
  }
  function ClearVariables() {
  }
  protoOf(ClearVariables).toString = function () {
    return 'ClearVariables';
  };
  protoOf(ClearVariables).hashCode = function () {
    return -1817397412;
  };
  protoOf(ClearVariables).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ClearVariables))
      return false;
    return true;
  };
  var ClearVariables_instance;
  function ClearVariables_getInstance() {
    return ClearVariables_instance;
  }
  function Return() {
  }
  protoOf(Return).toString = function () {
    return 'Return';
  };
  protoOf(Return).hashCode = function () {
    return -294971166;
  };
  protoOf(Return).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Return))
      return false;
    return true;
  };
  var Return_instance;
  function Return_getInstance() {
    return Return_instance;
  }
  function AssignString(variable, expression, offset) {
    offset = offset === VOID ? null : offset;
    this.uh_1 = variable;
    this.vh_1 = expression;
    this.wh_1 = offset;
  }
  protoOf(AssignString).toString = function () {
    return 'AssignString(variable=' + StringVariableId__toString_impl_f4y8mx(this.uh_1) + ', expression=' + toString_0(this.vh_1) + ', offset=' + toString(this.wh_1) + ')';
  };
  protoOf(AssignString).hashCode = function () {
    var result = StringVariableId__hashCode_impl_6m7o5y(this.uh_1);
    result = imul(result, 31) + hashCode(this.vh_1) | 0;
    result = imul(result, 31) + (this.wh_1 == null ? 0 : hashCode(this.wh_1)) | 0;
    return result;
  };
  protoOf(AssignString).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof AssignString))
      return false;
    if (!(this.uh_1 === other.uh_1))
      return false;
    if (!equals(this.vh_1, other.vh_1))
      return false;
    if (!equals(this.wh_1, other.wh_1))
      return false;
    return true;
  };
  function PrintString(expression, continuous, position) {
    continuous = continuous === VOID ? false : continuous;
    position = position === VOID ? null : position;
    this.ff_1 = expression;
    this.gf_1 = continuous;
    this.hf_1 = position;
  }
  protoOf(PrintString).xe = function () {
    return this.hf_1;
  };
  protoOf(PrintString).xh = function (expression, continuous, position) {
    return new PrintString(expression, continuous, position);
  };
  protoOf(PrintString).if = function (expression, continuous, position, $super) {
    expression = expression === VOID ? this.ff_1 : expression;
    continuous = continuous === VOID ? this.gf_1 : continuous;
    position = position === VOID ? this.hf_1 : position;
    return $super === VOID ? this.xh(expression, continuous, position) : $super.xh.call(this, expression, continuous, position);
  };
  protoOf(PrintString).toString = function () {
    return 'PrintString(expression=' + toString_0(this.ff_1) + ', continuous=' + this.gf_1 + ', position=' + toString(this.hf_1) + ')';
  };
  protoOf(PrintString).hashCode = function () {
    var result = hashCode(this.ff_1);
    result = imul(result, 31) + getBooleanHashCode(this.gf_1) | 0;
    result = imul(result, 31) + (this.hf_1 == null ? 0 : hashCode(this.hf_1)) | 0;
    return result;
  };
  protoOf(PrintString).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrintString))
      return false;
    if (!equals(this.ff_1, other.ff_1))
      return false;
    if (!(this.gf_1 === other.gf_1))
      return false;
    if (!equals(this.hf_1, other.hf_1))
      return false;
    return true;
  };
  function PrintSequence(values, continuous, clearOnResume) {
    clearOnResume = clearOnResume === VOID ? false : clearOnResume;
    this.yh_1 = values;
    this.zh_1 = continuous;
    this.ai_1 = clearOnResume;
  }
  protoOf(PrintSequence).toString = function () {
    return 'PrintSequence(values=' + toString_0(this.yh_1) + ', continuous=' + this.zh_1 + ', clearOnResume=' + this.ai_1 + ')';
  };
  protoOf(PrintSequence).hashCode = function () {
    var result = hashCode(this.yh_1);
    result = imul(result, 31) + getBooleanHashCode(this.zh_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ai_1) | 0;
    return result;
  };
  protoOf(PrintSequence).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrintSequence))
      return false;
    if (!equals(this.yh_1, other.yh_1))
      return false;
    if (!(this.zh_1 === other.zh_1))
      return false;
    if (!(this.ai_1 === other.ai_1))
      return false;
    return true;
  };
  function AssignExpression(variable, expression, offset) {
    offset = offset === VOID ? null : offset;
    this.bi_1 = variable;
    this.ci_1 = expression;
    this.di_1 = offset;
  }
  protoOf(AssignExpression).toString = function () {
    return 'AssignExpression(variable=' + VariableId__toString_impl_tc7ph2(this.bi_1) + ', expression=' + toString_0(this.ci_1) + ', offset=' + toString(this.di_1) + ')';
  };
  protoOf(AssignExpression).hashCode = function () {
    var result = VariableId__hashCode_impl_jxqfp7(this.bi_1);
    result = imul(result, 31) + hashCode(this.ci_1) | 0;
    result = imul(result, 31) + (this.di_1 == null ? 0 : hashCode(this.di_1)) | 0;
    return result;
  };
  protoOf(AssignExpression).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof AssignExpression))
      return false;
    if (!(this.bi_1 === other.bi_1))
      return false;
    if (!equals(this.ci_1, other.ci_1))
      return false;
    if (!equals(this.di_1, other.di_1))
      return false;
    return true;
  };
  function PrintExpression(expression, continuous, position) {
    continuous = continuous === VOID ? false : continuous;
    position = position === VOID ? null : position;
    this.bf_1 = expression;
    this.cf_1 = continuous;
    this.df_1 = position;
  }
  protoOf(PrintExpression).xe = function () {
    return this.df_1;
  };
  protoOf(PrintExpression).ei = function (expression, continuous, position) {
    return new PrintExpression(expression, continuous, position);
  };
  protoOf(PrintExpression).ef = function (expression, continuous, position, $super) {
    expression = expression === VOID ? this.bf_1 : expression;
    continuous = continuous === VOID ? this.cf_1 : continuous;
    position = position === VOID ? this.df_1 : position;
    return $super === VOID ? this.ei(expression, continuous, position) : $super.ei.call(this, expression, continuous, position);
  };
  protoOf(PrintExpression).toString = function () {
    return 'PrintExpression(expression=' + toString_0(this.bf_1) + ', continuous=' + this.cf_1 + ', position=' + toString(this.df_1) + ')';
  };
  protoOf(PrintExpression).hashCode = function () {
    var result = hashCode(this.bf_1);
    result = imul(result, 31) + getBooleanHashCode(this.cf_1) | 0;
    result = imul(result, 31) + (this.df_1 == null ? 0 : hashCode(this.df_1)) | 0;
    return result;
  };
  protoOf(PrintExpression).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrintExpression))
      return false;
    if (!equals(this.bf_1, other.bf_1))
      return false;
    if (!(this.cf_1 === other.cf_1))
      return false;
    if (!equals(this.df_1, other.df_1))
      return false;
    return true;
  };
  function Input(variable, prompt, offset) {
    prompt = prompt === VOID ? null : prompt;
    offset = offset === VOID ? null : offset;
    this.fi_1 = variable;
    this.gi_1 = prompt;
    this.hi_1 = offset;
  }
  protoOf(Input).toString = function () {
    return 'Input(variable=' + VariableId__toString_impl_tc7ph2(this.fi_1) + ', prompt=' + toString(this.gi_1) + ', offset=' + toString(this.hi_1) + ')';
  };
  protoOf(Input).hashCode = function () {
    var result = VariableId__hashCode_impl_jxqfp7(this.fi_1);
    result = imul(result, 31) + (this.gi_1 == null ? 0 : hashCode(this.gi_1)) | 0;
    result = imul(result, 31) + (this.hi_1 == null ? 0 : hashCode(this.hi_1)) | 0;
    return result;
  };
  protoOf(Input).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Input))
      return false;
    if (!(this.fi_1 === other.fi_1))
      return false;
    if (!equals(this.gi_1, other.gi_1))
      return false;
    if (!equals(this.hi_1, other.hi_1))
      return false;
    return true;
  };
  function InputString(variable, prompt, offset) {
    prompt = prompt === VOID ? null : prompt;
    offset = offset === VOID ? null : offset;
    this.ii_1 = variable;
    this.ji_1 = prompt;
    this.ki_1 = offset;
  }
  protoOf(InputString).toString = function () {
    return 'InputString(variable=' + StringVariableId__toString_impl_f4y8mx(this.ii_1) + ', prompt=' + toString(this.ji_1) + ', offset=' + toString(this.ki_1) + ')';
  };
  protoOf(InputString).hashCode = function () {
    var result = StringVariableId__hashCode_impl_6m7o5y(this.ii_1);
    result = imul(result, 31) + (this.ji_1 == null ? 0 : hashCode(this.ji_1)) | 0;
    result = imul(result, 31) + (this.ki_1 == null ? 0 : hashCode(this.ki_1)) | 0;
    return result;
  };
  protoOf(InputString).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof InputString))
      return false;
    if (!(this.ii_1 === other.ii_1))
      return false;
    if (!equals(this.ji_1, other.ji_1))
      return false;
    if (!equals(this.ki_1, other.ki_1))
      return false;
    return true;
  };
  function VariableTransfer(sending, name, dedicated, first, last) {
    this.li_1 = sending;
    this.mi_1 = name;
    this.ni_1 = dedicated;
    this.oi_1 = first;
    this.pi_1 = last;
  }
  protoOf(VariableTransfer).toString = function () {
    return 'VariableTransfer(sending=' + this.li_1 + ', name=' + this.mi_1 + ', dedicated=' + this.ni_1 + ', first=' + toString(this.oi_1) + ', last=' + toString(this.pi_1) + ')';
  };
  protoOf(VariableTransfer).hashCode = function () {
    var result = getBooleanHashCode(this.li_1);
    result = imul(result, 31) + getStringHashCode(this.mi_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ni_1) | 0;
    result = imul(result, 31) + (this.oi_1 == null ? 0 : this.oi_1.hashCode()) | 0;
    result = imul(result, 31) + (this.pi_1 == null ? 0 : this.pi_1.hashCode()) | 0;
    return result;
  };
  protoOf(VariableTransfer).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof VariableTransfer))
      return false;
    if (!(this.li_1 === other.li_1))
      return false;
    if (!(this.mi_1 === other.mi_1))
      return false;
    if (!(this.ni_1 === other.ni_1))
      return false;
    if (!equals(this.oi_1, other.oi_1))
      return false;
    if (!equals(this.pi_1, other.pi_1))
      return false;
    return true;
  };
  function Data(values) {
    this.eh_1 = values;
  }
  protoOf(Data).toString = function () {
    return 'Data(values=' + toString_0(this.eh_1) + ')';
  };
  protoOf(Data).hashCode = function () {
    return hashCode(this.eh_1);
  };
  protoOf(Data).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Data))
      return false;
    if (!equals(this.eh_1, other.eh_1))
      return false;
    return true;
  };
  function Read(targets) {
    this.qi_1 = targets;
  }
  protoOf(Read).toString = function () {
    return 'Read(targets=' + toString_0(this.qi_1) + ')';
  };
  protoOf(Read).hashCode = function () {
    return hashCode(this.qi_1);
  };
  protoOf(Read).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Read))
      return false;
    if (!equals(this.qi_1, other.qi_1))
      return false;
    return true;
  };
  function Restore(line) {
    line = line === VOID ? null : line;
    this.ri_1 = line;
  }
  protoOf(Restore).toString = function () {
    return 'Restore(line=' + toString(this.ri_1) + ')';
  };
  protoOf(Restore).hashCode = function () {
    return this.ri_1 == null ? 0 : hashCode(this.ri_1);
  };
  protoOf(Restore).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Restore))
      return false;
    if (!equals(this.ri_1, other.ri_1))
      return false;
    return true;
  };
  function Remark() {
  }
  protoOf(Remark).toString = function () {
    return 'Remark';
  };
  protoOf(Remark).hashCode = function () {
    return -295198926;
  };
  protoOf(Remark).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Remark))
      return false;
    return true;
  };
  var Remark_instance;
  function Remark_getInstance() {
    return Remark_instance;
  }
  function DirectOnly() {
  }
  protoOf(DirectOnly).toString = function () {
    return 'DirectOnly';
  };
  protoOf(DirectOnly).hashCode = function () {
    return -581384729;
  };
  protoOf(DirectOnly).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DirectOnly))
      return false;
    return true;
  };
  var DirectOnly_instance;
  function DirectOnly_getInstance() {
    return DirectOnly_instance;
  }
  function Stop() {
  }
  protoOf(Stop).toString = function () {
    return 'Stop';
  };
  protoOf(Stop).hashCode = function () {
    return 1054484532;
  };
  protoOf(Stop).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Stop))
      return false;
    return true;
  };
  var Stop_instance;
  function Stop_getInstance() {
    return Stop_instance;
  }
  function End() {
  }
  protoOf(End).toString = function () {
    return 'End';
  };
  protoOf(End).hashCode = function () {
    return 1696569961;
  };
  protoOf(End).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof End))
      return false;
    return true;
  };
  var End_instance;
  function End_getInstance() {
    return End_instance;
  }
  function DataItem(text, number) {
    this.si_1 = text;
    this.ti_1 = number;
  }
  protoOf(DataItem).toString = function () {
    var tmp = toString_0(this.si_1);
    var tmp_0 = this.ti_1;
    return 'DataItem(text=' + tmp + ', number=' + toString(tmp_0 == null ? null : new DecimalValue(tmp_0)) + ')';
  };
  protoOf(DataItem).hashCode = function () {
    var result = hashCode(this.si_1);
    var tmp = imul(result, 31);
    var tmp_0;
    var tmp_1 = this.ti_1;
    if ((tmp_1 == null ? null : new DecimalValue(tmp_1)) == null) {
      tmp_0 = 0;
    } else {
      tmp_0 = DecimalValue__hashCode_impl_9omqk2(this.ti_1);
    }
    result = tmp + tmp_0 | 0;
    return result;
  };
  protoOf(DataItem).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof DataItem))
      return false;
    if (!equals(this.si_1, other.si_1))
      return false;
    var tmp = this.ti_1;
    var tmp_0 = tmp == null ? null : new DecimalValue(tmp);
    var tmp_1 = other.ti_1;
    if (!equals(tmp_0, tmp_1 == null ? null : new DecimalValue(tmp_1)))
      return false;
    return true;
  };
  function ReadTarget(target, offset, span) {
    this.ui_1 = target;
    this.vi_1 = offset;
    this.wi_1 = span;
  }
  protoOf(ReadTarget).toString = function () {
    return 'ReadTarget(target=' + toString_0(this.ui_1) + ', offset=' + toString(this.vi_1) + ', span=' + this.wi_1.toString() + ')';
  };
  protoOf(ReadTarget).hashCode = function () {
    var result = hashCode(this.ui_1);
    result = imul(result, 31) + (this.vi_1 == null ? 0 : hashCode(this.vi_1)) | 0;
    result = imul(result, 31) + this.wi_1.hashCode() | 0;
    return result;
  };
  protoOf(ReadTarget).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ReadTarget))
      return false;
    if (!equals(this.ui_1, other.ui_1))
      return false;
    if (!equals(this.vi_1, other.vi_1))
      return false;
    if (!this.wi_1.equals(other.wi_1))
      return false;
    return true;
  };
  function Parenthesized(operand, span, closingOmitted) {
    closingOmitted = closingOmitted === VOID ? false : closingOmitted;
    this.xi_1 = operand;
    this.yi_1 = span;
    this.zi_1 = closingOmitted;
  }
  protoOf(Parenthesized).pf = function () {
    return this.yi_1;
  };
  protoOf(Parenthesized).toString = function () {
    return 'Parenthesized(operand=' + toString_0(this.xi_1) + ', span=' + this.yi_1.toString() + ', closingOmitted=' + this.zi_1 + ')';
  };
  protoOf(Parenthesized).hashCode = function () {
    var result = hashCode(this.xi_1);
    result = imul(result, 31) + this.yi_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.zi_1) | 0;
    return result;
  };
  protoOf(Parenthesized).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Parenthesized))
      return false;
    if (!equals(this.xi_1, other.xi_1))
      return false;
    if (!this.yi_1.equals(other.yi_1))
      return false;
    if (!(this.zi_1 === other.zi_1))
      return false;
    return true;
  };
  function Function(function_0, argument, functionSpan, span) {
    this.aj_1 = function_0;
    this.bj_1 = argument;
    this.cj_1 = functionSpan;
    this.dj_1 = span;
  }
  protoOf(Function).pf = function () {
    return this.dj_1;
  };
  protoOf(Function).toString = function () {
    return 'Function(function=' + this.aj_1.toString() + ', argument=' + toString_0(this.bj_1) + ', functionSpan=' + this.cj_1.toString() + ', span=' + this.dj_1.toString() + ')';
  };
  protoOf(Function).hashCode = function () {
    var result = this.aj_1.hashCode();
    result = imul(result, 31) + hashCode(this.bj_1) | 0;
    result = imul(result, 31) + this.cj_1.hashCode() | 0;
    result = imul(result, 31) + this.dj_1.hashCode() | 0;
    return result;
  };
  protoOf(Function).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Function))
      return false;
    if (!this.aj_1.equals(other.aj_1))
      return false;
    if (!equals(this.bj_1, other.bj_1))
      return false;
    if (!this.cj_1.equals(other.cj_1))
      return false;
    if (!this.dj_1.equals(other.dj_1))
      return false;
    return true;
  };
  function StringValue(argument, functionSpan, span) {
    this.ej_1 = argument;
    this.fj_1 = functionSpan;
    this.gj_1 = span;
  }
  protoOf(StringValue).pf = function () {
    return this.gj_1;
  };
  protoOf(StringValue).toString = function () {
    return 'StringValue(argument=' + toString_0(this.ej_1) + ', functionSpan=' + this.fj_1.toString() + ', span=' + this.gj_1.toString() + ')';
  };
  protoOf(StringValue).hashCode = function () {
    var result = hashCode(this.ej_1);
    result = imul(result, 31) + this.fj_1.hashCode() | 0;
    result = imul(result, 31) + this.gj_1.hashCode() | 0;
    return result;
  };
  protoOf(StringValue).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StringValue))
      return false;
    if (!equals(this.ej_1, other.ej_1))
      return false;
    if (!this.fj_1.equals(other.fj_1))
      return false;
    if (!this.gj_1.equals(other.gj_1))
      return false;
    return true;
  };
  function StringLength(argument, functionSpan, span) {
    this.hj_1 = argument;
    this.ij_1 = functionSpan;
    this.jj_1 = span;
  }
  protoOf(StringLength).pf = function () {
    return this.jj_1;
  };
  protoOf(StringLength).toString = function () {
    return 'StringLength(argument=' + toString_0(this.hj_1) + ', functionSpan=' + this.ij_1.toString() + ', span=' + this.jj_1.toString() + ')';
  };
  protoOf(StringLength).hashCode = function () {
    var result = hashCode(this.hj_1);
    result = imul(result, 31) + this.ij_1.hashCode() | 0;
    result = imul(result, 31) + this.jj_1.hashCode() | 0;
    return result;
  };
  protoOf(StringLength).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StringLength))
      return false;
    if (!equals(this.hj_1, other.hj_1))
      return false;
    if (!this.ij_1.equals(other.ij_1))
      return false;
    if (!this.jj_1.equals(other.jj_1))
      return false;
    return true;
  };
  function Constant(constant, span) {
    this.kj_1 = constant;
    this.lj_1 = span;
  }
  protoOf(Constant).pf = function () {
    return this.lj_1;
  };
  protoOf(Constant).toString = function () {
    return 'Constant(constant=' + this.kj_1.toString() + ', span=' + this.lj_1.toString() + ')';
  };
  protoOf(Constant).hashCode = function () {
    var result = this.kj_1.hashCode();
    result = imul(result, 31) + this.lj_1.hashCode() | 0;
    return result;
  };
  protoOf(Constant).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Constant))
      return false;
    if (!this.kj_1.equals(other.kj_1))
      return false;
    if (!this.lj_1.equals(other.lj_1))
      return false;
    return true;
  };
  function Key(span) {
    this.mj_1 = span;
  }
  protoOf(Key).pf = function () {
    return this.mj_1;
  };
  protoOf(Key).toString = function () {
    return 'Key(span=' + this.mj_1.toString() + ')';
  };
  protoOf(Key).hashCode = function () {
    return this.mj_1.hashCode();
  };
  protoOf(Key).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Key))
      return false;
    if (!this.mj_1.equals(other.mj_1))
      return false;
    return true;
  };
  function Random(span) {
    this.nj_1 = span;
  }
  protoOf(Random).pf = function () {
    return this.nj_1;
  };
  protoOf(Random).toString = function () {
    return 'Random(span=' + this.nj_1.toString() + ')';
  };
  protoOf(Random).hashCode = function () {
    return this.nj_1.hashCode();
  };
  protoOf(Random).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Random))
      return false;
    if (!this.nj_1.equals(other.nj_1))
      return false;
    return true;
  };
  function Round(value, position, functionSpan, span, closingOmitted) {
    closingOmitted = closingOmitted === VOID ? false : closingOmitted;
    this.oj_1 = value;
    this.pj_1 = position;
    this.qj_1 = functionSpan;
    this.rj_1 = span;
    this.sj_1 = closingOmitted;
  }
  protoOf(Round).pf = function () {
    return this.rj_1;
  };
  protoOf(Round).toString = function () {
    return 'Round(value=' + toString_0(this.oj_1) + ', position=' + toString_0(this.pj_1) + ', functionSpan=' + this.qj_1.toString() + ', span=' + this.rj_1.toString() + ', closingOmitted=' + this.sj_1 + ')';
  };
  protoOf(Round).hashCode = function () {
    var result = hashCode(this.oj_1);
    result = imul(result, 31) + hashCode(this.pj_1) | 0;
    result = imul(result, 31) + this.qj_1.hashCode() | 0;
    result = imul(result, 31) + this.rj_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.sj_1) | 0;
    return result;
  };
  protoOf(Round).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Round))
      return false;
    if (!equals(this.oj_1, other.oj_1))
      return false;
    if (!equals(this.pj_1, other.pj_1))
      return false;
    if (!this.qj_1.equals(other.qj_1))
      return false;
    if (!this.rj_1.equals(other.rj_1))
      return false;
    if (!(this.sj_1 === other.sj_1))
      return false;
    return true;
  };
  function Number_0(value, span) {
    this.tj_1 = value;
    this.uj_1 = span;
  }
  protoOf(Number_0).pf = function () {
    return this.uj_1;
  };
  protoOf(Number_0).toString = function () {
    return 'Number(value=' + DecimalValue__toString_impl_vfsncx(this.tj_1) + ', span=' + this.uj_1.toString() + ')';
  };
  protoOf(Number_0).hashCode = function () {
    var result = DecimalValue__hashCode_impl_9omqk2(this.tj_1);
    result = imul(result, 31) + this.uj_1.hashCode() | 0;
    return result;
  };
  protoOf(Number_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Number_0))
      return false;
    if (!(this.tj_1 === other.tj_1))
      return false;
    if (!this.uj_1.equals(other.uj_1))
      return false;
    return true;
  };
  function Variable(variable, span, offset) {
    offset = offset === VOID ? null : offset;
    this.vj_1 = variable;
    this.wj_1 = span;
    this.xj_1 = offset;
  }
  protoOf(Variable).pf = function () {
    return this.wj_1;
  };
  protoOf(Variable).toString = function () {
    return 'Variable(variable=' + VariableId__toString_impl_tc7ph2(this.vj_1) + ', span=' + this.wj_1.toString() + ', offset=' + toString(this.xj_1) + ')';
  };
  protoOf(Variable).hashCode = function () {
    var result = VariableId__hashCode_impl_jxqfp7(this.vj_1);
    result = imul(result, 31) + this.wj_1.hashCode() | 0;
    result = imul(result, 31) + (this.xj_1 == null ? 0 : hashCode(this.xj_1)) | 0;
    return result;
  };
  protoOf(Variable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Variable))
      return false;
    if (!(this.vj_1 === other.vj_1))
      return false;
    if (!this.wj_1.equals(other.wj_1))
      return false;
    if (!equals(this.xj_1, other.xj_1))
      return false;
    return true;
  };
  function Unary(negative, operand, span) {
    this.yj_1 = negative;
    this.zj_1 = operand;
    this.ak_1 = span;
  }
  protoOf(Unary).pf = function () {
    return this.ak_1;
  };
  protoOf(Unary).toString = function () {
    return 'Unary(negative=' + this.yj_1 + ', operand=' + toString_0(this.zj_1) + ', span=' + this.ak_1.toString() + ')';
  };
  protoOf(Unary).hashCode = function () {
    var result = getBooleanHashCode(this.yj_1);
    result = imul(result, 31) + hashCode(this.zj_1) | 0;
    result = imul(result, 31) + this.ak_1.hashCode() | 0;
    return result;
  };
  protoOf(Unary).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Unary))
      return false;
    if (!(this.yj_1 === other.yj_1))
      return false;
    if (!equals(this.zj_1, other.zj_1))
      return false;
    if (!this.ak_1.equals(other.ak_1))
      return false;
    return true;
  };
  function StringComparison(operator, left, right, operatorSpan, span) {
    this.bk_1 = operator;
    this.ck_1 = left;
    this.dk_1 = right;
    this.ek_1 = operatorSpan;
    this.fk_1 = span;
  }
  protoOf(StringComparison).pf = function () {
    return this.fk_1;
  };
  protoOf(StringComparison).toString = function () {
    return 'StringComparison(operator=' + this.bk_1.toString() + ', left=' + toString_0(this.ck_1) + ', right=' + toString_0(this.dk_1) + ', operatorSpan=' + this.ek_1.toString() + ', span=' + this.fk_1.toString() + ')';
  };
  protoOf(StringComparison).hashCode = function () {
    var result = this.bk_1.hashCode();
    result = imul(result, 31) + hashCode(this.ck_1) | 0;
    result = imul(result, 31) + hashCode(this.dk_1) | 0;
    result = imul(result, 31) + this.ek_1.hashCode() | 0;
    result = imul(result, 31) + this.fk_1.hashCode() | 0;
    return result;
  };
  protoOf(StringComparison).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StringComparison))
      return false;
    if (!this.bk_1.equals(other.bk_1))
      return false;
    if (!equals(this.ck_1, other.ck_1))
      return false;
    if (!equals(this.dk_1, other.dk_1))
      return false;
    if (!this.ek_1.equals(other.ek_1))
      return false;
    if (!this.fk_1.equals(other.fk_1))
      return false;
    return true;
  };
  function Comparison(operator, left, right, operatorSpan, span) {
    this.gk_1 = operator;
    this.hk_1 = left;
    this.ik_1 = right;
    this.jk_1 = operatorSpan;
    this.kk_1 = span;
  }
  protoOf(Comparison).pf = function () {
    return this.kk_1;
  };
  protoOf(Comparison).toString = function () {
    return 'Comparison(operator=' + this.gk_1.toString() + ', left=' + toString_0(this.hk_1) + ', right=' + toString_0(this.ik_1) + ', operatorSpan=' + this.jk_1.toString() + ', span=' + this.kk_1.toString() + ')';
  };
  protoOf(Comparison).hashCode = function () {
    var result = this.gk_1.hashCode();
    result = imul(result, 31) + hashCode(this.hk_1) | 0;
    result = imul(result, 31) + hashCode(this.ik_1) | 0;
    result = imul(result, 31) + this.jk_1.hashCode() | 0;
    result = imul(result, 31) + this.kk_1.hashCode() | 0;
    return result;
  };
  protoOf(Comparison).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Comparison))
      return false;
    if (!this.gk_1.equals(other.gk_1))
      return false;
    if (!equals(this.hk_1, other.hk_1))
      return false;
    if (!equals(this.ik_1, other.ik_1))
      return false;
    if (!this.jk_1.equals(other.jk_1))
      return false;
    if (!this.kk_1.equals(other.kk_1))
      return false;
    return true;
  };
  function Binary(operator, left, right, operatorSpan, span) {
    this.lk_1 = operator;
    this.mk_1 = left;
    this.nk_1 = right;
    this.ok_1 = operatorSpan;
    this.pk_1 = span;
  }
  protoOf(Binary).pf = function () {
    return this.pk_1;
  };
  protoOf(Binary).toString = function () {
    return 'Binary(operator=' + this.lk_1.toString() + ', left=' + toString_0(this.mk_1) + ', right=' + toString_0(this.nk_1) + ', operatorSpan=' + this.ok_1.toString() + ', span=' + this.pk_1.toString() + ')';
  };
  protoOf(Binary).hashCode = function () {
    var result = this.lk_1.hashCode();
    result = imul(result, 31) + hashCode(this.mk_1) | 0;
    result = imul(result, 31) + hashCode(this.nk_1) | 0;
    result = imul(result, 31) + this.ok_1.hashCode() | 0;
    result = imul(result, 31) + this.pk_1.hashCode() | 0;
    return result;
  };
  protoOf(Binary).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Binary))
      return false;
    if (!this.lk_1.equals(other.lk_1))
      return false;
    if (!equals(this.mk_1, other.mk_1))
      return false;
    if (!equals(this.nk_1, other.nk_1))
      return false;
    if (!this.ok_1.equals(other.ok_1))
      return false;
    if (!this.pk_1.equals(other.pk_1))
      return false;
    return true;
  };
  var static_init_called_0;
  function static_init_0() {
    if (static_init_called_0)
      return Unit_instance;
    static_init_called_0 = true;
    ComparisonOperator_LESS_instance = new ComparisonOperator('LESS', 0);
    ComparisonOperator_LESS_EQUAL_instance = new ComparisonOperator('LESS_EQUAL', 1);
    ComparisonOperator_EQUAL_instance = new ComparisonOperator('EQUAL', 2);
    ComparisonOperator_NOT_EQUAL_instance = new ComparisonOperator('NOT_EQUAL', 3);
    ComparisonOperator_GREATER_EQUAL_instance = new ComparisonOperator('GREATER_EQUAL', 4);
    ComparisonOperator_GREATER_instance = new ComparisonOperator('GREATER', 5);
  }
  var ComparisonOperator_LESS_instance;
  var ComparisonOperator_LESS_EQUAL_instance;
  var ComparisonOperator_EQUAL_instance;
  var ComparisonOperator_NOT_EQUAL_instance;
  var ComparisonOperator_GREATER_EQUAL_instance;
  var ComparisonOperator_GREATER_instance;
  function ComparisonOperator(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_1;
  function static_init_1() {
    if (static_init_called_1)
      return Unit_instance;
    static_init_called_1 = true;
    NumericFunction_ABS_instance = new NumericFunction('ABS', 0);
    NumericFunction_SGN_instance = new NumericFunction('SGN', 1);
    NumericFunction_INT_instance = new NumericFunction('INT', 2);
    NumericFunction_FRAC_instance = new NumericFunction('FRAC', 3);
    NumericFunction_SQR_instance = new NumericFunction('SQR', 4);
    NumericFunction_LOG_instance = new NumericFunction('LOG', 5);
    NumericFunction_LN_instance = new NumericFunction('LN', 6);
    NumericFunction_EXP_instance = new NumericFunction('EXP', 7);
    NumericFunction_SIN_instance = new NumericFunction('SIN', 8);
    NumericFunction_COS_instance = new NumericFunction('COS', 9);
    NumericFunction_TAN_instance = new NumericFunction('TAN', 10);
    NumericFunction_ASN_instance = new NumericFunction('ASN', 11);
    NumericFunction_ACS_instance = new NumericFunction('ACS', 12);
    NumericFunction_ATN_instance = new NumericFunction('ATN', 13);
  }
  var NumericFunction_ABS_instance;
  var NumericFunction_SGN_instance;
  var NumericFunction_INT_instance;
  var NumericFunction_FRAC_instance;
  var NumericFunction_SQR_instance;
  var NumericFunction_LOG_instance;
  var NumericFunction_LN_instance;
  var NumericFunction_EXP_instance;
  var NumericFunction_SIN_instance;
  var NumericFunction_COS_instance;
  var NumericFunction_TAN_instance;
  var NumericFunction_ASN_instance;
  var NumericFunction_ACS_instance;
  var NumericFunction_ATN_instance;
  function values() {
    static_init_1();
    return [NumericFunction_ABS_getInstance(), NumericFunction_SGN_getInstance(), NumericFunction_INT_getInstance(), NumericFunction_FRAC_getInstance(), NumericFunction_SQR_getInstance(), NumericFunction_LOG_getInstance(), NumericFunction_LN_getInstance(), NumericFunction_EXP_getInstance(), NumericFunction_SIN_getInstance(), NumericFunction_COS_getInstance(), NumericFunction_TAN_getInstance(), NumericFunction_ASN_getInstance(), NumericFunction_ACS_getInstance(), NumericFunction_ATN_getInstance()];
  }
  function valueOf(value) {
    static_init_1();
    switch (value) {
      case 'ABS':
        return NumericFunction_ABS_getInstance();
      case 'SGN':
        return NumericFunction_SGN_getInstance();
      case 'INT':
        return NumericFunction_INT_getInstance();
      case 'FRAC':
        return NumericFunction_FRAC_getInstance();
      case 'SQR':
        return NumericFunction_SQR_getInstance();
      case 'LOG':
        return NumericFunction_LOG_getInstance();
      case 'LN':
        return NumericFunction_LN_getInstance();
      case 'EXP':
        return NumericFunction_EXP_getInstance();
      case 'SIN':
        return NumericFunction_SIN_getInstance();
      case 'COS':
        return NumericFunction_COS_getInstance();
      case 'TAN':
        return NumericFunction_TAN_getInstance();
      case 'ASN':
        return NumericFunction_ASN_getInstance();
      case 'ACS':
        return NumericFunction_ACS_getInstance();
      case 'ATN':
        return NumericFunction_ATN_getInstance();
      default:
        THROW_IAE('No enum constant org.digihori.pb.core.NumericFunction.' + value);
        break;
    }
  }
  function get_entries() {
    static_init_1();
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var $ENTRIES;
  function NumericFunction(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_2;
  function static_init_2() {
    if (static_init_called_2)
      return Unit_instance;
    static_init_called_2 = true;
    ArithmeticOperator_ADD_instance = new ArithmeticOperator('ADD', 0);
    ArithmeticOperator_SUBTRACT_instance = new ArithmeticOperator('SUBTRACT', 1);
    ArithmeticOperator_MULTIPLY_instance = new ArithmeticOperator('MULTIPLY', 2);
    ArithmeticOperator_DIVIDE_instance = new ArithmeticOperator('DIVIDE', 3);
    ArithmeticOperator_POWER_instance = new ArithmeticOperator('POWER', 4);
  }
  var ArithmeticOperator_ADD_instance;
  var ArithmeticOperator_SUBTRACT_instance;
  var ArithmeticOperator_MULTIPLY_instance;
  var ArithmeticOperator_DIVIDE_instance;
  var ArithmeticOperator_POWER_instance;
  function ArithmeticOperator(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function ComparisonOperator_LESS_getInstance() {
    static_init_0();
    return ComparisonOperator_LESS_instance;
  }
  function ComparisonOperator_LESS_EQUAL_getInstance() {
    static_init_0();
    return ComparisonOperator_LESS_EQUAL_instance;
  }
  function ComparisonOperator_EQUAL_getInstance() {
    static_init_0();
    return ComparisonOperator_EQUAL_instance;
  }
  function ComparisonOperator_NOT_EQUAL_getInstance() {
    static_init_0();
    return ComparisonOperator_NOT_EQUAL_instance;
  }
  function ComparisonOperator_GREATER_EQUAL_getInstance() {
    static_init_0();
    return ComparisonOperator_GREATER_EQUAL_instance;
  }
  function ComparisonOperator_GREATER_getInstance() {
    static_init_0();
    return ComparisonOperator_GREATER_instance;
  }
  function NumericFunction_ABS_getInstance() {
    static_init_1();
    return NumericFunction_ABS_instance;
  }
  function NumericFunction_SGN_getInstance() {
    static_init_1();
    return NumericFunction_SGN_instance;
  }
  function NumericFunction_INT_getInstance() {
    static_init_1();
    return NumericFunction_INT_instance;
  }
  function NumericFunction_FRAC_getInstance() {
    static_init_1();
    return NumericFunction_FRAC_instance;
  }
  function NumericFunction_SQR_getInstance() {
    static_init_1();
    return NumericFunction_SQR_instance;
  }
  function NumericFunction_LOG_getInstance() {
    static_init_1();
    return NumericFunction_LOG_instance;
  }
  function NumericFunction_LN_getInstance() {
    static_init_1();
    return NumericFunction_LN_instance;
  }
  function NumericFunction_EXP_getInstance() {
    static_init_1();
    return NumericFunction_EXP_instance;
  }
  function NumericFunction_SIN_getInstance() {
    static_init_1();
    return NumericFunction_SIN_instance;
  }
  function NumericFunction_COS_getInstance() {
    static_init_1();
    return NumericFunction_COS_instance;
  }
  function NumericFunction_TAN_getInstance() {
    static_init_1();
    return NumericFunction_TAN_instance;
  }
  function NumericFunction_ASN_getInstance() {
    static_init_1();
    return NumericFunction_ASN_instance;
  }
  function NumericFunction_ACS_getInstance() {
    static_init_1();
    return NumericFunction_ACS_instance;
  }
  function NumericFunction_ATN_getInstance() {
    static_init_1();
    return NumericFunction_ATN_instance;
  }
  function ArithmeticOperator_ADD_getInstance() {
    static_init_2();
    return ArithmeticOperator_ADD_instance;
  }
  function ArithmeticOperator_SUBTRACT_getInstance() {
    static_init_2();
    return ArithmeticOperator_SUBTRACT_instance;
  }
  function ArithmeticOperator_MULTIPLY_getInstance() {
    static_init_2();
    return ArithmeticOperator_MULTIPLY_instance;
  }
  function ArithmeticOperator_DIVIDE_getInstance() {
    static_init_2();
    return ArithmeticOperator_DIVIDE_instance;
  }
  function ArithmeticOperator_POWER_getInstance() {
    static_init_2();
    return ArithmeticOperator_POWER_instance;
  }
  function Numeric(variable) {
    this.qk_1 = variable;
  }
  protoOf(Numeric).toString = function () {
    return 'Numeric(variable=' + VariableId__toString_impl_tc7ph2(this.qk_1) + ')';
  };
  protoOf(Numeric).hashCode = function () {
    return VariableId__hashCode_impl_jxqfp7(this.qk_1);
  };
  protoOf(Numeric).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Numeric))
      return false;
    if (!(this.qk_1 === other.qk_1))
      return false;
    return true;
  };
  function Text_0(variable) {
    this.rk_1 = variable;
  }
  protoOf(Text_0).toString = function () {
    return 'Text(variable=' + StringVariableId__toString_impl_f4y8mx(this.rk_1) + ')';
  };
  protoOf(Text_0).hashCode = function () {
    return StringVariableId__hashCode_impl_6m7o5y(this.rk_1);
  };
  protoOf(Text_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Text_0))
      return false;
    if (!(this.rk_1 === other.rk_1))
      return false;
    return true;
  };
  function LegacyGlyphs() {
    LegacyGlyphs_instance = this;
    this.lg_1 = mapOf([to(32, new Long(0, 0)), to(33, new Long(6225920, 0)), to(34, new Long(117442304, 0)), to(35, new Long(2132049684, 20)), to(36, new Long(712976914, 36)), to(37, new Long(319317090, 35)), to(38, new Long(1230316112, 54)), to(39, new Long(84082688, 0)), to(40, new Long(472006912, 0)), to(41, new Long(1092754432, 0)), to(42, new Long(138283028, 20)), to(43, new Long(138283016, 8)), to(44, new Long(1345323008, 0)), to(45, new Long(134744072, 8)), to(46, new Long(1616904192, 0)), to(47, new Long(268960770, 32)), to(48, new Long(1363756350, 62)), to(49, new Long(1115635712, 0)), to(50, new Long(1632717126, 66)), to(51, new Long(1095060273, 33)), to(52, new Long(336756496, 24)), to(53, new Long(1162167609, 39)), to(54, new Long(1246316848, 60)), to(55, new Long(24708355, 1)), to(56, new Long(1229539638, 54)), to(57, new Long(1229531422, 6)), to(58, new Long(909508608, 0)), to(59, new Long(1446379520, 0)), to(60, new Long(337789184, 8)), to(61, new Long(336860180, 20)), to(62, new Long(1092752392, 0)), to(63, new Long(22087942, 2)), to(64, new Long(1232683326, 50)), to(65, new Long(151587198, 126)), to(66, new Long(1229539638, 127)), to(67, new Long(1094795554, 62)), to(68, new Long(1094787612, 127)), to(69, new Long(1229539649, 127)), to(70, new Long(151587073, 127)), to(71, new Long(1095321978, 62)), to(72, new Long(134744191, 127)), to(73, new Long(1098858752, 0)), to(74, new Long(1078017793, 32)), to(75, new Long(135537217, 127)), to(76, new Long(1077952576, 127)), to(77, new Long(34341503, 127)), to(78, new Long(67637375, 127)), to(79, new Long(1094795582, 62)), to(80, new Long(151587078, 127)), to(81, new Long(1095835998, 62)), to(82, new Long(152643910, 127)), to(83, new Long(1229539633, 70)), to(84, new Long(25100545, 1)), to(85, new Long(1077952575, 63)), to(86, new Long(541073439, 31)), to(87, new Long(538452095, 127)), to(88, new Long(336073827, 99)), to(89, new Long(74974211, 3)), to(90, new Long(1363756355, 97)), to(91, new Long(2134982912, 0)), to(92, new Long(377230869, 21)), to(93, new Long(1094811392, 0)), to(94, new Long(41878020, 4)), to(95, new Long(1077952576, 64)), to(97, new Long(1414812792, 32)), to(98, new Long(1212433464, 63)), to(99, new Long(1145324576, 56)), to(100, new Long(1145325695, 56)), to(101, new Long(1414812696, 56)), to(102, new Long(142477570, 0)), to(103, new Long(1414812732, 8)), to(104, new Long(134481016, 127)), to(105, new Long(1149059072, 0)), to(106, new Long(1077951744, 32)), to(107, new Long(2131765316, 0)), to(108, new Long(1098858496, 0)), to(109, new Long(74974328, 124)), to(110, new Long(134481016, 124)), to(111, new Long(1145324600, 56)), to(112, new Long(336860168, 124)), to(113, new Long(336860284, 8)), to(114, new Long(2080900100, 0)), to(115, new Long(1414812708, 72)), to(116, new Long(71189536, 0)), to(117, new Long(1077944444, 60)), to(118, new Long(541073436, 28)), to(119, new Long(1076903996, 60)), to(120, new Long(607668292, 68)), to(121, new Long(1211109388, 68)), to(122, new Long(1683246148, 68)), to(224, new Long(572662300, 28)), to(225, new Long(572662334, 62)), to(226, new Long(403970064, 16)), to(227, new Long(336073762, 34)), to(228, new Long(136972296, 8)), to(229, new Long(1316965916, 28)), to(230, new Long(507256332, 12)), to(231, new Long(473832456, 8)), to(232, new Long(1300188428, 12)), to(233, new Long(-1, 255)), to(234, new Long(404226048, 0)), to(235, new Long(151586304, 6)), to(236, new Long(1430864227, 99)), to(237, new Long(1895919950, 78)), to(238, new Long(269487120, 124)), to(240, new Long(1414808576, 124)), to(241, new Long(1414856961, 124)), to(242, new Long(370947092, 20)), to(243, new Long(1006926916, 68)), to(244, new Long(1481921104, 80)), to(245, new Long(1381259344, 80)), to(246, new Long(472516616, 8)), to(247, new Long(545202192, 16)), to(248, new Long(136977416, 8)), to(255, new Long(-1, 255))]);
  }
  protoOf(LegacyGlyphs).mg = function (code) {
    return this.lg_1.l1(code);
  };
  var LegacyGlyphs_instance;
  function LegacyGlyphs_getInstance() {
    if (LegacyGlyphs_instance == null)
      new LegacyGlyphs();
    return LegacyGlyphs_instance;
  }
  function Normal() {
  }
  protoOf(Normal).toString = function () {
    return 'Normal';
  };
  protoOf(Normal).hashCode = function () {
    return 162357073;
  };
  protoOf(Normal).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Normal))
      return false;
    return true;
  };
  var Normal_instance;
  function Normal_getInstance() {
    return Normal_instance;
  }
  function Exponential(digits) {
    this.sk_1 = digits;
  }
  protoOf(Exponential).toString = function () {
    return 'Exponential(digits=' + this.sk_1 + ')';
  };
  protoOf(Exponential).hashCode = function () {
    return this.sk_1;
  };
  protoOf(Exponential).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Exponential))
      return false;
    if (!(this.sk_1 === other.sk_1))
      return false;
    return true;
  };
  function Fixed(places) {
    this.tk_1 = places;
  }
  protoOf(Fixed).toString = function () {
    return 'Fixed(places=' + this.tk_1 + ')';
  };
  protoOf(Fixed).hashCode = function () {
    return this.tk_1;
  };
  protoOf(Fixed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Fixed))
      return false;
    if (!(this.tk_1 === other.tk_1))
      return false;
    return true;
  };
  function Companion_2() {
  }
  protoOf(Companion_2).ee = function (argument) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.text.filterNot' call
    var tmp0 = argument.toUpperCase();
    // Inline function 'kotlin.text.filterNotTo' call
    var destination = StringBuilder_init_$Create$();
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(tmp0)) {
      var element = charSequenceGet(tmp0, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (!isWhitespace(element)) {
        destination.j6(element);
      }
    }
    var value = destination.toString();
    if (value === 'N')
      return Normal_instance;
    if (!(value.length === 2))
      return null;
    var tmp0_elvis_lhs = digitToIntOrNull(charCodeAt(value, 1));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var digit = tmp;
    var tmp1_subject = charCodeAt(value, 0);
    return tmp1_subject === _Char___init__impl__6a9atx(69) ? digit <= 8 ? new Exponential(digit) : null : tmp1_subject === _Char___init__impl__6a9atx(70) ? new Fixed(digit) : null;
  };
  var Companion_instance_3;
  function Companion_getInstance_1() {
    return Companion_instance_3;
  }
  var static_init_called_3;
  function static_init_3() {
    if (static_init_called_3)
      return Unit_instance;
    static_init_called_3 = true;
    NumericConstant_PI_instance = new NumericConstant('PI', 0);
  }
  var NumericConstant_PI_instance;
  function NumericConstant(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function NumericConstant_PI_getInstance() {
    static_init_3();
    return NumericConstant_PI_instance;
  }
  function rank($this, cell) {
    var tmp;
    if (cell instanceof Text) {
      // Inline function 'kotlin.code' call
      var this_0 = cell.kg_1;
      var tmp$ret$0 = Char__toInt_impl_vasixd(this_0);
      var tmp1_elvis_lhs = $this.vk_1.l1(tmp$ret$0);
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        throw new CharacterOrderFailure('Character has no PB-100 comparison rank');
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      if (cell instanceof Special) {
        var tmp_1;
        switch (cell.ng_1.p1_1) {
          case 0:
            tmp_1 = 5;
            break;
          case 1:
            tmp_1 = 11;
            break;
          case 2:
            tmp_1 = 13;
            break;
          case 3:
            tmp_1 = 15;
            break;
          case 4:
            tmp_1 = 27;
            break;
          case 5:
            tmp_1 = 30;
            break;
          case 6:
            tmp_1 = 31;
            break;
          case 7:
            tmp_1 = 96;
            break;
          case 8:
            tmp_1 = 97;
            break;
          case 9:
            tmp_1 = 98;
            break;
          case 10:
            tmp_1 = 99;
            break;
          case 11:
            tmp_1 = 101;
            break;
          case 12:
            tmp_1 = 102;
            break;
          case 13:
            tmp_1 = 103;
            break;
          case 14:
            tmp_1 = 104;
            break;
          case 15:
            tmp_1 = 105;
            break;
          case 16:
            tmp_1 = 106;
            break;
          case 17:
            tmp_1 = 107;
            break;
          case 18:
            tmp_1 = 108;
            break;
          case 19:
            tmp_1 = 109;
            break;
          case 20:
            tmp_1 = 110;
            break;
          case 21:
            tmp_1 = 111;
            break;
          case 22:
            tmp_1 = 114;
            break;
          case 23:
            tmp_1 = 119;
            break;
          case 24:
            tmp_1 = 121;
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        tmp = tmp_1;
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  }
  function Pb100CharacterOrder() {
    Pb100CharacterOrder_instance = this;
    this.uk_1 = 'pb100-published-character-order-v1';
    this.vk_1 = mapOf([to(32, 0), to(43, 1), to(45, 2), to(42, 3), to(47, 4), to(33, 6), to(34, 7), to(35, 8), to(36, 9), to(62, 10), to(61, 12), to(60, 14), to(48, 16), to(49, 17), to(50, 18), to(51, 19), to(52, 20), to(53, 21), to(54, 22), to(55, 23), to(56, 24), to(57, 25), to(46, 26), to(41, 28), to(40, 29), to(65, 32), to(66, 33), to(67, 34), to(68, 35), to(69, 36), to(70, 37), to(71, 38), to(72, 39), to(73, 40), to(74, 41), to(75, 42), to(76, 43), to(77, 44), to(78, 45), to(79, 46), to(80, 47), to(81, 48), to(82, 49), to(83, 50), to(84, 51), to(85, 52), to(86, 53), to(87, 54), to(88, 55), to(89, 56), to(90, 57), to(97, 64), to(98, 65), to(99, 66), to(100, 67), to(101, 68), to(102, 69), to(103, 70), to(104, 71), to(105, 72), to(106, 73), to(107, 74), to(108, 75), to(109, 76), to(110, 77), to(111, 78), to(112, 79), to(113, 80), to(114, 81), to(115, 82), to(116, 83), to(117, 84), to(118, 85), to(119, 86), to(120, 87), to(121, 88), to(122, 89), to(63, 92), to(44, 93), to(59, 94), to(58, 95), to(64, 100), to(37, 112), to(92, 113), to(91, 115), to(38, 116), to(95, 117), to(39, 118), to(93, 120), to(94, 5)]);
  }
  protoOf(Pb100CharacterOrder).wk = function (char) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char__toInt_impl_vasixd(char);
    return this.vk_1.l1(tmp$ret$0);
  };
  protoOf(Pb100CharacterOrder).xk = function (cell) {
    var tmp;
    if (cell instanceof Text) {
      tmp = this.wk(cell.kg_1);
    } else {
      if (cell instanceof Special) {
        tmp = rank(this, cell);
      } else {
        noWhenBranchMatchedException();
      }
    }
    return tmp;
  };
  var Pb100CharacterOrder_instance;
  function Pb100CharacterOrder_getInstance() {
    if (Pb100CharacterOrder_instance == null)
      new Pb100CharacterOrder();
    return Pb100CharacterOrder_instance;
  }
  function CharacterOrderFailure(message) {
    IllegalArgumentException_init_$Init$(message, this);
    captureStack(this, CharacterOrderFailure);
  }
  var static_init_called_4;
  function static_init_4() {
    if (static_init_called_4)
      return Unit_instance;
    static_init_called_4 = true;
    PbSymbol_UP_ARROW_instance = new PbSymbol('UP_ARROW', 0, '\\UA', 94);
    PbSymbol_GREATER_EQUAL_instance = new PbSymbol('GREATER_EQUAL', 1, '\\GE', 245);
    PbSymbol_LESS_EQUAL_instance = new PbSymbol('LESS_EQUAL', 2, '\\LE', 244);
    PbSymbol_NOT_EQUAL_instance = new PbSymbol('NOT_EQUAL', 3, '\\NE', 242);
    PbSymbol_PI_instance = new PbSymbol('PI', 4, '\\PI', 243);
    PbSymbol_NEGATIVE_EXPONENT_instance = new PbSymbol('NEGATIVE_EXPONENT', 5, '\\EM', 241);
    PbSymbol_POSITIVE_EXPONENT_instance = new PbSymbol('POSITIVE_EXPONENT', 6, '\\EX', 240);
    PbSymbol_CIRCLE_instance = new PbSymbol('CIRCLE', 7, '\\CI', 224);
    PbSymbol_SIGMA_instance = new PbSymbol('SIGMA', 8, '\\SG', 236);
    PbSymbol_DEGREE_instance = new PbSymbol('DEGREE', 9, '\\DG', 235);
    PbSymbol_TRIANGLE_instance = new PbSymbol('TRIANGLE', 10, '\\TR', 226);
    PbSymbol_MULTIPLY_SIGN_instance = new PbSymbol('MULTIPLY_SIGN', 11, '\\CR', 227);
    PbSymbol_DIVIDE_SIGN_instance = new PbSymbol('DIVIDE_SIGN', 12, '\\DV', 228);
    PbSymbol_SPADE_instance = new PbSymbol('SPADE', 13, '\\SP', 229);
    PbSymbol_LEFT_ARROW_instance = new PbSymbol('LEFT_ARROW', 14, '\\LA', 246);
    PbSymbol_HEART_instance = new PbSymbol('HEART', 15, '\\HT', 230);
    PbSymbol_DIAMOND_instance = new PbSymbol('DIAMOND', 16, '\\DI', 231);
    PbSymbol_CLUB_instance = new PbSymbol('CLUB', 17, '\\CL', 232);
    PbSymbol_MU_instance = new PbSymbol('MU', 18, '\\MU', 238);
    PbSymbol_OMEGA_instance = new PbSymbol('OMEGA', 19, '\\OM', 237);
    PbSymbol_DOWN_ARROW_instance = new PbSymbol('DOWN_ARROW', 20, '\\DA', 247);
    PbSymbol_RIGHT_ARROW_instance = new PbSymbol('RIGHT_ARROW', 21, '\\RA', 248);
    PbSymbol_SQUARE_instance = new PbSymbol('SQUARE', 22, '\\SQ', 225);
    PbSymbol_DOT_instance = new PbSymbol('DOT', 23, '\\DT', 234);
    PbSymbol_BOX_instance = new PbSymbol('BOX', 24, '\\BX', 233);
  }
  var PbSymbol_UP_ARROW_instance;
  var PbSymbol_GREATER_EQUAL_instance;
  var PbSymbol_LESS_EQUAL_instance;
  var PbSymbol_NOT_EQUAL_instance;
  var PbSymbol_PI_instance;
  var PbSymbol_NEGATIVE_EXPONENT_instance;
  var PbSymbol_POSITIVE_EXPONENT_instance;
  var PbSymbol_CIRCLE_instance;
  var PbSymbol_SIGMA_instance;
  var PbSymbol_DEGREE_instance;
  var PbSymbol_TRIANGLE_instance;
  var PbSymbol_MULTIPLY_SIGN_instance;
  var PbSymbol_DIVIDE_SIGN_instance;
  var PbSymbol_SPADE_instance;
  var PbSymbol_LEFT_ARROW_instance;
  var PbSymbol_HEART_instance;
  var PbSymbol_DIAMOND_instance;
  var PbSymbol_CLUB_instance;
  var PbSymbol_MU_instance;
  var PbSymbol_OMEGA_instance;
  var PbSymbol_DOWN_ARROW_instance;
  var PbSymbol_RIGHT_ARROW_instance;
  var PbSymbol_SQUARE_instance;
  var PbSymbol_DOT_instance;
  var PbSymbol_BOX_instance;
  function values_0() {
    static_init_4();
    return [PbSymbol_UP_ARROW_getInstance(), PbSymbol_GREATER_EQUAL_getInstance(), PbSymbol_LESS_EQUAL_getInstance(), PbSymbol_NOT_EQUAL_getInstance(), PbSymbol_PI_getInstance(), PbSymbol_NEGATIVE_EXPONENT_getInstance(), PbSymbol_POSITIVE_EXPONENT_getInstance(), PbSymbol_CIRCLE_getInstance(), PbSymbol_SIGMA_getInstance(), PbSymbol_DEGREE_getInstance(), PbSymbol_TRIANGLE_getInstance(), PbSymbol_MULTIPLY_SIGN_getInstance(), PbSymbol_DIVIDE_SIGN_getInstance(), PbSymbol_SPADE_getInstance(), PbSymbol_LEFT_ARROW_getInstance(), PbSymbol_HEART_getInstance(), PbSymbol_DIAMOND_getInstance(), PbSymbol_CLUB_getInstance(), PbSymbol_MU_getInstance(), PbSymbol_OMEGA_getInstance(), PbSymbol_DOWN_ARROW_getInstance(), PbSymbol_RIGHT_ARROW_getInstance(), PbSymbol_SQUARE_getInstance(), PbSymbol_DOT_getInstance(), PbSymbol_BOX_getInstance()];
  }
  function get_entries_0() {
    static_init_4();
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var $ENTRIES_0;
  function PbSymbol(name, ordinal, escape, legacyGlyphId) {
    Enum.call(this, name, ordinal);
    this.re_1 = escape;
    this.se_1 = legacyGlyphId;
  }
  function PbSymbol_UP_ARROW_getInstance() {
    static_init_4();
    return PbSymbol_UP_ARROW_instance;
  }
  function PbSymbol_GREATER_EQUAL_getInstance() {
    static_init_4();
    return PbSymbol_GREATER_EQUAL_instance;
  }
  function PbSymbol_LESS_EQUAL_getInstance() {
    static_init_4();
    return PbSymbol_LESS_EQUAL_instance;
  }
  function PbSymbol_NOT_EQUAL_getInstance() {
    static_init_4();
    return PbSymbol_NOT_EQUAL_instance;
  }
  function PbSymbol_PI_getInstance() {
    static_init_4();
    return PbSymbol_PI_instance;
  }
  function PbSymbol_NEGATIVE_EXPONENT_getInstance() {
    static_init_4();
    return PbSymbol_NEGATIVE_EXPONENT_instance;
  }
  function PbSymbol_POSITIVE_EXPONENT_getInstance() {
    static_init_4();
    return PbSymbol_POSITIVE_EXPONENT_instance;
  }
  function PbSymbol_CIRCLE_getInstance() {
    static_init_4();
    return PbSymbol_CIRCLE_instance;
  }
  function PbSymbol_SIGMA_getInstance() {
    static_init_4();
    return PbSymbol_SIGMA_instance;
  }
  function PbSymbol_DEGREE_getInstance() {
    static_init_4();
    return PbSymbol_DEGREE_instance;
  }
  function PbSymbol_TRIANGLE_getInstance() {
    static_init_4();
    return PbSymbol_TRIANGLE_instance;
  }
  function PbSymbol_MULTIPLY_SIGN_getInstance() {
    static_init_4();
    return PbSymbol_MULTIPLY_SIGN_instance;
  }
  function PbSymbol_DIVIDE_SIGN_getInstance() {
    static_init_4();
    return PbSymbol_DIVIDE_SIGN_instance;
  }
  function PbSymbol_SPADE_getInstance() {
    static_init_4();
    return PbSymbol_SPADE_instance;
  }
  function PbSymbol_LEFT_ARROW_getInstance() {
    static_init_4();
    return PbSymbol_LEFT_ARROW_instance;
  }
  function PbSymbol_HEART_getInstance() {
    static_init_4();
    return PbSymbol_HEART_instance;
  }
  function PbSymbol_DIAMOND_getInstance() {
    static_init_4();
    return PbSymbol_DIAMOND_instance;
  }
  function PbSymbol_CLUB_getInstance() {
    static_init_4();
    return PbSymbol_CLUB_instance;
  }
  function PbSymbol_MU_getInstance() {
    static_init_4();
    return PbSymbol_MU_instance;
  }
  function PbSymbol_OMEGA_getInstance() {
    static_init_4();
    return PbSymbol_OMEGA_instance;
  }
  function PbSymbol_DOWN_ARROW_getInstance() {
    static_init_4();
    return PbSymbol_DOWN_ARROW_instance;
  }
  function PbSymbol_RIGHT_ARROW_getInstance() {
    static_init_4();
    return PbSymbol_RIGHT_ARROW_instance;
  }
  function PbSymbol_SQUARE_getInstance() {
    static_init_4();
    return PbSymbol_SQUARE_instance;
  }
  function PbSymbol_DOT_getInstance() {
    static_init_4();
    return PbSymbol_DOT_instance;
  }
  function PbSymbol_BOX_getInstance() {
    static_init_4();
    return PbSymbol_BOX_instance;
  }
  function Value(text) {
    this.me_1 = text;
  }
  protoOf(Value).toString = function () {
    return 'Value(text=' + toString_0(this.me_1) + ')';
  };
  protoOf(Value).hashCode = function () {
    return hashCode(this.me_1);
  };
  protoOf(Value).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Value))
      return false;
    if (!equals(this.me_1, other.me_1))
      return false;
    return true;
  };
  function Invalid(code, message, start, endExclusive) {
    this.ie_1 = code;
    this.je_1 = message;
    this.ke_1 = start;
    this.le_1 = endExclusive;
  }
  protoOf(Invalid).toString = function () {
    return 'Invalid(code=' + this.ie_1 + ', message=' + this.je_1 + ', start=' + this.ke_1 + ', endExclusive=' + this.le_1 + ')';
  };
  protoOf(Invalid).hashCode = function () {
    var result = getStringHashCode(this.ie_1);
    result = imul(result, 31) + getStringHashCode(this.je_1) | 0;
    result = imul(result, 31) + this.ke_1 | 0;
    result = imul(result, 31) + this.le_1 | 0;
    return result;
  };
  protoOf(Invalid).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Invalid))
      return false;
    if (!(this.ie_1 === other.ie_1))
      return false;
    if (!(this.je_1 === other.je_1))
      return false;
    if (!(this.ke_1 === other.ke_1))
      return false;
    if (!(this.le_1 === other.le_1))
      return false;
    return true;
  };
  function Escape(cell, length) {
    this.vf_1 = cell;
    this.wf_1 = length;
  }
  protoOf(Escape).toString = function () {
    return 'Escape(cell=' + toString_0(this.vf_1) + ', length=' + this.wf_1 + ')';
  };
  protoOf(Escape).hashCode = function () {
    var result = hashCode(this.vf_1);
    result = imul(result, 31) + this.wf_1 | 0;
    return result;
  };
  protoOf(Escape).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Escape))
      return false;
    if (!equals(this.vf_1, other.vf_1))
      return false;
    if (!(this.wf_1 === other.wf_1))
      return false;
    return true;
  };
  function decode($this, text, preview) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var cells = ArrayList_init_$Create$();
    var offset = 0;
    $l$loop: while (offset < text.length) {
      var char = charCodeAt(text, offset);
      var escape = $this.uf(text, offset);
      if (!(escape == null)) {
        // Inline function 'kotlin.collections.plusAssign' call
        var element = escape.vf_1;
        cells.i(element);
        offset = offset + escape.wf_1 | 0;
        continue $l$loop;
      }
      if (char === _Char___init__impl__6a9atx(92) && !preview) {
        var tmp = offset;
        var tmp0 = offset + 3 | 0;
        // Inline function 'kotlin.comparisons.minOf' call
        var b = text.length;
        var tmp$ret$2 = Math.min(tmp0, b);
        return new Invalid('INVALID_ESCAPE', 'Unknown or incomplete PB escape', tmp, tmp$ret$2);
      }
      var tmp_0;
      var tmp_1;
      if (isHighSurrogate(char)) {
        var tmp0_safe_receiver = getOrNull(text, offset + 1 | 0);
        var tmp_2;
        var tmp_3 = tmp0_safe_receiver;
        if ((tmp_3 == null ? null : new Char(tmp_3)) == null) {
          tmp_2 = null;
        } else {
          tmp_2 = isLowSurrogate(tmp0_safe_receiver);
        }
        tmp_1 = tmp_2 === true;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = 2;
      } else {
        tmp_0 = 1;
      }
      var width = tmp_0;
      var tmp_4;
      if (char === _Char___init__impl__6a9atx(94)) {
        tmp_4 = new Special(PbSymbol_UP_ARROW_getInstance());
      } else {
        var tmp_5;
        try {
          tmp_5 = new Text(char);
        } catch ($p) {
          var tmp_6;
          if ($p instanceof IllegalArgumentException) {
            var _unused_var__etf5q3 = $p;
            if (!preview)
              return new Invalid('UNSUPPORTED_CHARACTER', 'Character cannot be displayed by the PB LCD', offset, offset + width | 0);
            tmp_6 = new Text(_Char___init__impl__6a9atx(63));
          } else {
            throw $p;
          }
          tmp_5 = tmp_6;
        }
        tmp_4 = tmp_5;
      }
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = tmp_4;
      cells.i(element_0);
      offset = offset + width | 0;
    }
    return new Value(new LcdText(cells));
  }
  function PbTextCodec() {
    this.ge_1 = 8192;
  }
  protoOf(PbTextCodec).uf = function (text, offset) {
    var tmp = getOrNull(text, offset);
    if (!equals(tmp == null ? null : new Char(tmp), new Char(_Char___init__impl__6a9atx(92))))
      return null;
    var tmp_0 = getOrNull(text, offset + 1 | 0);
    if (equals(tmp_0 == null ? null : new Char(tmp_0), new Char(_Char___init__impl__6a9atx(92))))
      return new Escape(new Text(_Char___init__impl__6a9atx(92)), 2);
    var tmp0 = get_entries_0();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        if (startsWith_1(text, element.re_1, offset)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var symbol = tmp_1;
    return new Escape(new Special(symbol), symbol.re_1.length);
  };
  protoOf(PbTextCodec).he = function (text) {
    if (text.length > 8192)
      return new Invalid('STRING_RESOURCE_LIMIT', 'Text exceeds the host input limit', 0, text.length);
    return decode(this, text, false);
  };
  protoOf(PbTextCodec).yk = function (text) {
    var tmp = decode(this, text, true);
    return (tmp instanceof Value ? tmp : THROW_CCE()).me_1;
  };
  var PbTextCodec_instance;
  function PbTextCodec_getInstance() {
    return PbTextCodec_instance;
  }
  var static_init_called_5;
  function static_init_5() {
    if (static_init_called_5)
      return Unit_instance;
    static_init_called_5 = true;
    PbCassetteModel_PB100_instance = new PbCassetteModel('PB100', 0, 'PB-100');
    PbCassetteModel_PB110_instance = new PbCassetteModel('PB110', 1, 'PB-110');
  }
  var PbCassetteModel_PB100_instance;
  var PbCassetteModel_PB110_instance;
  function PbCassetteModel(name, ordinal, label) {
    Enum.call(this, name, ordinal);
    this.bl_1 = label;
  }
  function sam$kotlin_Comparator$0_0(function_0) {
    this.cl_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).q9 = function (a, b) {
    return this.cl_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.q9(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).y1 = function () {
    return this.cl_1;
  };
  protoOf(sam$kotlin_Comparator$0_0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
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
    return hashCode(this.y1());
  };
  function ProgramCapacity$TokenTable$keywords$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.length;
    var tmp$ret$2 = a.length;
    return compareValues(tmp, tmp$ret$2);
  }
  function TokenTable(codes) {
    this.dl_1 = codes;
    var tmp = this;
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_0 = this.dl_1.m1();
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_0 = ProgramCapacity$TokenTable$keywords$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0_0(tmp_0);
    tmp.el_1 = sortedWith(this_0, tmp$ret$1);
    var tmp_1 = this;
    // Inline function 'kotlin.collections.associate' call
    var this_1 = this.dl_1.n1();
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_1, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_1.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.collections.component1' call
      var name = element.i1();
      // Inline function 'kotlin.collections.component2' call
      var code = element.j1();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(code, name);
      destination.s3(pair.fa_1, pair.ga_1);
    }
    tmp_1.fl_1 = destination;
  }
  function cassetteTokens($this, model) {
    var tmp;
    switch (model.p1_1) {
      case 0:
        tmp = $this.kl_1;
        break;
      case 1:
        tmp = $this.ml_1;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function formatStatements($this, compact, v2List) {
    v2List = v2List === VOID ? false : v2List;
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    var offset = 0;
    var previousKeyword = null;
    $l$loop: while (offset < compact.length) {
      var char = charCodeAt(compact, offset);
      var tmp0_safe_receiver = PbTextCodec_instance.uf(compact, offset);
      var escapeLength = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.wf_1;
      var tmp;
      if (escapeLength == null) {
        var tmp0 = ProgramCapacity_getInstance().vl_1;
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = tmp0.j();
          while (_iterator__ex2g4s.k()) {
            var element = _iterator__ex2g4s.l();
            if (startsWith_1(compact, element, offset)) {
              tmp$ret$3 = element;
              break $l$block;
            }
          }
          tmp$ret$3 = null;
        }
        tmp = tmp$ret$3;
      } else {
        tmp = null;
      }
      var keyword = tmp;
      var tmp1_safe_receiver = previousKeyword;
      var tmp_0;
      if (tmp1_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = (!ProgramCapacity_getInstance().yl_1.r(tmp1_safe_receiver) && (isLetterOrDigit(char) || contains('"#$.+-', char) || !(escapeLength == null) || (char === _Char___init__impl__6a9atx(40) && ProgramCapacity_getInstance().xl_1.r(tmp1_safe_receiver))));
      }
      var afterKeyword = tmp_0 === true;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(this_0) > 0) {
        var tmp_1;
        if (keyword == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          var tmp0_elvis_lhs = ProgramCapacity_getInstance().ml_1.dl_1.l1(keyword);
          tmp_1 = tmp0_elvis_lhs == null ? ProgramCapacity_getInstance().ml_1.dl_1.l1(keyword + '(') : tmp0_elvis_lhs;
        }
        var code = tmp_1;
        var v2Prefix = v2List && !(keyword == null) && (code == null || code >= 144);
        var beforeKeyword = contains_0(ProgramCapacity_getInstance().wl_1, keyword) || v2Prefix;
        var after = afterKeyword || (v2List && !(previousKeyword == null) && char === _Char___init__impl__6a9atx(58));
        if (beforeKeyword || after) {
          this_0.j6(_Char___init__impl__6a9atx(32));
        }
        if (v2List && beforeKeyword && after && (keyword === 'TO' || keyword === 'STEP')) {
          this_0.j6(_Char___init__impl__6a9atx(32));
        }
      }
      if (keyword === 'DATA') {
        var start = offset + keyword.length | 0;
        var end = start;
        var quoted = false;
        while (end < compact.length && (quoted || !(charCodeAt(compact, end) === _Char___init__impl__6a9atx(58)))) {
          if (charCodeAt(compact, end) === _Char___init__impl__6a9atx(34))
            quoted = !quoted;
          end = end + 1 | 0;
        }
        this_0.i6(keyword);
        if (!v2List && start < end && !isWhitespace(charCodeAt(compact, start)) && !(charCodeAt(compact, start) === _Char___init__impl__6a9atx(44))) {
          this_0.j6(_Char___init__impl__6a9atx(32));
        }
        this_0.b8(compact, start, end);
        offset = end;
        previousKeyword = null;
        continue $l$loop;
      }
      var tmp_2;
      if (char === _Char___init__impl__6a9atx(34)) {
        // Inline function 'kotlin.let' call
        var it = indexOf(compact, _Char___init__impl__6a9atx(34), offset + 1 | 0);
        tmp_2 = it < 0 ? compact.length : it + 1 | 0;
      } else if (!(escapeLength == null)) {
        tmp_2 = offset + escapeLength | 0;
      } else if (!(keyword == null)) {
        tmp_2 = offset + keyword.length | 0;
      } else {
        tmp_2 = offset + 1 | 0;
      }
      var end_0 = tmp_2;
      this_0.b8(compact, offset, end_0);
      previousKeyword = keyword;
      offset = end_0;
    }
    return this_0.toString();
  }
  function encodeLine($this, number, body, model) {
    if (!(1 <= number ? number <= 9999 : false))
      return null;
    var cassette = !(model == null);
    var tmp;
    switch (model == null ? -1 : model.p1_1) {
      case 0:
        tmp = $this.nl_1;
        break;
      case 1:
        tmp = $this.ml_1;
        break;
      case -1:
        tmp = $this.jl_1;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var table = tmp;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.text.indexOfFirst' call
      var inductionVariable = 0;
      var last = charSequenceLength(body) - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = charSequenceGet(body, index);
          if (!(it === _Char___init__impl__6a9atx(32)) && !(it === _Char___init__impl__6a9atx(9))) {
            tmp$ret$0 = index;
            break $l$block;
          }
        }
         while (inductionVariable <= last);
      tmp$ret$0 = -1;
    }
    var first = tmp$ret$0;
    var literalRemark = regionMatches(body, first, 'REM', 0, 3, true);
    if (literalRemark && !cassette)
      return null;
    var encoded = mutableListOf([encodeLine$bcd(number % 100 | 0), encodeLine$bcd(number / 100 | 0)]);
    var quoted = false;
    var data = false;
    var tmp_0;
    if (literalRemark) {
      // Inline function 'kotlin.collections.plusAssign' call
      encoded.i(-81);
      tmp_0 = first + 3 | 0;
    } else {
      tmp_0 = 0;
    }
    var offset = tmp_0;
    $l$loop: while (offset < body.length) {
      var char = charCodeAt(body, offset);
      var statementSeparator = char === _Char___init__impl__6a9atx(58) && !quoted && !literalRemark;
      if (statementSeparator)
        data = false;
      var inLiteral = quoted || literalRemark || data;
      if (!inLiteral && (char === _Char___init__impl__6a9atx(32) || char === _Char___init__impl__6a9atx(9))) {
        offset = offset + 1 | 0;
        continue $l$loop;
      }
      var tmp_1;
      if (!inLiteral && model == null) {
        var tmp0 = $this.tl_1;
        var tmp$ret$3;
        $l$block_1: {
          // Inline function 'kotlin.collections.any' call
          var tmp_2;
          if (isInterface(tmp0, Collection)) {
            tmp_2 = tmp0.q();
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            tmp$ret$3 = false;
            break $l$block_1;
          }
          var _iterator__ex2g4s = tmp0.j();
          while (_iterator__ex2g4s.k()) {
            var element = _iterator__ex2g4s.l();
            if (startsWith_1(body, element, offset)) {
              tmp$ret$3 = true;
              break $l$block_1;
            }
          }
          tmp$ret$3 = false;
        }
        tmp_1 = tmp$ret$3;
      } else {
        tmp_1 = false;
      }
      if (tmp_1)
        return null;
      var tmp1_elvis_lhs = PbTextCodec_instance.uf(body, offset);
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        var tmp_4;
        if (cassette && char === _Char___init__impl__6a9atx(92)) {
          var tmp0_0 = get_entries_0();
          var tmp$ret$5;
          $l$block_2: {
            // Inline function 'kotlin.collections.firstOrNull' call
            var _iterator__ex2g4s_0 = tmp0_0.j();
            while (_iterator__ex2g4s_0.k()) {
              var element_0 = _iterator__ex2g4s_0.l();
              if (regionMatches(body, offset, element_0.re_1, 0, element_0.re_1.length, true)) {
                tmp$ret$5 = element_0;
                break $l$block_2;
              }
            }
            tmp$ret$5 = null;
          }
          var tmp2_safe_receiver = tmp$ret$5;
          var tmp_5;
          if (tmp2_safe_receiver == null) {
            tmp_5 = null;
          } else {
            // Inline function 'kotlin.let' call
            tmp_5 = new Escape(new Special(tmp2_safe_receiver), tmp2_safe_receiver.re_1.length);
          }
          tmp_4 = tmp_5;
        } else {
          tmp_4 = null;
        }
        tmp_3 = tmp_4;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      var escape = tmp_3;
      var tmp_6;
      if (inLiteral) {
        tmp_6 = null;
      } else {
        var tmp0_1 = $this.zl_1;
        var tmp$ret$9;
        $l$block_3: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_1 = tmp0_1.j();
          while (_iterator__ex2g4s_1.k()) {
            var element_1 = _iterator__ex2g4s_1.l();
            if (startsWith_1(body, element_1, offset)) {
              tmp$ret$9 = element_1;
              break $l$block_3;
            }
          }
          tmp$ret$9 = null;
        }
        tmp_6 = tmp$ret$9;
      }
      var comparison = tmp_6;
      var keyword = inLiteral ? null : matchKeyword($this, table, body, offset, cassette);
      if ((keyword == null ? null : keyword.bm_1) === 175)
        return null;
      var tmp_7;
      if (!(escape == null)) {
        tmp_7 = Pb100CharacterOrder_getInstance().xk(escape.vf_1);
      } else if (!(comparison == null)) {
        switch (comparison) {
          case '>=':
            tmp_7 = 11;
            break;
          case '<=':
            tmp_7 = 13;
            break;
          default:
            tmp_7 = 15;
            break;
        }
      } else if (!(keyword == null)) {
        tmp_7 = keyword.bm_1;
      } else if (statementSeparator) {
        tmp_7 = 254;
      } else if (cassette && (!(char === _Char___init__impl__6a9atx(92)) || inLiteral)) {
        tmp_7 = $this.dm(char);
      } else if (!cassette) {
        tmp_7 = Pb100CharacterOrder_getInstance().wk(char);
      } else {
        tmp_7 = null;
      }
      var tmp5_elvis_lhs = tmp_7;
      var tmp_8;
      if (tmp5_elvis_lhs == null) {
        return null;
      } else {
        tmp_8 = tmp5_elvis_lhs;
      }
      var code = tmp_8;
      if (!literalRemark && char === _Char___init__impl__6a9atx(34))
        quoted = !quoted;
      var tmp_9 = offset;
      var tmp7_elvis_lhs = escape == null ? null : escape.wf_1;
      var tmp_10;
      if (tmp7_elvis_lhs == null) {
        tmp_10 = comparison == null ? null : comparison.length;
      } else {
        tmp_10 = tmp7_elvis_lhs;
      }
      var tmp9_elvis_lhs = tmp_10;
      var tmp_11;
      if (tmp9_elvis_lhs == null) {
        tmp_11 = keyword == null ? null : keyword.cm_1;
      } else {
        tmp_11 = tmp9_elvis_lhs;
      }
      var tmp11_elvis_lhs = tmp_11;
      offset = tmp_9 + (tmp11_elvis_lhs == null ? 1 : tmp11_elvis_lhs) | 0;
      if ((keyword == null ? null : keyword.bm_1) === 174) {
        data = true;
        $l$loop_0: while (true) {
          var tmp_12;
          var tmp_13 = getOrNull(body, offset);
          if (equals(tmp_13 == null ? null : new Char(tmp_13), new Char(_Char___init__impl__6a9atx(32)))) {
            tmp_12 = true;
          } else {
            var tmp_14 = getOrNull(body, offset);
            tmp_12 = equals(tmp_14 == null ? null : new Char(tmp_14), new Char(_Char___init__impl__6a9atx(9)));
          }
          if (!tmp_12) {
            break $l$loop_0;
          }
          offset = offset + 1 | 0;
        }
      }
      // Inline function 'kotlin.collections.plusAssign' call
      var element_2 = toByte(code);
      encoded.i(element_2);
    }
    if (quoted)
      return null;
    return toByteArray(plus(encoded, -1));
  }
  function MatchedKeyword(code, length) {
    this.bm_1 = code;
    this.cm_1 = length;
  }
  protoOf(MatchedKeyword).toString = function () {
    return 'MatchedKeyword(code=' + this.bm_1 + ', length=' + this.cm_1 + ')';
  };
  protoOf(MatchedKeyword).hashCode = function () {
    var result = this.bm_1;
    result = imul(result, 31) + this.cm_1 | 0;
    return result;
  };
  protoOf(MatchedKeyword).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MatchedKeyword))
      return false;
    if (!(this.bm_1 === other.bm_1))
      return false;
    if (!(this.cm_1 === other.cm_1))
      return false;
    return true;
  };
  function matchKeyword($this, table, body, offset, cassette) {
    var _iterator__ex2g4s = table.el_1.j();
    while (_iterator__ex2g4s.k()) {
      var keyword = _iterator__ex2g4s.l();
      if (regionMatches(body, offset, keyword, 0, keyword.length, cassette)) {
        return new MatchedKeyword(getValue(table.dl_1, keyword), keyword.length);
      }
      if (cassette && endsWith(keyword, _Char___init__impl__6a9atx(40)) && regionMatches(body, offset, keyword, 0, keyword.length - 1 | 0, true)) {
        var end = (offset + keyword.length | 0) - 1 | 0;
        $l$loop: while (true) {
          var tmp;
          var tmp_0 = getOrNull(body, end);
          if (equals(tmp_0 == null ? null : new Char(tmp_0), new Char(_Char___init__impl__6a9atx(32)))) {
            tmp = true;
          } else {
            var tmp_1 = getOrNull(body, end);
            tmp = equals(tmp_1 == null ? null : new Char(tmp_1), new Char(_Char___init__impl__6a9atx(9)));
          }
          if (!tmp) {
            break $l$loop;
          }
          end = end + 1 | 0;
        }
        var tmp_2 = getOrNull(body, end);
        if (equals(tmp_2 == null ? null : new Char(tmp_2), new Char(_Char___init__impl__6a9atx(40))))
          return new MatchedKeyword(getValue(table.dl_1, keyword), (end - offset | 0) + 1 | 0);
      }
    }
    return null;
  }
  function encodeForCapacity($this, number, body, mode) {
    return mode.equals(BasicMode_V2_getInstance()) || ProgramRemark_instance.jd(body) ? $this.fm(number, body, PbCassetteModel_PB110_getInstance()) : $this.em(number, body);
  }
  function sam$kotlin_Comparator$0_1(function_0) {
    this.gm_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_1).q9 = function (a, b) {
    return this.gm_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).compare = function (a, b) {
    return this.q9(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_1).y1 = function () {
    return this.gm_1;
  };
  protoOf(sam$kotlin_Comparator$0_1).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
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
    return hashCode(this.y1());
  };
  function ProgramCapacity$sourceKeywords$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.length;
    var tmp$ret$2 = a.length;
    return compareValues(tmp, tmp$ret$2);
  }
  function encodeLine$bcd(part) {
    return toByte((part / 10 | 0) << 4 | (part % 10 | 0));
  }
  function ProgramCapacity() {
    ProgramCapacity_instance = this;
    this.gl_1 = 544;
    this.hl_1 = 1568;
    this.il_1 = mapOf([to('SIN', 128), to('COS', 129), to('TAN', 130), to('ASN', 131), to('ACS', 132), to('ATN', 133), to('LOG', 134), to('LN', 135), to('EXP', 136), to('SQR', 137), to('INT', 138), to('FRAC', 139), to('ABS', 140), to('SGN', 141), to('RND', 142), to('RAN#', 143), to('LEN(', 144), to('VAL(', 145), to('MID(', 146), to('KEY', 147), to('CSR', 148), to('TO', 149), to('STEP', 150), to('THEN', 151), to('FOR', 160), to('NEXT', 161), to('GOTO', 162), to('GOSUB', 163), to('RETURN', 164), to('IF', 165), to('PRINT', 166), to('INPUT', 167), to('MODE', 168), to('STOP', 169), to('END', 170), to('VAC', 176), to('SET', 177), to('PUT', 178), to('GET', 179), to('DEFM', 192), to('SAVE', 193), to('LOAD', 194), to('VAR', 195), to('LIST', 196), to('RUN', 197), to('CLEAR', 198)]);
    this.jl_1 = new TokenTable(this.il_1);
    this.kl_1 = new TokenTable(plus_0(minus(this.il_1, 'VAR'), to('VER', 195)));
    this.ll_1 = mapOf([to('STR$(', 154), to('MID$(', 156), to('ALL', 157), to('BEEP', 158), to('LET', 159), to('ON', 171), to('READ', 172), to('RESTORE', 173), to('DATA', 174), to('REM', 175), to('PASS', 199), to('SRAM', 200), to('LRAM', 201), to('WRITE#', 202), to('DIM', 208), to('ERASE', 209)]);
    this.ml_1 = new TokenTable(plus_1(plus_1(minus_0(this.il_1, setOf(['RND', 'VAR', 'CLEAR'])), this.ll_1), mapOf([to('RND(', 142), to('CLEAR', 180), to('VERIFY', 195), to('NEW', 198)])));
    this.nl_1 = new TokenTable(plus_1(minus(this.ml_1.dl_1, 'RND('), this.kl_1.dl_1));
    this.ol_1 = 174;
    this.pl_1 = 175;
    var tmp = this;
    // Inline function 'kotlin.collections.associateBy' call
    var this_0 = get_entries_0();
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(this_0, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = this_0.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var tmp$ret$2 = Pb100CharacterOrder_getInstance().xk(new Special(element));
      destination.s3(tmp$ret$2, element);
    }
    tmp.ql_1 = destination;
    var tmp_0 = this;
    // Inline function 'kotlin.collections.map' call
    var this_1 = numberRangeToNumber(32, 126);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var inductionVariable = this_1.u8_1;
    var last = this_1.v8_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p0 = item;
        var tmp$ret$5 = new Char(numberToChar(p0));
        destination_0.i(tmp$ret$5);
      }
       while (!(item === last));
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_1 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = destination_0.j();
    while (_iterator__ex2g4s_0.k()) {
      var element_0 = _iterator__ex2g4s_0.l();
      var char = element_0.u_1;
      var tmp0_safe_receiver = Pb100CharacterOrder_getInstance().wk(char);
      var tmp_1;
      if (tmp0_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = to(tmp0_safe_receiver, new Char(char));
      }
      var tmp0_safe_receiver_0 = tmp_1;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_1.i(tmp0_safe_receiver_0);
      }
    }
    tmp_0.rl_1 = toMap(destination_1);
    this.sl_1 = mapOf([to(new Char(_Char___init__impl__6a9atx(215)), 3), to(new Char(_Char___init__impl__6a9atx(247)), 4), to(new Char(_Char___init__impl__6a9atx(8593)), 5), to(new Char(_Char___init__impl__6a9atx(960)), 27), to(new Char(_Char___init__impl__6a9atx(8805)), 11), to(new Char(_Char___init__impl__6a9atx(8804)), 13), to(new Char(_Char___init__impl__6a9atx(8800)), 15)]);
    this.tl_1 = listOf_0(['MID$', 'STR$', 'KEY$', 'PI']);
    this.ul_1 = listOf_0(['SAVE#', 'LOAD#', 'READ#', 'LIST#', 'NEW#', 'RESTORE#']);
    var tmp_2 = this;
    // Inline function 'kotlin.collections.map' call
    var this_2 = plus_2(this.jl_1.el_1, this.ml_1.el_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_1 = this_2.j();
    while (_iterator__ex2g4s_1.k()) {
      var item_0 = _iterator__ex2g4s_1.l();
      var tmp$ret$17 = removeSuffix(item_0, '(');
      destination_2.i(tmp$ret$17);
    }
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_3 = distinct(plus_2(plus_2(destination_2, this.tl_1), this.ul_1));
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp_3 = ProgramCapacity$sourceKeywords$lambda;
    var tmp$ret$19 = new sam$kotlin_Comparator$0_1(tmp_3);
    tmp_2.vl_1 = sortedWith(this_3, tmp$ret$19);
    this.wl_1 = setOf(['TO', 'STEP', 'THEN']);
    this.xl_1 = setOf(['PRINT', 'CSR', 'IF', 'GOTO', 'GOSUB', 'THEN', 'TO', 'STEP', 'MODE', 'DEFM']);
    this.yl_1 = setOf(['KEY', 'KEY$', 'RAN#', 'PI', 'RETURN', 'STOP', 'END', 'VAC']);
    this.zl_1 = listOf_0(['>=', '<=', '<>', '!=']);
    this.am_1 = Regex_init_$Create$('^[ \\t]*([0-9]+)[ \\t]*(.*)$');
  }
  protoOf(ProgramCapacity).hm = function (compact) {
    return ProgramRemark_instance.jd(compact) ? compact : formatStatements(this, compact);
  };
  protoOf(ProgramCapacity).em = function (number, body) {
    return encodeLine(this, number, body, null);
  };
  protoOf(ProgramCapacity).fm = function (number, body, model) {
    return encodeLine(this, number, body, model);
  };
  protoOf(ProgramCapacity).im = function (code) {
    var tmp;
    if (code === 113) {
      tmp = '\\\\';
    } else {
      var tmp1_safe_receiver = this.ql_1.l1(code);
      var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.re_1;
      var tmp_0;
      if (tmp2_elvis_lhs == null) {
        var tmp_1 = this.rl_1.l1(code);
        var tmp3_safe_receiver = tmp_1 == null ? null : tmp_1.u_1;
        var tmp_2;
        var tmp_3 = tmp3_safe_receiver;
        if ((tmp_3 == null ? null : new Char(tmp_3)) == null) {
          tmp_2 = null;
        } else {
          tmp_2 = toString_1(tmp3_safe_receiver);
        }
        tmp_0 = tmp_2;
      } else {
        tmp_0 = tmp2_elvis_lhs;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(ProgramCapacity).dm = function (char) {
    var tmp0_elvis_lhs = this.sl_1.l1(new Char(char));
    return tmp0_elvis_lhs == null ? Pb100CharacterOrder_getInstance().wk(char) : tmp0_elvis_lhs;
  };
  protoOf(ProgramCapacity).jm = function (bytes, model) {
    var table = cassetteTokens(this, model);
    var tmp;
    if (model.equals(PbCassetteModel_PB110_getInstance())) {
      var tmp0_safe_receiver = firstOrNull(bytes);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver;
      tmp = (tmp1_safe_receiver == null ? null : tmp1_safe_receiver & 255) === 175;
    } else {
      tmp = false;
    }
    if (tmp) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$();
      this_0.i6('REM');
      var inductionVariable = 1;
      var last = bytes.length;
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_elvis_lhs = ProgramCapacity_getInstance().im(bytes[index] & 255);
          var tmp_0;
          if (tmp0_elvis_lhs == null) {
            return null;
          } else {
            tmp_0 = tmp0_elvis_lhs;
          }
          this_0.i6(tmp_0);
        }
         while (inductionVariable < last);
      return this_0.toString();
    }
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_1 = StringBuilder_init_$Create$();
    var quoted = false;
    var data = false;
    var inductionVariable_0 = 0;
    var last_0 = bytes.length;
    while (inductionVariable_0 < last_0) {
      var byte = bytes[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var code = byte & 255;
      if (!quoted) {
        if (code === 175 && !data)
          return null;
        if (code === 174 && model.equals(PbCassetteModel_PB110_getInstance()))
          data = true;
        if (code === 254)
          data = false;
      }
      var token = !quoted ? table.fl_1.l1(code) : null;
      var tmp1_elvis_lhs = token == null ? !quoted && code === 254 ? ':' : ProgramCapacity_getInstance().im(code) : token;
      var tmp_1;
      if (tmp1_elvis_lhs == null) {
        return null;
      } else {
        tmp_1 = tmp1_elvis_lhs;
      }
      this_1.i6(tmp_1);
      if (code === 7)
        quoted = !quoted;
    }
    if (quoted)
      return null;
    var compact = this_1.toString();
    return this.hm(compact);
  };
  protoOf(ProgramCapacity).km = function (number, body, mode) {
    var tmp0_safe_receiver = encodeForCapacity(this, number, body, mode);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.length;
    return tmp1_elvis_lhs == null ? 3 + PbTextCodec_instance.yk(body).a() | 0 : tmp1_elvis_lhs;
  };
  var ProgramCapacity_instance;
  function ProgramCapacity_getInstance() {
    if (ProgramCapacity_instance == null)
      new ProgramCapacity();
    return ProgramCapacity_instance;
  }
  function PbCassetteModel_PB100_getInstance() {
    static_init_5();
    return PbCassetteModel_PB100_instance;
  }
  function PbCassetteModel_PB110_getInstance() {
    static_init_5();
    return PbCassetteModel_PB110_instance;
  }
  function ProgramRemark() {
    this.cd_1 = 'REM';
  }
  protoOf(ProgramRemark).jd = function (body) {
    return startsWith(body, 'REM', true);
  };
  protoOf(ProgramRemark).dd = function (body) {
    var quoted = false;
    var data = false;
    var inductionVariable = 0;
    var last = body.length;
    $l$loop_1: while (inductionVariable < last) {
      var index = inductionVariable;
      var char = charCodeAt(body, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (char === _Char___init__impl__6a9atx(34))
        quoted = !quoted;
      if (quoted)
        continue $l$loop_1;
      if (char === _Char___init__impl__6a9atx(58))
        data = false;
      if (data)
        continue $l$loop_1;
      var boundary = index === 0 || isWhitespace(charCodeAt(body, index - 1 | 0)) || contains(':;', charCodeAt(body, index - 1 | 0)) || regionMatches(body, index - 4 | 0, 'THEN', 0, 4, true);
      if (!boundary)
        continue $l$loop_1;
      if (startsWith_1(body, 'DATA', index))
        data = true;
      if (regionMatches(body, index, 'REM', 0, 3, true))
        return index;
    }
    return -1;
  };
  var ProgramRemark_instance;
  function ProgramRemark_getInstance() {
    return ProgramRemark_instance;
  }
  function SourceDocument$lineSpans$slambda(this$0, resultContinuation) {
    this.tm_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SourceDocument$lineSpans$slambda).ym = function ($this$sequence, $completion) {
    var tmp = this.zm($this$sequence, $completion);
    tmp.w6_1 = Unit_instance;
    tmp.x6_1 = null;
    return tmp.c7();
  };
  protoOf(SourceDocument$lineSpans$slambda).t7 = function (p1, $completion) {
    return this.ym(p1 instanceof SequenceScope ? p1 : THROW_CCE(), $completion);
  };
  protoOf(SourceDocument$lineSpans$slambda).c7 = function () {
    var suspendResult = this.w6_1;
    $sm: do
      try {
        var tmp = this.u6_1;
        switch (tmp) {
          case 0:
            this.v6_1 = 5;
            this.vm_1 = 0;
            this.xm_1 = lineSequence(this.tm_1.gd_1).j();
            this.u6_1 = 1;
            continue $sm;
          case 1:
            if (!this.xm_1.k()) {
              this.u6_1 = 4;
              continue $sm;
            }

            var line = this.xm_1.l();
            this.wm_1 = this.vm_1 + line.length | 0;
            this.u6_1 = 2;
            suspendResult = this.um_1.pa(this.tm_1.hd(this.vm_1, this.wm_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            if (this.wm_1 === this.tm_1.gd_1.length) {
              this.u6_1 = 4;
              continue $sm;
            } else {
              this.u6_1 = 3;
              continue $sm;
            }

          case 3:
            var tmp_0 = this;
            var tmp_1;
            var tmp_2;
            if (charCodeAt(this.tm_1.gd_1, this.wm_1) === _Char___init__impl__6a9atx(13)) {
              var tmp_3 = getOrNull(this.tm_1.gd_1, this.wm_1 + 1 | 0);
              tmp_2 = equals(tmp_3 == null ? null : new Char(tmp_3), new Char(_Char___init__impl__6a9atx(10)));
            } else {
              tmp_2 = false;
            }

            if (tmp_2) {
              tmp_1 = 2;
            } else {
              tmp_1 = 1;
            }

            tmp_0.vm_1 = this.wm_1 + tmp_1 | 0;
            this.u6_1 = 1;
            continue $sm;
          case 4:
            return Unit_instance;
          case 5:
            throw this.x6_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.v6_1 === 5) {
          throw e;
        } else {
          this.u6_1 = this.v6_1;
          this.x6_1 = e;
        }
      }
     while (true);
  };
  protoOf(SourceDocument$lineSpans$slambda).zm = function ($this$sequence, completion) {
    var i = new SourceDocument$lineSpans$slambda(this.tm_1, completion);
    i.um_1 = $this$sequence;
    return i;
  };
  function SourceDocument$lineSpans$slambda_0(this$0, resultContinuation) {
    var i = new SourceDocument$lineSpans$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$sequence, $completion) {
      return i.ym($this$sequence, $completion);
    }, 1);
  }
  function SourceDocument(id, revision, text) {
    this.ed_1 = id;
    this.fd_1 = revision;
    this.gd_1 = text;
  }
  protoOf(SourceDocument).hd = function (start, endExclusive) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(endExclusive <= this.gd_1.length)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    return new SourceSpan(this.ed_1, this.fd_1, start, endExclusive);
  };
  protoOf(SourceDocument).jf = function () {
    return sequence(SourceDocument$lineSpans$slambda_0(this, null));
  };
  protoOf(SourceDocument).id = function (span) {
    // Inline function 'kotlin.require' call
    if (!(span.kd_1 === this.ed_1 && equals(span.ld_1, this.fd_1))) {
      var message = 'Source revision does not match';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(span.nd_1 <= this.gd_1.length)) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message_0));
    }
    return substring(this.gd_1, span.md_1, span.nd_1);
  };
  protoOf(SourceDocument).toString = function () {
    return 'SourceDocument(id=' + SourceId__toString_impl_6k6wsr(this.ed_1) + ', revision=' + SourceRevision__toString_impl_wubshh(this.fd_1) + ', text=' + this.gd_1 + ')';
  };
  protoOf(SourceDocument).hashCode = function () {
    var result = SourceId__hashCode_impl_f6z004(this.ed_1);
    result = imul(result, 31) + SourceRevision__hashCode_impl_gfmcos(this.fd_1) | 0;
    result = imul(result, 31) + getStringHashCode(this.gd_1) | 0;
    return result;
  };
  protoOf(SourceDocument).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SourceDocument))
      return false;
    if (!(this.ed_1 === other.ed_1))
      return false;
    if (!equals(this.fd_1, other.fd_1))
      return false;
    if (!(this.gd_1 === other.gd_1))
      return false;
    return true;
  };
  function _SourceId___init__impl__px94yd(value) {
    // Inline function 'kotlin.text.isNotBlank' call
    var this_0 = _SourceId___get_value__impl__a7trwh(value);
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(this_0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    return value;
  }
  function _SourceId___get_value__impl__a7trwh($this) {
    return $this;
  }
  function SourceId__toString_impl_6k6wsr($this) {
    return 'SourceId(value=' + $this + ')';
  }
  function SourceId__hashCode_impl_f6z004($this) {
    return getStringHashCode($this);
  }
  function _SourceRevision___init__impl__fpb8b9(value) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(compare(_SourceRevision___get_value__impl__w3jnjz(value), new Long(0, 0)) >= 0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    return value;
  }
  function _SourceRevision___get_value__impl__w3jnjz($this) {
    return $this;
  }
  function SourceRevision__toString_impl_wubshh($this) {
    return 'SourceRevision(value=' + $this.toString() + ')';
  }
  function SourceRevision__hashCode_impl_gfmcos($this) {
    return $this.hashCode();
  }
  function Diagnostic(code, message, kind, span) {
    span = span === VOID ? null : span;
    this.qf_1 = code;
    this.rf_1 = message;
    this.sf_1 = kind;
    this.tf_1 = span;
  }
  protoOf(Diagnostic).toString = function () {
    return 'Diagnostic(code=' + this.qf_1 + ', message=' + this.rf_1 + ', kind=' + this.sf_1.toString() + ', span=' + toString(this.tf_1) + ')';
  };
  protoOf(Diagnostic).hashCode = function () {
    var result = getStringHashCode(this.qf_1);
    result = imul(result, 31) + getStringHashCode(this.rf_1) | 0;
    result = imul(result, 31) + this.sf_1.hashCode() | 0;
    result = imul(result, 31) + (this.tf_1 == null ? 0 : this.tf_1.hashCode()) | 0;
    return result;
  };
  protoOf(Diagnostic).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Diagnostic))
      return false;
    if (!(this.qf_1 === other.qf_1))
      return false;
    if (!(this.rf_1 === other.rf_1))
      return false;
    if (!this.sf_1.equals(other.sf_1))
      return false;
    if (!equals(this.tf_1, other.tf_1))
      return false;
    return true;
  };
  function SourceSpan(source, revision, start, endExclusive) {
    this.kd_1 = source;
    this.ld_1 = revision;
    this.md_1 = start;
    this.nd_1 = endExclusive;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.md_1 >= 0 && this.nd_1 >= this.md_1)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
  }
  protoOf(SourceSpan).toString = function () {
    return 'SourceSpan(source=' + SourceId__toString_impl_6k6wsr(this.kd_1) + ', revision=' + SourceRevision__toString_impl_wubshh(this.ld_1) + ', start=' + this.md_1 + ', endExclusive=' + this.nd_1 + ')';
  };
  protoOf(SourceSpan).hashCode = function () {
    var result = SourceId__hashCode_impl_f6z004(this.kd_1);
    result = imul(result, 31) + SourceRevision__hashCode_impl_gfmcos(this.ld_1) | 0;
    result = imul(result, 31) + this.md_1 | 0;
    result = imul(result, 31) + this.nd_1 | 0;
    return result;
  };
  protoOf(SourceSpan).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SourceSpan))
      return false;
    if (!(this.kd_1 === other.kd_1))
      return false;
    if (!equals(this.ld_1, other.ld_1))
      return false;
    if (!(this.md_1 === other.md_1))
      return false;
    if (!(this.nd_1 === other.nd_1))
      return false;
    return true;
  };
  var static_init_called_6;
  function static_init_6() {
    if (static_init_called_6)
      return Unit_instance;
    static_init_called_6 = true;
    DiagnosticKind_INPUT_instance = new DiagnosticKind('INPUT', 0);
    DiagnosticKind_SYNTAX_instance = new DiagnosticKind('SYNTAX', 1);
    DiagnosticKind_EXECUTION_instance = new DiagnosticKind('EXECUTION', 2);
    DiagnosticKind_INTERNAL_instance = new DiagnosticKind('INTERNAL', 3);
  }
  var DiagnosticKind_INPUT_instance;
  var DiagnosticKind_SYNTAX_instance;
  var DiagnosticKind_EXECUTION_instance;
  var DiagnosticKind_INTERNAL_instance;
  function DiagnosticKind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function InstructionLocation(index, span, page, lineNumber, ordinalInLine) {
    page = page === VOID ? null : page;
    lineNumber = lineNumber === VOID ? null : lineNumber;
    ordinalInLine = ordinalInLine === VOID ? 0 : ordinalInLine;
    this.xg_1 = index;
    this.yg_1 = span;
    this.zg_1 = page;
    this.ah_1 = lineNumber;
    this.bh_1 = ordinalInLine;
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.xg_1 >= 0 && this.bh_1 >= 0)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.zg_1 == null || this.zg_1 >= 0)) {
      var message_0 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message_0));
    }
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(this.ah_1 == null || this.ah_1 > 0)) {
      var message_1 = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message_1));
    }
  }
  protoOf(InstructionLocation).toString = function () {
    return 'InstructionLocation(index=' + this.xg_1 + ', span=' + this.yg_1.toString() + ', page=' + this.zg_1 + ', lineNumber=' + this.ah_1 + ', ordinalInLine=' + this.bh_1 + ')';
  };
  protoOf(InstructionLocation).hashCode = function () {
    var result = this.xg_1;
    result = imul(result, 31) + this.yg_1.hashCode() | 0;
    result = imul(result, 31) + (this.zg_1 == null ? 0 : this.zg_1) | 0;
    result = imul(result, 31) + (this.ah_1 == null ? 0 : this.ah_1) | 0;
    result = imul(result, 31) + this.bh_1 | 0;
    return result;
  };
  protoOf(InstructionLocation).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof InstructionLocation))
      return false;
    if (!(this.xg_1 === other.xg_1))
      return false;
    if (!this.yg_1.equals(other.yg_1))
      return false;
    if (!(this.zg_1 == other.zg_1))
      return false;
    if (!(this.ah_1 == other.ah_1))
      return false;
    if (!(this.bh_1 === other.bh_1))
      return false;
    return true;
  };
  function DiagnosticKind_SYNTAX_getInstance() {
    static_init_6();
    return DiagnosticKind_SYNTAX_instance;
  }
  function _StringVariableId___init__impl__izt71j(value) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(_StringVariableId___get_value__impl__t1g0ml(value) === '$' || Regex_init_$Create$('(?:[A-Z]|@[0-9]+)\\$').o8(_StringVariableId___get_value__impl__t1g0ml(value)))) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException_init_$Create$(toString_0(message));
    }
    return value;
  }
  function _StringVariableId___get_value__impl__t1g0ml($this) {
    return $this;
  }
  function StringVariableId__toString_impl_f4y8mx($this) {
    return 'StringVariableId(value=' + $this + ')';
  }
  function StringVariableId__hashCode_impl_6m7o5y($this) {
    return getStringHashCode($this);
  }
  function StringVariableId__equals_impl_km2ed6($this, other) {
    if (!(other instanceof StringVariableId))
      return false;
    if (!($this === other.an_1))
      return false;
    return true;
  }
  function StringVariableId(value) {
    this.an_1 = value;
  }
  protoOf(StringVariableId).toString = function () {
    return StringVariableId__toString_impl_f4y8mx(this.an_1);
  };
  protoOf(StringVariableId).hashCode = function () {
    return StringVariableId__hashCode_impl_6m7o5y(this.an_1);
  };
  protoOf(StringVariableId).equals = function (other) {
    return StringVariableId__equals_impl_km2ed6(this.an_1, other);
  };
  function Literal(value, span) {
    this.ne_1 = value;
    this.oe_1 = span;
  }
  protoOf(Literal).pf = function () {
    return this.oe_1;
  };
  protoOf(Literal).toString = function () {
    return 'Literal(value=' + toString_0(this.ne_1) + ', span=' + this.oe_1.toString() + ')';
  };
  protoOf(Literal).hashCode = function () {
    var result = hashCode(this.ne_1);
    result = imul(result, 31) + this.oe_1.hashCode() | 0;
    return result;
  };
  protoOf(Literal).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Literal))
      return false;
    if (!equals(this.ne_1, other.ne_1))
      return false;
    if (!this.oe_1.equals(other.oe_1))
      return false;
    return true;
  };
  function Key_0(span) {
    this.bn_1 = span;
  }
  protoOf(Key_0).pf = function () {
    return this.bn_1;
  };
  protoOf(Key_0).toString = function () {
    return 'Key(span=' + this.bn_1.toString() + ')';
  };
  protoOf(Key_0).hashCode = function () {
    return this.bn_1.hashCode();
  };
  protoOf(Key_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Key_0))
      return false;
    if (!this.bn_1.equals(other.bn_1))
      return false;
    return true;
  };
  function Str(argument, functionSpan, span, closingOmitted) {
    closingOmitted = closingOmitted === VOID ? false : closingOmitted;
    this.cn_1 = argument;
    this.dn_1 = functionSpan;
    this.en_1 = span;
    this.fn_1 = closingOmitted;
  }
  protoOf(Str).pf = function () {
    return this.en_1;
  };
  protoOf(Str).toString = function () {
    return 'Str(argument=' + toString_0(this.cn_1) + ', functionSpan=' + this.dn_1.toString() + ', span=' + this.en_1.toString() + ', closingOmitted=' + this.fn_1 + ')';
  };
  protoOf(Str).hashCode = function () {
    var result = hashCode(this.cn_1);
    result = imul(result, 31) + this.dn_1.hashCode() | 0;
    result = imul(result, 31) + this.en_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.fn_1) | 0;
    return result;
  };
  protoOf(Str).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Str))
      return false;
    if (!equals(this.cn_1, other.cn_1))
      return false;
    if (!this.dn_1.equals(other.dn_1))
      return false;
    if (!this.en_1.equals(other.en_1))
      return false;
    if (!(this.fn_1 === other.fn_1))
      return false;
    return true;
  };
  function Mid(start, length, functionSpan, span, closingOmitted) {
    closingOmitted = closingOmitted === VOID ? false : closingOmitted;
    this.gn_1 = start;
    this.hn_1 = length;
    this.in_1 = functionSpan;
    this.jn_1 = span;
    this.kn_1 = closingOmitted;
  }
  protoOf(Mid).pf = function () {
    return this.jn_1;
  };
  protoOf(Mid).toString = function () {
    return 'Mid(start=' + toString_0(this.gn_1) + ', length=' + toString(this.hn_1) + ', functionSpan=' + this.in_1.toString() + ', span=' + this.jn_1.toString() + ', closingOmitted=' + this.kn_1 + ')';
  };
  protoOf(Mid).hashCode = function () {
    var result = hashCode(this.gn_1);
    result = imul(result, 31) + (this.hn_1 == null ? 0 : hashCode(this.hn_1)) | 0;
    result = imul(result, 31) + this.in_1.hashCode() | 0;
    result = imul(result, 31) + this.jn_1.hashCode() | 0;
    result = imul(result, 31) + getBooleanHashCode(this.kn_1) | 0;
    return result;
  };
  protoOf(Mid).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Mid))
      return false;
    if (!equals(this.gn_1, other.gn_1))
      return false;
    if (!equals(this.hn_1, other.hn_1))
      return false;
    if (!this.in_1.equals(other.in_1))
      return false;
    if (!this.jn_1.equals(other.jn_1))
      return false;
    if (!(this.kn_1 === other.kn_1))
      return false;
    return true;
  };
  function Variable_0(variable, span) {
    this.ln_1 = variable;
    this.mn_1 = span;
  }
  protoOf(Variable_0).pf = function () {
    return this.mn_1;
  };
  protoOf(Variable_0).toString = function () {
    return 'Variable(variable=' + StringVariableId__toString_impl_f4y8mx(this.ln_1) + ', span=' + this.mn_1.toString() + ')';
  };
  protoOf(Variable_0).hashCode = function () {
    var result = StringVariableId__hashCode_impl_6m7o5y(this.ln_1);
    result = imul(result, 31) + this.mn_1.hashCode() | 0;
    return result;
  };
  protoOf(Variable_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Variable_0))
      return false;
    if (!(this.ln_1 === other.ln_1))
      return false;
    if (!this.mn_1.equals(other.mn_1))
      return false;
    return true;
  };
  function IndexedVariable(base, offset, span) {
    this.nn_1 = base;
    this.on_1 = offset;
    this.pn_1 = span;
  }
  protoOf(IndexedVariable).pf = function () {
    return this.pn_1;
  };
  protoOf(IndexedVariable).toString = function () {
    return 'IndexedVariable(base=' + StringVariableId__toString_impl_f4y8mx(this.nn_1) + ', offset=' + toString_0(this.on_1) + ', span=' + this.pn_1.toString() + ')';
  };
  protoOf(IndexedVariable).hashCode = function () {
    var result = StringVariableId__hashCode_impl_6m7o5y(this.nn_1);
    result = imul(result, 31) + hashCode(this.on_1) | 0;
    result = imul(result, 31) + this.pn_1.hashCode() | 0;
    return result;
  };
  protoOf(IndexedVariable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof IndexedVariable))
      return false;
    if (!(this.nn_1 === other.nn_1))
      return false;
    if (!equals(this.on_1, other.on_1))
      return false;
    if (!this.pn_1.equals(other.pn_1))
      return false;
    return true;
  };
  function Concatenation(parts, span) {
    this.qn_1 = span;
    this.rn_1 = toList(parts);
  }
  protoOf(Concatenation).pf = function () {
    return this.qn_1;
  };
  function StringVariableSnapshot(values, extraVariables) {
    values = values === VOID ? emptyList() : values;
    extraVariables = extraVariables === VOID ? 0 : extraVariables;
    this.sn_1 = extraVariables;
    var tmp = this;
    // Inline function 'kotlin.collections.associate' call
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(values, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination = LinkedHashMap_init_$Create$(capacity);
    var _iterator__ex2g4s = values.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(new StringVariableId(element.un_1), element.vn_1);
      destination.s3(pair.fa_1, pair.ga_1);
    }
    tmp.tn_1 = destination;
  }
  function VariableTransferTarget(variable, offset) {
    this.wn_1 = variable;
    this.xn_1 = offset;
  }
  protoOf(VariableTransferTarget).toString = function () {
    return 'VariableTransferTarget(variable=' + VariableId__toString_impl_tc7ph2(this.wn_1) + ', offset=' + toString(this.xn_1) + ')';
  };
  protoOf(VariableTransferTarget).hashCode = function () {
    var result = VariableId__hashCode_impl_jxqfp7(this.wn_1);
    result = imul(result, 31) + (this.xn_1 == null ? 0 : hashCode(this.xn_1)) | 0;
    return result;
  };
  protoOf(VariableTransferTarget).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof VariableTransferTarget))
      return false;
    if (!(this.wn_1 === other.wn_1))
      return false;
    if (!equals(this.xn_1, other.xn_1))
      return false;
    return true;
  };
  //region block: init
  BasicCompiler_instance = new BasicCompiler();
  Companion_instance_0 = new Companion();
  Companion_instance_2 = new Companion_1();
  ClearDisplay_instance = new ClearDisplay();
  ClearVariables_instance = new ClearVariables();
  Return_instance = new Return();
  Remark_instance = new Remark();
  DirectOnly_instance = new DirectOnly();
  Stop_instance = new Stop();
  End_instance = new End();
  Normal_instance = new Normal();
  Companion_instance_3 = new Companion_2();
  PbTextCodec_instance = new PbTextCodec();
  ProgramRemark_instance = new ProgramRemark();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = _SourceId___init__impl__px94yd;
  _.$_$.b = _SourceRevision___init__impl__fpb8b9;
  _.$_$.c = BasicMode_V1_getInstance;
  _.$_$.d = BasicMode_V2_getInstance;
  _.$_$.e = PbCassetteModel_PB100_getInstance;
  _.$_$.f = PbCassetteModel_PB110_getInstance;
  _.$_$.g = BasicCompiler_instance;
  _.$_$.h = ProgramCapacity_getInstance;
  _.$_$.i = ProgramRemark_instance;
  _.$_$.j = SourceDocument;
  //endregion
  return _;
}));


