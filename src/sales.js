const hubspotClient = require('./hubspotClient');

const fetchDeals = async () => {
  const properties = ['dealname', 'amount', 'dealstage', 'closedate'];

  const response = await hubspotClient.crm.deals.basicApi.getPage(
    100,
    undefined,
    properties,
  );

  return response.results;
};

const calculateTotalDealCount = (deals) => {
  return deals.length;
};

const calculateAverageDealAmount = (deals) => {
  const validAmounts = deals
    .map((deal) => Number(deal.properties.amount))
    .filter((amount) => Number.isFinite(amount));

  const totalDealAmount = validAmounts.reduce(
    (total, amount) => total + amount,
    0,
  );

  return validAmounts.length > 0 ? totalDealAmount / validAmounts.length : 0;
};

const calculateClosedWonRevenue = (deals) => {
  return deals
    .filter((deal) => deal.properties.dealstage === 'closedwon')
    .reduce((total, deal) => {
      return total + Number(deal.properties.amount || 0);
    }, 0);
};

const getSalesData = async (req, res) => {
  try {
    const deals = await fetchDeals();

    const totalDealCount = calculateTotalDealCount(deals);
    const averageDealAmount = calculateAverageDealAmount(deals);
    const closedWonRevenue = calculateClosedWonRevenue(deals);

    res.status(200).json({
      totalDealCount,
      averageDealAmount,
      closedWonRevenue,
    });
  } catch (error) {
    console.log('ERROR ', error);

    res.status(500).json({
      message: 'Failed to get sales data',
    });
  }
};

module.exports = { getSalesData };
