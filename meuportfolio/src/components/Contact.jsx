import "./Contact.css"

function Contact(){
    return(
        <section className="contact"
        id="Contact">

            <h2>Contato</h2>

            <form>

                <input type="text" placeholder="Nome"/>
                <input type="email" placeholder="Email"/>
                <textarea placeholder="Mensagem"></textarea>

                <button>Enviar</button>

            </form>

        </section>
    )
}

export default Contact