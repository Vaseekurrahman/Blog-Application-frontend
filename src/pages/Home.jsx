import { Link } from 'react-router-dom'
import PostList from '../components/PostList'

const Home = () => {
  return (
    <div style={{maxWidth:"100%" }}>
      <div className="shadow-[0_4px_20px_rgba(0,0,0,0.25)] border-none" style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px", border:"0px solid black"}} >
      <h1 className='pt-3 py-3 px-3 font-bold text-lg' >Blog App</h1>
      <Link to="/create" className='border-1 bg-blue-700 px-3 mx-3 rounded border-none text-white py-1'>+ Create Post</Link>
     
      </div>
      <div className=' text-center'>
         <PostList />
      </div>
     
    </div>
  )
}

export default Home
