const userData = {
  name: "Pankaj Verma",
  age : 22,
  Dob : "25-07-2004"
}
function Avatar(){
  return(
    <>
     
      <div className="p-4 bg-red-100 rounded-lg shadow-md">
      <div className="rounded-lg">
         <img
         className="avatar w-20 h-22 rounded object-cover border"
         src="https://i.imgur.com/7vQD0fPs.jpg"
         alt="Gregorio Y. Zara" 
         />
      </div>
      <p className="text-black-1000">Name: {userData.name}</p>
      <p className="text-black-1000">Age: {userData.age}</p>
      <p className="text-black-1000">Date of Birth: {userData.Dob}</p>
    </div>
    </>
  )
}
export default Avatar;


const userName = {
  name: "Aryan Verma",
  age : 15,
  Dob : "25-07-2011"
}

export function Profile(){
  return(
     <div  className="p-6 bg-green-500 rounded-lg shadow-md"> 
       <div className="rounded-lg">
         <img
         className="avatar w-20 h-22 rounded object-cover border"
         src="https://i.imgur.com/7vQD0fPs.jpg"
         alt="Gregorio Y. Zara" 
         />
      </div>
      <p className="text-black-1000">Name: {userName.name}</p>
      <p className="text-black-1000">Age: {userName.age}</p>
      <p className="text-black-1000">Date of Birth: {userName.Dob}</p>
     </div>
  )
}

const user = {
  name: "Aman Verma",
  age : 19,
  Dob : "25-07-2007"
}

export function Login(){
  return(
     <div  className="p-6 bg-pink-500 rounded-lg shadow-md"> 
       <div className="rounded-lg">
         <img
         className="avatar w-20 h-22 rounded object-cover border"
         src="https://i.imgur.com/7vQD0fPs.jpg"
         alt="Gregorio Y. Zara" 
         />
      </div>
      <p className="text-black-1000">Name: {user.name}</p>
      <p className="text-black-1000">Age: {user.age}</p>
      <p className="text-black-1000">Date of Birth: {user.Dob}</p>
     </div>
  )
}


function Register(){
  return(
    <div>
      
    </div>
  )
}