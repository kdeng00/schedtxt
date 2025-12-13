import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/register" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* Add other routes as needed */}
        <Route
          path="/login"
          element={
            <div className="login-placeholder">
              <h1>Login Page</h1>
              <p>This would be your login page</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
