import { getAuth } from "firebase/auth";

export const getAuthHeader = async () => {
  const user = getAuth().currentUser;
  if (!user) throw new Error("User not authenticated");
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
};
