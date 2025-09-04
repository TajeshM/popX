import '../styles/pagelayout.css';
import Boldheading from './Boldheading';
import ParaText from './ParaText';
import TextField from './TextField';
import Button from './Button';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const LoginScreen = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleChange = (label, value) => {
    setForm({ ...form, [label]: value });
  };
  const handleSubmit = e => {
    e.preventDefault();
    if (form.email && form.password) {
      navigate('/profile');
    } else {
      alert('Please fill all required fields.');
    }
  };

  return (
    <div className="pagelayout">
      <Boldheading
        text={
          <>
            Signin to your
            <br />
            PopX account
          </>
        }
      />
      <ParaText
        text={
          <>
            Lorem ipsum dolor sit amet,
            <br />
            consectetur adipiscing elit,
          </>
        }
      />
      <form onSubmit={handleSubmit}>
        <TextField
          label="Email Address"
          type="email"
          required
          value={form.email}
          onChange={e => handleChange('email', e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          required
          value={form.password}
          onChange={e => handleChange('password', e.target.value)}
        />
        <Button
          text="Login"
          bgc={form.email && form.password ? '#6C25FF' : '#CBCBCB'}
          color="#FFFFFF"
        />
      </form>
    </div>
  );
};

export default LoginScreen;
