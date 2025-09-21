import './PageHeader.css'
function PageHeader(){
    return (
      
      <div className="head">
        <div className='net'>
          <span>N</span>
          <span>E</span>
          <span>T</span>
          <span>F</span>
          <span>L</span>
          <span>I</span>
          <span>X</span>
        </div>
        <div className="two">
            <select id="sel">
                <option>English</option>
                <option>Hindi</option>
                <option>Telugu</option>
            </select>
            <button className="but1">sign in</button>
        </div>
      </div>
      

    );
}
export default PageHeader;