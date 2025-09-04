import React, { useState } from 'react';
import '../styles/pagelayout.css';
import Boldheading from './Boldheading';
import TextField from './TextField';
import Button from './Button';
import RadioField from './RadioField';
import { useNavigate } from 'react-router-dom';

const SignIn = () => {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
  });
  const [radioSelected, setRadioSelected] = useState('');
  const navigate = useNavigate();

  const handleChange = (label, value) => {
    setForm({ ...form, [label]: value });
  };

  const handleRadioChange = value => {
    setRadioSelected(value);
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (
      form.fullName &&
      form.phone &&
      form.email &&
      form.password &&
      radioSelected
    ) {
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
            Create your
            <br />
            PopX account
          </>
        }
      />
      <form onSubmit={handleSubmit}>
        <TextField
          label="Full Name"
          type="text"
          required
          value={form.fullName}
          onChange={e => handleChange('fullName', e.target.value)}
        />
        <TextField
          label="Phone number"
          type="tel"
          required
          value={form.phone}
          onChange={e => handleChange('phone', e.target.value)}
        />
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
        <TextField
          label="Company Name"
          type="text"
          value={form.company}
          onChange={e => handleChange('company', e.target.value)}
        />
        <RadioField selected={radioSelected} setSelected={handleRadioChange} />
        <Button
          text="Create Account"
          bgc="#6C25FF"
          color="#FFFFFF"
          type="submit"
        />
      </form>
    </div>
  );
};

export default SignIn;
