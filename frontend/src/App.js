function App() {
  return (
    <div
      style={{
        backgroundColor: "#111827",
        color: "white",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ fontSize: "40px" }}>
        NFT Marketplace Auction
      </h1>

      <p style={{ fontSize: "20px", marginTop: "20px" }}>
        Blockchain-based NFT Auction Platform
      </p>

      <div
        style={{
          marginTop: "40px",
          padding: "20px",
          backgroundColor: "#1F2937",
          borderRadius: "10px",
          width: "400px",
        }}
      >
        <h2>Create Auction</h2>

        <input
          placeholder="NFT Address"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <input
          placeholder="Token ID"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#2563EB",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Create Auction
        </button>
      </div>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          backgroundColor: "#1F2937",
          borderRadius: "10px",
          width: "400px",
        }}
      >
        <h2>Place Bid</h2>

        <input
          placeholder="Auction ID"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <input
          placeholder="Bid Amount"
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
          }}
        />

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#059669",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Submit Bid
        </button>
      </div>
    </div>
  );
}

export default App;