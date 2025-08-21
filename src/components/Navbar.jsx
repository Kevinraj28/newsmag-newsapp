import { FaNewspaper } from "react-icons/fa";

const Navbar = ({ category, setCategory }) => {
    return (
        <>


            <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
                <div className="container-fluid">
                    <div className="navbar-brand"><span className="badge bg-light text-dark fs-4" style={{cursor:"pointer"}} onClick={() => setCategory("general")}> <FaNewspaper /> Newsmag</span></div>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <div className={`nav-link ${category === "technology" ? "border-bottom border-3 border-primary fw-semibold" : ""}`}
                                    style={{ cursor: "pointer" }} onClick={() => setCategory("technology")}>Technology</div>
                            </li>

                            <li className="nav-item">
                                <div className={`nav-link ${category === "business" ? "border-bottom border-3 border-primary fw-semibold" : ""}`}
                                    style={{ cursor: "pointer" }} onClick={() => setCategory("business")}>Business</div>
                            </li>

                            <li className="nav-item">
                                <div className={`nav-link ${category === "health" ? "border-bottom border-3 border-primary fw-semibold" : ""}`}
                                    style={{ cursor: "pointer" }} onClick={() => setCategory("health")}>Health</div>
                            </li>

                            <li className="nav-item">
                                <div className={`nav-link ${category === "science" ? "border-bottom border-3 border-primary fw-semibold" : ""}`}
                                    style={{ cursor: "pointer" }} onClick={() => setCategory("science")}>Science</div>
                            </li>

                            <li className="nav-item">
                                <div className={`nav-link ${category === "sports" ? "border-bottom border-3 border-primary fw-semibold" : ""}`}
                                    style={{ cursor: "pointer" }} onClick={() => setCategory("sports")}>Sports</div>
                            </li>

                            <li className="nav-item">
                                <div className={`nav-link ${category === "entertainment" ? "border-bottom border-3 border-primary fw-semibold" : ""}`}
                                    style={{ cursor: "pointer" }} onClick={() => setCategory("entertainment")}>Entertainment</div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar
