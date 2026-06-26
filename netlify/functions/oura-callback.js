const OURA_TOKEN_URL = "https://api.ouraring.com/oauth/token";
const DEFAULT_RETURN_URI = "fudai://oura/callback";

exports.handler = async (event) => {
  const code = event.queryStringParameters?.code;
  const rawState = event.queryStringParameters?.state;
  const error = event.queryStringParameters?.error;

  const state = decodeState(rawState);
  const returnUri = state?.returnUri || DEFAULT_RETURN_URI;

  if (error) {
    return redirectWithParams(returnUri, { status: "error", message: error });
  }

  if (!code) {
    return redirectWithParams(returnUri, { status: "error", message: "missing_code" });
  }

  const clientId = process.env.OURA_CLIENT_ID;
  const clientSecret = process.env.OURA_CLIENT_SECRET;
  const redirectUri = process.env.OURA_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    return redirectWithParams(returnUri, { status: "error", message: "server_not_configured" });
  }

  try {
    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri
    });

    const response = await fetch(OURA_TOKEN_URL, {
      method: "POST",
      headers: {
        Authorization: basicAuth(clientId, clientSecret),
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json"
      },
      body
    });

    const payload = await response.json();

    if (!response.ok || !payload.access_token) {
      return redirectWithParams(returnUri, {
        status: "error",
        message: payload.error || "token_exchange_failed"
      });
    }

    return redirectWithParams(returnUri, {
      status: "success",
      access_token: payload.access_token,
      refresh_token: payload.refresh_token || "",
      expires_in: String(payload.expires_in || 86400)
    });
  } catch {
    return redirectWithParams(returnUri, { status: "error", message: "token_exchange_failed" });
  }
};

function decodeState(rawState) {
  if (!rawState) return null;
  try {
    return JSON.parse(Buffer.from(rawState, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

function basicAuth(clientId, clientSecret) {
  return `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`;
}

function redirectWithParams(returnUri, params) {
  const url = new URL(returnUri);
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });
  return {
    statusCode: 302,
    headers: {
      Location: url.toString()
    },
    body: ""
  };
}
