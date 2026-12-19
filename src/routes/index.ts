import { Router } from 'express'
import { userRoute } from '../app/modules/user/user.routes'
import { AuthRoutes } from '../app/modules/auth/auth.routes'
import { ComplaintRoutes } from '../app/modules/complaints/complaints.route'
import { DashboardRoutes } from '../app/modules/dashboard/dashboard.routes'

const router = Router()
const moduleRoutes = [
   {
    path: '/users',
    route: userRoute,
  },
  {
    path:'/users',
    route:AuthRoutes
  },
  {
    path:'/complaints',
    route:ComplaintRoutes,
  },
  {
    path:'/dashboard',
    route:DashboardRoutes
  }
  
]

moduleRoutes.forEach((route) => router.use(route.path, route.route))

export default router
