import { Outlet} from "react-router-dom"
import Navigation from "./Navigation"
export default function Hostlayout() {
    return (
        <>
            <Navigation />
            <Outlet />
        </>
    )
}