export default {
  devIndicators: false,
  async redirects() {
    const targets = {
      "index.html": "",
      "customer-login.html": "customer-login",
      "admin-login.html": "admin-login",
      "our-divisions": "#divisions",
      divisions: "#divisions",
      about: "#about",
      gallery: "#gallery",
      contact: "#contact",
      cart: "?cart=open",
    };
    for (const d of ["calcium-booster", "apparels", "education", "leadership"])
      targets["divisions/" + d] = "#" + d;
    return Object.entries(targets).map(([source, target]) => ({
      source: "/" + source,
      destination: "/" + target,
      permanent: false,
    }));
  },
};
