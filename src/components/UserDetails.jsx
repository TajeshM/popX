import '../styles/userdetails.css';
import profilePic from '../assets/Ellipse 114@2x.png';
import cameraIcon from '../assets/Group 1585@2x.png';
const UserDetails = () => {
  return (
    <div className="user-details">
      <div className="profile-pic-wrapper">
        <img className="profile-pic" src={profilePic} alt="User Profile" />
        <div className="camera-icon">
          <img className="camera-pic" src={cameraIcon} alt="User Profile" />
        </div>
      </div>
      <div className="user-info">
        <div className="user-name">Marry Doe</div>
        <div className="user-email">Marry@Gmail.Com</div>
      </div>
    </div>
  );
};

export default UserDetails;
