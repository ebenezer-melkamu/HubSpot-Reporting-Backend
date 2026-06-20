// config/hubspotClient.js
const hubspot = require('@hubspot/api-client');

const HS_ACCESS_TOKEN = 'pat-eu1-007e6780-c10f-44e8-af08-144f1fe0ae12';

const hubspotClient = new hubspot.Client({
  accessToken: HS_ACCESS_TOKEN,
});

module.exports = hubspotClient;
