import '../styles/buttons.css';
import { useNavigate } from 'react-router-dom';

const Button = ({ text, bgc, color, navTo }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (navTo) {
      navigate(navTo);
    }
  };

  return (
    <button
      className="buttons"
      style={{ backgroundColor: bgc, color: color }}
      onClick={handleClick}
    >
      {text}
    </button>
  );
};

export default Button;
