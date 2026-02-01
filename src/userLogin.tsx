import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { login, logout } from './userslice';

function UserLogin() {
  const [inputValue, setInputValue] = useState('');
  
  // We grab the user state from the store
  const { name, isLoggedIn } = useSelector((state: any) => state.user);
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (inputValue.trim()) {
      dispatch(login(inputValue));
      setInputValue('');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', marginTop: '10px' }}>
      {!isLoggedIn ? (
        <div>
          <input 
            type="text" 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)} 
            placeholder="Enter your name"
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <div>
          <p>Hello **{name}**</p>
          <button onClick={() => dispatch(logout())}>Logout</button>
        </div>
      )}
    </div>
  );
}

export default UserLogin;