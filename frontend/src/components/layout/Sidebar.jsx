import React from 'react'
import {useState} from 'react'
import './sidebar.css'

const allMenuItems = ['Ventas', 'Panel', 'Inventario', 'Clientes', 'Reportes']

const Sidebar = ({active, onSelect, role, onLogout}) => {
    const [nombreNegocio, setNombreNegocio] = useState('Papelería')
    const menuItems = role === 'empleado' ? ['Ventas', 'Clientes'] : allMenuItems
    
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
          <span>{role === 'empleado' ? 'Empleado • Ventas' : 'Dueño • Administrador'}</span>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Salir
        </button>
    </aside>
  )
}

export default Sidebar
