function Car(props) {
  return <li className="mb-2 fs-5">{props.brand}</li>; // Added fs-5 here
}

function Garage() {
  const gets = [
    {id: 1, brand: 'How to create a new organization (for existing users)'},
    {id: 2, brand: 'Organization overview'},
    {id: 3, brand: 'Joining an organization'},
    {id: 4, brand: 'Send an invitation'},
    {id: 5, brand: 'Understand seat and role types'},
    {id: 6, brand: 'Manage user permissions and access'}, 
  ];
  const teams = [
      {id: 1, brand: 'Create and manage teams'},
    ];
    const manage = [
      {id: 1, brand: 'Create a project'},
      {id: 2, brand: 'Project permissions'},
      {id: 3, brand: 'Organize your projects with sections'},
      {id: 4, brand: 'Archive or delete a project'},
      {id: 5, brand: 'Duplicate a project'},
      {id: 6, brand: 'Transfer a project'}, 
    ];

  return (
    <section className="py-5">
      <div className="container">
        <div className="my-5 p-sm-4">
          <div className="row">
            <div className="mt-5 col-lg-7 col-sm-12">
              <h1 style={{fontSize:'clamp(35px,5vw,40px)'}}>Manage your organization</h1>
              <ul className="pt-4">
                {gets.map((car) => (
                  <Car key={car.id} brand={car.brand} />
                ))}
              </ul>
              <a className="fs-5 text-decoration-none" href="">See all 11 articles</a>
            </div>
            <div className="mt-5 col-lg-5 col-sm-12">
              <h1 style={{fontSize:'clamp(35px,5vw,40px)'}}>Manage your teams</h1>
              <ul className="pt-4">
                {teams.map((car) => (
                  <Car key={car.id} brand={car.brand} />
                ))}
              </ul>
            </div>
            <div className="mt-5 col-lg-7 col-sm-12">
              <h1 style={{fontSize:'clamp(35px,5vw,40px)'}}>Manage your projects</h1>
              <ul className="pt-4">
                {manage.map((car) => (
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
