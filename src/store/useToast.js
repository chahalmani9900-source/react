import { useDispatch } from "react-redux";
import { toastAdded } from "./notificationsSlice.js";

export function useToast() {
  const dispatch = useDispatch();

  return function showToast(message, type = "success") {
    dispatch(
      toastAdded({
        id: Date.now(),
        message,
        type,
      })
    );
  };
}
