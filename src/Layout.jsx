
import Footer from './components/Footer/Footer'
import Navbar from './components/Navbar/Navbar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>{/*   it is used to display the children routes componenet */}
        <Footer/>
    </div>
  )
}
export default Layout
