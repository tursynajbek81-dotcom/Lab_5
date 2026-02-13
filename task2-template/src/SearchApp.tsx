import { useState } from 'react'
import type { User } from './types'

const INITIAL_DATA: User[] = [
  { name: 'Alice', email: 'alice@mail.com', age: 25 },
  { name: 'Bob', email: 'bob@mail.com', age: 30 },
  { name: 'John', email: 'john@mail.com', age: 28 },
  { name: 'Emma', email: 'emma@mail.com', age: 22 },
  { name: 'Mike', email: 'mike@mail.com', age: 35 }
]

function SearchApp() {
  // Typed state (arrays must be typed)
  const [users] = useState<User[]>(INITIAL_DATA)
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA)
  const [searchTerm, setSearchTerm] = useState('')

  // Typed input event handler
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value
    setSearchTerm(term)

    const next = users.filter((u) =>
      u.name.toLowerCase().includes(term.toLowerCase())
    )
    setFilteredUsers(next)
  }

  // Typed click handler
  const handleClear = () => {
    setSearchTerm('')
    setFilteredUsers(users)
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>User Search</h2>

      <input
        type="text"
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search by name..."
        style={{ padding: 8, width: 250 }}
      />

      <button onClick={handleClear} style={{ marginLeft: 10, padding: '8px 12px' }}>
        Clear
      </button>

      <div style={{ marginTop: 16 }}>
        {filteredUsers.length === 0 ? (
          <p>No results found</p>
        ) : (
          <ul>
            {filteredUsers.map((user) => (
              <li key={user.email}>
                {user.name} — {user.email} (Age: {user.age})
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default SearchApp
