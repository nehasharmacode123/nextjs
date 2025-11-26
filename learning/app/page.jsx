// import React from 'react'

// async function page( {params} ){
//     const {data} = await params
//     console.log(data);
    
//     return (
//         <div>
//             <h1></h1>
//         </div>
//     )
// }

// export default page;


import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Home Page</h1>
      <Link href="/login">Open Login Popup</Link>
    </>
  );
}
