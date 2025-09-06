import { useOutletContext } from "react-router-dom";
export default function Details() {
    const vanDetails = useOutletContext()
    return (
        <>
            {vanDetails ?
                <div key={vanDetails.id} className="vanDetails">
                    <div className="text">
                        <h3>{vanDetails.name}</h3>
                        <p>{vanDetails.description}</p>
                        <p>type: {vanDetails.type}</p>
                    </div>

                </div >
                : <h1>Loading ...</h1>
            }
        </>
    )
}