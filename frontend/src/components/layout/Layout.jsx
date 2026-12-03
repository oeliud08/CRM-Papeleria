import Sidebar from './Sidebar'
import './layout.css'

const Layout = ({active, onSelect, children}) => {
  return (
    <div className="layout">   
        <Sidebar active={active} onSelect={onSelect} /> 
        <main className="layout-main">
          {children}
        </main>
    </div>
    )
}

export default Layout