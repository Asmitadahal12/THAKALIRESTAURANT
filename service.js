function showInfo(service) {
  let message = "";

  switch (service) {
    case "dinein":
      message = "Come dine with us and experience authentic Thakali food in a warm atmosphere.";
      break;
    case "takeaway":
      message = "Call ahead and pick up your favorite Thakali meals fresh and hot.";
      break;
    case "delivery":
      message = "Order online or by phone. We deliver across Kathmandu!";
      break;
    case "catering":
      message = "We provide full-service catering for weddings, birthdays, and corporate events.";
      break;
    default:
      message = "Service not found.";
  }

  alert(message);
}
