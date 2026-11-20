import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toastRemoved } from "../store/notificationsSlice.js";
import "./Toast.css";

function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: "✅",
    error: "❌",
    info: "ℹ️",
  };

  return (
    <div className={`toast toast-${type}`}>
      <span>{icons[type]}</span>
      <span>{message}</span>
    </div>
  );
}

function ToastContainer() {
  const toasts = useSelector((state) => state.notifications);
  const dispatch = useDispatch();
  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <Toast
          key={t.id}
          message={t.message}
          type={t.type}
          onClose={() => dispatch(toastRemoved(t.id))}
        />
      ))}
    </div>
  );
}

export { Toast, ToastContainer };
