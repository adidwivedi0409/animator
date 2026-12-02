//# sourceMappingURL=app.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $football from "./football.mjs";
import {
  Ok,
  Error,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(source, code_open, output, shape_slider, speed, drawing_name, drawing_names, football_mode, football_game) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.output = output;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawing_name = drawing_name;
    this.drawing_names = drawing_names;
    this.football_mode = football_mode;
    this.football_game = football_game;
  }
}
export const Model$Model = (source, code_open, output, shape_slider, speed, drawing_name, drawing_names, football_mode, football_game) =>
  new Model(source,
  code_open,
  output,
  shape_slider,
  speed,
  drawing_name,
  drawing_names,
  football_mode,
  football_game);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$output = (value) => value.output;
export const Model$Model$2 = (value) => value.output;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawing_name = (value) => value.drawing_name;
export const Model$Model$5 = (value) => value.drawing_name;
export const Model$Model$drawing_names = (value) => value.drawing_names;
export const Model$Model$6 = (value) => value.drawing_names;
export const Model$Model$football_mode = (value) => value.football_mode;
export const Model$Model$7 = (value) => value.football_mode;
export const Model$Model$football_game = (value) => value.football_game;
export const Model$Model$8 = (value) => value.football_game;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class ToggleFootball extends $CustomType {}
export const Msg$ToggleFootball$const = new ToggleFootball();
export const Msg$ToggleFootball = () => Msg$ToggleFootball$const;
export const Msg$isToggleFootball = (value) => value instanceof ToggleFootball;

export class FootballPlay extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$FootballPlay = ($0) => new FootballPlay($0);
export const Msg$isFootballPlay = (value) => value instanceof FootballPlay;
export const Msg$FootballPlay$0 = (value) => value[0];

export class FootballThrow extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$FootballThrow = ($0) => new FootballThrow($0);
export const Msg$isFootballThrow = (value) => value instanceof FootballThrow;
export const Msg$FootballThrow$0 = (value) => value[0];

export class FootballReset extends $CustomType {}
export const Msg$FootballReset$const = new FootballReset();
export const Msg$FootballReset = () => Msg$FootballReset$const;
export const Msg$isFootballReset = (value) => value instanceof FootballReset;

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://adidwivedi0409.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = true;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/1J1CokMQ4VtxIdQf-URnHu7sNV8zopReH/view?usp=sharing";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function redraw(shape_slider, source, rate) {
  let $ = run_source(shape_slider, source);
  if ($ instanceof Ok) {
    let paths = $[0];
    return [
      "",
      $effect.from(
        (_) => {
          $render.set_speed(rate);
          return $render.set_drawing(
            $list.map(
              paths,
              (path) => { return $render.render_path(path, "#4f8edc"); },
            ),
          );
        },
      ),
    ];
  } else {
    let msg = $[0];
    return [
      msg,
      $effect.from((_) => { return $render.set_drawing($List$Empty$const); }),
    ];
  }
}

export function init(_) {
  let names = $data.initial_names();
  let name = $data.initial_active(names);
  let source = $data.source(name);
  let model = new Model(
    source,
    true,
    "",
    10,
    1.0,
    name,
    names,
    false,
    $football.new_game(),
  );
  let $ = redraw(model.shape_slider, source, model.speed);
  let output = $[0];
  let draw_effect = $[1];
  return [
    new Model(
      model.source,
      model.code_open,
      output,
      model.shape_slider,
      model.speed,
      model.drawing_name,
      model.drawing_names,
      model.football_mode,
      model.football_game,
    ),
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(draw_effect, $List$Empty$const),
      ),
    ),
  ];
}

function draw_football(game, rate) {
  let $ = run_source(10, $football.play_code(game.play));
  if ($ instanceof Ok) {
    let paths = $[0];
    return $effect.from(
      (_) => {
        $render.reset_clock();
        $render.set_speed(rate);
        return $render.set_drawing(
          $list.index_map(
            paths,
            (path, index) => {
              let _block;
              if (index === 0) {
                _block = "#facc15";
              } else if (index === 1) {
                _block = "#38bdf8";
              } else if (index === 2) {
                _block = "#c084fc";
              } else {
                _block = "#fb7185";
              }
              let color = _block;
              return $render.render_path(path, color);
            },
          ),
        );
      },
    );
  } else {
    return $effect.none();
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    $data.save(model.drawing_name, text, model.drawing_names);
    $data.set_active(model.drawing_name);
    let $ = redraw(model.shape_slider, text, model.speed);
    let output = $[0];
    let draw_effect = $[1];
    return [
      new Model(
        text,
        model.code_open,
        output,
        model.shape_slider,
        model.speed,
        model.drawing_name,
        model.drawing_names,
        model.football_mode,
        model.football_game,
      ),
      draw_effect,
    ];
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawing_name,
        model.drawing_names,
        model.football_mode,
        model.football_game,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShape) {
    let raw = msg[0];
    let $ = $int.parse(raw);
    if ($ instanceof Ok) {
      let value = $[0];
      let $1 = redraw(value, model.source, model.speed);
      let output = $1[0];
      let draw_effect = $1[1];
      return [
        new Model(
          model.source,
          model.code_open,
          output,
          value,
          model.speed,
          model.drawing_name,
          model.drawing_names,
          model.football_mode,
          model.football_game,
        ),
        draw_effect,
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let raw = msg[0];
    let _block;
    let $ = $float.parse(raw);
    if ($ instanceof Ok) {
      _block = $;
    } else {
      let $1 = $int.parse(raw);
      if ($1 instanceof Ok) {
        let value = $1[0];
        _block = new Ok($int.to_float(value));
      } else {
        _block = new Error(undefined);
      }
    }
    let parsed = _block;
    if (parsed instanceof Ok) {
      let rate = parsed[0];
      $render.set_speed(rate);
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          rate,
          model.drawing_name,
          model.drawing_names,
          model.football_mode,
          model.football_game,
        ),
        $effect.none(),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SelectDrawing) {
    let selection = msg[0];
    let $ = selection === "__new__";
    if ($) {
      let name = $data.prompt_drawing_name();
      let $1 = (name === "") || (name === "__new__");
      if ($1) {
        return [model, $effect.none()];
      } else {
        let _block;
        let $2 = $list.contains(model.drawing_names, name);
        if ($2) {
          _block = model.drawing_names;
        } else {
          _block = $list.append(
            model.drawing_names,
            listPrepend(name, $List$Empty$const),
          );
        }
        let names = _block;
        let code = $data.source(name);
        $data.save(name, code, names);
        $data.set_active(name);
        let $3 = redraw(model.shape_slider, code, model.speed);
        let output = $3[0];
        let draw_effect = $3[1];
        return [
          new Model(
            code,
            model.code_open,
            output,
            model.shape_slider,
            model.speed,
            name,
            names,
            model.football_mode,
            model.football_game,
          ),
          $effect.batch(
            listPrepend(
              $editor.mount(code, (var0) => { return new SetCode(var0); }),
              listPrepend(draw_effect, $List$Empty$const),
            ),
          ),
        ];
      }
    } else {
      let source = $data.source(selection);
      $data.set_active(selection);
      let $1 = redraw(model.shape_slider, source, model.speed);
      let output = $1[0];
      let draw_effect = $1[1];
      return [
        new Model(
          source,
          model.code_open,
          output,
          model.shape_slider,
          model.speed,
          selection,
          model.drawing_names,
          model.football_mode,
          model.football_game,
        ),
        $effect.batch(
          listPrepend(
            $editor.mount(source, (var0) => { return new SetCode(var0); }),
            listPrepend(draw_effect, $List$Empty$const),
          ),
        ),
      ];
    }
  } else if (msg instanceof ToggleFootball) {
    let $ = model.football_mode;
    if ($) {
      let $1 = redraw(model.shape_slider, model.source, model.speed);
      let draw_effect = $1[1];
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawing_name,
          model.drawing_names,
          false,
          model.football_game,
        ),
        draw_effect,
      ];
    } else {
      let game = $football.new_game();
      return [
        new Model(
          model.source,
          model.code_open,
          model.output,
          model.shape_slider,
          model.speed,
          model.drawing_name,
          model.drawing_names,
          true,
          game,
        ),
        draw_football(game, model.speed),
      ];
    }
  } else if (msg instanceof FootballPlay) {
    let play = msg[0];
    let game = $football.choose_play(model.football_game, play);
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawing_name,
        model.drawing_names,
        model.football_mode,
        game,
      ),
      draw_football(game, model.speed),
    ];
  } else if (msg instanceof FootballThrow) {
    let receiver = msg[0];
    let game = $football.pass_to(model.football_game, receiver);
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawing_name,
        model.drawing_names,
        model.football_mode,
        game,
      ),
      $effect.none(),
    ];
  } else {
    let game = $football.new_game();
    return [
      new Model(
        model.source,
        model.code_open,
        model.output,
        model.shape_slider,
        model.speed,
        model.drawing_name,
        model.drawing_names,
        model.football_mode,
        game,
      ),
      draw_football(game, model.speed),
    ];
  }
}

function football_panel(model) {
  let $ = model.football_mode;
  if ($) {
    let game = model.football_game;
    return $html.div(
      listPrepend(
        $attr.attribute(
          "style",
          "padding:12px; margin:8px; background:#10251e; color:#f8fafc; border:2px solid #d1a642; border-radius:12px;",
        ),
        $List$Empty$const,
      ),
      listPrepend(
        $html.h3(
          $List$Empty$const,
          listPrepend(
            $html.text("🏈 SHEDEUR MODE · 2-MINUTE DRILL"),
            $List$Empty$const,
          ),
        ),
        listPrepend(
          $html.p(
            $List$Empty$const,
            listPrepend(
              $html.text(
                ((("SHEDEUR " + $int.to_string(game.offense_score)) + " — ") + $int.to_string(
                  game.opponent_score,
                )) + " OPPONENT",
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.p(
              $List$Empty$const,
              listPrepend(
                $html.text(
                  ((((((("0:" + $int.to_string(game.seconds_left)) + " left · Down ") + $int.to_string(
                    game.down,
                  )) + " · ") + $int.to_string(game.yards_to_first)) + " to first · ") + $int.to_string(
                    game.yards_to_goal,
                  )) + " to TD",
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.p(
                $List$Empty$const,
                listPrepend(
                  $html.text("PLAYBOOK — " + game.play),
                  $List$Empty$const,
                ),
              ),
              listPrepend(
                $html.div(
                  $List$Empty$const,
                  listPrepend(
                    $html.button(
                      listPrepend(
                        $event.on_click(new FootballPlay("Slants")),
                        $List$Empty$const,
                      ),
                      listPrepend($html.text("Slants"), $List$Empty$const),
                    ),
                    listPrepend(
                      $html.button(
                        listPrepend(
                          $event.on_click(new FootballPlay("Four Verticals")),
                          $List$Empty$const,
                        ),
                        listPrepend(
                          $html.text("Four Verticals"),
                          $List$Empty$const,
                        ),
                      ),
                      listPrepend(
                        $html.button(
                          listPrepend(
                            $event.on_click(new FootballPlay("Hail Mary")),
                            $List$Empty$const,
                          ),
                          listPrepend(
                            $html.text("Hail Mary"),
                            $List$Empty$const,
                          ),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.p(
                    $List$Empty$const,
                    listPrepend(
                      $html.text($football.coverage_hint(game.play)),
                      $List$Empty$const,
                    ),
                  ),
                  listPrepend(
                    $html.div(
                      $List$Empty$const,
                      listPrepend(
                        $html.button(
                          listPrepend(
                            $event.on_click(new FootballThrow(1)),
                            $List$Empty$const,
                          ),
                          listPrepend(
                            $html.text("Throw WR1 🟡"),
                            $List$Empty$const,
                          ),
                        ),
                        listPrepend(
                          $html.button(
                            listPrepend(
                              $event.on_click(new FootballThrow(2)),
                              $List$Empty$const,
                            ),
                            listPrepend(
                              $html.text("Throw WR2 🔵"),
                              $List$Empty$const,
                            ),
                          ),
                          listPrepend(
                            $html.button(
                              listPrepend(
                                $event.on_click(new FootballThrow(3)),
                                $List$Empty$const,
                              ),
                              listPrepend(
                                $html.text("Throw Slot 🟣"),
                                $List$Empty$const,
                              ),
                            ),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                    listPrepend(
                      $html.p(
                        $List$Empty$const,
                        listPrepend($html.text(game.status), $List$Empty$const),
                      ),
                      listPrepend(
                        $html.div(
                          $List$Empty$const,
                          listPrepend(
                            $html.button(
                              listPrepend(
                                $event.on_click(Msg$FootballReset$const),
                                $List$Empty$const,
                              ),
                              listPrepend(
                                $html.text("Reset drive"),
                                $List$Empty$const,
                              ),
                            ),
                            listPrepend(
                              $html.button(
                                listPrepend(
                                  $event.on_click(Msg$ToggleFootball$const),
                                  $List$Empty$const,
                                ),
                                listPrepend(
                                  $html.text("Exit Shedeur Mode"),
                                  $List$Empty$const,
                                ),
                              ),
                              $List$Empty$const,
                            ),
                          ),
                        ),
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  } else {
    return $html.button(
      listPrepend($event.on_click(Msg$ToggleFootball$const), $List$Empty$const),
      listPrepend(
        $html.text("🏈 Launch SHEDEUR MODE — 2-Minute Drill"),
        $List$Empty$const,
      ),
    );
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  let _block;
  let $ = model.football_mode;
  if ($) {
    _block = "position:absolute; top:16px; left:16px; width:280px; z-index:100; max-height:85vh; overflow-y:auto;";
  } else {
    _block = "position:absolute; top:16px; right:16px; z-index:100;";
  }
  let football_style = _block;
  let _block$1;
  let $1 = model.football_mode;
  if ($1) {
    _block$1 = "display:none;";
  } else {
    _block$1 = "position:absolute; top:16px; left:16px; z-index:50; display:flex; align-items:center; gap:12px; padding:12px; background:#151d2c; border-radius:12px;";
  }
  let controls_style = _block$1;
  let _block$2;
  let $2 = model.football_mode;
  if ($2) {
    _block$2 = "background:repeating-linear-gradient(90deg, #14532d 0px, #14532d 48px, #166534 48px, #166534 96px); border:3px solid white;";
  } else {
    _block$2 = "";
  }
  let canvas_style = _block$2;
  let _block$3;
  let $3 = model.football_mode;
  if ($3) {
    _block$3 = "display:none;";
  } else {
    let $4 = model.output === "";
    if ($4) {
      _block$3 = "display:none;";
    } else {
      _block$3 = "position:absolute; bottom:16px; right:16px; max-width:360px; max-height:160px; overflow:auto; padding:12px; background:#1b2233;";
    }
  }
  let output_style = _block$3;
  return $html.div(
    listPrepend(
      $attr.class$("canvas-area"),
      listPrepend(
        $attr.attribute("style", "position:relative;"),
        $List$Empty$const,
      ),
    ),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        $html.div(
          listPrepend(
            $attr.attribute("style", football_style),
            $List$Empty$const,
          ),
          listPrepend(football_panel(model), $List$Empty$const),
        ),
        listPrepend(
          $html.div(
            listPrepend(
              $attr.attribute("style", controls_style),
              $List$Empty$const,
            ),
            listPrepend(
              $html.select(
                listPrepend(
                  $attr.attribute("data-test-id", "drawing-select"),
                  listPrepend(
                    $attr.value(model.drawing_name),
                    listPrepend(
                      $event.on_change(
                        (var0) => { return new SelectDrawing(var0); },
                      ),
                      $List$Empty$const,
                    ),
                  ),
                ),
                $list.append(
                  $list.map(
                    model.drawing_names,
                    (name) => {
                      return $html.option(
                        listPrepend(
                          $attr.value(name),
                          listPrepend(
                            $attr.selected(name === model.drawing_name),
                            $List$Empty$const,
                          ),
                        ),
                        name,
                      );
                    },
                  ),
                  listPrepend(
                    $html.option(
                      listPrepend($attr.value("__new__"), $List$Empty$const),
                      "+ New drawing...",
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.attribute("type", "range"),
                    listPrepend(
                      $attr.attribute("min", "-100"),
                      listPrepend(
                        $attr.attribute("max", "100"),
                        listPrepend(
                          $attr.attribute("step", "1"),
                          listPrepend(
                            $attr.attribute("data-test-id", "shape-slider"),
                            listPrepend(
                              $attr.value($int.to_string(model.shape_slider)),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetShape(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.attribute("type", "range"),
                      listPrepend(
                        $attr.attribute("min", "-5"),
                        listPrepend(
                          $attr.attribute("max", "5"),
                          listPrepend(
                            $attr.attribute("step", "0.1"),
                            listPrepend(
                              $attr.attribute("data-test-id", "speed-slider"),
                              listPrepend(
                                $attr.value($float.to_string(model.speed)),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => { return new SetSpeed(var0); },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.canvas(
              listPrepend(
                $attr.id("animation-canvas"),
                listPrepend(
                  $attr.class$("canvas"),
                  listPrepend(
                    $attr.attribute("style", canvas_style),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              $html.pre(
                listPrepend(
                  $attr.class$("output"),
                  listPrepend(
                    $attr.attribute("style", output_style),
                    $List$Empty$const,
                  ),
                ),
                listPrepend($html.text(model.output), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      607,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 15843,
        end: 15892,
        pattern_start: 15854,
        pattern_end: 15859
      }
    )
  }
  return undefined;
}
