import React from "react";

// ✅ HOC — wraps any component with loading indicator
const withLoading = (WrappedComponent) => {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return (
        <div style={styles.loadingContainer}>
          <div style={styles.spinner}></div>
          <p style={styles.loadingText}>Loading data, please wait...</p>
        </div>
      );
    }

    // Render original component with all props
    return <WrappedComponent {...props} />;
  };
};

const styles = {
  loadingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px",
  },
  spinner: {
    width: "50px",
    height: "50px",
    border: "5px solid #f0f0f0",
    borderTop: "5px solid #3498db",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "15px",
  },
  loadingText: {
    color: "#666",
    fontSize: "16px",
  },
};

export default withLoading;
