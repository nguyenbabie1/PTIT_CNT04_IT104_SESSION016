import React, { Component } from "react";

type State = {
  isDarkMode: boolean;
};

export default class ThemeSwitcher extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = { isDarkMode: false };
  }

  toggleTheme = () => {
    this.setState(prev => ({ isDarkMode: !prev.isDarkMode }));
  };

  render() {
    const { isDarkMode } = this.state;

    const containerStyle: React.CSSProperties = {
      minHeight: "200px",
      padding: "24px",
      display: "flex",
      gap: "16px",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: isDarkMode ? "#111" : "#fff",
      color: isDarkMode ? "#fff" : "#111",
      transition: "background-color 200ms ease, color 200ms ease",
      border: isDarkMode ? "1px solid #333" : "1px solid #ddd",
      borderRadius: 12,
    };

    const buttonStyle: React.CSSProperties = {
      padding: "10px 16px",
      borderRadius: 10,
      cursor: "pointer",
      border: "none",
      fontWeight: 600,
      background: isDarkMode ? "#000000ff" : "#111",
      color: "#fff",
    };

    return (
      <div style={containerStyle}>
        <h2>Theme Switcher</h2>
        <p style={{ margin: 0, fontSize: 18 }}>
          {isDarkMode ? " Chế độ Tối đang bật" : "Chế độ Sáng đang bật"}
        </p>
        <button onClick={this.toggleTheme} style={buttonStyle}>
          Chuyển theme
        </button>
      </div>
    );
  }
}
