import { useEffect, useState } from "react";

function Clock() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Stop the timer when the component unmounts.
    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section>
      <h2>Live Clock</h2>
      <p>{time.toLocaleTimeString()}</p>
    </section>
  );
}

export default Clock;
