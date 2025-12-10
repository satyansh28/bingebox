import { useContext } from "react";
import userContext, { type userDataType } from "../context";
import Headers from "./Headers";

const Homepage = ()=>{
    const userData:userDataType=useContext(userContext)

    return (
        <>
            <Headers/>
        </>
    )

}

export default Homepage;