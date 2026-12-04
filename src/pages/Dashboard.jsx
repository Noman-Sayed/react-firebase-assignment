function Dashboard({ user }) {
  return (
    <div>
      <h1>Welcome to Dashboard</h1>
      <p>Email: {user?.email}</p>
    </div>
  );
}

export default Dashboard;