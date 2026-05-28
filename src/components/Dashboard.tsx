import Sidebar from './Sidebar'
import Topbar from './Topbar'
import ControlsPanel from './ControlsPanel'
import MetricsGrid from './MetricsGrid'
import DetailsGrid from './DetailsGrid'

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />
      <main className="content">
        <Topbar />
        <ControlsPanel />
        <MetricsGrid />
        <DetailsGrid />
      </main>
    </div>
  )
}

export default Dashboard
