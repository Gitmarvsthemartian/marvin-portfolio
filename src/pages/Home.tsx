import Works from '../components/Works'
import logo from '../assets/logo.png';

function Home() {
  return (
    <div className="min-h-screen home-bg">
      <header className="text-center p-10">
      <img src={logo} alt="Marvin Crieta Logo" className="h-16 w-auto img-logo" />
        <p className="mt-2">WEB DEVELOPER | DESIGNER | GRAPHIC DESIGNER</p>
        <p>Based in Philippines</p>
      </header>

      <Works />

      <footer className="text-center p-5 text-sm text-gray-400">
        © 2024. marvincrieta.com
      </footer>
    </div>
  )
}

export default Home
