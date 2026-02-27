const axios = require("axios");

exports.getRamadanTimes = async (req, res) => {
  const { location } = req.query;

  if (!location) {
    return res.status(400).json({
      status: false,
      message: "Location is required"
    });
  }

  try {
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const apiUrl = `https://api.aladhan.com/v1/calendarByCity?city=${location}&country=Bangladesh&method=1&month=${month}&year=${year}`;

    const response = await axios.get(apiUrl);

    const data = response.data.data;

    const todayData = data[today.getDate() - 1];

    res.json({
      status: true,
      location,
      date: todayData.date.readable,
      sehri: todayData.timings.Fajr,
      iftar: todayData.timings.Maghrib,
      fajr: todayData.timings.Fajr,
      dhuhr: todayData.timings.Dhuhr,
      asr: todayData.timings.Asr,
      maghrib: todayData.timings.Maghrib,
      isha: todayData.timings.Isha
    });

  } catch (err) {
    res.status(500).json({
      status: false,
      message: "Failed to fetch prayer times"
    });
  }
};
