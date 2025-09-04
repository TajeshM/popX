import Boldheading from './Boldheading.jsx';
import ParaText from './ParaText.jsx';
import Button from './Button.jsx';

const LandingScreen = () => {
  return (
    <div className="pagelayout landing-screen">
      <Boldheading text="Welcome to PopX" style={{ marginTop: 400 }} />
      <ParaText
        text={
          <>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </>
        }
      />
      <Button
        text="Create Account"
        bgc="#6C25FF"
        color="#FFFFFF"
        navTo="/signin"
      />
      <Button
        text="Already Registered? Login"
        bgc="#6C25FF4B"
        color="#1D2226"
        navTo="/login"
      />
    </div>
  );
};

export default LandingScreen;
