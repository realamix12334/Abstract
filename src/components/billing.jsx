function Car(props) {
  return <li className="mb-2 fs-5">{props.brand}</li>; // Added fs-5 here
}

function Garage() {
  const gets = [
    {id: 1, brand: 'Change your subscription'},
    {id: 2, brand: 'Manage billing details'},
    {id: 3, brand: 'View your billing details and invoices'},
  ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="my-5 p-sm-4">
          <div className="row">
            <div className="mt-5 col-lg-7 col-sm-12">
              <h1 style={{fontSize:'clamp(35px,5vw,40px)'}}>Manage billing</h1>
              <ul className="pt-4">
                {gets.map((car) => (
                  <Car key={car.id} brand={car.brand} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Garage;
