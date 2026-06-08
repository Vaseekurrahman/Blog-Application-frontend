import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CreatePost from './components/CreatePost';
import EditPost from './components/EditPost';
import Home from './pages/Home';


const App = () => {
  return (
    <div>
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<EditPost />} />
     </Routes>
     </BrowserRouter>
    </div>
  )
}

export default App
