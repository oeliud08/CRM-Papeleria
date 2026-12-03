import React from 'react'
import {useState} from 'react'
import './sidebar.css'

const menuItems = ['Ventas', 'Panel', 'Inventario', 'Clientes', 'Reportes']

const Sidebar = ({active, onSelect}) => {
    const [nombreNegocio, setNombreNegocio] = useState('Papelería')
    
  return (
    <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-box">P</span>
          <div className="sidebar-brand">
            <span>{nombreNegocio}</span>
            <span className="sidebar-subtitle">CRM de ventas</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item}
              className={active === item ? 'nav-item active' : 'nav-item'}
              onClick={() => onSelect(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-user">
          <span>Mi {nombreNegocio}</span>
          <span>Dueño • Administrador</span>
        </div>
    </aside>
  )
}

export default Sidebar
