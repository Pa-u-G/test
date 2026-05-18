import Navbar from "../../components/tienda/navbarTienda/Navbar";
import './Main_layout_tienda.scss';
import SplashCursor from './SplashCursor'

function MainLayout({ children }) {
  return (
    <div className="divTienda">

      <Navbar />

      <div className="divMain">


        <main>
          {children}
        </main>

      </div>

    </div>
  );
}

export default MainLayout;
