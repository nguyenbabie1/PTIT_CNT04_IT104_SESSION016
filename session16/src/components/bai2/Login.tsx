import React, { Component } from "react";

type State = {
  isLoggedIn: boolean;
};

export default class LoginStatus extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false, 
    };
  }

  toggleLogin = () => {
    this.setState((prev) => ({
      isLoggedIn: !prev.isLoggedIn,
    }));
  };

  render() {
    return (
      <div>
        <h2>
          {this.state.isLoggedIn
            ? "Xin chào, User!"
            : "Vui lòng đăng nhập để tiếp tục."}
        </h2>
        <button onClick={this.toggleLogin}>
          {this.state.isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}
