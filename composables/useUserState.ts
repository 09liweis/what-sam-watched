import { API_USER_DETAIL, API_USER_LOGIN } from '~/constants/api';

interface User {
  email: string;
  password: string;
}

interface LoginResponse {
  token: string;
}

interface UserResponse {
  user?: any;
}

const POST_METHOD = 'POST';

function setToken(token:string) {
  localStorage.setItem('token', token);
}

export const useUserState = () => {

  const user = useState<User|null>("user", () => null);
  const isAuthenticated = useState<boolean>("isAuthenticated",()=>false);


  const checkToken = async() => {
    const response:UserResponse = await sendRequest({
      url: API_USER_DETAIL,
      method:POST_METHOD
    });
    if (response?.user) {
        isAuthenticated.value = true;
    }
  }

  const login = async(user: User) => {
    try {
      const response:LoginResponse = await sendRequest({
        url: API_USER_LOGIN,
        method: POST_METHOD,
        body:{
          eml: user.email,
          pwd: user.password
        }
      });
      setToken(response.token);
      isAuthenticated.value = true;
    } catch (error) {
      alert(error);
    }
  }

  const logout = () => {
      user.value = null;
      isAuthenticated.value = false;
      setToken('');
    }

  return {
    user,
    isAuthenticated,
    checkToken,
    login,
    logout
  };
};
