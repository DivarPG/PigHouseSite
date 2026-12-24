import "./Hero.css";
import { Link } from "react-router-dom";
import { PigArt } from "../PigArt/PigArt";
export function Hero() {
  return (
    <section className="hero intro">
      <div>
        <h1>Всё о хрюшах</h1>
        <p>
          Мини-пиги умные, чистоплотные и очень любопытные. Знакомьтесь с ними
          поближе.
        </p>
        <Link className="btn" to="/pigs">
          Смотреть хрюш
        </Link>
      </div>
      <PigArt className="hero__art" />
    </section>
  );
}
