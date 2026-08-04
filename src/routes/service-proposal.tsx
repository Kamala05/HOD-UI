import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/service-proposal")({
  beforeLoad: () => { throw redirect({ to: "/purchase-proposal" }); },
});
