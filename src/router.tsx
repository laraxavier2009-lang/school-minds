import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

let queryClient: QueryClient | undefined;
let routerContext: { queryClient: QueryClient } | undefined;

export const getRouter = () => {
  queryClient ??= new QueryClient();
  routerContext ??= { queryClient };

  const router = createRouter({
    routeTree,
    context: routerContext,
    scrollRestoration: true,
    defaultPreload: false,
    defaultPreloadStaleTime: 0,
  });

  return router;
};
