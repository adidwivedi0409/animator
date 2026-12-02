//# sourceMappingURL=data.mjs.map
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import { Ok, Empty as $Empty } from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

const names_key = "animator:drawings:names:v1";

const active_key = "animator:drawings:active:v1";

const drawing_prefix = "animator:drawings:source:v1:";

export function initial_names() {
  let $ = storage_get(names_key);
  if ($ instanceof Ok) {
    let saved = $[0];
    return $list.filter(
      $string.split(saved, "\n"),
      (name) => { return name !== ""; },
    );
  } else {
    return $list.map($examples.all, (drawing) => { return drawing[0]; });
  }
}

function first_name(names) {
  if (names instanceof $Empty) {
    return "Drawing";
  } else {
    let name = names.head;
    return name;
  }
}

export function initial_active(names) {
  let $ = storage_get(active_key);
  if ($ instanceof Ok) {
    let name = $[0];
    let $1 = $list.contains(names, name);
    if ($1) {
      return name;
    } else {
      return first_name(names);
    }
  } else {
    return first_name(names);
  }
}

export function source(name) {
  let $ = storage_get(drawing_prefix + name);
  if ($ instanceof Ok) {
    let saved = $[0];
    return saved;
  } else {
    let $1 = $list.find(
      $examples.all,
      (drawing) => { return drawing[0] === name; },
    );
    if ($1 instanceof Ok) {
      let drawing = $1[0];
      return drawing[1];
    } else {
      return "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n";
    }
  }
}

export function save(name, code, names) {
  storage_set(drawing_prefix + name, code);
  return storage_set(names_key, $string.join(names, "\n"));
}

export function set_active(name) {
  return storage_set(active_key, name);
}
