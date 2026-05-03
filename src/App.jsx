import { useEffect, useState } from 'react'
import './index.css';
import Card from '../component/Card';

function App() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  
  const API = "https://api.freeapi.app/api/v1/public/randomusers";

  async function fetchUser() {
    try {
      setLoading(true);
      const res = await fetch(API);
      const data = await res.json();
      const users = data?.data.data || [];
      setUser(users);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching user:", error); 
      setLoading(false);
    }
  }


  useEffect(() => {
    fetchUser();
  },[]);
  
  if (loading) {
    return <h1>Loading random user...</h1>
  }

  return (
    <div> 
      {user && user.map((user) => (
        <Card key={user.email} user={user} />
      ))}
    </div>
  )
}

export default App
