import "./Navbar.css"

function NavBar(){
    return(
        <nav className="navbar">

            <h2>Meu Portfólio</h2>

            <ul>
                <li>
                    <a href="#Hero">Home</a>
                </li>

                 <li>
                    <a href="#Gallery">Serviços</a>
                 </li>

                 <li>
                    <a href="#About">Sobre</a>
                 </li>

                 <li>
                    <a href="#Contact">Contato</a>
                 </li>
            </ul>

        </nav>
    )
}

export default NavBar