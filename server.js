const express=required("express");
const {add}=require("./utils");
const app=express();
app.get("/sum",(req,res)=>{
    constresult=add(5,3);
    res.json({result});
});
if(require.main==module){
    app.listen(3000,()=>{
        console.log("Server is running on port 3000");
    });
}module.exports=app;