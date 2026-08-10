import { useState, useEffect } from 'react';
import Input from '../shared/Input';
import LoadingSpinner from '../shared/LoadingSpinner';

/** Day 2 challenge: fetch users, filter as-you-type, debounced. */
function UserSearch() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Debounce: wait 400ms after the user stops typing
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(timeout);
  }, [query]);

  // Fetch once on mount
  useEffect(() => {
    async function fetchUsers() {
      setLoading(true);
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await res.json();
      setUsers(data);
      setLoading(false);
    }
    fetchUsers();
  }, []);

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(debouncedQuery.toLowerCase())
  );

  return (
    <div>
      <Input
        name="user-search"
        label="Search users"
        placeholder="Type a name…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {loading ? (
        <LoadingSpinner size="small" text="Loading users…" />
      ) : (
        <ul className="space-y-1 font-body text-sm text-ink/80">
          {filtered.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
          {filtered.length === 0 && <li>No users match.</li>}
        </ul>
      )}
    </div>
  );
}

export default UserSearch;
