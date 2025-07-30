import React, { Component, createRef } from "react";
import { BsArrowRightShort } from "react-icons/bs";

class Header extends Component {
  constructor(props) {
    <h1 className="fw-semibold text-center">{this.props.content}</h1>
    this.state = {
      query: "",
      suggestions: [
      { text: "Branches", url: "./branches" },
      { text: "Manage your account", url: "/footer" },
      { text: "Manage organizations, teams, and projects", url: "/navbar" },
    //   { text: "Manage billing", url: "/billing" },
    //   { text: "Authenticate to Abstract", url: "/permissions" }
    //   { text: "Abstract support", url: "/permissions" }
      ],
      filtered: []
    };

    this.searchBoxRef = createRef();
  }

  componentDidMount() {
    document.addEventListener("mousedown", this.handleClickOutside);
  }

  componentWillUnmount() {
    document.removeEventListener("mousedown", this.handleClickOutside);
  }

  handleClickOutside = (event) => {
    if (
      this.searchBoxRef.current &&
      !this.searchBoxRef.current.contains(event.target)
    ) {
      this.setState({ filtered: [] });
    }
  };

  handleChange = (e) => {
    const query = e.target.value;
    const filtered = this.state.suggestions.filter((item) =>
      item.text.toLowerCase().includes(query.toLowerCase())
    );
    this.setState({ query, filtered });
  };

  handleSelect = (item) => {
    this.setState({ query: item.text, filtered: [] });
    window.location.href = item.url;
  };

  handleKeyDown = (e) => {
    if (e.key === "Enter" && this.state.filtered.length > 0) {
      this.handleSelect(this.state.filtered[0]);
    }
  };

  render() {
    const { query, filtered } = this.state;

    return (
      <>
        <header
          className="d-flex flex-column justify-content-center"
          style={{ backgroundColor: "#dadbf1", height: "350px" }}
        >
          <div className="container-fluid text-center d-flex flex-column justify-content-center">
            <h1
              className="fw-semibold text-center"
              style={{ fontSize: "clamp(35px, 5vw, 70px)", width: "auto" }}
            >
              How can we help?
            </h1>
            <div className="d-flex justify-content-center">
              <div
                className="position-relative"
                style={{ width: "700px" }}
                ref={this.searchBoxRef}
              >
                <input
                  type="search"
                  placeholder="Search"
                  className="my-4 rounded-1 p-3 py-3 border-2 form-control"
                  value={query}
                  onChange={this.handleChange}
                  onKeyDown={this.handleKeyDown}
                />
                <a
                  className="fs-2 text-dark position-absolute translate-middle-y"
                  style={{ right: "15px", top: "50px", cursor: "pointer" }}
                >
                  <BsArrowRightShort />
                </a>

                {filtered.length > 0 && (
                  <ul
                    className="list-group position-absolute w-100 shadow"
                    style={{ zIndex: 999, top: "100%" }}
                  >
                    {filtered.map((item, index) => (
                      <li
                        key={index}
                        className="list-group-item list-group-item-action"
                        style={{ cursor: "pointer" }}
                        onClick={() => this.handleSelect(item)}
                      >
                        {item.text}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </header>
      </>
    );
  }
}

export default Header;
