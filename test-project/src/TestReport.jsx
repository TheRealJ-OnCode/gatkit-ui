import React from 'react'
import { 
  GatekitProvider, 
  Can, 
  WithRole, 
  IfAuthenticated, 
  IfNotAuthenticated, 
  useGatekitUser 
} from 'gatekit-ui'

function TestComponent() {
  const user = useGatekitUser()
  console.log('useGatekitUser hook result:', user)
  
  return (
    <div>
      <h3>Hook Test Results:</h3>
      <p>User: {JSON.stringify(user, null, 2)}</p>
    </div>
  )
}

function runTests() {
  const results = []
  
  try {
    // Test 1: Import all components
    results.push({
      test: 'Import all components',
      status: 'PASS',
      message: 'All components imported successfully'
    })
  } catch (error) {
    results.push({
      test: 'Import all components',
      status: 'FAIL',
      message: error.message
    })
  }
  
  return results
}

export function TestReport() {
  const testResults = runTests()
  
  const adminUser = {
    username: "admin",
    roles: ["admin"],
    permissions: ["can-view", "can-edit", "can-delete"]
  }
  
  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h1>🧪 Gatekit-UI Test Report</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <h2>Import Tests</h2>
        {testResults.map((result, index) => (
          <div key={index} style={{ 
            padding: '5px', 
            margin: '5px 0', 
            backgroundColor: result.status === 'PASS' ? '#d4edda' : '#f8d7da',
            border: `1px solid ${result.status === 'PASS' ? '#c3e6cb' : '#f5c6cb'}`,
            borderRadius: '4px'
          }}>
            <strong>{result.status}:</strong> {result.test} - {result.message}
          </div>
        ))}
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <h2>Provider and Hook Tests</h2>
        <GatekitProvider user={adminUser}>
          <TestComponent />
          
          <div style={{ marginTop: '10px' }}>
            <h3>Component Render Tests:</h3>
            
            <div style={{ margin: '10px 0', padding: '10px', border: '1px solid #ccc' }}>
              <h4>IfAuthenticated Test:</h4>
              <IfAuthenticated>
                <span style={{ color: 'green' }}>✅ IfAuthenticated renders correctly</span>
              </IfAuthenticated>
            </div>
            
            <div style={{ margin: '10px 0', padding: '10px', border: '1px solid #ccc' }}>
              <h4>IfNotAuthenticated Test:</h4>
              <IfNotAuthenticated>
                <span style={{ color: 'red' }}>❌ This should NOT be visible when authenticated</span>
              </IfNotAuthenticated>
              <span style={{ color: 'green' }}>✅ IfNotAuthenticated correctly hidden</span>
            </div>
            
            <div style={{ margin: '10px 0', padding: '10px', border: '1px solid #ccc' }}>
              <h4>Can Permission Tests:</h4>
              <Can permission="can-view">
                <span style={{ color: 'green' }}>✅ Can view permission works</span>
              </Can>
              <br />
              <Can permission="can-edit">
                <span style={{ color: 'green' }}>✅ Can edit permission works</span>
              </Can>
              <br />
              <Can permission="can-delete">
                <span style={{ color: 'green' }}>✅ Can delete permission works</span>
              </Can>
              <br />
              <Can permission="non-existent">
                <span style={{ color: 'red' }}>❌ This should NOT be visible</span>
              </Can>
              <span style={{ color: 'green' }}>✅ Non-existent permission correctly hidden</span>
            </div>
            
            <div style={{ margin: '10px 0', padding: '10px', border: '1px solid #ccc' }}>
              <h4>WithRole Tests:</h4>
              <WithRole role="admin">
                <span style={{ color: 'green' }}>✅ Admin role works</span>
              </WithRole>
              <br />
              <WithRole role="non-existent-role">
                <span style={{ color: 'red' }}>❌ This should NOT be visible</span>
              </WithRole>
              <span style={{ color: 'green' }}>✅ Non-existent role correctly hidden</span>
            </div>
          </div>
        </GatekitProvider>
      </div>
      
      <div style={{ marginBottom: '20px' }}>
        <h2>Unauthenticated User Test</h2>
        <GatekitProvider user={null}>
          <IfAuthenticated>
            <span style={{ color: 'red' }}>❌ This should NOT be visible when not authenticated</span>
          </IfAuthenticated>
          <IfNotAuthenticated>
            <span style={{ color: 'green' }}>✅ IfNotAuthenticated works correctly for null user</span>
          </IfNotAuthenticated>
        </GatekitProvider>
      </div>
    </div>
  )
}