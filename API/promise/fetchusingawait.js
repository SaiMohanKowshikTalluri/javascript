// let api=fetch("https://api.github.com/users");
let asyncApi=async ()=>{
    try{
        // let api=fetch("https://api.github.com/users");
        // let res=await api;
        // console.log(res);
        // let jsonFormat=res.json();
        // console.log(jsonFormat);
        // let data=await jsonFormat;
        // console.log(data);

        // let api=await fetch("https://api.github.com/users");
        // let data=await api.json();
        // console.log(data);

        let api=await (await fetch("https://api.github.com/users")).json();
        console.log(api);
    }
    catch(err){
        console.log(err);
    }
    finally{
        console.log("******************");
    }
}
asyncApi();