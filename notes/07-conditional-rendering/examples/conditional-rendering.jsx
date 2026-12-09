import { useState } from "react";

function Notification({ count }) {
  // Compare explicitly so a count of 0 does not render a stray zero.
  return count > 0 ? (
    <p>You have {count} new notifications.</p>
  ) : (
    <p>You are all caught up.</p>
  );
}

function Dashboard({ isLoggedIn, isLoading }) {
  const [showTips, setShowTips] = useState(false);

  if (!isLoggedIn) {
    return <p>Please sign in to view your dashboard.</p>;
  }

  if (isLoading) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <main>
      <h1>Dashboard</h1>
      <Notification count={2} />

      {showTips && <p>Tip: Review your activity every day.</p>}

      <button onClick={() => setShowTips((visible) => !visible)}>
        {showTips ? "Hide tips" : "Show tips"}
      </button>
    </main>
  );
}

export default Dashboard;
