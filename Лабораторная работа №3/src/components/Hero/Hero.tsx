import "../Buttons/Buttons.css";
import "./Hero.css";
import heroPig from "../../assets/hero-pig.svg";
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
          <a className="btn" href="/pigs">
            Смотреть хрюш
          </a>
        </div>

        <img className="hero__art" src={heroPig} alt="" />
      </section>
    </>
  );
};
