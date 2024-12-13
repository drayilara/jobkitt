import { useEffect, useCallback } from "react";
/* TO DO: Figure out how to handle introductory price */
export const usePaddleCheckout = () => {
  useEffect(() => {
    if (typeof window !== "undefined" && window.Paddle) {
      Paddle.Environment.set("sandbox"); // Change to 'production' for live payments
      Paddle.Initialize({
        token: process.env.PADDLE_CLIENT_TOKEN,
        eventCallback: (data) => {
          switch (data.name) {
            case "checkout.completed":
              console.log("Checkout completed: ", data);
              // Add your provisioning logic here
              break;
            case "checkout.error":
              console.error("Checkout error: ", data);
              // Handle error cases
              break;
            default:
              console.log("Unhandled event: ", data);
              break;
          }
        },
      });
    }
  }, []);

  // Memoize openCheckout to avoid unnecessary re-renders
  const openCheckout = useCallback((items) => {
    if (!items || items.length === 0) {
      console.error("No items provided for Paddle checkout.");
      return;
    }

    if (typeof window !== "undefined" && window.Paddle) {
      Paddle.Checkout.open({
        items,
      });
    } else {
      console.error("Paddle is not initialized or unavailable.");
    }
  }, []);

  return openCheckout;
};

/* sample usage:

const SamplePay = () => {

    const openCheckout = usePaddleCheckout();

    let itemsList = [
        {
        priceId: "pri_01jda5nq6x1yvakk49516wf7cj",
        }
    ];

    return (
        <div className="flex justify-center gap-4">
            <button className="bg-jkitt-dark-500 px-4 py-2 rounded-md text-white" onClick={() => openCheckout(itemsList)}>open checkout</button>
            
        </div>
    )
}

*/
