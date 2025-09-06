import { useState } from "react"
import { useEffect } from "react"
import { Link } from "react-router-dom"

export default function Vans() {
    const [vansData, setVansData] = useState([])

    useEffect(() => {
        fetch("api/vans").then((data) => data.json()).then((data) => setVansData(data.vans))
    }, [])

    const vansElements = vansData.map((van) => (
        <div key={van.id} className="van">
            <Link to={`/vans/${van.id}`}>
                <img src={van.imageUrl} alt="van img" />
                <div className="text">
                    <h3>{van.name}</h3>
                    <p>{van.price}</p>
                    <p>{van.description}</p>
                    <p>type: {van.type}</p>
                </div>
            </Link>
        </div >
    ));

    return (

        <>
            <h1>Vans page goes here</h1>
            {vansElements}
        </>
    )
}