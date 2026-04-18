import { useState, useCallback } from "react";
import api from "../utils/api";
import toast from "react-hot-toast";

export function useAuth() {
  const [loading, setLoading] = useState(false);

  const getUser = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem("senelearn_user") || "null");
    } catch {
      return null;
    }
  }, []);

  const isConnecte = useCallback(() => {
    return !!localStorage.getItem("senelearn_token");
  }, []);

  const connecter = useCallback(async (email, motDePasse) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/connexion", {
        email,
        mot_de_passe: motDePasse,
      });
      if (data.success) {
        localStorage.setItem("senelearn_token", data.token);
        localStorage.setItem("senelearn_user", JSON.stringify({ ...data.user, role: data.role }));
        toast.success("Bienvenue ! Connexion réussie.");
        return { success: true, role: data.role };
      }
      toast.error(data.message);
      return { success: false };
    } catch (err) {
      toast.error(err.response?.data?.message || "Erreur de connexion.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  const inscrire = useCallback(async (formData) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/auth/inscription", formData);
      if (data.success) {
        toast.success("Compte créé ! Vous pouvez maintenant vous connecter.");
        return { success: true };
      }
      toast.error(data.message);
      return { success: false };
    } catch (err) {
      toast.error(err.response?.data?.message || "Erreur lors de l'inscription.");
      return { success: false };
    } finally {
      setLoading(false);
    }
  }, []);

  const deconnecter = useCallback(() => {
    localStorage.removeItem("senelearn_token");
    localStorage.removeItem("senelearn_user");
    toast.success("Vous êtes déconnecté.");
    window.location.href = "/";
  }, []);

  return { loading, getUser, isConnecte, connecter, inscrire, deconnecter };
}
