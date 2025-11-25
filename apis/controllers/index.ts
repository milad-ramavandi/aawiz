import api from "..";

const getUser = async () => {
  try {
    const user = await api(`${process.env.NEXT_PUBLIC_API_URL}?results=1&nat=us`);
    return user;
  } catch (error) {
    throw new Error(`Failed to fetch user: ${(error as Error).message}`);
  }
};

export default getUser;
