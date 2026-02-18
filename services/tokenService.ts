// services/tokenService.ts
export const TokenService = {
    setToken: (token: string, expiresInSeconds: number) => {
        const expiry = Date.now() + expiresInSeconds * 1000; // ms
        localStorage.setItem('access_token', token);
        localStorage.setItem('token_expiry', expiry.toString());
    },

    getToken: (): string | null => {
        const token = localStorage.getItem('access_token');
        const expiry = localStorage.getItem('token_expiry');
        if (!token || !expiry) return null;

        if (Date.now() >= Number(expiry)) {
            // token expired
            TokenService.removeToken();
            return null;
        }
        return token;
    },

    removeToken: () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('token_expiry');
    },
};
