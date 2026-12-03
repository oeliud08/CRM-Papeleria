import Sidebar from './Sidebar'
import './layout.css'

const Layout = ({active, onSelect, role, onLogout, children}) => {
  return (
    <div className="layout">   
        <Sidebar active={active} onSelect={onSelect} role={role} onLogout={onLogout} /> 
        <main className="layout-main">
          {children}
        </main>
    </div>
    )
}

export default Layout
