"use client";

// Forms whose backend doesn't exist yet: submission stays in the browser so nothing personal is sent or put
// in a URL. Swap for a real action when the endpoint exists.
export function HeldForm(props: React.ComponentProps<"form">) {
  return <form {...props} onSubmit={(e) => e.preventDefault()} />;
}
