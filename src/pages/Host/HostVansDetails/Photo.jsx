import { useOutletContext } from "react-router-dom";
export default function Photos() {


    const vanDetails = useOutletContext()

    return (
        <>
            {vanDetails ?
                <div key={vanDetails.id} className="vanDetails">

                    <img src={vanDetails.imageUrl} alt="vanDetails img" />

                </div >
                : <h1>Loading ...</h1>
            }
        </>
    )
}