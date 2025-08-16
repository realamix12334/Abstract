import { Component } from "react";
import { BsArrowRight } from "react-icons/bs";
import { Link } from 'react-router-dom';

class Body extends Component {
    render() { 
        const { setShowSearch } = this.props; // Hide search on link click

        return (
            <>
                <section className="bg-light py-5 text-center">
                    <div className="container">
                        <div className="row my-5">

                            {/* Branches section */}
                            <div className="d-flex col-lg-6 col-md-12 mt-5">
                                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D4GACXWCRKK6JHQ730XD" alt=""/>
                                <div className="ms-4 mb-5 text-start">
                                    <h3>Branches</h3>
                                    <p className="text-muted mt-2 fs-4">Manage, version, and document your designs.</p>
                                    <Link to="/branches" onClick={() => setShowSearch(false)}>
                                        Learn More <BsArrowRight />
                                    </Link>
                                </div>
                            </div>

                            {/* Account section */}
                            <div className="d-flex col-lg-6 col-md-12 mt-5">
                                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D45NKFCN3388ZCBJB878" alt=""/>
                                <div className="ms-4 mb-5 text-start">
                                    <h3>Manage your account</h3>
                                    <p className="text-muted mt-2 fs-4">Update email, profile, and password.</p>
                                    <Link to="/account" onClick={() => setShowSearch(false)}>
                                        Learn More <BsArrowRight />
                                    </Link>
                                </div>
                            </div>

                            {/* Teams section */}
                            <div className="d-flex col-lg-6 col-md-12 mt-5">
                                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D3M8CRR0C2V5GREVR6HK" alt=""/>
                                <div className="ms-4 mb-5 text-start">
                                    <h3>Manage organizations, teams, and projects</h3>
                                    <p className="text-muted mt-2 fs-4">Organize your people and work.</p>
                                    <Link to="/teams" onClick={() => setShowSearch(false)}>
                                        Learn More <BsArrowRight />
                                    </Link>
                                </div>
                            </div>

                            {/* Billing section */}
                            <div className="d-flex col-lg-6 col-md-12 mt-5">
                                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D38K1S1M9WKWSQZE62YE" alt=""/>
                                <div className="ms-4 mb-5 text-start">
                                    <h3>Manage billing</h3>
                                    <p className="text-muted mt-2 fs-4">Update subscriptions and payments.</p>
                                    <Link to="/billing" onClick={() => setShowSearch(false)}>
                                        Learn More <BsArrowRight />
                                    </Link>
                                </div>
                            </div>

                            {/* Authentication section */}
                            <div className="d-flex col-lg-6 col-md-12 mt-5">
                                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D3S3QY5190TZE3H8ZSVK" alt=""/>
                                <div className="ms-4 mb-5 text-start">
                                    <h3>Authenticate to Abstract</h3>
                                    <p className="text-muted mt-2 fs-4">Set up SSO, SCIM, and provisioning.</p>
                                    <Link to="/auth" onClick={() => setShowSearch(false)}>
                                        Learn More <BsArrowRight />
                                    </Link>
                                </div>
                            </div>

                            {/* Support section */}
                            <div className="d-flex col-lg-6 col-md-12 mt-5">
                                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D3G4S2K93BN3WJPT8600" alt=""/>
                                <div className="ms-4 mb-5 text-start">
                                    <h3>Abstract support</h3>
                                    <p className="text-muted mt-2 fs-4">Contact support for help.</p>
                                    <Link to="/support" onClick={() => setShowSearch(false)}>
                                        Learn More <BsArrowRight />
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </>
        );
    }
}

export default Body;
