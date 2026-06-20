const hubspotClient = require('./hubspotClient');

const fetchDeals = async () => {
  const properties = ['amount', 'dealstage'];

  const response = await hubspotClient.crm.deals.basicApi.getPage(
    100,
    undefined,
    properties,
  );

  return response.results;
};

const fetchTickets = async () => {
  const properties = ['hs_pipeline_stage', 'hs_ticket_priority'];

  const response = await hubspotClient.crm.tickets.basicApi.getPage(
    100,
    undefined,
    properties,
  );

  return response.results;
};

const calculateTotalRevenue = (deals) => {
  return deals
    .filter((deal) => deal.properties.dealstage === 'closedwon')
    .reduce((total, deal) => {
      return total + Number(deal.properties.amount || 0);
    }, 0);
};

const calculateOpenPipelineValue = (deals) => {
  return deals
    .filter(
      (deal) =>
        deal.properties.dealstage !== 'closedwon' &&
        deal.properties.dealstage !== 'closedlost',
    )
    .reduce((total, deal) => {
      return total + Number(deal.properties.amount || 0);
    }, 0);
};

const calculateCustomerRiskCount = (tickets) => {
  return tickets.filter(
    (ticket) =>
      ticket.properties.hs_pipeline_stage !== 'closed' &&
      ticket.properties.hs_ticket_priority === 'HIGH',
  ).length;
};

const getLeadershipData = async (req, res) => {
  try {
    const [deals, tickets] = await Promise.all([fetchDeals(), fetchTickets()]);

    res.status(200).json({
      totalRevenue: calculateTotalRevenue(deals),
      openPipelineValue: calculateOpenPipelineValue(deals),
      customerRiskCount: calculateCustomerRiskCount(tickets),
    });
  } catch (error) {
    console.log('ERROR ', error);

    res.status(500).json({
      message: 'Failed to get leadership data',
    });
  }
};

module.exports = { getLeadershipData };
