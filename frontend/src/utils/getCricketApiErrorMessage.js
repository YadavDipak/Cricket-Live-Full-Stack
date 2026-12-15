const getCricketApiErrorMessage = (error, fallback) => {
  const message = error.response?.data?.message || error.message || "";

  if (/blocked for 15 minutes/i.test(message)) {
    return "Cricket data is temporarily unavailable because the provider is limiting requests. Please try again in about 15 minutes.";
  }

  if (/hits today exceeded hits limit|daily.*limit|quota/i.test(message)) {
    return "Cricket data is temporarily unavailable because the provider's daily request limit has been reached. Please try again after it resets.";
  }

  return message || fallback;
};

export default getCricketApiErrorMessage;
