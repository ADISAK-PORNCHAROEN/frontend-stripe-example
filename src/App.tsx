import './App.css'
import {
 BrowserRouter,
 Route,
 Routes
} from 'react-router-dom';
import Layout from './Layout';
import Checkout from './components/Checkout';
import Success from './components/Success';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ใช้ Layout ครอบ Route ที่ต้องการให้มี Sidebar */}
        <Route element={<Layout />}>
          <Route path='/' element={<Checkout/>} />
          <Route path='/success' element={<Success/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
