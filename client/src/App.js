import { Route, Routes } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/AuthContext';
import Register from './pages/Register';
import Login from './pages/Login'
import Home from './pages/Home';
import CapsulePageMain from './pages/CapsulePageMain';
import Profile from './pages/Profile';
import EmailSchedular from './pages/EmailScheduler';
import CapsuleCreator from './pages/CapsuleCreator';
import BrokenCapsules from './pages/BrokenCapsules';
import CapsuleImagesPage from './pages/CapsuleImagesPage'; 

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path='/' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/home' element={<Home />} />
          <Route path='/profile/:userId' element={<Profile />} />
          <Route path = 'capsulePageMain' element = {< CapsulePageMain/>}></Route>
          <Route path='/emailScheduler' element={<EmailSchedular />} />
          <Route path='/capsuleCreator' element={<CapsuleCreator />} />
          <Route path='/brokenCapsules' element = {<BrokenCapsules />}/>
          <Route path="/capsule/:id/images" element={<CapsuleImagesPage />} />
        </Routes>
      </AuthProvider>

    </>
  );
}

export default App;
