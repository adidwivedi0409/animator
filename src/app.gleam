//// Animator -- an application for program-generated drawings.

import football
import builtins
import gleam/list
import gleam/int
import data
import gleam/float
import render
import drawing
import editor
import errors
import gleam/result
import gleam/string
import lustre
import lustre/attribute as attr
import lustre/effect.{type Effect}
import lustre/element.{type Element}
import lustre/element/html
import lustre/event
import parser
import shape.{type Path}

/// Your app's public address, once you've deployed it in Problem 13, such as
/// "https://your-username.github.io/animator/".
pub const public_url = "https://adidwivedi0409.github.io/animator/"

/// Set to True if you would like your app's URL included in the course gallery.
pub const include_app_in_gallery = True

/// A link to your video from Problem 14, which anyone with the link can watch.
pub const video_url = "https://drive.google.com/file/d/1J1CokMQ4VtxIdQf-URnHu7sNV8zopReH/view?usp=sharing"

/// Set to True if you would like your video included in the course gallery.
pub const include_video_in_gallery = False

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n"

// ── Model ──────────────────────────────────────────────────────────────────────

pub type Model {
  Model(
    source: String,
    code_open: Bool,
    output: String,
    shape_slider: Int,
    speed: Float,
    drawing_name: String,
    drawing_names: List(String),
    football_mode: Bool,
    football_game: football.Game,
  )
}

pub type Msg {
  SetCode(String)
  ToggleCode
  SetShape(String)
  SetSpeed(String)
  SelectDrawing(String)
  ToggleFootball
  FootballPlay(String)
  FootballThrow(Int)
  FootballReset
}

// ── Init ───────────────────────────────────────────────────────────────────────



pub fn init(_flags: Nil) -> #(Model, Effect(Msg)) {
  let names = data.initial_names()
  let name = data.initial_active(names)
  let source = data.source(name)

  let model = Model(
    source: source,
    code_open: True,
    output: "",
    shape_slider: 10,
    speed: 1.0,
    drawing_name: name,
    drawing_names: names,
    football_mode: False,
    football_game: football.new_game(),
  )

  let #(output, draw_effect) =
    redraw(model.shape_slider, source, model.speed)

  #(
    Model(..model, output: output),
    effect.batch([
      editor.mount(source, SetCode),
      draw_effect,
    ]),
  )
}



// Parse and evaluate a draw function at the given shape-slider value, returning
// the rendered paths on success, or a human-readable message on failure.
fn run_source(shape_slider: Int, source: String) -> Result(List(Path), String) {
  case parser.parse_program(source, builtins.global_frame()) {
    Error(msg) -> Error(msg)
    Ok(program) ->
      drawing.try_draw(shape_slider, program)
      // Convert Error(EvalError) to Error(String) with a useful error message.
      |> result.map_error(errors.error_message)
  }
}

// ── Update ─────────────────────────────────────────────────────────────────────


fn redraw(
  shape_slider: Int,
  source: String,
  rate: Float,
) -> #(String, Effect(Msg)) {
  case run_source(shape_slider, source) {
    Ok(paths) -> #(
      "",
      effect.from(fn(_dispatch) {
        render.set_speed(rate)
        render.set_drawing(
          list.map(paths, fn(path) {
            render.render_path(path, "#4f8edc")
          }),
        )
      }),
    )

    Error(msg) -> #(
      msg,
      effect.from(fn(_dispatch) {
        render.set_drawing([])
      }),
    )
  }
}



fn draw_football(game: football.Game, rate: Float) -> Effect(Msg) {
  case run_source(10, football.play_code(game.play)) {
    Ok(paths) ->
      effect.from(fn(_dispatch) {
        render.reset_clock()
        render.set_speed(rate)
        render.set_drawing(
          list.index_map(paths, fn(path, index) {
            let color = case index {
              0 -> "#facc15"
              1 -> "#38bdf8"
              2 -> "#c084fc"
              _ -> "#fb7185"
            }

            render.render_path(path, color)
          }),
        )
      })

    Error(_) -> effect.none()
  }
}

pub fn update(model: Model, msg: Msg) -> #(Model, Effect(Msg)) {
  case msg {

ToggleFootball -> {
  case model.football_mode {
    True -> {
      let #(_output, draw_effect) =
        redraw(model.shape_slider, model.source, model.speed)

      #(Model(..model, football_mode: False), draw_effect)
    }

    False -> {
      let game = football.new_game()

      #(
        Model(
          ..model,
          football_mode: True,
          football_game: game,
        ),
        draw_football(game, model.speed),
      )
    }
  }
}

FootballPlay(play) -> {
  let game = football.choose_play(model.football_game, play)

  #(
    Model(..model, football_game: game),
    draw_football(game, model.speed),
  )
}

FootballThrow(receiver) -> {
  let game = football.pass_to(model.football_game, receiver)

  #(
    Model(..model, football_game: game),
    effect.none(),
  )
}

FootballReset -> {
  let game = football.new_game()

  #(
    Model(..model, football_game: game),
    draw_football(game, model.speed),
  )
}

    ToggleCode ->
      #(
        Model(..model, code_open: !model.code_open),
        effect.none(),
      )

    
SetCode(text) -> {
  data.save(model.drawing_name, text, model.drawing_names)
  data.set_active(model.drawing_name)

  let #(output, draw_effect) =
    redraw(model.shape_slider, text, model.speed)

  #(
    Model(..model, source: text, output: output),
    draw_effect,
  )
}


    SetShape(raw) -> {
      case int.parse(raw) {
        Ok(value) -> {
          let #(output, draw_effect) =
            redraw(value, model.source, model.speed)

          #(
            Model(
              ..model,
              shape_slider: value,
              output: output,
            ),
            draw_effect,
          )
        }

        Error(_) -> #(model, effect.none())
      }
    }

    
SetSpeed(raw) -> {
  let parsed = case float.parse(raw) {
    Ok(rate) -> Ok(rate)
    Error(_) -> {
      case int.parse(raw) {
        Ok(value) -> Ok(int.to_float(value))
        Error(_) -> Error(Nil)
      }
    }
  }

  case parsed {
    Ok(rate) -> {
      render.set_speed(rate)
      #(
        Model(..model, speed: rate),
        effect.none(),
      )
    }
    Error(_) -> #(model, effect.none())
  }
}


    SelectDrawing(selection) -> {
      case selection == "__new__" {
        True -> {
          let name = data.prompt_drawing_name()

          case name == "" || name == "__new__" {
            True -> #(model, effect.none())

            False -> {
              let names =
                case list.contains(model.drawing_names, name) {
                  True -> model.drawing_names
                  False -> list.append(model.drawing_names, [name])
                }

              let code = data.source(name)
              data.save(name, code, names)
              data.set_active(name)
              let #(output, draw_effect) =
                redraw(model.shape_slider, code, model.speed)

              #(
                Model(
                  ..model,
                  drawing_name: name,
                  drawing_names: names,
                  source: code,
                  output: output,
                ),
                effect.batch([
                  editor.mount(code, SetCode),
                  draw_effect,
                ]),
              )
            }
          }
        }

        False -> {
          let source = data.source(selection)
          data.set_active(selection)

          let #(output, draw_effect) =
            redraw(model.shape_slider, source, model.speed)

          #(
            Model(
              ..model,
              drawing_name: selection,
              source: source,
              output: output,
            ),
            effect.batch([
              editor.mount(source, SetCode),
              draw_effect,
            ]),
          )
        }
      }
    }
  }
}



// ── View ──────────────────────────────────────────────────────────────────
//
// Two side-by-side panes: the code editor on the left and its rendered output on
// the right. The code column can be hidden to expand the right pane.

pub fn view(model: Model) -> Element(Msg) {
  let app_class = case model.code_open {
    True -> "app"
    False -> "app code-hidden"
  }
  // The code column still exists even when hidden (CSS collapses it) so the
  // mounted CodeMirror editor keeps its state across show/hide.
  html.div([attr.class(app_class)], [
    html.div([attr.class("code-col")], [
      editor.view_panel(ToggleCode),
    ]),
    view_anim(model),
  ])
}


fn football_panel(model: Model) -> Element(Msg) {
  case model.football_mode {
    False ->
      html.button(
        [event.on_click(ToggleFootball)],
        [html.text("🏈 Launch SHEDEUR MODE — 2-Minute Drill")],
      )

    True -> {
      let game = model.football_game

      html.div(
        [
          attr.attribute(
            "style",
            "padding:12px; margin:8px; background:#10251e; color:#f8fafc; border:2px solid #d1a642; border-radius:12px;",
          ),
        ],
        [
          html.h3([], [
            html.text("🏈 SHEDEUR MODE · 2-MINUTE DRILL"),
          ]),

          html.p([], [
            html.text(
              "SHEDEUR " <> int.to_string(game.offense_score) <>
              " — " <> int.to_string(game.opponent_score) <>
              " OPPONENT",
            ),
          ]),

          html.p([], [
            html.text(
              "0:" <> int.to_string(game.seconds_left) <>
              " left · Down " <> int.to_string(game.down) <>
              " · " <> int.to_string(game.yards_to_first) <>
              " to first · " <> int.to_string(game.yards_to_goal) <>
              " to TD",
            ),
          ]),

          html.p([], [
            html.text("PLAYBOOK — " <> game.play),
          ]),

          html.div([], [
            html.button(
              [event.on_click(FootballPlay("Slants"))],
              [html.text("Slants")],
            ),
            html.button(
              [event.on_click(FootballPlay("Four Verticals"))],
              [html.text("Four Verticals")],
            ),
            html.button(
              [event.on_click(FootballPlay("Hail Mary"))],
              [html.text("Hail Mary")],
            ),
          ]),

          html.p([], [
            html.text(football.coverage_hint(game.play)),
          ]),

          html.div([], [
            html.button(
              [event.on_click(FootballThrow(1))],
              [html.text("Throw WR1 🟡")],
            ),
            html.button(
              [event.on_click(FootballThrow(2))],
              [html.text("Throw WR2 🔵")],
            ),
            html.button(
              [event.on_click(FootballThrow(3))],
              [html.text("Throw Slot 🟣")],
            ),
          ]),

          html.p([], [
            html.text(game.status),
          ]),

          html.div([], [
            html.button(
              [event.on_click(FootballReset)],
              [html.text("Reset drive")],
            ),
            html.button(
              [event.on_click(ToggleFootball)],
              [html.text("Exit Shedeur Mode")],
            ),
          ]),
        ],
      )
    }
  }
}


fn view_anim(model: Model) -> Element(Msg) {
  let football_style = case model.football_mode {
    True ->
      "position:absolute; top:16px; left:16px; width:280px; z-index:100; max-height:85vh; overflow-y:auto;"
    False ->
      "position:absolute; top:16px; right:16px; z-index:100;"
  }

  let controls_style = case model.football_mode {
    True -> "display:none;"
    False ->
      "position:absolute; top:16px; left:16px; z-index:50; display:flex; align-items:center; gap:12px; padding:12px; background:#151d2c; border-radius:12px;"
  }

  let canvas_style = case model.football_mode {
    True ->
      "background:repeating-linear-gradient(90deg, #14532d 0px, #14532d 48px, #166534 48px, #166534 96px); border:3px solid white;"
    False -> ""
  }

  let output_style = case model.football_mode {
    True -> "display:none;"
    False -> {
      case model.output == "" {
        True -> "display:none;"
        False ->
          "position:absolute; bottom:16px; right:16px; max-width:360px; max-height:160px; overflow:auto; padding:12px; background:#1b2233;"
      }
    }
  }

  html.div(
    [
      attr.class("canvas-area"),
      attr.attribute("style", "position:relative;"),
    ],
    [
      view_reveal_code(model),

      html.div(
        [attr.attribute("style", football_style)],
        [football_panel(model)],
      ),

      html.div(
        [attr.attribute("style", controls_style)],
        [
          html.select(
            [
              attr.attribute("data-test-id", "drawing-select"),
              attr.value(model.drawing_name),
              event.on_change(SelectDrawing),
            ],
            list.append(
              list.map(model.drawing_names, fn(name) {
                html.option(
                  [
                    attr.value(name),
                    attr.selected(name == model.drawing_name),
                  ],
                  name,
                )
              }),
              [
                html.option(
                  [attr.value("__new__")],
                  "+ New drawing...",
                ),
              ],
            ),
          ),

          html.input([
            attr.attribute("type", "range"),
            attr.attribute("min", "-100"),
            attr.attribute("max", "100"),
            attr.attribute("step", "1"),
            attr.attribute("data-test-id", "shape-slider"),
            attr.value(int.to_string(model.shape_slider)),
            event.on_input(SetShape),
          ]),

          html.input([
            attr.attribute("type", "range"),
            attr.attribute("min", "-5"),
            attr.attribute("max", "5"),
            attr.attribute("step", "0.1"),
            attr.attribute("data-test-id", "speed-slider"),
            attr.value(float.to_string(model.speed)),
            event.on_input(SetSpeed),
          ]),
        ],
      ),

      html.canvas([
        attr.id("animation-canvas"),
        attr.class("canvas"),
        attr.attribute("style", canvas_style),
      ]),

      html.pre(
        [
          attr.class("output"),
          attr.attribute("style", output_style),
        ],
        [html.text(model.output)],
      ),
    ],
  )
}


fn view_reveal_code(model: Model) -> Element(Msg) {
  case model.code_open {
    True -> element.none()
    False ->
      html.button(
        [
          attr.class("icon-btn reveal-code"),
          attr.attribute("title", "Show code"),
          event.on_click(ToggleCode),
        ],
        [html.text("⟩")],
      )
  }
}

// ── Main ───────────────────────────────────────────────────────────────────────

pub fn main() -> Nil {
  let app = lustre.application(init, update, view)
  let assert Ok(_) = lustre.start(app, "#app", Nil)
  Nil
}
