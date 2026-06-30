import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/_admin/habitants")({
  component: () => <Outlet />,
});
