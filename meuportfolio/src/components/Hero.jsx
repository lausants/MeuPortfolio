import "./Hero.css"
import foto from "../img/foto.jpeg"

function Hero(){
  return(
    <section className="hero"
    id="Hero">

      <img src={foto} alt="perfil"/>

      <div>
        <h1>Olá, eu sou Laura</h1>
        <p>Estudante de desenvolvimento de sistemas</p>
      </div>

    </section>
  )
}

export default Hero