(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './pokecom-go-pb-pb-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./pokecom-go-pb-pb-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'pokecom-go-pb-pb-session'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'pokecom-go-pb-pb-session'.");
    }
    if (typeof globalThis['pokecom-go-pb-pb-core'] === 'undefined') {
      throw new Error("Error loading module 'pokecom-go-pb-pb-session'. Its dependency 'pokecom-go-pb-pb-core' was not found. Please, check whether 'pokecom-go-pb-pb-core' is loaded prior to 'pokecom-go-pb-pb-session'.");
    }
    globalThis['pokecom-go-pb-pb-session'] = factory(typeof globalThis['pokecom-go-pb-pb-session'] === 'undefined' ? {} : globalThis['pokecom-go-pb-pb-session'], globalThis['kotlin-kotlin-stdlib'], globalThis['pokecom-go-pb-pb-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_digihori_pb_pb_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var toString = kotlin_kotlin.$_$.w3;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.t;
  var Unit_instance = kotlin_kotlin.$_$.k;
  var isBlank = kotlin_kotlin.$_$.n4;
  var constructCallableReference = kotlin_kotlin.$_$.d3;
  var ProgramCapacity_getInstance = kotlin_org_digihori_pb_pb_core.$_$.h;
  var Regex_init_$Create$ = kotlin_kotlin.$_$.q;
  var countOneBits = kotlin_kotlin.$_$.w5;
  var protoOf = kotlin_kotlin.$_$.t3;
  var removePrefix = kotlin_kotlin.$_$.w4;
  var lineSequence = kotlin_kotlin.$_$.u4;
  var VOID = kotlin_kotlin.$_$.b;
  var joinToString = kotlin_kotlin.$_$.c4;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.m;
  var numberRangeToNumber = kotlin_kotlin.$_$.q3;
  var filter = kotlin_kotlin.$_$.b4;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.c;
  var substringBefore = kotlin_kotlin.$_$.f5;
  var toInt = kotlin_kotlin.$_$.k5;
  var substringAfter = kotlin_kotlin.$_$.d5;
  var copyOf = kotlin_kotlin.$_$.f1;
  var toByteArray = kotlin_kotlin.$_$.q2;
  var asList = kotlin_kotlin.$_$.z;
  var substringBeforeLast = kotlin_kotlin.$_$.e5;
  var take = kotlin_kotlin.$_$.i5;
  var charSequenceLength = kotlin_kotlin.$_$.c3;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.l;
  var charSequenceGet = kotlin_kotlin.$_$.b3;
  var toByte = kotlin_kotlin.$_$.u3;
  var checkIndexOverflow = kotlin_kotlin.$_$.b1;
  var arrayCopy = kotlin_kotlin.$_$.y;
  var listOf = kotlin_kotlin.$_$.x1;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.c1;
  var get_lastIndex = kotlin_kotlin.$_$.t1;
  var primitiveArrayConcat = kotlin_kotlin.$_$.a;
  var plus = kotlin_kotlin.$_$.i2;
  var first = kotlin_kotlin.$_$.o1;
  var toString_0 = kotlin_kotlin.$_$.l5;
  var take_0 = kotlin_kotlin.$_$.p2;
  var emptyList = kotlin_kotlin.$_$.k1;
  var joinToString_0 = kotlin_kotlin.$_$.s1;
  var drop = kotlin_kotlin.$_$.j1;
  var lastOrNull = kotlin_kotlin.$_$.u1;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.o;
  var copyOfRange = kotlin_kotlin.$_$.e1;
  var initMetadataForObject = kotlin_kotlin.$_$.n3;
  var getStringHashCode = kotlin_kotlin.$_$.i3;
  var hashCode = kotlin_kotlin.$_$.j3;
  var equals = kotlin_kotlin.$_$.e3;
  var initMetadataForClass = kotlin_kotlin.$_$.k3;
  var roundToInt = kotlin_kotlin.$_$.x3;
  var encodeToByteArray = kotlin_kotlin.$_$.h4;
  var last = kotlin_kotlin.$_$.w1;
  var firstOrNull = kotlin_kotlin.$_$.m1;
  var firstOrNull_0 = kotlin_kotlin.$_$.n1;
  var PbCassetteModel_PB100_getInstance = kotlin_org_digihori_pb_pb_core.$_$.e;
  var last_0 = kotlin_kotlin.$_$.v1;
  var listOf_0 = kotlin_kotlin.$_$.y1;
  var takeLast = kotlin_kotlin.$_$.o2;
  var get_indices = kotlin_kotlin.$_$.r1;
  var FunctionAdapter = kotlin_kotlin.$_$.y2;
  var isInterface = kotlin_kotlin.$_$.p3;
  var Comparator = kotlin_kotlin.$_$.q5;
  var compareValues = kotlin_kotlin.$_$.t2;
  var THROW_CCE = kotlin_kotlin.$_$.u5;
  var isCharSequence = kotlin_kotlin.$_$.o3;
  var trimStart = kotlin_kotlin.$_$.n5;
  var firstOrNull_1 = kotlin_kotlin.$_$.j4;
  var Char = kotlin_kotlin.$_$.p5;
  var trimEnd = kotlin_kotlin.$_$.m5;
  var toIntOrNull = kotlin_kotlin.$_$.j5;
  var ProgramRemark_instance = kotlin_org_digihori_pb_pb_core.$_$.i;
  var mapCapacity = kotlin_kotlin.$_$.z1;
  var LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.n;
  var sortedWith = kotlin_kotlin.$_$.m2;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.r;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(PbCassette, 'PbCassette');
  initMetadataForClass(CassetteProgram, 'CassetteProgram');
  initMetadataForObject(PbWav, 'PbWav');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(sam$kotlin_Comparator$0_0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForObject(ProgramBankFile, 'ProgramBankFile');
  //endregion
  function bcd($this, value) {
    var low = value & 15;
    var high = value >> 4;
    // Inline function 'kotlin.require' call
    if (!(low <= 9 && high <= 9)) {
      var message = 'Invalid BCD line number';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    return imul(high, 10) + low | 0;
  }
  function u8($this, $receiver) {
    return $receiver & 255;
  }
  function PbCassette$encode$lambda(it) {
    return PbCassette_getInstance().ao_1.t8(it, '$1 ');
  }
  function isNotBlank$ref() {
    return constructCallableReference(function (p0) {
      // Inline function 'kotlin.text.isNotBlank' call
      return !isBlank(p0);
    }, 1, 0, 0, 'isNotBlank');
  }
  function PbCassette$decode$lambda(it) {
    var tmp0_elvis_lhs = ProgramCapacity_getInstance().im(it);
    return tmp0_elvis_lhs == null ? '?' : tmp0_elvis_lhs;
  }
  function PbCassette() {
    PbCassette_instance = this;
    this.yn_1 = 8192;
    this.zn_1 = 64;
    this.ao_1 = Regex_init_$Create$('^([ \\t]*[0-9]+)[ \\t]*:');
  }
  protoOf(PbCassette).bo = function (value) {
    return value << 1 | (countOneBits(value) & 1) << 9 | 3072;
  };
  protoOf(PbCassette).co = function (word) {
    return word === this.bo(word >> 1 & 255);
  };
  protoOf(PbCassette).do = function (source, filename, wav, allBanks, model) {
    var tmp = ProgramBankFile_getInstance();
    var tmp_0 = lineSequence(removePrefix(source, '\uFEFF'));
    var banks = tmp.go(joinToString(tmp_0, '\n', VOID, VOID, VOID, VOID, PbCassette$encode$lambda));
    // Inline function 'kotlin.collections.mutableListOf' call
    var body = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    var chunks = ArrayList_init_$Create$();
    var blockStart = 0;
    var firstLine = null;
    var pages = allBanks ? numberRangeToNumber(0, 9) : numberRangeToNumber(0, 0);
    var inductionVariable = pages.u8_1;
    var last = pages.v8_1;
    if (inductionVariable <= last)
      do {
        var bank = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.text.orEmpty' call
        var tmp0_elvis_lhs = banks.l1(bank);
        var tmp$ret$2 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
        var tmp_1 = lineSequence(tmp$ret$2);
        var _iterator__ex2g4s = filter(tmp_1, isNotBlank$ref()).j();
        while (_iterator__ex2g4s.k()) {
          var line = _iterator__ex2g4s.l();
          var number = toInt(substringBefore(line, _Char___init__impl__6a9atx(32)));
          var tmp0_elvis_lhs_0 = ProgramCapacity_getInstance().fm(number, substringAfter(line, _Char___init__impl__6a9atx(32)), model);
          var tmp_2;
          if (tmp0_elvis_lhs_0 == null) {
            throw IllegalArgumentException_init_$Create$('P' + bank + ' ' + number + ': BASIC line cannot be encoded for ' + model.bl_1);
          } else {
            tmp_2 = tmp0_elvis_lhs_0;
          }
          var encoded = tmp_2;
          if (firstLine == null)
            firstLine = copyOf(encoded, 2);
          // Inline function 'kotlin.require' call
          if (!((body.m() + encoded.length | 0) <= 8192)) {
            var message = 'BASIC program is too large for transfer';
            throw IllegalArgumentException_init_$Create$(toString(message));
          }
          if (!allBanks && body.m() > blockStart && ((body.m() - blockStart | 0) + encoded.length | 0) > 64) {
            chunks.i(toByteArray(body.h1(blockStart, body.m())));
            blockStart = body.m();
          }
          // Inline function 'kotlin.collections.asList' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var tmp$ret$5 = asList(encoded);
          body.n(tmp$ret$5);
        }
        if (allBanks) {
          body.i(-32);
        }
      }
       while (!(bank === last));
    // Inline function 'kotlin.text.orEmpty' call
    var tmp$ret$8 = filename == null ? '' : filename;
    var stem = take(substringBeforeLast(tmp$ret$8, _Char___init__impl__6a9atx(46)), 8);
    // Inline function 'kotlin.text.map' call
    // Inline function 'kotlin.text.mapTo' call
    var destination = ArrayList_init_$Create$_0(charSequenceLength(stem));
    var inductionVariable_0 = 0;
    while (inductionVariable_0 < charSequenceLength(stem)) {
      var item = charSequenceGet(stem, inductionVariable_0);
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var tmp0_elvis_lhs_1 = ProgramCapacity_getInstance().dm(item);
      var tmp$ret$11 = tmp0_elvis_lhs_1 == null ? 117 : tmp0_elvis_lhs_1;
      destination.i(tmp$ret$11);
    }
    var name = destination;
    var header = new Int8Array(11);
    header[0] = toByte(allBanks && name.q() ? 255 : allBanks ? 240 + name.m() | 0 : 208 + name.m() | 0);
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = name.j();
    while (_iterator__ex2g4s_0.k()) {
      var item_0 = _iterator__ex2g4s_0.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      header[checkIndexOverflow(_unary__edvuaz) + 1 | 0] = toByte(item_0);
    }
    var tmp1_safe_receiver = firstLine;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = tmp1_safe_receiver.length;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_3 = tmp1_safe_receiver;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp_3, header, 9, 0, endIndex);
    }
    chunks.i(toByteArray(body.h1(blockStart, body.m())));
    var tmp_4 = listOf(header);
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(chunks, 10));
    var index_0 = 0;
    var _iterator__ex2g4s_1 = chunks.j();
    while (_iterator__ex2g4s_1.k()) {
      var item_1 = _iterator__ex2g4s_1.l();
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var last_0 = checkIndexOverflow(_unary__edvuaz_0) === get_lastIndex(chunks);
      // Inline function 'kotlin.byteArrayOf' call
      // Inline function 'kotlin.collections.plus' call
      var this_0 = new Int8Array([2]);
      var tmp0 = primitiveArrayConcat([this_0, item_1]);
      // Inline function 'kotlin.byteArrayOf' call
      // Inline function 'kotlin.collections.plus' call
      var elements = new Int8Array([toByte(last_0 ? 240 : 241)]);
      var tmp0_0 = primitiveArrayConcat([tmp0, elements]);
      var tmp_5;
      if (wav && last_0) {
        // Inline function 'kotlin.byteArrayOf' call
        tmp_5 = new Int8Array([0]);
      } else {
        // Inline function 'kotlin.byteArrayOf' call
        tmp_5 = new Int8Array([]);
      }
      // Inline function 'kotlin.collections.plus' call
      var elements_0 = tmp_5;
      var tmp$ret$21 = primitiveArrayConcat([tmp0_0, elements_0]);
      destination_0.i(tmp$ret$21);
    }
    return plus(tmp_4, destination_0);
  };
  protoOf(PbCassette).ho = function (segments, model) {
    // Inline function 'kotlin.require' call
    if (!(segments.m() >= 2)) {
      var message = 'No complete PB cassette header and data segments found';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var header = first(segments);
    // Inline function 'kotlin.require' call
    if (!(header.m() === 11)) {
      var message_0 = 'Expected an 11-byte PB cassette header, found ' + header.m();
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var kind = header.o(0) >> 4;
    // Inline function 'kotlin.require' call
    if (!(kind === 13 || kind === 15)) {
      var message_1 = 'Unsupported PB cassette file type: ' + toString_0(header.o(0), 16);
      throw IllegalArgumentException_init_$Create$(toString(message_1));
    }
    var lengthCode = header.o(0) & 15;
    var nameBytes = header.h1(1, 9);
    var tmp;
    if (lengthCode === 15) {
      tmp = emptyList();
    } else if (lengthCode <= 8) {
      tmp = take_0(nameBytes, lengthCode);
    } else {
      var tmp$ret$6;
      $l$block: {
        // Inline function 'kotlin.collections.dropLastWhile' call
        if (!nameBytes.q()) {
          var iterator = nameBytes.p(nameBytes.m());
          while (iterator.a3()) {
            if (!(iterator.c3() === 0)) {
              tmp$ret$6 = take_0(nameBytes, iterator.b3() + 1 | 0);
              break $l$block;
            }
          }
        }
        tmp$ret$6 = emptyList();
      }
      tmp = tmp$ret$6;
    }
    var tmp_0 = tmp;
    var name = joinToString_0(tmp_0, '', VOID, VOID, VOID, VOID, PbCassette$decode$lambda);
    var bodies = drop(segments, 1);
    // Inline function 'kotlin.require' call
    if (!(!(kind === 15) || bodies.m() === 1)) {
      var message_2 = 'SAVE A should have one data segment';
      throw IllegalArgumentException_init_$Create$(toString(message_2));
    }
    // Inline function 'kotlin.collections.mutableListOf' call
    var contents = ArrayList_init_$Create$();
    var iterator_0 = bodies.j();
    var index = 0;
    while (iterator_0.k()) {
      var index_0 = index;
      index = index + 1 | 0;
      var segment = iterator_0.l();
      var bytes = segment;
      var last = index_0 === get_lastIndex(bodies);
      var end = get_lastIndex(bytes) - (last && lastOrNull(bytes) === 0 ? 1 : 0) | 0;
      // Inline function 'kotlin.require' call
      if (!(end > 0 && bytes.o(0) === 2 && bytes.o(end) === (last ? 240 : 241))) {
        var message_3 = 'Invalid data segment ' + (index_0 + 1 | 0) + ' start or terminator';
        throw IllegalArgumentException_init_$Create$(toString(message_3));
      }
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = bytes.h1(1, end).j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        contents.i(toByte(element));
      }
    }
    var body = toByteArray(contents);
    // Inline function 'kotlin.collections.linkedMapOf' call
    var banks = LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    var lines = ArrayList_init_$Create$();
    var bank = 0;
    var index_1 = 0;
    var previousLine = 0;
    $l$loop: while (index_1 < body.length) {
      if (kind === 15 && u8(this, body[index_1]) === 224) {
        // Inline function 'kotlin.require' call
        if (!(bank < 10)) {
          var message_4 = 'Too many SAVE A banks';
          throw IllegalArgumentException_init_$Create$(toString(message_4));
        }
        var _unary__edvuaz = bank;
        bank = _unary__edvuaz + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var value = joinToString_0(lines, '\n');
        banks.s3(_unary__edvuaz, value);
        lines.k3();
        previousLine = 0;
        index_1 = index_1 + 1 | 0;
        continue $l$loop;
      }
      // Inline function 'kotlin.require' call
      if (!((index_1 + 2 | 0) < body.length && bank < 10)) {
        var message_5 = 'Truncated BASIC line';
        throw IllegalArgumentException_init_$Create$(toString(message_5));
      }
      var line = bcd(this, u8(this, body[index_1])) + imul(100, bcd(this, u8(this, body[index_1 + 1 | 0]))) | 0;
      var end_0 = index_1 + 2 | 0;
      while (end_0 < body.length && !(u8(this, body[end_0]) === 255)) {
        end_0 = end_0 + 1 | 0;
      }
      // Inline function 'kotlin.require' call
      if (!(line > previousLine && end_0 < body.length && end_0 > (index_1 + 2 | 0))) {
        var message_6 = 'Invalid BASIC line ' + line + ' in P' + bank;
        throw IllegalArgumentException_init_$Create$(toString(message_6));
      }
      var source = ProgramCapacity_getInstance().jm(copyOfRange(body, index_1 + 2 | 0, end_0), model);
      // Inline function 'kotlin.require' call
      if (!!(source == null)) {
        var message_7 = 'Unsupported BASIC byte for ' + model.bl_1 + ' in P' + bank + ' line ' + line;
        throw IllegalArgumentException_init_$Create$(toString(message_7));
      }
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = '' + line + ' ' + source;
      lines.i(element_0);
      previousLine = line;
      index_1 = end_0 + 1 | 0;
    }
    if (kind === 13) {
      // Inline function 'kotlin.collections.set' call
      var value_0 = joinToString_0(lines, '\n');
      banks.s3(0, value_0);
    } else {
      // Inline function 'kotlin.require' call
      if (!(bank === 10 && lines.q())) {
        var message_8 = 'Missing SAVE A bank terminators';
        throw IllegalArgumentException_init_$Create$(toString(message_8));
      }
    }
    return new CassetteProgram(kind === 13 ? 'SAVE' : 'SAVE A', name, banks);
  };
  var PbCassette_instance;
  function PbCassette_getInstance() {
    if (PbCassette_instance == null)
      new PbCassette();
    return PbCassette_instance;
  }
  function CassetteProgram(format, name, banks) {
    this.io_1 = format;
    this.jo_1 = name;
    this.ko_1 = banks;
  }
  protoOf(CassetteProgram).toString = function () {
    return 'CassetteProgram(format=' + this.io_1 + ', name=' + this.jo_1 + ', banks=' + toString(this.ko_1) + ')';
  };
  protoOf(CassetteProgram).hashCode = function () {
    var result = getStringHashCode(this.io_1);
    result = imul(result, 31) + getStringHashCode(this.jo_1) | 0;
    result = imul(result, 31) + hashCode(this.ko_1) | 0;
    return result;
  };
  protoOf(CassetteProgram).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CassetteProgram))
      return false;
    if (!(this.io_1 === other.io_1))
      return false;
    if (!(this.jo_1 === other.jo_1))
      return false;
    if (!equals(this.ko_1, other.ko_1))
      return false;
    return true;
  };
  function sineCells($this, cycles) {
    var tmp = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_0 = Array(2);
    while (tmp < 2) {
      var tmp_1 = tmp;
      var tmp_2 = 0;
      var tmp_3 = (148 - tmp_1 | 0) / 2 | 0;
      var tmp_4 = new Int8Array(tmp_3);
      while (tmp_2 < tmp_3) {
        var tmp_5 = tmp_2;
        var angle = 2 * 3.141592653589793 * cycles * (imul(2, tmp_5) + tmp_1 | 0) / 147;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(angle);
        tmp_4[tmp_5] = toByte(roundToInt(127.5 + 127.5 * tmp$ret$3));
        tmp_2 = tmp_2 + 1 | 0;
      }
      tmp_0[tmp_1] = tmp_4;
      tmp = tmp + 1 | 0;
    }
    return tmp_0;
  }
  function monoPcmBuffer($this, pcmLength, rate, bits) {
    var wave = new Int8Array(44 + pcmLength | 0);
    var frameBytes = bits / 8 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = encodeToByteArray('RIFF');
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = this_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, wave, 0, 0, endIndex);
    monoPcmBuffer$putInt(wave, 4, 36 + pcmLength | 0);
    // Inline function 'kotlin.collections.copyInto' call
    var this_1 = encodeToByteArray('WAVEfmt ');
    var endIndex_0 = this_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = this_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, wave, 8, 0, endIndex_0);
    monoPcmBuffer$putInt(wave, 16, 16);
    monoPcmBuffer$putInt(wave, 20, 1, 2);
    monoPcmBuffer$putInt(wave, 22, 1, 2);
    monoPcmBuffer$putInt(wave, 24, rate);
    monoPcmBuffer$putInt(wave, 28, imul(rate, frameBytes));
    monoPcmBuffer$putInt(wave, 32, frameBytes, 2);
    monoPcmBuffer$putInt(wave, 34, bits, 2);
    // Inline function 'kotlin.collections.copyInto' call
    var this_2 = encodeToByteArray('data');
    var endIndex_1 = this_2.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = this_2;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, wave, 36, 0, endIndex_1);
    monoPcmBuffer$putInt(wave, 40, pcmLength);
    return wave;
  }
  function u8_0($this, $receiver) {
    return $receiver & 255;
  }
  function encodeSegments$leader(pb100Put, header, put, index) {
    var tmp;
    if (pb100Put && index > 0) {
      tmp = 1380;
    } else {
      var tmp_0;
      if (pb100Put) {
        var tmp1_safe_receiver = header == null ? null : last(header);
        tmp_0 = (tmp1_safe_receiver == null ? null : u8_0(PbWav_getInstance(), tmp1_safe_receiver)) === 248;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = 1971;
      } else {
        if (pb100Put) {
          tmp = 2103;
        } else {
          if (put && index === 0) {
            tmp = 2145;
          } else {
            if (index === 0) {
              tmp = 2160;
            } else {
              tmp = 1761;
            }
          }
        }
      }
    }
    return tmp;
  }
  function encodeSegments$append(phase, wave, offset, cells) {
    var cell = cells[phase._v];
    phase._v = 1 - phase._v | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = offset._v;
    var endIndex = cell.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = cell;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, wave, destinationOffset, 0, endIndex);
    offset._v = offset._v + cell.length | 0;
  }
  function monoPcmBuffer$putInt(wave, at, value, size) {
    size = size === VOID ? 4 : size;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        wave[at + index | 0] = toByte(value >> imul(8, index));
      }
       while (inductionVariable < size);
  }
  function PbWav() {
    PbWav_instance = this;
    this.lo_1 = 22050;
    this.mo_1 = 300;
    this.no_1 = 147;
    this.oo_1 = 2160;
    this.po_1 = 1761;
    this.qo_1 = 1971;
    this.ro_1 = 1380;
    this.so_1 = 67108864;
    this.to_1 = 8000000;
    this.uo_1 = sineCells(this, 8);
    this.vo_1 = sineCells(this, 4);
  }
  protoOf(PbWav).wo = function (segments, model) {
    var header = firstOrNull(segments);
    var tmp1_safe_receiver = header == null ? null : firstOrNull_0(header);
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : u8_0(this, tmp1_safe_receiver);
    var put = (tmp2_safe_receiver == null ? null : tmp2_safe_receiver >> 4) === 14;
    var pb100Put = put && model.equals(PbCassetteModel_PB100_getInstance());
    var tmp;
    if (pb100Put && segments.m() === 2 && equals(takeLast(last_0(segments), 2), listOf_0([-16, 0]))) {
      tmp = listOf_0([first(segments), copyOf(last_0(segments), last_0(segments).length - 1 | 0)]);
    } else {
      tmp = segments;
    }
    var blocks = tmp;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var progression = get_indices(blocks);
    var inductionVariable = progression.u8_1;
    var last = progression.v8_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = sum;
        var it = element;
        sum = tmp_0 + (encodeSegments$leader(pb100Put, header, put, it) + imul(12, blocks.o(it).length) | 0) | 0;
      }
       while (!(element === last));
    var bits = sum;
    var pcmLength = (imul(bits, 147) + 1 | 0) / 2 | 0;
    var wave = monoPcmBuffer(this, pcmLength, 22050, 8);
    var offset = {_v: 44};
    var phase = {_v: 0};
    var iterator = blocks.j();
    var index = 0;
    while (iterator.k()) {
      var index_0 = index;
      index = index + 1 | 0;
      var segment = iterator.l();
      // Inline function 'kotlin.repeat' call
      var times = encodeSegments$leader(pb100Put, header, put, index_0);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < times)
        do {
          var index_1 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          encodeSegments$append(phase, wave, offset, PbWav_getInstance().uo_1);
        }
         while (inductionVariable_0 < times);
      var inductionVariable_1 = 0;
      var last_1 = segment.length;
      while (inductionVariable_1 < last_1) {
        var byte = segment[inductionVariable_1];
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var word = PbCassette_getInstance().bo(u8_0(this, byte));
        // Inline function 'kotlin.repeat' call
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < 12)
          do {
            var index_2 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            encodeSegments$append(phase, wave, offset, (word & 1 << index_2) === 0 ? PbWav_getInstance().vo_1 : PbWav_getInstance().uo_1);
          }
           while (inductionVariable_2 < 12);
      }
    }
    return wave;
  };
  var PbWav_instance;
  function PbWav_getInstance() {
    if (PbWav_instance == null)
      new PbWav();
    return PbWav_instance;
  }
  function invalid($this, index, message) {
    throw IllegalArgumentException_init_$Create$('' + (index + 1 | 0) + '\u884C\u76EE: ' + message);
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.xo_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).q9 = function (a, b) {
    return this.xo_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.q9(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).y1 = function () {
    return this.xo_1;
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
  function sam$kotlin_Comparator$0_0(function_0) {
    this.yo_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0_0).q9 = function (a, b) {
    return this.yo_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).compare = function (a, b) {
    return this.q9(a, b);
  };
  protoOf(sam$kotlin_Comparator$0_0).y1 = function () {
    return this.yo_1;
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
  function ProgramBankFile$decode$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.i1();
    var tmp$ret$2 = b.i1();
    return compareValues(tmp, tmp$ret$2);
  }
  function ProgramBankFile$decode$lambda_0(it) {
    return '' + it.i1() + ' ' + it.j1();
  }
  function ProgramBankFile$encode$lambda(a, b) {
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = a.i1();
    var tmp$ret$2 = b.i1();
    return compareValues(tmp, tmp$ret$2);
  }
  function ProgramBankFile() {
    ProgramBankFile_instance = this;
    this.eo_1 = Regex_init_$Create$('\\[P([0-9])\\]');
    this.fo_1 = Regex_init_$Create$('([0-9]+)[ \\t]*(.*)');
  }
  protoOf(ProgramBankFile).go = function (text) {
    // Inline function 'kotlin.collections.linkedMapOf' call
    var banks = LinkedHashMap_init_$Create$();
    var current = 0;
    // Inline function 'kotlin.sequences.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = lineSequence(removePrefix(text, '\uFEFF')).j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp0 = checkIndexOverflow(_unary__edvuaz);
      $l$block_1: {
        // Inline function 'kotlin.text.trimStart' call
        var line = toString(trimStart(isCharSequence(item) ? item : THROW_CCE()));
        if (isBlank(line)) {
          break $l$block_1;
        }
        var tmp0_subject = firstOrNull_1(line);
        var tmp;
        var tmp_0 = tmp0_subject;
        if (equals(tmp_0 == null ? null : new Char(tmp_0), new Char(_Char___init__impl__6a9atx(39)))) {
          tmp = true;
        } else {
          var tmp_1;
          var tmp_2 = tmp0_subject;
          if (equals(tmp_2 == null ? null : new Char(tmp_2), new Char(_Char___init__impl__6a9atx(34)))) {
            tmp_1 = true;
          } else {
            var tmp_3 = tmp0_subject;
            tmp_1 = equals(tmp_3 == null ? null : new Char(tmp_3), new Char(_Char___init__impl__6a9atx(35)));
          }
          tmp = tmp_1;
        }
        if (tmp) {
          break $l$block_1;
        }
        var tmp_4 = ProgramBankFile_getInstance().eo_1;
        // Inline function 'kotlin.text.trimEnd' call
        var tmp$ret$4 = toString(trimEnd(isCharSequence(line) ? line : THROW_CCE()));
        var heading = tmp_4.r8(tmp$ret$4);
        if (!(heading == null)) {
          var bank = toInt(heading.o9().o(1));
          if (banks.k1(bank)) {
            invalid(ProgramBankFile_getInstance(), tmp0, '\u30D0\u30F3\u30AF P' + bank + ' \u304C\u91CD\u8907\u3057\u3066\u3044\u307E\u3059\u3002');
          }
          // Inline function 'kotlin.collections.linkedMapOf' call
          // Inline function 'kotlin.collections.set' call
          var value = LinkedHashMap_init_$Create$();
          banks.s3(bank, value);
          current = bank;
          break $l$block_1;
        }
        var tmp1_elvis_lhs = ProgramBankFile_getInstance().fo_1.r8(line);
        var tmp_5;
        if (tmp1_elvis_lhs == null) {
          invalid(ProgramBankFile_getInstance(), tmp0, '\u30D0\u30F3\u30AF\u898B\u51FA\u3057\u307E\u305F\u306F\u884C\u756A\u53F7\u4ED8\u304D\u306E\u30BD\u30FC\u30B9\u304C\u5FC5\u8981\u3067\u3059\u3002');
        } else {
          tmp_5 = tmp1_elvis_lhs;
        }
        var match = tmp_5;
        var number = toIntOrNull(match.o9().o(1));
        var rawBody = match.o9().o(2);
        var tmp_6;
        if (ProgramRemark_instance.jd(rawBody)) {
          tmp_6 = rawBody;
        } else {
          // Inline function 'kotlin.text.trimEnd' call
          tmp_6 = toString(trimEnd(isCharSequence(rawBody) ? rawBody : THROW_CCE()));
        }
        var body = tmp_6;
        var tmp_7;
        var tmp_8;
        if (number == null) {
          tmp_8 = true;
        } else {
          tmp_8 = !(1 <= number ? number <= 9999 : false);
        }
        if (tmp_8) {
          tmp_7 = true;
        } else {
          tmp_7 = isBlank(body);
        }
        if (tmp_7) {
          invalid(ProgramBankFile_getInstance(), tmp0, '1\u301C9999\u306E\u884C\u756A\u53F7\u3068\u30D7\u30ED\u30B0\u30E9\u30E0\u306E\u672C\u6587\u304C\u5FC5\u8981\u3067\u3059\u3002');
        }
        // Inline function 'kotlin.collections.getOrPut' call
        var key = current;
        var value_0 = banks.l1(key);
        var tmp_9;
        if (value_0 == null) {
          // Inline function 'kotlin.collections.linkedMapOf' call
          var answer = LinkedHashMap_init_$Create$();
          banks.s3(key, answer);
          tmp_9 = answer;
        } else {
          tmp_9 = value_0;
        }
        var program = tmp_9;
        if (!(program.s3(number, body) == null)) {
          invalid(ProgramBankFile_getInstance(), tmp0, '\u884C\u756A\u53F7 ' + number + ' \u304C\u91CD\u8907\u3057\u3066\u3044\u307E\u3059\u3002');
        }
      }
    }
    if (banks.q())
      throw IllegalArgumentException_init_$Create$('\u30D7\u30ED\u30B0\u30E9\u30E0\u304C\u3042\u308A\u307E\u305B\u3093\u3002');
    // Inline function 'kotlin.collections.mapValues' call
    // Inline function 'kotlin.collections.mapValuesTo' call
    var destination = LinkedHashMap_init_$Create$_0(mapCapacity(banks.m()));
    // Inline function 'kotlin.collections.associateByTo' call
    var _iterator__ex2g4s_0 = banks.n1().j();
    while (_iterator__ex2g4s_0.k()) {
      var element = _iterator__ex2g4s_0.l();
      var tmp_10 = element.i1();
      // Inline function 'kotlin.collections.component2' call
      var lines = element.j1();
      // Inline function 'kotlin.collections.sortedBy' call
      var this_0 = lines.n1();
      // Inline function 'kotlin.comparisons.compareBy' call
      var tmp_11 = ProgramBankFile$decode$lambda;
      var tmp$ret$18 = new sam$kotlin_Comparator$0(tmp_11);
      var tmp_12 = sortedWith(this_0, tmp$ret$18);
      var tmp$ret$15 = joinToString_0(tmp_12, '\n', VOID, VOID, VOID, VOID, ProgramBankFile$decode$lambda_0);
      destination.s3(tmp_10, tmp$ret$15);
    }
    return destination;
  };
  protoOf(ProgramBankFile).zo = function (banks) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    // Inline function 'kotlin.collections.sortedBy' call
    var this_1 = banks.n1();
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp = ProgramBankFile$encode$lambda;
    var tmp$ret$4 = new sam$kotlin_Comparator$0_0(tmp);
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = sortedWith(this_1, tmp$ret$4).j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      // Inline function 'kotlin.collections.component1' call
      var bank = element.i1();
      // Inline function 'kotlin.collections.component2' call
      var source = element.j1();
      // Inline function 'kotlin.text.appendLine' call
      var value = '[P' + bank + ']';
      // Inline function 'kotlin.text.appendLine' call
      this_0.i6(value).j6(_Char___init__impl__6a9atx(10));
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(source) > 0) {
        // Inline function 'kotlin.text.appendLine' call
        // Inline function 'kotlin.text.appendLine' call
        this_0.i6(source).j6(_Char___init__impl__6a9atx(10));
      }
    }
    return this_0.toString();
  };
  var ProgramBankFile_instance;
  function ProgramBankFile_getInstance() {
    if (ProgramBankFile_instance == null)
      new ProgramBankFile();
    return ProgramBankFile_instance;
  }
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = PbCassette_getInstance;
  _.$_$.b = PbWav_getInstance;
  _.$_$.c = ProgramBankFile_getInstance;
  //endregion
  return _;
}));


