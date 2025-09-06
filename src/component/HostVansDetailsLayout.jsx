import { Outlet, useParams, Link } from "react-router-dom"
import HostVansDetailsNavigation from "./HostVansDetailsNavigation"

import { useEffect, useState } from "react";
export default function HostVansDetailsLayout() {
    const [vanDetails, setVanDetails] = useState(null)
    const params = useParams();

    useEffect(() => {
        fetch(`/api/vans/${params.id}`).then((data) => data.json()).then((data) => setVanDetails(data.van))
    }, [params.id])

    return (
        <>
        <button> <Link to="..">Back to all vans </Link> </button>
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

            <HostVansDetailsNavigation />
            <Outlet context= {vanDetails}/>
        </>
    )
}