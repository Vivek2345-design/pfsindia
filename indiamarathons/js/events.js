/*
 * indiamarathons.com — event data
 * ---------------------------------
 * Edit this file to add or update races. The homepage renders from it.
 *
 *  upcoming: races not yet run. Leave the array empty ([]) to show the
 *            "calendar coming soon" message.
 *  recent:   races already run. Shown as "Recent Races".
 *
 * Dates use ISO format YYYY-MM-DD. Only add details you have confirmed.
 */
window.INDIA_MARATHON_EVENTS = {
  upcoming: [
    // Example (remove or replace with a confirmed event):
    // {
    //   name: "Event name",
    //   date: "2027-01-31",
    //   city: "City, State",
    //   distances: ["5K", "10K", "Half Marathon"],
    //   url: "https://pfsindia.in/events.html",
    //   image: "images/Morni.jpg"
    // }
  ],
  recent: [
    {
      name: "Morni Hills Marathon 2025",
      date: "2025",
      city: "Morni Hills",
      distances: [],
      url: "https://pfsindia.in/events.html",
      image: "images/Morni.jpg"
    },
    {
      name: "Freedom Run 5.0",
      date: "2025",
      city: "",
      distances: [],
      url: "https://pfsindia.in/events.html",
      image: "images/Freedom.jpg"
    },
    {
      name: "NHRDN Run 2025",
      date: "2025",
      city: "",
      distances: [],
      url: "https://pfsindia.in/events.html",
      image: "images/NHRDN.jpg"
    },
    {
      name: "Farmley Snack Run 2025",
      date: "2025",
      city: "",
      distances: [],
      url: "https://pfsindia.in/events.html",
      image: "images/Farmley.jpg"
    }
  ]
};
