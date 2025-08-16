function Car(props) {
  return <li className="mb-2 fs-5">{props.brand}</li>; // Added fs-5 here
}

function Garage() {
  const gets = [
    {id: 1, brand: 'Understand single sign-on'},
    {id: 2, brand: 'Configure single sign-on using ADFS'},
    {id: 3, brand: 'Configure single sign-on using Amazon Web Services'},
    {id: 4, brand: 'Configure single sign-on using Azure AD'},
    {id: 5, brand: 'Configure single sign-on using Google SAML'},
    {id: 5, brand: 'Configure single sign-on using Okta'},
  ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="my-5 p-sm-4">
          <div className="row">
            <div className="mt-5 col-lg-7 col-sm-12">
              <h1 style={{fontSize:'clamp(35px,5vw,40px)'}}>Authenticate to Abstract</h1>
              <ul className="pt-4">
                {gets.map((car) => (
                  <Car key={car.id} brand={car.brand} />
                ))}
              </ul>
              <a className="fs-5 text-decoration-none" href="">See all 11 articles</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Garage;
