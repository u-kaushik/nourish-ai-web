const DEFAULT_RETURN_URI = "fudai://oura/callback";
const OURA_AUTHORIZE_URL = "https://cloud.ouraring.com/oauth/authorize";
const { randomBytes } = require("crypto");

exports.handler = async (event) => {
  const clientId = process.env.OURA_CLIENT_ID;
  const redirectUri = process.env.OURA_REDIRECT_URI;

  if (!clientId || !redirectUri) {
    return {
      statusCode: 500,
      body: "Oura OAuth is not configured."
    };
  }

  const returnUri = event.queryStringParameters?.return_uri || DEFAULT_RETURN_URI;
  const nonce = cryptoRandom();
  const state = Buffer.from(JSON.stringify({ returnUri, nonce })).toString("base64url");
  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "daily",
    state
  });

  return {
    statusCode: 302,
    headers: {
      Location: `${OURA_AUTHORIZE_URL}?${params.toString()}`
    },
    body: ""
  };
};

function cryptoRandom() {
  return randomBytes(16).toString("hex");
}
