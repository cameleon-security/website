// Shared by the CRA bundle and the Node build scripts.
const value = process.env.REACT_APP_SITE_URL;
if (!value || !/^https:\/\/[a-z0-9.-]+\/?$/i.test(value)) {
  throw new Error('Set REACT_APP_SITE_URL to an HTTPS origin without a path in .env');
}

module.exports = { SITE_URL: new URL(value).origin };
