import { useOutletContext } from "react-router-dom";
export default function Price() {
     const vanDetails = useOutletContext()
    return (
        <>
            {vanDetails ?
                <div key={vanDetails.id} className="vanDetails">
                    <div className="text">
                        <p>{vanDetails.price}</p>
                    </div>

                </div >
                : <h1>Loading ...</h1>
            }
        </>
    )
}
