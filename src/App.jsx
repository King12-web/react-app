// import React, { useState } from 'react'
// import Button from './components/Button'
// import Navbar from './components/Navbar'
// import Main from './components/Main'
// import More from './components/More'
// import Card from './components/card'
// import AddUser from './components/AddUser'
// import DisplayUser from './components/DisplayUser'

// const App = () => {
//   const [num, setnum] = useState(90)
//   const [name, setfirst] = useState("Umar")
//   const [allUsers, setallUsers] = useState([])

//   // const handleChange = (event) => {
//   //   setFirstname(event.target.value);
//   // props{parents-to child} a phenominon in react where data is passed,it can be an aray or object and is only passed from parents to child

//   //   console.log("sade")
//   // console.log

//   // }

//   const SubmitUser = (user) => {
//     // let User = {
//     //   firstname, lastname, email, password
//     // }

//     setallUsers([...allUsers, user])
//     console.log(user)
//     let fruits = ["apple", "banana", "orange", "grape", "kiwi"];
//     let copiedFruits = [...fruits]
//     console.log(copiedFruits)
//   }
//   const deleteUser = (index) => {
//     // let copiedUsers = [...allUsers]
//     // copiedUsers.splice(index, 1)
//     // setallUsers(copiedUsers)
//   }
//   const editUser = (index, user) => {
//     const copyAllUsers = [...allUsers]
//     copyAllUsers.splice(index,1, user)
//     setallUsers(copyAllUsers)
//   }
//    const testt=()=>{
//     alert("i am working")
//    }
//   const inc = () => {
//     setnum(num + 1)
//   }

//   const dec = () => {
//     setnum(num - 1)
//   }
//   const changeName = () => {
//     setfirst("Bolu")
//     setfirst("ade")
//     setfirst("tolu")
//     setfirst("tobi")

//   }

//   // const designForBox={width:"100px", height:"100px", backgroundColor:"red"}

//   return (
//     <>

//       {/* <Navbar/>
//     <Main/>
//     <More/>
//    */}
//       {/* <Button/> */}
//       {/* <div className="box"></div> <br /> */}

//       {/* <h1 className="text-danger fs-1">I am trust</h1> */}

//       {/* <div style={designForBox}></div> */}

//       {/* <h1>{num}</h1> <button onClick={inc} className="btn btn-dark">increase</button>
//     <button onClick={dec} className="btn btn-primary">decrease</button>
//     <h1>{name}</h1>
//     <button onClick={changeName} className="btn btn-dark">Change Name</button> */}
//       {/* <input type="text" placeholder="First Name" onChange={(e) => setfirstname(e.target.value)} />
//       <input type="text" placeholder="Last Name" onChange={(e) => setlastname(e.target.value)} />
//       <input type="text" placeholder="email" onChange={(e) => setemail(e.target.value)} />
//       <input type="text" placeholder="Password" onChange={(e) => setpassword(e.target.value)} />
//       <button onClick={SubmitUser}>Submit</button> <br /><br /> */}

//       {/* <Button title="pilot" color="btn-success" func={testt}/>
//       <Button title="click" color="btn-danger"/>
//       <Button title="point" color="btn-warning"/>
//       <Card image={false} imagesrc="" title="card title"/>
//       <Card image={true} imagesrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6GEGXJZcNOiBJ-zkhy-BroPj0BwTtDPv8b2LQUzW9Ww&s" title="card title"/> */}

//       <AddUser submitUser={SubmitUser} />
//       <DisplayUser allUsers={allUsers}
//       deleteUser={deleteUser}
//       editUser={editUser}
//       />

//     </>

//   )
// }

// export default App

import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Navbar from "./components/Navbar";
import Profile from "./pages/Profile";
import Effectt from "./pages/Effectt";
import MakeRequest from "./pages/MakeRequest";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Users from "./pages/Users";
import { GuestOnly } from "./components/RouteGuards";
import Authguard from "./auth/Authguard";
import { useSelector } from "react-redux";
import { getToken } from "./utils/session";

function App() {
  // Reading the sign-in state makes App render again on sign in and sign out,
  // so the cookie below is read fresh each time
  useSelector((state) => state.users.currentUserId);
  const token = getToken();

  return (
    <>
      <Navbar />
      <main className="flex-grow-1 d-flex flex-column">
        <Routes>
          {/* Open to everyone */}
          <Route path="/counter" element={<Home />} />

          {/* Only for people who are not signed in yet */}
          <Route element={<GuestOnly />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>
          <Route
            path="/formikk"
            element={<Navigate to="/register" replace />}
          />

          {/* Everything else needs a signed-in user */}
          <Route element={<Authguard token={token} />}>
            <Route index element={<Users />} />
            <Route path="/sp-contact" element={<Contact />} />
            <Route path="/effectt" element={<Effectt />} />
            <Route path="/makerequest" element={<MakeRequest />} />

            {/* Programmatic redirection- this is where we redirect the user to another page after a certain action has been performed, for example after a form submission, we can redirect the user to another page */}
            <Route path="/contact" element={<Navigate to="/sp-contact" />} />
            <Route path="/profile/:username" element={<Profile />} />

            {/* nested or children routes- this is where we have a parent route and a child route, the child route will be rendered inside the parent route, for example we can have a parent route for a dashboard and a child route for a profile page, the profile page will be rendered inside the dashboard page */}
            <Route path="/dashboard" element={<h1>Dashboard</h1>}>
              <Route path="profile" element={<h1>Profile</h1>} />
              <Route path="settings" element={<h1>Settings</h1>} />
            </Route>
          </Route>

          {/* wild card Routing- this is where we catch all the other routes that are not defined in our app */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
