// config/hubspotClient.js
const hubspot = require('@hubspot/api-client');

const HS_ACCESS_TOKEN = process.env.HS_ACCESS_TOKEN;

const hubspotClient = new hubspot.Client({
  accessToken: HS_ACCESS_TOKEN,
});

module.exports = hubspotClient;
