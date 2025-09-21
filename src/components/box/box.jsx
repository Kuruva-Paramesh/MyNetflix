import "./box.css";
function Box(){
    const k=[{title:"Enjoy on your TV",info:"Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more."}
        ,{title:"Download your shows to watch offline",info:"Save your favourites easily and always have something to watch."},
        {title:"Watch everywhere",info:"Stream unlimited movies and TV shows on your phone, tablet, laptop and TV."},
        {title:"Create profiles for kids",info:"Send kids on adventures with their favourite characters in a space made just for them — free with your membership."}];
    return(
        <><h1 className="head1">More reasons to join</h1>
       
        <div className="mainbox">
            { k.map(item=>
          <div className="box"> <h2>{item.title}</h2>
               <p>{item.info}</p>
        </div>)}
     </div>
 </>  
 );
}
export default Box;