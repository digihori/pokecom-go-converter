(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './pokecom-go-pb-pb-core.js', './kotlin-kotlin-stdlib.js', './pokecom-go-pb-pb-session.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./pokecom-go-pb-pb-core.js'), require('./kotlin-kotlin-stdlib.js'), require('./pokecom-go-pb-pb-session.js'));
  else {
    if (typeof globalThis['pokecom-go-pb-pb-core'] === 'undefined') {
      throw new Error("Error loading module 'org.digihori.pb:web-converter'. Its dependency 'pokecom-go-pb-pb-core' was not found. Please, check whether 'pokecom-go-pb-pb-core' is loaded prior to 'org.digihori.pb:web-converter'.");
    }
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'org.digihori.pb:web-converter'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'org.digihori.pb:web-converter'.");
    }
    if (typeof globalThis['pokecom-go-pb-pb-session'] === 'undefined') {
      throw new Error("Error loading module 'org.digihori.pb:web-converter'. Its dependency 'pokecom-go-pb-pb-session' was not found. Please, check whether 'pokecom-go-pb-pb-session' is loaded prior to 'org.digihori.pb:web-converter'.");
    }
    globalThis['org.digihori.pb:web-converter'] = factory(typeof globalThis['org.digihori.pb:web-converter'] === 'undefined' ? {} : globalThis['org.digihori.pb:web-converter'], globalThis['pokecom-go-pb-pb-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['pokecom-go-pb-pb-session']);
  }
}(function (_, kotlin_org_digihori_pb_pb_core, kotlin_kotlin, kotlin_org_digihori_pb_pb_session) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var PbCassetteModel_PB100_getInstance = kotlin_org_digihori_pb_pb_core.$_$.e;
  var PbCassetteModel_PB110_getInstance = kotlin_org_digihori_pb_pb_core.$_$.f;
  var setOf = kotlin_kotlin.$_$.k2;
  var toString = kotlin_kotlin.$_$.w3;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.t;
  var Unit_instance = kotlin_kotlin.$_$.k;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.u;
  var toShort = kotlin_kotlin.$_$.v3;
  var FloatCompanionObject_instance = kotlin_kotlin.$_$.i;
  var floatFromBits = kotlin_kotlin.$_$.f3;
  var coerceIn = kotlin_kotlin.$_$.z3;
  var isFinite = kotlin_kotlin.$_$.y5;
  var numberToInt = kotlin_kotlin.$_$.s3;
  var protoOf = kotlin_kotlin.$_$.t3;
  var emptyList = kotlin_kotlin.$_$.k1;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.m;
  var addAll = kotlin_kotlin.$_$.x;
  var sorted = kotlin_kotlin.$_$.n2;
  var Collection = kotlin_kotlin.$_$.v;
  var isInterface = kotlin_kotlin.$_$.p3;
  var checkCountOverflow = kotlin_kotlin.$_$.a1;
  var initMetadataForClass = kotlin_kotlin.$_$.k3;
  var getNumberHashCode = kotlin_kotlin.$_$.h3;
  var getBooleanHashCode = kotlin_kotlin.$_$.g3;
  var equals = kotlin_kotlin.$_$.e3;
  var roundToInt = kotlin_kotlin.$_$.x3;
  var toByte = kotlin_kotlin.$_$.u3;
  var fill = kotlin_kotlin.$_$.l1;
  var arrayCopy = kotlin_kotlin.$_$.y;
  var lastOrNull = kotlin_kotlin.$_$.u1;
  var last = kotlin_kotlin.$_$.v1;
  var PbCassette_getInstance = kotlin_org_digihori_pb_pb_session.$_$.a;
  var first = kotlin_kotlin.$_$.o1;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.c1;
  var ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.l;
  var checkIndexOverflow = kotlin_kotlin.$_$.b1;
  var dropLast = kotlin_kotlin.$_$.i1;
  var take = kotlin_kotlin.$_$.p2;
  var get_lastIndex = kotlin_kotlin.$_$.t1;
  var ProgramBankFile_getInstance = kotlin_org_digihori_pb_pb_session.$_$.c;
  var getValue = kotlin_kotlin.$_$.q1;
  var removePrefix = kotlin_kotlin.$_$.w4;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.c;
  var substringBefore = kotlin_kotlin.$_$.f5;
  var toIntOrNull = kotlin_kotlin.$_$.j5;
  var IllegalArgumentException = kotlin_kotlin.$_$.s5;
  var getOrNull = kotlin_kotlin.$_$.p1;
  var firstOrNull = kotlin_kotlin.$_$.m1;
  var VOID = kotlin_kotlin.$_$.b;
  var copyToArray = kotlin_kotlin.$_$.g1;
  var BasicMode_V1_getInstance = kotlin_org_digihori_pb_pb_core.$_$.c;
  var BasicMode_V2_getInstance = kotlin_org_digihori_pb_pb_core.$_$.d;
  var lineSequence = kotlin_kotlin.$_$.u4;
  var joinToString = kotlin_kotlin.$_$.c4;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.o;
  var isBlank = kotlin_kotlin.$_$.n4;
  var THROW_CCE = kotlin_kotlin.$_$.u5;
  var KtMap = kotlin_kotlin.$_$.w;
  var min = kotlin_kotlin.$_$.e2;
  var to = kotlin_kotlin.$_$.b6;
  var mapOf = kotlin_kotlin.$_$.a2;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.z5;
  var _SourceId___init__impl__px94yd = kotlin_org_digihori_pb_pb_core.$_$.a;
  var Long = kotlin_kotlin.$_$.t5;
  var _SourceRevision___init__impl__fpb8b9 = kotlin_org_digihori_pb_pb_core.$_$.b;
  var SourceDocument = kotlin_org_digihori_pb_pb_core.$_$.j;
  var BasicCompiler_instance = kotlin_org_digihori_pb_pb_core.$_$.g;
  var take_0 = kotlin_kotlin.$_$.i5;
  var substringAfterLast = kotlin_kotlin.$_$.c5;
  var drop = kotlin_kotlin.$_$.g4;
  var toInt = kotlin_kotlin.$_$.k5;
  var substringAfter = kotlin_kotlin.$_$.d5;
  var ProgramCapacity_getInstance = kotlin_org_digihori_pb_pb_core.$_$.h;
  var Regex_init_$Create$ = kotlin_kotlin.$_$.q;
  var PbWav_getInstance = kotlin_org_digihori_pb_pb_session.$_$.b;
  var joinToString_0 = kotlin_kotlin.$_$.s1;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(CasioStream, 'CasioStream');
  initMetadataForClass(Frame, 'Frame');
  initMetadataForClass(Receiver, 'Receiver');
  //endregion
  function replay($this, cell) {
    $this.pp_1 = 0.0;
    $this.qp_1 = 0.0;
    $this.op_1 = -1.0;
    $this.rp_1 = new Receiver(cell);
    return null;
  }
  function CasioStream(rate, bits, floating, channels, channel, total, v2) {
    this.ap_1 = bits;
    this.bp_1 = floating;
    this.cp_1 = channel;
    this.dp_1 = total;
    this.ep_1 = v2 ? PbCassetteModel_PB110_getInstance() : PbCassetteModel_PB100_getInstance();
    this.fp_1 = this.ap_1 / 8 | 0;
    this.gp_1 = imul(channels, this.fp_1);
    this.hp_1 = rate * 72.0 / 22050;
    this.ip_1 = this.hp_1 / 16;
    this.jp_1 = 1.0;
    this.kp_1 = -1.0;
    this.lp_1 = 0.0;
    this.mp_1 = 0.0;
    this.np_1 = false;
    this.op_1 = -1.0;
    this.pp_1 = 0.0;
    this.qp_1 = 0.0;
    this.rp_1 = null;
    this.sp_1 = null;
    this.tp_1 = false;
    var tmp;
    var tmp_0;
    var tmp_1;
    if ((8000 <= rate ? rate <= 192000 : false) && (1 <= channels ? channels <= 2 : false)) {
      var containsArg = this.cp_1;
      tmp_1 = 0 <= containsArg ? containsArg < channels : false;
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = setOf([8, 16, 24, 32]).r(this.ap_1);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !this.bp_1 || this.ap_1 === 32;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message = 'UNSUPPORTED_FORMAT';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp_2;
    if (this.dp_1 > 0 && this.dp_1 <= 4.294967295E9) {
      // Inline function 'kotlin.math.floor' call
      var x = this.dp_1;
      var tmp$ret$2 = Math.floor(x);
      tmp_2 = this.dp_1 === tmp$ret$2;
    } else {
      tmp_2 = false;
    }
    // Inline function 'kotlin.require' call
    if (!tmp_2) {
      var message_0 = 'INVALID_LENGTH';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  protoOf(CasioStream).feed = function (bytes, firstFrame) {
    // Inline function 'kotlin.check' call
    if (!!this.tp_1) {
      var message = 'CLOSED';
      throw IllegalStateException_init_$Create$(toString(message));
    }
    var tmp;
    var tmp_0;
    var tmp_1;
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    if (!(bytes.length === 0)) {
      tmp_1 = (bytes.length % this.gp_1 | 0) === 0;
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = firstFrame === this.qp_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = this.qp_1 + (bytes.length / this.gp_1 | 0) <= this.dp_1;
    } else {
      tmp = false;
    }
    // Inline function 'kotlin.require' call
    if (!tmp) {
      var message_0 = 'INVALID_CHUNK';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var target = this.rp_1;
    var i = imul(this.cp_1, this.fp_1);
    while (i < bytes.length) {
      var raw = bytes[i] & 255;
      var inductionVariable = 1;
      var last = this.fp_1;
      if (inductionVariable < last)
        do {
          var j = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          raw = raw | (bytes[i + j | 0] & 255) << imul(8, j);
        }
         while (inductionVariable < last);
      var tmp_2;
      switch (this.ap_1) {
        case 8:
          tmp_2 = (raw - 128 | 0) / 128.0;
          break;
        case 16:
          tmp_2 = toShort(raw) / 32768.0;
          break;
        case 24:
          tmp_2 = (raw << 8 >> 8) / 8388608.0;
          break;
        default:
          var tmp_3;
          if (this.bp_1) {
            // Inline function 'kotlin.fromBits' call
            var bits = raw;
            tmp_3 = floatFromBits(bits);
          } else {
            tmp_3 = raw / 2.1474836E9;
          }

          tmp_2 = tmp_3;
          break;
      }
      var sample = tmp_2;
      var level = isFinite(sample) ? coerceIn(sample, -1.0, 1.0) : 0.0;
      if (target == null) {
        var tmp_4 = this;
        // Inline function 'kotlin.math.min' call
        var a = this.jp_1;
        tmp_4.jp_1 = Math.min(a, level);
        var tmp_5 = this;
        // Inline function 'kotlin.math.max' call
        var a_0 = this.kp_1;
        tmp_5.kp_1 = Math.max(a_0, level);
      } else {
        if (this.qp_1 === 0.0)
          this.np_1 = level < this.lp_1;
        var crossed = this.np_1 ? level >= this.lp_1 + this.mp_1 : level <= this.lp_1 - this.mp_1;
        if (crossed) {
          var period = this.op_1 < 0 ? this.qp_1 : this.qp_1 - this.op_1;
          var tone = this.op_1 < 0 || period < this.ip_1 * 0.5 || period > this.ip_1 * 2.75 ? 0 : period < this.ip_1 * 1.5 ? 1 : 2;
          target.cq(tone, numberToInt(this.qp_1 - this.pp_1));
          this.pp_1 = this.qp_1;
          this.op_1 = this.qp_1;
          this.np_1 = !this.np_1;
        }
      }
      this.qp_1 = this.qp_1 + 1;
      if (!(target == null) && this.qp_1 - this.pp_1 >= 32768) {
        target.cq(0, 32768);
        this.pp_1 = this.qp_1;
      }
      i = i + this.gp_1 | 0;
    }
  };
  protoOf(CasioStream).finishPass = function () {
    // Inline function 'kotlin.check' call
    if (!!this.tp_1) {
      var message = 'CLOSED';
      throw IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(this.qp_1 === this.dp_1)) {
      var message_0 = 'TRUNCATED_INPUT';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var target = this.rp_1;
    if (target == null) {
      this.lp_1 = (this.kp_1 + this.jp_1) / 2.0;
      this.mp_1 = (this.kp_1 - this.jp_1) * 0.04;
      if (this.kp_1 - this.jp_1 >= 0.002)
        return replay(this, this.hp_1);
      this.tp_1 = true;
      return result(emptyList(), this.ep_1, this.cp_1);
    }
    var tail = this.op_1 < 0 ? this.dp_1 : this.dp_1 - this.op_1;
    target.cq(this.op_1 >= 0 && tail <= this.ip_1 * 1.4 ? 1 : 0, numberToInt(this.dp_1 - this.pp_1));
    target.dq(true);
    var answer = result(target.vp_1, this.ep_1, this.cp_1);
    if (this.sp_1 == null && answer.event == 'error' && answer.format != 'PUT') {
      var frame = this.hp_1 * 12;
      // Inline function 'kotlin.collections.flatMap' call
      var tmp0 = target.vp_1;
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.j();
      while (_iterator__ex2g4s.k()) {
        var element = _iterator__ex2g4s.l();
        var tmp$ret$7;
        $l$block: {
          // Inline function 'kotlin.collections.zipWithNext' call
          var iterator = element.j();
          if (!iterator.k()) {
            tmp$ret$7 = emptyList();
            break $l$block;
          }
          // Inline function 'kotlin.collections.mutableListOf' call
          var result_0 = ArrayList_init_$Create$();
          var current = iterator.l();
          while (iterator.k()) {
            var next = iterator.l();
            var a = current;
            var tmp$ret$9 = next.fq_1 - a.fq_1;
            result_0.i(tmp$ret$9);
            current = next;
          }
          tmp$ret$7 = result_0;
        }
        // Inline function 'kotlin.collections.filter' call
        var tmp0_0 = tmp$ret$7;
        // Inline function 'kotlin.collections.filterTo' call
        var destination_0 = ArrayList_init_$Create$();
        var _iterator__ex2g4s_0 = tmp0_0.j();
        while (_iterator__ex2g4s_0.k()) {
          var element_0 = _iterator__ex2g4s_0.l();
          var containsLower = frame * 0.95;
          if (element_0 <= frame * 1.1 ? containsLower <= element_0 : false) {
            destination_0.i(element_0);
          }
        }
        var list = destination_0;
        addAll(destination, list);
      }
      var intervals = sorted(destination);
      if (intervals.m() >= 3) {
        var median = intervals.o(intervals.m() / 2 | 0);
        var tmp;
        var tmp$ret$13;
        $l$block_0: {
          // Inline function 'kotlin.collections.count' call
          var tmp_0;
          if (isInterface(intervals, Collection)) {
            tmp_0 = intervals.q();
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$13 = 0;
            break $l$block_0;
          }
          var count = 0;
          var _iterator__ex2g4s_1 = intervals.j();
          while (_iterator__ex2g4s_1.k()) {
            var element_1 = _iterator__ex2g4s_1.l();
            // Inline function 'kotlin.math.abs' call
            var x = element_1 - median;
            if (Math.abs(x) <= frame * 0.01) {
              count = count + 1 | 0;
              checkCountOverflow(count);
            }
          }
          tmp$ret$13 = count;
        }
        if (imul(tmp$ret$13, 2) >= intervals.m()) {
          // Inline function 'kotlin.math.abs' call
          var x_0 = median - frame;
          tmp = Math.abs(x_0) > frame * 0.005;
        } else {
          tmp = false;
        }
        if (tmp) {
          this.sp_1 = answer;
          return replay(this, median / 12);
        }
      }
    }
    this.tp_1 = true;
    this.rp_1 = null;
    return this.sp_1 != null && answer.event == 'error' && answer.format != 'PUT' ? this.sp_1 : answer;
  };
  protoOf(CasioStream).cancel = function () {
    this.rp_1 = null;
    this.sp_1 = null;
    this.tp_1 = true;
  };
  function Frame(value, start, end, valid) {
    this.eq_1 = value;
    this.fq_1 = start;
    this.gq_1 = end;
    this.hq_1 = valid;
  }
  protoOf(Frame).toString = function () {
    return 'Frame(value=' + this.eq_1 + ', start=' + this.fq_1 + ', end=' + this.gq_1 + ', valid=' + this.hq_1 + ')';
  };
  protoOf(Frame).hashCode = function () {
    var result = this.eq_1;
    result = imul(result, 31) + getNumberHashCode(this.fq_1) | 0;
    result = imul(result, 31) + getNumberHashCode(this.gq_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.hq_1) | 0;
    return result;
  };
  protoOf(Frame).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Frame))
      return false;
    if (!(this.eq_1 === other.eq_1))
      return false;
    if (!equals(this.fq_1, other.fq_1))
      return false;
    if (!equals(this.gq_1, other.gq_1))
      return false;
    if (!(this.hq_1 === other.hq_1))
      return false;
    return true;
  };
  function Receiver(cell) {
    this.up_1 = cell;
    var tmp = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp.vp_1 = ArrayList_init_$Create$();
    this.wp_1 = roundToInt(this.up_1 * 12);
    this.xp_1 = new Int8Array(32768);
    this.yp_1 = 0;
    this.zp_1 = 0.0;
    this.aq_1 = 1;
    this.bq_1 = 0;
  }
  protoOf(Receiver).cq = function (tone, length) {
    var remaining = length;
    while (remaining > 0) {
      var tmp0 = remaining;
      // Inline function 'kotlin.math.min' call
      var b = this.xp_1.length - this.yp_1 | 0;
      var n = Math.min(tmp0, b);
      fill(this.xp_1, toByte(tone), this.yp_1, this.yp_1 + n | 0);
      this.yp_1 = this.yp_1 + n | 0;
      remaining = remaining - n | 0;
      if (this.yp_1 === this.xp_1.length) {
        this.dq(false);
        var shift = this.aq_1 - this.wp_1 | 0;
        var tmp0_0 = this.xp_1;
        var tmp2 = this.xp_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = this.yp_1;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp = tmp0_0;
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        arrayCopy(tmp, tmp2, 0, shift, endIndex);
        this.yp_1 = this.yp_1 - shift | 0;
        this.aq_1 = this.aq_1 - shift | 0;
        this.zp_1 = this.zp_1 + shift;
      }
    }
  };
  protoOf(Receiver).dq = function (eof) {
    $l$loop_1: while (this.aq_1 < this.yp_1) {
      var start = this.aq_1;
      if (!(this.xp_1[start] === 2) || !(this.xp_1[start - 1 | 0] === 1)) {
        this.aq_1 = this.aq_1 + 1 | 0;
        continue $l$loop_1;
      }
      var end = roundToInt(start + this.up_1 * 12);
      if (end > this.yp_1 && (!eof || end > this.yp_1 + this.up_1 * 0.15))
        return Unit_instance;
      this.aq_1 = this.aq_1 + 1 | 0;
      var tmp0_safe_receiver = lastOrNull(this.vp_1);
      var previous = tmp0_safe_receiver == null ? null : lastOrNull(tmp0_safe_receiver);
      if (previous == null || this.zp_1 + start - previous.gq_1 > this.up_1 * 20) {
        if (start < this.wp_1)
          continue $l$loop_1;
        var marks = 0;
        var inductionVariable = start - this.wp_1 | 0;
        if (inductionVariable < start)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if (this.xp_1[i] === 1) {
              marks = marks + 1 | 0;
            }
          }
           while (inductionVariable < start);
        if (marks < this.wp_1 * 0.85)
          continue $l$loop_1;
        // Inline function 'kotlin.collections.mutableListOf' call
        var tmp$ret$0 = ArrayList_init_$Create$();
        this.vp_1.i(tmp$ret$0);
      }
      var word = 0;
      var known = true;
      // Inline function 'kotlin.repeat' call
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < 12)
        do {
          var index = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          switch (this.xp_1[roundToInt(start + this.up_1 * (index + 0.5))]) {
            case 1:
              word = word | 1 << index;
              break;
            case 2:
              break;
            default:
              known = false;
              break;
          }
        }
         while (inductionVariable_0 < 12);
      this.bq_1 = this.bq_1 + 1 | 0;
      // Inline function 'kotlin.require' call
      if (!(this.bq_1 <= 9216)) {
        var message = 'LIMIT_EXCEEDED';
        throw IllegalArgumentException_init_$Create$(toString(message));
      }
      var tmp = last(this.vp_1);
      var tmp_0 = word >> 1 & 255;
      var tmp_1 = this.zp_1 + start;
      var tmp_2 = this.zp_1;
      // Inline function 'kotlin.math.min' call
      var b = this.yp_1;
      var tmp$ret$5 = Math.min(end, b);
      tmp.i(new Frame(tmp_0, tmp_1, tmp_2 + tmp$ret$5, known && PbCassette_getInstance().co(word)));
      this.aq_1 = roundToInt(start + this.up_1 * 11.7);
    }
  };
  function result(input, model, channel) {
    var out = {event: 'error', diagnostics: [], omitted: 0, meta: {}};
    out.meta.channel = channel;
    result$metadata(out, input);
    if (input.q()) {
      result$issue(input, out, 'NO_SIGNAL', 0);
      return out;
    }
    var kind = first(first(input)).eq_1 >> 4;
    if (kind === 14 && first(first(input)).hq_1) {
      out.format = 'PUT';
      result$issue(input, out, 'UNSUPPORTED_FORMAT', 0);
      return out;
    }
    // Inline function 'kotlin.collections.mapIndexed' call
    // Inline function 'kotlin.collections.mapIndexedTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(input, 10));
    var index = 0;
    var _iterator__ex2g4s = input.j();
    while (_iterator__ex2g4s.k()) {
      var item = _iterator__ex2g4s.l();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp;
      if (checkIndexOverflow(_unary__edvuaz) === get_lastIndex(input)) {
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.dropLastWhile' call
          if (!item.q()) {
            var iterator = item.p(item.m());
            while (iterator.a3()) {
              if (!!iterator.c3().hq_1) {
                tmp$ret$3 = take(item, iterator.b3() + 1 | 0);
                break $l$block;
              }
            }
          }
          tmp$ret$3 = emptyList();
        }
        tmp = tmp$ret$3;
      } else if (!last(item).hq_1) {
        tmp = dropLast(item, 1);
      } else {
        tmp = item;
      }
      var tmp$ret$2 = tmp;
      destination.i(tmp$ret$2);
    }
    var clean = destination;
    var tmp$ret$5;
    $l$block_3: {
      // Inline function 'kotlin.collections.all' call
      var tmp_0;
      if (isInterface(clean, Collection)) {
        tmp_0 = clean.q();
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp$ret$5 = true;
        break $l$block_3;
      }
      var _iterator__ex2g4s_0 = clean.j();
      while (_iterator__ex2g4s_0.k()) {
        var element = _iterator__ex2g4s_0.l();
        var tmp_1;
        // Inline function 'kotlin.collections.isNotEmpty' call
        if (!element.q()) {
          var tmp$ret$8;
          $l$block_2: {
            // Inline function 'kotlin.collections.all' call
            var tmp_2;
            if (isInterface(element, Collection)) {
              tmp_2 = element.q();
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              tmp$ret$8 = true;
              break $l$block_2;
            }
            var _iterator__ex2g4s_1 = element.j();
            while (_iterator__ex2g4s_1.k()) {
              var element_0 = _iterator__ex2g4s_1.l();
              if (!element_0.hq_1) {
                tmp$ret$8 = false;
                break $l$block_2;
              }
            }
            tmp$ret$8 = true;
          }
          tmp_1 = tmp$ret$8;
        } else {
          tmp_1 = false;
        }
        if (!tmp_1) {
          tmp$ret$5 = false;
          break $l$block_3;
        }
      }
      tmp$ret$5 = true;
    }
    var valid = tmp$ret$5;
    var badBlock = null;
    if (valid) {
      try {
        var tmp_3 = PbCassette_getInstance();
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(clean, 10));
        var _iterator__ex2g4s_2 = clean.j();
        while (_iterator__ex2g4s_2.k()) {
          var item_0 = _iterator__ex2g4s_2.l();
          // Inline function 'kotlin.collections.map' call
          // Inline function 'kotlin.collections.mapTo' call
          var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(item_0, 10));
          var _iterator__ex2g4s_3 = item_0.j();
          while (_iterator__ex2g4s_3.k()) {
            var item_1 = _iterator__ex2g4s_3.l();
            var tmp$ret$15 = item_1.eq_1;
            destination_1.i(tmp$ret$15);
          }
          destination_0.i(destination_1);
        }
        var program = tmp_3.ho(destination_0, model);
        result$metadata(out, clean);
        out.event = 'result';
        out.kind = 'basic';
        out.format = program.io_1;
        out.meta.name = program.jo_1;
        out.text = program.io_1 === 'SAVE' ? getValue(program.ko_1, 0) : ProgramBankFile_getInstance().zo(program.ko_1);
        return out;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          // Inline function 'kotlin.text.orEmpty' call
          var tmp0_elvis_lhs = e.message;
          var tmp$ret$16 = tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
          badBlock = toIntOrNull(substringBefore(removePrefix(tmp$ret$16, 'Invalid data segment '), _Char___init__impl__6a9atx(32)));
        } else {
          throw $p;
        }
      }
    }
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index_0 = 0;
    var _iterator__ex2g4s_4 = input.j();
    while (_iterator__ex2g4s_4.k()) {
      var item_2 = _iterator__ex2g4s_4.l();
      var _unary__edvuaz_0 = index_0;
      index_0 = _unary__edvuaz_0 + 1 | 0;
      var index_1 = checkIndexOverflow(_unary__edvuaz_0);
      var _iterator__ex2g4s_5 = item_2.j();
      while (_iterator__ex2g4s_5.k()) {
        var frame = _iterator__ex2g4s_5.l();
        if (!frame.hq_1) {
          result$issue(input, out, 'INVALID_FRAME', index_1, frame);
        }
      }
    }
    if (out.diagnostics.length == 0) {
      if (!(kind === 13) && !(kind === 15)) {
        result$issue(input, out, 'UNSUPPORTED_FORMAT', 0);
      } else if (input.m() === 1 || first(input).m() < 11) {
        result$issue(input, out, 'TRUNCATED_INPUT', 0, last(first(input)));
      } else if (badBlock === get_lastIndex(input) && first(last(input)).eq_1 === 2) {
        result$issue(input, out, 'INVALID_TERMINATOR', get_lastIndex(input), last(last(input)));
      } else if (!(badBlock == null)) {
        result$issue(input, out, 'INVALID_CASSETTE', badBlock);
      } else {
        result$issue(input, out, 'INVALID_CASSETTE', -1);
      }
    }
    return out;
  }
  function result$issue($input, out, code, index, frame) {
    var tmp;
    if (frame === VOID) {
      var tmp0_safe_receiver = getOrNull($input, index);
      tmp = tmp0_safe_receiver == null ? null : firstOrNull(tmp0_safe_receiver);
    } else {
      tmp = frame;
    }
    frame = tmp;
    if (out.diagnostics.length >= 50) {
      out.omitted = out.omitted + 1;
      return Unit_instance;
    }
    var d = {severity: 'error', params: {}};
    d.code = code;
    if (!(frame == null)) {
      d.frameOffset = frame.fq_1;
      d.blockIndex = index;
    }
    out.diagnostics.push(d);
  }
  function result$metadata(out, blocks) {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var _iterator__ex2g4s = blocks.j();
    while (_iterator__ex2g4s.k()) {
      var element = _iterator__ex2g4s.l();
      var tmp = sum;
      sum = tmp + element.m() | 0;
    }
    var tmp$ret$0 = sum;
    out.meta.byteCount = tmp$ret$0;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(blocks, 10));
    var _iterator__ex2g4s_0 = blocks.j();
    while (_iterator__ex2g4s_0.k()) {
      var item = _iterator__ex2g4s_0.l();
      var segment = {};
      segment.firstFrame = first(item).fq_1;
      segment.endFrame = last(item).gq_1;
      segment.byteCount = item.m();
      destination.i(segment);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$5 = copyToArray(destination);
    out.meta.segments = tmp$ret$5;
  }
  function get_legacyLine() {
    _init_properties_Converter_kt__4bk8tq();
    return legacyLine;
  }
  var legacyLine;
  function convert(source, name, all, selected, v2, expanded) {
    _init_properties_Converter_kt__4bk8tq();
    // Inline function 'kotlin.require' call
    if (!(source.length <= 65536)) {
      var message = '\u30BD\u30FC\u30B9\u304C\u9577\u3059\u304E\u307E\u3059\uFF08\u4E0A\u9650 65,536 \u6587\u5B57\uFF09\u3002';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var mode = v2 ? BasicMode_V2_getInstance() : BasicMode_V1_getInstance();
    var tmp = lineSequence(source);
    var normalized = joinToString(tmp, '\n', VOID, VOID, VOID, VOID, convert$lambda);
    // Inline function 'kotlin.collections.filterValues' call
    var this_0 = ProgramBankFile_getInstance().go(normalized);
    var result = LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this_0.n1().j();
    while (_iterator__ex2g4s.k()) {
      var entry = _iterator__ex2g4s.l();
      // Inline function 'kotlin.text.isNotBlank' call
      var this_1 = entry.j1();
      if (!isBlank(this_1)) {
        result.s3(entry.i1(), entry.j1());
      }
    }
    var banks = result;
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.require' call
    if (!!banks.q()) {
      var message_0 = '\u30D7\u30ED\u30B0\u30E9\u30E0\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002';
      throw IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.takeIf' call
    var tmp_0;
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(banks, KtMap) ? banks : THROW_CCE()).k1(selected)) {
      tmp_0 = selected;
    } else {
      tmp_0 = null;
    }
    var tmp0_elvis_lhs = tmp_0;
    var bank = tmp0_elvis_lhs == null ? min(banks.m1()) : tmp0_elvis_lhs;
    var target = all ? banks : mapOf(to(bank, getValue(banks, bank)));
    var result_0 = {};
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_2 = sorted(banks.m1());
    result_0.banks = copyToArray(this_2);
    result_0.bank = bank;
    var tmp_1;
    switch (expanded) {
      case true:
        tmp_1 = 1568;
        break;
      case false:
        tmp_1 = 544;
        break;
      case null:
        tmp_1 = null;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var limit = tmp_1;
    var steps = 0;
    var lines = 0;
    // Inline function 'kotlin.collections.mutableListOf' call
    var errors = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = target.n1().j();
    while (_iterator__ex2g4s_0.k()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_0.l();
      // Inline function 'kotlin.collections.component1' call
      var id = _destruct__k2r9zo.i1();
      // Inline function 'kotlin.collections.component2' call
      var text = _destruct__k2r9zo.j1();
      var doc = new SourceDocument(_SourceId___init__impl__px94yd('P' + id), _SourceRevision___init__impl__fpb8b9(new Long(1, 0)), text);
      var parsed = BasicCompiler_instance.xc(doc, id, mode);
      var _iterator__ex2g4s_1 = take(parsed.sc_1, 5).j();
      while (_iterator__ex2g4s_1.k()) {
        var diagnostic = _iterator__ex2g4s_1.l();
        var tmp2_safe_receiver = diagnostic.tf_1;
        var tmp_2;
        if (tmp2_safe_receiver == null) {
          tmp_2 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_2 = substringAfterLast(take_0(text, tmp2_safe_receiver.md_1), _Char___init__impl__6a9atx(10)) + substringBefore(drop(text, tmp2_safe_receiver.md_1), _Char___init__impl__6a9atx(10));
        }
        var line = tmp_2;
        // Inline function 'kotlin.text.orEmpty' call
        var tmp0_elvis_lhs_0 = line == null ? null : substringBefore(line, _Char___init__impl__6a9atx(32));
        var number = tmp0_elvis_lhs_0 == null ? '' : tmp0_elvis_lhs_0;
        errors.i('P' + id + ' ' + number + '  ' + diagnostic.rf_1);
      }
      var _iterator__ex2g4s_2 = lineSequence(text).j();
      while (_iterator__ex2g4s_2.k()) {
        var line_0 = _iterator__ex2g4s_2.l();
        lines = lines + 1 | 0;
        var number_0 = toInt(substringBefore(line_0, _Char___init__impl__6a9atx(32)));
        var body = substringAfter(line_0, _Char___init__impl__6a9atx(32));
        steps = steps + ProgramCapacity_getInstance().km(number_0, body, mode) | 0;
        if (ProgramCapacity_getInstance().fm(number_0, body, mode.dg()) == null && errors.m() < 5) {
          errors.i('P' + id + ' ' + number_0 + '  \u3053\u306E\u6A5F\u7A2E\u3067\u306F\u5909\u63DB\u3067\u304D\u306A\u3044\u6587\u5B57\u307E\u305F\u306F\u547D\u4EE4\u304C\u3042\u308A\u307E\u3059\u3002');
        }
      }
    }
    result_0.steps = steps;
    result_0.lines = lines;
    if (!(limit == null) && steps > limit) {
      errors.i('\u5BB9\u91CF\u3092 ' + (steps - limit | 0) + ' \u30B9\u30C6\u30C3\u30D7\u8D85\u904E\u3057\u3066\u3044\u307E\u3059\u3002');
    }
    if (!Regex_init_$Create$('[A-Z0-9]{1,8}').o8(name)) {
      errors.i('\u30C6\u30FC\u30D7\u540D\u306F\u534A\u89D2\u82F1\u6570\u5B57\u30671\u301C8\u6587\u5B57\u3067\u3059\u3002');
    }
    if (errors.q()) {
      var program = all ? ProgramBankFile_getInstance().zo(target) : getValue(target, bank);
      var blocks = PbCassette_getInstance().do(program, name, true, all, mode.dg());
      result_0.wav = PbWav_getInstance().wo(blocks, mode.dg());
    }
    result_0.error = joinToString_0(take(errors, 5), '\n');
    return result_0;
  }
  function main() {
    _init_properties_Converter_kt__4bk8tq();
    return Unit_instance;
  }
  function convert$lambda(it) {
    _init_properties_Converter_kt__4bk8tq();
    return get_legacyLine().t8(it, '$1 ');
  }
  var properties_initialized_Converter_kt_onpu1c;
  function _init_properties_Converter_kt__4bk8tq() {
    if (!properties_initialized_Converter_kt_onpu1c) {
      properties_initialized_Converter_kt_onpu1c = true;
      legacyLine = Regex_init_$Create$('^([ \\t]*[0-9]+)[ \\t]*:');
    }
  }
  function mainWrapper() {
    main();
  }
  //region block: exports
  function $jsExportAll$(_) {
    _.CasioStream = CasioStream;
    _.convert = convert;
  }
  $jsExportAll$(_);
  //endregion
  mainWrapper();
  return _;
}));


