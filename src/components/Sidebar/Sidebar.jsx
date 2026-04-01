import { Link } from "react-router-dom"
import "./Sidebar.css"
function Sidebar({categories, onCategoryChange,selected}){
return(
    <aside>
        <Link className="cat"><h5 className="tit"><b>Categories</b></h5></Link>
        {/*dynamic */}
        {categories&&categories.length>0?(
            categories.map((cat)=>(
                <div className="form-check" key={cat._id}>
                    <input type="checkbox" className="form-check-input" id={cat._id} checked={selected.includes(cat._id)} onChange={ ()=>onCategoryChange(cat._id)} />
                    <label htmlFor={cat._id} className="form-check-label">{cat.name}</label>
                </div>
            ))
        ):(<p>No categories found</p>)}
    </aside>
)
}
export default Sidebar