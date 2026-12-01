import { defineMiddleware } from "astro:middleware"
import uniauth from "@uniauth-org/core"

export const onRequest = defineMiddleware(async (context, next) => {
    const publicRoutes = ['/login', '/register', '/help-center', '/faq', '/reset-password']

    const isPublicRoute = publicRoutes.includes(context.url.pathname)
    // Note: check if your SDK needs context.request / cookies and await
    const isAuthenticated = await uniauth.auth.isAuthenticated();

    
    if (!isPublicRoute && !isAuthenticated) {
        return context.redirect("/login")
    }

    return next()
})