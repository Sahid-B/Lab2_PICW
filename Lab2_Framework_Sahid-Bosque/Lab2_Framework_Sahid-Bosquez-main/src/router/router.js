import { Router } from "@vaadin/router";

const outlet = document.getElementById("app");

const router = new Router(outlet);


router.setRoutes([
    {
        path: "/",
        component: "home-page",
    },
    {
        path: "/galeria-imagenes",
        component: "galeria-imagenes",
    },
    {
        path: "/noticias-page",
        component: "noticias-page",
    },
    {
        path: "/sobre-mi-page",
        component: "sobre-mi-page",
    },
    {
        path: "/top-juegos-page",
        component: "top-juegos-page",
    },
    {
        path: "/contacto-page",
        component: "contacto-page",
    },
    {
        path: "/equipo",
        component: "equipo-page",
    },
    {
        path: "/nueva-noticia",
        component: "nueva-noticia-page",
    },

    { path: '(.*)', redirect: '/' },
]);

export { router };


