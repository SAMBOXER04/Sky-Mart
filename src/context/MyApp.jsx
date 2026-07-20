import { createContext,useState ,useEffect } from "react";
import axios from "axios";


// eslint-disable-next-line react-refresh/only-export-components
export const MyShop = createContext()

export const CreateContext =({children})=>{


  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("loggedInUser")) || []
  );

  const [products, setProducts] = useState([]);

  const [cartOpen, setCartOpen] = useState(false)

  const [cartitems, setCartitems] = useState([]);

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All Categories ")
  const [sort, setSort] = useState("Featured")



  const product = async () => {
    try {
      const items = await axios.get(
        "https://fakestoreapi.com/products"
      );

      setProducts(items.data);
    } catch (error) {
      console.log("API error", error);
    }
  };

  useEffect(() => {
    product();
  }, []);


  const incrementQuantity = (id)=>{
    setCartitems((prevItems)=> prevItems.map((item)=>item.id === id
  ?{...item,quantity:item.quantity + 1} : item
  ))
  }

  const decrementQuantity = (id)=>{
    setCartitems((prevItems)=> prevItems.map((item)=>item.id === id 
  ?{...item,quantity:item.quantity - 1} : item
  )
    .filter((item)=>item.quantity>0)  )
  }

  const removeProduct =(id)=>{
    setCartitems((prevItems)=>prevItems.filter((item)=>item.id !== id))
  }

  const totalPrice = cartitems.reduce((total,item)=> total + item.price*item.quantity,0)
  
    

  
    return <MyShop.Provider value={{cartOpen,setCartOpen,users,setUsers,products,setProducts,cartitems,setCartitems,incrementQuantity,decrementQuantity,removeProduct,totalPrice,search,setSearch,category,setCategory,sort,setSort}} >{children}</MyShop.Provider>
}