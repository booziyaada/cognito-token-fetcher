import { UserManager } from "oidc-client-ts";
// import "dotenv/config";

// const authority = process.env.AUTHORITY;
// const client_id = process.env.CLIENT_ID;
// const redirect_uri = process.env.REDIRECT_URI;

// mktb-api
// const authority =
//   "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_D9PrEKaT1";
// const client_id = "1d3baeppil13mghc1t47noi9pc";

// tayibin
const authority =
  "https://cognito-idp.us-east-1.amazonaws.com/us-east-1_EBdNw3Bs6";
const client_id = "2ae8bc3acsc6jrpqs49tes3ual";

const redirect_uri = "http://localhost:5173/handle-signin.html";
const cognitoAuthConfig = {
  authority,
  client_id,
  redirect_uri,
  response_type: "code",
  scope: "email openid phone",
};

// create a UserManager instance
export const userManager = new UserManager({
  ...cognitoAuthConfig,
});

export async function signOutRedirect() {
  const logoutUri = "<logout uri>";
  const cognitoDomain =
    "https://us-east-1d9prekat1.auth.us-east-1.amazoncognito.com";
  window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
}
