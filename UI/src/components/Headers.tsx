import { useContext } from "react"
import userContext, { type userDataType } from "../context"
import './Headers.css'
import { Button, Dropdown } from "react-bootstrap"

const Headers=()=>{
    const userData :userDataType =useContext(userContext)
    // if(!userData.loggedIn)
    return(
        <div className="outerHeader d-block">
            <div className="header"></div>
            {(userData.loggedIn || true) ? 
            <div className="d-flex justify-content-between navbar myNavbar">
                <Button className="fw-bold custom-btn" size="lg" variant="outline-primary"><i className="bi bi-filter-left"></i> Sort & Filter</Button>
                
                    <div className="search-bar">
                        <div className="input-group">
                            <input type="text" className="form-control" placeholder="Search..." aria-label="Search" aria-describedby="search-addon"/>
                            <button className="btn btn-outline-secondary" type="button" id="search-addon">
                                    <i className="bi bi-search"></i>
                                </button>
                        </div>
                    </div>

                <Dropdown>
                    <Dropdown.Toggle className="fw-bold custom-btn" size="lg" variant="outline-primary" id="dropdown-basic">
                        <i className="bi bi-person-circle"></i> Account
                    </Dropdown.Toggle>

                    <Dropdown.Menu>
                        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </div> : <></>}
        </div>
    )
}

export default Headers