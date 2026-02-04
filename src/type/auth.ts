export type TokenPair = {
    access_token: string;
    refresh_token: string;
    token_type: "bearer" | string;
  };
  
  export type RefreshResponse = {
    access_token: string;
    token_type: "bearer" | string;
  };
  