///|
/// Fatal diagnostics use one-based physical lines. Zero denotes a global error.
#derive(ToJson)
pub(all) struct Issue {
  line : Int32
  code : String
}

///|
/// Parsed timings reference UTF-16 offsets into the original string. A consumer
/// can show the exact fields without exporting any spoken text to its log.
#derive(ToJson)
pub(all) struct Cue {
  line : Int32
  id : String
  start_ms : Int32
  end_ms : Int32
  start_at : Int32
  end_at : Int32
}

///|
#derive(ToJson)
pub(all) struct Scan {
  cues : Array[Cue]
  issues : Array[Issue]
}

///|
priv struct Span {
  lo : Int32
  hi : Int32
}

///|
/// Split at LF, CRLF, or CR without normalizing a single line ending.
/// Leading BOM and indentation stay in the source string.
fn spans(source : String) -> Array[Span] {
  let out : Array[Span] = []
  let n = source.length()
  let mut pos = if n > 0 && source[0].to_int() == 65279 { 1 } else { 0 }
  while pos < n {
    let mut lo = pos
    while pos < n && source[pos].to_int() != 13 && source[pos].to_int() != 10 {
      pos += 1
    }
    let mut hi = pos
    while lo < hi && (source[lo].to_int() == 32 || source[lo].to_int() == 9) {
      lo += 1
    }
    while hi > lo &&
          (source[hi - 1].to_int() == 32 || source[hi - 1].to_int() == 9) {
      hi -= 1
    }
    out.push({ lo, hi, })
    if pos < n && source[pos].to_int() == 13 {
      pos += 1
    }
    if pos < n && source[pos].to_int() == 10 {
      pos += 1
    }
  }
  out
}

///|
fn is_id(raw : StringView) -> Bool {
  for c in raw.code_units() {
    if c.to_int() < 48 || c.to_int() > 57 {
      return false
    }
  }
  !raw.is_empty()
}

///|
fn spaces(raw : StringView, at : Int32) -> Int32 {
  let mut i = at
  while i < raw.length() && (raw[i].to_int() == 9 || raw[i].to_int() == 32) {
    i += 1
  }
  i
}

///|
fn fields(raw : StringView) -> (Int32, Int32, Int32)? {
  if raw.length() < 27 {
    return None
  }
  let arrow = spaces(raw, 12)
  if arrow + 3 > raw.length() || raw[arrow:arrow + 3] != "-->" {
    return None
  }
  let right = spaces(raw, arrow + 3)
  let tail = right + 12
  if tail > raw.length() ||
    (tail < raw.length() && spaces(raw, tail) == tail) ||
    raw[tail:].contains("-->") {
    return None
  }
  guard parse_time(raw[:12]) is Some(from) else { return None }
  guard parse_time(raw[right:tail]) is Some(to) else { return None }
  Some((from, to, right))
}

///|
/// Parse numbered SRT blocks. Report every malformed block before repair.
/// Duplicate or non-contiguous numeric identifiers are kept verbatim.
pub fn scan(source : String) -> Scan {
  let lines = spans(source)
  let cues : Array[Cue] = []
  let issues : Array[Issue] = []
  let mut pos = 0
  while pos < lines.length() {
    let first = pos
    while pos < lines.length() && lines[pos].lo < lines[pos].hi {
      pos += 1
    }
    let last = pos
    pos += 1
    if last == first {
      continue
    }
    let id = source[lines[first].lo:lines[first].hi]
    if !is_id(id) {
      issues.push({ line: first + 1, code: "bad_index", })
      continue
    }
    if last == first + 1 {
      issues.push({ line: first + 1, code: "bad_time", })
      continue
    }
    let line = first + 2
    let timing = lines[first + 1]
    guard fields(source[timing.lo:timing.hi]) is Some((a, b, offset)) else {
      issues.push({ line, code: "bad_time", })
      continue
    }
    if last == first + 2 {
      issues.push({ line, code: "missing_text", })
      continue
    }
    for i in (first + 2)..<last {
      let body = source[lines[i].lo:lines[i].hi]
      if body.contains("-->") &&
        (
          fields(body) is Some(_) ||
          (i > first + 2 && is_id(source[lines[i - 1].lo:lines[i - 1].hi]))
        ) {
        issues.push({ line: i + 1, code: "missing_separator", })
        break
      }
    }
    cues.push({
      line,
      id: id.to_owned(),
      start_ms: a,
      end_ms: b,
      start_at: timing.lo,
      end_at: timing.lo + offset,
    })
  }
  if cues.is_empty() && issues.is_empty() {
    issues.push({ line: 0, code: "empty", })
  }
  { cues, issues, }
}

///|
/// Metadata-only JS binding. The returned JSON never includes dialogue.
#export_name("scan")
pub fn scan_json(source : String) -> String {
  @json.to_json(scan(source)).stringify()
}
