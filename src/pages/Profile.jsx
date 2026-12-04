function Profile({ user, onLogout }) {
  return (
    <div>
      <h1>My Profile</h1>
      <p>Email: {user?.email}</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}

export default Profile;