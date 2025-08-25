
function Profile({ user }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-80">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile</h2>
      <p className="text-gray-700">
        <span className="font-medium">Name:</span> {user.name}
      </p>
      <p className="text-gray-700">
        <span className="font-medium">Age:</span> {user.age}
      </p>
    </div>
  );
}

export default Profile;

