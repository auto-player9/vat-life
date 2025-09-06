import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom"
export default function VanDetails() {
    const params = useParams();
    const [vanDetails, setVanDetails] = useState(null)

    useEffect(() => {
        fetch(`/api/vans/${params.id}`).then((data) => data.json()).then((data) => setVanDetails(data.van))
    }, [params.id])

    return (
        <>
            {vanDetails ?
                <div key={vanDetails.id} className="vanDetails">

                    <img src={vanDetails.imageUrl} alt="vanDetails img" />
                    <div className="text">
                        <h3>{vanDetails.name}</h3>
                        <p>{vanDetails.price}</p>
                        <p>{vanDetails.description}</p>
                        <p>type: {vanDetails.type}</p>
                    </div>

                </div >
                : <h1>Loading ...</h1>
            }
        </>
    )
}