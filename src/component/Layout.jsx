import { Outlet} from "react-router-dom"
import Header from "./Header"

export default function Layout() {
        return (
            <>
                <Header />
                <Outlet />
                <footer style={{
                    textAlign :"center",
                    backgroundColor : "black",
                    color :"white",
                    padding :"1rem"
                }}>&#169; 2025 #VanLife</footer>
            </>
        )
}