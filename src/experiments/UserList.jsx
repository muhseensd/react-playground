import { useState, useEffect } from "react";

export default function UserList () {

    const [list, setList] = useState([]) // start at 0
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null);

    useEffect(() => {
        async function getList(){
            try{
                const res = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!res.ok) throw new Error("Request Failed")
                const data = await res.json();
                setList(data);
        } catch (err) {
            setError("Failed to load users")
        } finally {
            setLoading(false);
        };

        getList()
    }, []); // empty array, fetch once on hold

    if (loading) return <p>Loading...</p>;

    return (
        <select>
            {list.map((li) => (
                <option key={li.id}>
                    {li.name}
                </option>
            ))}
        </select>
    )

}


