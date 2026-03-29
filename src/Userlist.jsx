// import { Link } from "react-router";

// export function UserList() {
//   const userlist = [
//     { id: 1, name: "yasin" },
//     { id: 2, name: "farhan" },
//     { id: 3, name: "nasrin" },
//     { id: 4, name: "shabbir" },
//     { id: 5, name: "hasan" },
//     { id: 6, name: "afzal" },
//   ];
//   return (
//     <>
//       <h2>hello userlist on here!</h2>
//       {userlist.map((item, index) => {
//         return (
//           <div key={index}>
//             <h3>
//               <Link to={"/list/"+item.id}>{item.name}</Link>
//             </h3>
//           </div>
//         );
//       })}
//     </>
//   );
// }
// import { Link } from "react-router";
// export function UserList() {
//   const Userlist = [
//     { id: "1", name: "yasin" },
//     { id: "2", name: "shabbir" },
//     { id: "3", name: "nasrin" },
//     { id: "4", name: "farhan" },
//   ];
//   return (
//     <>
//       <h2>Hello userlist</h2>
//       {Userlist.map((item, index) => {
//         return (
//           <div key={index}>
//             <h2>
//               <Link to={"/list/" + item.id} />
//               {item.name}
//             </h2>
//           </div>
//         );
//       })}
//     </>
//   );
// }
import "../src/App.css";
export function About() {
  return (
    <>
      <h2>Hello About world on here!</h2>
    </>
  );
}

export function Userpage() {
  const userlist = [
    { id: "1", name: "yasin" },
    { id: "2", name: "farhan" },
    { id: "3", name: "nasrin" },
    { id: "4", name: "shabbir" },
  ];
  return (
    <>
      <h2>Hello Userpage on here!</h2>
      {userlist.map((item, index) => {
        return (
          <h2 key={index}>
            <Link to={"/list/" + item.id} className="links">{item.name}</Link>
          </h2>
        );
      })}
    </>
  );
}
import { useParams } from "react-router";
export function UserDetails() {
  const paramsvalue = useParams()
  console.log(paramsvalue.id)
  return (
    <>
      <h2>Hello userDetails on here!</h2>
      <h2>User Id is  : {paramsvalue.id}</h2>
    </>
  );
}
          
export function Department() {
  return (
    <>
      <h2>Hello department on here!</h2>
    </>
  );
}

export function Student() {
  return (
    <>
      <h2>Hello Student on here!</h2>
    </>
  );
}

export function Details() {
  return (
    <>
      <h2>This is student details</h2>
    </>
  );
}
import { Link, Outlet } from "react-router";
export function Pagenotfound() {
  return (
    <>
      <div style={{ textAlign: "center" }}>
        <h2>404 page error not found!</h2>
        <h2>
          <Link to="/" className="link">
            Go to Homepage!
          </Link>
        </h2>
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNlaGprW1Z7AUZ2f_fetiv45S74PuqyQ_nQg&s"
          alt="404 page!"
          style={{ height: "300px", width: "300px", objectFit: "cover" }}
        />
      </div>
    </>
  );
}

export function College() {
  return (
    <div style={{ textAlign: "center", marginTop: "150px" }}>
      <h2>This is college page on here!</h2>
      <Link to="Student" className="link">
        Student
      </Link>
      <Link to="Details" className="link">
        Details
      </Link>
      <Link to="Department" className="link">
        Department
      </Link>
      <Outlet />
    </div>
  );
}
