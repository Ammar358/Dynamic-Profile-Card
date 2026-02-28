import "../style/ProfileCard.css";

function ProfileCard({ id, name, bio, avatar, isFollowed, toggleFollow }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />
      <h3>{name}</h3>
      <p>{bio}</p>

      <button
        className={isFollowed ? "btn followed" : "btn"}
        onClick={() => toggleFollow(id)}
      >
        {isFollowed ? "Following" : "Follow"}
      </button>
    </div>
  );
}

export default ProfileCard;