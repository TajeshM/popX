import '../styles/profile.css';
import UserDetails from './UserDetails';

const Profile = () => {
  return (
    <div className="pagelayout profile">
      <div className="heading-container">Account Settings</div>
      <UserDetails />
      <div className="about-user">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
        Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
      </div>
    </div>
  );
};

export default Profile;
