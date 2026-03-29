// import { About } from "./About";
// import { Contact } from "./Contact";
// import { Home } from "./Home";
// import { Routes, Route, Link, Navigate, useNavigate } from "react-router";
// import { Login } from "./Login";
// import { Navbar } from "./Navbar";
// import { Pagenotfound } from "./PagenotFount";
// import { College } from "./College";
// import { Student } from "./Student";
// import { Department } from "./Department";
// import { Details } from "./Details";
// import { UserList } from "./Userlist";
// import { UserDetails } from "./UserDetails";
// function App() {
//   return (

//     <>
//       <Routes>
//         <Route element={<Navbar />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           {/* <Route path="/list" element={<UserList />} />
//           <Route path="/list/:id" element={<UserDetails />} /> */}
//           <Route path="/list" element={<UserList />} />
//           <Route path="/list/:id" element={<UserDetails />} />
//           <Route path="in">
//             <Route path="user">
//               <Route path="/in/user/contact" element={<Contact />} />
//               <Route path="/in/user/login?" element={<Login />} />
//             </Route>
//           </Route>
//           <Route path="/*" element={<Pagenotfound />} />

//         </Route>
//         {/* <Route path="/*" element={<Navigate to="/login"/>}/> */}
//         <Route path="/college" element={<College />}>
//           <Route path="student" element={<Student />} />
//           <Route index element={<Department />} />
//           <Route path="details" element={<Details />} />
//         </Route>
//       </Routes>
//     </>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route } from "react-router";
import { About, College, Department, Details, Pagenotfound, Student, UserDetails, Userpage } from "./Userlist";
import { Navbar } from "./Navbar";
import {Login} from "./Login";
function App() {
  return (
    <>
      <Routes>
        <Route element={<Navbar />}>
          <Route path="/" element={<h2>home page on here!</h2>} />
          <Route path="/about" element={<About />} />
          <Route path="/list" element={<Userpage/>}/>
          <Route path="/list/:id?" element={<UserDetails/>}/>
          <Route path="*" element={<Pagenotfound/>}/>
          <Route path="in">
            <Route path="login" element={<Login/>}/>
          </Route>
        </Route>
        <Route path="/college" element={<College/>}>
        <Route index element={<Student/>}/>
        <Route path="Department" element={<Department/>}/>
        <Route path="Details" element={<Details/>}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
