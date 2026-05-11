import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = () => {
    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>
                <ul className={styles.link}>
                    <li><Link to="/"></Link>Home</li>
                    <li><Link to="/sobre">Sobre</Link></li>
                    <li><Link to="/servicos">Serviços</Link></li>
                    <li><Link to="/contato">Contato</Link></li>
                    <li><Link to="/extra">Blog</Link></li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;