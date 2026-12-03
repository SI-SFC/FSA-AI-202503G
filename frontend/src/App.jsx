import {Route, BrowserRouter, Routes} from "react-router-dom"
import GetStudents from "./components/GetStudents"
import CreateStudent from "./components/CreateStudent"
import UpdateStudent from "./components/UpdateStudent"
import CreateProduct from "./components/CreateProduct"
import GetProduct from "./components/GetProduct"
import UpdateProduct from "./components/UpdateProduct"
import Navbar from "./layouts/Navbar"
import Home from "./Home"
import SignUp from "./components/SignUp"
import Login from "./components/Login"

const App = () => {
  return (
    <>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/read" element={<GetStudents />} />
            <Route path="/create" element={<CreateStudent />} />
            <Route path="/update/:id" element={<UpdateStudent />} />
            <Route path="/addProduct" element={<CreateProduct />} />
            <Route path="/GetProduct" element={<GetProduct />} />
            <Route path="/EditProduct/:id" element={<UpdateProduct />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter> 
    </>
  )
}

export default App