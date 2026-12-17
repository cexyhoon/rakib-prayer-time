const axios = require("axios");

// time formatter (AM/PM + remove timezone)
function formatTime(timeStr) {
  const time = timeStr.split(" ")[0]; // remove (+06)
  let [hour, minute] = time.split(":").map(Number);

  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;

  return `${hour}:${minute.toString().padStart(2, "0")} ${ampm}`;
}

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
    const params = new URLSearchParams({
      city: location,
      country: "Bangladesh",
      method: "1",
      school: "1",
      month: String(month),
      year: String(year)
    });
    const apiUrl = `https://api.aladhan.com/v1/calendarByCity?${params}`;

    const response = await axios.get(apiUrl);
    const data = response.data.data;

    const todayData = data[today.getDate() - 1];

    res.json({
      status: true,
      location,
      madhab: "Hanafi",
      date: todayData.date.readable,
      sehri: formatTime(todayData.timings.Fajr),
      sunrise: formatTime(todayData.timings.Sunrise),
      fajr: formatTime(todayData.timings.Fajr),
      dhuhr: formatTime(todayData.timings.Dhuhr),
      asr: formatTime(todayData.timings.Asr),
      maghrib: formatTime(todayData.timings.Maghrib),
      isha: formatTime(todayData.timings.Isha)
    });

  } catch (err) {
    res.status(500).json({
      status: false,
      message: "Failed to fetch prayer times"
    });
  }
};
