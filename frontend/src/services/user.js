import API from "./api";

export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await API.post("/auth/login", userData);
  return response.data;
};

export const getMessages = async (roomId) => {
  const { data } = await API.get(`/chat/${roomId}`);
  return data;
};

export const saveMessage = async (messageData) => {
  const { data } = await API.post("/chat", messageData);
  return data;
};

export const getMyRooms = async () => {
  const response = await API.get("/rooms/my");
  return response.data;
};

export const createRoom = async (roomData) => {
  const token = localStorage.getItem("token");

  const response = await API.post("/rooms", roomData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getRooms = async () => {
  const token = localStorage.getItem("token");

  const response = await API.get("/rooms", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const getRoomById = async (id) => {
  const token = localStorage.getItem("token");

  const response = await API.get(`/rooms/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const joinRoom = async (id) => {
  const token = localStorage.getItem("token");

  const response = await API.put(
    `/rooms/${id}/join`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const leaveRoom = async (id) => {
  const token = localStorage.getItem("token");

  const response = await API.put(
    `/rooms/${id}/leave`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const createNote = async (formData) => {
  const token = localStorage.getItem("token");

  const response = await API.post(
    "/notes",
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const getNotes = async (roomId) => {
  const token = localStorage.getItem("token");

  const response = await API.get(`/notes/${roomId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const updateNote = async (id, noteData) => {
  const token = localStorage.getItem("token");

  const response = await API.put(`/notes/${id}`, noteData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const deleteNote = async (id) => {
  const token = localStorage.getItem("token");

  const response = await API.delete(`/notes/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const createSession = async (duration) => {
  const token = localStorage.getItem("token");

  const response = await API.post(
    "/sessions",
    { duration },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getSessions = async () => {
  const token = localStorage.getItem("token");

  const response = await API.get("/sessions", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

export const createGoal = async (title) => {
  const response = await API.post("/goals", { title });
  return response.data;
};

export const getGoals = async () => {
  const response = await API.get("/goals");
  return response.data;
};

export const toggleGoal = async (id) => {
  const response = await API.put(`/goals/${id}`);
  return response.data;
};

export const deleteGoal = async (id) => {
  const response = await API.delete(`/goals/${id}`);
  return response.data;
};