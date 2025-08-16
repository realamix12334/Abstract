// Component to display a single car/item
function Car(props) {
  return <li className="mb-2">{props.brand}</li>;
}

function Garage() {
  // Data arrays for each section
  const gets = [
    {id: 1, brand: 'Try out Abstract'},
    {id: 2, brand: 'The Abstract Design Workflow'},
    {id: 3, brand: 'Start Working In Abstract'},
    {id: 4, brand: 'Practice Abstract workflow'},
    {id: 5, brand: 'Glossary'},
  ];

  const using = [
    {id: 1, brand: 'Update to the newest version of Abstract'},
    {id: 2, brand: 'Backing Up your Work in Abstract'},
    {id: 3, brand: 'System requirements'},
    {id: 4, brand: 'Downloading the Abstract Desktop Application'},
    {id: 5, brand: 'The Abstract plugin'},
    {id: 6, brand: 'Keyboard shortcuts'},
  ];

  const working = [
    {id: 1, brand: 'Name your project'},
    {id: 2, brand: 'Add files to your project'},
    {id: 3, brand: 'Create a branch'},
    {id: 4, brand: 'Open untracked vs. creating a branch'},
    {id: 5, brand: 'Change branch status'},
    {id: 6, brand: 'Rename a branch'},
  ];

  const Commit = [
    {id: 1, brand: 'A guide to commits'},
    {id: 2, brand: 'Committing changes in a branch'},
    {id: 3, brand: 'Commit history'},
    {id: 4, brand: 'Troubleshoot your commits'},
  ];

  const merge = [
    {id: 1, brand: 'A Guide to Merging'},
    {id: 2, brand: 'Merging to the main branch'},
    {id: 3, brand: 'Resolve conflicts'},
    {id: 4, brand: 'Restore to previous commit'},
    {id: 5, brand: 'Merge restrictions'},
  ];

  const libraries = [
    {id: 1, brand: 'Libraries Overview'},
    {id: 2, brand: 'Add a Library'},
    {id: 3, brand: 'Link a library'},
    {id: 4, brand: 'Update a library'},
    {id: 5, brand: 'Work with dependencies'},
    {id: 6, brand: 'Manage your libraries'},
  ];

  const projects = [
    {id: 1, brand: 'Share your designs'},
    {id: 2, brand: 'Request a design review'},
    {id: 3, brand: 'Use collections'},
    {id: 4, brand: 'Sections within collections'},
    {id: 5, brand: 'Leave comments and annotations'},
    {id: 6, brand: 'Assets'},
  ];

  const Abstract = [
    {id: 1, brand: 'General Troubleshooting'},
    {id: 2, brand: 'Troubleshoot sync errors'},
    {id: 3, brand: 'Resolve a pending commit'},
    {id: 4, brand: 'Resolve diverged branches'},
    {id: 5, brand: 'Previews and asset generation'},
    {id: 6, brand: 'Sync library components in Sketch'},
  ];

  const Main = [{id: 1, brand: 'Define the main branch'}];
  const Branching = [
    {id: 1, brand: 'Set up a new branch'},
    {id: 2, brand: 'Working in a branch'},
    {id: 3, brand: 'Prepare your branch for merging'},
  ];
  const Committing = [
    {id: 1, brand: 'When to commit'},
    {id: 2, brand: 'Committing — Part 2'},
  ];
  const Merging = [
    {id: 1, brand: 'Update from the main branch before merging'},
    {id: 2, brand: 'Resolve merge conflicts'},
    {id: 3, brand: 'Clean up your branch before merging'},
  ];
  const Design = [{id: 1, brand: 'Libraries'}];

  return (
    <>
      <section className="py-5">
        <div className="container">

          {/* First row: Get started & Using app */}
          <div className="my-5 p-sm-4">
            <div className="row">
              <div className="mt-5 col-lg-7 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Get started in Abstract</h1>
                <ul className="pt-4">
                  <span className="fs-5">{gets.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
              </div>
              <div className="mt-5 col-lg-5 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Using the Abstract Desktop App</h1>
                <ul className="pt-4">
                  <span className="fs-5">{using.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
                <a className="fs-5 text-decoration-none" href="">See all 13 articles</a>
              </div>
            </div>

            {/* Second row: Working in Projects & Commit */}
            <div className="row mt-5">
              <div className="mt-5 col-lg-7 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Working in Projects</h1>
                <ul className="pt-4">
                  <span className="fs-5">{working.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
                <a className="fs-5 text-decoration-none" href="">See all 10 articles</a>
              </div>
              <div className="mt-5 col-lg-5 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Commit your work</h1>
                <ul className="py-4">
                  <span className="fs-5">{Commit.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
              </div>
            </div>

            {/* Third row: Merge & Libraries */}
            <div className="row mt-5">
              <div className="mt-5 col-lg-7 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Merge your work</h1>
                <ul className="py-4">
                  <span className="fs-5">{merge.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
              </div>
              <div className="mt-5 col-lg-5 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Work with libraries</h1>
                <ul className="py-4">
                  <span className="fs-5">{libraries.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
              </div>
            </div>

            {/* Fourth row: Collaborate & Troubleshooting */}
            <div className="row mt-5">
              <div className="mt-5 col-lg-7 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Collaborate in projects</h1>
                <ul className="py-4">
                  <span className="fs-5">{projects.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
                <a className="fs-5 text-decoration-none" href="">See all 8 articles</a>
              </div>
              <div className="mt-5 col-lg-5 col-sm-12">
                <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Troubleshooting Abstract</h1>
                <ul className="py-4">
                  <span className="fs-5">{Abstract.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
                </ul>
                <a className="fs-5 text-decoration-none" href="">See all 11 articles</a>
              </div>
            </div>

            {/* Best Practices section */}
            <div className="mt-5">
              <h1 style={{ fontSize: 'clamp(35px,5vw,40px)' }}>Abstract Best Practices</h1>
              <h3 className="pt-4">Main</h3>
              <ul className="pt-2">
                <span className="fs-5">{Main.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
              </ul>
              <h3 className="pt-4">Branching</h3>
              <ul className="pt-2">
                <span className="fs-5">{Branching.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
              </ul>
              <h3 className="pt-4">Committing</h3>
              <ul className="pt-2">
                <span className="fs-5">{Committing.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
              </ul>
              <h3 className="pt-4">Merging</h3>
              <ul className="pt-2">
                <span className="fs-5">{Merging.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
              </ul>
              <h3 className="pt-4">Design</h3>
              <ul className="pt-2">
                <span className="fs-5">{Design.map((car) => <Car key={car.id} brand={car.brand} />)}</span>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Garage;
