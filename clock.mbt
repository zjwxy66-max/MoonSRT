///|
/// Largest time that fits the two-digit hour field in an SRT timestamp.
pub const LAST_MS : Int32 = 359999999

///|
/// Parse a fixed-width HH:MM:SS,mmm field. A period is accepted as an
/// alternative millisecond separator and preserved by the repair pass.
pub fn parse_time(value : StringView) -> Int32? {
  if value.length() != 12 {
    return None
  }
  let mut total = 0
  let mut acc = 0
  for i in 0..<12 {
    let code = value[i].to_int()
    if i == 2 || i == 5 || i == 8 {
      if (i == 8 && code != 44 && code != 46) || (i != 8 && code != 58) {
        return None
      }
      if i > 2 && acc >= 60 {
        return None
      }
      total = total * 60 + acc
      acc = 0
    } else {
      if code < 48 || code > 57 {
        return None
      }
      acc = acc * 10 + code - 48
    }
  }
  Some(total * 1000 + acc)
}

///|
fn two_digits(n : Int32) -> String {
  if n < 10 {
    "0\{n}"
  } else {
    n.to_string()
  }
}

///|
fn timestamp(ms : Int32, dot : Bool) -> String {
  let hours = two_digits(ms / 3600000)
  let minutes = two_digits(ms / 60000 % 60)
  let seconds = two_digits(ms / 1000 % 60)
  let fraction = ms % 1000
  let rest = "\{fraction / 100}\{two_digits(fraction % 100)}"
  let sep = if dot { "." } else { "," }
  "\{hours}:\{minutes}:\{seconds}\{sep}\{rest}"
}

///|
/// Render in the closed interval 00:00:00,000 through 99:59:59,999.
pub fn format_time(ms : Int32) -> String? {
  if ms < 0 || ms > LAST_MS {
    None
  } else {
    Some(timestamp(ms, false))
  }
}
