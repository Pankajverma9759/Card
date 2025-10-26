import Avatar , {Profile,Login} from './Avatar'
function App(){
  return(
   <>
     <h1 className="p-3 mb-3 text-2xl font-bold text-black-600">User Info</h1>
       <Avatar />
       <Profile />
       <Login />
   </>
  )
}
export default App