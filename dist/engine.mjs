var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP25local7moonsrt5Issue(param0, param1) {
  this.line = param0;
  this.code = param1;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP25local7moonsrt6Report(param0, param1, param2, param3, param4, param5, param6) {
  this.ok = param0;
  this.output = param1;
  this.total = param2;
  this.changed = param3;
  this.max_drift_ms = param4;
  this.issues = param5;
  this.edits = param6;
}
function _M0TPB5ArrayGRP25local7moonsrt4EditE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP25local7moonsrt4SpanE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP25local7moonsrt4Span(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPB5ArrayGRP25local7moonsrt3CueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP25local7moonsrt5IssueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP25local7moonsrt3Cue(param0, param1, param2, param3, param4, param5) {
  this.line = param0;
  this.id = param1;
  this.start_ms = param2;
  this.end_ms = param3;
  this.start_at = param4;
  this.end_at = param5;
}
function _M0TP25local7moonsrt4Scan(param0, param1) {
  this.cues = param0;
  this.issues = param1;
}
function _M0TP25local7moonsrt4Edit(param0, param1, param2, param3, param4, param5, param6) {
  this.line = param0;
  this.id = param1;
  this.before_start = param2;
  this.before_end = param3;
  this.after_start = param4;
  this.after_end = param5;
  this.reasons = param6;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS251GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS252GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS261GUsRPC14json4JsonEE = 0;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MPC16string10StringView4findN6constrS401 = 0;
var _M0FP25local7moonsrt6fieldsN6recordS802 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25local7moonsrt6fieldsN6recordS803 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25local7moonsrt4scanN6recordS848 = new _M0TPC16string10StringView("-->", 0, 3);
var _M0FP25local7moonsrt4scanN6recordS849 = new _M0TP25local7moonsrt5Issue(0, "empty");
var _M0FP25local7moonsrt14repair_2einnerN6recordS911 = new _M0TP25local7moonsrt5Issue(0, "bad_options");
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP25local7moonsrt3CueEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP25local7moonsrt3CueE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP25local7moonsrt3CueEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP25local7moonsrt3CueE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP25local7moonsrt3CueE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP25local7moonsrt3CueE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP25local7moonsrt3CueE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS207(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS207((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS207((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS252GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS251GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS261GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS401;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP25local7moonsrt3CueE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP25local7moonsrt3CueE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP25local7moonsrt3CueE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP25local7moonsrt3CueE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP25local7moonsrt3CueE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP25local7moonsrt3CueE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP25local7moonsrt3CueE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP25local7moonsrt4ScanE(value) {
  return _M0IP25local7moonsrt4ScanPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP25local7moonsrt6ReportE(value) {
  return _M0IP25local7moonsrt6ReportPC14json6ToJson8to__json(value);
}
function _M0IPC14bool4BoolPC14json6ToJson8to__json(self) {
  return self ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__;
}
function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
  const _p = self + 0;
  const _p$2 = undefined;
  return new _M0DTPC14json4Json6Number(_p, _p$2);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = new _M0DTPC14json4Json6String(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25local7moonsrt3CueE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP25local7moonsrt3CuePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25local7moonsrt5IssueE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP25local7moonsrt5IssuePC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25local7moonsrt4EditE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP25local7moonsrt4EditPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0IP25local7moonsrt5IssuePC14json6ToJson8to__json(_x_121) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", _M0IPC13int3IntPC14json6ToJson8to__json(_x_121.line));
  const _p = _x_121.code;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "code", new _M0DTPC14json4Json6String(_p));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP25local7moonsrt4ScanPC14json6ToJson8to__json(_x_115) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cues", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25local7moonsrt3CueE(_x_115.cues));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "issues", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25local7moonsrt5IssueE(_x_115.issues));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP25local7moonsrt3CuePC14json6ToJson8to__json(_x_109) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", _M0IPC13int3IntPC14json6ToJson8to__json(_x_109.line));
  const _p = _x_109.id;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "id", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start_ms", _M0IPC13int3IntPC14json6ToJson8to__json(_x_109.start_ms));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end_ms", _M0IPC13int3IntPC14json6ToJson8to__json(_x_109.end_ms));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start_at", _M0IPC13int3IntPC14json6ToJson8to__json(_x_109.start_at));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end_at", _M0IPC13int3IntPC14json6ToJson8to__json(_x_109.end_at));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP25local7moonsrt6ReportPC14json6ToJson8to__json(_x_106) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "ok", _M0IPC14bool4BoolPC14json6ToJson8to__json(_x_106.ok));
  const _p = _x_106.output;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "output", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "total", _M0IPC13int3IntPC14json6ToJson8to__json(_x_106.total));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "changed", _M0IPC13int3IntPC14json6ToJson8to__json(_x_106.changed));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "max_drift_ms", _M0IPC13int3IntPC14json6ToJson8to__json(_x_106.max_drift_ms));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "issues", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25local7moonsrt5IssueE(_x_106.issues));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "edits", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP25local7moonsrt4EditE(_x_106.edits));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP25local7moonsrt4EditPC14json6ToJson8to__json(_x_103) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "line", _M0IPC13int3IntPC14json6ToJson8to__json(_x_103.line));
  const _p = _x_103.id;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "id", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "before_start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_103.before_start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "before_end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_103.before_end));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "after_start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_103.after_start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "after_end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_103.after_end));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reasons", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_103.reasons));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP25local7moonsrt6reject(input, total, drift, issues) {
  return new _M0TP25local7moonsrt6Report(false, input, total, 0, drift, issues, new _M0TPB5ArrayGRP25local7moonsrt4EditE([], 0));
}
function _M0FP25local7moonsrt11parse__time(value) {
  if ((value.end - value.start | 0) !== 12) {
    return undefined;
  }
  let total = 0;
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 12) {
      if (i < 0 || i >= (value.end - value.start | 0)) {
        $panic();
      }
      const code = value.str.charCodeAt(value.start + i | 0);
      if (i === 2 || (i === 5 || i === 8)) {
        if (i === 8 && (code !== 44 && code !== 46) || i !== 8 && code !== 58) {
          return undefined;
        }
        if (i > 2 && acc >= 60) {
          return undefined;
        }
        total = (Math.imul(total, 60) | 0) + acc | 0;
        acc = 0;
      } else {
        if (code < 48 || code > 57) {
          return undefined;
        }
        acc = ((Math.imul(acc, 10) | 0) + code | 0) - 48 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return (Math.imul(total, 1000) | 0) + acc | 0;
}
function _M0FP25local7moonsrt6spaces(raw, at) {
  let i = at;
  while (true) {
    let _tmp;
    if (i < (raw.end - raw.start | 0)) {
      let _tmp$2;
      const _bind = i;
      if (_bind < 0 || _bind >= (raw.end - raw.start | 0)) {
        $panic();
      }
      if (raw.str.charCodeAt(raw.start + _bind | 0) === 9) {
        _tmp$2 = true;
      } else {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= (raw.end - raw.start | 0)) {
          $panic();
        }
        _tmp$2 = raw.str.charCodeAt(raw.start + _bind$2 | 0) === 32;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return i;
}
function _M0FP25local7moonsrt6fields(raw) {
  if ((raw.end - raw.start | 0) < 27) {
    return undefined;
  }
  const arrow = _M0FP25local7moonsrt6spaces(raw, 12);
  let _tmp;
  if ((arrow + 3 | 0) > (raw.end - raw.start | 0)) {
    _tmp = true;
  } else {
    const _bind = arrow + 3 | 0;
    const _bind$2 = raw.str;
    const _bind$3 = raw.start;
    const _bind$4 = raw.end;
    const _bind$5 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$2, _bind$3, _bind$4, arrow);
    const _bind$6 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$2, _bind$3, _bind$5, _bind$4, _bind);
    _tmp = _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(new _M0TPC16string10StringView(_bind$2, _bind$5, _bind$6), _M0FP25local7moonsrt6fieldsN6recordS802);
  }
  if (_tmp) {
    return undefined;
  }
  const right = _M0FP25local7moonsrt6spaces(raw, arrow + 3 | 0);
  const tail = right + 12 | 0;
  let _tmp$2;
  if (tail > (raw.end - raw.start | 0)) {
    _tmp$2 = true;
  } else {
    let _tmp$3;
    if (tail < (raw.end - raw.start | 0) && _M0FP25local7moonsrt6spaces(raw, tail) === tail) {
      _tmp$3 = true;
    } else {
      const _bind = raw.str;
      const _bind$2 = raw.start;
      const _bind$3 = raw.end;
      const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, _bind$2, _bind$3, tail);
      _tmp$3 = _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(_bind, _bind$4, _bind$3), _M0FP25local7moonsrt6fieldsN6recordS803);
    }
    _tmp$2 = _tmp$3;
  }
  if (_tmp$2) {
    return undefined;
  }
  const _bind = raw.str;
  const _bind$2 = raw.start;
  const _bind$3 = raw.end;
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, _bind$2, _bind$2, _bind$3, 12);
  const _bind$5 = _M0FP25local7moonsrt11parse__time(new _M0TPC16string10StringView(_bind, _bind$2, _bind$4));
  if (_bind$5 === undefined) {
    return undefined;
  } else {
    const _Some = _bind$5;
    const _from = _Some;
    const _bind$6 = raw.str;
    const _bind$7 = raw.start;
    const _bind$8 = raw.end;
    const _bind$9 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind$6, _bind$7, _bind$8, right);
    const _bind$10 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind$6, _bind$7, _bind$9, _bind$8, tail);
    const _bind$11 = _M0FP25local7moonsrt11parse__time(new _M0TPC16string10StringView(_bind$6, _bind$9, _bind$10));
    if (_bind$11 === undefined) {
      return undefined;
    } else {
      const _Some$2 = _bind$11;
      const _to = _Some$2;
      return { _0: _from, _1: _to, _2: right };
    }
  }
}
function _M0FP25local7moonsrt6is__id(raw) {
  const _bind = raw.end - raw.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = raw.str.charCodeAt(raw.start + _ | 0);
      if (c < 48 || c > 57) {
        return false;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return !((raw.end - raw.start | 0) === 0);
}
function _M0FP25local7moonsrt5spans(source) {
  const out = new _M0TPB5ArrayGRP25local7moonsrt4SpanE([], 0);
  const n = source.length;
  let pos = n > 0 && (0 >>> 0 < source.length ? source.charCodeAt(0) : $oob()) === 65279 ? 1 : 0;
  while (true) {
    if (pos < n) {
      let lo = pos;
      while (true) {
        let _tmp;
        if (pos < n) {
          let _tmp$2;
          const _tmp$3 = pos;
          if ((_tmp$3 >>> 0 < source.length ? source.charCodeAt(_tmp$3) : $oob()) !== 13) {
            const _tmp$4 = pos;
            _tmp$2 = (_tmp$4 >>> 0 < source.length ? source.charCodeAt(_tmp$4) : $oob()) !== 10;
          } else {
            _tmp$2 = false;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          pos = pos + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let hi = pos;
      while (true) {
        let _tmp;
        if (lo < hi) {
          let _tmp$2;
          const _tmp$3 = lo;
          if ((_tmp$3 >>> 0 < source.length ? source.charCodeAt(_tmp$3) : $oob()) === 32) {
            _tmp$2 = true;
          } else {
            const _tmp$4 = lo;
            _tmp$2 = (_tmp$4 >>> 0 < source.length ? source.charCodeAt(_tmp$4) : $oob()) === 9;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          lo = lo + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      while (true) {
        let _tmp;
        if (hi > lo) {
          let _tmp$2;
          const _tmp$3 = hi - 1 | 0;
          if ((_tmp$3 >>> 0 < source.length ? source.charCodeAt(_tmp$3) : $oob()) === 32) {
            _tmp$2 = true;
          } else {
            const _tmp$4 = hi - 1 | 0;
            _tmp$2 = (_tmp$4 >>> 0 < source.length ? source.charCodeAt(_tmp$4) : $oob()) === 9;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = hi - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(out, new _M0TP25local7moonsrt4Span(lo, hi));
      let _tmp;
      if (pos < n) {
        const _tmp$2 = pos;
        _tmp = (_tmp$2 >>> 0 < source.length ? source.charCodeAt(_tmp$2) : $oob()) === 13;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        pos = pos + 1 | 0;
      }
      let _tmp$2;
      if (pos < n) {
        const _tmp$3 = pos;
        _tmp$2 = (_tmp$3 >>> 0 < source.length ? source.charCodeAt(_tmp$3) : $oob()) === 10;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        pos = pos + 1 | 0;
      }
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP25local7moonsrt4scan(source) {
  const lines = _M0FP25local7moonsrt5spans(source);
  const cues = new _M0TPB5ArrayGRP25local7moonsrt3CueE([], 0);
  const issues = new _M0TPB5ArrayGRP25local7moonsrt5IssueE([], 0);
  let pos = 0;
  while (true) {
    if (pos < lines.len) {
      const first = pos;
      while (true) {
        let _tmp;
        if (pos < lines.len) {
          const _bind = pos;
          if (_bind < 0 || _bind >= lines.len) {
            $panic();
          }
          const _tmp$2 = lines.buf[_bind].lo;
          const _bind$2 = pos;
          if (_bind$2 < 0 || _bind$2 >= lines.len) {
            $panic();
          }
          _tmp = _tmp$2 < lines.buf[_bind$2].hi;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          pos = pos + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const last = pos;
      pos = pos + 1 | 0;
      if (last === first) {
        continue;
      }
      if (first < 0 || first >= lines.len) {
        $panic();
      }
      const _bind = lines.buf[first].lo;
      if (first < 0 || first >= lines.len) {
        $panic();
      }
      const _bind$2 = lines.buf[first].hi;
      const _bind$3 = source.length;
      const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(source, 0, _bind$3, _bind);
      const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(source, 0, _bind$4, _bind$3, _bind$2);
      const id = new _M0TPC16string10StringView(source, _bind$4, _bind$5);
      if (!_M0FP25local7moonsrt6is__id(id)) {
        _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(issues, new _M0TP25local7moonsrt5Issue(first + 1 | 0, "bad_index"));
        continue;
      }
      if (last === (first + 1 | 0)) {
        _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(issues, new _M0TP25local7moonsrt5Issue(first + 1 | 0, "bad_time"));
        continue;
      }
      const line = first + 2 | 0;
      const _bind$6 = first + 1 | 0;
      if (_bind$6 < 0 || _bind$6 >= lines.len) {
        $panic();
      }
      const timing = lines.buf[_bind$6];
      const _bind$7 = timing.lo;
      const _bind$8 = timing.hi;
      const _bind$9 = source.length;
      const _bind$10 = _M0MPC16string6String28unsafe__clamp__start__offset(source, 0, _bind$9, _bind$7);
      const _bind$11 = _M0MPC16string6String26unsafe__clamp__end__offset(source, 0, _bind$10, _bind$9, _bind$8);
      const _bind$12 = _M0FP25local7moonsrt6fields(new _M0TPC16string10StringView(source, _bind$10, _bind$11));
      if (_bind$12 === undefined) {
        _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(issues, new _M0TP25local7moonsrt5Issue(line, "bad_time"));
        continue;
      } else {
        const _Some = _bind$12;
        const _x = _Some;
        const _a = _x._0;
        const _b = _x._1;
        const _offset = _x._2;
        if (last === (first + 2 | 0)) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(issues, new _M0TP25local7moonsrt5Issue(line, "missing_text"));
          continue;
        }
        const _bind$13 = first + 2 | 0;
        let _tmp = _bind$13;
        while (true) {
          const i = _tmp;
          if (i < last) {
            if (i < 0 || i >= lines.len) {
              $panic();
            }
            const _bind$14 = lines.buf[i].lo;
            if (i < 0 || i >= lines.len) {
              $panic();
            }
            const _bind$15 = lines.buf[i].hi;
            const _bind$16 = source.length;
            const _bind$17 = _M0MPC16string6String28unsafe__clamp__start__offset(source, 0, _bind$16, _bind$14);
            const _bind$18 = _M0MPC16string6String26unsafe__clamp__end__offset(source, 0, _bind$17, _bind$16, _bind$15);
            const body = new _M0TPC16string10StringView(source, _bind$17, _bind$18);
            if (_M0MPC16string10StringView8contains(body, _M0FP25local7moonsrt4scanN6recordS848)) {
              _L: {
                _L$2: {
                  const _bind$19 = _M0FP25local7moonsrt6fields(body);
                  if (_bind$19 === undefined) {
                    if (i > (first + 2 | 0)) {
                      const _bind$20 = i - 1 | 0;
                      if (_bind$20 < 0 || _bind$20 >= lines.len) {
                        $panic();
                      }
                      const _bind$21 = lines.buf[_bind$20].lo;
                      const _bind$22 = i - 1 | 0;
                      if (_bind$22 < 0 || _bind$22 >= lines.len) {
                        $panic();
                      }
                      const _bind$23 = lines.buf[_bind$22].hi;
                      const _bind$24 = source.length;
                      const _bind$25 = _M0MPC16string6String28unsafe__clamp__start__offset(source, 0, _bind$24, _bind$21);
                      const _bind$26 = _M0MPC16string6String26unsafe__clamp__end__offset(source, 0, _bind$25, _bind$24, _bind$23);
                      if (_M0FP25local7moonsrt6is__id(new _M0TPC16string10StringView(source, _bind$25, _bind$26))) {
                        break _L$2;
                      }
                    }
                  } else {
                    break _L$2;
                  }
                  break _L;
                }
                _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(issues, new _M0TP25local7moonsrt5Issue(i + 1 | 0, "missing_separator"));
                break;
              }
            }
            _tmp = i + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(cues, new _M0TP25local7moonsrt3Cue(line, _M0MPC16string10StringView9to__owned(id), _a, _b, timing.lo, timing.lo + _offset | 0));
      }
      continue;
    } else {
      break;
    }
  }
  if (cues.len === 0 && issues.len === 0) {
    _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(issues, _M0FP25local7moonsrt4scanN6recordS849);
  }
  return new _M0TP25local7moonsrt4Scan(cues, issues);
}
function _M0FP25local7moonsrt11two__digits(n) {
  if (n < 10) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "0";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    return _string_builder.val;
  } else {
    return _M0MPC13int3Int18to__string_2einner(n, 10);
  }
}
function _M0FP25local7moonsrt9timestamp(ms, dot) {
  const hours = _M0FP25local7moonsrt11two__digits(ms / 3600000 | 0);
  const minutes = _M0FP25local7moonsrt11two__digits((ms / 60000 | 0) % 60 | 0);
  const seconds = _M0FP25local7moonsrt11two__digits((ms / 1000 | 0) % 60 | 0);
  const fraction = ms % 1000 | 0;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, fraction / 100 | 0);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP25local7moonsrt11two__digits(fraction % 100 | 0));
  const rest = _string_builder.val;
  const sep = dot ? "." : ",";
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, hours);
  const _p = ":";
  _string_builder$2.val = `${_string_builder$2.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, minutes);
  const _p$2 = ":";
  _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, seconds);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, sep);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, rest);
  return _string_builder$2.val;
}
function _M0FP25local7moonsrt14repair_2einner(input, min_duration_ms, gap_ms, shift_ms, max_drift_ms) {
  if (min_duration_ms < 1 || (min_duration_ms > 3600000 || (gap_ms < 0 || (gap_ms > 3600000 || (shift_ms < -359999999 || (shift_ms > 359999999 || (max_drift_ms < -1 || max_drift_ms > 359999999))))))) {
    return _M0FP25local7moonsrt6reject(input, 0, 0, new _M0TPB5ArrayGRP25local7moonsrt5IssueE([_M0FP25local7moonsrt14repair_2einnerN6recordS911], 1));
  }
  const data = _M0FP25local7moonsrt4scan(input);
  const total = data.cues.len;
  const _p = data.issues;
  if (!(_p.len === 0)) {
    return _M0FP25local7moonsrt6reject(input, total, 0, data.issues);
  }
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const edits = new _M0TPB5ArrayGRP25local7moonsrt4EditE([], 0);
  let copied = 0;
  let previous = -gap_ms | 0;
  let max_drift = 0;
  const violations = new _M0TPB5ArrayGRP25local7moonsrt5IssueE([], 0);
  const _bind = data.cues;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      _L: {
        const reasons = new _M0TPB5ArrayGsE([], 0);
        if (c.end_ms < c.start_ms) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(reasons, "reversed");
        }
        if (shift_ms !== 0) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(reasons, "shift");
        }
        const _p$2 = c.start_ms;
        const _p$3 = c.end_ms;
        const target_start = (_p$2 < _p$3 ? _p$2 : _p$3) + shift_ms | 0;
        const _p$4 = c.start_ms;
        const _p$5 = c.end_ms;
        const target_end = (_p$4 > _p$5 ? _p$4 : _p$5) + shift_ms | 0;
        const duration = target_end - target_start | 0;
        if (duration < min_duration_ms) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(reasons, "short");
        }
        if (target_start < 0) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(reasons, "clamp");
        }
        const proposed = target_start > 0 ? target_start : 0;
        if (proposed < previous) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(reasons, "overlap");
        } else {
          if (proposed < (previous + gap_ms | 0)) {
            _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(reasons, "gap");
          }
        }
        const _p$6 = previous + gap_ms | 0;
        const a = proposed > _p$6 ? proposed : _p$6;
        const b = a + (duration > min_duration_ms ? duration : min_duration_ms) | 0;
        if (b > 359999999) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(violations, new _M0TP25local7moonsrt5Issue(c.line, "range"));
          return _M0FP25local7moonsrt6reject(input, total, max_drift, violations);
        }
        const _p$7 = a - target_start | 0;
        const _p$8 = b - target_end | 0;
        const drift = _p$7 > _p$8 ? _p$7 : _p$8;
        const _p$9 = max_drift;
        max_drift = _p$9 > drift ? _p$9 : drift;
        if (max_drift_ms >= 0 && drift > max_drift_ms) {
          _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(violations, new _M0TP25local7moonsrt5Issue(c.line, "drift_limit"));
        }
        previous = b;
        if (a === c.start_ms && b === c.end_ms) {
          break _L;
        }
        _M0MPC15array5Array4pushGRP25local7moonsrt3CueE(edits, new _M0TP25local7moonsrt4Edit(c.line, c.id, c.start_ms, c.end_ms, a, b, reasons));
        const _bind$4 = copied;
        const _bind$5 = c.start_at;
        const _bind$6 = input.length;
        const _bind$7 = _M0MPC16string6String28unsafe__clamp__start__offset(input, 0, _bind$6, _bind$4);
        const _bind$8 = _M0MPC16string6String26unsafe__clamp__end__offset(input, 0, _bind$7, _bind$6, _bind$5);
        _M0IPB13StringBuilderPB6Logger11write__view(out, new _M0TPC16string10StringView(input, _bind$7, _bind$8));
        const _tmp$2 = c.start_at + 8 | 0;
        const _p$10 = _M0FP25local7moonsrt9timestamp(a, (_tmp$2 >>> 0 < input.length ? input.charCodeAt(_tmp$2) : $oob()) === 46);
        out.val = `${out.val}${_p$10}`;
        const _bind$9 = c.start_at + 12 | 0;
        const _bind$10 = c.end_at;
        const _bind$11 = input.length;
        const _bind$12 = _M0MPC16string6String28unsafe__clamp__start__offset(input, 0, _bind$11, _bind$9);
        const _bind$13 = _M0MPC16string6String26unsafe__clamp__end__offset(input, 0, _bind$12, _bind$11, _bind$10);
        _M0IPB13StringBuilderPB6Logger11write__view(out, new _M0TPC16string10StringView(input, _bind$12, _bind$13));
        const _tmp$3 = c.end_at + 8 | 0;
        const _p$11 = _M0FP25local7moonsrt9timestamp(b, (_tmp$3 >>> 0 < input.length ? input.charCodeAt(_tmp$3) : $oob()) === 46);
        out.val = `${out.val}${_p$11}`;
        copied = c.end_at + 12 | 0;
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!(violations.len === 0)) {
    return _M0FP25local7moonsrt6reject(input, total, max_drift, violations);
  }
  let output;
  if (edits.len === 0) {
    output = input;
  } else {
    const _bind$4 = copied;
    const _bind$5 = input.length;
    const _bind$6 = _M0MPC16string6String28unsafe__clamp__start__offset(input, 0, _bind$5, _bind$4);
    _M0IPB13StringBuilderPB6Logger11write__view(out, new _M0TPC16string10StringView(input, _bind$6, _bind$5));
    output = out.val;
  }
  return new _M0TP25local7moonsrt6Report(true, output, total, edits.len, max_drift, new _M0TPB5ArrayGRP25local7moonsrt5IssueE([], 0), edits);
}
function _M0FP25local7moonsrt9transform(input, min_duration_ms, gap_ms, shift_ms, max_drift_ms) {
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP25local7moonsrt6ReportE(_M0FP25local7moonsrt14repair_2einner(input, min_duration_ms, gap_ms, shift_ms, max_drift_ms)), false, 0, undefined);
}
function _M0FP25local7moonsrt10scan__json(source) {
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP25local7moonsrt4ScanE(_M0FP25local7moonsrt4scan(source)), false, 0, undefined);
}
export { _M0FP25local7moonsrt9transform as transform, _M0FP25local7moonsrt10scan__json as scan }
