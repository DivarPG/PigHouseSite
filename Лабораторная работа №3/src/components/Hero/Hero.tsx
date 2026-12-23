import "../Buttons/Buttons.css";
import "./Hero.css";
import heroPig from "../../assets/hero-pig.svg";
import { routes } from "../../utils/Routes.ts";
import { Link } from "react-router";
export const Hero = () => {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Всё о хрюшах</h1>
          <p>
            Мини-пиги умные, чистоплотные и очень любопытные. Знакомьтесь с ними
            поближе.
          </p>
          <Link className="btn" to={routes.placesCatalogPage}>
            Смотреть хрюш
          </Link>
        </div>

        <img className="hero__art" src={heroPig} alt="" />
      </section>
    </>
  );
};
