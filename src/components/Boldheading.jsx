const Boldheading = ({ text, style }) => {
  return (
    <h1
      style={{
        fontFamily: 'Rubik, sans-serif',
        fontWeight: '500',
        fontSize: '28px',
        color: '#1D2226',
        lineHeight: '1.1',
        marginBottom: '0px',
        ...style,
      }}
    >
      {text}
    </h1>
  );
};

export default Boldheading;
