import React from 'react';

const RadioField = ({ selected, setSelected }) => {
  return (
    <div
      style={{
        fontFamily: 'Arial, sans-serif',
        fontSize: 18,
        marginBottom: 140,
        marginLeft: 4,
      }}
    >
      <label style={{ display: 'block', marginBottom: 8, fontSize: 14 }}>
        Are you an Agency?<span style={{ color: 'red' }}>*</span>
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        {/* Yes option */}
        <label
          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        >
          <input
            type="radio"
            name="agency"
            value="yes"
            checked={selected === 'yes'}
            onChange={() => setSelected('yes')}
            required
            style={{
              position: 'absolute',
              opacity: 0,
              width: 14,
              height: 14,
              margin: 0,
              cursor: 'pointer',
              zIndex: 1,
            }}
          />
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              border: '2.5px solid #7B3FE4',
              display: 'inline-block',
              position: 'relative',
              marginRight: 8,
              backgroundColor: selected === 'yes' ? '#7B3FE4' : 'transparent',
            }}
          >
            {selected === 'yes' && (
              <span
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 7,
                  height: 7,
                  backgroundColor: '#fff',
                  borderRadius: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            )}
          </span>
          Yes
        </label>

        <label
          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        >
          <input
            type="radio"
            name="agency"
            value="no"
            checked={selected === 'no'}
            onChange={() => setSelected('no')}
            required
            style={{
              position: 'absolute',
              opacity: 0,
              width: 14,
              height: 14,
              margin: 0,
              cursor: 'pointer',
              zIndex: 1,
            }}
          />
          <span
            style={{
              width: 14,
              height: 14,
              borderRadius: '50%',
              border: '2.5px solid #7B3FE4',
              display: 'inline-block',
              marginRight: 8,
              backgroundColor: selected === 'no' ? '#7B3FE4' : 'transparent',
              position: 'relative',
            }}
          >
            {selected === 'no' && (
              <span
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 7,
                  height: 7,
                  backgroundColor: '#fff',
                  borderRadius: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            )}
          </span>
          No
        </label>
      </div>
    </div>
  );
};

export default RadioField;
