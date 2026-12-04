import { Router } from 'express'
import { userRoute } from '../app/modules/user/user.routes'
import { AuthRoutes } from '../app/modules/auth/auth.routes'
import { ComplaintRoutes } from '../app/modules/complaints/complaints.route'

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
  }
]

moduleRoutes.forEach((route) => router.use(route.path, route.route))

export default router
