interface IName {
  title: string;
  first: string;
  last: string;
}

export interface IUser {
  name: IName;
  gender: string;
  phone?:string
}

export interface IInfo {
  results: number;
  page: number;
}

export interface IAuthContext {
  user: IUser | null;
  login: (user: IUser) => void;
  logout: () => void;
}

export interface IThemeContext {
  theme: string | null;
  toggleTheme: () => void;
}

export interface ILoginFormFeilds {
  phone: string;
}


