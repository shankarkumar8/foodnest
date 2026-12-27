import Home from './pages/Home/Home'
import AllRestaurant from './pages/RestaurantPage/AllRestaurant'
import { RouterProvider, createBrowserRouter} from 'react-router-dom'
import RestaurantDetails from './pages/RestaurantDetails/RestaurantDetails'
import Cart from "./pages/Cart/Cart"
import Layout from './Layout'

 const App = () => {
    const myRoutes=createBrowserRouter([
      {
        path:"/",
        element:<Layout/>,
        children:[
          {
            path:"/",
            element:<Home/>
          },

          {
            path:"/restaurant",
            element:<AllRestaurant/>
          },
          {
            path: "/restaurant/:id",
            element: <RestaurantDetails/>
          },
          {
            path: "/cart",
            element: <Cart/>
          }
        ]
      }
      
    ])
  return (
    <RouterProvider router={myRoutes}/>
    
  )
}

export default App
