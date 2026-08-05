const getProfile = async () => {
  try {
    const response = await api.get("/user/profile");

    setUser(response.data);
  } catch (error) {
    logout();
  }
};
