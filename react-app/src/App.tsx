import { useEffect, useState } from 'react';
import axios, { AxiosError } from 'axios';
import { set } from 'react-hook-form';  

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}


function APP() {
  
  const [users, setUsers] = useState<User[]>([]);

  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('https://jsonplaceholder.typicode.com/users');
        setUsers(res.data);
      } catch (error) {
        setError((error as AxiosError).message);
      }
    
    };
    fetchUsers();
  }, []); // Empty dependency array means this runs once on mount

 
  return (
    <div className="App">
      <h1>Expense Tracker</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name} ({user.email})</li>
        ))}
      </ul>

      {error && <p className='text-danger'>{error}</p>}
    </div>
  );
}

export default APP;

