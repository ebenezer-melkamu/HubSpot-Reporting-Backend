const hubspotClient = require('./hubspotClient');

const fetchTickets = async () => {
  const properties = [
    'subject',
    'hs_pipeline_stage',
    'hs_ticket_priority',
    'createdate',
    'closed_date',
  ];

  const response = await hubspotClient.crm.tickets.basicApi.getPage(
    100,
    undefined,
    properties,
  );

  return response.results;
};

const calculateTotalTicketCount = (tickets) => {
  return tickets.length;
};

const calculateOpenTicketCount = (tickets) => {
  return tickets.filter(
    (ticket) => ticket.properties.hs_pipeline_stage !== 'closed',
  ).length;
};

const calculateHighPriorityTicketCount = (tickets) => {
  return tickets.filter(
    (ticket) => ticket.properties.hs_ticket_priority === 'HIGH',
  ).length;
};

const getCustomerSuccessData = async (req, res) => {
  try {
    const tickets = await fetchTickets();

    res.status(200).json({
      totalTicketCount: calculateTotalTicketCount(tickets),
      openTicketCount: calculateOpenTicketCount(tickets),
      highPriorityTicketCount: calculateHighPriorityTicketCount(tickets),
    });
  } catch (error) {
    console.log('ERROR ', error);

    res.status(500).json({
      message: 'Failed to get customer success data',
    });
  }
};

module.exports = { getCustomerSuccessData };
