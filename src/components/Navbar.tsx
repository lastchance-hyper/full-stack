import { Link } from "react-router"

const Navbar = () => {
  return (
    <div className="flex gap-2 p-2 w-full ">
        <Link className="p-1 bg-blue-300 rounded hover:bg-blue-400" to='/'>users</Link>
        <Link className="p-1 bg-blue-300 rounded hover:bg-blue-400" to='/products'>products</Link>
    </div>
  )
}

export default Navbar