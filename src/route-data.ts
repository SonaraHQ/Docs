import { defineRouteMiddleware } from "@astrojs/starlight/route-data";

/* On the home page, the logo goes back to the top without loading the page again */
export const onRequest = defineRouteMiddleware(({ locals }) => {
	if (locals.starlightRoute.id === "") locals.starlightRoute.siteTitleHref = "#top";
});
