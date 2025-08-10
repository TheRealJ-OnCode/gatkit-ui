import { useState } from 'react'
import { 
  GatekitProvider, 
  Can, 
  WithRole, 
  IfAuthenticated, 
  IfNotAuthenticated, 
  useGatekitUser 
} from 'gatekit-ui'
import { TestReport } from './TestReport'
import './App.css'

// Test user data
const adminUser = {
  username: "murad",
  roles: ["admin", "moderator"],
  permissions: ["can-view", "can-edit", "can-delete"]
}

const editorUser = {
  username: "editor",
  roles: ["editor"],
  permissions: ["can-view", "can-edit"]
}

const viewerUser = {
  username: "viewer",
  roles: ["viewer"],
  permissions: ["can-view"]
}

function UserProfile() {
  const user = useGatekitUser()
  return (
    <div style={{ background: '#f0f0f0', padding: '10px', margin: '10px', borderRadius: '5px' }}>
      <h3>Current User Profile</h3>
      <p><strong>Username:</strong> {user?.username || 'Anonymous'}</p>
      <p><strong>Roles:</strong> {user?.roles?.join(', ') || 'None'}</p>
      <p><strong>Permissions:</strong> {user?.permissions?.join(', ') || 'None'}</p>
    </div>
  )
}

function TestComponents() {
  return (
    <div style={{ margin: '20px 0' }}>
      <h2>🛡️ Gatekit-UI Component Tests</h2>
      
      {/* Authentication Guards */}
      <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0' }}>
        <h3>🔐 Authentication Guards</h3>
        <IfAuthenticated>
          <div style={{ color: 'green' }}>✅ IfAuthenticated: You are logged in!</div>
        </IfAuthenticated>
        <IfNotAuthenticated>
          <div style={{ color: 'red' }}>❌ IfNotAuthenticated: Please log in</div>
        </IfNotAuthenticated>
      </div>

      {/* Permission-based Guards */}
      <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0' }}>
        <h3>✅ Permission-based Guards</h3>
        <Can permission="can-view">
          <div style={{ color: 'blue' }}>👁️ Can View: This content is visible</div>
        </Can>
        <Can permission="can-edit">
          <div style={{ color: 'orange' }}>✏️ Can Edit: You can edit this content</div>
        </Can>
        <Can permission="can-delete">
          <div style={{ color: 'red' }}>🗑️ Can Delete: You can delete this content</div>
        </Can>
        <Can permission="can-admin">
          <div style={{ color: 'purple' }}>⚙️ Can Admin: You have admin access</div>
        </Can>
      </div>

      {/* Role-based Guards */}
      <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0' }}>
        <h3>👑 Role-based Guards</h3>
        <WithRole role="admin">
          <div style={{ color: 'red', fontWeight: 'bold' }}>🔴 Admin: You are an admin!</div>
        </WithRole>
        <WithRole role="moderator">
          <div style={{ color: 'orange', fontWeight: 'bold' }}>🟠 Moderator: You are a moderator!</div>
        </WithRole>
        <WithRole role="editor">
          <div style={{ color: 'blue', fontWeight: 'bold' }}>🔵 Editor: You are an editor!</div>
        </WithRole>
        <WithRole role="viewer">
          <div style={{ color: 'green', fontWeight: 'bold' }}>🟢 Viewer: You are a viewer!</div>
        </WithRole>
        <WithRole role="super-admin">
          <div style={{ color: 'purple', fontWeight: 'bold' }}>🟣 Super Admin: You are a super admin!</div>
        </WithRole>
      </div>

      {/* Interactive buttons with permission guards */}
      <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px 0' }}>
        <h3>🎯 Interactive Buttons with Guards</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button style={{ padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
            👁️ View (Always visible)
          </button>
          
          <Can permission="can-edit">
            <button style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
              ✏️ Edit
            </button>
          </Can>
          
          <Can permission="can-delete">
            <button style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>
              🗑️ Delete
            </button>
          </Can>
          
          <WithRole role="admin">
            <button style={{ padding: '8px 16px', backgroundColor: '#6f42c1', color: 'white', border: 'none', borderRadius: '4px' }}>
              ⚙️ Admin Panel
            </button>
          </WithRole>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [currentUser, setCurrentUser] = useState(adminUser)
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [showTestReport, setShowTestReport] = useState(false)

  const switchUser = (user) => {
    setCurrentUser(user)
    setIsAuthenticated(true)
  }

  const logout = () => {
    setCurrentUser(null)
    setIsAuthenticated(false)
  }

  if (showTestReport) {
    return (
      <div>
        <button 
          onClick={() => setShowTestReport(false)} 
          style={{ margin: '10px', padding: '8px 16px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
        >
          ← Back to Demo
        </button>
        <TestReport />
      </div>
    )
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>🛡️ Gatekit-UI Test Application</h1>
      
      {/* Test Report Button */}
      <div style={{ marginBottom: '20px' }}>
        <button 
          onClick={() => setShowTestReport(true)} 
          style={{ padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px' }}
        >
          🧪 View Test Report
        </button>
      </div>
      
      {/* User switching controls */}
      <div style={{ marginBottom: '20px', padding: '15px', background: '#f9f9f9', borderRadius: '5px' }}>
        <h2>👤 User Controls</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
          <button onClick={() => switchUser(adminUser)} style={{ padding: '8px 16px' }}>
            Switch to Admin
          </button>
          <button onClick={() => switchUser(editorUser)} style={{ padding: '8px 16px' }}>
            Switch to Editor
          </button>
          <button onClick={() => switchUser(viewerUser)} style={{ padding: '8px 16px' }}>
            Switch to Viewer
          </button>
          <button onClick={logout} style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none' }}>
            Logout
          </button>
        </div>
      </div>

      {isAuthenticated ? (
        <GatekitProvider user={currentUser}>
          <UserProfile />
          <TestComponents />
        </GatekitProvider>
      ) : (
        <div style={{ textAlign: 'center', padding: '50px' }}>
          <h2>🔒 Please log in to continue</h2>
          <button onClick={() => setIsAuthenticated(true)} style={{ padding: '10px 20px', fontSize: '16px' }}>
            Login
          </button>
        </div>
      )}
    </div>
  )
}

export default App
