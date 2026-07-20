import { auth } from "../../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import Cookies from 'js-cookie';

import {
  LOAD_PROF,
  LOGIN_FAIL,
  LOGIN_REQ,
  LOGIN_SUCCESS,
  LOGOUT,
} from "../action-types";

export const login = () => async (dispatch) => {
  try {
    dispatch({
      type: LOGIN_REQ,
    });

    // 1. Use the new modular provider initialization
    const provider = new GoogleAuthProvider();
    
    // 2. Use the new functional signInWithPopup method
    const res = await signInWithPopup(auth, provider);

    // 3. Extract the correct JWT access token from the modern User object
    const accessToken = await res.user.getIdToken();

    // 4. Safely pull profile information from the modern Firebase User fields
    const profile = {
      name: res.user.displayName || "User",
      photoURL: res.user.photoURL || "",
      userId: res.user.uid, // Use uid instead of additionalUserInfo
    };
    
    // 5. Store them safely in your cookies
    Cookies.set('sign-language-ai-access-token', accessToken, { expires: 2 });
    Cookies.set('sign-language-ai-user', JSON.stringify(profile) , { expires: 2 });

    dispatch({
      type: LOGIN_SUCCESS,
      payload: accessToken,
    });

    dispatch({
      type: LOAD_PROF,
      payload: profile,
    });
  } catch (error) {
    console.error("Login Exception Details:", error);
    dispatch({
      type: LOGIN_FAIL,
      payload: error.message,
    });
  }
};

export const logout = () => async (dispatch) => {
    try {
      await auth.signOut();
    } catch (error) {
      console.error("Logout Error:", error);
    }

    dispatch({
        type: LOGOUT
    });

    Cookies.remove('sign-language-ai-access-token');
    Cookies.remove('sign-language-ai-user');
};