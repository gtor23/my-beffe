import 'axios';

declare module 'axios' {
  interface AxiosRequestConfig {
    name?: string;
  }
}
