import { useEffect, useState } from "react"
import { Link } from "react-router-dom";

export default function HostVans() {
    const [vans, setVans] = useState([]);
    useEffect(() => {
        fetch("/api/vans").then((data) => data.json()).then((data) => setVans(data.vans))
    }, [])

    console.log(vans)
    const vansElement = vans.map((van) => {
        return <div key={van.id} className="van">
            <Link to={`${van.id}`}>
                <img src={van.imageUrl} alt="van img" />
                <div className="text">
                    <h3>{van.name}</h3>
                    <p>{van.price}</p>
                    <p>{van.description}</p>
                    <p>type: {van.type}</p>
                </div>
            </Link>
        </div >
    });

    console.log(vansElement)
    return (
        <>
            {vansElement}
        </>
    )
}