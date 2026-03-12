import "./Gallery.css"

function Gallery(){
    return(
        <section className="gallery"
        id="Gallery">

            <h2>Meus Serviços</h2>

            <div className="cards">

                <div className="card">Desenvolvimento Web:
                    Criação de sites e aplicações modernas com React, 
                    Next.js e tecnologias de ponta. </div>
                <div className="card">Back-end & APIs: Arquitetura de APIs REST e GraphQL com Node.js, 
                    Python e bancos de dados robustos.</div>
                <div className="card">Consultoria Técnica: Análise e melhoria de projetos existentes, 
                    code review e orientação estratégica.</div>

            </div>

        </section>
    )
}

export default Gallery