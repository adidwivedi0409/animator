
//// SHEDEUR MODE — Two-Minute Drill

pub type Game {
  Game(
    play: String,
    offense_score: Int,
    opponent_score: Int,
    seconds_left: Int,
    down: Int,
    yards_to_first: Int,
    yards_to_goal: Int,
    status: String,
    finished: Bool,
  )
}

pub fn new_game() -> Game {
  Game(
    play: "Slants",
    offense_score: 17,
    opponent_score: 21,
    seconds_left: 24,
    down: 1,
    yards_to_first: 10,
    yards_to_goal: 35,
    status: "Down 4. 24 seconds. Pick a play, read the coverage, and make the throw.",
    finished: False,
  )
}

pub fn choose_play(game: Game, play: String) -> Game {
  case game.finished {
    True -> game
    False -> Game(..game, play: play, status: coverage_hint(play))
  }
}

pub fn coverage_hint(play: String) -> String {
  case play {
    "Slants" ->
      "Defense shows inside pressure. Look for the quick slant behind the rush."

    "Four Verticals" ->
      "Two deep safeties. One receiver might split the coverage."

    "Hail Mary" ->
      "Everyone goes deep. High risk, but a chance to steal the game."

    _ -> "Select a play and read the coverage."
  }
}

pub fn receiver_name(receiver: Int) -> String {
  case receiver {
    1 -> "WR1"
    2 -> "WR2"
    _ -> "Slot"
  }
}

fn outcome(play: String, receiver: Int) -> #(Int, String) {
  case play, receiver {
    "Slants", 1 ->
      #(12, "DOT! The slant breaks free for a 12-yard completion.")

    "Slants", 2 ->
      #(0, "Broken up. The corner jumps the route.")

    "Slants", 3 ->
      #(-1, "INTERCEPTED! The linebacker reads your eyes.")

    "Four Verticals", 1 ->
      #(18, "Nice ball between zones! An 18-yard gain.")

    "Four Verticals", 2 ->
      #(35, "What a throw! A 35-yard strike down the seam!")

    "Four Verticals", 3 ->
      #(0, "Too much air. Incomplete down the sideline.")

    "Hail Mary", 1 ->
      #(0, "The jump ball falls incomplete.")

    "Hail Mary", 2 ->
      #(-1, "Picked off in triple coverage.")

    "Hail Mary", 3 ->
      #(40, "UNBELIEVABLE! The slot wins the jump ball!")

    _, _ -> #(0, "Incomplete pass.")
  }
}

pub fn pass_to(game: Game, receiver: Int) -> Game {
  case game.finished {
    True -> game

    False -> {
      let #(yards, message) = outcome(game.play, receiver)

      let time_left = case game.seconds_left > 6 {
        True -> game.seconds_left - 6
        False -> 0
      }

      case yards {
        -1 ->
          Game(
            ..game,
            seconds_left: time_left,
            status: message <> " Turnover. The drive is over.",
            finished: True,
          )

        _ -> {
          case yards >= game.yards_to_goal {
            True ->
              Game(
                ..game,
                seconds_left: time_left,
                yards_to_goal: 0,
                offense_score: game.offense_score + 7,
                status: message <> " TOUCHDOWN! Shedeur wins it 24–21!",
                finished: True,
              )

            False -> {
              let next_down = case yards >= game.yards_to_first {
                True -> 1
                False -> game.down + 1
              }

              let next_first = case yards >= game.yards_to_first {
                True -> 10
                False -> game.yards_to_first - yards
              }

              let next_goal = game.yards_to_goal - yards
              let finished = time_left == 0 || next_down > 4

              let new_status = case finished {
                True -> message <> " Out of chances. Game over."
                False -> message <> " Choose the next play."
              }

              Game(
                ..game,
                seconds_left: time_left,
                down: next_down,
                yards_to_first: next_first,
                yards_to_goal: next_goal,
                status: new_status,
                finished: finished,
              )
            }
          }
        }
      }
    }
  }
}

pub fn play_code(play: String) -> String {
  case play {
    "Slants" ->
      "fn draw(shape_slider: Int) -> List(Path) {\n" <>
      "  [\n" <>
      "    Path(Line(Point(-160, -130), Point(-25, 40)), 0, 65, 3),\n" <>
      "    Path(Line(Point(0, -130), Point(105, 25)), 0, 65, 3),\n" <>
      "    Path(Line(Point(155, -130), Point(40, 50)), 0, 65, 3),\n" <>
      "    Path(Line(Point(-80, 120), Point(-50, 15)), 0, 65, 2),\n" <>
      "    Path(Line(Point(95, 130), Point(70, 0)), 0, 65, 2)\n" <>
      "  ]\n}\n"

    "Four Verticals" ->
      "fn draw(shape_slider: Int) -> List(Path) {\n" <>
      "  [\n" <>
      "    Path(Line(Point(-150, -140), Point(-150, 145)), 0, 65, 3),\n" <>
      "    Path(Line(Point(0, -140), Point(0, 150)), 0, 65, 3),\n" <>
      "    Path(Line(Point(150, -140), Point(150, 145)), 0, 65, 3),\n" <>
      "    Path(Line(Point(-50, 125), Point(-85, 0)), 0, 65, 2),\n" <>
      "    Path(Line(Point(55, 125), Point(80, 0)), 0, 65, 2)\n" <>
      "  ]\n}\n"

    "Hail Mary" ->
      "fn draw(shape_slider: Int) -> List(Path) {\n" <>
      "  [\n" <>
      "    Path(Line(Point(-150, -140), Point(-65, 180)), 0, 65, 3),\n" <>
      "    Path(Line(Point(0, -140), Point(0, 180)), 0, 65, 3),\n" <>
      "    Path(Line(Point(150, -140), Point(65, 180)), 0, 65, 3),\n" <>
      "    Path(Line(Point(-110, 160), Point(0, 70)), 0, 65, 2),\n" <>
      "    Path(Line(Point(110, 160), Point(0, 70)), 0, 65, 2)\n" <>
      "  ]\n}\n"

    _ -> play_code("Slants")
  }
}
