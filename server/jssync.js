function register(cb){
    
    setTimeout(() => {
        console.log(" register here");
        cb();
    }, 8000);
    
}

function sendEmail(cb)
{
     setTimeout(() => {
    console.log(" send email");
    cb();

}, 8000);
}
function login(cb)
{
    setTimeout(() => {
        console.log(" login here");
        cb();
    }, 8000);
}
function getdata(cb)
{
    setTimeout(() => {        
   
    console.log(" get data here");
    cb();
     }, 8000);
}
function Displaydata()
{
    setTimeout(() => {
        
   
    console.log(" display data here");
     }, 8000);
}
// function waitforfiveseconds(displaydata){
//     const ms= Date()+displaydata;
// while(Date.now()<ms){}}

console.log(" other application");


register(() => {
    sendEmail(() => {
        login(() => {
            getdata(() => {
                Displaydata();
            });
        });
    });
 });