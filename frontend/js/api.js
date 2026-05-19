(function attachSafeMinuteApi() {
  const API_BASE = `${window.location.origin}/api`;
  const STORAGE_KEYS = {
    token: "safeminute_token",
    user: "safeminute_user",
    activeSession: "safeminute_active_session"
  };

  const parseJSON = async (response) => {
    const isJSON = response.headers.get("content-type")?.includes("application/json");
    return isJSON ? response.json() : null;
  };

  const request = async (path, options = {}) => {
    const token = localStorage.getItem(STORAGE_KEYS.token);
    const headers = {
      "Content-Type": "application/json",
      ...(options.headers || {})
    };

    if (token && options.auth !== false) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE}${path}`, {
      method: options.method || "GET",
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined
    });

    const data = await parseJSON(response);

    if (!response.ok) {
      const error = new Error(data?.message || "Something went wrong.");
      error.status = response.status;
      error.details = data?.errors || [];
      throw error;
    }

    return data;
  };

  const setToken = (token) => localStorage.setItem(STORAGE_KEYS.token, token);
  const getToken = () => localStorage.getItem(STORAGE_KEYS.token);
  const saveUser = (user) => localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  const getUser = () => {
    const raw = localStorage.getItem(STORAGE_KEYS.user);
    return raw ? JSON.parse(raw) : null;
  };
  const clearAuth = () => {
    localStorage.removeItem(STORAGE_KEYS.token);
    localStorage.removeItem(STORAGE_KEYS.user);
  };

  const saveActiveSession = (session) => localStorage.setItem(STORAGE_KEYS.activeSession, JSON.stringify(session));
  const getActiveSession = () => {
    const raw = localStorage.getItem(STORAGE_KEYS.activeSession);
    return raw ? JSON.parse(raw) : null;
  };
  const clearActiveSession = () => localStorage.removeItem(STORAGE_KEYS.activeSession);

  const register = async (payload) => {
    const data = await request("/auth/register", {
      method: "POST",
      body: payload,
      auth: false
    });
    setToken(data.token);
    saveUser(data.user);
    return data;
  };

  const login = async (payload) => {
    const data = await request("/auth/login", {
      method: "POST",
      body: payload,
      auth: false
    });
    setToken(data.token);
    saveUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      if (getToken()) {
        await request("/auth/logout", {
          method: "POST"
        });
      }
    } finally {
      clearAuth();
      clearActiveSession();
    }
  };

  const getCurrentUser = async () => {
    const data = await request("/auth/me");
    saveUser(data.user);
    return data;
  };

  const updateCurrentUser = async (payload) => {
    const data = await request("/auth/me", {
      method: "PUT",
      body: payload
    });
    saveUser(data.user);
    return data;
  };

  const ensureAuthenticated = async (redirect = "/pages/login.html") => {
    if (!getToken()) {
      window.location.href = redirect;
      return null;
    }

    try {
      const data = await getCurrentUser();
      return data.user;
    } catch (error) {
      clearAuth();
      window.location.href = redirect;
      return null;
    }
  };

  const createSession = (payload) =>
    request("/sessions", {
      method: "POST",
      body: payload
    });

  const updateSessionType = (sessionId, anxietyType) =>
    request(`/sessions/${sessionId}/type`, {
      method: "PATCH",
      body: { anxietyType }
    });

  const saveExercise = (sessionId, payload) =>
    request(`/sessions/${sessionId}/exercises`, {
      method: "PATCH",
      body: payload
    });

  const saveFeedback = (sessionId, payload) =>
    request(`/sessions/${sessionId}/feedback`, {
      method: "PATCH",
      body: payload
    });

  const getRecommendation = (anxietyType) =>
    request(`/sessions/recommendation${anxietyType ? `?anxietyType=${encodeURIComponent(anxietyType)}` : ""}`);

  const getProgressDashboard = () => request("/progress/dashboard");
  const getContacts = () => request("/contacts");
  const createContact = (payload) =>
    request("/contacts", {
      method: "POST",
      body: payload
    });
  const deleteContact = (contactId) =>
    request(`/contacts/${contactId}`, {
      method: "DELETE"
    });

  window.SafeMinuteApi = {
    clearActiveSession,
    createContact,
    createSession,
    deleteContact,
    ensureAuthenticated,
    getActiveSession,
    getContacts,
    getCurrentUser,
    getProgressDashboard,
    getRecommendation,
    getToken,
    getUser,
    login,
    logout,
    register,
    request,
    saveActiveSession,
    saveExercise,
    saveFeedback,
    saveUser,
    updateCurrentUser,
    updateSessionType
  };
})();
