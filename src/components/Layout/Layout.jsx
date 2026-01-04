import Sidebar from './Sidebar'
import Header from './Header'

function Layout({ children, mode, setMode }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Header mode={mode} setMode={setMode} />
        <div className="page-container">
          {children}
        </div>
      </main>
    </div>
  )
}

export default Layout
