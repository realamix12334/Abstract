function Car(props) {
  return <li className="mb-2 fs-5">{props.brand}</li>; // Added fs-5 here
}

function Garage() {
  const gets = [
    {id: 1, brand: 'Change your email settings'},
    {id: 2, brand: 'Change account settings'},
    {id: 3, brand: 'Delete your account'},
    {id: 4, brand: 'Troubleshooting login issues'},
    {id: 5, brand: 'Domains officially associated with Abstract'},
  ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="my-5 p-sm-4">
          <div className="row">
            <div className="mt-5 col-lg-7 col-sm-12">
              <h1 style={{fontSize:'clamp(35px,5vw,40px)'}}>Manage your account</h1>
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
