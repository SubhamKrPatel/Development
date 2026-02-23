
import './App.css'
import useUsers from './hooks/useUsers'
import { Toaster } from 'react-hot-toast'

function App() {
  const { users, isLoading } = useUsers();

  return (
    <div>
      <Toaster position="top-right" />
      <h1>Axois Instance Example</h1>
      <h3>User List:</h3>
      <ul>
        {isLoading ? (
          <ul className="skeleton-list">
            {Array.from({ length: 10 }).map((_, i) => (
              <li key={i} className="skeleton-item"></li>
            ))}
          </ul>
        ) : (
          <ol>
            {users.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ol>
        )}
      </ul>
    </div >
  )
}

export default App
