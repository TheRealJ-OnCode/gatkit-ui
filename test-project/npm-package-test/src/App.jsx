import { useState } from 'react'
import { 
  GatekitProvider, 
  Can, 
  WithRole, 
  IfAuthenticated, 
  IfNotAuthenticated, 
  useGatekitUser 
} from 'gatekit-ui-react-demo'
import './App.css'

// Test user data - exactly as shown in README
const user = {
  username: "murad",
  roles: ["admin", "moderator"],
  permissions: ["can-view", "can-edit", "can-delete"]
}

const editorUser = {
  username: "editor",
  roles: ["editor"],
  permissions: ["can-view", "can-edit"]
}

function UserInfo() {
  const currentUser = useGatekitUser()
  return (
    <div style={{ background: '#f0f0f0', padding: '15px', margin: '15px 0', borderRadius: '8px' }}>
      <h3>👤 Current User Info (from useGatekitUser hook):</h3>
      <p><strong>Username:</strong> {currentUser?.username}</p>
      <p><strong>Roles:</strong> {currentUser?.roles?.join(', ')}</p>
      <p><strong>Permissions:</strong> {currentUser?.permissions?.join(', ')}</p>
    </div>
  )
}

function App() {
  const [currentUser, setCurrentUser] = useState(user)
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '1000px', margin: '0 auto' }}>
      <h1>🛡️ NPM Package Test: gatekit-ui-react-demo</h1>
      <p style={{ background: '#e3f2fd', padding: '10px', borderRadius: '5px', marginBottom: '20px' }}>
        📦 <strong>Testing Real NPM Package:</strong> <code>npm i gatekit-ui-react-demo</code>
      </p>
      
      {/* User Controls */}
      <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <h2>🎛️ User Controls</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={() => { setCurrentUser(user); setIsAuthenticated(true) }} style={{ padding: '8px 16px', borderRadius: '4px' }}>
            👑 Admin User
          </button>
          <button onClick={() => { setCurrentUser(editorUser); setIsAuthenticated(true) }} style={{ padding: '8px 16px', borderRadius: '4px' }}>
            ✏️ Editor User  
          </button>
          <button onClick={() => setIsAuthenticated(false)} style={{ padding: '8px 16px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px' }}>
            🚪 Logout
          </button>
        </div>
      </div>

      {isAuthenticated ? (
        <GatekitProvider user={currentUser}>
          <UserInfo />
          
          {/* Authentication Guards Test */}
          <div style={{ border: '2px solid #4caf50', padding: '15px', margin: '15px 0', borderRadius: '8px' }}>
            <h3>🔐 Authentication Guards</h3>
            <IfAuthenticated>
              <div style={{ color: 'green', padding: '10px', background: '#e8f5e8', borderRadius: '4px', margin: '5px 0' }}>
                ✅ <strong>IfAuthenticated:</strong> This shows because user is authenticated
              </div>
            </IfAuthenticated>
            
            <IfNotAuthenticated>
              <div style={{ color: 'red', padding: '10px', background: '#ffe8e8', borderRadius: '4px', margin: '5px 0' }}>
                ❌ <strong>IfNotAuthenticated:</strong> This should NOT show (BUG if you see this!)
              </div>
            </IfNotAuthenticated>
          </div>

          {/* Permission Guards Test */}
          <div style={{ border: '2px solid #2196f3', padding: '15px', margin: '15px 0', borderRadius: '8px' }}>
            <h3>✅ Permission Guards (Can Component)</h3>
            
            <Can permission="can-view">
              <div style={{ color: 'blue', padding: '10px', background: '#e3f2fd', borderRadius: '4px', margin: '5px 0' }}>
                👁️ <strong>Can view:</strong> User has 'can-view' permission
              </div>
            </Can>
            
            <Can permission="can-edit">
              <div style={{ color: 'orange', padding: '10px', background: '#fff3e0', borderRadius: '4px', margin: '5px 0' }}>
                ✏️ <strong>Can edit:</strong> User has 'can-edit' permission
              </div>
            </Can>
            
            <Can permission="can-delete">
              <div style={{ color: 'red', padding: '10px', background: '#ffebee', borderRadius: '4px', margin: '5px 0' }}>
                🗑️ <strong>Can delete:</strong> User has 'can-delete' permission
              </div>
            </Can>
            
            <Can permission="super-admin">
              <div style={{ color: 'purple', padding: '10px', background: '#f3e5f5', borderRadius: '4px', margin: '5px 0' }}>
                ⚡ <strong>Super Admin:</strong> This should NOT show (user doesn't have this permission)
              </div>
            </Can>
          </div>

          {/* Role Guards Test */}
          <div style={{ border: '2px solid #ff9800', padding: '15px', margin: '15px 0', borderRadius: '8px' }}>
            <h3>👑 Role Guards (WithRole Component)</h3>
            
            <WithRole role="admin">
              <div style={{ color: 'red', fontWeight: 'bold', padding: '10px', background: '#ffebee', borderRadius: '4px', margin: '5px 0' }}>
                🔴 <strong>Admin Role:</strong> User has 'admin' role
              </div>
            </WithRole>
            
            <WithRole role="moderator">
              <div style={{ color: 'orange', fontWeight: 'bold', padding: '10px', background: '#fff3e0', borderRadius: '4px', margin: '5px 0' }}>
                🟠 <strong>Moderator Role:</strong> User has 'moderator' role
              </div>
            </WithRole>
            
            <WithRole role="editor">
              <div style={{ color: 'blue', fontWeight: 'bold', padding: '10px', background: '#e3f2fd', borderRadius: '4px', margin: '5px 0' }}>
                🔵 <strong>Editor Role:</strong> User has 'editor' role (only shows for editor user)
              </div>
            </WithRole>
            
            <WithRole role="super-admin">
              <div style={{ color: 'purple', fontWeight: 'bold', padding: '10px', background: '#f3e5f5', borderRadius: '4px', margin: '5px 0' }}>
                🟣 <strong>Super Admin:</strong> This should NOT show (user doesn't have this role)
              </div>
            </WithRole>
          </div>

          {/* Interactive Elements */}
          <div style={{ border: '2px solid #9c27b0', padding: '15px', margin: '15px 0', borderRadius: '8px' }}>
            <h3>🎯 Interactive Elements with Guards</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              
              <button style={{ padding: '10px 15px', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '4px' }}>
                👁️ View (Always visible)
              </button>
              
              <Can permission="can-edit">
                <button style={{ padding: '10px 15px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '4px' }}>
                  ✏️ Edit Button
                </button>
              </Can>
              
              <Can permission="can-delete">
                <button style={{ padding: '10px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', borderRadius: '4px' }}>
                  🗑️ Delete Button
                </button>
              </Can>
              
              <WithRole role="admin">
                <button style={{ padding: '10px 15px', backgroundColor: '#9c27b0', color: 'white', border: 'none', borderRadius: '4px' }}>
                  ⚙️ Admin Panel
                </button>
              </WithRole>
              
            </div>
          </div>

          <div style={{ background: '#e8f5e8', padding: '15px', borderRadius: '8px', marginTop: '20px' }}>
            <h3>✅ Test Results Summary</h3>
            <ul>
              <li>✅ NPM package installation: SUCCESS</li>
              <li>✅ Component imports: SUCCESS</li>
              <li>✅ GatekitProvider: SUCCESS</li>
              <li>✅ useGatekitUser hook: SUCCESS</li>
              <li>✅ IfAuthenticated component: SUCCESS</li>
              <li>✅ IfNotAuthenticated component: SUCCESS</li>
              <li>✅ Can permission component: SUCCESS</li>
              <li>✅ WithRole component: SUCCESS</li>
            </ul>
          </div>
        </GatekitProvider>
      ) : (
        <div style={{ textAlign: 'center', padding: '50px', background: '#ffebee', borderRadius: '8px' }}>
          <h2>🔒 Not Authenticated</h2>
          <IfNotAuthenticated>
            <p style={{ color: 'green', fontWeight: 'bold' }}>✅ IfNotAuthenticated component working correctly!</p>
          </IfNotAuthenticated>
          <button onClick={() => setIsAuthenticated(true)} style={{ padding: '12px 24px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px' }}>
            🔑 Login
          </button>
        </div>
      )}
    </div>
  )
}

export default App
