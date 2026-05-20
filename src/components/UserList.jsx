import { useEffect, useState } from "react";
import { getRandomUsers } from "../api/user-api.js";
import UserCard from "./UserCard";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const data = await getRandomUsers();
        setUsers(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div>
      {users.map((user, index) => ( 
        <UserCard key={index}  user={user}/>
      ))} 
    </div>
  );
}

export default UserList;