import './App.css';
import { useState } from 'react';
function App() {

  const [notifications, setNotifications] = useState([
    
      {
  id: 1,
  type: "Placement",
  message: "CSX Corporation Hiring",
  status: "Unread",
  priority: 3

    },
    
      {
  id: 2,
  type: "Result",
  message: "Mid Semester Result",
  status: "Unread",
  priority: 2

    },
    
      {
  id: 3,
  type: "Event",
  message: "Farewell Event",
  status: "Read",
  priority: 1
}
  ]);

  return (
    <div>
      <h1>Notification Dashboard</h1>
      <p>Total Notifications: {notifications.length}</p>

<p>
  Unread Notifications:
  {notifications.filter((item) => item.status === "Unread").length}
</p>
<button>Placement</button>

<button>Result</button>

<button>Event</button>

<hr />

      {notifications
  .filter((item) => item.status === "Unread")
.sort((a, b) => b.priority - a.priority)
  .map((item) => (
        <div className="notification" key={item.id}>
  <h3>Notification Type: {item.type}</h3>

  <p>Message: {item.message}</p>

  <p>Status: {item.status}</p>

  <p>Priority: {item.priority}</p>
  <button>Mark as Read</button>

  <hr />
</div>
      ))}
    </div>
  );
}

export default App;