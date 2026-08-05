import "../styles/topbar.css";
function TopBar() {
  return (
    <section className="topbar">

      <div className="topbar-item">
        <span>Mode</span>
        <button>Letters</button>
      </div>

      <div className="topbar-item">
        <span>Time</span>
        <button>1 min</button>
      </div>

      <div className="topbar-item">
        <span>Lesson</span>
        <button>Home Row</button>
      </div>

      <div className="topbar-item">
        <span>Shift</span>
        <button>OFF</button>
      </div>

      <div className="timer">
  <span>⏱</span>
  <span>01:00</span>
</div>

    </section>
  );
}

export default TopBar;