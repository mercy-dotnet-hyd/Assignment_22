import React, { useState } from "react";

function UserProfileCard({ name, role, profilePic }) {
  // state for follow button
  const [isFollowing, setIsFollowing] = useState(false);

  const toggleFollow = () => {
    setIsFollowing(prev => !prev);
  };

  return (
    <div className="profile-card">
      <img src={profilePic} alt={name} />
      <h2>{name}</h2>
      <p>{role}</p>
      <button
        className={isFollowing ? "following" : "follow"}
        onClick={toggleFollow}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>
    </div>
  );
}

export default UserProfileCard;
