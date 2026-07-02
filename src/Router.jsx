 import {Link, Outlet} from 'react-router-dom'
 import "./router.css";

 export default function Navigation(){

  return (
        <div>
            <nav className="navbar">
                <ul className="nav-menu">
                    <li>
                        <Link className="nav-btn" to="/">
                            🏠 Accueil
                        </Link>
                    </li>

                    <li>
                        <Link className="nav-btn" to="/students">
                            📚 Liste des étudiants
                        </Link>
                    </li>
                </ul>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    )
 }