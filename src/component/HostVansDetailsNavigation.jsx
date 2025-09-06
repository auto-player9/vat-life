import { NavLink ,useParams } from "react-router-dom";
export default function HostVansDetailsNavigation() {
    const styleObj = {
        color: "red",
    }
    const { id } = useParams();
    return (
        <>
            <nav>
                <NavLink end style={({ isActive }) => isActive ? styleObj : null} to={`.`}>Details</NavLink>
                <NavLink style={({ isActive }) => isActive ? styleObj : null} to={`price`}>Price</NavLink>
                <NavLink style={({ isActive }) => isActive ? styleObj : null} to={`photos`}>Photos</NavLink>
            </nav>
        </>
    )
}