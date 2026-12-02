//// The library of saved drawings. A drawing is a name and the source of its draw
//// function.
import examples
import gleam/list
import gleam/string
// ── localStorage (data_ffi.mjs) ───────────────────────────────────────────────

/// The string stored in localStorage under key, or an Error if there isn't one.
@external(javascript, "./data_ffi.mjs", "storageGet")
pub fn storage_get(key: String) -> Result(String, Nil)

/// Store value in localStorage under key, replacing anything already there. If that
/// isn't possible, this logs the reason to the browser console.
@external(javascript, "./data_ffi.mjs", "storageSet")
pub fn storage_set(key: String, value: String) -> Nil

// ── The new-drawing prompt (data_ffi.mjs) ─────────────────────────────────────

/// Prompt the user to name a new drawing; "" (empty string) means they
/// cancelled or left it blank.
@external(javascript, "./data_ffi.mjs", "promptDrawingName")
pub fn prompt_drawing_name() -> String

const names_key = "animator:drawings:names:v1"
const active_key = "animator:drawings:active:v1"
const drawing_prefix = "animator:drawings:source:v1:"

pub fn initial_names() -> List(String) {
  case storage_get(names_key) {
    Ok(saved) ->
      list.filter(string.split(saved, "\n"), fn(name) {
        name != ""
      })
    Error(_) ->
      list.map(examples.all, fn(drawing) {
        drawing.0
      })
  }
}

pub fn initial_active(names: List(String)) -> String {
  case storage_get(active_key) {
    Ok(name) ->
      case list.contains(names, name) {
        True -> name
        False -> first_name(names)
      }
    Error(_) -> first_name(names)
  }
}

fn first_name(names: List(String)) -> String {
  case names {
    [name, ..] -> name
    [] -> "Drawing"
  }
}

pub fn source(name: String) -> String {
  case storage_get(drawing_prefix <> name) {
    Ok(saved) -> saved
    Error(_) ->
      case list.find(examples.all, fn(drawing) {
        drawing.0 == name
      }) {
        Ok(drawing) -> drawing.1
        Error(_) ->
          "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n"
      }
  }
}

pub fn save(
  name: String,
  code: String,
  names: List(String),
) -> Nil {
  storage_set(drawing_prefix <> name, code)
  storage_set(names_key, string.join(names, "\n"))
}

pub fn set_active(name: String) -> Nil {
  storage_set(active_key, name)
}
