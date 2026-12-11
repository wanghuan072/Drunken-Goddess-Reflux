import { catalog } from "@/lib/data/catalog";
import { playerLevels, showdownLimits } from "@/lib/game-engine/story-limits";
import s from "@/style/page/wiki-data.module.css";

const drinksByStrength = [...catalog.drinks].sort((first, second) =>
  (first.abv ?? Infinity) - (second.abv ?? Infinity),
);

export function DrinkStrengthChart() {
  return <figure className={s.figure}>
    <figcaption>Compare the default ABV before Deceptions and card effects. Astaquila takes its value from Femme’s intoxication after the Astaquila rule halves it.</figcaption>
    <ul className={s.drinks}>
      {drinksByStrength.map(drink => {
        const negative = drink.abv !== undefined && drink.abv < 0;
        return <li key={drink.slug}>
          <a href={"#" + drink.slug}>{drink.name}</a>
          {drink.abv !== undefined && <span className={s.track} aria-hidden="true">
            <span className={negative ? s.negative : s.positive} style={{width:`${Math.abs(drink.abv) / 12 * 100}%`}}/>
          </span>}
          <strong className={negative ? s.cool : undefined}>{drink.abv === undefined ? "Variable" : `${drink.abv < 0 ? "−" : "+"}${Math.abs(drink.abv)} ABV`}</strong>
        </li>;
      })}
    </ul>
  </figure>;
}

export function PlayerLevelTable() {
  return <>
    <p>The intoxication you build up by drinking earns player experience. The Straight and Strong columns give the experience needed for each level increase. Your starting hand, hand limit, lives and number of soul choices change as you level up.</p>
    <div className={s.tableWrap} tabIndex={0} role="region" aria-label="Player LEVEL progression table">
      <table className={s.levelTable}>
        <thead><tr><th scope="col">Level</th><th scope="col">Straight XP</th><th scope="col">Strong XP</th><th scope="col">Intoxication limit</th><th scope="col">Starting cards</th><th scope="col">Hand limit</th><th scope="col">Lives</th><th scope="col">Soul choices</th></tr></thead>
        <tbody>{playerLevels.map(level => <tr key={level.level}>
          <th scope="row">{level.level}</th><td>{level.advance}</td><td>{level.advanceStrong}</td><td>{level.limit}</td><td>{level.startingCards}</td><td>{level.maxHand}</td><td>{level.lives}</td><td>{level.offeredSouls}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </>;
}

const ticks = [1, 25, 50, 75, showdownLimits.length];
const maximum = Math.max(...showdownLimits);

export function ShowdownCurve() {
  return <figure className={s.figure}>
    <figcaption>Femme’s Straight limit rises from {showdownLimits[0]} in round 1 to {maximum} in round {showdownLimits.length}. Enter a round in the planner below to see its exact limit and Overkill target.</figcaption>
    <div className={s.curve} aria-hidden="true">
      {showdownLimits.map((limit, index) => <span key={index} title={`Round ${index + 1} · ${limit}`} style={{height:`${limit / maximum * 100}%`}}/>)}
    </div>
    <div className={s.ticks} aria-hidden="true">{ticks.map(round => <span key={round}>{round}</span>)}</div>
  </figure>;
}
