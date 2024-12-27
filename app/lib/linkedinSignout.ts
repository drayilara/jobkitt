
const linkedInSignOut = async (accessToken) => {
  if (!accessToken) throw new Error("Access token is required");

  const response = await fetch("/api/auth/linkedin-signout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accessToken }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to log out from LinkedIn");
  }

  return await response.json();
};

export default linkedInSignOut;