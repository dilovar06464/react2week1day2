import React, { Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './pages/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Blog from './pages/Blog'
import Carers from './pages/Carers'
import Courses from './pages/Courses'
import Details from './pages/Details'

export default function App() {

  let route = createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
          index:true,
          element:(
            <Suspense fallback={<div>Load...</div>}>
              <Home/>
            </Suspense>
          ),
        },
        {
          path:'/about',
          element:(
             <Suspense fallback={<div>Load...</div>}>
              <About/>
            </Suspense>
          ),
        },
        {
          path:'/blog',
          element:(
             <Suspense fallback={<div>Load...</div>}>
              <Blog/>
            </Suspense>
          ),

        },
        {
          path:'/carers',
          element:(
             <Suspense fallback={<div>Load...</div>}>
              <Carers/>
            </Suspense>
          ),

        },
        {
          path:'/courses',
          element:(
             <Suspense fallback={<div>Load...</div>}>
              <Courses/>
            </Suspense>
          ),
        },
        {
          path:'details/:todosId',
          element:(
             <Suspense fallback={<div>Load...</div>}>
              <Details/>
            </Suspense>
          )

        }
      ]
    }
  ])

  return (
    <div>
      <RouterProvider router={route} />
    </div>
  )
}

