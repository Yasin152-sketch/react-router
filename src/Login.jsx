import { useActionState } from "react"
export function Login(){
    async function handledata(prevdata,currdata){
        await new Promise((res) =>setTimeout(res,2000));
        const Name = currdata.get("name")
        const Password = currdata.get("password")
        console.log(Name,Password)
        if(Name == "yasin" || Password == "1234"){
            return{ Message :  "your crediantials is done!",
                Name,Password
            }
        }
        else{
            return{error : "your data is invalid!",Name,Password}
        }
    }
    const [data,action,pending] = useActionState(handledata,"yasin")
    console.log(data)
    return(
        <>
        <h1>Hello Login page on here!</h1>
        <form action={action} style={{textAlign:"center"}}>
            <h1>Login form!</h1>
            <input type="text" placeholder="Enter your name" name="name"style={{padding:"5px"}}/>
            <br></br>
            <br></br>
            <input type="password" placeholder="Enter your password" name="password" style={{padding:"5px"}}/>
            <br></br>
            <br></br>
            <button type="submit" disabled={pending} style={{paddingLeft:"65px",paddingRight:"65px"}}>{pending?"Submitting...":"Submit"}</button>
            {data?.Message && <p style={{color:"green"}}>{data?.Message}</p>}
            {data?.error && <p style={{color:"red"}}>{data?.error}</p>}
            <br></br>
            <br></br>
            <h2>Name : {data.Name}</h2>
            <h2>Password : {data.Password}</h2>
        </form>
        </>
    )
}
