export async function getServerSideProps({ req }) {
  return {
    props: {
      nonce: req.headers["x-nonce"] || "",
      env: process.env.NODE_ENV || "unknown",
    },
  };
}

export default function Home({ nonce, env }) {
  const handleClick = () => {
    console.log("✅ Button clicked");
    const loginUrl = `https://identity.toasttest.stpldevs.com`;
    window.location.href = loginUrl;
  };

  return (
    <>
      <h1>Hello CSP!</h1>

      {/* Show active environment */}
      <p>
        <strong>Environment:</strong>{" "}
        <span
          style={{
            color: env === "production" ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          {env || "unknown"}
        </span>
      </p>

      {/* Test CSP */}
      <script>alert("❌ This should NOT run");</script>
      <script nonce={nonce}>{`alert("✅ This is allowed by CSP");`}</script>

      <button onClick={handleClick}>Click Me</button>
    </>
  );
}
