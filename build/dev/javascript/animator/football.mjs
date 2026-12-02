//# sourceMappingURL=football.mjs.map
import { CustomType as $CustomType } from "./gleam.mjs";

export class Game extends $CustomType {
  constructor(play, offense_score, opponent_score, seconds_left, down, yards_to_first, yards_to_goal, status, finished) {
    super();
    this.play = play;
    this.offense_score = offense_score;
    this.opponent_score = opponent_score;
    this.seconds_left = seconds_left;
    this.down = down;
    this.yards_to_first = yards_to_first;
    this.yards_to_goal = yards_to_goal;
    this.status = status;
    this.finished = finished;
  }
}
export const Game$Game = (play, offense_score, opponent_score, seconds_left, down, yards_to_first, yards_to_goal, status, finished) =>
  new Game(play,
  offense_score,
  opponent_score,
  seconds_left,
  down,
  yards_to_first,
  yards_to_goal,
  status,
  finished);
export const Game$isGame = (value) => value instanceof Game;
export const Game$Game$play = (value) => value.play;
export const Game$Game$0 = (value) => value.play;
export const Game$Game$offense_score = (value) => value.offense_score;
export const Game$Game$1 = (value) => value.offense_score;
export const Game$Game$opponent_score = (value) => value.opponent_score;
export const Game$Game$2 = (value) => value.opponent_score;
export const Game$Game$seconds_left = (value) => value.seconds_left;
export const Game$Game$3 = (value) => value.seconds_left;
export const Game$Game$down = (value) => value.down;
export const Game$Game$4 = (value) => value.down;
export const Game$Game$yards_to_first = (value) => value.yards_to_first;
export const Game$Game$5 = (value) => value.yards_to_first;
export const Game$Game$yards_to_goal = (value) => value.yards_to_goal;
export const Game$Game$6 = (value) => value.yards_to_goal;
export const Game$Game$status = (value) => value.status;
export const Game$Game$7 = (value) => value.status;
export const Game$Game$finished = (value) => value.finished;
export const Game$Game$8 = (value) => value.finished;

export function new_game() {
  return new Game(
    "Slants",
    17,
    21,
    24,
    1,
    10,
    35,
    "Down 4. 24 seconds. Pick a play, read the coverage, and make the throw.",
    false,
  );
}

export function coverage_hint(play) {
  if (play === "Slants") {
    return "Defense shows inside pressure. Look for the quick slant behind the rush.";
  } else if (play === "Four Verticals") {
    return "Two deep safeties. One receiver might split the coverage.";
  } else if (play === "Hail Mary") {
    return "Everyone goes deep. High risk, but a chance to steal the game.";
  } else {
    return "Select a play and read the coverage.";
  }
}

export function choose_play(game, play) {
  let $ = game.finished;
  if ($) {
    return game;
  } else {
    return new Game(
      play,
      game.offense_score,
      game.opponent_score,
      game.seconds_left,
      game.down,
      game.yards_to_first,
      game.yards_to_goal,
      coverage_hint(play),
      game.finished,
    );
  }
}

export function receiver_name(receiver) {
  if (receiver === 1) {
    return "WR1";
  } else if (receiver === 2) {
    return "WR2";
  } else {
    return "Slot";
  }
}

function outcome(play, receiver) {
  if (play === "Slants") {
    if (receiver === 1) {
      return [12, "DOT! The slant breaks free for a 12-yard completion."];
    } else if (receiver === 2) {
      return [0, "Broken up. The corner jumps the route."];
    } else if (receiver === 3) {
      return [-1, "INTERCEPTED! The linebacker reads your eyes."];
    } else {
      return [0, "Incomplete pass."];
    }
  } else if (play === "Four Verticals") {
    if (receiver === 1) {
      return [18, "Nice ball between zones! An 18-yard gain."];
    } else if (receiver === 2) {
      return [35, "What a throw! A 35-yard strike down the seam!"];
    } else if (receiver === 3) {
      return [0, "Too much air. Incomplete down the sideline."];
    } else {
      return [0, "Incomplete pass."];
    }
  } else if (play === "Hail Mary") {
    if (receiver === 1) {
      return [0, "The jump ball falls incomplete."];
    } else if (receiver === 2) {
      return [-1, "Picked off in triple coverage."];
    } else if (receiver === 3) {
      return [40, "UNBELIEVABLE! The slot wins the jump ball!"];
    } else {
      return [0, "Incomplete pass."];
    }
  } else {
    return [0, "Incomplete pass."];
  }
}

export function pass_to(game, receiver) {
  let $ = game.finished;
  if ($) {
    return game;
  } else {
    let $1 = outcome(game.play, receiver);
    let yards = $1[0];
    let message = $1[1];
    let _block;
    let $2 = game.seconds_left > 6;
    if ($2) {
      _block = game.seconds_left - 6;
    } else {
      _block = 0;
    }
    let time_left = _block;
    if (yards === -1) {
      return new Game(
        game.play,
        game.offense_score,
        game.opponent_score,
        time_left,
        game.down,
        game.yards_to_first,
        game.yards_to_goal,
        message + " Turnover. The drive is over.",
        true,
      );
    } else {
      let $3 = yards >= game.yards_to_goal;
      if ($3) {
        return new Game(
          game.play,
          game.offense_score + 7,
          game.opponent_score,
          time_left,
          game.down,
          game.yards_to_first,
          0,
          message + " TOUCHDOWN! Shedeur wins it 24–21!",
          true,
        );
      } else {
        let _block$1;
        let $4 = yards >= game.yards_to_first;
        if ($4) {
          _block$1 = 1;
        } else {
          _block$1 = game.down + 1;
        }
        let next_down = _block$1;
        let _block$2;
        let $5 = yards >= game.yards_to_first;
        if ($5) {
          _block$2 = 10;
        } else {
          _block$2 = game.yards_to_first - yards;
        }
        let next_first = _block$2;
        let next_goal = game.yards_to_goal - yards;
        let finished = (time_left === 0) || (next_down > 4);
        let _block$3;
        if (finished) {
          _block$3 = message + " Out of chances. Game over.";
        } else {
          _block$3 = message + " Choose the next play.";
        }
        let new_status = _block$3;
        return new Game(
          game.play,
          game.offense_score,
          game.opponent_score,
          time_left,
          next_down,
          next_first,
          next_goal,
          new_status,
          finished,
        );
      }
    }
  }
}

export function play_code(loop$play) {
  while (true) {
    let play = loop$play;
    if (play === "Slants") {
      return (((((("fn draw(shape_slider: Int) -> List(Path) {\n" + "  [\n") + "    Path(Line(Point(-160, -130), Point(-25, 40)), 0, 65, 3),\n") + "    Path(Line(Point(0, -130), Point(105, 25)), 0, 65, 3),\n") + "    Path(Line(Point(155, -130), Point(40, 50)), 0, 65, 3),\n") + "    Path(Line(Point(-80, 120), Point(-50, 15)), 0, 65, 2),\n") + "    Path(Line(Point(95, 130), Point(70, 0)), 0, 65, 2)\n") + "  ]\n}\n";
    } else if (play === "Four Verticals") {
      return (((((("fn draw(shape_slider: Int) -> List(Path) {\n" + "  [\n") + "    Path(Line(Point(-150, -140), Point(-150, 145)), 0, 65, 3),\n") + "    Path(Line(Point(0, -140), Point(0, 150)), 0, 65, 3),\n") + "    Path(Line(Point(150, -140), Point(150, 145)), 0, 65, 3),\n") + "    Path(Line(Point(-50, 125), Point(-85, 0)), 0, 65, 2),\n") + "    Path(Line(Point(55, 125), Point(80, 0)), 0, 65, 2)\n") + "  ]\n}\n";
    } else if (play === "Hail Mary") {
      return (((((("fn draw(shape_slider: Int) -> List(Path) {\n" + "  [\n") + "    Path(Line(Point(-150, -140), Point(-65, 180)), 0, 65, 3),\n") + "    Path(Line(Point(0, -140), Point(0, 180)), 0, 65, 3),\n") + "    Path(Line(Point(150, -140), Point(65, 180)), 0, 65, 3),\n") + "    Path(Line(Point(-110, 160), Point(0, 70)), 0, 65, 2),\n") + "    Path(Line(Point(110, 160), Point(0, 70)), 0, 65, 2)\n") + "  ]\n}\n";
    } else {
      loop$play = "Slants";
    }
  }
}
