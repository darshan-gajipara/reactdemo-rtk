import About from "./screens/About"
import Register from './screens/Register';
import Todo from './screens/Todo';
import UserList from './screens/UserList';
import {createBrowserRouter} from "react-router-dom";
import ErrorPage from './components/error-page';
import Contacts from './screens/Contact';
import Contact from './components/contactRoute';
import Header from './components/Header';
import ReduxTodo from "./screens/ReduxTodo";

const router = createBrowserRouter([
    {
      path: "/about",
      element:<><Header/><About /></>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/",
      element:<><Header/><Contacts /></>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/contacts",
      element:<><Header/><Contacts /></>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/register",
      element:<><Header/><Register /></>,
      errorElement: <ErrorPage />,
    },
    {
      path: "/userlist",
      element:<><Header/><UserList /></>,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "contacts/:contactId",
          element: <Contact />,
        },
      ],
    },
    {
      path: "/todo",
      element:<><Header/><Todo /></>,
      errorElement: <ErrorPage />,
    },
    {
      path: "contacts/:contactId",
      element: <><Header/><Contact /></>,
      errorElement: <ErrorPage />,
    },
    {
      path:"new-todo",
      element:<><Header/><ReduxTodo/></>,
      errorElement: <ErrorPage />,
    }
  ]);

  export default router;