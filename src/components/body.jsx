import { Component } from "react";
import { BsArrowRight } from "react-icons/bs";
import { Link } from 'react-router-dom';



class Body extends Component {
    render() { 
        const { setHeaderContent } = this.props;
        return (
            <>
    <section class="bg-light py-5 text-center">
        <div class="container">
            <div class="row my-5">
                <div className="d-flex col-lg-6 col-md-12 mt-5">
                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D4GACXWCRKK6JHQ730XD" alt=""/>
                <div className=" ms-4 mb-5 text-start">
                    <h3>Branches</h3>
                    <p className="text-muted mt-2 fs-4">Abstract lets you manage, version, and document your designs in one place.</p>
                    <Link to="/branches" onClick={() => setHeaderContent("Branches")}>Learn More <BsArrowRight /></Link>
                </div>
                </div>
                <div className="d-flex col-lg-6 col-md-12 mt-5">
                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D45NKFCN3388ZCBJB878" alt=""></img>
                <div className=" ms-4 mb-5 text-start">
                    <h3>Manage your account</h3>
                    <p className="text-muted mt-2 fs-4">Configure your account settings, such as your email, profile details, and password.</p>
                    <Link to="" onClick={() => setHeaderContent("")}>Learn More <BsArrowRight /></Link>
                </div>
                </div>
                <div className="d-flex col-lg-6 col-md-12 mt-5">
                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D3M8CRR0C2V5GREVR6HK" alt=""></img>
                <div className=" ms-4 mb-5 text-start">
                    <h3>Manage organizations, teams, and projects</h3>
                    <p className="text-muted mt-2 fs-4">Use Abstract organizations, teams, and projects to organize your people and your work.</p>
                    <Link to="" onClick={() => setHeaderContent("")}>Learn More <BsArrowRight /></Link>
                </div>
                </div>
                <div className="d-flex col-lg-6 col-md-12 mt-5">
                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D38K1S1M9WKWSQZE62YE" alt=""></img>
                <div className=" ms-4 mb-5 text-start">
                    <h3>Manage billing</h3>
                    <p className="text-muted mt-2 fs-4">Change subscriptions and payment details.</p>
                    <Link to="" onClick={() => setHeaderContent("")}>Learn More <BsArrowRight /></Link>
                </div>
                </div>
                <div className="d-flex col-lg-6 col-md-12 mt-5">
                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D3S3QY5190TZE3H8ZSVK" alt=""></img>
                <div className=" ms-4 mb-5 text-start">
                    <h3>Authenticate to Abstract</h3>
                    <p className="text-muted mt-2 fs-4">Set up and configure SSO, SCIM, and Just-in-Time provisioning.</p>
                    <Link to="" onClick={() => setHeaderContent("")}>Learn More <BsArrowRight /></Link>
                </div>
                </div>
                <div className="d-flex col-lg-6 col-md-12 mt-5">
                <img className="w-0 h-25" src="https://help.goabstract.com/hc/theming_assets/01HZH4D3G4S2K93BN3WJPT8600" alt=""></img>
                <div className=" ms-4 mb-5 text-start">
                    <h3>Abstract support</h3>
                    <p className="text-muted mt-2 fs-4">Get in touch with a human.</p>
                    <Link to="" onClick={() => setHeaderContent("")}>Learn More <BsArrowRight /></Link>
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